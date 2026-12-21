import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { discoverSkills, getSkill, getSkills, isPublicPath } from '../lib/skills.mjs';
import { createZip, generateDownloads, verifyZip } from '../scripts/build-downloads.mjs';

function fixture(t, slug = 'demo') {
  const root = mkdtempSync(join(tmpdir(), 'skillpress-registry-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const skills = join(root, 'skills');
  const folder = join(skills, slug);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'SKILL.md'),
    `---\nname: ${slug}\ndescription: "A small skill for fixture testing."\n---\n\n# Test skill\n\n## Method\n\nRun the test.\n\n## Deliverable\n\nA result.\n`);
  const review = (status) => writeFileSync(join(folder, 'review.json'), JSON.stringify({
    status, category: 'engineering', version: '1.2.3',
    cases: [{ kind: 'normal', prompt: 'Run the fixture.' }],
  }));
  review('candidate');
  const metadata = (value) => writeFileSync(join(folder, 'metadata.json'), JSON.stringify(value));
  return { root, skills, folder, metadata, review };
}

test('discovers the collection and preserves authoritative skill metadata', () => {
  assert.ok(getSkills().length >= 9);
  const inkframe = getSkill('inkframe');
  assert.equal(inkframe.status, 'candidate');
  assert.equal(inkframe.category, 'creative');
  assert.equal(inkframe.downloadUrl, '/downloads/inkframe-0.1.0.zip');
  assert.ok(inkframe.markdown.startsWith('# Inkframe'));
  assert.ok(inkframe.files.some(({ path }) => path === 'scripts/render.cjs'));
  assert.equal(getSkill('../../.git'), undefined);
});

test('new public skills acquire defaults without website metadata', (t) => {
  const { skills, review } = fixture(t);
  const [skill] = discoverSkills(skills);
  assert.equal(skill.name, 'Test skill');
  assert.equal(skill.starterPrompt, 'Run the fixture.');
  assert.equal(skill.files.length, 1);
  assert.equal(skill.releaseDate, null);
  review('draft');
  assert.deepEqual(discoverSkills(skills), []);
  review('retired');
  assert.deepEqual(discoverSkills(skills), []);
});

test('validates release dates, related skill links and malformed metadata', (t) => {
  const { skills, metadata, folder } = fixture(t);
  metadata({ releaseDate: '2026-03-18', accent: '#BBAAFF' });
  assert.equal(discoverSkills(skills)[0].releaseDate, '2026-03-18');
  metadata({ releaseDate: '2026-02-30' });
  assert.throws(() => discoverSkills(skills), /calendar date/);
  metadata({ status: 'verified' });
  assert.throws(() => discoverSkills(skills), /Unknown metadata field/);
  metadata({ related: ['missing'] });
  assert.throws(() => discoverSkills(skills), /invalid related skill/);
  writeFileSync(join(folder, 'metadata.json'), '{');
  assert.throws(() => discoverSkills(skills), /Malformed JSON/);
});

test('rejects missing public files and preview references', (t) => {
  const { skills, metadata } = fixture(t);
  metadata({ publicFiles: ['references/missing.md'] });
  assert.throws(() => discoverSkills(skills), /Missing or unsafe resource directory/);
  metadata({ preview: { label: 'Missing preview', path: 'missing.png' } });
  assert.throws(() => discoverSkills(skills), /reference a public resource/);
});

test('rejects aliased slugs and case-colliding public resource paths', (t) => {
  const { skills, metadata } = fixture(t);
  metadata({ publicFiles: ['example.md', 'Example.md'] });
  assert.throws(() => discoverSkills(skills), /Duplicate public resource paths/);
  if (process.platform === 'win32') return;
  mkdirSync(join(skills, 'Demo'));
  assert.throws(() => discoverSkills(skills), /Duplicate skill slug/);
});

test('refuses archive traversal, private files and code package internals', (t) => {
  const { skills, metadata } = fixture(t);
  for (const path of [
    '../README.md', '/etc/passwd', 'C:\\file.txt', 'assets\\file.png', '.env.local',
    'examples/private/demo.md', 'review.json', 'EVIDENCE.md', 'metadata.json',
    'assets/node_modules/dep.js', 'logs/build.txt', 'secrets.ts', 'nul.txt', 'art.exe',
  ]) {
    assert.equal(isPublicPath(path), false, path);
    assert.throws(() => createZip(new Map([[path, Buffer.from('fixture')]])), /Unsafe ZIP entry/);
  }
  metadata({ publicFiles: ['../README.md'] });
  assert.throws(() => discoverSkills(skills), /publicFiles/);
});

test('refuses a resource directory linked outside the skill folder', (t) => {
  const { skills, root, folder, metadata } = fixture(t);
  const external = join(root, 'outside');
  mkdirSync(external);
  writeFileSync(join(external, 'example.md'), 'Synthetic content outside the public skill.\n');
  try {
    symlinkSync(external, join(folder, 'examples'), 'junction');
  } catch (error) {
    if (error.code === 'EPERM' || error.code === 'EACCES') {
      t.skip('The environment denies filesystem link creation');
      return;
    }
    throw error;
  }
  metadata({ publicFiles: ['examples/example.md'] });
  assert.throws(() => discoverSkills(skills), /Missing or unsafe resource directory/);
});

test('generates exact versioned and collection archives, and detects corruption', (t) => {
  const { skills, root, folder, metadata } = fixture(t);
  writeFileSync(join(folder, 'example.md'), 'Public fixture.\n');
  writeFileSync(join(folder, '.env.local'), 'private fixture');
  metadata({ publicFiles: ['example.md'] });
  const output = join(root, 'downloads');
  assert.throws(() => generateDownloads(skills, output, '../unsafe'), /Invalid collection version/);
  assert.deepEqual(generateDownloads(skills, output, '0.1.0'), ['demo-1.2.3.zip', 'skillpress-0.1.0-collection.zip']);
  const expected = new Map(['SKILL.md', 'example.md'].map((path) =>
    [`demo/${path}`, readFileSync(join(folder, path))]));
  for (const name of ['demo-1.2.3.zip', 'skillpress-0.1.0-collection.zip']) {
    const archive = readFileSync(join(output, name));
    verifyZip(archive, expected);
    archive[0] = 0;
    assert.throws(() => verifyZip(archive, expected), /Invalid ZIP entry/);
  }
});
