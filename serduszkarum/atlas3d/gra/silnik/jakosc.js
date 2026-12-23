// Strażnik płynności: mierzy klatki i sam dobiera jakość. Poniżej 40 kl./s schodzi po stopniach (rozdzielczość → kosmki → futro → drobinki), gdy znów jest zapas – powoli wraca.
const { max, min, round } = Math;
//            udział rozdzielczości, trójkąty (× budżet), warstwy futra (×), drobinki (×)
const ST = [[1, 1, 1, 1], [.90, .92, 1, 1], [.80, .80, .85, .8], [.72, .66, .7, .6], [.64, .52, .55, .4], [.56, .40, .42, .25]];
export function jakosc({ P, S, mask, kur, wymiar, staly }) {
  const G = P.G, tab = P.dot && G.clientWidth > 700, FUTRO = P.dot ? tab ? 20 : 14 : 30, Q = { sr: 16, poziom: 0, dpr: 1, limit: 2e5, ms: P.dot ? 2.4 : 3.2, spadki: 0 }; let licz = 0, dobrze = 0, zakaz = -1, zakazDo = 0;
  Q.ustaw = () => { const j = P.jakosc, s = ST[Q.poziom], d0 = min(devicePixelRatio || 1, j?.dpr || (P.dot ? 1.6 : 1.75)); Q.dpr = max(P.dot ? .7 : .8, round(d0 * s[0] * 100) / 100); Q.limit = (P.dot ? tab ? 24e4 : 19e4 : 32e4) * s[1]; if (Q.poziom || Q.ruszane) { mask.warstwy?.(round((mask.warstw0 || FUTRO) * s[2])); Q.ruszane = true } if (kur.geometry.drawRange) kur.geometry.setDrawRange(0, round(kur.geometry.attributes.position.count * s[3])) };
  const zmien = n => { Q.poziom = n; Q.ustaw(); wymiar(); licz = dobrze = 0; Q.spadki++ };
  /** ms = czas klatki (między kolejnymi rysowaniami) */
  Q.klatka = ms => { if (ms > 90) return; Q.sr += (ms - Q.sr) * .05; if (staly || S.t < 1.5) return; licz++;
    if (Q.sr > 25 && licz > 45 && Q.poziom < ST.length - 1) { if (Q.poziom < zakaz || zakaz < 0) zakaz = Q.poziom; zakazDo = S.t + 90; zmien(min(ST.length - 1, Q.poziom + (Q.sr > 40 ? 2 : 1))) }
    else if (Q.sr < 17.6) { if (++dobrze > 420 && Q.poziom && !(Q.poziom - 1 <= zakaz && S.t < zakazDo)) zmien(Q.poziom - 1) } else dobrze = max(0, dobrze - 3) };
  Q.ustaw(); return Q;
}
