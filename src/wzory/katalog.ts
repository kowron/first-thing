import { ZAJECIA } from '../dane/zajecia';
import { preparat as znajdz, preparatyZajec } from '../dane/indeks';
import type { Preparat } from '../dane/typy';
import { taliaKarty, type Karta, type Talia } from '../fiszki/talie';
import { generator, losujKlin, type Klin, type Prostokat } from './geometria';

/**
 * Z których miejsc na zdjęciach powstają wzory. Każdy klin leży tam, gdzie na zdjęciu nie ma
 * nadrukowanych podpisów ani strzałek, więc wzór niczego nie zdradza i nie ma w nim liter.
 * Preparat, rozdział albo ćwiczenie bez wpisu dostaje wzór domyślny (środek pierwszego zdjęcia).
 */

type Biel = readonly [number, number, number];

export type Wzor = {
  /** Ścieżka względem public/preparaty/. */
  plik: string;
  klin: Klin;
  /** Odległość między rozetami względem szerokości okładki; w dużych polach podaje się ją w px. */
  okres: number;
  biel?: Biel;
};

type Material = {
  plik: string;
  /** Miejsca bez nadrukowanych podpisów, z których losuje się wzory kart. */
  czyste: readonly Prostokat[];
  /** Na całym zdjęciu nie ma żadnego napisu, więc wolno je pokazać w całości na Starcie. */
  calyCzysty?: true;
  biel?: Biel;
};

/** Jedno zdjęcie na preparat, z zaznaczonymi miejscami bez podpisów, i klin jego „szkiełka”. */
const MATERIALY: Record<string, Material & { szkielko: readonly [x: number, y: number, kat: number, zasieg: number] }> = {
  'nablonek-jednowarstwowy-szescienny': {
    plik: 'nablonek-jednowarstwowy-szescienny/2.jpg',
    calyCzysty: true,
    czyste: [[20, 20, 1780, 1160]],
    biel: [0.975, 0.968, 0.945],
    szkielko: [1663, 1046, 173, 230],
  },
  'nablonek-jednowarstwowy-walcowaty': {
    plik: 'nablonek-jednowarstwowy-walcowaty/2.jpg',
    calyCzysty: true,
    czyste: [[20, 240, 1000, 1160]],
    szkielko: [562, 111, 343, 190],
  },
  'nablonek-wielorzedowy': {
    plik: 'nablonek-wielorzedowy/2.jpg',
    calyCzysty: true,
    czyste: [
      [0, 100, 700, 1160],
      [300, 400, 1780, 1160],
    ],
    biel: [0.955, 0.985, 0.98],
    szkielko: [367, 758, 242, 270],
  },
  'nablonek-wielowarstwowy-szescienny': {
    plik: 'nablonek-wielowarstwowy-szescienny/2.jpg',
    calyCzysty: true,
    czyste: [
      [60, 460, 1780, 1000],
      [760, 300, 1110, 900],
    ],
    szkielko: [1470, 851, 179, 150],
  },
  'nablonek-wielowarstwowy-plaski': {
    plik: 'nablonek-wielowarstwowy-plaski/2.jpg',
    calyCzysty: true,
    czyste: [
      [20, 480, 1780, 1160],
      [500, 200, 1780, 1160],
    ],
    szkielko: [606, 428, 110, 150],
  },
  'tkanka-embrionalna-dojrzala': {
    plik: 'tkanka-embrionalna-dojrzala/2.jpg',
    czyste: [[20, 20, 560, 620]],
    szkielko: [503, 62, 122, 230],
  },
  'tkanka-tluszczowa-zolta': {
    plik: 'tkanka-tluszczowa-zolta/2.jpg',
    czyste: [
      [60, 80, 680, 620],
      [720, 80, 1180, 540],
    ],
    szkielko: [258, 338, 248, 190],
  },
  'tkanka-tluszczowa-brunatna': {
    plik: 'tkanka-tluszczowa-brunatna/2.jpg',
    czyste: [[60, 70, 1030, 600]],
    biel: [0.93, 0.89, 0.905],
    szkielko: [596, 569, 290, 190],
  },
  'tkanka-chrzestna-szklista': {
    plik: 'tkanka-chrzestna-szklista/2.jpg',
    czyste: [
      [920, 140, 1780, 980],
      [100, 190, 1780, 590],
    ],
    szkielko: [435, 252, 57, 230],
  },
  'tkanka-kostna-szlif-podluzny': {
    plik: 'tkanka-kostna-szlif-podluzny/2.jpg',
    czyste: [[420, 130, 1780, 1120]],
    biel: [0.9, 0.85, 0.845],
    szkielko: [1693, 290, 155, 230],
  },
  'kostnienie-na-podlozu-lacznotkankowym': {
    plik: 'kostnienie-na-podlozu-lacznotkankowym/2.jpg',
    calyCzysty: true,
    czyste: [[1100, 500, 1780, 1160]],
    szkielko: [1773, 699, 194, 230],
  },
  'kostnienie-na-podlozu-chrzestnym': {
    plik: 'kostnienie-na-podlozu-chrzestnym/2.jpg',
    czyste: [[20, 330, 1170, 930]],
    szkielko: [592, 635, 318, 150],
  },
  'krew-zaby': {
    plik: 'krew-zaby/1.jpg',
    calyCzysty: true,
    czyste: [[20, 20, 1780, 1170]],
    szkielko: [874, 513, 295, 190],
  },
  'krew-czlowieka': {
    plik: 'krew-czlowieka/2.jpg',
    calyCzysty: true,
    czyste: [[20, 20, 1780, 1160]],
    szkielko: [493, 671, 261, 150],
  },
  'tkanka-miesniowa-gladka': {
    plik: 'tkanka-miesniowa-gladka/2.jpg',
    calyCzysty: true,
    czyste: [[20, 20, 1780, 1160]],
    szkielko: [1577, 1059, 182, 270],
  },
  'tkanka-miesniowa-poprzecznie-prazkowana-szkieletowa': {
    plik: 'tkanka-miesniowa-poprzecznie-prazkowana-szkieletowa/3.jpg',
    calyCzysty: true,
    czyste: [[20, 20, 1780, 550]],
    biel: [0.95, 0.94, 0.935],
    szkielko: [1446, 298, 200, 230],
  },
  'tkanka-miesniowa-poprzecznie-prazkowana-serca': {
    plik: 'tkanka-miesniowa-poprzecznie-prazkowana-serca/2.jpg',
    calyCzysty: true,
    czyste: [[20, 20, 1780, 1160]],
    szkielko: [784, 968, 125, 150],
  },
  'wrzeciono-miesniowe': {
    plik: 'wrzeciono-miesniowe/2.jpg',
    calyCzysty: true,
    czyste: [[20, 20, 1780, 1160]],
    szkielko: [143, 381, 37, 230],
  },
  'uklad-bodzco-przewodzacy-serca': {
    plik: 'uklad-bodzco-przewodzacy-serca/2.jpg',
    calyCzysty: true,
    czyste: [[20, 300, 1780, 1160]],
    szkielko: [1505, 727, 114, 270],
  },
  'pien-nerwowy': {
    plik: 'pien-nerwowy/3.jpg',
    czyste: [[250, 200, 1730, 840]],
    szkielko: [916, 342, 138, 190],
  },
  'rdzen-kregowy': {
    plik: 'rdzen-kregowy/3.jpg',
    czyste: [[650, 0, 1783, 1040]],
    szkielko: [1066, 598, 34, 190],
  },
  'cialko-blaszkowate-vatera-pacciniego': {
    plik: 'cialko-blaszkowate-vatera-pacciniego/2.jpg',
    calyCzysty: true,
    czyste: [[100, 20, 1780, 1160]],
    szkielko: [1507, 125, 341, 230],
  },
  'aorta-wlokna-sprezyste': {
    plik: 'aorta-wlokna-sprezyste/2.jpg',
    calyCzysty: true,
    czyste: [
      [380, 200, 860, 660],
      [760, 520, 1240, 1080],
    ],
    szkielko: [1240, 916, 196, 190],
  },
  'zyla-i-tetnica': {
    plik: 'zyla-i-tetnica/2.jpg',
    calyCzysty: true,
    czyste: [
      [60, 260, 600, 920],
      [960, 560, 1780, 1160],
    ],
    szkielko: [318, 801, 324, 270],
  },
  grasica: {
    plik: 'grasica/2.jpg',
    calyCzysty: true,
    czyste: [[20, 20, 1780, 1160]],
    szkielko: [957, 359, 131, 190],
  },
  'grasica-inwolucyjna': {
    plik: 'grasica-inwolucyjna/1.jpg',
    czyste: [[500, 20, 1200, 1200]],
    szkielko: [893, 1012, 185, 190],
  },
  'wezel-chlonny': {
    plik: 'wezel-chlonny/3.jpg',
    czyste: [
      [640, 690, 945, 1010],
      [1380, 880, 1770, 1146],
      [1000, 860, 1400, 1146],
      [1330, 670, 1770, 1146],
    ],
    szkielko: [1460, 694, 11, 270],
  },
  sledziona: {
    plik: 'sledziona/2.jpg',
    czyste: [[20, 20, 1730, 570]],
    szkielko: [1064, 532, 307, 230],
  },
  migdalek: {
    plik: 'migdalek/3.jpg',
    czyste: [[870, 140, 1760, 1240]],
    biel: [0.985, 0.985, 0.955],
    szkielko: [1162, 644, 351, 270],
  },
  'kora-mozgu': {
    plik: 'kora-mozgu/2.jpg',
    czyste: [[400, 110, 1490, 1170]],
    szkielko: [1016, 946, 143, 190],
  },
  'kora-mozdzku': {
    plik: 'kora-mozdzku/1.jpg',
    czyste: [[480, 230, 1480, 980]],
    szkielko: [764, 847, 278, 270],
  },
  oko: {
    plik: 'oko/1.jpg',
    czyste: [
      [960, 110, 1600, 720],
      [720, 110, 1250, 480],
      [1250, 420, 1600, 1030],
    ],
    szkielko: [1411, 341, 229, 150],
  },
  powieka: {
    plik: 'powieka/2.jpg',
    czyste: [
      [1240, 60, 1790, 340],
      [1400, 480, 1790, 1170],
    ],
    biel: [0.985, 0.955, 0.95],
    szkielko: [1644, 1010, 179, 230],
  },
};

/** Barwnik: ciemny kolor wyróżnionych słów (na bieli co najmniej 5:1). */
type Okladka = {
  z: string;
  klin: readonly [x: number, y: number, kat: number, zasieg: number];
  okres: number;
  barwa: string;
};

/** Okładki talii z pytaniami: rozdział, preparat, z którego jest wzór, i jego barwnik. */
const ROZDZIALY: Record<string, Okladka> = {
  'rozdz-1': { z: 'grasica-inwolucyjna', klin: [1175, 1025, 235, 150], okres: 1, barwa: '#4b3391' },
  'rozdz-2': { z: 'rdzen-kregowy', klin: [952, 834, 213, 218], okres: 1, barwa: '#3340a6' },
  'rozdz-3': { z: 'kora-mozgu', klin: [679, 370, 172, 220], okres: 1, barwa: '#8a1f9c' },
  'rozdz-4': { z: 'nablonek-wielorzedowy', klin: [387, 448, 244, 190], okres: 0.86, barwa: '#a81c62' },
  'rozdz-5': { z: 'cialko-blaszkowate-vatera-pacciniego', klin: [494, 283, 79, 240], okres: 0.86, barwa: '#8f2349' },
  'rozdz-6': { z: 'tkanka-tluszczowa-zolta', klin: [336, 353, 154, 161], okres: 1, barwa: '#5b4a8a' },
  'rozdz-7': { z: 'tkanka-chrzestna-szklista', klin: [553, 462, 293, 220], okres: 0.73, barwa: '#7a2e63' },
  'rozdz-8': { z: 'kostnienie-na-podlozu-chrzestnym', klin: [668, 919, 206, 120], okres: 0.86, barwa: '#96204f' },
  'rozdz-9': { z: 'wrzeciono-miesniowe', klin: [1095, 583, 79, 140], okres: 0.86, barwa: '#2b3a86' },
  'rozdz-10': {
    z: 'tkanka-miesniowa-poprzecznie-prazkowana-serca',
    klin: [584, 1122, 308, 220],
    okres: 0.86,
    barwa: '#b3204f',
  },
  'rozdz-11': { z: 'aorta-wlokna-sprezyste', klin: [855, 502, 192, 119], okres: 0.73, barwa: '#83382c' },
  'rozdz-12': { z: 'krew-zaby', klin: [228, 501, 273, 161], okres: 1, barwa: '#ab3527' },
  'rozdz-13': { z: 'krew-czlowieka', klin: [200, 666, 193, 119], okres: 0.73, barwa: '#87355f' },
  'rozdz-14': { z: 'wezel-chlonny', klin: [1396, 1081, 263, 276], okres: 1, barwa: '#6f2a99' },
  'rozdz-15': { z: 'nablonek-jednowarstwowy-walcowaty', klin: [426, 569, 144, 190], okres: 0.86, barwa: '#6d2f58' },
  'rozdz-16': { z: 'migdalek', klin: [1572, 1040, 122, 140], okres: 0.86, barwa: '#84500f' },
  'rozdz-17': { z: 'nablonek-wielorzedowy', klin: [948, 702, 115, 190], okres: 0.86, barwa: '#1d6b86' },
  'rozdz-18': { z: 'powieka', klin: [1410, 809, 313, 150], okres: 1, barwa: '#c2186b' },
  'rozdz-19': { z: 'nablonek-jednowarstwowy-szescienny', klin: [1290, 378, 199, 220], okres: 0.86, barwa: '#b92c4e' },
  'rozdz-20': { z: 'tkanka-tluszczowa-brunatna', klin: [720, 250, 127, 220], okres: 0.73, barwa: '#93244f' },
  'rozdz-21': { z: 'nablonek-wielowarstwowy-szescienny', klin: [892, 978, 181, 150], okres: 1, barwa: '#6b2f8f' },
  'rozdz-22': { z: 'tkanka-embrionalna-dojrzala', klin: [266, 405, 186, 120], okres: 1, barwa: '#5f3a8c' },
  'rozdz-23': { z: 'oko', klin: [1258, 564, 79, 140], okres: 0.86, barwa: '#bf0f3c' },
};

/** Preparat, którego szkiełko reprezentuje ćwiczenie (i jego talię zdjęć). */
const CWICZENIA: Record<number, { z: string; barwa: string }> = {
  1: { z: 'nablonek-wielorzedowy', barwa: '#a81c62' },
  2: { z: 'tkanka-embrionalna-dojrzala', barwa: '#5b4a8a' },
  3: { z: 'tkanka-chrzestna-szklista', barwa: '#7a2e63' },
  4: { z: 'krew-zaby', barwa: '#ab3527' },
  5: { z: 'rdzen-kregowy', barwa: '#3340a6' },
  6: { z: 'aorta-wlokna-sprezyste', barwa: '#83382c' },
  7: { z: 'wezel-chlonny', barwa: '#6f2a99' },
  8: { z: 'oko', barwa: '#bf0f3c' },
};

/** Kadry na Start: preparat i zdanie, które mówi, co widać. Tylko zdjęcia bez żadnych podpisów (`calyCzysty`). */
export type KadrStartu = { preparatId: string; zdanie: string; wzor: Wzor };

// Kolejność przeplata barwy, bo na Starcie wzory przegląda się jeden po drugim.
const START: [preparatId: string, zdanie: string, klin: readonly [number, number, number, number], okres: number][] = [
  ['nablonek-jednowarstwowy-szescienny', 'To jest nerka.', [900, 920, 153, 260], 500],
  ['wrzeciono-miesniowe', 'To jest mięsień.', [1276, 859, 321, 260], 380],
  ['krew-zaby', 'To jest krew żaby.', [754, 642, 268, 260], 440],
  ['nablonek-wielorzedowy', 'To jest tchawica.', [522, 224, 108, 420], 440],
  ['cialko-blaszkowate-vatera-pacciniego', 'To jest skóra.', [284, 558, 262, 420], 380],
  ['aorta-wlokna-sprezyste', 'To jest aorta.', [1223, 521, 96, 420], 380],
  ['tkanka-miesniowa-poprzecznie-prazkowana-serca', 'To jest serce.', [511, 350, 327, 360], 440],
  ['grasica', 'To jest grasica.', [1269, 880, 189, 310], 500],
  ['zyla-i-tetnica', 'To są naczynia.', [289, 793, 231, 360], 440],
  ['nablonek-jednowarstwowy-walcowaty', 'To jest jelito.', [447, 249, 87, 310], 440],
  ['nablonek-wielowarstwowy-szescienny', 'To jest moczowód.', [1180, 1076, 308, 420], 380],
];

function wzorZ(id: string, [x, y, kat, zasieg]: readonly [number, number, number, number], okres: number): Wzor {
  const m = MATERIALY[id];
  return { plik: m.plik, klin: { x, y, kat, zasieg }, okres, biel: m.biel };
}

export const KADRY_STARTU: KadrStartu[] = START.filter(([id]) => znajdz(id)).map(([preparatId, zdanie, klin, okres]) => ({
  preparatId,
  zdanie,
  wzor: wzorZ(preparatId, klin, okres),
}));

/** Wzór domyślny: środek pierwszego zdjęcia (typowe zdjęcie ma ok. 1800 × 1200 px). */
function wzorDomyslny(p: Preparat | undefined): Wzor {
  return { plik: p?.obrazy[0]?.plik ?? '', klin: { x: 900, y: 600, kat: 20, zasieg: 200 }, okres: 1 };
}

/** Szkiełko preparatu: jedna rozeta w sześciokącie. */
export function szkielkoPreparatu(id: string): Wzor {
  const m = MATERIALY[id];
  return m ? wzorZ(id, m.szkielko, 1) : wzorDomyslny(znajdz(id));
}

/** Wycinek na szkiełko z trzema lustrami albo z jednym: większy kawałek zdjęcia, bez obrotu. */
export function szkielkoCzesciowe(id: string): Wzor {
  const m = MATERIALY[id];
  if (!m) return { ...wzorDomyslny(znajdz(id)), klin: { x: 800, y: 600, kat: 0, zasieg: 150 } };
  const [x0, y0, x1, y1] = m.czyste[0];
  return { plik: m.plik, klin: { x: x0 + (x1 - x0) * 0.32, y: (y0 + y1) / 2, kat: 0, zasieg: 150 }, okres: 1, biel: m.biel };
}

export function szkielkoCwiczenia(nr: number): Wzor {
  const c = CWICZENIA[nr];
  return c ? szkielkoPreparatu(c.z) : wzorDomyslny(preparatyZajec(nr)[0]);
}

/**
 * Szkiełko preparatu, którego jeszcze nie znasz. Składa się ze zdjęcia wspólnego dla ćwiczenia
 * (inny wycinek dla każdego preparatu), więc do narysowania 33 wzorów wystarczy 8 zdjęć.
 */
export function szkielkoNieznane(p: Preparat): Wzor {
  const c = CWICZENIA[p.zajecia];
  const m = c && MATERIALY[c.z];
  if (!m || c.z === p.id) return szkielkoPreparatu(p.id);
  return { plik: m.plik, klin: losujKlin(`szkielko:${p.id}`, m.czyste, [150, 250]), okres: 1, biel: m.biel };
}

/**
 * Miejsce wzoru, z którego otwiera się zdjęcie w grze. Bierze się z czystego kadru, a gdy to
 * zdjęcie go nie ma — ze środka (o tym decyduje FalaOtwarcia).
 */
export function klinWejscia(plik: string): Klin | undefined {
  const m = Object.values(MATERIALY).find((x) => x.plik === plik);
  return m ? losujKlin(`wejscie:${plik}`, m.czyste, [170, 250]) : undefined;
}

const materialTalii = (t: Talia): (Material & { barwa: string }) | undefined => {
  const o = t.rodzaj === 'tekst' ? ROZDZIALY[t.id] : CWICZENIA[t.zajecia];
  const m = o && MATERIALY[o.z];
  return m ? { ...m, barwa: o.barwa } : undefined;
};

/** Całe kolokwium nie ma własnego wzoru: przeplata wzory swoich rozdziałów. */
const rozdzialNr = (t: Talia, i: number): Talia =>
  t.rodzaj === 'tekst' && t.rozdzialy.length > 0 ? t.rozdzialy[Math.abs(i) % t.rozdzialy.length] : t;

/** Barwnik talii; w całym kolokwium — jego `i`-tego rozdziału. */
export function barwaTalii(t: Talia, i = 0): string {
  return materialTalii(rozdzialNr(t, i))?.barwa ?? '#a81c62';
}

/** Rewers całej talii (okładka na liście). */
export function wzorTalii(talia: Talia): Wzor {
  const t = rozdzialNr(talia, 0);
  if (t.rodzaj === 'zdjecia') return szkielkoCwiczenia(t.zajecia);
  const r = ROZDZIALY[t.id];
  return r ? wzorZ(r.z, r.klin, r.okres) : wylosowany(undefined, t.id);
}

/** Wzór wylosowany raz na zawsze z klucza; bez materiału — z któregokolwiek zdjęcia w katalogu. */
function wylosowany(material: Material | undefined, klucz: string): Wzor {
  const wszystkie = Object.values(MATERIALY);
  const m = material ?? wszystkie[Math.floor(generator(klucz)() * wszystkie.length)];
  return { plik: m.plik, klin: losujKlin(klucz, m.czyste, [150, 250]), okres: 0.9, biel: m.biel };
}

/**
 * Rewers jednej karty: wycinek zdjęcia rozdziału wylosowany raz na zawsze z klucza karty,
 * więc każda karta ma własny wzór, a wszystkie karty rozdziału wyglądają jak jedna talia.
 * Karta ze zdjęciem bierze wzór z preparatu, który pokazuje.
 */
export function wzorKarty(k: Karta): Wzor {
  const material = (k.rodzaj === 'zdjecie' && MATERIALY[k.preparatId]) || materialTalii(taliaKarty(k));
  return wylosowany(material, `${k.taliaId}/${k.id}`);
}

/** Kolejne wzory z materiału talii: wachlarz, karta pod spodem na Starcie, poziomy. */
export function wzorOzdobny(t: Talia, klucz: string, i = 0): Wzor {
  const r = rozdzialNr(t, i);
  return wylosowany(materialTalii(r), `${r.id}/${klucz}`);
}

/** Rewers poziomu: im dalszy poziom (drobniejsze szczegóły), tym drobniejszy wzór. */
export function wzorPoziomu(t: Talia, i: number, ile: number): Wzor {
  return { ...wzorOzdobny(t, `poziom-${i}`, i), okres: 1.05 - (0.6 * i) / Math.max(1, ile - 1) };
}

/** Do testów: czy każdy klin w katalogu ma swoje miejsce. */
export const DO_TESTOW = { MATERIALY, ROZDZIALY, CWICZENIA, START, nryZajec: ZAJECIA.map((z) => z.nr) };
