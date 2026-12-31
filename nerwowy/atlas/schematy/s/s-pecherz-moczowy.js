// Pęcherz moczowy – dwa ośrodki autonomiczne i nerw sromowy do zwieracza (t. V, s. 142, 286–296)
import { polaczenia } from '../rdzen/klocki.js';
import MIEDNICA from '../plytki/miednica-bok.js';

export default polaczenia({
  id: 's-pecherz-moczowy', rodzina: 'droga', tytul: 'Pęcherz moczowy', la: null, temat: ['splot-pecherzowy'],
  plansza: { plytka: MIEDNICA, margines: 250 }, kadr: [-140, 140], gdzie: { 'osrodek-wspolczulny-pecherza-moczowego': [16.3, -121.4, [1.9, 6.7]], 'osrodek-przywspolczulny-pecherza-moczowego': [7.4, -88.8, [1.9, 4.4]], '~rog': [5.9, -77, 0], 'splot-podbrzuszny-gorny': [-27.4, 4.4, [3.7, 5.9]], 'splot-podbrzuszny-dolny': [17, 77, [5.2, 5.9]], 'splot-pecherzowy': [0.7, 91.8, [3, 4.4]], '~pecherz': [-17, 94.7, 0], '~zwieracz': [-5.2, 127.3, 0] }, tory: { 'nerwy-trzewne-ledzwiowe': [[3.7, -103.6], [-17, -74], [-27.4, -29.6]], 'nerwy-podbrzuszne': [[-21.5, 29.6], [-2.2, 60.7]], 'nerwy-trzewne-miedniczne': [[2.2, -51.8], [3.7, -14.8], [17, 17.8], [33.3, 44.4], [30.3, 66.6]], 'wlokna-dosrodkowe-trzewne': [[-8.1, 69.6], [22.9, 57.7], [39.2, 41.4], [21.5, 13.3], [8.1, -17.8], [6.7, -51.8]], 'nerw-sromowy': [[-0.7, -44.4], [0, -11.8], [12.6, 20.7], [37.7, 53.3], [45.1, 88.8], [25.9, 121.4]] },
  uklad: `
    osrodek-wspolczulny-pecherza-moczowego [ws] | | osrodek-przywspolczulny-pecherza-moczowego [pw] | ~rog = S2–S4 róg przedni
    splot-podbrzuszny-gorny | | |
    | splot-podbrzuszny-dolny | |
    | splot-pecherzowy | |
    | ~pecherz = pęcherz moczowy | | ~zwieracz = zwieracz cewki
  `,
  polaczenia: `
    osrodek-wspolczulny-pecherza-moczowego -> splot-podbrzuszny-gorny : nerwy-trzewne-ledzwiowe [wspol x2 1]
    splot-podbrzuszny-gorny -> splot-podbrzuszny-dolny : nerwy-podbrzuszne [wspol x2 1]
    osrodek-przywspolczulny-pecherza-moczowego -> splot-podbrzuszny-dolny : nerwy-trzewne-miedniczne [przyw x2 1]
    splot-podbrzuszny-dolny -> splot-pecherzowy [wspol]
    splot-podbrzuszny-dolny -> splot-pecherzowy [przyw]
    splot-pecherzowy -> ~pecherz [wspol]
    splot-pecherzowy -> ~pecherz [przyw]
    ~pecherz -> osrodek-przywspolczulny-pecherza-moczowego : wlokna-dosrodkowe-trzewne [czucie 1]
    ~rog -> ~zwieracz : nerw-sromowy [ruch x2 1]
  `,
});
