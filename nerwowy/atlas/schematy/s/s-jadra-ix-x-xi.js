// Nerwy IX, X i XI – wspólne jądra i jeden rząd nici w bruździe bocznej tylnej (t. IV, s. 141, 148, 177–178)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-jadra-ix-x-xi', rodzina: 'droga', tytul: 'Jądra nerwów IX, X i XI', la: null, temat: ['jadro-dwuznaczne'],
  plansza: 'pien', kadr: [-86, -34], klamra: ['bruzda-boczna-tylna'], gdzie: { 'nerw-jezykowo-gardlowy': [17, -41, -44.5], 'nerw-bledny': [18, -41, -52], 'nerw-dodatkowy': [16, -44, -63] },
  uklad: `
    jadro-slinowe-dolne [pw] | | nerw-jezykowo-gardlowy
    jadro-pasma-samotnego [czucie] | |
    jadro-dwuznaczne [ruch] | | nerw-bledny
    jadro-grzbietowe-nerwu-blednego [pw] | |
    jadro-nadrdzeniowe [ruch] | | nerw-dodatkowy
  `,
  polaczenia: `
    jadro-slinowe-dolne -> nerw-jezykowo-gardlowy [przyw x2]
    nerw-jezykowo-gardlowy -> jadro-pasma-samotnego : pasmo-samotne [czucie 1]
    nerw-bledny -> jadro-pasma-samotnego [czucie x2]
    nerw-dodatkowy -> jadro-pasma-samotnego [czucie]
    jadro-dwuznaczne -> nerw-jezykowo-gardlowy [ruch]
    jadro-dwuznaczne -> nerw-bledny [ruch x2]
    jadro-dwuznaczne -> nerw-dodatkowy [ruch]
    jadro-grzbietowe-nerwu-blednego -> nerw-bledny : wlokna-korzeniowe-nerwu-blednego [przyw x2 1]
    jadro-nadrdzeniowe -> nerw-dodatkowy [ruch x2]
  `,
  ramki: { 'bruzda-boczna-tylna': ['nerw-jezykowo-gardlowy', 'nerw-bledny', 'nerw-dodatkowy'] },
});
