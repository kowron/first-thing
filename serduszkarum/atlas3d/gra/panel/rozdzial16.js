// Rozdział 16 w panelu (tylko wersja 2): krainy dziennika i mapy, karty, tory narządów. W wersji 1 budowa podstawia panel/bez16.js.
import E from '../tresc/karty16_E.json'; import F from '../tresc/karty16_F.json'; import G from '../tresc/karty16_G.json'; import H from '../tresc/karty16_H.json'; import W from '../tresc/karty16_W.json';
import MAPA from './mapa16.json'; import KOLEJ from './kolej16.json';

// kraina dziennika → odcinki świata gry (id z krain); po = po której krainie przewodu stoi w dzienniku; tory/ks = kształt na mapie (ks: obrys narządu z atlasu)
const NARZADY = [
  { id: 'przewody-slinianek', po: 'usta', n: 'Przewody ślinianek', k: '#f0a2b8', tory: [['p-sl-przewod-przyuszniczy', 0, 1], ['p-sl-przewod-podszczekowy', 0, 1], ['p-sl-przewod-podj-wiekszy', 0, 1]], odc: ['przewod-przyuszny', 'przewod-podszczekowy', 'przewod-podjezykowy', 'przewod-slinowy-miedzyplacikowy', 'przewod-prazkowany', 'komorka-prazkowana', 'wstawka-slinianki'] },
  { id: 'przyuszna', po: 'usta', n: 'Ślinianka przyuszna', k: '#a478d8', ks: 'przyuszna', odc: ['pecherzyk-surowiczy', 'okolica-pecherzyka'] },
  { id: 'podszczekowa', po: 'usta', n: 'Ślinianka podszczękowa', k: '#e0608f', ks: 'podszczekowa', odc: ['cewka-mieszana'] },
  { id: 'podjezykowa', po: 'usta', n: 'Ślinianka podjęzykowa', k: '#e9d3bf', ks: 'podjezykowa', odc: ['cewka-sluzowa'] },
  { id: 'przewody-trzustki', po: 'dwunastnica', n: 'Przewody trzustki', k: '#f4b9a0', tory: [['p-t-przewod-trzustkowy', 0, 1], ['p-t-przewod-dodatkowy', 0, 1]], odc: ['trzustka-glowa', 'trzustka-ogon', 'przewod-dodatkowy', 'przewod-miedzyplacikowy', 'przewod-wewnatrzplacikowy', 'wstawka-trzustki'] },
  { id: 'trzustka', po: 'dwunastnica', n: 'Pęcherzyki trzustki', k: '#e8788e', ks: 'trzustka', odc: ['pecherzyk-trzustkowy', 'miedzy-pecherzykami', 'komorka-trzustkowa'] },
  { id: 'drogi-zolciowe', po: 'dwunastnica', n: 'Drogi żółciowe', k: '#e9b73c', tory: [['p-z-przewod-zolciowy', 0, 1], ['p-z-przewod-watrobowy', 0, 1], ['p-z-wewnatrzwatrobowe', 0, 1]], odc: ['przewod-zolciowy', 'brodawka', 'przewod-watrobowy', 'przewody-wewnatrz', 'przewodzik'] },
  { id: 'pecherzyk-zolciowy', po: 'dwunastnica', n: 'Pęcherzyk żółciowy', k: '#a9b04a', ks: 'pecherzyk', tory: [['p-z-przewod-pecherzykowy', 0, 1]], odc: ['pecherzyk', 'przewod-pecherzykowy', 'nablonek-pecherzyka', 'kamienie-zolciowe'] },
  { id: 'placik', po: 'dwunastnica', n: 'Płacik wątroby (zrazik)', k: '#b5614c', ks: 'watroba', odc: ['zrazik', 'przestrzen-wrotna', 'zyla-wrotna', 'zyla-srodkowa', 'zyla-zbiorcza', 'zyla-watrobowa', 'zyly-watrobowe'] },
  { id: 'hepatocyt-kr', po: 'dwunastnica', n: 'Hepatocyt i kanalik żółciowy', k: '#d98a5a', ks: 'hepatocyt', odc: ['hepatocyt', 'siateczka-gladka', 'przestrzen-okolozatokowa', 'kanalik-zolciowy', 'kanalik-heringa'] },
];
/** kolejność odcinków w świecie = kolejność kart w dzienniku */
export const GRUPY = Object.fromEntries(NARZADY.flatMap(q => q.odc.map(o => [o, q.id])));
export const wstaw = L => L.flatMap(k => [k, ...NARZADY.filter(q => q.po == k.id).map(({ odc, po, ...q }) => ({ tory: [], ...q, narzad: 1 }))]);
export const KRAINY16 = NARZADY.map(q => q.id);
/** odcinek → oś na mapie; reszta kart leży na obrysie swojego narządu */
const TOR_ODC = { 'przewod-przyuszny': 'p-sl-przewod-przyuszniczy', 'przewod-slinowy-miedzyplacikowy': ['p-sl-przewod-przyuszniczy', 0, .3], 'przewod-prazkowany': ['p-sl-przewod-przyuszniczy', 0, .2], 'wstawka-slinianki': ['p-sl-przewod-przyuszniczy', 0, .1], 'komorka-prazkowana': ['p-sl-przewod-przyuszniczy', 0, .3], 'przewod-podszczekowy': 'p-sl-przewod-podszczekowy', 'przewod-podjezykowy': 'p-sl-przewod-podj-wiekszy', 'trzustka-glowa': ['p-t-przewod-trzustkowy', .62, 1], 'trzustka-ogon': ['p-t-przewod-trzustkowy', 0, .6], 'przewod-dodatkowy': 'p-t-przewod-dodatkowy', 'przewod-miedzyplacikowy': ['p-t-przewod-trzustkowy', .4, .6], 'przewod-wewnatrzplacikowy': ['p-t-przewod-trzustkowy', .3, .4], 'wstawka-trzustki': ['p-t-przewod-trzustkowy', .15, .3], 'przewod-zolciowy': 'p-z-przewod-zolciowy', brodawka: ['p-z-przewod-zolciowy', .9, 1], 'przewod-watrobowy': 'p-z-przewod-watrobowy', 'przewody-wewnatrz': 'p-z-wewnatrzwatrobowe', przewodzik: ['p-z-wewnatrzwatrobowe', 0, .4], 'przewod-pecherzykowy': 'p-z-przewod-pecherzykowy' }, ile = {};
const punktMapy = k => { const g = NARZADY.find(q => q.id == GRUPY[k.kraina]), n = ile[k.kraina] = (ile[k.kraina] ?? -1) + 1, f = (n * .618034 + .3) % 1, t = TOR_ODC[k.kraina]; if (t) { const [i, a, b] = [].concat(t, t.length == 3 ? [] : [0, 1]), P = MAPA.tory[i], x = (a + (b - a) * f) * (P.length - 1), j = Math.min(P.length - 2, Math.floor(x)), u = x - j; return [P[j][0] + (P[j + 1][0] - P[j][0]) * u, -(P[j][2] + (P[j + 1][2] - P[j][2]) * u)] }
  const O = MAPA.obrysy[g?.ks]; if (!O) return null; if (O.length > 1) { const P = O[n % O.length]; return [0, 1].map(c => P.reduce((s, p) => s + p[c], 0) / P.length) } const P = O[0], c = [0, 1].map(c => P.reduce((s, p) => s + p[c], 0) / P.length), w = P[Math.floor(f * P.length)], r = .18 + .5 * ((n * .382) % 1); return [c[0] + (w[0] - c[0]) * r, c[1] + (w[1] - c[1]) * r] };
// zdjęcia preparatów: w zbiorze nie ma ślinianek, trzustki ani wątroby; pasuje tylko mały gruczoł śluzowy przy migdałku
const PREPARATY = { 'k-16-male-slinianki': ['gruczol-sluzowy-przy-migdalku'], 'k-16-komorki-sluzowe': ['gruczol-sluzowy-przy-migdalku'] };
const prep = k => PREPARATY[[k.id, ...(k.zast || [])].find(i => PREPARATY[i])];
export const KARTY16 = [...new Map([...E, ...F, ...G, ...H, ...W].map(k => [k.id, k])).values()].map(k => ({ ...k, odc: k.kraina, kraina: GRUPY[k.kraina] || k.kraina, kol: Math.min(...[k.id, ...(k.zast || [])].map(i => KOLEJ.indexOf(i)).filter(i => i >= 0), 999), naMapie: punktMapy(k), ...(prep(k) ? { preparat: prep(k) } : {}), miejsce: { ...k.miejsce } }));
/** osie przewodów narządów (mapa, „gdzie jestem”): [x, y, z, ułamek] */
export const TORY16 = MAPA.tory; export const OBRYSY = MAPA.obrysy;
/** pozycja atlasu / tor → [świat gry, odcinki…] */
export const TORY_SW = {
  'p-sl-przewod-przyuszniczy': ['sl-przyuszny'], 'p-sl-przewod-podszczekowy': ['sl-podszczekowy'], 'p-sl-przewod-podj-wiekszy': ['sl-podjezykowy'],
  'p-t-przewod-trzustkowy': ['trzustkowy'], 'p-t-przewod-dodatkowy': ['dodatkowy'], 'p-z-przewod-zolciowy': ['zolc', 'przewod-zolciowy', 'brodawka'], 'p-z-przewod-watrobowy': ['zolc', 'przewod-watrobowy'], 'p-z-wewnatrzwatrobowe': ['zolc', 'przewody-wewnatrz'],
  'p-watroba': ['zrazik'], 'p-trzustka': ['placik-trzustki', 'pecherzyk-trzustkowy'], 'p-sl-przyuszna': ['gr-przyuszny', 'pecherzyk-surowiczy'], 'p-sl-podszczekowa': ['gr-podszczekowy', 'cewka-mieszana'], 'p-sl-podjezykowa': ['gr-podjezykowy', 'cewka-sluzowa'],
  'p-pecherzyk-zolciowy': ['pecherzyk', 'pecherzyk'], 'p-z-przewod-pecherzykowy': ['pecherzyk', 'przewod-pecherzykowy'],
};
/** kraina dziennika → narząd w atlasie (po wyjściu z gry zostaje wybrany) */
export const NARZAD = { 'przewody-slinianek': null, przyuszna: 'p-sl-przyuszna', podszczekowa: 'p-sl-podszczekowa', podjezykowa: 'p-sl-podjezykowa', 'przewody-trzustki': 'p-trzustka', trzustka: 'p-trzustka', wyspy: 'p-trzustka', 'drogi-zolciowe': null, 'pecherzyk-zolciowy': null, placik: 'p-watroba', 'hepatocyt-kr': 'p-watroba' };
