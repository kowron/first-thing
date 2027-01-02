// Które jądra dostają włókna z obu półkul, a które z jednej (t. IV, s. 240)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-droga-korowo-jadrowa', rodzina: 'droga', tytul: 'Droga korowo-jądrowa', la: 'tractus corticonuclearis', temat: ['droga-korowo-jadrowa'],
  plansza: 'tyl', kadr: [-62, 90], strona: { 'jadro-ruchowe-nerwu-trojdzielnego': 1, 'jadro-nerwu-twarzowego': 1, 'jadro-dwuznaczne': 1, 'jadro-nerwu-podjezykowego': 1 }, gdzie: { 'jadro-nerwu-twarzowego': [6.8, -39, -35, [1.7, 1.6, 1.7]], 'jadro-nerwu-twarzowego#2': [6.2, -39, -40.4, [1.7, 1.6, 1.7]] }, przez: { 'zakret-przedsrodkowy#2>jadro-ruchowe-nerwu-trojdzielnego': [[33, -10, 50], [25, -6, 28], [16.6, -3, 10], [13.6, -13, -4], [11.4, -19, -13]], 'zakret-przedsrodkowy#2>jadro-nerwu-twarzowego': [[33, -10, 50], [25, -6, 28], [16.6, -3, 10], [13.6, -13, -4], [11.4, -19, -13]], 'zakret-przedsrodkowy#2>jadro-dwuznaczne': [[33, -10, 50], [25, -6, 28], [16.6, -3, 10], [13.6, -13, -4], [11.4, -19, -13]] },
  uklad: `
    zakret-przedsrodkowy | jadro-ruchowe-nerwu-trojdzielnego [ruch] |
    kolano-torebki-wewnetrznej | jadro-nerwu-twarzowego = VII – górna część [ruch] |
    odnogi-mozgu | jadro-nerwu-twarzowego#2 = VII – dolna część [ruch] | zakret-przedsrodkowy#2 = kora tej samej strony
    | jadro-dwuznaczne [ruch] |
    | jadro-nerwu-podjezykowego [ruch] |
  `,
  polaczenia: `
    zakret-przedsrodkowy -> kolano-torebki-wewnetrznej : droga-korowo-jadrowa [ruch x3]
    kolano-torebki-wewnetrznej -> odnogi-mozgu [ruch x3]
    odnogi-mozgu -> jadro-ruchowe-nerwu-trojdzielnego [ruch x2]
    odnogi-mozgu -> jadro-nerwu-twarzowego [ruch x2]
    odnogi-mozgu -> jadro-nerwu-twarzowego#2 [ruch x2]
    odnogi-mozgu -> jadro-dwuznaczne [ruch x2]
    odnogi-mozgu -> jadro-nerwu-podjezykowego [ruch x2]
    zakret-przedsrodkowy#2 -> jadro-ruchowe-nerwu-trojdzielnego [ruch przer x2]
    zakret-przedsrodkowy#2 -> jadro-nerwu-twarzowego [ruch przer x2]
    zakret-przedsrodkowy#2 -> jadro-dwuznaczne [ruch przer x2]
  `,
});
