// Receptory skóry – co leży w której warstwie (t. V, s. 364–368). Kształty i położenie ciałek orientacyjne.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import skora from '../plytki/skora.js';

const nic = (pkt, gr = 1.1) => pas(pkt, pkt.map(() => gr));
const klebek = (x, y, r) => Array.from({ length: 22 }, (_, i) => { const a = i * 2.3, k = r * (.35 + .65 * ((i * 7) % 11) / 10); return [Math.round((x + k * Math.cos(a)) * 10) / 10, Math.round((y + k * 1.15 * Math.sin(a)) * 10) / 10]; });

export default narzad({
  id: 's-receptory-skory', tytul: 'Receptory skóry', la: 'corpuscula nervosa terminalia', temat: ['cialka-krancowe-nerwow'],
  podklad: skora,
  bez: ['warstwa-zrogowaciala', 'warstwa-jasna', 'warstwa-ziarnista', 'warstwa-kolczysta', 'warstwa-podstawna', 'przewod-potowy', 'cialo-gruczolu-potowego', 'gruczoly-potowe', 'otwor-potowy', 'siec-nerwowa-podbrodawkowa', 'mieszek-wlosa', 'gruczoly-lojowe', 'miesien-przywlosowy', 'wlosy', 'cebulka-wlosa', 'lodyga-wlosa', 'korzen-wlosa', 'brodawka-wlosa', 'lejek-mieszka-wlosa', 'sople-naskorkowe', 'skora-wlasciwa', 'tetnicza-siec-powieziowa', 'tetnicza-siec-skorna', 'tetnicza-siec-podbrodawkowa', 'petle-naczyniowe-brodawek', 'powiez-powierzchowna', 'nerwy-skory'],
  pola: [
    ['wolne-zakonczenia-nerwowe', 'nerw', [nic([[76, 96], [74, 70], [72, 48], [68, 36], [66, 24]]), nic([[72, 48], [76, 38], [80, 30]], .8), nic([[68, 36], [62, 30], [60, 22]], .7)], { w: [68, 34], cienkie: 1 }],
    ['lakotki-dotykowe', 'nerw', [elipsa(-86, 47, 3.4, 2), elipsa(-79, 49, 3.4, 2), elipsa(-72, 47, 3.4, 2)], { w: [-79, 49], brzeg: ['#6a5a3c', 1, .7] }],
    [0, 'nerw', [nic([[-80, 96], [-82, 70], [-79, 50]]), nic([[-82, 70], [-86, 56], [-86, 48]], .8), nic([[-81, 62], [-73, 54], [-72, 48]], .8)], { cienkie: 1 }],
    ['klebki-nerwowe', 'nerw', pas(klebek(-19, 62, 6), Array(22).fill(1.1)), { w: [-19, 62], cienkie: 1 }],
    [0, 'nerw', nic([[-19, 69], [-18, 84], [-12, 97]]), { cienkie: 1 }],
    ['kolby-koncowe', 'laczna', [elipsa(86, 62, 4, 6.4), elipsa(-52, 101, 5.4, 4.2)], { w: [86, 62], brzeg: ['#8a6b50', 1.2, .8] }],
    [0, 'nerw', [nic([[86, 62], [87, 80], [88, 97]]), nic([[-52, 101], [-46, 108], [-34, 112]]), klebek(86, 62, 2.6), klebek(-52, 101, 2.6)], { cienkie: 1 }],
    ['cialka-bulawkowate', 'twardowka', elipsa(14, 91, 7.5, 5.4, -10), { w: [14, 91], brzeg: ['#8a7a5c', 1, .7], wl: 'wzdluz', sila: 2 }],
    [0, 'nerw', nic([[14, 91], [24, 114], [30, 140]]), { cienkie: 1 }],
    ['cialka-ruffiniego', 'laczna', [[44, 96], [56, 88], [72, 86], [82, 90], [73, 97], [56, 100]], { w: [63, 93], brzeg: ['#8a6b50', 1.2, .7] }],
    [0, 'nerw', [nic([[49, 96], [59, 91], [69, 93], [78, 90]], .9), nic([[53, 97], [63, 98], [73, 92]], .8), nic([[51, 98], [42, 118], [32, 136]])], { cienkie: 1 }],
    ['zakonczenia-nerwowe-wlosa', 'nerw', [nic([[-72, 134], [-60, 127], [-50, 131]], 1.8), nic([[-73, 144], [-62, 138], [-52, 142]], 1.8), nic([[-50, 131], [-34, 150], [-22, 180]], 1.4)], { w: [-60, 134], cienkie: 1 }],
    ['nerwy-skory', 'nerw', pas([[-99, 222], [-50, 226], [-22, 214], [0, 180], [30, 140], [60, 110], [86, 98]], [5, 5, 4, 3.4, 2.6, 2, 1.6]), { w: [0, 180] }],
  ],
});
