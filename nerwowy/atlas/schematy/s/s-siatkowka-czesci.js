// Siatkówka: część wzrokowa i ślepa, granica w rąbku zębatym (t. V, s. 517–526). Obrys gałki z przekroju poziomego.
import { przekroj, pas } from '../rdzen/klocki.js';
import galka from '../plytki/galka-oczna.js';

const luk = (od, doo, r, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = (od + (doo - od) * i / n) * Math.PI / 180; return [Math.round((2 + r * Math.cos(a)) * 10) / 10, Math.round(r * Math.sin(a) * 10) / 10]; });

export default przekroj({
  id: 's-siatkowka-czesci', tytul: 'Siatkówka – co widzi, a co nie', la: 'retina', temat: ['siatkowka'],
  podklad: galka,
  bez: ['komora-przednia-galki-ocznej', 'komora-tylna-galki-ocznej', 'zrenica', 'jadro-soczewki', 'obwodka-rzeskowa', 'miesien-prosty-boczny', 'miesien-prosty-przysrodkowy', 'kat-teczowkowo-rogowkowy', 'blaszka-sitowa-twardowki', 'miesien-rzeskowy', 'wyrostki-rzeskowe', 'czesc-plaska-ciala-rzeskowego', 'soczewka', 'twardowka', 'rogowka', 'cialo-szkliste'],
  pola: [
    ['czesc-wzrokowa-siatkowki', 'cz', pas(luk(-105, 105, 79), Array(41).fill(8)), { w: [40, 69] }],
    ['czesc-rzeskowa-siatkowki', 'ru', pas([[-26, -72], [-36, -61], [-46, -50]], [5, 5, 4]), { w: [-33, -64] }],
    ['czesc-teczowkowa-siatkowki', 'ws', pas([[-56, -42], [-62, -28], [-66, -13]], [3.6, 3.6, 3]), { w: [-62, -28] }],
    ['czesc-slepa-siatkowki', 'n2', pas([[-26, 72], [-42, 55], [-57, 40], [-66, 13]], [5, 5, 4, 3]), { w: [-42, 55] }],
  ],
});
