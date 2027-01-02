// Światy (w kodzie: tematy) w panelu: stan („12 z 18”), chwila po zaliczeniu, okno z listą: ile brakuje kuleczek, „Zabierz mnie tam” i 5 pytań. Kuleczki = karty Junqueiry; tabliczki Bochenka się nie liczą.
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
/** stan świata: { t, n, ile, brak: [karty], kul: komplet kuleczek, pyt: pytania zaliczone (albo wyłączone), ok: świat zaliczony, trzeba: ilu kuleczek brakuje, żeby można było zacząć pytania } */
export function stanTematu(id) { const t = typeof id == 'object' ? id : tematId(id); if (!t) return null; const o = odkryte(), brak = t.karty.filter(k => !o[k.id]), n = t.karty.length, kul = !brak.length, pyt = !NS.pytaniaWl() || !!NS.wynik(t.id).zal; return { t, n, ile: n - brak.length, brak, kul, pyt, ok: kul && pyt, trzeba: Math.max(0, NS.odIlu(t) - (n - brak.length)) } }
export const stanKrainy = kr => stanTematu(tematKrainy(kr));
export const kuleczek = n => n == 1 ? '1 kuleczki' : `${n} kuleczek`; // „brakuje…”
export const kuleczki = n => n == 1 ? '1 kuleczkę' : n % 10 > 1 && n % 10 < 5 && !(n % 100 > 11 && n % 100 < 15) ? `${n} kuleczki` : `${n} kuleczek`; // „zbierz jeszcze…”
/** zapis chwili zaliczenia świata */ export const zaliczony = t => { const b = czytaj('tematy', {}); b[t.id] ||= Math.floor(Date.now() / 1000); zapisz('tematy', b) };
export const zaliczonych = () => tematy().filter(t => stanTematu(t).ok).length;

/** to, co panel trzyma na ekranie: licznik przy nazwie krainy i napis po komplecie */
export function ekranTematow({ G, mi, otworz }) {
  const li = guzik('gra-tl', '', 'Światy: czego brakuje'); li.hidden = true; mi.append(li); li.addEventListener('click', ev => { ev.stopPropagation(); otworz() }); const ba = e('div', 'gra-tban'); ba.setAttribute('role', 'status'); G.append(ba); let kr = null, czas = 0;
  const odswiez = k => { if (k) kr = k; const s = kr && stanKrainy(kr); li.hidden = !s; if (!s) return; li.classList.toggle('ok', s.ok); li.classList.toggle('pyt', s.kul && !s.pyt); li.innerHTML = s.ok ? '<i>✓</i>świat zaliczony' : s.kul ? '<i>?</i>zostało 5 pytań' : `<i></i>${s.ile} z ${s.n}`; li.setAttribute('aria-label', `${s.t.n}: ${s.ok ? 'świat zaliczony' : s.kul ? 'wszystkie kuleczki zebrane, zostało 5 pytań' : `zebrane kuleczki ${s.ile} z ${s.n}`}. Pokaż światy`) };
  return {
    odswiez,
    /** nowa kuleczka z karty k: gdy właśnie nią zaliczył się świat (pytania były wcześniej albo są wyłączone) – napis i zwrot świata */
    zebrana(k) { odswiez(); const t = tematKarty(k); if (!t) return null; const s = stanTematu(t); li.classList.remove('hop'); void li.offsetWidth; li.classList.add('hop'); if (!s.ok) return null; zaliczony(t); const z = zaliczonych(), w = tematy().length; ba.innerHTML = `<i>✓</i><span><b>Świat zaliczony: ${esc(t.n)}</b><small>${z == w ? 'To był ostatni. Cały przewód poznany!' : `Zaliczone światy: ${z} z ${w}`}</small></span>`; ba.classList.add('w'); clearTimeout(czas); czas = setTimeout(() => ba.classList.remove('w'), 6500); return t },
    zniszcz() { clearTimeout(czas) },
  };
}

/** okno tematów: stan każdego i lista brakujących, pogrupowana według spokojnych miejsc */
export function oknoTematow(okna, { idz, krainaTeraz, dziennik, kolokwium }) {
  const tu = tematKrainy(krainaTeraz() || ''), el = e('div', 'gra-dz gra-tem'), pudlo = e('div', 'gra-pudlo'), x = guzik('gra-x', IKONY.x, 'Zamknij listę światów'), nagl = e('header', 'gra-nagl', `<h2 id="gra-tem-t">Światy</h2><span class="gra-licz"></span>`), cialo = e('div', 'gra-spis'); cialo.tabIndex = -1; nagl.append(x); el.setAttribute('aria-labelledby', 'gra-tem-t');
  const opis = e('p', 'gra-tem-op', (NS.pytaniaWl() ? `Świat jest zaliczony, gdy masz wszystkie jego kuleczki i co najmniej ${NS.PROG} dobre odpowiedzi z ${NS.ILE}. ` : 'Świat jest zaliczony, gdy masz wszystkie jego kuleczki. ') + 'Kuleczki leżą w jasnych, spokojnych miejscach. Możesz iść dalej i wrócić po resztę, kiedy chcesz.'); if (dziennik) { const d = guzik('gra-tem-dz', `${IKONY.dziennik}<span>Dziennik wszystkich kart</span>`); d.addEventListener('click', () => { okna.zamknij(win); dziennik() }); opis.append(d) } pudlo.append(nagl, cialo); el.append(pudlo);
  const cel = NS.start.cel || tu; NS.start.cel = null; const otw = new Set([cel != tu ? cel : stanTematu(tu)?.ok === false ? tu : tematy().find(t => !stanTematu(t).ok)?.id]);
  function rysuj() {
    const L = tematy(), gora = cialo.scrollTop; nagl.querySelector('.gra-licz').innerHTML = `<b>${zaliczonych()}</b> z ${L.length} zaliczonych`; cialo.textContent = ''; cialo.append(opis);
    for (const t of L) { const s = stanTematu(t), k = KR[t.krainy[0]]?.k || '#c37', sek = e('section', 'gra-kraina' + (s.ok ? ' ok' : '')), h = e('h3'), b = guzik('gra-krain', `<i style="background:${k}">${s.ok ? '✓' : ''}</i><span class="n">${esc(t.n)}${t.id == tu ? '<em>tu jesteś</em>' : ''}</span><span class="c">${s.ok ? 'zaliczony' : `kuleczki ${s.ile} z ${s.n}`}${s.ok || !NS.pytaniaWl() ? '' : `<small>${s.pyt ? 'pytania ✓' : (w => w.n ? `pytania ${w.naj} z ${NS.ILE}` : s.trzeba ? '' : 'pytania czekają')(NS.wynik(t.id))}</small>`}</span>${IKONY.dol}<span class="pas"><span style="width:${100 * s.ile / s.n}%;background:${k}"></span></span>`); b.dataset.t = t.id; b.setAttribute('aria-expanded', otw.has(t.id)); h.append(b); sek.append(h);
      if (otw.has(t.id)) { const d = e('div', 'gra-brak'); if (kolokwium && NS.pytaniaWl()) { const w = NS.wynik(t.id); if (s.trzeba) d.append(e('p', '', `5 pytań: zbierz najpierw jeszcze ${kuleczki(s.trzeba)}.`)); else { const b = guzik('gra-druk nau-kol' + (s.pyt ? '' : ' nau-zolty'), `${IKONY.graj}<span>${s.pyt ? 'Jeszcze raz: inne 5 pytań' : w.n ? 'Inne 5 pytań' : '5 pytań ' + (t.z || '')}</span>`); b.addEventListener('click', () => kolokwium(t)); d.append(b, e('p', '', s.pyt ? `Pytania zaliczone${w.naj ? `: ${w.naj} z ${NS.ILE}` : ''}.` : w.n ? `Ostatnio dobrze: ${w.ost} z ${NS.ILE}. Trzeba ${NS.PROG}.` : s.kul ? 'Kuleczki zebrane. Zostały tylko pytania.' : `Pytamy tylko o karty, które już masz. Zaliczenie: ${NS.PROG} z ${NS.ILE}.`)) } } if (s.kul) d.append(e('p', '', s.ok ? 'Wszystkie kuleczki zebrane. Karty czekają w dzienniku.' : 'Karty do powtórzenia są w dzienniku.')); else { const gr = new Map(); for (const q of s.brak) { const g = GDZIE[q.id], kl = g ? g.m.id : '?'; if (!gr.has(kl)) gr.set(kl, { g, L: [] }); gr.get(kl).L.push(q) } let nr = 0; d.append(e('p', '', `Brakuje ${kuleczek(s.brak.length)}, ${gr.size == 1 ? 'w jednym spokojnym miejscu' : `w ${gr.size} spokojnych miejscach`}:`)); const ul = e('ul'); for (const { g, L: Q } of [...gr.values()].sort((a, b) => po_(a.g) - po_(b.g))) { nr++; const li = e('li'), op = Q.map(q => q.miejsce?.opis).filter(Boolean); li.append(e('div', 'tx', `<b>${esc(g?.m.n || 'na trasie')}</b><small>${esc(op[0] || '')}${op.length > 1 ? ` i ${op.length - 1} ${op.length == 2 ? 'inna' : op.length < 6 ? 'inne' : 'innych'}` : ''}</small>`), e('span', 'ku', '<i></i>'.repeat(Q.length))); const go = guzik('gra-druk', `${IKONY.idz}<span>Zabierz mnie tam</span>`); go.dataset.id = Q[0].id; li.append(go); ul.append(li) } d.append(ul) } sek.append(d) } cialo.append(sek) } cialo.scrollTop = gora }
  cialo.addEventListener('click', ev => { const t = ev.target.closest('[data-t]'), g = ev.target.closest('[data-id]'); if (g) idz(BAZA.po[g.dataset.id]); else if (t) { const id = t.dataset.t; otw.has(id) ? otw.delete(id) : otw.add(id); rysuj(); cialo.querySelector(`[data-t="${id}"]`)?.focus({ preventScroll: true }) } });
  rysuj(); const win = okna.otworz({ el, nazwa: 'tematy', fokus: x }); x.addEventListener('click', () => okna.zamknij(win)); const s = cialo.querySelector(`[data-t="${cel}"]`)?.closest('section'); if (s) cialo.scrollTop = Math.max(0, s.offsetTop - cialo.offsetTop - 8); return win;
}
