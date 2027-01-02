// Ściana spojówki w dużym powiększeniu: nabłonek z komórkami śluzowymi i blaszka właściwa. Własny rysunek; budowa porównana z opisem w podręczniku (t. V, s. 562–563).
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

let z = 41; const los = () => (z = (z * 16807) % 2147483647) / 2147483647;
const fala = (y, a, f) => Array.from({ length: 17 }, (_, i) => [-44 + i * 5.5, y + a * Math.sin(i / 16 * Math.PI * f)]);
export default podklad({
  id: 'spojowka-mikro', nazwa: 'Spojówka w powiększeniu', poziom: 'pod mikroskopem', la: null, str: '562–563', bezOdbicia: 1, pole: [-46, -40, 46, 50], malarz: { okno: 4, naczynka: 0 },
  pola: [
    ['nablonek-spojowki', 'm-walcowaty', [...fala(-22, 1.5, 5), ...fala(-2, 2.6, 7).reverse()], { kol: '#D29AA4', w: [-24, -12] }],
    ...[-30, -8, 16, 33].map((x, i) => [0, 'm-nablonek', elipsa(x, -15 + (i % 2) * 2, 3.4, 5.4), { kol: '#EFE3EA', miekko: .4 }]),
    ['blaszka-wlasciwa-spojowki', 'wlasciwa', [...fala(-2, 2.6, 7), ...fala(32, 1.6, 3).reverse()], { kol: '#E9B7AE', w: [-22, 16] }],
    ...Array.from({ length: 26 }, () => [0, 'm-geste', elipsa(-40 + los() * 80, 4 + los() * 24, 1.3, 1.3), { kol: '#8E5C8A', brzeg: null, miekko: .5 }]),
    [0, 'krew', elipsa(14, 14, 6.5, 4.4), { kol: '#8E2F33', brzeg: ['#8E5257', .8, .7] }], [0, 'krew', elipsa(-6, 22, 3.6, 2.8), { kol: '#8E2F33', brzeg: ['#8E5257', .8, .7] }],
    [0, 'sciegno', [...fala(32, 1.6, 3), [44, 48], [-44, 48]], { kol: '#E8DCCB' }],
  ],
  drogi: {},
});
