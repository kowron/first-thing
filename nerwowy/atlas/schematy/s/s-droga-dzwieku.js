// Droga dźwięku: błona, kosteczki, okienko przedsionka, przychłonka obu schodów, okienko ślimaka; narząd spiralny w przewodzie ślimakowym (t. V, s. 409, 415, 446, 472)
import { obieg } from '../rdzen/klocki.js';
import SLIMAK from '../plytki/slimak-rozwiniety.js';
import UCHO from '../plytki/ucho-czolowo.js';

export default obieg({
  id: 's-droga-dzwieku', tytul: 'Droga dźwięku', la: 'auris', temat: ['narzad-spiralny'],
  plansza: { plytka: UCHO, margines: 120, wstawki: [{ p: SLIMAK, u: 200, v: 214, sk: .62, wyc: [-295, -101, 271, 70], lupa: [80, 14, 27], dla: ['okienko-przedsionka', 'okienko-slimaka', 'schody-przedsionka', 'schody-bebenka', 'przewod-slimakowy', 'narzad-spiralny', 'szpara-osklepka'] }] }, gdzie: { 'miesien-napinacz-blony-bebenkowej': [58, 30, 0], 'miesien-strzemiaczkowy': [62, -30, 0] },
  impuls: { napis: 'Puść falę' },
  tabela: 1,
  uklad: `
    | malzowina-uszna = małżowina uszna |
    |
    | przewod-sluchowy-zewnetrzny = przewód słuchowy zewnętrzny |
    |
    | blona-bebenkowa = błona bębenkowa |
    |
    |
    miesien-napinacz-blony-bebenkowej = m. napinacz błony bębenkowej | mloteczek = młoteczek |
    |
    | kowadelko = kowadełko |
    |
    miesien-strzemiaczkowy = m. strzemiączkowy | strzemiaczko = strzemiączko |
    |
    |
    okienko-przedsionka = okienko przedsionka | | okienko-slimaka = okienko ślimaka
    |
    schody-przedsionka = schody przedsionka | przewod-slimakowy = przewód ślimakowy | schody-bebenka = schody bębenka
    |
    | narzad-spiralny = narząd spiralny |
    |
    | szpara-osklepka = szpara osklepka |
  `,
  ramki: {
    'kosteczki-sluchowe': ['mloteczek', 'kowadelko', 'strzemiaczko'],
  },
  polaczenia: `
    malzowina-uszna -> przewod-sluchowy-zewnetrzny
    przewod-sluchowy-zewnetrzny -> blona-bebenkowa
    blona-bebenkowa -> kosteczki-sluchowe
    mloteczek -> kowadelko
    kowadelko -> strzemiaczko
    strzemiaczko -> okienko-przedsionka [przer x1]
    okienko-przedsionka -> schody-przedsionka
    schody-przedsionka -> szpara-osklepka
    szpara-osklepka -> schody-bebenka
    schody-bebenka -> okienko-slimaka
    schody-przedsionka -> przewod-slimakowy
    przewod-slimakowy -> narzad-spiralny
    miesien-napinacz-blony-bebenkowej -> mloteczek [ruch]
    miesien-strzemiaczkowy -> strzemiaczko [ruch]
  `,
  grupy: {
    'jama-bebenkowa': ['kosteczki-sluchowe'], 'trabka-sluchowa': ['kosteczki-sluchowe'], 'rekojesc-mloteczka': ['mloteczek'], 'odnoga-dluga-kowadelka': ['kowadelko'],
    'podstawa-strzemiaczka': ['strzemiaczko'], 'wiezadlo-osiowe': ['mloteczek'], 'blona-bebenkowa-wtorna': ['okienko-slimaka'], 'przedsionek': ['schody-przedsionka'],
    'przychlonka': ['schody-przedsionka', 'szpara-osklepka', 'schody-bebenka'], 'srodchlonka': ['przewod-slimakowy'], 'sciana-bebenkowa-przewodu-slimakowego': ['przewod-slimakowy'],
  },
});
