// Wrzeciono ścięgna na przejściu mięśnia w ścięgno: pęczki włókien ścięgnistych w pochewce, między nimi rozgałęzienia jednego włókna czuciowego; zakończeń ruchowych nie ma.
// Własny rysunek; budowa i brak zakończeń ruchowych sprawdzone z opisem (t. V, s. 370–373).
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { losuj, r1, wypustka } from '../rdzen/komorki.js';
const l = losuj(87), nc = { kol: '#8FB0DC', brzeg: ['#3E5E92', .5, .55] }, SC = [-24, -12, 0, 12, 24].map(x => pas([[x * .9, -70], [x * .86, -30], [x, 20], [x * .86, 70], [x * .7, 120], [x * .7, 200]], [8, 8, 9.4, 8.4, 7, 7]));
const MI = Array.from({ length: 11 }, (_, i) => { const x = -110 + i * 22; return pas([[x * 1.02, -200], [x, -130], [x * .9, r1(-66 + Math.abs(x) * .18)], [x * .84, r1(-44 + Math.abs(x) * .18)]], [20, 19.6, 17, 5]); }), DR = [...wypustka(20, 14, 196, 24, { gr: 2.4, poziomy: 4, rozwarcie: 44, los: l, krzywizna: 22, koniec: .7 }), ...wypustka(18, 10, 130, 22, { gr: 2, poziomy: 4, rozwarcie: 46, los: l, krzywizna: 20, koniec: .7 }), ...wypustka(16, 18, 246, 22, { gr: 2, poziomy: 4, rozwarcie: 46, los: l, krzywizna: 20, koniec: .7 })];
export default podklad({
  id: 'wrzeciono-sciegna', nazwa: 'Wrzeciono ścięgna', poziom: 'na przejściu mięśnia w ścięgno', la: null, str: 't. V, s. 370–373', bezOdbicia: 1, pole: [-104, -150, 104, 150], malarz: { okno: 6, naczynka: 0 },
  tlo: [['sciegno', [[-200, -90], [200, -90], [200, 200], [-200, 200]], { gladkosc: 0, wl: 90, kol: '#EDE2D2' }], ['laczna', [[-200, -200], [200, -200], [200, -84], [-200, -84]], { gladkosc: 0, kol: '#EBD3C8', wl: 90 }]],
  pola: [
    [0, 'miesien', MI, { sila: .8, brzeg: ['#7A3A30', .7, .5], wys: 1 }], ['zakonczenia-w-przejsciu-miesnia-w-sciegno', 0, [[-96, -60], [-50, -66], [-44, -30], [-92, -18]], { w: [-68, -42] }], ['wrzeciona-sciegien', 'plyn', [[0, -74], [22, -56], [36, -14], [38, 24], [30, 70], [10, 112], [-10, 112], [-30, 70], [-38, 24], [-36, -14], [-22, -56]], { kol: '#D3DCDF', brzeg: null, w: [-6, 96] }], [0, 'sciegno', SC, { kol: '#F4EADB', brzeg: ['#9A7E63', .6, .5], wys: 1, sila: .7 }],
    [0, 'sciegno', [pas([[-20, -76], [-34, -44], [-42, 4], [-40, 40], [-28, 84], [-12, 128]], [4, 5.4, 6, 6, 5.4, 4]), pas([[20, -76], [34, -44], [42, 4], [40, 40], [28, 84], [12, 128]], [4, 5.4, 6, 6, 5.4, 4])], { kol: '#E9D3C0', wl: 'wzdluz', brzeg: ['#8C6A55', .7, .5], wys: 1 }], [0, 'nerw', pas([[130, 40], [90, 34], [60, 24], [40, 18], [20, 14]], [6, 6, 5.4, 5, 3.6]), nc], [0, 'm-cialo', DR, { kol: '#8FB0DC', brzeg: ['#3E5E92', .4, .5] }],
  ],
  wierzch: [['pasma', [[[-130, 0], [-100, -14], [-84, -30], [-80, -48]], [[-88, -26], [-70, -34], [-64, -50]], [[-92, -20], [-74, -20], [-56, -36]], [[-80, -30], [-90, -44], [-88, -56]]], { grub: 1.3, zwez: .6, kol: '#8FB0DC', cien: '#3E5E92' }]],
});
