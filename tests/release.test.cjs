// Release checks added after the external review (29 Nov 2026): CSP, shard hashes, safe links, no snabbguides.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const {execFileSync} = require('child_process');
const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const run = (...a) => execFileSync(process.execPath, a, {cwd: root, encoding: 'utf8'});

test('Each app page has an up-to-date Content-Security-Policy (node tools/csp.mjs)', () => {
  run('tools/csp.mjs', '--check');
  for (const p of ['index.html', 'barn/index.html', 'medhem/index.html']) {
    const m = /<meta http-equiv="Content-Security-Policy" content="([^"]+)">/.exec(read(p));
    assert.ok(m, `${p}: no CSP`);
    assert.match(m[1], /object-src 'none'/); assert.doesNotMatch(m[1], /script-src[^;]*'unsafe-inline'/);
    assert.ok(read(p).indexOf(m[0]) < read(p).indexOf('<script'), `${p}: CSP must come before the first script`);
  }
});

test('ak_index.json shardHash matches the PM-text files (node tools/shard-hashes.mjs)', () => {
  run('tools/shard-hashes.mjs', '--check');
});

test('Links are only rendered through safeUrl, and javascript: never becomes a link', () => {
  for (const p of ['index.html', 'barn/app.js', 'medhem/app.js']) {
    const src = read(p);
    assert.ok(src.includes('const safeUrl='), `${p}: safeUrl missing`);
    assert.doesNotMatch(src, /href="\$\{(esc\()?(d|r)\.url\)?\}"/, `${p}: a link bypasses safeUrl`);
  }
  const src = read('medhem/app.js');
  const safeUrl = new Function(src.match(/const safeUrl=[^\n]+/)[0] + 'return safeUrl;')();
  assert.equal(safeUrl('javascript:alert(1)'), '#');
  assert.equal(safeUrl(' data:text/html,x'), '#');
  assert.equal(safeUrl('//evil.example'), '#');
  assert.equal(safeUrl('https://www.1177.se/'), 'https://www.1177.se/');
});

test('The old PDF snabbguides are gone and the clinical-responsibility note is visible on every app page', () => {
  assert.ok(!fs.existsSync(path.join(root, 'akutversioner')), 'akutversioner/ still exists');
  for (const p of ['index.html', 'sw.js', 'ak_index.json', 'tools/build-seo.mjs', 'sitemap.xml', 'pm/index.html'])
    assert.doesNotMatch(read(p), /summaryUrl|akutversioner|acute-version/, p);
  for (const p of ['index.html', 'barn/index.html', 'medhem/index.html']) assert.match(read(p), /<p class="clinical-note">/, p);
});
