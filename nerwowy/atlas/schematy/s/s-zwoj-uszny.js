// Zwój uszny – trzy korzenie wchodzą; gałąź do ślinianki przyusznej, gałęzie ruchowe przechodzą przez zwój (t. V, s. 205–207)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-zwoj-uszny', tytul: 'Zwój uszny', la: 'ganglion oticum', temat: ['zwoj-uszny'],
  drzewo: `
    < korzen-przywspolczulny-zwoju-usznego = n. skalisty mniejszy [p1]
    < korzen-wspolczulny-zwoju-usznego = splot t. oponowej [w1]
    < korzen-czuciowy-zwoju-usznego = od n. żuchwowego [c1 r1]
    zwoj-uszny
      galaz-laczaca-zwoju-usznego-z-nerwem-uszno-skroniowym = przez n. uszno-skroniowy > ślinianka przyuszna [gruczol p2 w1]
      galezie-ruchowe-zwoju-usznego > m. skrzydłowy przyśrodkowy i napinacze [miesien r2]
      galaz-laczaca-zwoju-usznego-z-nerwem-policzkowym = do n. policzkowego > gruczoły policzka [gruczol p1]
  `,
  grupy: { 'nerw-skalisty-mniejszy': ['korzen-przywspolczulny-zwoju-usznego'], 'jadro-slinowe-dolne': ['korzen-przywspolczulny-zwoju-usznego'], 'nerw-bebenkowy': ['korzen-przywspolczulny-zwoju-usznego'],
    'nerw-zuchwowy': ['korzen-czuciowy-zwoju-usznego'], 'splot-tetnicy-oponowej-srodkowej': ['korzen-wspolczulny-zwoju-usznego'], 'nerw-skalisty-gleboki': ['korzen-wspolczulny-zwoju-usznego'],
    'nerw-uszno-skroniowy': ['galaz-laczaca-zwoju-usznego-z-nerwem-uszno-skroniowym'], 'galezie-przyusznicze': ['galaz-laczaca-zwoju-usznego-z-nerwem-uszno-skroniowym'],
    'galezie-laczace-nerwu-uszno-skroniowego-ze-zwojem-usznym': ['galaz-laczaca-zwoju-usznego-z-nerwem-uszno-skroniowym'], 'otwor-owalny': ['zwoj-uszny'], 'nerw-skrzydlowy-przysrodkowy': ['galezie-ruchowe-zwoju-usznego'],
    'nerw-policzkowy': ['galaz-laczaca-zwoju-usznego-z-nerwem-policzkowym'], 'splot-bebenkowy': ['korzen-przywspolczulny-zwoju-usznego'], 'szczelina-klinowo-skalista': ['korzen-przywspolczulny-zwoju-usznego'] },
  karty: {
    'zwoj-uszny': { opis: 'Zwój przywspółczulny tuż pod otworem owalnym, przy przyśrodkowej stronie nerwu żuchwowego. Tylko włókna przywspółczulne przełączają się w zwoju.', zrodlo: 't. V, s. 205–206' },
    'korzen-przywspolczulny-zwoju-usznego': { opis: 'Nerw skalisty mniejszy: włókna przedzwojowe z nerwu językowo-gardłowego, przez nerw bębenkowy.', zrodlo: 't. V, s. 205' },
    'galaz-laczaca-zwoju-usznego-z-nerwem-policzkowym': { opis: 'Zapewne pobudza drobne gruczoły policzka – to nie jest gałąź czuciowa.', zrodlo: 't. V, s. 207' },
    'galezie-ruchowe-zwoju-usznego': { opis: 'Do mięśnia skrzydłowego przyśrodkowego i napinaczy; włókna ruchowe przechodzą przez zwój bez przełączenia. Porażenie napinacza podniebienia nie następuje po przerwaniu samego nerwu żuchwowego.', zrodlo: 't. V, s. 206–207' },
  },
});
