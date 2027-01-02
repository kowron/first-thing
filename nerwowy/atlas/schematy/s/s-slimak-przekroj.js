// Ślimak przecięty wzdłuż osi, położony na boku: podstawa po lewej, szczyt po prawej (t. V, s. 444–449, 454, 170)
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import { bokiem } from '../plytki/slimak-os.js';

// punkty podane w układzie podkładu stojącego (szczyt u góry) – obracane tak samo jak podkład
const P = ([x, y]) => [-y, x], L = (p, gr) => pas(p.map(P), p.map(() => gr)), E = (x, y, a, b) => elipsa(-y, x, b, a);

export default narzad({
  id: 's-slimak-przekroj', tytul: 'Ślimak przecięty', la: 'cochlea', temat: ['slimak'],
  podklad: bokiem,
  pola: [
    ['kanaly-podluzne-wrzecionka', 'nerw', [L([[-9, 92], [-8, 60], [-6, 32]], 2.4), L([[9, 92], [8, 60], [6, 34]], 2.4)], { w: P([9, 80]), cienkie: 1 }],
    ['kanal-srodkowy-wrzecionka', 'nerw', L([[0, 98], [0, 50], [0, 2]], 3.4), { w: P([0, 42]), cienkie: 1 }],
    ['blaszka-wrzecionka', 'kosc', L([[0, -4], [-1, -14], [-4, -24]], 3.2), { w: P([-1, -13]), cienkie: 1, brzeg: ['#7A5245', .8, .7] }],
    ['haczyk-blaszki-spiralnej', 'kosc', L([[10, -13], [3, -17], [-2, -23], [2, -27]], 2.6), { w: P([2, -27]), cienkie: 1, brzeg: ['#7A5245', .8, .7] }],
    ['blaszka-spiralna-wtorna', 'kosc', L([[68, 67], [61, 68]], 3), { w: P([65, 67]), cienkie: 1, brzeg: ['#7A5245', .8, .7] }],
    ['kanal-spiralny-slimaka', 0, E(-37, 58, 26, 24), { w: P([-52, 40]) }],
    ['przychlonka', 0, E(-33, 4, 14, 9), { w: P([-33, 5]) }],
    ['srodchlonka', 0, E(-42, 14, 6, 6), { w: P([-42, 14]) }],
    ['dno-przewodu-sluchowego-wewnetrznego', 'n1', L([[-22, 108], [0, 105], [22, 108]], 3), { w: P([-20, 108]), cienkie: 1 }],
  ],
});
