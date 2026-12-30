// Dwa płyny błędnika: przychłonka połączona z płynem mózgowo-rdzeniowym, śródchłonka od prążka naczyniowego do worka śródchłonki (przepływ podłużny; promienisty linią przerywaną, sporny) (t. V, s. 383–385, 446, 455–456, 474–475)
import { obieg } from '../rdzen/klocki.js';

export default obieg({
  id: 's-srodchlonka-i-przychlonka', tytul: 'Przychłonka i śródchłonka', la: 'perilympha, endolympha', temat: ['przychlonka', 'srodchlonka'],
  tabela: 1,
  uklad: `
    | jama-podpajeczynowkowa = jama podpajęczynówkowa |
    |
    |
    kanalik-slimaka = kanalik ślimaka | | worek-srodchlonki = worek śródchłonki
    otwor-wewnetrzny-kanalika-slimaka = otwór wewnętrzny kanalika ślimaka | | przewod-srodchlonki = przewód śródchłonki
    schody-bebenka = schody bębenka | | woreczek = woreczek
    szpara-osklepka = szpara osklepka | | przewod-laczacy = przewód łączący
    | ~n = przepływ promienisty: / teoria sporna |
    schody-przedsionka = schody przedsionka | | przewod-slimakowy = przewód ślimakowy
    |
    zbiornik-przychlonkowy-przedsionka = zbiornik przychłonkowy przedsionka | | prazek-naczyniowy = prążek naczyniowy
  `,
  ramki: {
    'przychlonka': ['kanalik-slimaka', 'otwor-wewnetrzny-kanalika-slimaka', 'schody-bebenka', 'szpara-osklepka', 'schody-przedsionka', 'zbiornik-przychlonkowy-przedsionka'],
    'srodchlonka': ['worek-srodchlonki', 'przewod-srodchlonki', 'woreczek', 'przewod-laczacy', 'przewod-slimakowy', 'prazek-naczyniowy'],
  },
  polaczenia: `
    jama-podpajeczynowkowa -> kanalik-slimaka : przewody-przychlonkowe [1]
    kanalik-slimaka -> otwor-wewnetrzny-kanalika-slimaka
    otwor-wewnetrzny-kanalika-slimaka -> schody-bebenka
    schody-bebenka -> szpara-osklepka
    szpara-osklepka -> schody-przedsionka
    schody-przedsionka -> zbiornik-przychlonkowy-przedsionka
    schody-przedsionka -> przewod-slimakowy : sciana-przedsionkowa-przewodu-slimakowego [przyw przer x1]
    prazek-naczyniowy -> przewod-slimakowy [plyn2]
    przewod-slimakowy -> przewod-laczacy [plyn2]
    przewod-laczacy -> woreczek [plyn2]
    woreczek -> przewod-srodchlonki [plyn2]
    przewod-srodchlonki -> worek-srodchlonki [plyn2]
    worek-srodchlonki -> jama-podpajeczynowkowa [plyn2]
  `,
  grupy: {
    'okienko-przedsionka': ['zbiornik-przychlonkowy-przedsionka'], 'okienko-slimaka': ['schody-bebenka'], 'blednik-kostny': ['przychlonka'], 'przestrzen-przychlonkowa': ['przychlonka'],
    'wodociag-przedsionka': ['przewod-srodchlonki'], 'blednik-bloniasty': ['srodchlonka'], 'lagiewka': ['przewod-laczacy'], 'przewody-polkoliste': ['przewod-laczacy'],
    'plyn-mozgowo-rdzeniowy': ['jama-podpajeczynowkowa'], 'opona-twarda': ['worek-srodchlonki'],
  },
});
