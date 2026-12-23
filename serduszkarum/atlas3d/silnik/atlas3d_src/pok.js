// Układ pokarmowy na człowieku (te same mechanizmy co odd.js): paczki doczytywane okolicami, co widać bez wyboru, krycie narządów, unaczynienie narządu.
import { para, potomkowie, osadzBryle } from './dane.js';
import { KRYCIE_BAR } from './motyw.js';
const ogr = (x, a, b) => Math.min(b, Math.max(a, x));
/** przycisk okolicy → okolice drzewa, które do niej należą */
export const RODZINY = { usta: 'usta jezyk podniebienie zeby slinianki', gardlo: 'gardlo podniebienie', przelyk: 'przelyk', zoladek: 'zoladek', jelita: 'cienkie grube', watroba: 'watroba zolc trzustka sledziona', otrzewna: 'otrzewna', odbytnica: 'odbytnica' };
for (const k in RODZINY) RODZINY[k] = new Set(RODZINY[k].split(' '));
const REGION = { usta: 'usta', jezyk: 'usta', podniebienie: 'usta', gardlo: 'usta', zeby: 'zeby', slinianki: 'zeby', przelyk: 'zoladek', zoladek: 'zoladek', cienkie: 'zoladek', jelita: 'zoladek', grube: 'grube', odbytnica: 'grube', watroba: 'watroba', zolc: 'watroba', trzustka: 'watroba', sledziona: 'watroba', otrzewna: 'otrzewna' };
/** narząd układu → to samo w ciele podstawowym (znika, gdy wczyta się własna bryła) */
const DUBLE = [['p-zoladek', 'zoladek'], ['p-watroba', 'watroba'], ['p-pecherzyk-zolciowy', 'pecherzyk-zolciowy'], ['p-drogi-zolciowe', 'przewody-zolciowe'], ['p-trzustka', 'trzustka|przewod-trzustkowy'], ['p-sledziona', 'sledziona'], ['p-przelyk', 'przelyk'], ['p-dwunastnica', 'dwunastnica'], ['p-jelito-czcze', 'jelito-czcze'], ['p-jelito-krete', 'jelito-krete'], ['p-jelito-grube', 'okreznica|tasmy'], ['p-wyrostek-robaczkowy', 'wyrostek-robaczkowy'], ['p-odbytnica', 'odbytnica|zwieracz-odbytu'], ['p-zeby', 'zeby'], ['p-jezyk', 'jezyk'], ['p-slinianki', 'slinianka']];
/** okolica → sąsiednie odcinki tego samego przewodu */ const CIAG = { przelyk: /^p-(zoladek|gardlo)$/, zoladek: /^p-(przelyk|dwunastnica)$/, jelita: /^p-(zoladek|odbytnica)$/, watroba: /^p-(dwunastnica|zoladek)$/, odbytnica: /^p-(okreznica-esowata|okreznica|jelito-grube)$/ };
const PRZEWOD = new Set('usta jezyk podniebienie gardlo przelyk zoladek cienkie grube odbytnica'.split(' '));       // [gra]
const POWIETRZE = /^(jama|przewod|zatoka)$/, OTRZEWNA = /^(otrzewna|siec|krezka)$/, KORZEN = 'p-uklad-pokarmowy';
export const Pokarmowy = {
  /** czy okolica drzewa r należy do okolicy oglądanej o */
  wOkol(r, o) { return r === o || !!(this.A.k === 'p' && RODZINY[o] && RODZINY[o].has(r)); },
  okolicaP() { const o = this.okol; if (o && o !== 'calosc') return o; if (this.K.m < 1.7) return 'calosc'; const z = this.K.cel[2]; return z > 1432 ? 'usta' : z > 1365 ? 'gardlo' : z > 1160 ? 'przelyk' : z > 1040 ? 'zoladek' : z > 900 ? 'jelita' : 'odbytnica'; },
  /** paczki: od razu te, w których jest coś widocznego na całej postaci; pozostałe, gdy zbliżamy się do ich okolicy, coś z nich wybrano albo rozwinięto wszystko */
  async wczytajPok() {
    const A = this.A; if (!this.adresC || A.k !== 'p') return; if (!A.zost) { A.zost = A.paczki.slice(); A.bary = new Map(); A.teraz = new Set(); for (const e of A.E) if (e.br) { A.bary.set(e.br.ob + '|' + e.str, e.br.bar); if (e.p < 2 && !e.lt) A.teraz.add(e.br.pak); } } this.dubO(); if (A.laduje) return; A.laduje = true;
    while (A.zost.length && !this.koniec) { const n = this.nastPaczka(A); if (!n) break; A.zost.splice(A.zost.indexOf(n), 1); await this.paczkaB(A, n, A.bary); } A.laduje = false;
  },
  nastPaczka(A) {
    const c = this.czekaO, Z = A.zost; if (c) { const n = para(A, c[0], (c[1] || {}).str, this.pl).nry.find(q => A.E[q].br && A.E[q].pusta && Z.includes(A.E[q].br.pak)); if (n != null) return A.E[n].br.pak; } const ok = this.org ? null : this.okolicaP(), reg = [...new Set([ok, ...(RODZINY[ok] || [])].map(r => REGION[r]).filter(Boolean))].map(r => 'pok-' + r), blisko = Z.filter(n => reg.some(r => n === r || n.startsWith(r + '-')));       /* „Jelita” to dwie paczki: cienkie i grube, „Usta” – także zęby */ return blisko.find(n => A.teraz.has(n)) || Z.find(n => A.teraz.has(n)) || blisko[0] || (this.rozw ? Z[0] : null);
  },
  /** w ruchu: czy oglądana okolica albo wybór potrzebuje kolejnej paczki */
  dociagnij() { const A = this.A; if (A.k === 'p' && A.zost && A.zost.length && !A.laduje && this.nastPaczka(A)) this.wczytajPok(); },
  dubP(A = this.A) { const W = ['krezk']; const jest = id => (A.poId.get(id) || potomkowie(A, id)).some(n => A.E[n].br && !A.E[n].lt && !A.E[n].pusta); for (const [id, w] of DUBLE) if (jest(id)) W.push(w); this.C.dubO = new RegExp('^(' + W.join('|') + ')'); this.C.przelicz(); },
  /** co widać bez wyboru: narządy, przewody i mięśnie; otrzewna, krezki i sieci tylko w swojej okolicy; łatki, punkty, linie, światła, węzły, naczynia i nerwy po wybraniu */
  widacP(e) {
    if (this.rozw && !this.wyb) return !e.lt && (!this.okol || this.okol === 'calosc' || this.wOkol((this.A.D[e.id] || {}).r, this.okol)); if (e.lt || e.pier || (e.kol > 7 && e.kol < 12)) return false; const D = this.A.D[e.id] || {}, ok = this.okO; if (e.lin) return !this.wyb && ok === 'otrzewna' && D.r === 'otrzewna' && D.typ !== 'linia-or'; if (!e.br) return this.wyb || !this.okol || this.okol === 'calosc' || this.wOkol(D.r, ok); const b = e.br.bar;
    if (POWIETRZE.test(b) || b === 'wezel' || b === 'nerw' || b === 'obszar' || b === 'szklo') return false; if (OTRZEWNA.test(b)) return !this.wyb && ok === 'otrzewna'; if (this.wyb) return true; if (b === 'tluszcz' || b === 'wiezadlo' || b === 'blona' || b === 'sluzowka') return e.p < 2 || this.wOkol(D.r, ok); return true;
  },
  kryciaP() {
    const { A, rola } = this, odkW = this.odkW, jest = !!this.wyb, W = jest ? A.D[this.wyb.id] || {} : null, ogolny = jest && (W.od === KORZEN || (A.D[W.od] || {}).od === KORZEN), grZ = jest && this.wyb.grupa && this.wyb.nry.some(n => A.E[n].br && !A.E[n].lt), okP = !jest && this.okol && this.okol !== 'calosc' ? this.okol : null, tlo = K0 => (K0 >= 1 ? .10 : .03);
    for (const e of A.E) {
      if (!e.br || e.pusta) continue; const n = e.nr, r = rola[n], b = e.br.bar, naj = this.najN === n || (this.najZ && this.najZ.has(n)), zl = this.zlC[n], K0 = KRYCIE_BAR[b] || [1, 1]; let k = okP === 'otrzewna' && b === 'otrzewna' ? .23 : K0[0], bl = 0;       /* w swojej okolicy błona otrzewnej jest odrobinę wyraźniejsza */
      if (jest) k = r === 5 ? K0[1] : r === 4 || r === 3 ? (e.lt ? 0 : K0[0]) : r === 9 ? (e.lt ? 0 : this.scT ? K0[0] : ogolny ? .14 * Math.min(1, K0[0] * 1.2) : Math.min(K0[0], .55)) : this.scT && !e.lt ? (K0[0] >= 1 ? 1 : K0[0] * .3) : tlo(K0[0]);
      else if (okP && !this.wOkol((A.D[e.id] || {}).r, okP)) k = this.scT ? K0[0] : okP === 'otrzewna' ? Math.min(K0[0], .5) : !e.lt && CIAG[okP] && CIAG[okP].test(e.id) ? Math.min(K0[0], .28) : tlo(K0[0]) * 1.3;       /* dalszy ciąg tego samego przewodu widać jak przez mgłę – nic nie kończy się ucięte w pustce */
      if (e.lt && !((r === 5 && !grZ) || naj || zl)) k = 0; if (this.scT && r !== 5 && POWIETRZE.test(b)) k = 0; if (this.scU && this.scU.test(e.id) && (r !== 5 || this.scWl)) k = 0; if (this.scS && r !== 5 && this.scS.test(e.id)) k = Math.min(k, .18); if (this.scP && this.scP.has(e.br.ob) && !this.drugaStr(e.str)) k = Math.max(k, K0[0]);
      if (odkW && odkW.has(n)) { k = e.lt ? odkW.get(n) : Math.max(k, K0[0]); bl = e.lt ? .22 : 0; } if (naj || zl) { k = Math.max(k, e.lt ? .9 : Math.min(1, K0[1])); bl = .30; } if (r === 5) bl = e.br.sw === 1 && !this.wyb.grupa ? 1 : .16;       /* sw 1: część z tej samej tkanki co otoczenie świeci barwą wyróżnienia; 2: tylko na powierzchni przekroju */ if ((this.wzC[n] < .5 && !naj && !zl) || (r && this.drugaStr(e.str))) k = 0; this.C.celO(e.pk, e.ob, +k.toFixed(3), bl);
    }
    if (this.graP) this.kryciaGra();       // [gra]
    for (const p of this.C.paczki) if (p.odd === 'p') p.d.obiekty.forEach((o, i) => { if (!o.wpis) this.C.celO(p, i, this.scP && this.scP.has(o.id) && !this.drugaStr(o.str) ? 1 : 0); });
  },
  // [gra] ludzik nad modelem: przewód pokarmowy świeci, reszta narządów szklista; g = {cel: id | null} albo null (koniec). Tylko Brzuszek (silnik/wejscie_gry.js)
  graTryb(g) { if (!g && !this.graP) return; this.graP = g; this.graC = g && g.cel ? new Set([...(this.A.poId.get(g.cel) || []), ...potomkowie(this.A, g.cel)]) : null; if (this.A.k === 'p') { this.kryciaP(); this.rosnie = true; this.zadanie(); } },
  wPrzewodzie(e) { return PRZEWOD.has((this.A.D[e.id] || {}).r); },
  kryciaGra() { for (const e of this.A.E) { if (!e.br || e.pusta) continue; const b = e.br.bar, K0 = (KRYCIE_BAR[b] || [1, 1])[0], tr = PRZEWOD.has((this.A.D[e.id] || {}).r), ok = this.wzC[e.nr] >= .5 && !e.lt && !POWIETRZE.test(b) && b !== 'wezel' && b !== 'nerw' && b !== 'obszar' && b !== 'szklo' && !OTRZEWNA.test(b), cel = !!this.graC && this.graC.has(e.nr); this.C.celO(e.pk, e.ob, ok || (cel && !e.lt && !POWIETRZE.test(b)) ? (tr ? K0 : .07 * K0) : 0, cel ? .62 : tr ? .2 : 0); } },
  /** karta graficzna dla gry: atlas nie rysuje i oddaje bufory obrazu; geometria zostaje, więc powrót jest natychmiastowy. false po powrocie = kontekst przepadł, trzeba otworzyć od nowa */
  graSen(tak) { if (tak) { this.spij(true); this.graSp = true; clearTimeout(this.glT); this.glT = 0; this.R.setPixelRatio(1); this.R.setSize(2, 2, false); this.G.rozmiar(8, 8); this.gotGl = false; return true; } this.graSp = false; if (this.utr || this.R.getContext().isContextLost()) return false; this.dprM = 0; this.rozmiar(); this.spij(false); return true; },
  /** scena z polem jedna: dołożone części pokazują się tylko po wybranej stronie (np. warstwy policzka) */
  drugaStr(s) { const w = this.wyb; return !!(this.scJ && w && s !== 'S' && s !== (w.str === 'S' ? 'L' : w.str)); },
  /** sąsiad wybranego narządu nie dostaje kropki leżącej na tym narządzie (szklista wątroba przed żołądkiem wyglądałaby jak podpis żołądka) */
  naWybranym(p) { const w = this.wyb; if (this.A.k !== 'p' || !w || this.rola[p.n] !== 9) return false; const K = this.K, O = K.P, q = K.zEkranu(p.x, p.y, 1000), D = [q[0] - O[0], q[1] - O[1], q[2] - O[2]], l = Math.hypot(...D); for (let i = 0; i < 3; i++) D[i] /= l; for (const n of w.nry) { const e = this.A.E[n]; if (e.br && !e.lt && !e.pusta && e.pk.d.obiekty[e.ob].krO > .3 && this.promien(e, O, D, null)) return true; } return false; },
  /** czy bryły pozycji id są jeszcze w drodze (paczki doczytywane na żądanie) */
  czekaNa(id) { const A = this.zas.get('p') && this.zas.get('p').A; return !!A && para(A, id, null, this.pl).nry.some(n => A.E[n].br && A.E[n].pusta); },
  // ——— unaczynienie narządu ———
  /** Naczynia narządu id z układu u ('t' tętnice | 'z' żyły): narząd robi się szklisty, świecą tylko jego naczynia (o.ids w kolejności z książki) i ich droga do serca; kamera zostaje.
      o = {ids, str, dane, drzewo (potrzebne tylko za pierwszym razem)}; unaczynienie(null) – z powrotem narząd. Wybór naczynia działa jak w układzie naczyń (wybierz), wybierz(null) wraca do wszystkich naczyń narządu */
  async unaczynienie(id, u, o = {}) {
    if (!id) return this.zOrg(o); const nr = this.uNr = (this.uNr || 0) + 1; if (!this.zas.has(u)) { let d = await o.dane; if (typeof d === 'string') d = await (await fetch(d)).json(); d = await this.rozkoduj(d); if (this.koniec || nr !== this.uNr || !d || !Array.isArray(d.e)) return false; this.zbuduj(u, d, o.drzewo); }
    if (this.koniec || nr !== this.uNr || !this.zas.has('p')) return false; const A = this.zas.get('p').A, okol = (A.D[id] || {}).r, B = new Set(), dod = L => { for (const n of L) { const e = A.E[n]; if (e.br && (!e.lt || e.br.org)) B.add(n);       /* org: łatka, która pod naczyniami zastępuje narząd (wargi) */ else if (e.rb >= 0) B.add(e.rb); } }; dod(para(A, id, o.str, this.pl).nry); if (!B.size) dod(potomkowie(A, id)); for (let i = (A.D[id] || {}).od, k = 0; !B.size && i && i !== KORZEN && k < 6; i = (A.D[i] || {}).od, k++) { dod(A.poId.get(i) || []); if (!B.size) dod(potomkowie(A, i)); }       // łatka (np. zgięcie okrężnicy): pod naczyniami widać narząd, na którym leży
   
    if (this.rozkl) this.rozkladKoniec(); if (this.scOk) this.scenaOkolicy(null); this.koniecWejscia(); this.podswietl(null); if (this.obok) this.obok(null); this.wyb = null; this.czekaO = null; const stary = this.org && this.org.id === id;
    this.org = { id, u, str: o.str || 'S', A, B, zb: new Set(), wid: new Set(), dr: new Set(), kol: new Map((o.ids || []).map((i, k) => [i, k])), jest: i => !!this.org && this.org.idy.has(i), idy: new Set(), gal: new Set(o.gal || []), m0: this.K.m }; this.C.podNaczyniami('p'); this.wstaw(null, null, u); this.C.uklad(u, this.A.poId.has('pien-plucny'), this.A.poId.has('z-glowna-gorna')); this.C.scenaO('org:' + id + u, {}, 'S', okol);
    const E = this.A.E, g = this.org, st = g.str; let wrotne = false; for (const i of g.kol.keys()) for (const n of this.A.poId.get(i) || []) if (st === 'S' || E[n].str === 'S' || E[n].str === st) { g.zb.add(n); if (E[n].kol === 2) wrotne = true; }
    if (!g.zb.size) for (const i of g.kol.keys()) for (const n of this.A.poId.get(i) || []) g.zb.add(n); for (const n of g.zb) for (let c = E[n].rod, k = 0; c >= 0 && k < 60; c = E[c].rod, k++) if (!g.zb.has(c)) g.dr.add(c); if (wrotne && this.A.wrotny) for (const n of [...this.A.wrotny.gal, this.A.wrotny.zyla, ...this.A.poId.get('z-watrobowe') || []]) for (let c = n, k = 0; c >= 0 && k < 60; c = E[c].rod, k++) if (!g.zb.has(c)) g.dr.add(c);       // krew z żyły wrotnej płynie przez wątrobę do żż. wątrobowych i ż. głównej dolnej
    const lista = z => { const q = (o.gal || []).find(x => x[0] === z), W = new Set(); if (q) for (const c of q.slice(1).split(';')) { const [i, s, l] = c.split('|'), Z = new Set(l.split(',').map(Number)); for (const n of this.A.poId.get(i) || []) if (E[n].str === s && Z.has(E[n].cz || 0)) W.add(n); } return W; }; for (const n of lista('-')) { g.zb.delete(n); g.dr.delete(n); } g.blisko = lista('~'); for (const x of [...g.gal]) if (x[0] === '-' || x[0] === '~') g.gal.delete(x);       // przy narządzie tylko naczynia, które do niego dochodzą (nacz_ciecie.py); część gęstych tętniczek dopiero w zbliżeniu
    for (const n of [...g.zb, ...g.dr]) { g.wid.add(n); g.idy.add(E[n].id); } g.wrotne = wrotne; if (wrotne) for (const n of A.poId.get('p-watroba') || []) if (A.E[n].br && !A.E[n].lt && !B.has(n)) (g.tloB = g.tloB || new Set()).add(n);
    this.roleOrg(); this.kryciaOrg(); this.barwy(this.mNazwa, this.mNazwa, 0); this.progi(this.bez); if (!this.bez) this.wejscie = { t: 0, T: stary ? 900 : 1250 }; this.mOst = null; this.gotGl = false; this.napisy.wyczysc(); this.napisy.trzeba = true; this.brud = true; this.zadanie(); return true;
  },
  /** drobne gałązki (o.gal: gg. żołądkowe, tętniczki proste…) podpisujemy dopiero po przybliżeniu – chyba że narząd ma mało własnych naczyń */
  galazkiP() { const g = this.org; return g.kol.size - g.gal.size < 5 || this.K.m > g.m0 * 1.35; },
  /** powrót z naczyń do narządu: ten sam kadr, narząd znów pełny */
  wNarzadzie(id) { return !!this.org && this.org.idy.has(id); },
  zOrg({ str } = {}) { const g = this.org; if (!g) return false; this.uNr = (this.uNr || 0) + 1; if (this.rozkl) this.rozkladKoniec(); this.koniecWejscia(); this.wyb = null; this.podswietl(null); this.org = null; this.napisy.wyczysc(); this.wstaw(null, null, 'p'); this.C.podNaczyniami(null); this.C.uklad('p', false, false); this.C.scenaO(null); this.wczytajOdd(); this.barwy(this.mNazwa, this.mNazwa, 0); this.progi(this.bez); this.mOst = null; this.gotGl = false; this.napisy.trzeba = true; this.brud = true; this.wybierz(g.id, { str: str || (g.str === 'S' ? undefined : g.str), lot: false }); this.zadanie(); return true; },
  orgKoniec() { this.org = null; this.C.podNaczyniami(null); this.C.scenaO(null); this.rola.fill(0); },
  /** role bez wybranego naczynia: naczynia narządu w pełnej barwie, droga do serca przygaszona; krew płynie trzy razy i cichnie */
  roleOrg() {
    const g = this.org, E = this.A.E; this.rola.fill(0); for (const n of g.dr) this.rola[n] = 2; for (const n of g.zb) this.rola[n] = 4; let dal = 0; this.drogaZero(); for (const n of g.wid) { this.rury.ust(n, 1, 0, E[n].d0); this.rury.ust(n, 1, 1, E[n].dl); dal = Math.max(dal, E[n].d0 + E[n].dl); } this.rury.wyslij();
    this.imp = this.bez ? null : { t: -700, T: ogr(900 + dal * 1.15, 1400, 3000), razy: 3, dl: dal, blysk: this.ukl === 'z' ? [[/^przedsionek-prawy/, 0, 46], ...(g.wrotne ? [[/^p-watroba$/, this.A.wrotny.srodek, 80]] : [])] : null };
  },
  /** po wyborze naczynia: pozostałe naczynia narządu i ich droga widać obok, przygaszone */
  roleOrgW(nry) { const g = this.org, zb = new Set(nry); for (const n of g.wid) if (!this.rola[n] || (this.rola[n] === 8 && !zb.has(n))) this.rola[n] = g.zb.has(n) ? 10 : 2; },
  kryciaOrg() { const g = this.org; for (const e of g.A.E) { if (!e.br || e.pusta) continue; const b = e.br.bar, K0 = (KRYCIE_BAR[b] || [1, 1])[0], k = POWIETRZE.test(b) ? 0 : g.B.has(e.nr) ? .36 * Math.min(1, K0 * 1.3) : g.tloB && g.tloB.has(e.nr) ? .10 : 0; this.C.celO(e.pk, e.ob, +k.toFixed(3), g.B.has(e.nr) ? .22 : 0); } for (const p of this.C.paczki) if (p.odd === 'p') p.d.obiekty.forEach((o, i) => { if (!o.wpis) this.C.celO(p, i, 0); }); },
};
