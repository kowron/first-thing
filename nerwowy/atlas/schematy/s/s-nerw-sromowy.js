// Nerw sromowy – z miednicy przez otwór podgruszkowy i z powrotem przez otwór kulszowy mniejszy do kanału sromowego (t. V, s. 142–145)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-sromowy', tytul: 'Nerw sromowy', la: 'nervus pudendus',
  drzewo: `
    < splot-krzyzowy = splot krzyżowy
    nerw-sromowy
      galezie-miesniowe-nerwu-sromowego > dźwigacz odbytu i m. guziczny [^ miesien r2]
      otwor-podgruszkowy [miejsce 1]
      nerw-przeszywajacy-wiezadlo-krzyzowo-guzowe > skóra pośladka [^ skora c1]
      otwor-kulszowy-mniejszy [miejsce 1]
      kanal-sromowy [miejsce 1]
      nerwy-odbytnicze-dolne > zwieracz zewnętrzny i skóra odbytu
      nerwy-kroczowe [pien otwarta]
        nerwy-mosznowe-tylne > moszna [skora c2]
        nerwy-wargowe-tylne > wargi sromowe [skora c2]
        galezie-miesniowe-nerwow-kroczowych > mięśnie krocza [miesien r2]
      nerw-grzbietowy-pracia > prącie [skora c2]
      nerw-grzbietowy-lechtaczki > łechtaczka [skora c2]
  `,
  karty: {
    'nerw-sromowy': { opis: 'Wychodzi z miednicy otworem podgruszkowym i wraca otworem kulszowym mniejszym; w kanale sromowym dzieli się na nerwy kroczowe i nerw grzbietowy prącia (łechtaczki).', zrodlo: 't. V, s. 142–145' },
    'nerw-grzbietowy-pracia': { porusza: ['m. poprzeczny głęboki krocza', 'm. zwieracz zewnętrzny cewki moczowej'], czuje: ['skóra prącia i żołędzi'], zrodlo: 't. V, s. 145' },
    'nerw-grzbietowy-lechtaczki': { porusza: ['m. poprzeczny głęboki krocza', 'm. zwieracz zewnętrzny cewki moczowej'], czuje: ['skóra łechtaczki'], zrodlo: 't. V, s. 145' },
  },
});
