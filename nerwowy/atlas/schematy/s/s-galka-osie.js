// Bieguny, równik i osie gałki (t. V, s. 507–508, 526)
import { narzad, elipsa, pas } from '../rdzen/klocki.js';
import galkaOczna from '../plytki/galka-oczna.js';

const linia = (p, szer = .9, kol = '#3F2E66') => ['pasma', p, { szer, ile: 2, sila: 1, kol }];
/** linia przerywana wzdłuż łamanej */
const kreski = (p, szer = .8, kol = '#5B4A86') => p.slice(1).filter((_, i) => i % 2 === 0).map((q, i) => linia([p[i * 2], q], szer, kol));
const luk = (b, a = 0) => Array.from({ length: 33 }, (_, i) => { const t = Math.PI * i / 32; return [-100 * Math.cos(t), a + b * Math.sin(t)]; });
const pion = Array.from({ length: 30 }, (_, i) => [1 + Math.sin(i / 29 * Math.PI) * 7, -90 + i * 180 / 29]);
const os = [[-128, 0], [116, 0]], widzenia = [[85, -6], [-46, 7], [-128, 22]], wymiar = (cel, x0, x1, y, wx) => [cel, 'm-geste', [pas([[x0, y], [x1, y]], .9), pas([[x0, y - 4], [x0, y + 4]], .9), pas([[x1, y - 4], [x1, y + 4]], .9)], { kol: '#3F2E66', brzeg: null, miekko: .2, w: [wx, y], strefa: undefined }];

export default narzad({
  id: 's-galka-osie', tytul: 'Osie i równik gałki', la: 'bulbus oculi', temat: ['galka-oczna'],
  obok: [{
    p: { ...galkaOczna, pole: [-140, -118, 170, 154] }, napis: 'kąt między osiami narysowany większy niż w oku',
    wierzch: [linia(os), linia(widzenia, 1.1, '#A8432F'), ...kreski(pion, 1), ...kreski(luk(-52)), ...kreski(luk(52))],
    pola: [
      ['biegun-przedni-galki-ocznej', 0, elipsa(-101, 0, 4, 4), { w: [-101, 0] }], ['biegun-tylny-galki-ocznej', 0, elipsa(100, 0, 4, 4), { w: [100, 0] }],
      ['rownik-galki-ocznej', 0, pas(pion, 3), { w: [6, -62] }], ['poludniki-galki-ocznej', 0, pas(luk(-52), 3.4), { w: [-38, -48] }],
      ['os-optyczna', 0, pas([[-128, 0], [-103, 0]], 3.4), { w: [-118, 0] }], ['os-widzenia', 0, pas(widzenia, 3.4), { w: [-116, 20] }],
      wymiar('os-zewnetrzna-galki-ocznej', -101, 100, 126, 52), wymiar('os-wewnetrzna-galki-ocznej', -94, 84, 144, -30),
    ],
  }],
});
