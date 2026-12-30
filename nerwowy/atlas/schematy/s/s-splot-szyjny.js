// Splot szyjny: C1–C4 łączą się w pętle; nerwy skóry wychodzą w punkcie nerwowym, gałęzie długie idą do mięśni (t. V, s. 24–36)
import { splot } from '../rdzen/klocki.js';

export default splot({
  id: 's-splot-szyjny', tytul: 'Splot szyjny', la: 'plexus cervicalis', temat: ['splot-szyjny'],
  korzenie: 'C1 C2 C3 C4 C5',
  pnie: { 'petle-splotu-szyjnego': 'C1 C2 C3 C4' },
  nerwy: `
    galezie-krotkie-splotu-szyjnego: C1 C2 C3 C4 > mięśnie głębokie szyi [miesien]
    galaz-laczaca-nerwu-podjezykowego-ze-splotem-szyjnym: C1 C2 / pien > do n. podjęzykowego [1]
    petla-szyjna: C1 C2 C3 / pien > mięśnie podgnykowe [miesien]
    galaz-do-miesnia-mostkowo-obojczykowo-sutkowego: C2 C3 / pien > m. mostkowo-obojczykowo-sutkowy [miesien]
    galaz-do-miesnia-czworobocznego: C3 C4 / pien > m. czworoboczny [miesien]
    nerw-potyliczny-mniejszy: C2 C3 / pien punkt-nerwowy > skóra potylicy i skroni [skora]
    nerw-uszny-wielki: C3 / pien punkt-nerwowy > skóra za uchem i kąta żuchwy [skora]
    nerw-poprzeczny-szyi: C3 / pien punkt-nerwowy > skóra przodu szyi [skora]
    nerwy-nadobojczykowe: C3 C4 / pien punkt-nerwowy > skóra pod obojczykiem i na barku [skora]
    nerw-przeponowy: C3 C4x2 C5 > przepona [miesien]
  `,
  grupy: {
    'galaz-gorna-petli-szyjnej': ['petla-szyjna'], 'galaz-dolna-petli-szyjnej': ['petla-szyjna'], 'galezie-miesniowe-petli-szyjnej': ['petla-szyjna'],
    'galaz-przednia-nerwu-usznego-wielkiego': ['nerw-uszny-wielki'], 'galaz-tylna-nerwu-usznego-wielkiego': ['nerw-uszny-wielki'],
    'galezie-gorne-nerwu-poprzecznego-szyi': ['nerw-poprzeczny-szyi'], 'galezie-dolne-nerwu-poprzecznego-szyi': ['nerw-poprzeczny-szyi'], 'petla-szyjna-powierzchowna': ['nerw-poprzeczny-szyi'],
    'nerwy-nadobojczykowe-przysrodkowe': ['nerwy-nadobojczykowe'], 'nerwy-nadobojczykowe-posrednie': ['nerwy-nadobojczykowe'], 'nerwy-nadobojczykowe-tylne': ['nerwy-nadobojczykowe'],
    'nerw-dodatkowy': ['galaz-do-miesnia-mostkowo-obojczykowo-sutkowego', 'galaz-do-miesnia-czworobocznego'], 'nerw-podjezykowy': ['galaz-laczaca-nerwu-podjezykowego-ze-splotem-szyjnym'],
    'nerwy-szyjne': ['petle-splotu-szyjnego'],
  },
});
