/* ATLAS 2 – osadzenie na stronie Serduszkarum. Działa wewnątrz głównego kodu strony, za starym atlasem (app_mapa_tetnic.js), który zostaje
   wyłącznie dla układów Żyły / Oddechowy / Wszystko. Rejestruje się pod tym samym id „mapa-tetnic”, więc zakładka „Atlas”, karta w notatce
   i dyrektywa „@app mapa-tetnic” działają bez zmian. Naczynie wskazuje NAPP['mapa-tetnic'].open('t-pachowa'), window.otworzAtlas('t-pachowa')
   albo dowolny element z atrybutem data-atlas="t-pachowa" (cała tablica: "tablica:reka"). */
(function () {
'use strict';
const KEY = 'naczyniarum:mapa-tetnic:v2', KUKL = 'naczyniarum:mapa-tetnic:uklad', STARY = NAPP['mapa-tetnic'] || null, d = APPD['mapa-tetnic']; if (!d || !d.drzewo || !window.Atlas2App) return;
const wez = k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, daj = (k, v) => { try { localStorage.setItem(k, v); } catch (_) { /* bez pamięci */ } };
const stan = () => { try { return JSON.parse(wez(KEY)) || {}; } catch (_) { return {}; } };
let ap = null; const app = () => ap || (ap = window.Atlas2App({drzewo: d.drzewo, regiony: d.regiony, zrodlo: d.zrodlo, dane: DANE2, adres: f => 'atlas/' + f, jezyk: () => (typeof isF === 'function' && isF() ? 'en' : 'la'), stary: naStary}));

/* Stary atlas w układzie u ('v' żyły, 'o' oddechowy, 'all' wszystko). Czyta stan z klucza v2, więc układ zapisujemy tam przed otwarciem. */
function otworzStary(u, sel) { const s = stan(); daj(KEY, JSON.stringify({...s, sys: u, sel: u === 'all' ? sel || null : s.sel && s.sel.startsWith(u === 'v' ? 'z-' : 'o-') ? s.sel : null})); daj(KUKL, u); STARY.open(); try { if (STARY._t.state().sys !== u) STARY._t.sys(u); } catch (_) { /* stary silnik bez interfejsu */ } }
function naStary(u) { if (!STARY) return false; const sel = app()._t.state().sel; ap.przekaz(() => otworzStary(u, sel)); return true; }
/* Powrót: „Tętnice” w starym atlasie (albo wybór tętnicy z jego wyszukiwarki) otwiera nowy. Nowy staje na wierzchu, dopiero potem zamyka się stary. */
function naNowy(id) { daj(KUKL, 'a'); app().otworz({id, bezHist: true}); const x = document.querySelector('.mt [data-mt=close]'); let raz = 0; const kon = () => { if (raz++) return; window.removeEventListener('popstate', kon); if (ap.otwarty) { ap.dopiszHist(); ap._t.at().pole.focus({preventScroll: true}); } }; window.addEventListener('popstate', kon); setTimeout(kon, 300); if (x) x.click(); }
const tetnica = id => !!(id && app().D[id]), ukladStarego = () => { try { return STARY._t.state().sys; } catch (_) { return null; } };
document.addEventListener('click', e => {
  if (!e.target.closest) return; const a = e.target.closest('[data-atlas]'); if (a) { e.preventDefault(); e.stopPropagation(); return otworz(a.getAttribute('data-atlas')); }
  if (!STARY || !e.target.closest('.mt')) return; const t = e.target.closest('[data-mt=sys][data-v=a]'), r = e.target.closest('[data-mt=res]');
  if (t) { e.preventDefault(); e.stopPropagation(); let sel = null; try { sel = STARY._t.state().sel; } catch (_) { /* brak wyboru */ } naNowy(tetnica(sel) ? sel : null); }
  else if (r && ukladStarego() !== 'all' && tetnica(r.getAttribute('data-v'))) { e.preventDefault(); e.stopPropagation(); naNowy(r.getAttribute('data-v')); }
}, true);
document.addEventListener('keydown', e => { if (e.key !== 'Enter' || !STARY || !e.target.closest || !e.target.closest('.mt-search') || ukladStarego() === 'all') return; const b = document.querySelector('.mt .mt-res button.cur') || document.querySelector('.mt .mt-res button'), id = b && b.getAttribute('data-v'); if (tetnica(id)) { e.preventDefault(); e.stopPropagation(); naNowy(id); } }, true);

function otworz(id) { id = typeof id === 'string' ? id : null; const u = wez(KUKL); if (!id && STARY && ['v', 'o', 'all'].includes(u)) { const s = stan(); return otworzStary(u, s.sel); } daj(KUKL, 'a'); return app().otworz(id && id.startsWith('tablica:') ? {tablica: id.slice(8)} : {id}); }
/* Tytuł z notatek → naczynie („Tętnica pachowa”) albo tablica („Tętnice ręki”); gdy tytuł nie mówi o jednym i drugim – null. */
const TYT = {'tetnice przedramienia': 'przedramie', 'tetnice reki': 'reka', 'tetnice stopy': 'stopa', 'tetnice krezkowe': 'krezkowe', 'tetnice mozgowia': 'mozg', 'tetnice wiencowe': 'serce', 'tetnice serca': 'serce'}; let NAZ = null;
function zNazwy(t) {
  const pr = s => String(s).replace(/<[^>]*>/g, '').replace(/\([^)]*\)/g, ' ').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z\- ]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!NAZ) { NAZ = {}; (function w(q) { if (!q.typ || q.typ.startsWith('luk') || q.typ === 'kolo') { const n = pr(q.n.replace(/^t\. /, 'tętnica ').replace(/^tt\. /, 'tętnice ')); if (!(n in NAZ)) NAZ[n] = q.id; } (q.c || []).forEach(w); })(d.drzewo); for (const n in NAZ) if (n.endsWith(' lewa') && !(n.slice(0, -5) in NAZ)) NAZ[n.slice(0, -5)] = NAZ[n]; }
  const p = pr(t), c = p.split(/ i (?=tetnic|kolo|wewnetrzn|udow)/)[0].trim(); if (NAZ[c]) return NAZ[c]; for (const k in TYT) if (c === k && DANE2.tablice[TYT[k]]) return 'tablica:' + TYT[k]; return null;
}
/* Karta w notatce: trzy miniatury tablic, wczytane dopiero przy zbliżeniu do ekranu; nic się nie rusza. */
function karta(e) {
  if (!e) return; const T = Object.keys(DANE2.tablice), L = ['serce', 'calosc', 'reka', ...T].filter((t, i, a) => T.includes(t) && a.indexOf(t) === i).slice(0, 3); if (L.length === 3 && L.includes('calosc')) { L.splice(L.indexOf('calosc'), 1); L.splice(1, 0, 'calosc'); }
  const k = document.createElement('span'); k.className = 'a2-karta'; if (getComputedStyle(e).position === 'static') e.style.position = 'relative'; e.append(k);
  const rys = () => { for (const t of L) { const i = new Image(); i.alt = ''; i.decoding = 'async'; i.src = 'atlas/' + t + '.min.webp'; k.append(i); } };
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(q => q.isIntersecting)) { io.disconnect(); rys(); } }, {rootMargin: '400px'}); io.observe(e); } else rys();
}
const NT = (function n(q) { return (q.typ && q.typ !== 'luk' && q.typ !== 'luk-aorty' ? 0 : 1) + (q.c || []).reduce((s, c) => s + n(c), 0); })(d.drzewo), ile = Object.keys(DANE2.tablice).length;
NAPP['mapa-tetnic'] = {title: STARY ? STARY.title : d.tytul, sub: 'atlas · ' + NT + ' tętnic na ' + ile + ' tablicach' + (STARY ? ' · żyły · układ oddechowy' : ''), cta: 'Otwórz atlas', teaser: karta, open: otworz, zNazwy, get _t() { return Object.assign(app()._t, {stary: STARY && STARY._t}); }};
window.otworzAtlas = otworz; try { Object.defineProperty(window, '__mapaTetnic', {configurable: true, get: () => NAPP['mapa-tetnic']._t}); } catch (_) { /* tylko testy */ }
})();
