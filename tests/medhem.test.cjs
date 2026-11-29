// Med hem: link-only patient information with a QR code per link.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const {JSDOM} = require('jsdom');
const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const data = JSON.parse(read('medhem/data.json'));

test('Med hem data: unique ids, known areas and groups, https links, no stored copies', () => {
  const ids = new Set();
  for (const d of data.docs) {
    assert.ok(!ids.has(d.id), `duplicate id ${d.id}`); ids.add(d.id);
    assert.ok(data.areas[d.area], `${d.id}: unknown area ${d.area}`);
    assert.ok(['vuxen', 'barn', 'alla'].includes(d.group), `${d.id}: group`);
    assert.match(d.url, /^https:\/\//, `${d.id}: link must go to the publisher`);
    assert.ok(!d.url.includes('akutkompassen.se'), `${d.id}: no hosted copy`);
    assert.ok(d.title && d.publisher && d.checked, `${d.id}: title, publisher and check date`);
  }
  assert.ok(data.docs.some(d => d.group !== 'barn') && data.docs.some(d => d.group !== 'vuxen'));
});

test('Med hem is in the navigation of every library page', () => {
  for (const [page, href] of [['index.html', 'medhem/'], ['barn/index.html', '../medhem/'], ['om/index.html', '/medhem/'], ['pm/index.html', '/medhem/']]) {
    assert.ok(read(page).includes(`<a href="${href}">Med hem</a>`), `${page} lacks the Med hem link`);
  }
  assert.ok(read('medhem/index.html').includes('aria-current="page">Med hem'));
  assert.ok(read('sitemap.xml').includes('https://akutkompassen.se/medhem/'));
});

test('Med hem page renders cards, filters by group and shows a QR code with the link', async () => {
  const html = read('medhem/index.html').replace(/<script[^>]*><\/script>/g, '');
  const dom = new JSDOM(html, {url: 'https://akutkompassen.se/medhem/', runScripts: 'outside-only'});
  const w = dom.window;
  w.fetch = async () => ({ok: true, json: async () => JSON.parse(JSON.stringify(data))});
  w.HTMLDialogElement && (w.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); });
  w.eval(read('search-terms.js'));
  w.eval(read('medhem/qrcode.js'));
  w.eval(read('medhem/app.js'));
  await new Promise(r => setTimeout(r, 50));
  const cards = () => w.document.querySelectorAll('#results .card').length;
  assert.equal(cards(), data.docs.length);
  w.document.querySelector('[data-group="barn"]').click();
  assert.equal(cards(), data.docs.filter(d => d.group !== 'vuxen').length);
  w.document.querySelector('[data-group="all"]').click();
  const q = w.document.getElementById('q'); q.value = 'njursten'; q.oninput();
  await new Promise(r => setTimeout(r, 200));
  assert.ok(cards() >= 1 && [...w.document.querySelectorAll('#results h3')].some(h => /Njursten/.test(h.textContent)));
  w.document.querySelector('[data-qr]').click();
  assert.ok(w.document.querySelector('#qr-code svg'), 'QR code drawn');
  assert.ok(w.document.getElementById('qr-url').textContent.startsWith('https://'));
});
