// Nerw przedsionkowo-ślimakowy (VIII) – dwie części, dwa zwoje: równowaga i słuch (t. V, s. 170–173, 480–482; t. IV, s. 178–181)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-przedsionkowo-slimakowy', tytul: 'Nerw przedsionkowo-ślimakowy', la: 'nervus vestibulocochlearis (VIII)',
  drzewo: `
    < jadra-przedsionkowe
      korzen-gorny-nerwu-przedsionkowo-slimakowego = korzeń górny [miejsce]
    < jadra-slimakowe
      korzen-dolny-nerwu-przedsionkowo-slimakowego = korzeń dolny [miejsce]
    nerw-przedsionkowo-slimakowy
      kat-mozdzkowo-mostowy [miejsce]
      przewod-sluchowy-wewnetrzny [miejsce]
      czesc-przedsionkowa-nerwu-przedsionkowo-slimakowego [^ c5]
        zwoj-przedsionkowy
        galaz-gorna-nerwu-przedsionka = g. górna
          nerw-bankowy-przedni > grzebień bańkowy [c1]
          nerw-bankowy-boczny > grzebień bańkowy [c1]
          nerw-lagiewkowy > plamka łagiewki [c1]
        galaz-dolna-nerwu-przedsionka = g. dolna
          nerw-woreczkowy > plamka woreczka [c1]
          nerw-bankowy-tylny > grzebień bańkowy [c1]
      czesc-slimakowa-nerwu-przedsionkowo-slimakowego > narząd spiralny [v c5]
        zwoj-spiralny
  `,
  karty: {
    'nerw-przedsionkowo-slimakowy': { opis: 'Wychodzi z przewodu słuchowego wewnętrznego razem z nerwem twarzowym i pośrednim i wstępuje do mózgowia w kącie móżdżkowo-mostowym.', zrodlo: 't. V, s. 172' },
    'zwoj-przedsionkowy': { opis: 'Siedzi w głębi wewnętrznego przewodu słuchowego, gdzie schodzą się obie gałęzie; sam też dzieli się na piętro górne i dolne.', zrodlo: 't. V, s. 171' },
    'zwoj-spiralny': { opis: 'Leży we wrzecionku ślimaka. Wypustki obwodowe komórek biegną od narządu spiralnego, dośrodkowe tworzą nerw ślimaka.', zrodlo: 't. V, s. 172' },
  },
});
