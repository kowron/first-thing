// Cała trasa: cztery duże światy we wspólnych milimetrach atlasu – gora (wargi → wpust), cienkie (żołądek → zastawka krętniczo-kątnicza, jedna rura), grube (jelito ślepe → odbyt), wyrostek – i przejścia między nimi bez cięcia.
// Każdy świat ma to samo API: ru, g, K, karty, wejscia, wsp, przystanki, kraina(s), ramka(w), otworz, zblizenie, rytm, pchnij, rysuj(e), dobuduj(s, ms, przód, tył, kierunek), unos?(g).
import { cl, gl, lerp, TAU } from '../silnik/rura.js'; import { gora } from './gora.js'; import { zoladek } from './zoladek.js'; import { jelitaKroki } from './jelita.js'; import { polacz } from './wpust.js'; import { otwarcie } from './zastawka.js';
const { max, min, abs, sin } = Math;
/** o: {dane: {trasa, usta, zoladek, jelita} (json-y torów), jakosc, telefon, naNowy(swiat)} */
export function calosc({ dane, jakosc = 1, telefon, naNowy }) {
  const go = zGory(gora({ tor: dane.usta, przelykTor: dane.zoladek.tory.find(t => t.id == 'p-przelyk'), jakosc })), J = { swiaty: { gora: go }, lista: [go], KOLEJ: ['gora', 'cienkie', 'grube', 'wyrostek'], stan: { final: 0, zew: 0, prosi: 0, otw: 0 }, przejscia: {}, FINAL: null, start: { sw: go, s: go.start.s, x: go.start.x }, auto: () => null, sasiedzi: () => [], gotowe: false };
  naNowy?.(go); let jl = null, wp = null;
  /** reszta trasy powstaje w tle zaraz po starcie (albo od razu, gdy ktoś skacze z mapy) */
  let praca = null; J.dolacz = () => { if (J.gotowe) return; praca ||= kroki(); while (!praca.next().done); };
  /** jeden krok dołączania; true = cała trasa gotowa */
  J.krok = () => { if (J.gotowe) return true; praca ||= kroki(); return !!praca.next().done };
  function* kroki() { const prz = zoladek(dane.zoladek, dane.trasa); jl = yield* jelitaKroki({ tor: dane.jelita, jakosc, telefon, przed: prz, katGrube: dane.trasa.katGrube }); yield; J.gotowe = true; Object.assign(J.swiaty, jl.swiaty); J.lista.push(...jl.lista); J.FINAL = jl.FINAL; J.stan = Object.assign(jl.stan, { final: 0 }); J.zoladek = prz;
    const C = jl.swiaty.cienkie, B = jl.swiaty.grube, za = B.wsp.zastawka, ru = C.ru, w = C.wsp.wpust; wp = polacz(go, C); C.mat[0].uniforms.uZblM.value = 1;
    // powrót: bąbel powietrza (odbicie) unosi maskotkę z krzywizny większej do wpustu
    C.wejscia.push({ id: 'do-przelyku', n: 'powrót do przełyku', s: dane.trasa.babel?.s ?? w.s + 6, th: dane.trasa.babel?.th ?? .72, kr: 0, rura: 'przelyk', przycisk: 'Unieś się z bąblem powietrza do wpustu', zasieg: 3.2, wys: .3 }); wp.w = C.wejscia[C.wejscia.length - 1];
    const Tk = go.ru.v3(go.ru.T, go.ru.L), kon = go.ru.v3(go.ru.C, go.ru.L), pt = (d, b) => kon.clone().addScaledVector(Tk, d).addScaledVector(ru.v3(ru.U, w.s), b || 0), k = ru.skala(wp.sB);
    { const z = B.wejscia.find(q => q.id == 'zastawka'); if (z) z.zasieg = 3.8 }
    J.przejscia = { ...jl.przejscia,
      wpust: () => ({ z: 'gora', do: 'cienkie', T: 2.9, przez: [kon.clone(), pt(9), pt(18, -4)], s: wp.sB, x: wp.xB, yB: 0, zGory: max(.5, (wp.yB - ru.y(wp.sB, wp.xB)) / k), ciasno: .5, dip: .12, brama: 'wpust', lad: 1, lot: 1 }),
      przelyk: () => ({ z: 'cienkie', do: 'gora', T: 5.2, przez: [ru.xy(w.s + 4, wp.xB * .9, -ru.promien(w.s) * .35), pt(22, -6), pt(7), pt(-2)], s: go.ru.L - 26, x: 0, yB: Math.PI, zGory: .1, ciasno: .45, dip: .25, brama: 'wpust', babel: 1 }),
      // pod prąd przez zastawkę da się wślizgnąć tylko wtedy, gdy akurat stoi otworem
      kretnica: () => { const L = ru.L, n = ru.v3(ru.T, L), e = ru.v3(ru.C, L), kG = B.ru.skala(za.s); return { z: 'grube', do: 'cienkie', T: 2.9, przez: [e.clone().addScaledVector(n, 3 + 1.3 * kG), e.clone().addScaledVector(n, 2), e.clone().addScaledVector(n, -2), ru.v3(ru.C, L - 8)], s: L - 22, x: 0, yB: Math.PI, zGory: .1, dip: .5, ciasno: 1, brama: 'zastawka' } } };
    const s0 = jl.sasiedzi; J.sasiedzi = (sw, s) => { const o = s0(sw, s), k = sw.ru.skala(cl(s, 0, sw.ru.L)); if (sw == go && go.ru.L - s < 30 * k) o.push({ sw: C, s: w.s }); if (sw == C && abs(s - w.s) < 24 * k) o.push({ sw: go, s: go.ru.L - 2 }); return o };
    J.auto = G => G.sw == go && G.s > wp.sA ? 'wpust' : jl.auto(G);
    // karty i wejścia dopięte z tresc/rozmieszczenie.json (kraina poza żołądkiem): patrz karty.js
    for (const x of jl.lista) naNowy?.(x) };
  J.kroki = kroki;
  /** czy przez zamknięte wejście (zastawka od strony kątnicy) da się teraz przejść */
  J.otwarte = w => w.id == 'zastawka' && J.stan.otw > .45 ? 'kretnica' : null;
  J.swiat = id => { if (!J.swiaty[id]) J.dolacz(); return J.swiaty[id] };
  return J;
}
/** górna droga (gora.js) z pełnym API ciągu */
function zGory(o) {
  o.wsp ||= {}; o.przystanki ||= []; o.sKot = o.start.s; o.zapis = []; o.groza = [];
  const mi = o.kawalki.map(c => [o.ru.miarka(c.a), o.ru.miarka(c.b)]);
  o.dobuduj = (s, ms = 3, przod = 40, tyl = 16) => { const m = o.ru.miarka(cl(s, 0, o.ru.L)), t0 = performance.now(); let n = 0; const L = o.kawalki.map((c, i) => ({ c, d: mi[i][0] > m ? mi[i][0] - m : mi[i][1] < m ? m - mi[i][1] : 0, p: mi[i][0] > m })).filter(q => !q.c.m && q.d < (q.p ? przod : tyl)).sort((a, b) => a.d - b.d); for (const q of L) { o.buduj(q.c); n++; if (performance.now() - t0 > ms) break } return n };
  /** daleko stąd: pamięć karty graficznej wraca do puli (dane zostają, przy powrocie idą na nowo) */
  o.zwolnij = () => { if (o.zwolniony) return; o.zwolniony = true; o.g.traverse(x => { x.geometry?.dispose() }) };
  return o;
}
