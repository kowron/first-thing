/* ATLAS 3D – osadzenie na stronie Serduszkarum. Dokleja się (zloz3d.py) na końcu app_atlas2.js, więc widzi DANE2, DRZEWA2, APPD i NAPP. Przejmuje otwieranie atlasu w trybie tętnic:
   duży człowiek 3D z plików atlas/3d/ (wczytywanych dopiero przy pierwszym otwarciu). Układy, których naczynia są już gotowe w 3D, wylicza U3 (wpisuje zloz3d.py); pozostałe i pojedyncze ryciny zostają w atlasie 2D.
   Bez grafiki 3D albo po błędzie otwiera się od razu atlas 2D z tętnicami. NAPP['mapa-tetnic'].open(id) i otworzAtlas(id) działają jak dotąd. */
(function () {
'use strict';
const M = NAPP['mapa-tetnic'], d = APPD['mapa-tetnic'], BAZA = 'atlas/3d/', K3 = 'naczyniarum:mapa-tetnic:a3', KA2 = 'naczyniarum:mapa-tetnic:a2', KU = 'naczyniarum:mapa-tetnic:ostatni'; if (!M || !d || !d.drzewo) return;
const wez = k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, daj = (k, v) => { try { localStorage.setItem(k, v); } catch (_) { /* bez pamięci */ } }, stary = M.open; let ap3 = null, wczyt = null, bez3 = false;
const U3 = /*UKLADY3*/['t'], PLIK = {t: 'dane3d.json', z: 'dane3d_zyly.json', o: 'dane3d_odd.json'}, UK = {a: 't', v: 'z', o: 'o'};
const TET = new Set(); for (const u of U3) (function w(n) { if (n.typ !== 'serce') TET.add(n.id); (n.c || []).forEach(w); })(u === 't' ? d.drzewo : DRZEWA2[u].drzewo);
/* czy przeglądarka narysuje model: potrzebna grafika 3D w drugiej wersji */
function moze() { if (bez3) return false; try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false; const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return typeof DecompressionStream === 'function'; } catch (_) { return false; } }
/* skrypt z pliku; gdy strona nie pozwala dołączać plików ze skryptem, treść wstawiana jest w miejscu */
const skrypt = u => new Promise((k, z) => { const s = document.createElement('script'); s.src = u; s.onload = k; s.onerror = () => { s.remove(); fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.text(); }).then(t => { const q = document.createElement('script'); q.textContent = t; document.head.append(q); k(); }).catch(z); }; document.head.append(s); });
const styl = u => new Promise((k, z) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = u; l.onload = k; l.onerror = () => { l.remove(); fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.text(); }).then(t => { const q = document.createElement('style'); q.textContent = t; document.head.append(q); k(); }).catch(z); }; document.head.append(l); });
const json = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });
/* atlas 2D nad człowiekiem 3D; po „Wróć” wraca się do 3D w to samo miejsce */
function otworz2D(p, powrot) { const t = stary.dwaD; t.poZamknieciu = powrot || null; if (p.zastepczo) bez3 = true; daj(KU, p.uklad === 'a' ? (p.zastepczo ? 'a' : '3') : p.uklad); return t.otworz({id: p.id, tablica: p.tablica, uklad: p.uklad}); }
Object.defineProperty(stary, 'dwaD', {get: () => M._ap()});
function app3() { return wczyt || (wczyt = Promise.all([styl(BAZA + 'app3d.css'), skrypt(BAZA + 'app3d.js')]).then(() => (ap3 = window.Atlas3App({drzewa: [['t', d.drzewo], ['z', DRZEWA2.z.drzewo], ['o', DRZEWA2.o.drzewo]], regiony: d.regiony, zrodlo: d.zrodlo, dane: DANE2, dane3: u => json(BAZA + PLIK[u || 't']), uklady3: () => U3, regionyU: {o: DRZEWA2.o.regiony}, plansze: window.ATLAS3D_PLANSZE ? () => Promise.all([styl(BAZA + 'plansze3d.css'), window.Plansze3D ? 1 : skrypt(BAZA + 'plansze3d.js')]).then(() => window.Plansze3D) : null, planszaDla: window.ATLAS3D_PLANSZE ? i => !Array.isArray(window.ATLAS3D_PLANSZE) || window.ATLAS3D_PLANSZE.includes(i) : null, cialo: BAZA + 'cialo/', silnik: () => (window.Atlas3D ? Promise.resolve(window.Atlas3D) : skrypt(BAZA + 'atlas3d.js').then(() => window.Atlas3D)), jezyk: () => (typeof isF === 'function' && isF() ? 'en' : 'la'), otworz2D, mini: t => 'atlas/' + t + '.min.webp'}))).catch(e => { wczyt = null; throw e; })); }
function otworz3(p) {
  const q2 = M._ap(); if (q2 && q2.otwarty) { q2.zamknij(); return new Promise(k => setTimeout(k, 90)).then(() => otworz3(p)); }                                                        // otwarcie tętnicy znad atlasu 2D
  daj(KU, '3'); const zast = e => { bez3 = true; if (window.console) console.warn('Atlas 3D:', e && e.message); M._ap().otworz({id: p.id, tablica: p.tablica, uklad: 'a'}); };
  if (ap3) return ap3.otworz(p); const z = document.createElement('div'); z.className = 'a3-zaslona'; z.textContent = 'Otwieram atlas…'; z.style.cssText = 'position:fixed;inset:0;z-index:84;display:grid;place-items:center;background:#1d1310;color:#e9d9c5;font:600 15px/1.4 var(--sans,system-ui,sans-serif)'; document.body.append(z); return app3().then(a => a.otworz(p)).catch(zast).finally(() => z.remove());
}
function otworz(id) {
  const mt = typeof id === 'string' && /^tablica:([\w-]+)(?:@(\w+))?$/.exec(id); if (!moze()) return stary(id);
  if (mt) { const t = DANE2.tablice[mt[1]]; return t && t.u.includes('t') && (!mt[2] || mt[2] === 'a') ? otworz3({tablica: mt[1]}) : (daj(KU, mt[2] || 'v'), stary(id)); }
  if (typeof id === 'string' && id) return TET.has(id) ? otworz3({id}) : (daj(KU, id[0] === 'o' ? 'o' : 'v'), stary(id));
  /* bez wskazania: tam, gdzie ostatnio – domyślnie duży człowiek */ const u = wez(KU); let a = null; try { a = JSON.parse(wez(KA2)); } catch (_) { /* zły zapis */ } return u ? (u === '3' || u === 'a' ? otworz3({}) : stary()) : a && a.u && a.u !== 'a' && !wez(K3) ? stary() : otworz3({});
}
/* przełącznik „Tętnice” w atlasie 2D wraca do człowieka 3D (woła to app.js – łatka w zloz3d.py) */
window.Atlas2App.na3D = (id, ap2, k) => { const u = UK[k || 'a']; if (!U3.includes(u) || bez3 || !moze()) return false; const b = ap3 && ap3.otwarty; otworz3(id && TET.has(id) && (u === 't') === (id[0] !== 'z' && id[0] !== 'o') ? {id} : {uklad: u}); return b || true; };
/* przyciski „W atlasie” (data-atlas): przechwycone, zanim zrobi to osadzenie atlasu 2D */
window.addEventListener('click', e => { const q = e.target.closest && e.target.closest('[data-atlas]'); if (q && !q.closest('.a2,.a3')) { e.preventDefault(); e.stopPropagation(); otworz(q.getAttribute('data-atlas')); } }, true);
M.open = otworz; window.otworzAtlas = otworz; M.sub = 'człowiek w 3D · ' + M.sub; Object.defineProperty(M, '_t3', {get: () => ap3 && ap3._t}); try { Object.defineProperty(window, '__atlas3D', {configurable: true, get: () => ap3 && ap3._t}); } catch (_) { /* tylko testy */ }
})();
