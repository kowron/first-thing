// Móżdżek w tylnym dole czaszki: przekrój pośrodkowy (t. IV, s. 455, 463). Kość i opony dorysowane schematycznie; migdałek leży obok płaszczyzny cięcia.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import robak from '../plytki/robak.js';

export default przekroj({
  id: 's-mozdzek-polozenie', tytul: 'Móżdżek w tylnym dole czaszki', la: 'cerebellum', temat: ['mozdzek'],
  podklad: robak,
  bez: ['wierzch', 'spadzistosc', 'placik-srodkowy', 'czub', 'lisc-robaka', 'guz-robaka', 'piramida-robaka', 'czopek', 'grudka', 'jezyczek-mozdzku', 'szczelina-pierwsza', 'drzewo-zycia', 'cialo-rdzenne', 'zaslona-rdzeniowa-gorna', 'splot-naczyniowkowy-komory-czwartej'],
  pola: [
    ['mozdzek', 0, [[-44, 6], [-49, -14], [-29, -37], [-4, -71], [52, -73], [85, -29], [87, 20], [56, 51], [13, 61], [-27, 40], [-30, 10]], { w: [30, -14] }],
    ['kresomozgowie', 'sz', [[-46, -122], [10, -128], [70, -110], [112, -84], [132, -52], [122, -38], [92, -68], [52, -92], [0, -106], [-44, -112]], { w: [40, -112] }],
    ['namiot-mozdzku', 'opona', pas([[-48, -106], [0, -100], [48, -86], [90, -62], [116, -30]], [5, 7, 8, 9, 10]), { w: [54, -84] }],
    ['zatoka-prosta', 'zyl', elipsa(106, -42, 7, 7), { w: [106, -42] }],
    ['srodmozgowie', 'mi', [[-128, -112], [-84, -114], [-66, -100], [-68, -80], [-80, -62], [-94, -78], [-120, -84], [-136, -92]], { w: [-108, -98] }],
    [0, 'kosc', pas([[126, -24], [126, 12], [112, 48], [86, 78], [52, 96], [24, 106]], [14, 13, 12, 11, 11, 9])],
    [0, 'kosc', pas([[-176, -76], [-172, -20], [-156, 30], [-130, 74], [-118, 106]], [18, 18, 17, 14, 9])],
    ['zbiornik-mozdzkowo-rdzeniowy', 'plyn', [[-48, 64], [-28, 62], [0, 70], [34, 68], [66, 62], [62, 78], [36, 92], [4, 100], [-34, 100], [-50, 92]], { w: [26, 84] }],
    ['sierp-mozdzku', 'opona', pas([[118, -6], [112, 30], [90, 64], [60, 86], [30, 98]], [4, 6, 6, 5, 3]), { w: [100, 50] }],
    ['migdalek-mozdzku', 'n3', elipsa(-18, 62, 17, 13, 20), { w: [-18, 62] }],
    ['otwor-wielki', 'ru', pas([[-112, 108], [-72, 112], [-30, 110], [20, 108]], [3.4, 3.4, 3.4, 3.4]), { w: [-36, 110] }],
  ],
  dodaj: [['robak-mozdzku', 50, 24]],
});
