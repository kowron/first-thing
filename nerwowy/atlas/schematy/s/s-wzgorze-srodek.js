// Małe jądra wzgórza: przy komorze, w blaszce i na obrzeżu (t. IV, s. 272, 282)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import wzgorze from '../plytki/wzgorze-jadra.js';

export default przekroj({
  id: 's-wzgorze-srodek', tytul: 'Małe jądra wzgórza', la: 'nuclei mediani thalami', temat: ['jadra-posrodkowe-wzgorza'],
  siatka: 2,
  obok: [
    { p: wzgorze(true), napis: 'przekrój czołowy', pola: [
      ['jadra-posrodkowe-wzgorza', 'n1', elipsa(-64, 12, 5, 13), { w: [-64, 10] }],
      ['jadro-siatkowate-wzgorza', 'n3', [[36, -60], [50, -44], [66, -22], [70, 2], [56, 34], [31, 53], [26, 47], [46, 28], [60, 2], [56, -22], [40, -44], [32, -54]], { w: [66, -2] }],
      ['jadro-laczace', 'ws', elipsa(-76, -10, 6, 6), { w: [-76, -10] }],
      ['jadro-przytasmowe', 'n3', elipsa(-60, -40, 5, 6), { w: [-60, -40] }],
    ] },
    { p: wzgorze(false), napis: 'z góry, przód u góry', pola: [['jadra-posrodkowe-wzgorza', 'n1', [[-49, -35], [-58, -8], [-57, 24], [-50, 41], [-48, 24], [-50, -8]], { w: [-54, -8] }], ['prazek-rdzenny-wzgorza', 'bi', [[-57, -46], [-53, -48], [-50, -20], [-55, -20]], { w: [-53, -40] }]] },
  ],
});
