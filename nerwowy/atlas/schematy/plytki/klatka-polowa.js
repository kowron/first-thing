// Prawa połowa klatki piersiowej w przekroju poziomym przez przestrzeń międzyżebrową (przód u góry, linia pośrodkowa po prawej):
// skóra, tkanka podskórna, mięśnie powierzchowne, trzy warstwy międzyżebrowe, opłucna, płuco, kręg i mostek. Własny rysunek, proporcje przybliżone.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

const r = v => Math.round(v * 10) / 10;
export const ZEW = [[52, 66], [24, 71], [-16, 68], [-56, 52], [-82, 26], [-92, -2], [-84, -32], [-60, -56], [-22, -68], [20, -70], [52, -68]];
/** punkt zarysu przesunięty o d w głąb, ku środkowi klatki */
export const wg = (i, d) => { const [x, y] = ZEW[i], dx = 6 - x, dy = -y, L = Math.hypot(dx, dy); return [r(Math.min(52, x + dx / L * d)), r(y + dy / L * d)]; };
const luk = d => ZEW.map((_, i) => wg(i, d));
const warstwa = (d, g) => pas(luk(d), ZEW.map(() => g), { prosty: 1 });
const pol = d => [...luk(d), [52, -40], [52, 44]];

export default podklad({
  id: 'klatka-polowa', nazwa: 'Ściana klatki', poziom: 'przekrój poziomy, prawa połowa', la: 'thorax', str: 't. V, s. 90–95', bezOdbicia: 1,
  pole: [-98, -78, 56, 78], malarz: { okno: 4, naczynka: .1 },
  pola: [
    [0, 'gruczol', pol(32), { kol: '#E3BAB4' }],                                        // płuco
    [0, 'laczna', [[52, -40], [36, -28], [30, -6], [34, 12], [52, 16]], {}],               // śródpiersie
    [0, 'skora', warstwa(1, 6), { gladkosc: .6 }],
    [0, 'tluszcz', warstwa(8, 9), {}],
    [0, 'miesien', warstwa(16, 8), { wl: 'wzdluz' }],
    [0, 'miesien', warstwa(22.6, 4.6), { wl: 'wzdluz', kol: '#B0524A' }],
    [0, 'miesien', warstwa(27, 4.4), { wl: 'wzdluz', kol: '#C36A5E' }],
    [0, 'miesien', warstwa(31.4, 3.4), { wl: 'wzdluz', kol: '#A9463F' }],
    [0, 'opona', warstwa(34.6, 2), {}],
    [0, 'miesien', [[14, 48], [34, 44], [50, 50], [50, 62], [30, 65], [12, 60]], {}],      // mięśnie grzbietu
    [0, 'gabczasta', elipsa(41, 22, 13, 12), { brzeg: ['#8a7356', 1.2, .9] }],            // trzon kręgu
    [0, 'kosc', [[30, 30], [27, 36], [34, 46], [44, 50], [50, 63], [52, 63], [52, 46], [44, 44], [36, 38], [36, 31]], {}],
    [0, 'plyn', elipsa(44, 37, 8, 7), {}],
    [0, 'wlokno', elipsa(45, 37, 5, 4.4), { kol: '#EAD9B4' }],
    [0, 'gabczasta', elipsa(48, -52, 9, 4.6), { brzeg: ['#8a7356', 1.2, .9] }],           // mostek
  ],
});
