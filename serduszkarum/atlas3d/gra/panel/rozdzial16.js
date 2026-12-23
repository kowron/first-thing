// Rozdział 16 w panelu (tylko wersja 2): krainy dziennika i mapy, karty, tory narządów. W wersji 1 budowa podstawia panel/bez16.js.
import E from '../tresc/karty16_E.json'; import F from '../tresc/karty16_F.json'; import G from '../tresc/karty16_G.json'; import H from '../tresc/karty16_H.json'; import I from '../tresc/karty20_wyspy.json';
import MAPA from './mapa16.json';

// kraina dziennika → odcinki świata gry (id z krain); po = po której krainie przewodu stoi w dzienniku; tory/ks = kształt na mapie (ks: obrys narządu z atlasu)
const NARZADY = [
  { id: 'przewody-slinianek', po: 'usta', n: 'Przewody ślinianek', k: '#f0a2b8', tory: [['p-sl-przewod-przyuszniczy', 0, 1], ['p-sl-przewod-podszczekowy', 0, 1], ['p-sl-przewod-podj-wiekszy', 0, 1]], odc: ['przewod-przyuszny', 'przewod-podszczekowy', 'przewod-podjezykowy', 'przewod-slinowy-miedzyplacikowy', 'przewod-prazkowany', 'komorka-prazkowana', 'wstawka-slinianki'] },
  { id: 'przyuszna', po: 'usta', n: 'Ślinianka przyuszna', k: '#a478d8', ks: 'przyuszna', odc: ['pecherzyk-surowiczy', 'okolica-pecherzyka'] },
  { id: 'podszczekowa', po: 'usta', n: 'Ślinianka podszczękowa', k: '#e0608f', ks: 'podszczekowa', odc: ['cewka-mieszana'] },
  { id: 'podjezykowa', po: 'usta', n: 'Ślinianka podjęzykowa', k: '#e9d3bf', ks: 'podjezykowa', odc: ['cewka-sluzowa'] },
  { id: 'przewody-trzustki', po: 'dwunastnica', n: 'Przewody trzustki', k: '#f4b9a0', tory: [['p-t-przewod-trzustkowy', 0, 1], ['p-t-przewod-dodatkowy', 0, 1]], odc: ['trzustka-glowa', 'trzustka-ogon', 'przewod-dodatkowy', 'przewod-miedzyplacikowy', 'przewod-wewnatrzplacikowy', 'wstawka-trzustki'] },
  { id: 'trzustka', po: 'dwunastnica', n: 'Pęcherzyki trzustki', k: '#e8788e', ks: 'trzustka', odc: ['pecherzyk-trzustkowy', 'miedzy-pecherzykami'] },
  { id: 'wyspy', po: 'dwunastnica', n: 'Wyspy trzustkowe', k: '#9a86e6', ks: 'wyspy', odc: ['wyspa-obwod', 'wyspa-srodek', 'naczynie-wyspy'] },
  { id: 'drogi-zolciowe', po: 'dwunastnica', n: 'Drogi żółciowe', k: '#e9b73c', tory: [['p-z-przewod-zolciowy', 0, 1], ['p-z-przewod-watrobowy', 0, 1], ['p-z-wewnatrzwatrobowe', 0, 1]], odc: ['przewod-zolciowy', 'brodawka', 'przewod-watrobowy', 'przewody-wewnatrz', 'przewodzik'] },
  { id: 'pecherzyk-zolciowy', po: 'dwunastnica', n: 'Pęcherzyk żółciowy', k: '#a9b04a', ks: 'pecherzyk', tory: [['p-z-przewod-pecherzykowy', 0, 1]], odc: ['pecherzyk', 'przewod-pecherzykowy', 'nablonek-pecherzyka'] },
  { id: 'placik', po: 'dwunastnica', n: 'Płacik wątroby (zrazik)', k: '#b5614c', ks: 'watroba', odc: ['zrazik', 'przestrzen-wrotna'] },
  { id: 'hepatocyt-kr', po: 'dwunastnica', n: 'Hepatocyt i kanalik żółciowy', k: '#d98a5a', ks: 'hepatocyt', odc: ['hepatocyt', 'przestrzen-okolozatokowa', 'kanalik-zolciowy', 'kanalik-heringa'] },
];
/** kolejność odcinków w świecie = kolejność kart w dzienniku */
export const GRUPY = Object.fromEntries(NARZADY.flatMap(q => q.odc.map(o => [o, q.id])));
const KOL = Object.fromEntries(NARZADY.flatMap(q => q.odc.map((o, i) => [o, i])));
export const wstaw = L => L.flatMap(k => [k, ...NARZADY.filter(q => q.po == k.id).map(({ odc, po, ...q }) => ({ tory: [], ...q, narzad: 1 }))]);
export const KRAINY16 = NARZADY.map(q => q.id);
export const KARTY16 = [...E, ...F, ...G, ...H, ...I].map(k => ({ ...k, odc: k.kraina, kraina: GRUPY[k.kraina] || k.kraina, kol: ((KOL[k.kraina] ?? 9) + Math.min(.99, k.miejsce?.u ?? (k.miejsce?.s ?? 0) / 200)) * 100, miejsce: { ...k.miejsce } }));
/** osie przewodów narządów (mapa, „gdzie jestem”): [x, y, z, ułamek] */
export const TORY16 = MAPA.tory; export const OBRYSY = MAPA.obrysy;
/** pozycja atlasu / tor → [świat gry, odcinki…] */
export const TORY_SW = {
  'p-sl-przewod-przyuszniczy': ['sl-przyuszny'], 'p-sl-przewod-podszczekowy': ['sl-podszczekowy'], 'p-sl-przewod-podj-wiekszy': ['sl-podjezykowy'],
  'p-t-przewod-trzustkowy': ['trzustkowy'], 'p-t-przewod-dodatkowy': ['dodatkowy'], 'p-z-przewod-zolciowy': ['zolc', 'przewod-zolciowy', 'brodawka'], 'p-z-przewod-watrobowy': ['zolc', 'przewod-watrobowy'], 'p-z-wewnatrzwatrobowe': ['zolc', 'przewody-wewnatrz'],
  'p-pecherzyk-zolciowy': ['pecherzyk', 'pecherzyk'], 'p-z-przewod-pecherzykowy': ['pecherzyk', 'przewod-pecherzykowy'],
};
/** kraina dziennika → narząd w atlasie (po wyjściu z gry zostaje wybrany) */
export const NARZAD = { 'przewody-slinianek': null, przyuszna: 'p-sl-przyuszna', podszczekowa: 'p-sl-podszczekowa', podjezykowa: 'p-sl-podjezykowa', 'przewody-trzustki': 'p-trzustka', trzustka: 'p-trzustka', wyspy: 'p-trzustka', 'drogi-zolciowe': null, 'pecherzyk-zolciowy': 'p-pecherzyk-zolciowy', placik: 'p-watroba', 'hepatocyt-kr': 'p-watroba' };
