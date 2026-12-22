#!/usr/bin/env node
// Snabbkompass: en sida per PM med det som behövs för beslut under ett pågående pass.
//   snabb/guides.json (handskriven, varje rad med sidhänvisning till PM:et) → snabb/<id>/index.html
// Guiden hör till en bestämd version av PM:et (fältet "pm" = PM:ets godkännandedatum). När PM:et får ett
// nytt datum tas knappen i appen bort av sig själv och bygget stannar, tills guiden har gåtts igenom.
// Kör: node tools/build-snabb.mjs [--check]     (före tools/build-seo.mjs)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = f => path.join(root, f), read = f => fs.readFileSync(file(f), 'utf8');
const CHECK = process.argv.includes('--check');
const guides = JSON.parse(read('snabb/guides.json')), raw = read('ak_index.json'), index = JSON.parse(raw);
const byId = new Map(index.docs.map(d => [d.id, d]));
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const src = p => p == null ? '' : `&nbsp;<span class="p">${typeof p === 'number' ? 's.&nbsp;' + p : esc(p).replace(/ /g, '&nbsp;')}</span>`;
const POINTS = {n: ['Nu', 0], o: ['Överväg', 90], s: ['Se upp', 180], v: ['Vidare', 270]};

// The compass: ring, ticks and a needle. The needle points at the section it stands beside.
const ticks = (n, r1, r2, skip) => Array.from({length: n}, (_, i) => i).filter(i => !skip || i % skip).map(i => {
  const a = i * 2 * Math.PI / n, f = v => (50 + v).toFixed(1);
  return `M${f(Math.sin(a) * r1)} ${f(-Math.cos(a) * r1)}L${f(Math.sin(a) * r2)} ${f(-Math.cos(a) * r2)}`;
}).join('');
const dial = deg => `<svg class="dial" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><path class="t" d="${ticks(4, 44, 34)}"/><path class="nd" transform="rotate(${deg} 50 50)" d="M50 12L62 52H38Z"/><path class="nt" transform="rotate(${deg} 50 50)" d="M50 84L60 52H40Z"/></svg>`;
const rose = `<svg class="rose" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47"/><path d="${ticks(72, 47, 43, 6)}"/><path class="b" d="${ticks(12, 47, 40)}"/><path class="nd" d="M50 8L57 50H43Z"/><path class="nt" d="M50 92L57 50H43Z"/></svg>`;

const list = (rows, ol) => `<${ol ? 'ol' : 'ul'}>${rows.map(([t, p]) => `<li>${rich(t)}${src(p)}</li>`).join('')}</${ol ? 'ol' : 'ul'}>`;
const TONE = {g: 'Låg risk', y: 'Mellanrisk', r: 'Hög risk'};
const table = t => `<table class="c${t.h.length}"><thead><tr>${t.h.map(h => `<th scope="col">${rich(h)}</th>`).join('')}</tr></thead><tbody>${t.r.map(r => {
  const k = t.h.length, tone = r[k + 1];
  return `<tr${tone ? ` class="${tone}"` : ''}>${r.slice(0, k).map((c, i) => `<td>${tone && !i ? `<span class="vh">${TONE[tone]}: </span>` : ''}${rich(c)}${i === k - 1 ? src(r[k]) : ''}</td>`).join('')}</tr>`;
}).join('')}</tbody></table>`;
const section = (key, body, extra = '') => {const [name, deg] = POINTS[key]; return `<section class="${key}"><h2>${dial(deg)}${name}${extra}</h2>${body}</section>`;};

function page(g) {
  const d = byId.get(g.id), styr = g.styr || g.id, ok = g.last;
  return `<!DOCTYPE html>
<html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(g.titel)} – Snabbkompass | Akutkompassen</title>
<meta name="robots" content="noindex"><meta name="generator" content="Akutkompassen build-snabb">
<meta name="theme-color" content="#12303f"><link rel="icon" href="../../favicon.png"><link rel="stylesheet" href="../snabb.css?v=${esc(index.v)}"></head>
<body><main>
<header>${rose}<p class="top"><a href="../../#pm=${esc(g.id)}">‹ Akutkompassen</a></p>
<p class="tag">Snabbkompass${ok ? ` · Genomläst av ${esc(ok.av)}` : ' <span>Utkast, ej genomläst</span>'}</p>
<h1>${esc(g.titel)}</h1><p class="kurs">${esc(g.kurs)}</p></header>
<dl class="tal">${g.tal.map(([v, t, p]) => `<div><dt>${esc(t)}${src(p)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
${section('n', list(g.n, true))}
${section('o', g.o.tabeller.map(table).join('') + (g.o.rader ? list(g.o.rader) : ''), `<small>${esc(g.o.rubrik)}</small>`)}
<div class="two">${section('s', list(g.s))}
${section('v', list(g.v))}</div>
${g.oklart.length ? `<aside><b>Oklart i PM:et</b>${list(g.oklart.map(t => [t]))}</aside>` : ''}
<footer><p class="st${ok ? ' ok' : ''}">${ok ? `Genomläst av ${esc(ok.av)} ${esc(ok.datum)}` : 'Utkast, ej genomläst'}</p>
<p class="dis"><b>Bra att veta.</b> Snabbkompassen är gjord för att spara dig tid på passet. Den är en privat sammanfattning, inte ett officiellt dokument från Region Uppsala. Trots genomläsning kan det finnas fel, och jag tar inget ansvar för innehållet eller för hur det används. Kontrollera doser och viktiga beslut mot originalet, och lita på din egen kliniska bedömning.</p>
<p>Sammanfattar DocPlusSTYR-${esc(styr)}, godkänt ${esc(g.pm)}. Sidnumren gäller PM:et.</p>
<p class="act"><a href="${esc(d.url)}" target="_blank" rel="noopener">Original i DocPlus ↗</a><a href="../../#pm=${esc(g.id)}">Läs hela PM:et</a></p></footer>
</main></body></html>
`;
}

const problems = [], out = new Map(), live = new Map();
for (const g of guides) {
  const d = byId.get(g.id);
  if (!d) {problems.push(`${g.id} ${g.titel}: PM:et finns inte i biblioteket`); continue;}
  if (d.publishedOn !== g.pm) {problems.push(`${g.id} ${g.titel}: guiden bygger på PM godkänt ${g.pm}, biblioteket har ${d.publishedOn}. Gå igenom guiden.`); continue;}
  live.set(g.id, g.pm); out.set(`snabb/${g.id}/index.html`, page(g));
}
// The app shows the button when "snabb" is the PM's own approval date.
for (const d of index.docs) {delete d.snabb; if (live.has(d.id)) d.snabb = live.get(d.id);}
out.set('ak_index.json', JSON.stringify(index) + (raw.endsWith('\n') ? '\n' : ''));
const stale = fs.readdirSync(file('snabb'), {withFileTypes: true}).filter(e => e.isDirectory() && !live.has(e.name)).map(e => e.name);
if (CHECK) {
  for (const [f, t] of out) if (!fs.existsSync(file(f)) || read(f) !== t) problems.push(`${f} är inte ombyggd`);
  for (const s of stale) problems.push(`snabb/${s}/ saknar guide`);
} else {
  for (const [f, t] of out) {fs.mkdirSync(path.dirname(file(f)), {recursive: true}); fs.writeFileSync(file(f), t);}
  for (const s of stale) fs.rmSync(file(`snabb/${s}`), {recursive: true});
}
if (problems.length) {console.error('Snabbkompass:\n- ' + problems.join('\n- ')); process.exit(1);}
console.log(`Snabbkompass: ${live.size} guider${CHECK ? ' är aktuella' : ''}.`);
