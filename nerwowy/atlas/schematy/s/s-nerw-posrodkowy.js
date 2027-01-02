// Nerw pośrodkowy – dwa korzenie, na ramieniu prawie bez gałęzi, przedramię, kanał nadgarstka, ręka (t. V, s. 51–61)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-posrodkowy', tytul: 'Nerw pośrodkowy', la: 'nervus medianus',
  drzewo: `
    < korzen-boczny-nerwu-posrodkowego = korzeń boczny
    < korzen-przysrodkowy-nerwu-posrodkowego = korzeń przyśrodkowy
    nerw-posrodkowy
      galaz-nerwu-posrodkowego-do-stawu-lokciowego > staw łokciowy [^ staw c1]
      galezie-nerwu-posrodkowego-do-powierzchownej-warstwy-miesni-przedramienia > powierzchowne zginacze przedramienia [miesien r3]
      nerw-miedzykostny-przedni-przedramienia [^]
        galezie-nerwu-posrodkowego-do-glebokiej-warstwy-miesni-przedramienia > głębokie zginacze i nawrotny czworoboczny [miesien r3]
      galaz-dloniowa-nerwu-posrodkowego > skóra dłoni [v skora c2]
      kanal-nadgarstka [miejsce 1]
      galezie-do-miesni-klebu-kciuka-od-nerwu-posrodkowego > kłąb kciuka [miesien r2]
      nerwy-dloniowe-wspolne-palcow [pien otwarta]
        nerw-dloniowy-wspolny-palca-pierwszego > kciuk i wskaziciel [skora c2]
        nerw-dloniowy-wspolny-palca-drugiego > wskaziciel i palec środkowy [skora c2]
        nerw-dloniowy-wspolny-palca-trzeciego > palce środkowy i obrączkowy [skora c2]
          galaz-laczaca-z-nerwem-lokciowym [nerw c1]
        galezie-do-miesni-glistowatych-od-nerwu-posrodkowego > mięśnie glistowate [miesien r1]
  `,
  grupy: { 'nerwy-dloniowe-wlasciwe-palcow': ['nerw-dloniowy-wspolny-palca-pierwszego', 'nerw-dloniowy-wspolny-palca-drugiego', 'nerw-dloniowy-wspolny-palca-trzeciego'] },
  bez: { 'peczek-boczny-splotu-ramiennego': 'początki rysują korzenie; pęczki pokazuje splot ramienny', 'peczek-przysrodkowy-splotu-ramiennego': 'początki rysują korzenie; pęczki pokazuje splot ramienny' },
  karty: {
    'nerw-posrodkowy': { opis: 'Powstaje z korzenia bocznego i przyśrodkowego. Prawie wszystkie gałęzie oddaje na przedramieniu i ręce; przez kanał nadgarstka przechodzi na dłoń.', zrodlo: 't. V, s. 51–58' },
  },
});
