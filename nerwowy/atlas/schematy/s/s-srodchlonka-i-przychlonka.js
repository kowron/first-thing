// Dwa płyny błędnika: przychłonka połączona z płynem mózgowo-rdzeniowym, śródchłonka od prążka naczyniowego do worka śródchłonki (przepływ podłużny; promienisty linią przerywaną, sporny) (t. V, s. 383–385, 446, 455–456, 474–475)
import { obieg } from '../rdzen/klocki.js';
import SLIMAK from '../plytki/slimak-rozwiniety.js';
import BLEDNIK from '../plytki/blednik-bloniasty.js';

export default obieg({
  id: 's-srodchlonka-i-przychlonka', tytul: 'Przychłonka i śródchłonka', la: 'perilympha, endolympha', temat: ['przychlonka', 'srodchlonka'],
  plansza: { plytka: BLEDNIK, margines: 260, wstawki: [{ p: SLIMAK, u: -10, v: 172, sk: .5, wyc: [-295, -101, 271, 70], lupa: [-85, 42, 46], miejsca: { 'okienko-przedsionka': [-261, -48], 'okienko-slimaka': [-262, 25], 'schody-przedsionka': [-60, -46], 'schody-bebenka': [-60, 14], 'szpara-osklepka': [234, -14], 'przewod-slimakowy#2': [40, -15], 'zbiornik-przychlonkowy-przedsionka': [-226, -56], 'otwor-wewnetrzny-kanalika-slimaka': [-214, 32], 'kanalik-slimaka': [-226, 62] } }] }, gdzie: { 'jama-podpajeczynowkowa': [-168, 212, 0], 'jama-podpajeczynowkowa#2': [150, 100, 0], '~n': [160, 170, 0], 'prazek-naczyniowy': [-130, 20, 0], 'przewod-slimakowy': [-104, 9, 0], 'przewod-laczacy': [-33, 38, 0] }, klamra: ['przychlonka', 'srodchlonka'], tory: { 'przewod-srodchlonki': [[8, 24], [40, 49]] }, przez: { 'przewod-slimakowy>przewod-laczacy': [[-80, 12], [-62, 28]] },
  tabela: 1,
  uklad: `
    jama-podpajeczynowkowa#2 = jama podpajęczynówkowa | jama-podpajeczynowkowa = jama podpajęczynówkowa | przewod-slimakowy#2 = przewód ślimakowy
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
    schody-przedsionka -> przewod-slimakowy#2 : sciana-przedsionkowa-przewodu-slimakowego [przyw przer x1]
    prazek-naczyniowy -> przewod-slimakowy [plyn2]
    przewod-slimakowy -> przewod-laczacy [plyn2]
    przewod-laczacy -> woreczek [plyn2]
    woreczek -> przewod-srodchlonki [plyn2]
    przewod-srodchlonki -> worek-srodchlonki [plyn2]
    worek-srodchlonki -> jama-podpajeczynowkowa#2 [plyn2]
  `,
  grupy: {
    'okienko-przedsionka': ['zbiornik-przychlonkowy-przedsionka'], 'okienko-slimaka': ['schody-bebenka'], 'blednik-kostny': ['przychlonka'], 'przestrzen-przychlonkowa': ['przychlonka'],
    'wodociag-przedsionka': ['przewod-srodchlonki'], 'blednik-bloniasty': ['srodchlonka'], 'lagiewka': ['przewod-laczacy'], 'przewody-polkoliste': ['przewod-laczacy'],
    'plyn-mozgowo-rdzeniowy': ['jama-podpajeczynowkowa'], 'opona-twarda': ['worek-srodchlonki'],
  },
});
