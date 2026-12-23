// Styk przełyku (gora.js) z żołądkiem (glowna.js): oba światy leżą w tych samych milimetrach atlasu, więc wystarczy otwór w ścianie żołądka i ciągły lot przez wpust. Nic tu nie ma ekranu ładowania ani cięcia.
import * as THREE from 'three'; import { TAU, cl } from '../silnik/rura.js'; const { PI } = Math;
/** GO – gora(), GZ – glowna(); wywołać raz, gdy oba istnieją. Odcień wpustu w krainie dno-trzon (jasny pierścień „nabłonka przełyku”) jest już zbędny: granicę nabłonków rysuje przełyk 3 mm nad ujściem. */
export function polacz(GO, GZ, { r = 5.6 } = {}) {
  const w = GZ.wsp.wpust, ru = GZ.ru, R = ru.R0(w.s, w.th), k = ru.skala(w.s), i = GZ.K.findIndex(q => w.s >= q.s0 && w.s < q.s1); // uv.x = miarka (1 = k mm), uv.y = kąt / obwód
  GZ.mat[i].uniforms.uDziury.value[1].set(ru.miarka(w.s), (w.th + PI) / TAU * ru.obwod, r / k, TAU * R / ru.obwod / k);
  const ro = GO.ru, Tk = ro.v3(ro.T, ro.L), kon = ro.v3(ro.C, ro.L), sB = cl(w.s + 9, 4, ru.L - 4), xB = R * Math.sin(w.th) * .42, yB = ru.plyn ? ru.plyn(sB) + 3.2 * ru.skala(sB) : 0;
  return { sA: ro.L - 4, sB, xB, yB, wejscie: { id: 'do-przelyku', s: w.s, th: w.th, p: ru.punkt(w.s, w.th, R - 1), n: Tk.clone() },
    /** krzywa w mm: dol = z przełyku do żołądka */ droga: (p, dol) => { const lad = ru.xy(sB, xB, yB); return new THREE.CatmullRomCurve3(dol ? [p.clone(), kon.clone(), kon.clone().addScaledVector(Tk, 10), lad.clone().lerp(kon, .35).addScaledVector(Tk, 5), lad] : [p.clone(), kon.clone().addScaledVector(Tk, 16), kon.clone().addScaledVector(Tk, 5), kon.clone().addScaledVector(Tk, -3), ro.v3(ro.C, ro.L - 24)]) }, kA: ro.skala(ro.L), kB: ru.skala(sB) };
}
