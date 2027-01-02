// Trąbka słuchowa przecięta wzdłuż, od jamy bębenkowej do gardła, z trzema przekrojami poprzecznymi. Własny rysunek; części, proporcje (1/3 kostna,
// 2/3 chrzęstna) i otoczenie porównane z opisem w podręczniku (t. V, s. 427–431); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const A = [70, -40], C = [22, -12], D = [-84, 42];                                  // ujście bębenkowe, cieśń, ujście gardłowe
const os = [[82, -46], A, [46, -26], C, [-12, 5], [-48, 22], [-72, 36], D, [-96, 46]];
const kolo = (x, y, r) => elipsa(x, y, r, r), przewod = w => pas(os, w);
const nic = (a, b) => [0, 'powiez', pas([a, b], 1), { brzeg: null, kol: '#8E7A8E', miekko: .2 }];

export default podklad({
  id: 'trabka-wzdluz', nazwa: 'Trąbka słuchowa', poziom: 'przekrój wzdłuż, z przekrojami poprzecznymi', la: 'tuba auditiva', str: '427–431', bezOdbicia: 1, pole: [-132, -106, 122, 108], malarz: { okno: 4, naczynka: 0 },
  pola: [
    // kość skroniowa wokół jamy i części kostnej, tkanki pod częścią chrzęstną
    [0, 'gabczasta', [[8, -34], [50, -62], [72, -76], [112, -70], [118, -20], [104, 14], [62, 20], [34, 16], [10, 4]], { miekko: 1.5 }],
    [0, 'wlasciwa', [[12, -26], [-30, -12], [-66, 10], [-88, 16], [-92, 62], [-60, 66], [-20, 44], [20, 14]], { kol: '#D9A49B' }],
    ['miesien-trabkowo-gardlowy', 'miesien', pas([[14, 4], [-24, 26], [-56, 46], [-78, 70]], [5, 11, 11, 7]), { w: [-52, 46], wl: 'wzdluz' }],
    ['kanal-tetnicy-szyjnej', 'kosc', kolo(56, 8, 15), { w: [56, 8] }], [0, 'krew', kolo(56, 8, 11), { brzeg: ['#7A2A2A', .8, .8] }],
    // ściana chrzęstna i błona śluzowa
    ['chrzastka-trabki-sluchowej', 'chrzastka', pas([[14, -17], [-12, -5], [-48, 12], [-72, 27]], [4, 7.5, 8.5, 6]), { w: [-26, 2] }],
    [0, 'sluz', przewod([30, 24, 17, 6.6, 9, 13, 19, 27, 32]), { kol: '#D9807C' }], [0, 'kosc', pas([[76, -50], A, [46, -32], [24, -17]], [8, 6, 4, 2.4]), { brzeg: null }],
    // gardło
    [0, 'swiatlo', [[-128, -30], [-98, -24], [-92, 4], [-98, 14], [-92, 28], [-82, 34], [-83, 50], [-92, 56], [-94, 70], [-98, 96], [-128, 98]], { brzeg: ['#9B4A50', 1, .5] }],
    [0, 'sluz', pas([[-98, -28], [-90, 2], [-96, 16]], 5), { kol: '#D9807C' }], [0, 'sluz', pas([[-84, 52], [-94, 68], [-98, 98]], 5), { kol: '#D9807C' }],
    // wał trąbkowy z chrząstką, zachyłek gardłowy za nim, migdałek trąbkowy
    ['zachylek-gardlowy', 'swiatlo', [[-93, -2], [-70, 2], [-72, 8], [-92, 12]], { w: [-80, 5], brzeg: ['#9B4A50', 1, .4] }],
    ['wal-trabkowy', 'sluz', [[-94, 14], [-84, 16], [-76, 24], [-80, 33], [-92, 34], [-102, 24]], { kol: '#E08E86', w: [-94, 24] }], [0, 'chrzastka', elipsa(-87, 25, 7, 5.5, 20)],
    ['migdalek-trabkowy', 'm-geste', elipsa(-93, 54, 4.5, 9, -15), { kol: '#A2647C', w: [-93, 55] }],
    ['trabka-sluchowa', 'swiatlo', przewod([20, 14, 9, 2.4, 3.4, 5.4, 10, 17, 24]), { w: [-30, 14], brzeg: ['#9B4A50', 1, .5] }],
    ['jama-bebenkowa', 'swiatlo', [[78, -68], [98, -66], [106, -40], [100, -8], [86, 0], [80, -18], [72, -34], [74, -46], [78, -52]], { w: [94, -36], brzeg: ['#9B4A50', 1, .5] }],
    ['czesc-kostna-trabki-sluchowej', 0, pas([A, [46, -26], [28, -16]], 15), { w: [46, -27] }], ['czesc-chrzestna-trabki-sluchowej', 0, pas([[8, -5], [-48, 22], [-70, 35]], 15), { w: [-48, 22] }],
    ['ciesn-trabki-sluchowej', 0, kolo(C[0], C[1], 7), { w: C }], ['ujscie-bebenkowe-trabki-sluchowej', 0, elipsa(73, -41, 6, 10, -30), { w: [73, -41] }],
    ['ujscie-gardlowe-trabki-sluchowej', 0, elipsa(-86, 42, 6, 12, 26), { w: [-87, 42] }], ['polkanal-trabki-sluchowej', 0, kolo(58, -44, 6), { w: [58, -46] }],
    // trzy przekroje poprzeczne
    nic([46, -30], [30, -66]), nic([20, -17], [-34, -62]), nic([-30, 18], [8, 66]),
    [0, 'gabczasta', kolo(30, -84, 20), { miekko: .8 }], [0, 'kosc', kolo(30, -84, 12)], [0, 'sluz', [[30, -93], [40, -77], [20, -77]], { kol: '#D9807C', gladkosc: .5 }], [0, 'swiatlo', [[30, -89], [36.5, -79], [23.5, -79]], { gladkosc: .35 }],
    [0, 'kosc', kolo(-38, -76, 17), { miekko: .8 }], [0, 'sluz', kolo(-38, -76, 5.6), { kol: '#D9807C' }], [0, 'swiatlo', kolo(-38, -76, 1.8)],
    [0, 'laczna', kolo(20, 82, 25), { kol: '#E3C4B4', miekko: .8 }],
    ['blaszka-przysrodkowa-chrzastki-trabki-sluchowej', 'chrzastka', pas([[30, 98], [30, 82], [27, 70], [20, 65]], [6, 7.5, 7.5, 6.5]), { w: [30, 86] }],
    ['blaszka-boczna-chrzastki-trabki-sluchowej', 'chrzastka', pas([[20, 65], [12, 66], [9, 73]], [6.5, 5, 3.6]), { w: [11, 68] }],
    ['blaszka-bloniasta-trabki-sluchowej', 'powiez', pas([[9, 74], [10, 86], [16, 97], [28, 100]], 3.4), { w: [11, 88] }],
    [0, 'sluz', pas([[18, 70], [19, 82], [23, 96]], [6, 9, 6]), { kol: '#D9807C' }], [0, 'swiatlo', pas([[18, 71], [19, 82], [22.5, 94]], [2.6, 2, 1.4]), { brzeg: null }],
  ],
  drogi: {},
});
