// Nerw strzałkowy wspólny – za szyjką strzałki dzieli się na powierzchowny i głęboki; gałąź łącząca do nerwu łydkowego (t. V, s. 126–128, 134–141)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-strzalkowy', tytul: 'Nerw strzałkowy wspólny', la: 'nervus peroneus communis',
  drzewo: `
    < skladnik-strzalkowy-nerwu-kulszowego = składnik strzałkowy
    nerw-strzalkowy-wspolny
      galezie-stawowe-nerwu-strzalkowego-wspolnego > staw kolanowy [^ staw c1]
      nerw-skorny-boczny-lydki [^]
        galaz-przednia-nerwu-skornego-bocznego-lydki = g. przednia > boczna skóra goleni [skora c2]
        galaz-laczaca-strzalkowa
          nerw-lydkowy > boczny brzeg stopy [skora c2]
      szyjka-strzalki [miejsce 1]
      nerw-strzalkowy-powierzchowny [v]
        galezie-miesniowe-nerwu-strzalkowego-powierzchownego > mm. strzałkowe długi i krótki [miesien r2]
        nerw-skorny-grzbietowy-przysrodkowy > grzbiet stopy, paluch, II i III [skora c2]
        nerw-skorny-grzbietowy-posredni > grzbiet stopy, palce III–V [skora c2]
      nerw-strzalkowy-gleboki
        galezie-miesniowe-nerwu-strzalkowego-glebokiego-na-podudziu > prostowniki goleni [miesien r2]
        galezie-stawowe-nerwu-strzalkowego-glebokiego > stawy [staw c1]
        galezie-miesniowe-nerwu-strzalkowego-glebokiego-na-stopie > mięśnie grzbietu stopy [miesien r1]
        nerw-grzbietowy-boczny-palucha > paluch [skora c1]
        nerw-grzbietowy-przysrodkowy-palca-drugiego > palec drugi [skora c1]
  `,
  grupy: { 'nerw-skorny-przysrodkowy-lydki': ['nerw-lydkowy'], 'nerwy-grzbietowe-palcow-stopy': ['nerw-skorny-grzbietowy-przysrodkowy'] },
  bez: { 'galezie-pietowe-boczne': 'gałęzie nerwu łydkowego – na schemacie nerwu piszczelowego', 'nerw-skorny-grzbietowy-boczny': 'gałąź nerwu łydkowego – na schemacie nerwu piszczelowego' },
  karty: {
    'nerw-strzalkowy-wspolny': { opis: 'Owija się wokół szyjki strzałki, gdzie leży tuż pod skórą na kości i łatwo go uszkodzić.', zrodlo: 't. V, s. 134' },
    'nerw-lydkowy': { opis: 'Powstaje po dołączeniu gałęzi łączącej strzałkowej do nerwu skórnego przyśrodkowego łydki (od piszczelowego).', zrodlo: 't. V, s. 126–128' },
  },
});
