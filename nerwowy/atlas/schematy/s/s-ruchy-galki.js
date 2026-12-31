// Gwiazda kierunków dla jednego oka: ramię od bieguna przedniego wskazuje, dokąd mięsień go ciągnie; obrót i nerw w napisie (t. V, s. 569–570)
import { polaczenia } from '../rdzen/klocki.js';
import OKO from '../plytki/oko-miesnie.js';

export default polaczenia({
  id: 's-ruchy-galki', tytul: 'Dokąd mięśnie kierują oko', la: 'musculi bulbi', temat: ['miesnie-galki-ocznej'],
  plansza: { plytka: OKO, margines: 250, lam: 1 }, gdzie: { 'biegun-przedni-galki-ocznej': [-9, 5, 0], 'miesien-prosty-gorny': [-56, -92, 0], 'miesien-skosny-dolny': [62, -84, 0], 'miesien-prosty-przysrodkowy': [-120, 5, 0], 'miesien-prosty-boczny': [104, 5, 0], 'miesien-prosty-dolny': [-56, 102, 0], 'miesien-skosny-gorny': [62, 94, 0], '~med': [-196, -60], '~gora': [0, -160], '~bok': [196, -60], '~dol': [0, 160] },
  tabela: 1, bezKoncow: 1, umie: [],
  uklad: `
    ~med = przyśrodkowo | ~gora = w górę | ~bok = bocznie
    miesien-prosty-gorny = prosty górny / obraca do wewnątrz / n. okoruchowy | | miesien-skosny-dolny = skośny dolny / obraca na zewnątrz / n. okoruchowy
    |
    miesien-prosty-przysrodkowy = prosty przyśrodkowy / n. okoruchowy | biegun-przedni-galki-ocznej = biegun przedni | miesien-prosty-boczny = prosty boczny / n. odwodzący
    |
    miesien-prosty-dolny = prosty dolny / obraca na zewnątrz / n. okoruchowy | | miesien-skosny-gorny = skośny górny / obraca do wewnątrz / n. bloczkowy
    | ~dol = w dół |
  `,
  polaczenia: `
    biegun-przedni-galki-ocznej -> miesien-prosty-gorny [ruch x3]
    biegun-przedni-galki-ocznej -> miesien-prosty-przysrodkowy [ruch x3]
    biegun-przedni-galki-ocznej -> miesien-prosty-dolny [ruch x3]
    biegun-przedni-galki-ocznej -> miesien-skosny-dolny [ruch x3]
    biegun-przedni-galki-ocznej -> miesien-prosty-boczny [ruch x3]
    biegun-przedni-galki-ocznej -> miesien-skosny-gorny [ruch x3]
  `,
  grupy: {
    'nerw-okoruchowy': ['miesien-prosty-gorny', 'miesien-prosty-przysrodkowy', 'miesien-prosty-dolny', 'miesien-skosny-dolny'], 'galaz-gorna-nerwu-okoruchowego': ['miesien-prosty-gorny'],
    'galaz-dolna-nerwu-okoruchowego': ['miesien-prosty-przysrodkowy', 'miesien-prosty-dolny', 'miesien-skosny-dolny'], 'nerw-odwodzacy': ['miesien-prosty-boczny'], 'nerw-bloczkowy': ['miesien-skosny-gorny'],
    'galka-oczna': ['biegun-przedni-galki-ocznej'], 'os-zewnetrzna-galki-ocznej': ['biegun-przedni-galki-ocznej'],
  },
});
