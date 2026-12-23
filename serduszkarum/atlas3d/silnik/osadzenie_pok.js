/* ATLAS 3D układu pokarmowego – osadzenie na stronie Brzuszka (plik składa zloz_pok.py → tools/app_atlas_pok.js). Zakładka „Atlas” pojawia się sama, gdy istnieje NAPP['mapa-tetnic'].
   Silnik, panel, ciało i osie naczyń są wspólne z Serduszkarum (../serduszkarum/atlas/3d/), narządy i opisy – w atlas/. Wszystko pobiera się dopiero po otwarciu atlasu.
   otworzAtlas('p-zoladek'), otworzAtlas('p-zoladek@t') – od razu z tętnicami (@z – z żyłami), otworzAtlas('z-wrotna'); to samo robi atrybut data-atlas="…". */
(function () {
'use strict';
const BAZA = '../serduszkarum/atlas/3d/', BP = 'atlas/', NOT = /*NOTATKI*/{};
/*OPCJE*/
let ap = null, wczyt = null, umie = null;
const moze = () => { if (umie == null) { try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); umie = !!g && typeof DecompressionStream === 'function'; const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (_) { umie = false; } } return umie; };
/* skrypt i styl z pliku; gdy strona nie pozwala ich dołączać, treść wstawiana jest w miejscu */
const wstaw = (u, t, a, gotowe) => new Promise((k, z) => { const e = document.createElement(t); Object.assign(e, a); e.onload = k; e.onerror = () => { e.remove(); fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.text(); }).then(x => { const q = document.createElement(gotowe); q.textContent = x; document.head.append(q); k(); }).catch(z); }; document.head.append(e); });
const skrypt = u => wstaw(u, 'script', {src: u}, 'script'), styl = u => wstaw(u, 'link', {rel: 'stylesheet', href: u}, 'style'), json = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });
const silnik = () => (window.Atlas3D ? Promise.resolve(window.Atlas3D) : skrypt(BAZA + 'atlas3d.js').then(() => window.Atlas3D));
function app() { return wczyt || (wczyt = Promise.all([styl(BAZA + 'app3d.css'), skrypt(BAZA + 'app3d.js'), json(BP + 'atlas.json')]).then(([, , x]) => (ap = window.Atlas3App({...window.opcjePok(x), dane3: u => json(u === 'p' ? BP + 'dane3d_pok.json' : BAZA + (u === 'z' ? 'dane3d_zyly.json' : 'dane3d.json')), cialo: BAZA + 'cialo/', cialoB: BP, silnik, jezyk: () => (typeof isF === 'function' && isF() ? 'en' : 'la'), otworz2D: () => napis('Ta przeglądarka nie pokazuje modelu 3D. Notatki i ryciny działają bez zmian.')}))).catch(e => { wczyt = null; throw e; })); }
function napis(t, bez) { const k = document.createElement('div'); k.className = 'apk-napis'; k.setAttribute('role', 'status'); k.append(t); if (!bez) { const g = document.createElement('button'); g.type = 'button'; g.textContent = 'Zamknij'; g.onclick = () => k.remove(); k.append(g); setTimeout(() => g.focus(), 0); } document.body.append(k); return k; }
function otworz(id) {
  if (!moze()) { napis('Ta przeglądarka nie pokazuje modelu 3D. Notatki i ryciny działają bez zmian.'); return Promise.resolve(false); }
  const m = typeof id === 'string' && /^([ptz][\w-]+?)(?:@([tz]))?$/.exec(id), p = m ? {id: m[1], un: m[2]} : {}; if (ap) return ap.otworz(p); const z = napis('Otwieram atlas…', 1);
  return app().then(a => a.otworz(p)).catch(e => { if (window.console) console.warn('Atlas 3D:', e && e.message); napis('Nie udało się wczytać atlasu. Sprawdź połączenie i spróbuj jeszcze raz.'); return false; }).finally(() => z.remove());
}
NAPP['mapa-tetnic'] = {title: 'Atlas 3D', sub: 'układ pokarmowy · tętnice i żyły narządów', cta: 'Otwórz atlas', open: otworz, dlaNotatki: k => NOT[k] || null, teaser: null, get _t() { return ap && ap._t; }};
window.otworzAtlas = otworz; window.addEventListener('click', e => { const q = e.target.closest && e.target.closest('[data-atlas]'); if (q && !q.closest('.a3')) { e.preventDefault(); e.stopPropagation(); otworz(q.getAttribute('data-atlas')); } }, true); /* pod otwartym atlasem strona jest zwinięta (przewinięcie = 0); jej obserwator przewijania nie może wtedy zmieniać adresu, bo po powrocie notatka przeskoczyłaby do początku podrozdziału */
window.addEventListener('scroll', e => { if (e.target === document && document.documentElement.classList.contains('a3-on')) e.stopImmediatePropagation(); }, true); try { Object.defineProperty(window, '__atlasPok', {configurable: true, get: () => ap && ap._t}); } catch (_) { /* tylko testy */ }
})();
