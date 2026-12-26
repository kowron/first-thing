// Część odźwiernikowa i odźwiernik: jama zwęża się w kanał, fale robaczkowe suną do zwieracza, który przepuszcza treść porcjami.
import { szum, cl, gl, lerp, TAU } from '../silnik/rura.js'; import { barwa, materialSciany } from '../silnik/tkanka.js'; import { faldy, TRESC_ZOL } from './dno-trzon.js';
const { cos, sin, exp } = Math, C = { dno: barwa('#b43e55'), bok: barwa('#e58279'), gora: barwa('#ffb5a3'), zw: barwa('#f6a79c') }, mieszaj = (o, a, b, t) => { for (let i = 0; i < 3; i++) o[i] = lerp(a[i], b[i], t) };
export default {
  id: 'odzwiernik', n: 'Część odźwiernikowa', miara: u => lerp(7.4, 4.4, gl(0, .85, u)), kafel: 'pola', kafel2: 'kosmki', gest: .32, ln: 144, margines: .4,
  nastroj: { uMgla: '#ee9184', uGlow: '#ffc894', uGest: .030, uNieboG: '#ffc6ba', uNieboD: '#a83c54', uKolKlucz: '#ffe9d4', uKolLat: '#ffcf9f', uWodaK: '#f8d79c' },
  relief(s, th, w) { const f = w.dolekO, pol = f ? 1 - .9 * exp(-((s - f.s) ** 2 + ((th - f.th) * w.r) ** 2) / 16) : 1, z = w.zwieracz - s, H = lerp(3.0, 1.25, gl(0, .7, w.u)); return H * cl(1.7 * faldy(s, th, 14, 1.3) - .4, -.2, 1.2) * .7 * gl(-3, 8, z) * pol + (.55 + .45 * cos(th * 7 + sin(s / 5))) * 1.0 * exp(-((z / 7) ** 2)) + .2 * szum(s / 4, th * 40 / TAU, 40) },
  barwa(s, th, i, k, m, w) { const g = cl(.45 - i.zag * 1.5); mieszaj(k, g < .5 ? C.dno : C.bok, g < .5 ? C.bok : C.gora, g < .5 ? g * 2 : g * 2 - 1); mieszaj(k, k, C.zw, .5 * exp(-(((s - w.zwieracz) / 6) ** 2))); m[2] = cl(.35 + g * .5); m[3] = gl(w.zwieracz - .5, w.zwieracz + 2.5, s) },
  plyn: { barwa: '#fbdda6', gesty: 1, poziom: (s, w) => -w.rm * 1.075 + w.km * 2.15 },
  material: o => materialSciany({ ...o, kafel: 'pola', kafel2: 'kosmki', skala: .2, skala2: .2, sila: .42, sila2: .8, rowek: '#a02c42', plyn: true, dziury: true, tresc: TRESC_ZOL }),
  karty: [{ karta: 'k-proba-odzwiernikowa', u: .28, th: -.4 }, { karta: 'k-proba-odzwiernik', u: .82, th: -.2 }], wejscia: [{ id: 'dolek-odzwiernika', n: 'dołeczek w części odźwiernikowej', u: .60, th: .36, cel: 'gruczol', wariant: 'odzwiernik', przycisk: 'Wskocz do głębokiego dołeczka' }],
  // fala rodzi się w trzonie, przyspiesza ku odźwiernikowi; zwieracz otwiera się tuż przed nią i zaraz zamyka
  ruch: { okres: 11, od: -58, otwarty: [.52, .80] },
};
