// Tematy w panelu: stan („12 z 18”), chwila po komplecie, okno z listą brakujących kuleczek i „Zabierz mnie tam”. Kuleczki = karty Junqueiry; tabliczki Bochenka się nie liczą.
// Rozmieszczenie (spokojne miejsca) liczy narzedzia/tematy_licz.mjs → tresc/rozmieszczenie_tematy.json. Świat gry: ../tematy.js.
import { e, guzik, esc, IKONY } from './pomoc.js';
import { czytaj, zapisz, odkryte } from './magazyn.js';
import { BAZA, KR, KRAINY, ustawDane } from './dane.js';
import { TEMATY, tematKrainy } from './tematy-lista.js';
import ROZ from '../tresc/rozmieszczenie_tematy.json'; import * as NS from './nauka-stan.js'; // [nauka] wołane dopiero przy rysowaniu
import css from '../tematy.css';

if (typeof document != 'undefined' && !document.getElementById('gra-tematy-css')) { const s = document.createElement('style'); s.id = 'gra-tematy-css'; s.textContent = css; document.head.append(s) }
// karta, której struktura leży w ścianie innego odcinka, należy do tematu tego odcinka
{ let zm = 0; for (const id in ROZ.kraina || {}) { const k = BAZA.po[id]; if (k && KR[ROZ.kraina[id]] && k.kraina != ROZ.kraina[id]) { k.kraina = ROZ.kraina[id]; zm++ } } if (zm) ustawDane({ karty: BAZA.karty }) }

/** gdzie leży kuleczka: { klucz świata, m: spokojne miejsce, s, sw, we, dalej } */
const GDZIE = {}; for (const kl in ROZ.swiaty) { const z = ROZ.swiaty[kl]; for (const m of z.miejsca) for (const [id, s, x] of m.karty) GDZIE[id] ||= { klucz: kl, m, s, x, sw: z.sw || kl, we: z.we, dalej: z.dalej, od: z.od } }
/** kolejność na drodze: świat, miejsce zejścia, miejsce w środku */ const SWI = Object.keys(ROZ.swiaty), po_ = g => g ? Math.max(0, SWI.indexOf(g.sw)) * 1e8 + (g.od ?? g.s) * 1e4 + (g.we ? g.s : 0) : 0;
export const dokad = id => GDZIE[id] || null;

/** lista tematów, które mają w tej wersji choć jedną kuleczkę, w kolejności drogi */
let spis = null; export function tematy() {
  if (spis && spis.karty == BAZA.karty) return spis; const L = TEMATY.map(t => ({ ...t, krainy: t.krainy.filter(k => KR[k]) })); for (const kr of KRAINY) if (!TEMATY.some(t => t.krainy.includes(kr.id))) L.push({ id: kr.id, n: kr.n, gdzie: 'w tej części', krainy: [kr.id] });
  const kol = t => Math.min(...t.krainy.map(k => KRAINY.findIndex(q => q.id == k))); for (const t of L) t.karty = BAZA.karty.filter(k => k.zr == 'J' && t.krainy.includes(k.kraina)); spis = L.filter(t => t.karty.length).sort((a, b) => kol(a) - kol(b)); spis.karty = BAZA.karty; return spis }
export const tematId = id => tematy().find(t => t.id == id);
export const tematKarty = k => tematId(tematKrainy(k.kraina));
/** stan tematu: { t, n, ile, brak: [karty], ok } */
export function stanTematu(id) { const t = typeof id == 'object' ? id : tematId(id); if (!t) return null; const o = odkryte(), brak = t.karty.filter(k => !o[k.id]), n = t.karty.length; return { t, n, ile: n - brak.length, brak, ok: !brak.length } }
export const stanKrainy = kr => stanTematu(tematKrainy(kr));
export const kuleczek = n => n == 1 ? '1 kuleczki' : `${n} kuleczek`; // „brakuje…”
const zaliczonych = () => tematy().filter(t => stanTematu(t).ok).length;

/** to, co panel trzyma na ekranie: licznik przy nazwie krainy i napis po komplecie */
export function ekranTematow({ G, mi, otworz }) {
  const li = guzik('gra-tl', '', 'Tematy: czego brakuje'); li.hidden = true; mi.append(li); li.addEventListener('click', ev => { ev.stopPropagation(); otworz() }); const ba = e('div', 'gra-tban'); ba.setAttribute('role', 'status'); G.append(ba); let kr = null, czas = 0;
  const odswiez = k => { if (k) kr = k; const s = kr && stanKrainy(kr); li.hidden = !s; if (!s) return; li.classList.toggle('ok', s.ok); li.innerHTML = s.ok ? '<i>✓</i>temat zaliczony' : `<i></i>${s.ile} z ${s.n}`; { const u = NS.jestCoPytac() ? NS.umiemTemat(s.t).umiem : 0; if (u) li.innerHTML += `<em>umiem ${u}${s.ok ? ' z ' + s.n : ''}</em>` } li.setAttribute('aria-label', `${s.t.n}: zebrane kuleczki ${s.ile} z ${s.n}${s.ok ? ', temat zaliczony' : ''}. Pokaż tematy`) };
  return {
    odswiez,
    /** po zebraniu karty k: gdy to była ostatnia w temacie – napis (raz na temat) i zwrot tematu */
    zebrana(k) { odswiez(); const t = tematKarty(k); if (!t) return null; const s = stanTematu(t); li.classList.remove('hop'); void li.offsetWidth; li.classList.add('hop'); if (!s.ok) return null; const b = czytaj('tematy', {}); if (b[t.id]) return null; b[t.id] = Math.floor(Date.now() / 1000); zapisz('tematy', b); const z = zaliczonych(), w = tematy().length; ba.innerHTML = `<i>✓</i><span><b>Temat zaliczony: ${esc(t.n)}</b><small>${z == w ? 'To był ostatni. Cały przewód poznany!' : `Wszystkie kuleczki zebrane (${s.n}). Zaliczone tematy: ${z} z ${w}`}</small></span>`; ba.classList.add('w'); clearTimeout(czas); czas = setTimeout(() => ba.classList.remove('w'), 6500); return t },
    zniszcz() { clearTimeout(czas) },
  };
}

/** okno tematów: stan każdego i lista brakujących, pogrupowana według spokojnych miejsc */
export function oknoTematow(okna, { idz, krainaTeraz, dziennik, kolokwium }) {
  const tu = tematKrainy(krainaTeraz() || ''), el = e('div', 'gra-dz gra-tem'), pudlo = e('div', 'gra-pudlo'), x = guzik('gra-x', IKONY.x, 'Zamknij tematy'), nagl = e('header', 'gra-nagl', `<h2 id="gra-tem-t">Tematy</h2><span class="gra-licz"></span>`), cialo = e('div', 'gra-spis'); cialo.tabIndex = -1; nagl.append(x); el.setAttribute('aria-labelledby', 'gra-tem-t');
  const opis = e('p', 'gra-tem-op', 'Temat jest zaliczony, gdy zbierzesz wszystkie jego kuleczki. Leżą w spokojnych, oświetlonych miejscach. Możesz iść dalej i wrócić po resztę, kiedy chcesz.' + (NS.jestCoPytac() ? ' „Umiem” rośnie, gdy dobrze odpowiadasz na pytania.' : '')); if (dziennik) { const d = guzik('gra-tem-dz', `${IKONY.dziennik}<span>Dziennik wszystkich kart</span>`); d.addEventListener('click', () => { okna.zamknij(win); dziennik() }); opis.append(d) } pudlo.append(nagl, cialo); el.append(pudlo);
  const otw = new Set([stanTematu(tu)?.ok === false ? tu : tematy().find(t => !stanTematu(t).ok)?.id]);
  function rysuj() {
    const L = tematy(), gora = cialo.scrollTop; nagl.querySelector('.gra-licz').innerHTML = `<b>${zaliczonych()}</b> z ${L.length} zaliczonych`; cialo.textContent = ''; cialo.append(opis);
    for (const t of L) { const s = stanTematu(t), k = KR[t.krainy[0]]?.k || '#c37', sek = e('section', 'gra-kraina' + (s.ok ? ' ok' : '')), h = e('h3'), b = guzik('gra-krain', `<i style="background:${k}">${s.ok ? '✓' : ''}</i><span class="n">${esc(t.n)}${t.id == tu ? '<em>tu jesteś</em>' : ''}</span><span class="c">${s.ok ? 'zaliczony' : `${s.ile} z ${s.n}`}${NS.jestCoPytac() ? `<small>umiem ${NS.umiemTemat(t).umiem} z ${s.n}</small>` : ''}</span>${IKONY.dol}<span class="pas"><span style="width:${100 * s.ile / s.n}%;background:${k}"></span></span>`); b.dataset.t = t.id; b.setAttribute('aria-expanded', otw.has(t.id)); h.append(b); sek.append(h);
      if (otw.has(t.id)) { const d = e('div', 'gra-brak'); if (kolokwium && NS.jestCoPytac() && s.ile >= 4) { const b = guzik('gra-druk nau-kol', `${IKONY.graj}<span>Kolokwium z tego odcinka</span>`); b.addEventListener('click', () => kolokwium(t)); d.append(b) } if (s.ok) d.append(e('p', '', 'Wszystkie kuleczki zebrane. Karty czekają w dzienniku.')); else { const gr = new Map(); for (const q of s.brak) { const g = GDZIE[q.id], kl = g ? g.m.id : '?'; if (!gr.has(kl)) gr.set(kl, { g, L: [] }); gr.get(kl).L.push(q) } let nr = 0; d.append(e('p', '', `Brakuje ${kuleczek(s.brak.length)}, ${gr.size == 1 ? 'w jednym spokojnym miejscu' : `w ${gr.size} spokojnych miejscach`}:`)); const ul = e('ul'); for (const { g, L: Q } of [...gr.values()].sort((a, b) => po_(a.g) - po_(b.g))) { nr++; const li = e('li'), op = Q.map(q => q.miejsce?.opis).filter(Boolean); li.append(e('div', 'tx', `<b>${esc(g?.m.n || 'na trasie')}</b><small>${esc(op[0] || '')}${op.length > 1 ? ` i ${op.length - 1} ${op.length == 2 ? 'inna' : op.length < 6 ? 'inne' : 'innych'}` : ''}</small>`), e('span', 'ku', '<i></i>'.repeat(Q.length))); const go = guzik('gra-druk', `${IKONY.idz}<span>Zabierz mnie tam</span>`); go.dataset.id = Q[0].id; li.append(go); ul.append(li) } d.append(ul) } sek.append(d) } cialo.append(sek) } cialo.scrollTop = gora }
  cialo.addEventListener('click', ev => { const t = ev.target.closest('[data-t]'), g = ev.target.closest('[data-id]'); if (g) idz(BAZA.po[g.dataset.id]); else if (t) { const id = t.dataset.t; otw.has(id) ? otw.delete(id) : otw.add(id); rysuj(); cialo.querySelector(`[data-t="${id}"]`)?.focus({ preventScroll: true }) } });
  rysuj(); const win = okna.otworz({ el, nazwa: 'tematy', fokus: x }); x.addEventListener('click', () => okna.zamknij(win)); const s = cialo.querySelector(`[data-t="${tu}"]`)?.closest('section'); if (s) cialo.scrollTop = Math.max(0, s.offsetTop - cialo.offsetTop - 8); return win;
}
