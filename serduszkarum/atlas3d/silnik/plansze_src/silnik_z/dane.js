// Egzemplarze naczyń (tętnice, żyły): osie, drzewo, ważność i progi „wyrastania” (w krotnościach skali, przy której widać całego człowieka).
export const PNIE = new Set(`aorta-wstepujaca luk-aorty aorta-piersiowa aorta-brzuszna pien-ramienno-glowowy t-szyjna-wspolna t-szyjna-wspolna-prawa t-szyjna-zewnetrzna t-szyjna-wewnetrzna t-twarzowa t-skroniowa-powierzchowna t-kregowa
 t-podobojczykowa t-podobojczykowa-prawa t-pachowa t-ramienna t-gleboka-ramienia t-promieniowa t-lokciowa luk-dloniowy-powierzchowny tt-dloniowe-wspolne-palcow
 pien-trzewny t-sledzionowa t-watrobowa-wspolna t-krezkowa-gorna t-krezkowa-dolna t-nerkowa t-biodrowa-wspolna t-biodrowa-zewnetrzna t-biodrowa-wewnetrzna
 t-udowa t-gleboka-uda t-podkolanowa t-piszczelowa-przednia t-piszczelowa-tylna t-strzalkowa t-grzbietowa-stopy
 z-glowna-gorna z-glowna-dolna z-ramienno-glowowa-prawa z-ramienno-glowowa-lewa z-szyjna-wewnetrzna z-szyjna-wewnetrzna-prawa z-szyjna-zewnetrzna z-podobojczykowa z-podobojczykowa-prawa z-pachowa z-ramienne z-odpromieniowa z-odlokciowa z-posrodkowa-lokcia z-promieniowe z-lokciowe
 z-nieparzysta z-nieparzysta-krotka z-wrotna z-krezkowa-gorna z-krezkowa-dolna z-sledzionowa z-watrobowe z-nerkowa-prawa z-nerkowa-lewa z-biodrowa-wspolna z-biodrowa-wspolna-prawa z-biodrowa-zewnetrzna z-biodrowa-wewnetrzna
 z-udowa z-gleboka-uda z-podkolanowa z-odpiszczelowa z-odstrzalkowa z-piszczelowe-przednie z-piszczelowe-tylne z-luk-grzbietowy-stopy z-luk-grzbietowy-srodrecza z-twarzowa z-zazuchwowa z-zatoka-esowata z-zatoka-poprzeczna z-splyw-zatok z-zatoka-strzalkowa-gorna`.split(/\s+/));
// najważniejsze pnie na widoku całego człowieka: im wyżej na liście, tym pewniejszy podpis
const GLOWNE = `aorta-brzuszna t-udowa t-ramienna t-szyjna-wspolna t-szyjna-wspolna-prawa t-podobojczykowa t-podobojczykowa-prawa aorta-piersiowa luk-aorty t-promieniowa t-lokciowa t-pachowa t-podkolanowa t-piszczelowa-tylna t-piszczelowa-przednia t-biodrowa-wspolna t-biodrowa-zewnetrzna t-nerkowa t-krezkowa-gorna pien-ramienno-glowowy t-szyjna-zewnetrzna t-gleboka-uda t-biodrowa-wewnetrzna t-strzalkowa pien-trzewny t-krezkowa-dolna t-grzbietowa-stopy t-gleboka-ramienia`.split(/\s+/);
const GLOWNE_Z = `z-glowna-dolna z-udowa z-odpiszczelowa z-odpromieniowa z-szyjna-wewnetrzna z-glowna-gorna z-odlokciowa z-podobojczykowa z-wrotna z-pachowa z-ramienno-glowowa-lewa z-podkolanowa z-odstrzalkowa z-biodrowa-wspolna z-biodrowa-zewnetrzna z-nerkowa-lewa z-ramienno-glowowa-prawa z-krezkowa-gorna z-szyjna-zewnetrzna z-nieparzysta z-posrodkowa-lokcia z-ramienne z-piszczelowe-tylne z-piszczelowe-przednie z-zatoka-strzalkowa-gorna z-gleboka-uda z-sledzionowa z-watrobowe z-biodrowa-wewnetrzna z-krezkowa-dolna z-luk-grzbietowy-stopy z-twarzowa`.split(/\s+/);
// inna krew niż w reszcie układu: odtlenowana w pniu płucnym, utlenowana w żyłach płucnych (kolor drugi)
const INNA = /^(pien-plucny|tt?-plucn|z-plucn|zz-plucn)/;
// układ wrotny (trzeci odcień): ż. wrotna i wszystko, co do niej uchodzi; w jej gałęziach wątrobowych krew płynie od początku osi na obwód
const WROTNA = /^z-wrotna/, W_GLAB = /^z-wrotna--g-/, SPLOT = /^(splot|sploty|sieć|żylny splot|zatoki międzyjamiste)/;
const POZIOM = [[0, 0], [0, 0], [1.3, 2.4], [2.2, 5], [4.2, 11]];     // dopuszczalne progi dla ważności 1–4
const ogr = (x, a, b) => Math.min(b, Math.max(a, x));

export function przygotuj(dane, drzewo) {
  const D = drzewo || {}, wrotne = id => { for (let i = id, n = 0; i && n < 30; n++) { if (WROTNA.test(i)) return true; i = D[i] && D[i].od; } return false; }, E = dane.e.map((c, nr) => {
    const n = c.os.length / 3, P = new Float32Array(c.os.length), r = new Float32Array(n), s = new Float32Array(n), kr = c.r.length;
    for (let i = 0; i < P.length; i++) P[i] = c.os[i] / 20;
    for (let i = 0; i < n; i++) r[i] = Math.max(.2, (kr === n ? c.r[i] : c.r[Math.min(kr - 1, Math.round(i * (kr - 1) / Math.max(1, n - 1)))]) / 50);
    for (let i = 1; i < n; i++) s[i] = s[i - 1] + Math.hypot(P[3 * i] - P[3 * i - 3], P[3 * i + 1] - P[3 * i - 2], P[3 * i + 2] - P[3 * i - 1]);
    let sr = 0; for (const x of r) sr += x;
    return { nr, id: c.i, str: c.s || 'S', cz: c.cz || 0, rod: c.od ? c.od[0] : -1, ul: c.od ? c.od[1] : 0, n, P, r, s, dl: s[n - 1] || .01, rs: sr / n, dz: [], p: c.p || 0, widok: c.widok || null, plec: c.plec || null, wk: !!c.w_kosci, okol: (D[c.i] || {}).r || null, splot: SPLOT.test((D[c.i] || {}).n || ''), wst: W_GLAB.test(c.i), kol: c.kol || 0, ciag: false, kon: s[n - 1] || .01, m0: 0, m1: 0, gl: 0 };
  });
  for (const e of E) if (e.rod >= 0) { if (E[e.rod] && e.rod !== e.nr) E[e.rod].dz.push(e.nr); else e.rod = -1; }
  const kolej = [], byl = new Uint8Array(E.length);
  const idz = (nr, gl) => { if (byl[nr]) return; byl[nr] = 1; const e = E[nr]; e.gl = gl; kolej.push(nr); e.dz.sort((a, b) => E[a].ul - E[b].ul); for (const d of e.dz) idz(d, gl + 1); };
  for (const e of E) if (e.rod < 0) idz(e.nr, 0);
  for (const e of E) if (!byl[e.nr]) { e.rod = -1; idz(e.nr, 0); }
  for (const nr of kolej) {                                             // rodzic zawsze przed dzieckiem
    const e = E[nr], R = e.rod >= 0 ? E[e.rod] : null; if (INNA.test(e.id)) e.kol = 1; else if (wrotne(e.id)) e.kol = 2; else if (R && R.kol) e.kol = R.kol; const u = D[e.id] && D[e.id].u;
    if (R && e.ul > .965 && (u === 'dalej' || e.r[0] > R.r[R.n - 1] * .8)) { R.ciag = true; R.kon = Math.max(e.ul * R.dl, .5); }      // rodzic przechodzi w to naczynie: bez zwężonego końca
    if (e.p === 1 && (e.id === 't-jadrowa' || e.id === 't-jajnikowa')) e.p = 2;       // długa, ale cienka: nie na widoku całego człowieka
    if (!e.p) e.p = PNIE.has(e.id) ? 1 : 0;
    let m = 1.3 * Math.pow(2.05 / e.rs, 1.25) * ogr(Math.pow(80 / e.dl, .22), .8, 1.3);
    if (e.p) m = e.p === 1 ? 0 : ogr(m, ...POZIOM[Math.min(4, e.p)]); else { m = ogr(m, 1.35, 11); e.p = m < 2.2 ? 2 : m < 4.4 ? 3 : 4; }
    if (m > 1) m = m < 3.2 ? 1 + (m - 1) * .72 : m - .616;       // pierwsze gałęzie ruszają już przy lekkim przybliżeniu (ok. 1,2×), drobnica bez zmian
    if (e.p === 1 && R && R.m0 > 0) { m = R.m0; e.p = Math.max(2, R.p); }
    if (R && m > 0) { m *= 1 + .12 * e.ul; m = Math.max(m, R.m0 > 0 ? R.m0 * Math.pow(R.m1 / R.m0, .35 + .55 * e.ul) : 0); }   // gałąź rusza dopiero, gdy rodzic dorósł do miejsca jej odejścia; fala od początku ku końcowi
    e.d0 = R ? R.d0 + e.ul * R.dl : 0;
    e.m0 = m; e.m1 = m * 1.42; e.l0 = m > 0 ? Math.log(m) : -99; e.lk = 1 / Math.log(1.42);
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (let i = 0; i < e.P.length; i++) { const k = i % 3; if (e.P[i] < lo[k]) lo[k] = e.P[i]; if (e.P[i] > hi[k]) hi[k] = e.P[i]; }
    e.b = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2, Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2 + e.r[0]];
  }
  const poId = new Map(); for (const e of E) { if (!poId.has(e.id)) poId.set(e.id, []); poId.get(e.id).push(e.nr); }
  // krążenie wrotne: ż. wrotna → jej gałęzie → wątroba → żż. wątrobowe → ż. główna dolna; odległości od serca liczone przez wątrobę
  const naj = id => (poId.get(id) || []).reduce((a, n) => (a < 0 || E[n].dl > E[a].dl ? n : a), -1), wr = (poId.get('z-wrotna') || []).find(n => !E[n].cz), wa = naj('z-watrobowe'); let wrotny = null;
  if (wr != null && wa >= 0) { const g = naj('z-wrotna--g-prawa'), g2 = naj('z-wrotna--g-lewa'); wrotny = { wrotna: wr, zyla: wa, gal: [g, g2].filter(n => n >= 0), miazsz: 46 }; const X = E[wa].d0 + E[wa].dl + wrotny.miazsz, d = X + (g >= 0 ? E[g].dl : 0) - E[wr].d0; wrotny.srodek = E[wa].d0 + E[wa].dl + wrotny.miazsz / 2; for (const e of E) if (e.kol === 2) e.d0 += d; }
  return { E, D, poId, kolej, wrotny, glowne: new Map([...GLOWNE.map((id, i) => [id, 46 - i]), ...GLOWNE_Z.map((id, i) => [id, 46 - i])]) };
}
/** zespolenia bez własnej rury: z czego się składają i skąd na nie patrzeć */
export const KOLA = { 'kolo-tetnicze-mozgu': { nry: ['t-laczaca-przednia', 't-laczaca-tylna', 't-przednia-mozgu', 't-tylna-mozgu'], gal: ['t-podstawna', 't-szyjna-wewnetrzna', 't-srodkowa-mozgu'], widok: [0, -66], cel: [0, -100, 1493], mm: [104, 92] } };
/** sploty i zatoki leżące w linii pośrodkowej: zawsze w całości, bez podziału na stronę (ta sama lista w app3d.js) */
export const SRODKOWE = /^z-(sploty-kregowe|splot-(podstawny|odbytniczy|pecherzowy|sterczowy|maciczny|pochwowy|krzyzowy|tarczowy)|zatoki-miedzyjamiste|trzonow-kregow)/;
/** egzemplarze pary (id, strona); gdy strony brak – pośrodkowe, potem druga strona */
export function para(A, id, str, plec) {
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
export function punkt(e, s, out) {
  let a = 0, b = e.n - 1; s = ogr(s, 0, e.dl);
  while (b - a > 1) { const c = (a + b) >> 1; if (e.s[c] <= s) a = c; else b = c; }
  const t = (s - e.s[a]) / Math.max(1e-6, e.s[b] - e.s[a]), i = 3 * a, j = 3 * b;
  out[0] = e.P[i] + (e.P[j] - e.P[i]) * t; out[1] = e.P[i + 1] + (e.P[j + 1] - e.P[i + 1]) * t; out[2] = e.P[i + 2] + (e.P[j + 2] - e.P[i + 2]) * t; out[3] = e.r[a] + (e.r[b] - e.r[a]) * t; return out;
}
