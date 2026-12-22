// Akutkompassen service worker: the app starts from the copy saved on the device (fast, and works
// offline), while a new release downloads in the background. The page then offers "Uppdatera",
// and switches by itself at the next start. All files of one release come from one cache, so a page
// never mixes old and new files.
// Bump VERSION on every release (the same string as data-v in index.html, barn/index.html and medhem/index.html).
const VERSION = 'ak-v10s72-snabbkompass';
const SHELL = ['./', './index.html', './om/', './om/index.html', './pm/pm.css', './shared.css', './snabb/snabb.css', './usability.js', './search-terms.js', './popularity.js', './visitor-analytics.js', './popularity-config.js', './statistik.html', './manifest.webmanifest', './logo-v2.png', './favicon.png', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './ak_index.json', './barn/', './barn/index.html', './barn/app.js', './barn/data.json', './barn/manifest.webmanifest', './medhem/', './medhem/index.html', './medhem/app.js', './medhem/medhem.css', './medhem/qrcode.js', './medhem/data.json', './st-kompassen/', './st-kompassen/index.html',];
// cache:'reload' skips the browser's HTTP cache (GitHub Pages: max-age=600), so a new release never
// stores a ten-minute-old copy of a file from the previous one.
const fresh = url => new Request(url, {cache: 'reload'});
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(SHELL.map(fresh));
    // PM text for all areas, so search and reading work offline from the first visit.
    // Best effort: one failed area must not stop the release from installing.
    // Each file is keyed by its content hash (ak_index.json "shardHash"): a file that did not change
    // since the previous release is copied from that release's cache instead of downloaded again.
    try {
      const idx = await (await c.match('./ak_index.json')).json();
      // The one-page guides (Snabbkompass) work offline too.
      await Promise.allSettled(idx.docs.filter(d => d.snabb).map(d => c.add(fresh('./snabb/' + d.id + '/'))));
      await Promise.allSettled(Object.entries(idx.shards).map(async ([area, f]) => {
        const url = './' + f + '?v=' + encodeURIComponent((idx.shardHash || {})[area] || idx.v);
        const old = idx.shardHash && idx.shardHash[area] ? await caches.match(url) : undefined;
        if (old) return c.put(url, old);
        return c.add(fresh(url));
      }));
    } catch (err) { /* the missing areas are fetched when opened */ }
    // First visit: take over at once. A new release waits for "Uppdatera" or the next start.
    if (!self.registration.active) await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;                 // DocPlus, publishers, counters → network
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const saved = await c.match(req, {ignoreSearch: true});
    if (saved) return saved;
    try {
      const res = await fetch(req);
      if (res.ok && /\/ak_[A-Z]+\.json$/.test(url.pathname)) c.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') {
        // Offline: a PM page (pm/<id>/, made for search engines) opens the same PM in the app, whose
        // text is saved on the device; the list of all documents (pm/) opens the start page.
        const pm = /^\/pm(?:\/([^/]+))?\/?$/.exec(url.pathname.replace(/\/index\.html$/, '/'));
        if (pm) return Response.redirect(new URL(pm[1] ? './#pm=' + pm[1] : './', location).href, 302);
        // Any other page address opens the start page of its library. A page in a folder of its own
        // (akutloggen/) would look for the start page's files in that folder, so it goes to the start
        // page's own address instead.
        const lib = url.pathname.startsWith('/barn') ? 'barn/' : url.pathname.startsWith('/medhem') ? 'medhem/' : '';
        const rest = url.pathname.replace(/\/index\.html$/, '/').slice(1 + lib.length);
        if (rest.includes('/')) return Response.redirect(new URL('./' + lib, location).href, 302);
        const page = await c.match('./' + lib + 'index.html');
        if (page) return page;
      }
      return new Response('', {status: 503, statusText: 'Offline'});
    }
  })());
});
