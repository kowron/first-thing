// Krypta jelitowa (gruczoł Lieberkühna), 1 jednostka = 8 µm: enterocyty z rąbkiem szczoteczkowym i komórki kubkowe → dzielące się komórki potomne → macierzyste → komórki Panetha na dnie; po drodze komórki dokrewne i limfocyty śródnabłonkowe.
import * as THREE from 'three'; import { cl, gl, lerp, TAU, ziarno } from '../silnik/rura.js'; import { ruraMikro, siatki, srodki, lata, krople, wyp, komId, kule, materialKom, brzeg, V } from './jelito-mikro-wspolne.js';
const { sin, cos, exp, max, min, abs, PI, sqrt } = Math, KAF = 18;
export const TYPY = `
 // enterocyt: wysoka komórka wchłaniająca, jądro przy podstawie, na szczycie rąbek szczoteczkowy
 q.k=vec3(1.,.56,.52); q.j=vec3(.48,.16,.52); q.z=vec3(1.,.86,.78); q.gj=.75; q.rj=.36; q.zi=.40; q.rs=1.; q.sw=.09;
 if(id>.80&&s<49.){ q.ku=1.; q.k=vec3(.92,.66,.86); }                                                                                    // kubkowa
 if(s>15.&&s<40.&&q.ku<.5){ q.k=mix(vec3(1.,.56,.52),vec3(.86,.58,.84),smoothstep(14.,24.,s)); q.j=vec3(.36,.12,.55); q.gj=.45; q.rj=.42; q.rs=1.-smoothstep(16.,28.,s); if(i2>.80&&s>18.){ q.po=1.; q.k=vec3(.96,.72,.92); q.sw=.16; } } // komórki potomne, liczne podziały
 if(s>=40.&&s<50.){ q.rs=0.; if(q.ku<.5||id<.90){ q.ku=0.; q.k=vec3(.52,.62,.98); q.j=vec3(.18,.12,.56); q.z=vec3(.86,.90,1.); q.gj=.30; q.rj=.46; q.zi=.12; q.sw=.13; if(i2>.90){ q.po=1.; } } }  // macierzyste
 if(s>=50.){ q.rs=0.; q.ku=0.; q.k=vec3(.98,.60,.62); q.j=vec3(.40,.12,.48); q.gj=.95; q.rj=.34; q.zi=.2; q.pa=1.; q.sw=.05; if(id>.62&&id<.74){ q.pa=0.; q.k=vec3(.55,.64,.98); q.j=vec3(.18,.12,.56); q.gj=.3; q.rj=.44; } } // Panetha, między nimi wciśnięte macierzyste
 if(s>9.&&id>.135&&id<.185){ q.ku=0.; q.pa=0.; q.po=0.; q.rs=.3; q.k=vec3(1.,.70,.28); q.j=vec3(.46,.16,.24); q.z=vec3(1.,.38,.10); q.gj=.35; q.rj=.34; q.zi=1.; q.sw=.17; }                    // dokrewna`;
export default {
  id: 'krypta-jelitowa', n: 'Krypta jelitowa', jedn: .008, lataR: 68, podpis: 'maskotka ma teraz wielkość krwinki', powrot: 'Wypłyń między kosmki', wroc: 'Wróć do krypty', koniec: -9,
  nastroj: { uMgla: '#f0a4a4', uGlow: '#ffe0cc', uGest: .046, uNieboG: '#ffdcdc', uNieboD: '#82305c', uKolKlucz: '#fff0e6', uKolLat: '#ffe0bc', uWodaK: '#e8c86a' },
  zbuduj(jak, w) {
    const g = new THREE.Group(), os = []; for (let i = 0; i <= 26; i++) { const t = i / 26 * 66; os.push([1.6 * sin(t / 12) * gl(6, 24, t), -t - 2.55, 2.4 * sin(t / 16 + .5) * gl(8, 26, t)]) }
    const ru = ruraMikro({ id: 'krypta-jelitowa', os, kafel: KAF, r: [[0, 4.42], [2.5, 4.1], [8, 3.7], [18, 3.15], [40, 2.95], [50, 3.2], [58, 3.9], [66, 3.7]], kopula: 4, relief: (s, th) => { const id = komId(s, th, KAF), pan = s > 50; return wyp(s, th, KAF, pan ? .72 : id > .80 ? .62 : .44) * gl(0, 3, s) - .12 } });
    const mat = materialKom({ typy: TYPY, kafel: KAF, obwod: KAF, koncowka: ru.koncowka }), me = siatki(ru, mat, 5, .24, 100, null, jak); me.forEach(m => g.add(m));
    const r = ziarno(3), D = [[0, 0, 4.7]], K = [[-34, 24, 15.5, 116], [27, 34, 16.5, 128], [44, -15, 15, 108], [2, -47, 16, 122], [-46, -20, 14.5, 104], [-8, 62, 15, 112], [66, 26, 15, 118], [-72, 26, 15, 110], [44, -60, 15, 116], [-38, -62, 15, 120]]; for (let i = 0; i < 900 && D.length < 22; i++) { const a = r() * TAU, q = sqrt(r()) * 74, x = cos(a) * q, z = sin(a) * q; if (D.every(d => Math.hypot(d[0] - x, d[1] - z) > 15) && K.every(k => Math.hypot(k[0] - x, k[1] - z) > k[2] + 6.5)) D.push([x, z, 3.7 + r() * 1.1]) }
    const la = lata({ D, kol: K, R: 104, jak, typy: TYPY, sTyp: 4, brzeg: brzeg(w), zanik: [66, 96] }); g.add(la);
    const kub = srodki(ru, KAF, (s, id) => id > .80 && s > 3 && s < 48), kr = krople(ru, kub.slice(0, 26), { r: .46, T: 7.5, odplyw: 11 }); g.add(kr);
    // ziarnistości wyrzucane przez komórki Panetha i nieliczne bakterie, które się po nich rozpadają
    const pan = srodki(ru, KAF, (s, id) => s > 50 && !(id > .62 && id < .74)), zi = krople(ru, pan.slice(0, 26), { r: .20, T: 4.2, odplyw: 7, t: 'pan' }); g.add(zi);
    const B = Array.from({ length: 7 }, (_, i) => ({ t: 'bakteria', p: V(), r: .22, sp: [1.9, 1, 1], f: r() * TAU, s: 47 + r() * 12, th: r() * TAU, q: .25 + r() * .35 })), ba = kule(B, { szcz: 2 }); ba.frustumCulled = false; g.add(ba); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), p = V(), z = V();
    // limfocyty śródnabłonkowe: drobne, okrągłe, ciemne jądra wciśnięte między enterocyty
    const lim = []; for (let i = 0; i < 26; i++) { const s = 8 + r() * 34, th = r() * TAU - PI; lim.push({ t: 'limfocyt', p: ru.punkt(s, th, ru.R0(s, th) + .30), r: .52 }) } g.add(kule(lim, { szcz: 2 }));
    return { ru, g, lataM: la, kraina: s => ({ n: s < 15 ? 'Krypta jelitowa: ujście' : s < 40 ? 'Krypta jelitowa: strefa podziałów' : s < 50 ? 'Krypta jelitowa: komórki macierzyste' : 'Dno krypty', k: this }),
      karty: [{ karta: 'k-jc-krypty', s: 7, th: -.8 }, { karta: 'k-jc-mikrokosmki', s: 14, th: .8 }, { karta: 'k-jc-kubkowe', s: 21, th: -.8 }, { karta: 'k-jc-sroodnablonkowe', s: 28, th: .8 }, { karta: 'k-jc-dokrewne', s: 34, th: -.8 }, { karta: 'k-jc-macierzyste', s: 44.5, th: .8 }, { karta: 'k-jc-paneth', s: 53, th: -.8 }, { karta: 'k-d-panetha', s: 60.5, th: .7 }],
      wejscia: [{ id: 'w-glab', n: 'w głąb ściany', s: 57.5, th: .15, cel: 'sciana-jelita', wariant: 'cienkie', przycisk: 'Przeciśnij się w głąb ściany', zasieg: 3.6 }, { id: 'nerw', n: 'nerw biegnący do mięśniówki', s: 36, th: -1.0, cel: 'splot-nerwowy', przycisk: 'Idź wzdłuż nerwu do mięśniówki', zasieg: 2.8 }], mat, zapis: [{ s: 6, th: 0 }, { s: 42, th: 0 }], groza: [{ typ: 'panetha', s: 56, th: 0, r: 7 }, { typ: 'iga', s: 24, th: 0, r: 3 }],
      rysuj(G, S, e) { la.visible = G.sw.glowny || !!S.przej || G.s < 24; la.dal(e.kw / .008, w.kolor, [1, .46, .42]); const t = S.t; kr.rusz(t); zi.rusz(t); B.forEach((b, i) => { const zy = .5 + .5 * sin(t * .5 + b.f), s = b.s + 2.5 * sin(t * .23 + b.f), R = ru.promien(cl(s, 0, ru.L - 2)) * b.q; ru.punkt(cl(s, 1, ru.L - 2), b.th + t * .12, R, p); Q.setFromEuler(E.set(t * .6 + b.f, t * .4, 0)); const e = b.r * gl(.02, .2, zy); M.compose(p, Q, z.set(e * 1.9, e, e)); ba.setMatrixAt(i, M) }); ba.instanceMatrix.needsUpdate = true } };
  },
};
