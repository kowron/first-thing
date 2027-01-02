// Szyszynka i jej okolica w powiększeniu (przekrój pośrodkowy, przód po lewej): spoidło uzdeczek i spoidło tylne, dwie blaszki, dwa zachyłki,
// blaszka pokrywy z wzgórkiem górnym, płat ciała modzelowatego, tkanka naczyniówkowa, żyła wielka mózgu.
// Sąsiedztwo porównane z opisem w podręczniku (t. IV, s. 268); kształty z wiedzy ogólnej, ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

export default podklad({
  id: 'szyszynka', nazwa: 'Okolica szyszynki', poziom: 'przekrój pośrodkowy, przód po lewej', la: 'corpus pineale', str: '268', bezOdbicia: 1,
  pole: [-66, -58, 74, 66], malarz: { okno: 4, naczynka: 0.6 },
  pola: [
    ['plat-ciala-modzelowatego', 'bi', [[-30, -56], [20, -56], [48, -46], [58, -32], [46, -24], [30, -34], [4, -40], [-30, -44]], { w: [16, -47], wl: 'wzdluz' }],
    ['zyla-wielka-mozgu', 'zyl', elipsa(60, -12, 9, 9), { w: [60, -12] }],
    ['tkanka-naczyniowkowa-komory-trzeciej', 'splot', pas([[-64, -34], [-34, -32], [-4, -30], [24, -22], [42, -10]], [4, 4, 4, 3.5, 3]), { w: [-40, -32], cienkie: 1 }],
    ['komora-trzecia', 'jama', [[-64, -30], [-30, -28], [-16, -20], [-16, -8], [-26, 0], [-34, 12], [-28, 26], [-36, 40], [-64, 44]], { w: [-48, 4] }],
    ['zachylek-nadszyszynkowy', 'jama', [[-30, -28], [-6, -26], [18, -20], [30, -14], [20, -12], [-2, -17], [-18, -18]], { w: [8, -20] }],
    [0, 'pk', [[-64, 42], [-36, 38], [-12, 46], [14, 58], [40, 62], [20, 66], [-64, 66]]],
    ['wejscie-do-wodociagu-mozgu', 'jama', [[-38, 22], [-20, 24], [-4, 34], [14, 44], [36, 52], [30, 58], [8, 52], [-14, 40], [-38, 36]], { w: [-20, 31] }],
    ['blaszka-pokrywy', 'bi', pas([[-14, 18], [-2, 28], [14, 36], [34, 42], [60, 46]], [7, 8, 9, 9, 7]), { w: [8, 34], wl: 'wzdluz' }],
    ['wzgorki-gorne', 'sz', elipsa(34, 36, 18, 10, 14), { w: [36, 36] }],
    ['szyszynka', 'gruczol', [[-2, -9], [14, -13], [34, -6], [52, 7], [40, 16], [20, 17], [2, 15], [-1, 9], [7, 3], [-1, -3]], { w: [28, 4] }],
    ['zachylek-szyszynkowy', 'jama', [[-22, -3], [-10, -1], [8, 3], [-10, 7], [-22, 9]], { w: [-10, 3] }],
    ['blaszka-gorna-szyszynki', 'bi', pas([[-10, -8], [-1, -7], [9, -8]], [5, 4.5, 4]), { w: [-1, -7] }],
    ['blaszka-dolna-szyszynki', 'bi', pas([[-16, 12], [-5, 12], [8, 13]], [5, 4.5, 4]), { w: [-4, 12] }],
    ['spoidlo-uzdeczek', 'bi', elipsa(-14, -11, 7, 6.5), { w: [-14, -11], brzeg: ['#8a7a66', 1.2, .5] }],
    ['spoidlo-tylne', 'bi', elipsa(-21, 14, 7.5, 7), { w: [-21, 14], brzeg: ['#8a7a66', 1.2, .5] }],
    ['piasek-mozgu', 'tluszcz', elipsa(22, -2, 2.6, 2.2), { w: [22, -2] }],
    [0, 'tluszcz', elipsa(30, 7, 1.8, 1.6)], [0, 'tluszcz', elipsa(16, 7, 1.5, 1.4)],
  ],
});
