import { randomBytes } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { seal, unseal } from '../assets/crypto.mjs';
import { readPassword } from './seal-roadmap.mjs';

if (!process.argv[2]) throw new Error('Pass the capture folder containing K2-DIALOGS.json and media/.');
const root = resolve(process.argv[2]);
const version = process.argv[3] ?? 'k2';
if (!['k2', 'k6', 'sanketa'].includes(version)) throw new Error('Unknown UI version.');
const field = version + 'Dialogs';
const {dialogs, terrain} = JSON.parse(await readFile(resolve(root, version.toUpperCase() + '-DIALOGS.json'), 'utf8'));
if (version === 'k6' && dialogs.some(d => d.missing || (d.status === 'art' &&
    (d.source !== 'RAW_CLIENT' || !(d.width > 1 && d.height > 1))))) {
  throw new Error('K6 needs native RAW_CLIENT captures with valid dimensions and resolved artwork.');
}
const output = new URL('../assets/preview/', import.meta.url);
const indexPath = new URL('index.enc.json', output);
const password = await readPassword();
if (!password) throw new Error('The roadmap password is required.');
const index = await unseal(JSON.parse(await readFile(indexPath, 'utf8')), password);
const key = await crypto.subtle.importKey('raw', Buffer.from(index.mediaKey, 'base64'),
  'AES-GCM', false, ['encrypt', 'decrypt']);
const seen = new Set();
const files = new Map();
let reused = 0;
for (const dialog of dialogs) {
  const {id, group, number, status, title} = dialog;
  if (!['main', 'intro', 'load'].includes(group) || id !== `${version}-${group}-${number}` ||
      !Number.isInteger(number) || seen.has(id) || !title || !['art', 'reserved', 'runtime'].includes(status))
    throw new Error(`Invalid UI dialog ${id}.`);
  seen.add(id);
  if (status !== 'art') continue;
  if (version === 'sanketa' && dialog.shared) {
    const original = index.k6Dialogs.find(d => d.id === 'k6-' + group + '-' + number);
    if (original?.status !== 'art' || original.width !== dialog.width || original.height !== dialog.height)
      throw new Error('Invalid shared dialog ' + id);
    continue;
  }
  const picture = await readFile(resolve(root, 'media', `${id}.webp`));
  if (picture.toString('ascii', 0, 4) !== 'RIFF' || picture.toString('ascii', 8, 12) !== 'WEBP')
    throw new Error(`Invalid UI image ${id}.`);
  const existing = await readFile(new URL(`${id}.webp.enc`, output)).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  const additionalData = Buffer.from(id);
  if (existing) {
    const previous = await crypto.subtle.decrypt({name: 'AES-GCM', iv: existing.subarray(0, 12),
      additionalData}, key, existing.subarray(12));
    if (picture.equals(Buffer.from(previous))) {
      reused++;
      continue;
    }
  }
  const iv = randomBytes(12);
  const parameters = {name: 'AES-GCM', iv, additionalData};
  const body = await crypto.subtle.encrypt(parameters, key, picture);
  const verified = await crypto.subtle.decrypt(parameters, key, body);
  if (!picture.equals(Buffer.from(verified))) throw new Error(`UI image verification failed for ${id}.`);
  files.set(id, Buffer.concat([iv, Buffer.from(body)]));
}
if (!files.size && !reused) throw new Error('No UI artwork to seal.');
if (version === 'sanketa') {
  if (!terrain?.startsWith('data:image/webp;base64,')) throw new Error('Missing Mandara backdrop.');
}
if (!files.size && (version !== 'sanketa' || index.sanketaTerrain === terrain) && JSON.stringify(index[field]) === JSON.stringify(dialogs)) {
  console.log(`All ${reused} UI previews and their catalog are current.`);
  process.exit(0);
}
const updated = {...index, [field]: dialogs, revision: randomBytes(8).toString('hex')};
if (version === 'sanketa') updated.sanketaTerrain = terrain;
const envelope = await seal(updated, password);
if ((await unseal(envelope, password)).revision !== updated.revision)
  throw new Error('The encrypted UI catalog did not verify.');
for (const [id, encrypted] of files) await writeFile(new URL(`${id}.webp.enc`, output), encrypted);
await writeFile(indexPath, JSON.stringify(envelope) + '\n');
console.log(`Sealed ${files.size} updated previews and reused ${reused} for ${seen.size} UI dialog entries.`);
