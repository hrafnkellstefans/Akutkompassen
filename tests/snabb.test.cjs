// Snabbkompass: one-page guides. They must match the PM version they were written from, and say what they are.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const guides = JSON.parse(read('snabb/guides.json')), index = JSON.parse(read('ak_index.json'));
const byId = new Map(index.docs.map(d => [d.id, d]));

test('Snabbkompass: pages are built, and each guide belongs to the current version of its PM', () => {
  execFileSync(process.execPath, [path.join(root, 'tools/build-snabb.mjs'), '--check'], {stdio: 'pipe'});
  assert.deepEqual(index.docs.filter(d => d.snabb).map(d => d.id).sort(), guides.map(g => g.id).sort());
});
test('Snabbkompass: every line cites a page that exists in the PM', () => {
  for (const g of guides) {
    const rows = [...g.tal.map(x => x[2]), ...['n', 's', 'v'].flatMap(k => g[k].map(x => x[1])), ...(g.o.rader || []).map(x => x[1]), ...g.o.tabeller.flatMap(t => t.r.map(r => r[t.h.length]))];
    for (const p of rows) assert.ok(typeof p === 'number' ? p >= 1 && p <= byId.get(g.id).np : /s\. \d/.test(p), `${g.id}: ${p}`);
  }
});
test('Snabbkompass: review status, source and link to the original are on every page', () => {
  for (const g of guides) {
    const h = read(`snabb/${g.id}/index.html`);
    assert.match(h, g.last ? /Genomläst av \S/ : /Utkast, ej genomläst/);
    assert.match(h, /inte ett officiellt dokument från Region Uppsala/);
    assert.match(h, /tar inget ansvar för innehållet/);
    assert.ok(h.includes(`godkänt ${g.pm}`) && h.includes('Original i DocPlus') && h.includes('content="noindex"'));
    assert.doesNotMatch(h, /undefined|\*\*|<script/);
  }
});
