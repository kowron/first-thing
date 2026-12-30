// Pęcherz moczowy – dwa ośrodki autonomiczne i nerw sromowy do zwieracza (t. V, s. 142, 286–296)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-pecherz-moczowy', rodzina: 'droga', tytul: 'Pęcherz moczowy', la: null, temat: ['splot-pecherzowy'],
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
    splot-podbrzuszny-dolny -> splot-pecherzowy [wspol x2]
    splot-pecherzowy -> ~pecherz [przyw x2]
    ~pecherz -> osrodek-przywspolczulny-pecherza-moczowego : wlokna-dosrodkowe-trzewne [czucie 1]
    ~rog -> ~zwieracz : nerw-sromowy [ruch x2 1]
  `,
});
