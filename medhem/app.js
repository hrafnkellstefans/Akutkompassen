'use strict';
// Med hem: links to patient information, with a QR code per link. Link only – no copies are stored.
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Only web addresses and paths on this site may become links (never javascript: or data:).
const safeUrl=u=>{const s=String(u??'').trim();return /^(https?:\/\/|\/(?!\/)|\.\.?\/)/i.test(s)?s:'#';};
const normal=s=>String(s).toLocaleLowerCase('sv').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const STOP=new Set('och i att det som en pa ar av for med till den har de inte om ett vid kan eller sa ska fran man men efter sig vara alla nar dar hos'.split(' '));
const colors={hjarta:'#b55669',lunga:'#178b9a',neuro:'#7963b6',buk:'#4d8772',tox:'#738643',trauma:'#cc7850',barn:'#c28012',allmant:'#6181b4'};
const groupLabel={vuxen:'Vuxna',barn:'Barn',alla:'Vuxna och barn'};
let data,area='all',group='all';

// ---------- search (no DOM) ----------
function termsOf(q){return normal(q).split(' ').filter(t=>t.length>1&&!STOP.has(t));}
function hit(hay,t){if(t.length<=3)return (' '+hay).includes(' '+t);if(hay.includes(t))return true;if(t.length>=6&&hay.includes(t.slice(0,-2)))return true;return false;}
const variants=t=>[t,...(typeof AkTerms!=='undefined'?AkTerms.synonyms(t).map(normal):[])];
const hayOf=d=>d._hay||(d._hay=normal([d.title,d.publisher,data.areas[d.area],d.scope,...(d.keywords||[])].join(' ')));
function searchDocs(docs,q){const terms=termsOf(q);if(!terms.length)return docs;
 const score=d=>terms.reduce((s,t)=>s+(variants(t).some(v=>hit(normal(d.title),v))?3:0),0);
 return docs.filter(d=>terms.every(t=>variants(t).some(v=>hit(hayOf(d),v)))).sort((a,b)=>score(b)-score(a));}
const inGroup=(d,g)=>g==='all'||d.group===g||d.group==='alla';

// ---------- QR ----------
let qrTrigger=null,wakeLock=null;
// The screen must not dim while the patient scans the code (Screen Wake Lock, where supported).
async function keepAwake(on){try{if(on&&navigator.wakeLock)wakeLock=await navigator.wakeLock.request('screen');else if(!on&&wakeLock){await wakeLock.release();wakeLock=null;}}catch{wakeLock=null;}}
function showQr(d){
 qrTrigger=document.activeElement;
 const qr=qrcode(0,'M');qr.addData(d.url,'Byte');qr.make();
 $('qr-title').textContent=d.title;$('qr-pub').textContent=d.publisher;$('qr-url').textContent=d.url;
 $('qr-code').innerHTML=qr.createSvgTag({cellSize:6,margin:4,scalable:true});
 const svg=$('qr-code').querySelector('svg');if(svg){svg.setAttribute('role','img');svg.setAttribute('aria-label','QR-kod till '+d.title);}
 const dlg=$('qr');if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
 keepAwake(true);
}

// ---------- page ----------
function render(){
 const q=$('q').value.trim();
 const pool=data.docs.filter(d=>inGroup(d,group));
 const base=q?searchDocs(pool,q):pool;
 const shown=base.filter(d=>area==='all'||d.area===area);
 $('areas').innerHTML=[['all','Alla områden'],...Object.entries(data.areas)].map(([id,t])=>{const n=id==='all'?base.length:base.filter(d=>d.area===id).length;return `<button class="area ${area===id?'active':''}" data-area="${id}" aria-pressed="${area===id}" style="--accent:${colors[id]||'#163c53'}"><span class="area-dot" aria-hidden="true"></span><span>${esc(t)}</span><span class="n">${n}</span></button>`;}).join('');
 document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',group===b.dataset.group));
 $('context').textContent=q?'SÖKRESULTAT':'PATIENTINFORMATION';
 $('results-heading').textContent=area==='all'?'Med hem':data.areas[area];
 $('count').textContent=`${shown.length} länkar${q?' för ”'+q+'”':''} · ${group==='all'?'vuxna och barn':groupLabel[group].toLowerCase()}`;
 $('results').innerHTML=shown.length?shown.map(d=>`<article class="card" data-doc="${esc(d.id)}" style="--accent:${colors[d.area]||'#163c53'}"><div class="card-top"><div class="card-labels"><span class="source-badge">${esc(d.format==='PDF'?'PDF':d.format==='Webbsida'?'Webbsida':'Dokument')}</span> <span class="mh-group">${esc(groupLabel[d.group]||'')}</span></div></div><h3><a href="${esc(safeUrl(d.url))}" target="_blank" rel="noopener noreferrer">${esc(d.title)}</a></h3><p class="publisher">${esc(d.publisher)}</p>${d.scope?`<p class="scope">${esc(d.scope)}</p>`:''}${d.note?`<p class="mh-note"><b>Till dig som läkare:</b> ${esc(d.note)}</p>`:''}<div class="card-meta"><span class="topic">${esc(data.areas[d.area]||'')}</span>${d.checked?`<span>Länk kontrollerad ${esc(d.checked)}</span>`:''}</div><div class="card-bottom"><div class="mh-actions"><button class="mh-btn" data-qr="${esc(d.id)}" aria-label="Visa QR-kod: ${esc(d.title)}">QR-kod</button><button class="mh-btn" data-copy="${esc(d.id)}" aria-label="Kopiera länk: ${esc(d.title)}">Kopiera länk</button></div><a href="${esc(safeUrl(d.url))}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">${d.format==='PDF'?'Öppna PDF':'Öppna'} ↗</a></div></article>`).join(''):`<div class="empty"><h3>Inga träffar</h3><p>Prova ett annat sökord eller ta bort filtren.</p><button id="empty-reset">Visa allt</button></div>`;
 document.querySelectorAll('[data-area]').forEach(b=>b.onclick=()=>{area=b.dataset.area;render();writeUrl(true);const f=document.querySelector(`[data-area="${CSS.escape(area)}"]`);if(f)f.focus();});
 document.querySelectorAll('[data-qr]').forEach(b=>b.onclick=()=>showQr(data.docs.find(d=>d.id===b.dataset.qr)));
 document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const d=data.docs.find(x=>x.id===b.dataset.copy);try{await navigator.clipboard.writeText(d.url);b.textContent='Kopierad ✓';}catch{b.textContent='Kunde inte kopiera';}setTimeout(()=>{b.textContent='Kopiera länk';},1800);});
 if($('empty-reset'))$('empty-reset').onclick=reset;
}
function reset(){const was=location.hash;area='all';group='all';$('q').value='';render();writeUrl(!!was);}
// A new search, area or group gets its own history entry, so Back returns to the previous view.
function writeUrl(push){const p=new URLSearchParams();const q=$('q').value.trim();if(q)p.set('q',q);if(area!=='all')p.set('omrade',area);if(group!=='all')p.set('grupp',group);const s=p.toString();const url=location.pathname+(s?'#'+s:'');if(url===location.pathname+location.hash)return;try{push?history.pushState({mh:1},'',url):history.replaceState(history.state,'',url);}catch{}}
function applyUrl(){const p=new URLSearchParams(location.hash.slice(1));$('q').value=p.get('q')||'';area=data.areas[p.get('omrade')]?p.get('omrade'):'all';group=['vuxen','barn'].includes(p.get('grupp'))?p.get('grupp'):'all';render();}
if(typeof document!=='undefined')(async()=>{try{const r=await fetch('./data.json?v=ak-v10s67-utan-pressor-pm');if(!r.ok)throw new Error('data');data=await r.json();
 let timer;$('q').oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{const start=!new URLSearchParams(location.hash.slice(1)).get('q')&&$('q').value.trim();render();writeUrl(!!start);},120);};
 $('reset').onclick=reset;document.querySelectorAll('button[data-group]').forEach(b=>b.onclick=()=>{group=b.dataset.group;render();writeUrl(true);});
 document.querySelectorAll('[data-query]').forEach(b=>b.onclick=()=>{$('q').value=b.dataset.query;area='all';render();writeUrl(true);window.scrollTo(0,0);});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();$('q').focus();}});
 $('qr').addEventListener('close',()=>{keepAwake(false);const t=qrTrigger;qrTrigger=null;if(t&&document.contains(t))t.focus();});
 window.addEventListener('popstate',applyUrl);applyUrl();
}catch(e){$('count').textContent='Kunde inte hämtas';$('results').innerHTML='<div class="empty"><h3>Kunde inte ladda Med hem</h3><p>Kontrollera anslutningen och försök igen.</p><button id="retry">Försök igen</button></div>';$('retry').onclick=()=>location.reload();}})();
if(typeof navigator!=='undefined'&&'serviceWorker' in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
