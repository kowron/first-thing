// Ujście gardłowe trąbki widziane od strony gardła: trójkątny otwór pod wałem trąbkowym. Własny rysunek; opis: Bochenek t. V, s. 430–432.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

export default podklad({
  id: 'trabka-ujscie', nazwa: 'Ujście gardłowe', poziom: 'widok od strony gardła', la: null, str: '430–432', bezOdbicia: 1, pole: [-48, -52, 48, 58], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'sluz', elipsa(0, 3, 44, 50), { kol: '#D98A84', miekko: 2 }],
    ['wal-trabkowy', 'sluz', pas([[-22, 22], [-24, -4], [-12, -24], [6, -28], [22, -18], [28, 4], [27, 24]], [6, 10, 13, 15, 17, 14, 7]), { kol: '#EBA9A0', w: [8, -28] }],
    ['ujscie-gardlowe-trabki-sluchowej', 'swiatlo', [[-2, -13], [8, 2], [15, 23], [0, 20], [-14, 22], [-9, 2]], { gladkosc: .6, w: [0, 8], brzeg: ['#8E3D46', 1, .6] }],
    [0, 'sluz', pas([[-24, 34], [-4, 27], [18, 30], [28, 38]], [6, 11, 10, 6]), { kol: '#E59A90' }],
  ],
  wierzch: [['pasma', [[-36, 40], [-10, 46], [24, 44]], { szer: 9, ile: 6, sila: .4, kol: '#F2BFB4' }]],
  drogi: {},
});
