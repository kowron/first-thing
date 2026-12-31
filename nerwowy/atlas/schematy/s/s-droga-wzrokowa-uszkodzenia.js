// Pięć miejsc przerwania i co wtedy znika z pola widzenia (t. IV, s. 404–408)
import { polaczenia } from '../rdzen/klocki.js';
import OKO from '../plytki/galka-oczna.js';

export default polaczenia({
  id: 's-droga-wzrokowa-uszkodzenia', rodzina: 'droga', tytul: 'Uszkodzona droga wzrokowa', la: null, temat: ['droga-wzrokowa'],
  plansza: { na: 'gora', wstawki: [{ p: OKO, u: -31, v: -45, sk: .12, obrot: 90, odbij: 1, dla: [] }, { p: OKO, u: 31, v: -45, sk: .12, obrot: 90, dla: [] }] }, stoi: ['pole-widzenia'], gdzie: { 'polowa-boczna-siatkowki': [38, 36.6, 0, [2.4, 1.1, 1], 0], 'polowa-przysrodkowa-siatkowki': [26, 35, 0, [2, 1.1, 1], 0], 'pole-widzenia': [54, 64, 0, 0], '~e1': [54, 22, 0], '~e2': [-34, 22, 0], '~e3': [84, -10, 0], '~e4': [84, -44, 0], '~e5': [84, -88, 0] },
  uklad: `
    polowa-boczna-siatkowki = boczna połowa | polowa-przysrodkowa-siatkowki = przyśrodkowa połowa | pole-widzenia
    nerw-wzrokowy | | ~e1 = ślepe / to jedno oko
    skrzyzowanie-wzrokowe | | ~e2 = giną obie boczne / (skroniowe) połowy
    pasmo-wzrokowe | | ~e3 = ginie przeciwna / połowa w obu oczach
    promienistosc-wzrokowa | | ~e4 = przeciwna połowa / lub jej ćwiartka
    kora-wzrokowa | | ~e5 = przeciwna połowa / lub jej ćwiartka
  `,
  polaczenia: `
    polowa-boczna-siatkowki -> nerw-wzrokowy [z2 x2]
    polowa-przysrodkowa-siatkowki -> nerw-wzrokowy [z4 x2]
    nerw-wzrokowy -> skrzyzowanie-wzrokowe [czucie x4]
    skrzyzowanie-wzrokowe -> pasmo-wzrokowe [czucie x4]
    pasmo-wzrokowe -> promienistosc-wzrokowa [czucie x4]
    promienistosc-wzrokowa -> kora-wzrokowa [czucie x4]
  `,
});
