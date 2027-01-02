// Przecinek, pasek, owal, trójkąt – włókna zstępujące sznura tylnego (t. IV, s. 87, 100–101)
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import rdzenSzyjny from '../plytki/rdzen-szyjny.js';
import rdzenPiersiowy from '../plytki/rdzen-piersiowy.js';
import rdzenLedzwiowy from '../plytki/rdzen-ledzwiowy.js';
import rdzenKrzyzowy from '../plytki/rdzen-krzyzowy.js';

export default przekroj({
  id: 's-wlokna-zstepujace-sznura-tylnego', tytul: 'Włókna w dół sznura tylnego', la: null, temat: ['peczek-przegrodowo-brzezny'],
  siatka: 2,
  obok: [{ p: rdzenSzyjny, napis: 'zgrubienie szyjne' }, { p: rdzenPiersiowy, napis: 'część piersiowa', pola: [['pasmo-obwodowe-grzbietowe', 0, pas([[8, -68], [22, -68], [40, -62]], 4.5), { w: [30, -66] }]] }, { p: rdzenLedzwiowy, napis: 'zgrubienie lędźwiowe', pola: [['pole-owalne', 0, elipsa(4, -40, 3.4, 12), { w: [4, -40] }]] }, { p: rdzenKrzyzowy, napis: 'segment S3', pola: [['peczek-trojkatny', 0, [[1, -52], [14, -52], [1, -36]], { w: [6, -47] }]] }],
});
