// Cała trasa: cztery duże światy we wspólnych milimetrach atlasu – gora (wargi → wpust), cienkie (żołądek → zastawka krętniczo-kątnicza, jedna rura), grube (jelito ślepe → odbyt), wyrostek – i przejścia między nimi bez cięcia.
// Każdy świat ma to samo API: ru, g, K, karty, wejscia, wsp, przystanki, kraina(s), ramka(w), otworz, zblizenie, rytm, pchnij, rysuj(e), dobuduj(s, ms, przód, tył, kierunek), unos?(g).
import { cl, gl, lerp, TAU } from '../silnik/rura.js'; import { gora } from './gora.js'; import { zoladek } from './zoladek.js'; import { jelitaKroki } from './jelita.js'; import { polacz } from './wpust.js'; import { otwarcie } from './zastawka.js'; import { polowa, wLejku } from '../silnik/droga.js';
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
    const C = jl.swiaty.cienkie, B = jl.swiaty.grube, za = B.wsp.zastawka, ru = C.ru, w = C.wsp.wpust; wp = polacz(go, C); C.mat[0].uniforms.uZblM.value = 1; const hW = polowa(go.ru, go.sW, 1 / 5, .93), kW = go.ru.skala(go.sW); wp.sA = go.sW - hW - .5 * kW;
    // powrót: bąbel powietrza (odbicie) unosi maskotkę z krzywizny większej do wpustu
    C.wejscia.push({ id: 'do-przelyku', n: 'powrót do przełyku', s: dane.trasa.babel?.s ?? w.s + 6, th: dane.trasa.babel?.th ?? .72, kr: 0, rura: 'przelyk', przycisk: 'Unieś się z bąblem powietrza do wpustu', zasieg: 4, wys: .3 }); wp.w = C.wejscia[C.wejscia.length - 1];
    // droga przez wpust: środkiem przełyku, przez zwieracz, przez otwór w ścianie żołądka i w dół po jego ścianie – bez lotu
    const oG = s => go.ru.v3(go.ru.C, s), k = ru.skala(w.s), lj = wLejku(go.ru, go.sW, 1 / 5, 1), zej = (() => { const n = 26, P = Array.from({ length: n + 1 }, (_, i) => { const u = i / n, th = w.th - lerp(.21, 1.5, u), s = w.s + 17 * u ** 1.6; return { s, th, R: ru.R0(s, th), k: lerp(1.7, 4.4, min(1, u / .78) ** 1.15) } }), m = P.map((p, i) => min(p.R, P[max(0, i - 1)].R, P[min(n, i + 1)].R)), g_ = m.map((x, i) => (m[max(0, i - 1)] + 2 * x + m[min(n, i + 1)]) / 4); return P.map((p, i) => ru.punkt(p.s, p.th, g_[i] - (.58 + .7 * max(0, 1 - i / 2)) * p.k)) })() /* środek ciała nad ścianą żołądka, ponad fałdami */, wB = (() => { const o = ru.gdzie(zej[zej.length - 1], w.s + 17, {}); return { s: o.s, x: o.x, y: o.y - .5 * ru.skala(o.s) } })();
    { const z = B.wejscia.find(q => q.id == 'zastawka'); if (z) z.zasieg = 4.8 }
    J.przejscia = { ...jl.przejscia,
      wpust: () => ({ z: 'gora', do: 'cienkie', T: 9, przez: [oG(go.sW), lj.pkt(1.8), lj.pkt(3.4), lj.pkt(5.2), ...zej.slice(0, -1).filter((_, i) => i % 2 == 0)], obr: 0, szybko: [1, 2.6], ...wB, brama: 'wpust' }),
      przelyk: () => ({ z: 'cienkie', do: 'gora', T: 9, przez: [...zej.filter((_, i) => i % 2 == 0).reverse(), lj.pkt(5.2), lj.pkt(3.4), lj.pkt(1.8), oG(go.sW)], obr: 17, szybko: [2.6, 1], s: go.sW - hW - .9 * kW, x: 0, zGory: .05, brama: 'wpust', babel: 1 }),
      // pod prąd przez zastawkę da się wślizgnąć tylko wtedy, gdy akurat stoi otworem
      kretnica: () => { const L = ru.L, n = ru.v3(ru.T, L), e = ru.v3(ru.C, L), sZ = L - 3.2, kz = ru.skala(sZ); return { z: 'grube', do: 'cienkie', T: 3, przez: [e.clone().addScaledVector(n, 9.5), e.clone().addScaledVector(n, 5), e.clone().addScaledVector(n, .5), ru.v3(ru.C, sZ), ru.v3(ru.C, sZ - 3)], obr: 3, w1: 3.4, s: sZ - polowa(ru, sZ, 1 / 4.6, .965) - 1.2 * kz, x: 0, zGory: .05, brama: 'zastawka' } } };
    const s0 = jl.sasiedzi; J.sasiedzi = (sw, s) => { const o = s0(sw, s), k = sw.ru.skala(cl(s, 0, sw.ru.L)); if (sw == go && go.ru.L - s < 30 * k) o.push({ sw: C, s: w.s }); if (sw == C && abs(s - w.s) < 24 * k) o.push({ sw: go, s: go.ru.L - 2 }); return o };
    J.auto = G => G.sw == go && G.s > wp.sA && G.chce > .4 ? 'wpust' : jl.auto(G);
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
