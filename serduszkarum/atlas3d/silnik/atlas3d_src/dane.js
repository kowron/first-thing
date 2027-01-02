// Egzemplarze naczyń (tętnice, żyły): osie, drzewo, ważność i progi „wyrastania” (w krotnościach skali, przy której widać całego człowieka).
export const PNIE = new Set(`aorta-wstepujaca luk-aorty aorta-piersiowa aorta-brzuszna pien-ramienno-glowowy t-szyjna-wspolna t-szyjna-wspolna-prawa t-szyjna-zewnetrzna t-szyjna-wewnetrzna t-twarzowa t-skroniowa-powierzchowna t-kregowa
 t-podobojczykowa t-podobojczykowa-prawa t-pachowa t-ramienna t-gleboka-ramienia t-promieniowa t-lokciowa luk-dloniowy-powierzchowny tt-dloniowe-wspolne-palcow
 pien-trzewny t-sledzionowa t-watrobowa-wspolna t-krezkowa-gorna t-krezkowa-dolna t-nerkowa t-biodrowa-wspolna t-biodrowa-zewnetrzna t-biodrowa-wewnetrzna
 t-udowa t-gleboka-uda t-podkolanowa t-piszczelowa-przednia t-piszczelowa-tylna t-strzalkowa t-grzbietowa-stopy
 z-glowna-gorna z-glowna-dolna z-ramienno-glowowa-prawa z-ramienno-glowowa-lewa z-szyjna-wewnetrzna z-szyjna-wewnetrzna-prawa z-szyjna-zewnetrzna z-podobojczykowa z-podobojczykowa-prawa z-pachowa z-ramienne z-odpromieniowa z-odlokciowa z-posrodkowa-lokcia z-promieniowe z-lokciowe
 z-nieparzysta z-nieparzysta-krotka z-wrotna z-krezkowa-gorna z-krezkowa-dolna z-sledzionowa z-watrobowe z-nerkowa-prawa z-nerkowa-lewa z-biodrowa-wspolna z-biodrowa-wspolna-prawa z-biodrowa-zewnetrzna z-biodrowa-wewnetrzna
 z-udowa z-gleboka-uda z-podkolanowa z-odpiszczelowa z-odstrzalkowa z-piszczelowe-przednie z-piszczelowe-tylne z-luk-grzbietowy-stopy z-luk-grzbietowy-srodrecza z-twarzowa z-zazuchwowa z-zatoka-esowata z-zatoka-poprzeczna z-splyw-zatok z-zatoka-strzalkowa-gorna
 o-tchawica o-oskrzele-glowne-prawe o-oskrzele-glowne-lewe`.split(/\s+/));
// najważniejsze pnie na widoku całego człowieka: im wyżej na liście, tym pewniejszy podpis
const GLOWNE = `aorta-brzuszna t-udowa t-ramienna t-szyjna-wspolna t-szyjna-wspolna-prawa t-podobojczykowa t-podobojczykowa-prawa aorta-piersiowa luk-aorty t-promieniowa t-lokciowa t-pachowa t-podkolanowa t-piszczelowa-tylna t-piszczelowa-przednia t-biodrowa-wspolna t-biodrowa-zewnetrzna t-nerkowa t-krezkowa-gorna pien-ramienno-glowowy t-szyjna-zewnetrzna t-gleboka-uda t-biodrowa-wewnetrzna t-strzalkowa pien-trzewny t-krezkowa-dolna t-grzbietowa-stopy t-gleboka-ramienia`.split(/\s+/);
const GLOWNE_Z = `z-glowna-dolna z-udowa z-odpiszczelowa z-odpromieniowa z-szyjna-wewnetrzna z-glowna-gorna z-odlokciowa z-podobojczykowa z-wrotna z-pachowa z-ramienno-glowowa-lewa z-podkolanowa z-odstrzalkowa z-biodrowa-wspolna z-biodrowa-zewnetrzna z-nerkowa-lewa z-ramienno-glowowa-prawa z-krezkowa-gorna z-szyjna-zewnetrzna z-nieparzysta z-posrodkowa-lokcia z-ramienne z-piszczelowe-tylne z-piszczelowe-przednie z-zatoka-strzalkowa-gorna z-gleboka-uda z-sledzionowa z-watrobowe z-biodrowa-wewnetrzna z-krezkowa-dolna z-luk-grzbietowy-stopy z-twarzowa`.split(/\s+/);
const GLOWNE_O = `o-tchawica o-plat-gorny-p o-plat-gorny-l o-plat-dolny-p o-plat-dolny-l o-plat-srodkowy o-oskrzele-glowne-prawe o-oskrzele-glowne-lewe o-krtan o-chrzastka-tarczowata o-nos-zewnetrzny o-jama-nosowa o-gardlo o-zatoka-czolowa o-zatoka-szczekowa o-chrzastka-pierscieniowata o-oplucna-scienna o-przepona`.split(/\s+/);
const GLOWNE_P = `p-zoladek p-watroba p-okreznica p-przelyk p-jelito-czcze p-jelito-krete p-dwunastnica p-trzustka p-odbytnica p-jezyk p-zeby p-slinianki p-gardlo p-pecherzyk-zolciowy p-sledziona p-jelito-slepe p-wyrostek-robaczkowy p-slinianka-przyuszna p-slinianka-podszczekowa p-siec-wieksza p-wargi`.split(/\s+/);
// inna krew niż w reszcie układu: odtlenowana w pniu płucnym, utlenowana w żyłach płucnych (kolor drugi)
const INNA = /^(pien-plucny|tt?-plucn|z-plucn|zz-plucn)/;
// układ wrotny (trzeci odcień): ż. wrotna i wszystko, co do niej uchodzi; w jej gałęziach wątrobowych krew płynie od początku osi na obwód
const WROTNA = /^z-wrotna/, W_GLAB = /^z-wrotna--g-/, SPLOT = /^(splot|sploty|sieć|żylny splot|zatoki międzyjamiste)/;
// na całej postaci zostają tylko główne pnie; te wyrastają dopiero przy lekkim przybliżeniu (życzenie użytkownika 23.12: mniej naczyń na całym człowieku)
const DRUGIE = /^(z-(watrobowe|jadrowa|krezkowa-dolna|twarzowa|zazuchwowa|gleboka-uda|piszczelowe|strzalkowe|posrodkowa|nieparzysta|biodrowa-wewnetrzna|posladkowe|zatoka|splyw|luk-|promieniowe|lokciowe)|t-(jadrowa|nasieniowodu|zaslonowa|sromowa|posladkowa|skroniowa-powierzchowna|twarzowa|gleboka-ramienia|krezkowa-dolna|strzalkowa)|pien-trzewny$)/;
const POZIOM = [[0, 0], [0, 0], [1.3, 2.4], [2.2, 5], [4.2, 11]];     // dopuszczalne progi dla ważności 1–4
const ogr = (x, a, b) => Math.min(b, Math.max(a, x));
/** krótki pień, który istnieje po to, żeby się podzielić */
export const PIEN = e => !e.br && e.dl < 40 && e.dz.length > 0;

/* układ oddechowy: numery barw rur (8 + …) – naczynia i nerwy, linie, pierścienie otworów */
export const KOL_O = { t: 8, z: 9, l: 10, n: 11, linia: 12, otwor: 13 }, PROG_O = [0, 0, 1.22, 2.1, 3.7];
/** punkt (otwór, kąt, ujście) jako rura-pierścień: zamknięta oś o promieniu r prostopadła do n */
function pierscien(c) { const n = c.n || [0, -1, 0], l = Math.hypot(...n) || 1, z = n.map(x => x / l), u = Math.abs(z[2]) < .9 ? [z[1], -z[0], 0] : [0, z[2], -z[1]], lu = Math.hypot(...u), a = u.map(x => x / lu), b = [z[1] * a[2] - z[2] * a[1], z[2] * a[0] - z[0] * a[2], z[0] * a[1] - z[1] * a[0]], R = c.r || 1.6, os = []; for (let i = 0; i <= 28; i++) { const t = i / 28 * 2 * Math.PI + .001 * i; for (let k = 0; k < 3; k++) os.push(20 * (c.x[k] + R * (Math.cos(t) * a[k] + Math.sin(t) * b[k]))); } return { i: c.i, s: c.s, cz: c.cz, os, r: [50 * Math.max(.16, Math.min(.42, R * .16))], p: c.p || 3, widok: c.widok, lt: c.lt, rb: c.rb, pier: 1, sro: c.x, R }; }
/** przewody układu pokarmowego: grupa barwy z danych (bar) → odcień rury */
const KOL_BAR = { zolc: 0, trzustka: 1, slinianka: 2 };
/** tylko podane naczynia razem z drogą do serca (zbiór id); numery rodziców przeliczone */
function okroj(dane, tylko) { const E = dane.e, z = new Uint8Array(E.length); E.forEach((c, n) => { if (!tylko.has(c.i)) return; for (let k = n, i = 0; k != null && k >= 0 && !z[k] && i < 60; i++) { z[k] = 1; k = E[k].od ? E[k].od[0] : -1; } }); const nr = new Map(), W = []; E.forEach((c, n) => { if (z[n]) { nr.set(n, W.length); W.push(c); } }); return { ...dane, e: W.map(c => c.od ? { ...c, od: [nr.get(c.od[0]) ?? -1, c.od[1]] } : c).map(c => c.od && c.od[0] < 0 ? { ...c, od: undefined } : c) }; }
export function przygotuj(dane, drzewo, tylko) {
  if (tylko) dane = okroj(dane, tylko);
  if (dane.b || dane.pk) dane = { ...dane, e: [...dane.e, ...(dane.pk || []).map(pierscien), ...(dane.b || []).map(b => ({ ...b, br: b, os: [0, 0, 0], r: [1] }))] };       // bryły i punkty układu oddechowego są egzemplarzami na równi z rurami
  const D = drzewo || {}, plucne = id => { for (let i = id, n = 0; i && n < 14; n++) { if (i === 'o-naczynia-plucne' || i === 'o-korzen-pluca') return true; i = D[i] && D[i].od; } return false; },       // krążenie płucne: tętnice niebieskie (krew odtlenowana), żyły czerwone – jak w układach Tętnice i Żyły
    wrotne = id => { for (let i = id, n = 0; i && n < 30; n++) { if (WROTNA.test(i)) return true; i = D[i] && D[i].od; } return false; }, E = dane.e.map((c, nr) => {
    const n = c.os.length / 3, P = new Float32Array(c.os.length), r = new Float32Array(n), s = new Float32Array(n), kr = c.r.length;
    for (let i = 0; i < P.length; i++) P[i] = c.os[i] / 20;
    for (let i = 0; i < n; i++) r[i] = Math.max(.2, (kr === n ? c.r[i] : c.r[Math.min(kr - 1, Math.round(i * (kr - 1) / Math.max(1, n - 1)))]) / 50);
    for (let i = 1; i < n; i++) s[i] = s[i - 1] + Math.hypot(P[3 * i] - P[3 * i - 3], P[3 * i + 1] - P[3 * i - 2], P[3 * i + 2] - P[3 * i - 1]);
    let sr = 0; for (const x of r) sr += x;
    return { nr, id: c.i, str: c.s || 'S', cz: c.cz || 0, rod: c.od ? c.od[0] : -1, ul: c.od ? c.od[1] : 0, n, P, r, s, dl: s[n - 1] || .01, rs: sr / n, dz: [], p: c.p || 0, widok: c.widok || null, plec: c.plec || null, wk: !!c.w_kosci, okol: (D[c.i] || {}).r || null, splot: SPLOT.test((D[c.i] || {}).n || ''), wst: W_GLAB.test(c.i), kol: typeof c.kol === 'string' ? KOL_O[plucne(c.i) ? { t: 'z', z: 't' }[c.kol] || c.kol : c.kol] || 0 : c.l ? KOL_O.linia : c.pier ? KOL_O.otwor : c.kol || KOL_BAR[c.bar] || 0, kolS: c.kol === 'z' && c.i[0] === 'p' && (c.bar ? c.bar === 'zyla-wrotna' : /wrotn|przypepk|zyla-miedzyzrazik/.test(c.i)) ? 14 : 0,       /* układ pokarmowy: gałęzie ż. wrotnej morskie, żyły wątrobowe niebieskie */ br: c.br || null, lt: !!c.lt, lin: !!c.l, pier: !!c.pier, sro: c.sro || null, R: c.R || 0, rb: -1, bry: [], ciag: false, kon: s[n - 1] || .01, m0: 0, m1: 0, gl: 0 };
  });
  if (dane.b) { const b0 = E.length - dane.b.length; for (const e of E) { const c = dane.e[e.nr], r = e.br ? c.rod : c.rb; if (r != null && E[b0 + r] && b0 + r !== e.nr) { e.rb = b0 + r; E[e.rb].bry.push(e.nr); } if (e.br) { e.rod = -1; e.pusta = true; e.n = 0; } } }
  for (const e of E) if (e.rod >= 0) { if (E[e.rod] && e.rod !== e.nr) E[e.rod].dz.push(e.nr); else e.rod = -1; }
  const kolej = [], byl = new Uint8Array(E.length);
  const idz = (nr, gl) => { if (byl[nr]) return; byl[nr] = 1; const e = E[nr]; e.gl = gl; kolej.push(nr); e.dz.sort((a, b) => E[a].ul - E[b].ul); for (const d of e.dz) idz(d, gl + 1); };
  for (const e of E) if (e.rod < 0) idz(e.nr, 0);
  for (const e of E) if (!byl[e.nr]) { e.rod = -1; idz(e.nr, 0); }
  for (const nr of kolej) {                                             // rodzic zawsze przed dzieckiem
    const e = E[nr], R = e.rod >= 0 ? E[e.rod] : null; if (INNA.test(e.id)) e.kol = 1; else if (wrotne(e.id)) e.kol = 2; else if (R && R.kol) e.kol = R.kol; const u = D[e.id] && D[e.id].u;
    if (R && e.ul > .965 && (u === 'dalej' || e.r[0] > R.r[R.n - 1] * .8)) { R.ciag = true; R.kon = Math.max(e.ul * R.dl, .5); }      // rodzic przechodzi w to naczynie: bez zwężonego końca
    if (e.p === 1 && (e.id === 't-jadrowa' || e.id === 't-jajnikowa')) e.p = 2;       // długa, ale cienka: nie na widoku całego człowieka
    if (!e.p) e.p = PNIE.has(e.id) ? 1 : 0; if (e.p === 1 && DRUGIE.test(e.id)) e.p = 2;
    let m = 1.3 * Math.pow(2.05 / e.rs, 1.25) * ogr(Math.pow(80 / e.dl, .22), .8, 1.3);
    if (e.p) m = e.p === 1 ? 0 : ogr(m, ...POZIOM[Math.min(4, e.p)]); else { m = ogr(m, 1.35, 11); e.p = m < 2.2 ? 2 : m < 4.4 ? 3 : 4; }
    if (m > 1) m = m < 3.2 ? 1 + (m - 1) * .72 : m - .616;       // pierwsze gałęzie ruszają już przy lekkim przybliżeniu (ok. 1,2×), drobnica bez zmian
    if (e.br || e.lin || e.pier || (e.kol > 7 && e.kol < 12)) { m = PROG_O[Math.min(4, e.p || 2)]; if (!e.p) e.p = 2; }
    if (e.p === 1 && R && R.m0 > 0) { m = R.m0; e.p = Math.max(2, R.p); }
    if (R && m > 0) { m *= 1 + .12 * e.ul; m = Math.max(m, R.m0 > 0 ? R.m0 * Math.pow(R.m1 / R.m0, .35 + .55 * e.ul) : 0); }   // gałąź rusza dopiero, gdy rodzic dorósł do miejsca jej odejścia; fala od początku ku końcowi
    // bez kikutów: krótki pień (tarczowo-szyjny, trzewny, podłopatkowy…) rośnie razem z gałęziami, na które się dzieli, a długie naczynie nie urywa się przed swoim przedłużeniem
    if (R && m > 0 && e.id !== R.id && !e.br && !e.lin && !e.pier && !(e.kol > 7 && e.kol < 12)) { if (PIEN(R) && e.ul > .4) m = Math.min(m, Math.max(1.35, R.m0 * 1.12)); else if (e.ul > .9 && e.rs >= .6) m = Math.min(m, Math.max(1.35, R.m1 * 1.1)); }
    e.d0 = R ? R.d0 + e.ul * R.dl : 0;
    e.m0 = m; e.m1 = m * 1.42; e.l0 = m > 0 ? Math.log(m) : -99; e.lk = 1 / Math.log(1.42);
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (let i = 0; i < e.P.length; i++) { const k = i % 3; if (e.P[i] < lo[k]) lo[k] = e.P[i]; if (e.P[i] > hi[k]) hi[k] = e.P[i]; }
    e.b = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2, Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2 + e.r[0]];
  }
  // układ „tętnice + żyły”: barwy żył zamienione na wspólną paletę (niebieska krew = kolor drugi), a wszystkie gałęzie ruszają dopiero przy o 1/4 większym zbliżeniu, bo naczyń jest dwa razy więcej
  if (dane.razem) for (const e of E) { if (e.id[0] === 'z') { e.zyl = 1; e.kol = e.kol === 0 ? 1 : e.kol === 1 ? 0 : e.kol; } if (e.m0 > 0) { e.m0 *= dane.razem; e.m1 *= dane.razem; e.l0 = Math.log(e.m0); } }
  // same żyły: jest ich więcej niż tętnic, więc każdy próg jest przesunięty o dane.prog (1,15 = trzeba przybliżyć o 15% bardziej); to, co widać od początku (m0 = 0), zostaje; kilka najdrobniejszych odcinków z progiem ponad 24 nie idzie wyżej niż dotąd (28), żeby zdążyły wyrosnąć przed końcem przybliżania
  if (dane.prog) for (const e of E) if (e.m0 > 0) { const w = Math.min(dane.prog, Math.max(1, 28 / e.m0)); e.m0 *= w; e.m1 *= w; e.l0 = Math.log(e.m0); }
  if (dane.b) { const wym = new Set(dane.wym || []), DROBNE = /^(linia|linia-or|brzeg|kat|otwor|bruzda|obszar|warstwa|powierzchnia|czesc|naczynia|tetnica|zyla|nerw|gruczoly)$/; for (const e of E) { const d = D[e.id] || {}; let g = 0; for (let i = d.od; i && D[i] && g < 9; i = D[i].od) g++; e.wag = (wym.has(e.id) ? 14 : 0) + [0, 12, 8, 3, 0][e.p] - (DROBNE.test(d.typ) ? 8 : 0) - (e.lt ? 5 : 0) - Math.max(0, g - 3) * 2; } }       // układ oddechowy: co podpisać najpierw – pozycje z wymienianki, duże bryły, potem części i brzegi
  if (dane.odk) for (const e of E) { e.odw = dane.odk.w[e.id] || 0; e.odi = e.odw || (dane.odk.s || {})[e.id] || 0; }       // ważność części odkrywanych przy przybliżaniu (odkryj.js)
  const poId = new Map(); for (const e of E) { if (!poId.has(e.id)) poId.set(e.id, []); poId.get(e.id).push(e.nr); }
  // krążenie wrotne: ż. wrotna → jej gałęzie → wątroba → żż. wątrobowe → ż. główna dolna; odległości od serca liczone przez wątrobę
  const naj = id => (poId.get(id) || []).reduce((a, n) => (a < 0 || E[n].dl > E[a].dl ? n : a), -1), wr = (poId.get('z-wrotna') || []).find(n => !E[n].cz), wa = naj('z-watrobowe'); let wrotny = null;
  if (wr != null && wa >= 0) { const g = naj('z-wrotna--g-prawa'), g2 = naj('z-wrotna--g-lewa'); wrotny = { wrotna: wr, zyla: wa, gal: [g, g2].filter(n => n >= 0), miazsz: 46 }; const X = E[wa].d0 + E[wa].dl + wrotny.miazsz, d = X + (g >= 0 ? E[g].dl : 0) - E[wr].d0; wrotny.srodek = E[wa].d0 + E[wa].dl + wrotny.miazsz / 2; for (const e of E) if (e.kol === 2) e.d0 += d; }
  return { E, D, poId, kolej, wrotny, prog: dane.prog || 1, odd: !!(dane.b || dane.pk), sceny: dane.sc || {}, paczki: dane.paczki || [], dz: drzewoDz(D), nacz: dane.nacz || null, odk: dane.odk || null, glowne: new Map([...GLOWNE_P.map((id, i) => [id, 46 - i]), ...GLOWNE_O.map((id, i) => [id, 46 - i]), ...GLOWNE.map((id, i) => [id, 46 - i]), ...GLOWNE_Z.map((id, i) => [id, 46 - i])]) };
}
const drzewoDz = D => { const m = new Map(); for (const i in D) { const o = D[i].od; if (o) { if (!m.has(o)) m.set(o, []); m.get(o).push(i); } } return m; };
/** układ oddechowy: numery najbliższych potomków (id), którzy mają własny kształt; bezLat = bez łatek leżących na większej bryle */
export function potomkowie(A, id, wynik = [], gl = 0) { for (const c of A.dz.get(id) || []) if (A.poId.has(c)) wynik.push(...A.poId.get(c)); else if (gl < 12) potomkowie(A, c, wynik, gl + 1); return wynik; }
/** wypełnienie bryły po wczytaniu paczki: punkty zaczepienia podpisów (rozrzucone po powierzchni), kula, kierunki */
export function osadzBryle(e, ob, poz, nor) {
  const [v0, n] = ob.w, kr = Math.max(1, Math.floor(n / 420)), K = []; for (let i = v0; i < v0 + n; i += kr) K.push(i); const d = new Float32Array(K.length).fill(1e9), W = [], ile = Math.min(18, Math.max(5, Math.round(4 + ob.b[3] / 4))); let nast = 0, naj = -1; for (let i = 0; i < K.length; i++) { const j = 3 * K[i], r = Math.hypot(poz[j] - ob.b[0], poz[j + 1] - ob.b[1], poz[j + 2] - ob.b[2]); if (naj < 0 || r < naj) { naj = r; nast = i; } }
  for (let w = 0; w < ile && w < K.length; w++) { const a = 3 * K[nast]; W.push(K[nast]); let m = -1; for (let i = 0; i < K.length; i++) { const j = 3 * K[i], r = Math.hypot(poz[j] - poz[a], poz[j + 1] - poz[a + 1], poz[j + 2] - poz[a + 2]); if (r < d[i]) d[i] = r; if (d[i] > m) { m = d[i]; nast = i; } } }
  e.n = W.length; e.P = new Float32Array(3 * e.n); e.N = new Float32Array(3 * e.n); W.forEach((v, i) => { for (let k = 0; k < 3; k++) { e.P[3 * i + k] = poz[3 * v + k]; e.N[3 * i + k] = nor ? nor[(nor.length / poz.length * 3) * v + k] : 0; } }); e.r = new Float32Array(e.n).fill(.4); e.s = Float32Array.from({ length: e.n }, (_, i) => i); e.dl = Math.max(.01, e.n - 1); e.kon = e.dl; e.b = ob.b.slice(); e.pusta = false; e.rs = 1;
}
/** zespolenia bez własnej rury: z czego się składają i skąd na nie patrzeć */
export const KOLA = { 'kolo-tetnicze-mozgu': { nry: ['t-laczaca-przednia', 't-laczaca-tylna', 't-przednia-mozgu', 't-tylna-mozgu'], gal: ['t-podstawna', 't-szyjna-wewnetrzna', 't-srodkowa-mozgu'], widok: [0, -66], cel: [0, -100, 1493], mm: [104, 92] } };
/** sploty i zatoki leżące w linii pośrodkowej: zawsze w całości, bez podziału na stronę (ta sama lista w app3d.js) */
export const SRODKOWE = /^z-(sploty-kregowe|splot-(podstawny|odbytniczy|pecherzowy|sterczowy|maciczny|pochwowy|krzyzowy|tarczowy)|zatoki-miedzyjamiste|trzonow-kregow)/;
/** naczynie w linii środkowej, które powstaje z dwóch bocznych (t. podstawna z obu tt. kręgowych): numer drugiego, lustrzanego źródła albo -1; wyjątki naprawdę uchodzą tylko na lewo */
export function drugie(A, nr) { const e = A.E[nr], R = e && e.rod >= 0 ? A.E[e.rod] : null; if (!R || A.odd || e.str !== 'S' || R.str === 'S' || R.id === e.id || /^z-(krzyzowa-posrodkowa|tarczowe-najnizsze)$/.test(e.id)) return -1; let nb = -1; for (const n of A.poId.get(R.id) || []) { const x = A.E[n]; if (x.str !== R.str && x.str !== 'S' && (nb < 0 || Math.abs(x.dl - R.dl) < Math.abs(A.E[nb].dl - R.dl))) nb = n; } return nb; }
/** egzemplarze pary (id, strona); gdy strony brak – pośrodkowe, potem druga strona */
export function para(A, id, str, plec) {
  if (A.odd && !A.poId.has(id)) { let L = potomkowie(A, id); if (id === 'p-uklad-pokarmowy') L = L.filter(n => A.E[n].br && !A.E[n].lt && A.E[n].p < 2);       /* cały układ: same narządy, bez linii, łatek i modeli */ const S = q => L.filter(n => A.E[n].str === q); if (!L.length) return { str: str || 'S', nry: [] }; const q = S('L').length && S('P').length ? 'S' : S('S').length ? 'S' : S('L').length ? 'L' : 'P'; return { str: q, nry: L, grupa: true }; }       // pozycja zbiorcza: wszystkie części naraz
  const W = (KOLA[id] ? KOLA[id].nry : [id]).flatMap(i => (A.poId.get(i) || []).filter(n => !KOLA[id] || !A.E[n].cz)).filter(n => !A.E[n].plec || !plec || A.E[n].plec === plec), S = q => W.filter(n => A.E[n].str === q);
  if (!W.length) return { str: str || 'S', nry: [] }; if (KOLA[id] || SRODKOWE.test(id) || S('S').length) return { str: 'S', nry: W };       // naczynie pośrodkowe z bocznymi korzeniami (t. rdzeniowa przednia) wybieramy w całości
  for (const q of [str, 'S', 'L', 'P']) if (q) { const l = S(q); if (l.length) return { str: q, nry: l }; }
  return { str: 'S', nry: W };
}
/** droga od serca: [{nr, od: mm od serca na początku naczynia, do: mm na tym naczyniu, dokąd biegnie}]; naczynia układu wrotnego mają drogę przez wątrobę */
export function droga(A, nr) {
  if (A.wrotny && A.E[nr].kol === 2) { const W = A.wrotny, L = droga(A, W.zyla); let c = nr, kon = A.E[nr].dl; const M = []; while (c >= 0 && M.length < 30 && A.E[c].kol === 2) { M.unshift({ nr: c, od: A.E[c].d0, do: kon }); const e = A.E[c]; kon = e.rod >= 0 ? e.ul * A.E[e.rod].dl : 0; c = e.rod; } for (const g of W.gal) if (g !== nr) L.push({ nr: g, od: A.E[g].d0, do: A.E[g].dl, bok: true }); L.push(...M); L.razem = A.E[nr].d0 + A.E[nr].dl; L.wrotna = true; return L; }
  const L = []; let c = nr, kon = A.E[nr].dl;
  while (c >= 0 && L.length < 40) { L.unshift({ nr: c, od: 0, do: kon }); const e = A.E[c]; kon = e.rod >= 0 ? e.ul * A.E[e.rod].dl : 0; c = e.rod; }
  let d = 0; for (const q of L) { q.od = d; d += q.do; } L.razem = d; return L;
}
/** punkt osi w miejscu s [mm] → out[x,y,z,r] */
export const DOD = 1000;       // punkty zaczepienia dosiane w kadrze (odkryj.js, dosiej): numer punktu = DOD + i
export function punkt(e, s, out) {
  if (s >= DOD && e.dod) { const i = 3 * Math.min(e.dod.n - 1, Math.round(s) - DOD); out[0] = e.dod.P[i]; out[1] = e.dod.P[i + 1]; out[2] = e.dod.P[i + 2]; out[3] = .4; return out; }
  let a = 0, b = e.n - 1; s = ogr(s, 0, e.dl);
  while (b - a > 1) { const c = (a + b) >> 1; if (e.s[c] <= s) a = c; else b = c; }
  const t = (s - e.s[a]) / Math.max(1e-6, e.s[b] - e.s[a]), i = 3 * a, j = 3 * b;
  out[0] = e.P[i] + (e.P[j] - e.P[i]) * t; out[1] = e.P[i + 1] + (e.P[j + 1] - e.P[i + 1]) * t; out[2] = e.P[i + 2] + (e.P[j + 2] - e.P[i + 2]) * t; out[3] = e.r[a] + (e.r[b] - e.r[a]) * t; return out;
}
