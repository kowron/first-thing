// Soczewka: powierzchnie, bieguny, równik i warstwy (t. V, s. 546–550)
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import soczewka from '../plytki/soczewka-os.js';

export default narzad({
  id: 's-soczewka', tytul: 'Soczewka', la: 'lens', temat: ['soczewka'],
  podklad: soczewka,
  pola: [
    ['os-soczewki', 'n1', pas([[-32, 0], [40, 0]], [1.2, 1.2]), { w: [16, 0], cienkie: 1 }],
    ['biegun-przedni-soczewki', 0, elipsa(-24.6, 0, 3, 3), { w: [-24.6, 0] }],
    ['biegun-tylny-soczewki', 0, elipsa(32.8, 0, 3, 3), { w: [32.8, 0] }],
    ['rownik-soczewki', 0, elipsa(0, -51.6, 3, 3), { w: [0, -51.6] }],
    ['powierzchnia-przednia-soczewki', 'cz', pas([[-24.6, 6], [-23, 20], [-18, 34], [-11, 45]], [2.4, 2.4, 2.4, 2]), { w: [-21, 28], cienkie: 1 }],
    ['powierzchnia-tylna-soczewki', 'ws', pas([[33, 6], [31, 20], [24.6, 34], [14, 45]], [2.4, 2.4, 2.4, 2]), { w: [28, 28], cienkie: 1 }],
  ],
});
