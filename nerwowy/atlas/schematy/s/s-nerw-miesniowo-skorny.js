// Nerw mięśniowo-skórny – mięśnie przedniej strony ramienia i skóra bocznej strony przedramienia (t. V, s. 47–51)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-miesniowo-skorny', tytul: 'Nerw mięśniowo-skórny', la: 'nervus musculocutaneus',
  drzewo: `
    < peczek-boczny-splotu-ramiennego = pęczek boczny
    nerw-miesniowo-skorny
      galezie-miesniowe-nerwu-miesniowo-skornego > mm. kruczo-ramienny, dwugłowy, ramienny [^ miesien r4]
      galaz-nerwu-miesniowo-skornego-do-stawu-lokciowego > staw łokciowy [^ staw c1]
      nerw-skorny-boczny-przedramienia [pien]
        galaz-przednia-nerwu-skornego-bocznego-przedramienia = g. przednia > przedramię od przodu [skora c2]
        galaz-tylna-nerwu-skornego-bocznego-przedramienia = g. tylna > przedramię od tyłu [skora c2]
  `,
  karty: {
    'nerw-miesniowo-skorny': { opis: 'Przebija mięsień kruczo-ramienny, biegnie między dwugłowym a ramiennym i kończy się jako nerw skórny boczny przedramienia. Porażenie osłabia zginanie w łokciu.', zrodlo: 't. V, s. 47–50' },
  },
});
