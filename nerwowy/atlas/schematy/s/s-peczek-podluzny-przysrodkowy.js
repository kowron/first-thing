// Jedna droga od przedsionka do jąder mięśni oka i szyi (t. IV, s. 248–250)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-peczek-podluzny-przysrodkowy', rodzina: 'droga', tytul: 'Pęczek podłużny przyśrodkowy', la: 'fasciculus longitudinalis medialis', temat: ['peczek-podluzny-przysrodkowy'],
  plansza: 'pien', kadr: [-88, 14],
  uklad: `
    jadro-srodmiazszowe | | jadra-nerwu-okoruchowego [ruch]
    droga-srodmiazszowo-podluzna | | jadro-nerwu-bloczkowego [ruch]
    | peczek-podluzny-przysrodkowy | jadro-nerwu-odwodzacego [ruch]
    droga-przedsionkowo-podluzna | | jadro-nadrdzeniowe [ruch]
    jadra-przedsionkowe [czucie] | |
    nerw-przedsionkowo-slimakowy | |
  `,
  polaczenia: `
    nerw-przedsionkowo-slimakowy -> jadra-przedsionkowe [czucie x3]
    jadra-przedsionkowe -> droga-przedsionkowo-podluzna [czucie x2 obie]
    droga-przedsionkowo-podluzna -> peczek-podluzny-przysrodkowy [czucie x2]
    jadro-srodmiazszowe -> droga-srodmiazszowo-podluzna [am x2]
    droga-srodmiazszowo-podluzna -> peczek-podluzny-przysrodkowy [am x2]
    peczek-podluzny-przysrodkowy -> jadra-nerwu-okoruchowego [z2 x2]
    peczek-podluzny-przysrodkowy -> jadro-nerwu-bloczkowego [z2 x2]
    peczek-podluzny-przysrodkowy -> jadro-nerwu-odwodzacego [z2 x2]
    peczek-podluzny-przysrodkowy -> jadro-nadrdzeniowe [z2 x2]
  `,
});
