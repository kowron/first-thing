// POWRÓT POD PRĄD przez zwieracz (odźwiernik, zwieracz górny przełyku): zwieracz trzyma otwarcie temu, kto wraca, a po dwóch odbiciach sam ustępuje.
// d = położenie za zwieraczem [wysokości maskotki], d > 0 – po stronie, z której się wraca; ot = otwarcie z rytmu 0–1; G.chce = dokąd gracz popycha gałkę [wys./s wzdłuż drogi].
import { cl } from '../silnik/rura.js'; const { max, min } = Math;
export const powrot = () => ({ kier: 0, wraca: false, odb: 0, napor: 0, blok: 0, trz: 0, tt: 0, o: 0, tlum: 0, s: null });
export function ustap(st, G, S, dt, d, ot, tu) {
  dt = min(dt || 0, .1); const c = G.chce || 0, v = st.s == null || !dt ? -9 : (d - st.s) / dt; st.s = d;
  if (!tu || S.przej || d > 10 || d < -6) { st.kier = st.odb = st.napor = st.blok = st.trz = st.tt = 0; st.wraca = false; if (!tu) st.s = null } else {
    if (c < -.5) st.kier = -1; else if (c > .5) st.kier = 1; st.wraca = st.kier < 0;
    if (!st.wraca) st.odb = st.napor = st.trz = st.tt = 0; else {
      if (c < -.5 && d > 0 && d < 6 && ot < .5 && !st.trz) { if (v > -.7) { if (!st.blok) { st.blok = 1; st.odb++ } st.napor += dt; if (st.napor > 1.6) { st.napor = 0; st.odb++ } } else if (v < -1.6) st.blok = 0 } else if (c > -.5) st.blok = 0;
      if (d > -3 && d < 7.5 && (ot > .5 || st.odb >= 2)) st.trz = 1;
      if (st.trz && ((st.tt += dt) > 9 || d < -3.4 || d > 9)) { st.trz = st.tt = st.odb = st.napor = 0 } } }
  st.o += ((st.trz ? 1 : 0) - st.o) * min(1, dt * (st.trz ? 3.6 : 5)); st.tlum += ((st.wraca ? 1 : 0) - st.tlum) * min(1, dt * 4); return max(ot, cl(st.o));
}
