import { lstatSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { TextDecoder } from 'node:util';

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const versionPattern = /^\d+\.\d+\.\d+$/;
const statuses = new Set(['draft', 'candidate', 'verified', 'retired']);
const publicStatuses = new Set(['candidate', 'verified']);
const textExtensions = new Set('md txt json py js cjs mjs ts tsx css html svg sh ps1 yaml yml csv toml'.split(' '));
const binaryExtensions = new Set('png jpg jpeg webp avif gif mp4 webm mp3 wav ogg pdf'.split(' '));
const privatePart = /^(?:metadata\.json|review\.json|evidence\.md|package-lock\.json|private|secrets?|credentials?|internal|sessions?|session[-_.].*|logs?|node_modules|__pycache__|dist|cache)(?:$|\.)/i;
const windowsDevice = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:$|\.)/i;
const decoder = new TextDecoder('utf-8', { fatal: true });
const defaultAccent = '#FF6528';
const metadataKeys = new Set([
  'displayName', 'intro', 'tags', 'accent', 'icon', 'featured', 'starterPrompt',
  'requirements', 'inputs', 'outputs', 'limitations', 'related', 'preview',
  'releaseDate', 'publicFiles',
]);
const fileLimit = 12 * 1024 * 1024;

function requireValue(condition, message) {
  if (!condition) throw new Error(message);
}

function object(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function validSlug(value) {
  return typeof value === 'string' && value.length <= 64 && slugPattern.test(value);
}

function text(value, max = 1024) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= max;
}

function optionalList(value, name, validate = text) {
  if (value === undefined) return [];
  requireValue(Array.isArray(value) && value.length <= 50 &&
    value.every((item) => validate(item)) && new Set(value).size === value.length,
  `${name} must contain unique, valid strings`);
  return value;
}

function directFile(path, optional = false) {
  const stat = lstatSync(path, { throwIfNoEntry: false });
  if (!stat && optional) return null;
  requireValue(stat?.isFile() && !stat.isSymbolicLink(), `Missing or unsafe file: ${path}`);
  requireValue(stat.size <= fileLimit, `File exceeds 12 MiB: ${path}`);
  return readFileSync(path);
}

export function isPublicPath(path) {
  if (!text(path, 240)) return false;
  const parts = path.split('/');
  const extension = parts.at(-1).split('.').at(-1).toLowerCase();
  return parts.every((part) =>
    /^[A-Za-z0-9_][A-Za-z0-9._-]*$/.test(part) &&
    !part.endsWith('.') && !privatePart.test(part) && !windowsDevice.test(part) &&
    !/(?:^|[._-])(?:secret|credentials?|password|private|session)s?(?:$|[._-])/i.test(part) &&
    !/^(?:tokens?|keys?)\.(?:json|txt|toml|ya?ml)$/i.test(part)
  ) && (textExtensions.has(extension) || binaryExtensions.has(extension));
}

export function readResource(folder, path) {
  requireValue(isPublicPath(path), `Unsafe public resource path: ${path}`);
  const parts = path.split('/');
  let resolved = folder;
  for (const part of parts.slice(0, -1)) {
    resolved = join(resolved, part);
    const stat = lstatSync(resolved, { throwIfNoEntry: false });
    requireValue(stat?.isDirectory() && !stat.isSymbolicLink(), `Missing or unsafe resource directory: ${path}`);
  }
  return directFile(join(resolved, parts.at(-1)));
}

function decode(buffer) {
  return decoder.decode(buffer).replace(/\r\n/g, '\n');
}

function json(buffer, name) {
  try {
    return JSON.parse(decode(buffer));
  } catch {
    throw new Error(`Malformed JSON in ${name}`);
  }
}

function normalizeMetadata(metadata, publicPaths) {
  requireValue(object(metadata), 'metadata.json must contain an object');
  for (const key of Object.keys(metadata)) {
    requireValue(metadataKeys.has(key), `Unknown metadata field: ${key}`);
  }
  for (const [key, max] of [['displayName', 80], ['intro', 240], ['starterPrompt', 1024]]) {
    requireValue(metadata[key] === undefined || text(metadata[key], max), `Invalid metadata field: ${key}`);
  }
  requireValue(metadata.featured === undefined || typeof metadata.featured === 'boolean', 'featured must be a boolean');
  requireValue(metadata.icon === undefined || validSlug(metadata.icon), 'icon must be a slug');
  requireValue(metadata.accent === undefined || (typeof metadata.accent === 'string' &&
    /^#[0-9a-f]{6}$/i.test(metadata.accent)), 'accent must be a six-digit hex color');
  const releaseDate = metadata.releaseDate ?? null;
  if (metadata.releaseDate !== undefined) {
    requireValue(typeof releaseDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(releaseDate) &&
      Number.isFinite(Date.parse(releaseDate)) &&
      new Date(releaseDate).toISOString().slice(0, 10) === releaseDate,
    'releaseDate must be a calendar date in YYYY-MM-DD format');
  }
  const preview = metadata.preview ?? null;
  if (metadata.preview !== undefined) {
    requireValue(object(preview) && Object.keys(preview).length === 2 &&
      text(preview.label, 120) && publicPaths.includes(preview.path),
    'preview must have a label and reference a public resource');
  }
  return {
    intro: metadata.intro ?? null,
    tags: optionalList(metadata.tags, 'tags', (tag) => text(tag, 40)),
    accent: metadata.accent ?? defaultAccent,
    featured: metadata.featured ?? false,
    requirements: optionalList(metadata.requirements, 'requirements'),
    inputs: optionalList(metadata.inputs, 'inputs'),
    outputs: optionalList(metadata.outputs, 'outputs'),
    limitations: optionalList(metadata.limitations, 'limitations'),
    related: optionalList(metadata.related, 'related', validSlug),
    releaseDate,
    preview,
  };
}

function loadSkill(folder, slug) {
  const instructions = decode(directFile(join(folder, 'SKILL.md')));
  const header = /^---\nname: ([a-z0-9-]+)\ndescription: ("[^\n]+")\n---\n([\s\S]+)$/.exec(instructions);
  requireValue(header && header[1] === slug, 'SKILL.md front matter must match its directory');
  const description = JSON.parse(header[2]);
  requireValue(text(description) && description.length >= 20, 'Invalid SKILL.md description');
  const markdown = header[3].trim();
  requireValue(markdown.includes('## Method') && markdown.includes('## Deliverable'),
    'SKILL.md must contain Method and Deliverable sections');
  const review = json(directFile(join(folder, 'review.json')), 'review.json');
  requireValue(object(review) && validSlug(review.category) &&
    typeof review.version === 'string' && versionPattern.test(review.version) &&
    statuses.has(review.status) && Array.isArray(review.cases), 'Invalid review.json metadata');
  if (review.status === 'verified') {
    const evidence = decode(directFile(join(folder, 'EVIDENCE.md')));
    requireValue(evidence.trim().length > 120 && evidence.includes(review.version),
      'Verified status requires review evidence for this version');
  }
  const metadataFile = directFile(join(folder, 'metadata.json'), true);
  const metadata = metadataFile ? json(metadataFile, 'metadata.json') : {};
  requireValue(object(metadata), 'metadata.json must contain an object');
  const paths = ['SKILL.md', ...optionalList(metadata.publicFiles, 'publicFiles', isPublicPath)];
  requireValue(new Set(paths.map((path) => path.toLowerCase())).size === paths.length,
    'Duplicate public resource paths');
  const extras = normalizeMetadata(metadata, paths);
  const files = paths.map((path) => {
    const buffer = readResource(folder, path);
    const inline = textExtensions.has(path.split('.').at(-1).toLowerCase());
    return { path, content: inline ? decode(buffer) : null, bytes: buffer.length };
  });
  const name = metadata.displayName || /^# (.+)$/m.exec(markdown)?.[1] ||
    slug.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ');
  const { category, status, version } = review;
  const fallbackPrompt = review.cases.find((entry) => object(entry) && entry.kind === 'normal')?.prompt;

  return {
    slug, name, description, category, status, version, markdown, instructions, files, ...extras,
    icon: metadata.icon ?? slug,
    starterPrompt: metadata.starterPrompt ??
      (text(fallbackPrompt) ? fallbackPrompt : `Use ${name} on the materials I provide.`),
    downloadUrl: publicStatuses.has(status) ? `/downloads/${slug}-${version}.zip` : null,
    sourceUrl: `https://github.com/Anish-2005/skillpress/tree/main/skills/${slug}`,
    examples: files.filter(({ path, content }) =>
      content !== null && (path === 'example.md' || /^examples\/.+\.md$/i.test(path))),
  };
}

export function discoverSkills(root) {
  const skills = [];
  const slugs = new Set();
  const entries = readdirSync(root, { withFileTypes: true })
    .filter(({ name }) => !name.startsWith('.') && name !== '__pycache__')
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
  for (const { name } of entries) {
    const normalized = name.toLowerCase();
    requireValue(!slugs.has(normalized), `Duplicate skill slug: ${name}`);
    slugs.add(normalized);
  }
  for (const entry of entries) {
    requireValue(validSlug(entry.name) && entry.isDirectory() && !entry.isSymbolicLink(),
      `Invalid skill directory: ${entry.name}`);
    try {
      skills.push(loadSkill(join(root, entry.name), entry.name));
    } catch (error) {
      throw new Error(`${entry.name}: ${error.message}`, { cause: error });
    }
  }
  const eligible = skills.filter((skill) => publicStatuses.has(skill.status));
  const publicSlugs = new Set(eligible.map(({ slug }) => slug));
  for (const skill of eligible) {
    for (const related of skill.related) {
      requireValue(related !== skill.slug && publicSlugs.has(related),
        `${skill.slug}: invalid related skill ${related}`);
    }
  }
  return eligible;
}

export function getSkills() {
  return discoverSkills(join(process.cwd(), 'skills'));
}

export function getSkill(slug) {
  return getSkills().find((skill) => skill.slug === slug);
}
