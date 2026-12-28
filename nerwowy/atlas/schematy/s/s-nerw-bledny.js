// Nerw błędny (X) – głowa, szyja, klatka, brzuch (t. V, s. 227–237, 277; t. IV, s. 175–178)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-bledny', tytul: 'Nerw błędny (X)', la: 'nervus vagus',
  drzewo: `
    < jadro-dwuznaczne
    < jadro-pasma-samotnego
    < jadro-grzbietowe-nerwu-blednego
    nerw-bledny
      otwor-szyjny [miejsce]
      zwoj-gorny-nerwu-blednego
      zwoj-dolny-nerwu-blednego
      galaz-oponowa-nerwu-blednego > opona twarda
      galaz-uszna-nerwu-blednego > skóra ucha [skora]
      galezie-gardlowe-nerwu-blednego > splot gardłowy
      nerw-krtaniowy-gorny
        galaz-zewnetrzna-nerwu-krtaniowego-gornego
        galaz-sercowa-nerwu-krtaniowego-gornego
        galaz-wewnetrzna-nerwu-krtaniowego-gornego
          fald-nerwu-krtaniowego
          galezie-naglosniowe
          galezie-gardlowe-nerwu-krtaniowego-gornego
          galezie-krtaniowe
          galaz-laczaca-nerwu-krtaniowego-gornego-z-nerwem-krtaniowym-dolnym
      galezie-sercowe-szyjne-gorne
      nerw-krtaniowy-wsteczny
        galezie-sercowe-szyjne-dolne
        galezie-tchawicze-gorne
        galezie-przelykowe-nerwu-krtaniowego-wstecznego
        galezie-gardlowe-nerwu-krtaniowego-wstecznego
        nerw-krtaniowy-dolny [pien]
          galaz-przednia-nerwu-krtaniowego-dolnego
          galaz-tylna-nerwu-krtaniowego-dolnego
      galezie-sercowe-piersiowe
      galezie-tchawicze-dolne
      galezie-oskrzelowe > sploty płucne
      galezie-srodpiersiowe
      galezie-osierdziowe-nerwu-blednego
      splot-przelykowy [pien otwarta]
        galezie-przelykowe-nerwu-blednego
        pien-bledny-przedni
          splot-zoladkowy-przedni
          galezie-zoladkowe-przednie
          galezie-watrobowe
        pien-bledny-tylny
          splot-zoladkowy-tylny
          galezie-trzewne-nerwu-blednego > splot trzewny
            granica-unerwienia-na-okreznicy-poprzecznej
          galezie-zoladkowe-tylne
        rozwor-przelykowy-przepony
  `,
  karty: {
    'nerw-krtaniowy-wsteczny': { opis: 'Lewy zawraca pod łukiem aorty, prawy pod tętnicą podobojczykową; dalej oba biegną w górę w bruździe między tchawicą a przełykiem.', zrodlo: 't. V, s. 234' },
    'splot-przelykowy': { opis: 'Przednią część splotu tworzy głównie lewy nerw błędny, tylną głównie prawy. Niżej powstają z niego pnie błędne: przedni i tylny.', zrodlo: 't. V, s. 229' },
  },
});
