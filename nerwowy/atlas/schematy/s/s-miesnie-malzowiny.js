// Mięśnie i więzadła małżowiny (t. V, s. 392–394, 398)
import { narzad } from '../rdzen/klocki.js';
import bok from '../plytki/miesnie-ucha-bok.js';
import tyl from '../plytki/miesnie-ucha-tyl.js';

const DOOKOLA = ['miesien-uszny-gorny', 'miesien-uszny-przedni', 'miesien-uszny-tylny'], WLASNE = ['miesien-skrawka', 'miesien-przeciwskrawka', 'miesien-wiekszy-obrabka', 'miesien-mniejszy-obrabka', 'miesien-poprzeczny-malzowiny', 'miesien-skosny-malzowiny'];
export default narzad({
  id: 's-miesnie-malzowiny', tytul: 'Mięśnie i więzadła małżowiny', la: 'musculi auriculares', temat: ['malzowina-uszna'],
  siatka: 2,
  obok: [{ p: bok, napis: 'od boku, przód po lewej' }, { p: tyl, napis: 'od strony głowy, małżowina odchylona' }],
  grupy: { 'miesnie-uszne': DOOKOLA, 'wlasciwe-miesnie-malzowiny-usznej': WLASNE, 'wiezadla-uszne': ['wiezadlo-uszne-przednie', 'wiezadlo-uszne-gorne', 'wiezadlo-uszne-tylne'] },
});
