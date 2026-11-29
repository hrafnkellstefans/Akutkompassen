#!/usr/bin/env node
// Writes "shardHash" into ak_index.json: a short content hash per PM-text file (ak_XX.json).
// The app fetches each file as ak_XX.json?v=<hash>, and the service worker copies an unchanged file
// from the previous release's cache instead of downloading it again. A release that only changes
// Barn or Med hem therefore no longer makes every phone re-download ~3 MB of PM text.
//   node tools/shard-hashes.mjs          update ak_index.json (run before tools/build-seo.mjs)
//   node tools/shard-hashes.mjs --check  change nothing; fail if a hash is out of date (tests run this)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'ak_index.json');
export function hashes(index) {
  const out = {};
  for (const [area, f] of Object.entries(index.shards)) out[area] = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 12);
  return out;
}
const raw = fs.readFileSync(file, 'utf8');
const index = JSON.parse(raw);
const want = hashes(index);
const same = JSON.stringify(index.shardHash || {}) === JSON.stringify(want);
if (process.argv.includes('--check')) {
  if (!same) { console.error('ak_index.json shardHash is out of date – run node tools/shard-hashes.mjs'); process.exit(1); }
  console.log('Shard hashes up to date.');
} else if (!same) {
  // Keep the file's one-line layout: replace or append only the "shardHash" member.
  const member = '"shardHash":' + JSON.stringify(want);
  const next = /"shardHash":\{[^}]*\}/.test(raw) ? raw.replace(/"shardHash":\{[^}]*\}/, member) : raw.replace(/\}\s*$/, ',' + member + '}' + (raw.endsWith('\n') ? '\n' : ''));
  JSON.parse(next);
  fs.writeFileSync(file, next);
  console.log('Shard hashes written.');
} else console.log('Shard hashes up to date.');
