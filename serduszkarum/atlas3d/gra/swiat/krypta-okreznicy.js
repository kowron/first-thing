// Gruczoł jelitowy okrężnicy, 1 jednostka = 8 µm: prosta, głęboka cewka jak probówka; przeważają komórki kubkowe, między nimi kolonocyty z poszerzonymi przestrzeniami międzykomórkowymi, w dolnej trzeciej komórki macierzyste i podziały; komórek Panetha nie ma.
import * as THREE from 'three'; import { cl, gl, lerp, TAU, ziarno } from '../silnik/rura.js'; import { ruraMikro, siatki, srodki, lata, krople, wyp, komId, kule, materialKom, brzeg, V } from './jelito-mikro-wspolne.js';
const { sin, cos, PI, hypot, sqrt } = Math, KAF = 18;
export const TYPY = `
 q.k=vec3(1.,.66,.60); q.j=vec3(.46,.16,.50); q.z=vec3(1.,.90,.84); q.gj=.72; q.rj=.36; q.zi=.35; q.rs=.45; q.szp=.9; q.sw=.09;                 // kolonocyt: nieregularne mikrokosmki, szerokie szczeliny z wodą
 float dol=smoothstep(40.,48.,s); if(id>mix(.40,.80,dol)){ q.ku=1.; q.szp=0.; q.k=vec3(.90,.70,.92); }                                            // kubkowe, liczne
 if(s>43.&&q.ku<.5){ q.rs=0.; q.szp=0.; q.k=vec3(.60,.66,.98); q.j=vec3(.20,.12,.56); q.z=vec3(.90,.92,1.); q.gj=.35; q.rj=.45; q.zi=.12; q.sw=.12; if(i2>.74){ q.po=1.; q.k=vec3(.94,.76,.95); } } // macierzyste i dzielące się w dolnej 1/3
 if(s>12.&&id>.135&&id<.175){ q.ku=0.; q.po=0.; q.szp=0.; q.rs=.2; q.k=vec3(1.,.70,.28); q.j=vec3(.46,.16,.24); q.z=vec3(1.,.38,.10); q.gj=.35; q.rj=.34; q.zi=1.; q.sw=.17; }`;
export default {
  id: 'krypta-okreznicy', n: 'Gruczoł jelitowy okrężnicy', jedn: .008, lataR: 42, podpis: 'maskotka ma teraz wielkość krwinki', powrot: 'Wypłyń ze śluzem do okrężnicy', wroc: 'Wróć do gruczołu', koniec: -9,
  nastroj: { uMgla: '#eba6b0', uGlow: '#ffdcd0', uGest: .042, uNieboG: '#fbd4dc', uNieboD: '#8a3c68', uKolKlucz: '#fbe6e0', uKolLat: '#f8d6bc', uWodaK: '#e8c88a' },
  zbuduj(jak, w) {
    const g = new THREE.Group(), os = []; for (let i = 0; i <= 26; i++) { const t = i / 26 * 72; os.push([.7 * sin(t / 19), -t - 2.55, .8 * sin(t / 23 + .5) * gl(8, 26, t)]) }
    const ru = ruraMikro({ id: 'krypta-okreznicy', os, kafel: KAF, r: [[0, 4.42], [3, 3.9], [8, 3.55], [40, 3.35], [60, 3.6], [72, 3.5]], kopula: 3.8, relief: (s, th) => wyp(s, th, KAF, komId(s, th, KAF) > .4 && s < 44 ? .60 : .42) * gl(0, 3, s) - .12 }), mat = materialKom({ typy: TYPY, kafel: KAF, obwod: KAF, koncowka: ru.koncowka }); siatki(ru, mat, 5, .24, 100, null, jak).forEach(m => g.add(m));
    // powierzchnia okrężnicy: gładka, z równym rzędem okrągłych ujść
    const r = ziarno(5), D = [[0, 0, 4.7]]; for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { if (!i && !j) continue; const x = (i + (j & 1) * .5) * 14.6 + (r() - .5) * 2.4, z = j * 12.8 + (r() - .5) * 2.4; if (hypot(x, z) < 49) D.push([x, z, 4.0 + r() * .7]) } const la = lata({ D, R: 64, jak, typy: TYPY, sTyp: 4, brzeg: brzeg(w), fal: .5, gleb: 8.5 }); g.add(la);
    const kr = krople(ru, srodki(ru, KAF, (s, id) => id > .52 && s > 3 && s < 43).filter((x, i) => i % 2 == 0).slice(0, 44), { r: .52, T: 6.5, odplyw: 13 }); g.add(kr); const lim = []; for (let i = 0; i < 16; i++) { const s = 6 + r() * 50, th = r() * TAU - PI; lim.push({ t: 'limfocyt', p: ru.punkt(s, th, ru.R0(s, th) + .30), r: .52 }) } g.add(kule(lim, { szcz: 2 }));
    return { ru, g, mat, kraina: s => ({ n: s < 44 ? 'Gruczoł jelitowy okrężnicy' : 'Dno gruczołu okrężnicy', k: this }), karty: [{ karta: 'k-d-gruczoly', s: 7, th: -.8 }, { karta: 'k-d-kolonocyt', s: 19, th: .8 }, { karta: 'k-d-kubkowe', s: 32, th: -.8 }, { karta: 'k-d-macierzyste', s: 50, th: .8 }], wejscia: [{ id: 'w-glab', n: 'w głąb ściany', s: 61.5, th: .15, cel: 'sciana-jelita', wariant: 'grube', przycisk: 'Przeciśnij się w głąb ściany', zasieg: 3.6 }], zapis: [{ s: 6, th: 0 }], groza: [{ typ: 'iga', s: 28, th: 0, r: 3 }], rysuj(G, S, e) { la.visible = G.sw.glowny || !!S.przej || G.s < 26; la.dal(e.kw / .008, w.kolor); kr.rusz(S.t) } };
  },
};
