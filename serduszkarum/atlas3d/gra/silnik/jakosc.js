// Strażnik płynności: mierzy klatki i sam dobiera jakość. Gdy przez sekundę jest poniżej ok. 46 kl./s, schodzi po stopniach (rozdzielczość → kosmki → futro → drobinki), od razu o kilka, jeśli jest bardzo źle; gdy znów jest zapas – powoli wraca.
// Pojedyncze zacięcie (budowa świata, śmieci w pamięci) nie obniża jakości: dwie najdłuższe klatki z okna się nie liczą. Nowy stopień wchodzi tuż przed rysowaniem klatki, więc obraz nie mruga.
import { czytaj, zapisz } from '../panel/magazyn.js';
const { max, min, round, floor } = Math;
//            udział rozdzielczości, trójkąty (× budżet), warstwy futra (×), drobinki (×)
const ST = [[1, 1, 1, 1], [.90, .92, 1, 1], [.80, .80, .85, .8], [.72, .66, .7, .6], [.64, .52, .55, .4], [.56, .40, .42, .25]], N = ST.length;
const DOBRZE = 17.8, OKNO = 1000, OSAD = 350; // [ms]: granice średniej klatki, długość okna, przerwa po zmianie
export function jakosc({ P, S, mask, kur, wymiar, staly }) {
  const G = P.G, tab = P.dot && P.tablet, FUTRO = P.dot ? tab ? 20 : 14 : 30, B = new Float32Array(256), Q = { sr: 16, poziom: 0, dpr: 1, limit: 2e5, ms: P.dot ? 2.4 : 3.2, okno: 16, spadki: 0 }, KLUCZ = 'grafika' + (P.dot ? tab ? 'T' : 'M' : 'K');
  let i = 0, n = 0, suma = 0, osad = 1500, dobrze = 0, zakaz = -1, zakazDo = 0, kara = 25e3, zeg = 0, czeka = null, ZLE = 21.5, od30 = -1;
  if (!staly) { const z = czytaj(KLUCZ, 0); Q.poziom = min(N - 1, max(0, z | 0)) } // tak jak na końcu poprzedniej gry: słabszy sprzęt nie zaczyna od zacinania
  Q.ustaw = () => { const j = P.jakosc, s = ST[Q.poziom], d0 = min(devicePixelRatio || 1, j?.dpr || (P.dot ? 1.6 : 1.75)); Q.dpr = max(P.dot ? .7 : .8, round(d0 * s[0] * 100) / 100); Q.limit = (P.dot ? tab ? 24e4 : 19e4 : 32e4) * s[1]; if (Q.poziom || Q.ruszane) { mask.warstwy?.(round((mask.warstw0 || FUTRO) * s[2])); Q.ruszane = true } if (kur.geometry.drawRange) kur.geometry.setDrawRange(0, round(kur.geometry.attributes.position.count * s[3])) };
  const zero = () => { n = 0; suma = 0; i = 0 };
  /** tuż przed rysowaniem klatki: wprowadza stopień, który wybrał pomiar */
  Q.przed = () => { if (czeka == null) return; Q.poziom = czeka; czeka = null; Q.ustaw(); wymiar(true); zero(); osad = OSAD; dobrze = 0; Q.spadki++; if (!staly) zapisz(KLUCZ, Q.poziom) };
  // — do okna pauzy: ostatnie ok. 20 s grania w sekundowych porcjach i najgorsze 3 s tej gry (bez dwóch pierwszych sekund)
  const KL = new Float32Array(20), CZ = new Float32Array(20); let pj = 0, pn = 0, k1 = 0, c1 = 0; Q.min = 0;
  const licz = ms => { k1++; c1 += ms; if (c1 < 1000) return; KL[pj] = k1; CZ[pj] = c1; k1 = c1 = 0; pj = (pj + 1) % 20; pn++; if (pn < 5) return; let k = 0, c = 0; for (let j = 1; j < 4; j++) { const e = (pj - j + 20) % 20; k += KL[e]; c += CZ[e] } const f = 1000 * k / c; if (!Q.min || f < Q.min) Q.min = f };
  /** { kl: klatek na sekundę z ostatnich ok. 20 s grania, min: najgorsze 3 s tej gry, st: 6 = pełna grafika, 1 = najniższa } */
  Q.plyn = () => { let k = k1, c = c1; for (let j = 0; j < min(20, pn); j++) { k += KL[j]; c += CZ[j] } return { kl: c > 500 ? min(round(1000 * k / c), 240) : 0, min: Q.min ? floor(Q.min + .5) : 0, st: N - Q.poziom, z: N } };
  /** ms = czas klatki (między kolejnymi rysowaniami); przerwy > 3 s (schowane okno) pomija */
  Q.klatka = ms => { if (ms > 3000) return; if (zeg > 2000) licz(ms); zeg += ms; ms = min(ms, 400); Q.sr += (min(ms, 140) - Q.sr) * min(.3, ms / 600); if (staly) return; if (osad > 0) { osad -= ms; return }
    B[i++ & 255] = ms; n = min(n + 1, 256); suma += ms; if (suma < (ms > 60 && n > 5 ? 600 : OKNO) && n < 256) return;
    let s = 0; for (let j = 0; j < n; j++) s += B[j]; let a = 0, b = 0; if (n > 9) for (let j = 0; j < n; j++) { const v = B[j]; if (v > a) { b = a; a = v } else if (v > b) b = v } const sr = (s - a - b) / (n > 9 ? n - 2 : n), okno = suma; Q.okno = sr; zero();
    // przeglądarka w trybie oszczędzania sama trzyma 30 kl./s: jeśli mimo zejścia o kilka stopni jest dalej równe 30, gorsza grafika nic nie daje – wraca
    const r30 = sr > 32.3 && sr < 34.4; if (!r30) od30 = -1; else if (od30 < 0) od30 = Q.poziom; else if (Q.poziom - od30 > 2) { ZLE = 37; czeka = od30; od30 = -1; return }
    if (sr > ZLE) { dobrze = 0; if (Q.poziom < N - 1) { zakaz = Q.poziom; zakazDo = zeg + kara; czeka = min(N - 1, Q.poziom + (sr > 45 ? 3 : sr > 29 ? 2 : 1)) } }
    else if (sr < DOBRZE) { dobrze += okno; if (dobrze > 7000 && Q.poziom && !(Q.poziom - 1 <= zakaz && zeg < zakazDo)) { dobrze = 0; if (Q.poziom - 1 <= zakaz) kara = min(6e5, kara * 2); czeka = Q.poziom - 1 } } else dobrze = max(0, dobrze - okno * .5) };
  Q.ustaw(); return Q;
}
