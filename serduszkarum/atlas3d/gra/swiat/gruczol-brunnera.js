// Gruczoł dwunastniczy (Brunnera), 1 jednostka = 8 µm: przez kryptę i wąski przewód w blaszce mięśniowej do tkanki podśluzowej, gdzie rozgałęzione cewki śluzowe tworzą płaciki – groty z jasnych, pękatych komórek; zasadowy śluz płynie ku światłu dwunastnicy.
import * as THREE from 'three'; import { cl, gl, lerp, TAU, ziarno, szum } from '../silnik/rura.js'; import { ruraMikro, siatki, srodki, lata, krople, wyp, komId, kule, materialKom, brzeg, V, Rurki } from './jelito-mikro-wspolne.js'; import { kr } from './ciag.js';
const { sin, cos, exp, max, min, abs, PI, sqrt, hypot, pow } = Math, KAF = 18, mn = s => s < 38 ? 1 : 3, sP = 34;
const TNAB = `q.k=vec3(1.,.60,.52); q.j=vec3(.48,.16,.50); q.z=vec3(1.,.88,.80); q.gj=.75; q.rj=.36; q.zi=.4; q.rs=1.; q.sw=.09; if(id>.80){ q.ku=1.; }`;
const TYPY = `${TNAB} if(s>13.&&s<24.){ q.ku=0.; q.rs=0.; q.k=vec3(1.,.74,.66); q.z=vec3(1.,.92,.88); q.gj=.5; q.rj=.40; q.zi=.25; }          // przewód wyprowadzający: niskie, jasne komórki
 if(s>=24.&&s<36.){ q.ku=0.; q.rs=0.; q.k=vec3(1.,.80,.76); q.z=vec3(1.,.96,.96); q.gj=.7; q.rj=.34; q.zi=.5; q.sw=.12; }
 if(s>=36.){ q.ku=0.; q.rs=0.; q.k=mix(vec3(.90,.66,.86),vec3(.72,.72,.97),i2); q.j=vec3(.40,.18,.56); q.z=vec3(.96,.90,1.); q.gj=1.05; q.rj=.30; q.zi=.95; q.sw=.04; if(id>.12&&id<.15){ q.k=vec3(1.,.74,.32); q.j=vec3(.46,.16,.24); q.z=vec3(1.,.40,.12); q.gj=.35; q.zi=1.; } }`; // komórki śluzowe płacików: spienione, jądra spłaszczone przy podstawie
// groty (pęcherzykowate zakończenia cewek) dookoła komory płacika
const GR = (() => { const r = ziarno(33), a = []; for (let s = 45; s < 96; s += 9.6) for (let i = 0; i < 4; i++) a.push({ s: s + (r() - .5) * 2, th: .95 + (i + (s % 2 ? .25 : 0) + r() * .3) / 4 * (TAU - 1.9), r: 3.9 + r() * .9, g: 5.0 + r() * 1.4 }); return a })();
const modul = {
  id: 'gruczol-brunnera', n: 'Gruczoł dwunastniczy', jedn: .008, lataR: 68, podpis: 'maskotka ma teraz wielkość krwinki', powrot: 'Wypłyń z zasadowym śluzem', koniec: 17,
  nastroje: [[0, { uMgla: '#f0a498', uGlow: '#ffe0cc', uGest: .046, uNieboG: '#ffdcd6', uNieboD: '#8a305c', uKolKlucz: '#fff0e6', uKolLat: '#ffe0bc' }], [24, { uMgla: '#cf98be', uGlow: '#ffd6e2', uGest: .034, uNieboG: '#f0cfe2', uNieboD: '#6c3a86', uKolKlucz: '#f2d6e2', uKolLat: '#f8d2c6' }]],
  zbuduj(jak, w) {
    const g = new THREE.Group(), os = []; for (let i = 0; i <= 30; i++) { const t = i / 30 * 104; os.push([2.2 * sin(t / 13) * gl(8, 26, t), -t - 2.4, 3.0 * sin(t / 19 + .5) * gl(8, 28, t)]) }
    const ru = ruraMikro({ id: 'gruczol-brunnera', os, kafel: KAF, r: [[0, 4.42], [3, 3.9], [9, 3.4], [15, 2.2], [24, 2.15], [32, 2.7], [44, 5.6], [92, 5.8], [104, 6]], kopula: 8, margines: .4, relief: (s, th) => { let h = wyp(s, th, KAF, s > 36 ? .50 : .42, mn(s)) * gl(0, 3, s) - .12; if (s > 36) for (const q of GR) { const d = hypot(s - q.s, kr(th, q.th) * 6.0) / q.r; if (d < 1.25) h -= q.g * (d < 1 ? pow(1 - d * d, .6) : 0) - .7 * exp(-(((d - 1.08) / .12) ** 2)) } return h } }), L = ru.L;
    const mat = materialKom({ typy: TYPY, kafel: KAF, obwod: KAF, mnoz: `vUv.z<38.?1.:3.`, koncowka: ru.koncowka }); siatki(ru, mat, 6, .22, 156, null, jak).forEach(m => g.add(m));
    const r = ziarno(3), D = [[0, 0, 4.7]], K = [[-36, 22, 17, 92], [28, 36, 18, 100], [46, -14, 16.5, 86], [0, -48, 17.5, 96], [-48, -22, 16, 84], [-6, 64, 17, 90], [68, 28, 16.5, 94], [44, -62, 17, 92], [-40, -64, 16.5, 94], [-74, 30, 16, 88]]; for (let i = 0; i < 700 && D.length < 18; i++) { const a = r() * TAU, q = sqrt(r()) * 70, x = cos(a) * q, z = sin(a) * q; if (D.every(d => hypot(d[0] - x, d[1] - z) > 15) && K.every(k => hypot(k[0] - x, k[1] - z) > k[2] + 6.5)) D.push([x, z, 3.7 + r()]) }
    const la = lata({ D, kol: K, R: 104, jak, typy: TNAB, brzeg: brzeg(w), zanik: [66, 96] }); g.add(la);
    // blaszka mięśniowa dookoła przewodu (pasma zaciskają się na nim jak pierścienie), śluz spływający z grot
    const G = new Rurki(jak); for (let i = 0; i < 5; i++) { const s = 15.5 + i * 1.7, o = []; for (let j = 0; j <= 14; j++) o.push(ru.punkt(s + .25 * sin(j + i), 1.1 + j / 14 * (TAU - 2.2), ru.R0(s, PI) * .97)); G.dodaj(o, .24, 4, i % 2 ? '#e77a70' : '#f0908a', { boki: 7, seg: 40, f: t => .3 + .7 * pow(sin(PI * t), .5) }) } const uS = { value: 0 }; g.add(G.siatka({ skurcz: uS }));
    const zr = GR.map(q => ({ s: q.s, th: q.th })).concat(srodki(ru, KAF, (s, id) => id > .8 && s > 3 && s < 13)), sl = krople(ru, zr.slice(0, 34), { r: 1.05, T: 8, odplyw: 20 }); g.add(sl);
    return { ru, g, mat, kraina: s => ({ n: s < 13 ? 'Krypta dwunastnicy' : s < sP ? 'Przewód gruczołu dwunastniczego' : 'Płacik gruczołu dwunastniczego (Brunnera)', k: this }), karty: [{ karta: 'k-jc-brunner', s: 40, th: -.5 }], wejscia: [], zapis: [{ s: 6, th: 0 }], rytm(S) { uS.value = .5 + .5 * sin(S.t * 1.1) }, rysuj(G_, S, e) { la.visible = G_.sw.glowny || !!S.przej || G_.s < 24; la.dal(e.kw / .008, w.kolor, [1, .52, .42]); sl.rusz(S.t) } };
  },
};
export default modul;
/** dwunastnica z odcinka wzorcowego + zejście do gruczołu tuż za opuszką (bez zmieniania jej pliku): polanka bez kosmków i wejście */
export const WEJSCIE = { id: 'brunner', n: 'gruczoł dwunastniczy (Brunnera)', u: .235, th: -.30, cel: 'gruczol-brunnera', przycisk: 'Zejdź do gruczołu Brunnera', zasieg: 2.9 };
export const zBrunnerem = d => ({ ...d, material: o => { const m = d.material(o); m.defines.DZIURY = 1; return m }, wejscia: [...(d.wejscia || []), WEJSCIE], rozsiew: d.rozsiew.map(z => ({ ...z, filtr: (s, th, w) => { const q = hypot(s - lerp(w.s0, w.s1, WEJSCIE.u), kr(th, WEJSCIE.th) * w.r); return z.filtr(s, th, w) * gl(1.7, 2.6, q) } })) });
