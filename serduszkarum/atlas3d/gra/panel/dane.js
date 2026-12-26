// Treść i droga: 220 kart rozdziału 15 ułożonych według drogi przez przewód, nazwy krain, tory do mapy, preparaty.
// Karty są importowane tu wprost (ta sama paczka nie wchodzi drugi raz do zbudowanego pliku); gra może też podać własne przez P.dane({karty}).
import A from '../tresc/karty15_A.json'; import B from '../tresc/karty15_B.json'; import C from '../tresc/karty15_C.json'; import D from '../tresc/karty15_D.json'; import M from '../tresc/karty14_migdalek.json';
import TORY from './mapa-dane.json'; import PREP from './preparaty.json';
import { bez } from './pomoc.js'; import { odkryte, zapisz } from './magazyn.js';

// kolejność = droga pokarmu. tory: [tor, od, do] – do mapy i położenia „gdzie jestem”
export const KRAINY = [
  { id: 'usta', n: 'Jama ustna', k: '#e5718c', tory: [['p-jama-ustna', 0, 1]] },
  { id: 'gardlo', n: 'Gardło', k: '#d97a9b', tory: [['p-gardlo', 0, 1], ['p-gardlo-czesc-nosowa', 0, 1]] },
  { id: 'przelyk', n: 'Przełyk', k: '#ef8f78', tory: [['p-przelyk', 0, .93]] },
  { id: 'wpust', n: 'Wpust', k: '#f0b06a', tory: [['p-przelyk', .93, 1]] },
  { id: 'dno-trzon', n: 'Dno i trzon żołądka', k: '#f2736f', tory: [['p-zoladek', 0, .68]] },
  { id: 'odzwiernik', n: 'Część odźwiernikowa', k: '#f59d5b', tory: [['p-zoladek', .68, 1]] },
  { id: 'dwunastnica', n: 'Dwunastnica', k: '#f2c04e', tory: [['p-dwunastnica', 0, 1]] },
  { id: 'czcze', n: 'Jelito czcze', k: '#f2a07a', tory: [['p-jelito-czcze', 0, 1]] },
  { id: 'krete', n: 'Jelito kręte', k: '#e98fae', tory: [['p-jelito-krete', 0, 1]] },
  { id: 'katnica', n: 'Kątnica', k: '#b98fd6', tory: [['p-jelito-slepe', 0, 1]] },
  { id: 'wyrostek', n: 'Wyrostek robaczkowy', k: '#8fa6e0', tory: [['p-wyrostek-robaczkowy', 0, 1]] },
  { id: 'okreznica', n: 'Okrężnica', k: '#c3a0ea', tory: [['p-okreznica-wstepujaca', 0, 1], ['p-okreznica-poprzeczna', 0, 1], ['p-okreznica-zstepujaca', 0, 1], ['p-okreznica-esowata', 0, 1]] },
  { id: 'odbytnica', n: 'Odbytnica', k: '#dc8fc0', tory: [['p-odbytnica', 0, .84]] },
  { id: 'kanal', n: 'Kanał odbytu', k: '#d9789a', tory: [['p-odbytnica', .84, 1]] },
];
export const KR = Object.fromEntries(KRAINY.map(k => [k.id, k]));
/** karty rozdz. 15 przypisane do nowego miejsca (wnętrza) → kraina, z której się tam schodzi */
export const WNETRZA = { 'las-brodawek': 'usta', 'zawiazek-zeba': 'usta', 'pryzmaty-szkliwa': 'usta', 'kanalik-zebiny': 'usta', 'przelyk-barretta': 'przelyk', 'pod-sluzem': 'dno-trzon', 'komorka-okladzinowa': 'dno-trzon', 'komorka-glowna-wnetrze': 'dno-trzon', 'komorka-dokrewna': 'dwunastnica', enterocyt: 'czcze', 'splot-nerwowy': 'czcze', 'miedzy-kolonocytami': 'okreznica', 'naczynie-mleczowe': 'czcze', 'polip-i-uchylek': 'okreznica', 'sploty-odbytu': 'kanal', 'sciana-wyrostka': 'wyrostek' };
const TORY_KOL = ['p-jama-ustna', 'p-gardlo-czesc-nosowa', 'p-gardlo', 'p-przelyk', 'p-zoladek', 'p-dwunastnica', 'p-jelito-czcze', 'p-jelito-krete', 'p-jelito-slepe', 'p-wyrostek-robaczkowy', 'p-okreznica-wstepujaca', 'p-okreznica-poprzeczna', 'p-okreznica-zstepujaca', 'p-okreznica-esowata', 'p-odbytnica'];

/** nazwa miejsca podawana przez grę → kraina (nazwy odcinków z trasy i z krain) */
export function krainaZNazwy(n) {
  const x = bez(n);
  if (/dno i trzon/.test(x)) return 'dno-trzon'; if (/odzwiernik/.test(x)) return 'odzwiernik'; if (/dwunast/.test(x)) return 'dwunastnica';
  if (/jelito czcze/.test(x)) return 'czcze'; if (/jelito krete|zastawka kretn/.test(x)) return 'krete'; if (/katnic/.test(x)) return 'katnica'; if (/wyrost/.test(x)) return 'wyrostek';
  if (/okrezn/.test(x)) return 'okreznica'; if (/kanal odbyt/.test(x)) return 'kanal'; if (/odbytnic/.test(x)) return 'odbytnica';
  if (/jama ustn|jezyk|zeb|kubek smak/.test(x)) return 'usta'; if (/gardl|krtan|zachylek|migdal/.test(x)) return 'gardlo'; if (/wpust/.test(x)) return 'wpust'; if (/przelyk/.test(x)) return 'przelyk';
  if (/zoladk|zoladek/.test(x)) return 'dno-trzon';
  return null;
}

const kolejnosc = k => KRAINY.findIndex(q => q.id == k.kraina) * 1e4 + TORY_KOL.indexOf(k.miejsce?.tor) * 10 + (k.miejsce?.s ?? 0);
export const BAZA = { karty: [], po: {}, preparaty: PREP, baza: '' };
/** dawna karta → karta, która ją zastąpiła (pole zast kart zagęszczonych) */
export const ZAST = {}; export const dzis = id => BAZA.po[id] ? id : ZAST[id] || id;
export function ustawDane(o = {}) {
  if (o.karty?.length) {
    const po = { ...BAZA.po }; for (const k of o.karty) if (WNETRZA[k?.kraina]) { k.wnetrze = k.kraina; k.kraina = WNETRZA[k.wnetrze] } for (const k of o.karty) if (k?.id && k.miejsce && KR[k.kraina] && !k.proba) po[k.id] = k;
    BAZA.po = po; BAZA.karty = Object.values(po).sort((a, b) => kolejnosc(a) - kolejnosc(b)); for (const k of BAZA.karty) for (const id of k.zast || []) if (!po[id]) ZAST[id] = k.id;
  }
  if (o.preparaty) BAZA.preparaty = Array.isArray(o.preparaty) ? o.preparaty : o.preparaty.preparaty || [];
  if (o.baza != null) BAZA.baza = o.baza;
}
ustawDane({ karty: [...A, ...B, ...C, ...D, ...M] });
// postęp graczy: kto miał którąkolwiek z dawnych kart, ma nową, która ją zastąpiła
{ const o = odkryte(); let zm = 0; for (const id in o) { const n = ZAST[id]; if (n && !o[n]) { o[n] = o[id]; zm++ } } if (zm) zapisz('odkryte', o) }

export const preparatyKarty = k => { const P = BAZA.preparaty, w = [].concat(k.preparat || []); return P.filter(p => w.includes(p.id) || [k.id, ...(k.zast || [])].some(i => p.karty?.includes(i) || p.pasuje_do?.includes(i))) };

/** punkt toru: ułamek s → [x, y, z] (mm atlasu) */
export function naTorze(tor, s) {
  const p = TORY[tor]; if (!p) return null; let i = 1; while (i < p.length - 1 && p[i][3] < s) i++;
  const a = p[i - 1], b = p[i], t = Math.max(0, Math.min(1, (s - a[3]) / ((b[3] - a[3]) || 1)));
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
/** fragment toru [od, do] jako lista punktów */
export const odcinekToru = (tor, od, do_) => { const p = TORY[tor]; if (!p) return []; return [naTorze(tor, od), ...p.filter(q => q[3] > od && q[3] < do_).map(q => q.slice(0, 3)), naTorze(tor, do_)] };
export { TORY };
