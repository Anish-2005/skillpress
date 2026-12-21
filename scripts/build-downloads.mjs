import { lstatSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { crc32, deflateRawSync, inflateRawSync } from 'node:zlib';
import { discoverSkills, isPublicPath, readResource } from '../lib/skills.mjs';

const localSignature = 0x04034b50;
const centralSignature = 0x02014b50;
const endSignature = 0x06054b50;
const generatedName = /^(?:skillpress|skillpress-\d+\.\d+\.\d+-collection|[a-z0-9]+(?:-[a-z0-9]+)*-\d+\.\d+\.\d+)\.zip$/;
const utf8Flag = 0x800;
const deflate = 8;
const dosDate = 0x21;
const maxArchiveInput = 100 * 1024 * 1024;

function requireValue(value, message) {
  if (!value) throw new Error(message);
}

function checkFiles(files) {
  requireValue(files.size <= 5000, 'Too many files in download');
  let bytes = 0;
  const normalizedNames = new Set();
  for (const [name, content] of files) {
    requireValue(isPublicPath(name), `Unsafe ZIP entry: ${name}`);
    requireValue(!normalizedNames.has(name.toLowerCase()), `Duplicate ZIP entry: ${name}`);
    normalizedNames.add(name.toLowerCase());
    bytes += content.length;
  }
  requireValue(bytes <= maxArchiveInput, 'Download exceeds the 100 MiB input limit');
}

export function createZip(files) {
  checkFiles(files);
  const entries = [];
  const central = [];
  let offset = 0;
  let centralSize = 0;

  for (const [name, content] of files) {
    const filename = Buffer.from(name);
    const packed = deflateRawSync(content);
    const crc = crc32(content);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(localSignature, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(utf8Flag, 6);
    local.writeUInt16LE(deflate, 8);
    local.writeUInt16LE(dosDate, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(packed.length, 18);
    local.writeUInt32LE(content.length, 22);
    local.writeUInt16LE(filename.length, 26);
    entries.push(local, filename, packed);

    const record = Buffer.alloc(46);
    record.writeUInt32LE(centralSignature, 0);
    record.writeUInt16LE(20, 4);
    record.writeUInt16LE(20, 6);
    local.copy(record, 8, 6, 28);
    record.writeUInt32LE(offset, 42);
    central.push(record, filename);
    offset += local.length + filename.length + packed.length;
    centralSize += record.length + filename.length;
  }

  const end = Buffer.alloc(22);
  end.writeUInt32LE(endSignature, 0);
  end.writeUInt16LE(files.size, 8);
  end.writeUInt16LE(files.size, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...entries, ...central, end]);
}

export function verifyZip(archive, expected) {
  checkFiles(expected);
  const end = archive.length - 22;
  requireValue(end >= 0 && archive.readUInt32LE(end) === endSignature, 'ZIP directory end is missing');
  const count = archive.readUInt16LE(end + 10);
  const centralStart = archive.readUInt32LE(end + 16);
  requireValue(count === expected.size && count === archive.readUInt16LE(end + 8) &&
    centralStart + archive.readUInt32LE(end + 12) === end, 'Invalid ZIP directory length');

  const seen = new Set();
  let centralOffset = centralStart;
  let localOffset = 0;
  for (let index = 0; index < count; index++) {
    requireValue(centralOffset + 46 <= end &&
      archive.readUInt32LE(centralOffset) === centralSignature, 'Invalid ZIP directory entry');
    const crc = archive.readUInt32LE(centralOffset + 16);
    const packedSize = archive.readUInt32LE(centralOffset + 20);
    const plainSize = archive.readUInt32LE(centralOffset + 24);
    const nameSize = archive.readUInt16LE(centralOffset + 28);
    const filename = archive.subarray(centralOffset + 46, centralOffset + 46 + nameSize);
    const name = filename.toString('utf8');
    const expectedBytes = expected.get(name);
    const localNameStart = localOffset + 30;
    const dataStart = localNameStart + nameSize;
    const dataEnd = dataStart + packedSize;
    requireValue(dataEnd <= centralStart && centralOffset + 46 + nameSize <= end &&
      archive.readUInt32LE(centralOffset + 42) === localOffset &&
      archive.readUInt32LE(localOffset) === localSignature &&
      archive.subarray(localNameStart, dataStart).equals(filename) &&
      archive.subarray(localOffset + 6, localOffset + 28)
        .equals(archive.subarray(centralOffset + 8, centralOffset + 30)) &&
      expectedBytes && expectedBytes.length === plainSize && !seen.has(name),
    `Invalid ZIP entry: ${name}`);
    const unpacked = inflateRawSync(archive.subarray(dataStart, dataEnd),
      { maxOutputLength: Math.max(plainSize, 1) });
    requireValue(crc32(unpacked) === crc && unpacked.equals(expectedBytes), `Corrupt ZIP entry: ${name}`);
    seen.add(name);
    localOffset = dataEnd;
    centralOffset += 46 + nameSize;
  }
  requireValue(localOffset === centralStart && centralOffset === end, 'Unexpected ZIP data');
}

export function generateDownloads(root, output, version) {
  requireValue(/^\d+\.\d+\.\d+$/.test(version), 'Invalid collection version');
  const skills = discoverSkills(root);
  const combined = new Map();
  const archives = new Map();
  for (const skill of skills) {
    const files = new Map(skill.files.map(({ path }) =>
      [`${skill.slug}/${path}`, readResource(join(root, skill.slug), path)]));
    for (const [path, content] of files) combined.set(path, content);
    archives.set(`${skill.slug}-${skill.version}.zip`, files);
  }
  archives.set(`skillpress-${version}-collection.zip`, combined);

  mkdirSync(output, { recursive: true });
  requireValue(!lstatSync(output).isSymbolicLink(), 'Download output directory must not be a symlink');
  for (const [name, files] of archives) {
    const temporary = join(output, `.${name}.${process.pid}.tmp`);
    const target = join(output, name);
    writeFileSync(temporary, createZip(files), { flag: 'wx' });
    try {
      verifyZip(readFileSync(temporary), files);
      renameSync(temporary, target);
    } finally {
      if (lstatSync(temporary, { throwIfNoEntry: false })) unlinkSync(temporary);
    }
  }
  for (const entry of readdirSync(output, { withFileTypes: true })) {
    if (entry.isFile() && generatedName.test(entry.name) && !archives.has(entry.name)) {
      unlinkSync(join(output, entry.name));
    }
  }
  return [...archives.keys()];
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const archives = generateDownloads(resolve('skills'), resolve('public/downloads'), version);
  console.log(`Generated and verified ${archives.length} skill archives.`);
}
