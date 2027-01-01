// Odkrywanie przy zbliżaniu: na całej postaci tylko główne pnie, im bliżej, tym więcej gałęzi. Tu też decyzja, co z tła widać i jak mocno, oraz które paczki trzeba dociągnąć.
import { ogr, sm } from './kamera.js';
const LEKKIE = .3;                                                             // do takiego krycia szkło w tle rysuje się ze zgrubnego kształtu (czaszka, twarz, dawne mózgowie za nerwami)
const SKORUPY = { kora: 'szklo-kora', mozdzek: 'szklo-mozdzek', pien: 'szklo-pien' }, SZKIELET = { kora: 1, mozdzek: 1, pien: 1, 'szklo-kora': 1, 'szklo-mozdzek': 1, 'szklo-pien': 1 };                             // szklany zarys mózgowia – zawsze po obu stronach
const KOSTNE = ['kosc', 'czaszka', 'twarz', 'klatka', 'kregoslup', 'lopatka', 'obojczyk', 'kosci_reki', 'kosci_nogi'], KONCZYNY = { kosci_reki: 1, kosci_nogi: 1 }, jest = v => v != null && v !== 'brak' && v !== 0;

const MALA = 125;
export const Odkrywanie = {
  /** cele: ile z każdego odcinka ma być widać przy tym przybliżeniu i wyborze */
  przelicz(odRazu) {
    if (this.koniec || !this.K) return; const K = this.K, O = this.W.odkrywanie, E = this.D.E, lm = Math.log(Math.max(.01, K.m)); this.wezS = K.skala; this.celS = K.cel.slice();
    const [fw, fh] = K.wolne(K.marB), sk = K.skala / (Math.min(fw, fh) / 2), c = K.cel, urz = this.urz === 'telefon' ? O.telefon : this.urz === 'tablet' ? O.tablet : 1, prog = this.D.prog || (this.D.prog = new Float32Array(this.wz.length)); prog.fill(9);
    // próg w logarytmie przybliżenia; dalej od środka kadru – później, ale rodzic nigdy nie później niż jego gałąź
    if (!this.D.kolej || this.D.zmiana) { this.D.kolej = E.filter(Boolean).map(e => e.nr).sort((a, b) => E[b].D0 - E[a].D0); this.D.zmiana = false; }
    for (const n of this.D.kolej) { const e = E[n], m0 = O.progi[e.poziom] || 0; let w = m0 ? Math.log(m0 * urz) + ogr((Math.max(0, Math.hypot(e.b[0] - c[0], e.b[1] - c[1], e.b[2] - c[2]) - e.b[3] * .5) * sk - .7) * O.odSrodka, 0, .9) : -9; if (w < prog[n]) prog[n] = w; w = prog[n]; if (e.odN >= 0 && w < prog[e.odN]) prog[e.odN] = w; const wp = this.D.wpad[n]; if (wp) for (const q of wp) if (E[q].poziom <= e.poziom + 1 && w < prog[q]) prog[q] = w; }
    const dr = Math.log(O.dorasta), ok = this.zWidokiem(this.okolicaTeraz()); this.odjazd(ok); this.zlozWarstwy(); const zb = this.sk, lo = zb ? lm - Math.log(this.okM) : 0, po = ok && ok.poziom >= 3 ? { 1: 0, 2: 0, 3: 0, 4: ok.poziom > 3 ? 0 : O.wOkolicy[3] } : O.wOkolicy, zmysly = this.tryb !== 'uklad', bokL = !!(zb && ok && ok.bok === 'L');
    this.widBryl = q => (!zb ? q <= 1 : (po[q] || 0) <= 0 || lo > Math.log(po[q]) + dr * .5);
    for (const e of E) if (e) {
      const n = e.nr; let g = zmysly && e.S.tryb !== this.tryb ? 0 : prog[n] < -5 ? 1 : sm(prog[n], prog[n] + dr, lm);
      // okolica: jej własne struktury od razu, drobniejsze przy dalszym zbliżaniu; z reszty ciała zostają tylko główne pnie jako porcelanowe nici
      if (zb) { const p0 = po[e.poziom] || 0; g = zb.has(e.S.klucz) ? (p0 <= 0 ? 1 : sm(Math.log(p0), Math.log(p0) + dr, lo)) : e.poziom === 1 && !zmysly && !ok.podstawa && ok.tryb !== 'zmysly' ? 1 : 0; if (g) { const tn = this.tloNerwu(e.S); if (tn === 'brak') g = 0; } }
      if (this.wyb) { const rs = this.W.poWyborze.reszta; g = this.rola[n] ? (this.rola[n] === 3 && ok && ok.scisle && this.tloNerwu(e.S) === 'brak' ? 0 : 1) : rs === 'brak' ? 0 : rs === 'glowne' ? (e.poziom === 1 || (zb && zb.has(e.S.klucz)) ? g : 0) : g; }
      if (bokL && e.str === 'P' && !this.rola[n]) g = 0; if (this.tylkoPnie && e.poziom > this.tylkoPnie) g = 0; if (this.nerwyK && this.nerwyK.has(n)) g = Math.min(g, this.nerwyK.get(n)); this.wzC[n] = g; if (odRazu && this.wejF == null) { this.wz[n] = g; this.sN.ust(n, 0, g); }
    }
    this.lodWys = this.lodWys ? K.m > 1.9 : K.m > 2.2; this.tloCele(odRazu); this.dociagnij(); this.napisy.trzeba = true; this.glebia.nieaktualna();
  },
  okolicaTeraz() { return this.okol && this.D.spis && this.D.spis.okolice[this.okol]; },
  /** rozmiar kadru całej okolicy w mm, gdy jest mała (do MALA mm: błędnik, ucho, oko), inaczej 0. W małej okolicy wolno przybliżyć mocniej, a wybór struktury nie odsuwa kamery poza okolicę */
  malaOkolica() { const q = this.sk && this.okolicaTeraz(), r = q ? Math.max(q.szer || 0, q.wys || 0) : 0; return r > MALA ? 0 : r; },
  /** ile mm dokoła wybranej bryły musi się zmieścić w kadrze: 8, a w małej okolicy odpowiednio mniej */
  otoczenie() { const r = this.malaOkolica(); return r ? 8 * r / MALA : 8; },
  /** największe przybliżenie (px na mm) w małej okolicy: najmniejsza nazwana bryła daje się rozciągnąć na pół wysokości ekranu (błędnik, ucho, oko) – liczy się samo z brył.
   *  Duże okolice (kadr ponad 125 mm) i cała postać: 0, czyli granica jak dotąd. Wyjątek ręczny: pole okolicy pow = największe powiększenie względem całej postaci. */
  zblizenieMax(c, H) {
    const q = this.sk && this.okolicaTeraz(); if (!q) return 0; if (q.pow) return c * q.pow; if (!this.malaOkolica()) return 0;
    const klucz = this.okol + '|' + this.pakiB.length; if (!this.zbl || this.zbl.klucz !== klucz) this.zbl = { klucz, d: this.najmniejszaBryla() };
    return this.zbl.d ? .5 * H / this.zbl.d : 0;
  },
  /** najdłuższy wymiar najmniejszej nazwanej bryły tej okolicy w mm (nie mniej niż 1,5), 0 gdy bryły jeszcze nie przyszły */
  najmniejszaBryla() {
    const W = new Map(); for (const P of this.pakiB) for (const o of P.ob) { const B = o.B; if (!o.b || B.war === 'skora') continue; const k = this.brylaStruktura(B); if (!k || !this.sk.has(k)) continue;
      let w = W.get(B); if (!w) W.set(B, w = [1e9, -1e9, 1e9, -1e9, 1e9, -1e9]); for (let i = 0; i < 3; i++) { w[2 * i] = Math.min(w[2 * i], o.b[i] - o.b[3]); w[2 * i + 1] = Math.max(w[2 * i + 1], o.b[i] + o.b[3]); } }
    let d = Infinity; for (const w of W.values()) d = Math.min(d, Math.max(w[1] - w[0], w[3] - w[2], w[5] - w[4])); return d < Infinity ? Math.max(1.5, d) : 0;
  },
  /** kamera stoi tak daleko od okolicy, że bez wybranej struktury już by do niej nie należała */
  pozaKadrem(q = this.zWidokiem(this.okolicaTeraz())) { const K = this.K, d = Math.hypot(K.cel[0] - q.cel[0], K.cel[1] - q.cel[1], K.cel[2] - q.cel[2]), r = Math.max(q.szer, q.wys || q.szer); return d > r * .8 + 40 || K.m < this.okM * .5; },
  /** kto odjedzie od okolicy (oddali albo przesunie kadr daleko w bok), wraca do całej postaci bez pytania */
  odjazd(q) { if (!q || !this.sk || this.wyb || this.K.leci() || this.trzymaj) return; if (this.K.m < Math.min(1.3, this.okM * .5)) this.ustOkolice(null); else if (this.pozaKadrem(q)) this.ustOkolice(this.W.odkrywanie.samaOkolica ? this.okolicaPod(this.okol) : null); },
  /** po zatrzymaniu kamery: nad jaką okolicą stoi kadr całej postaci. Zbliżenie niczego samo nie otwiera – powłoka pokazuje tylko przycisk „Otwórz: …” (na.nadOkolica). samaOkolica: true przywraca dawne samoczynne wejście */
  nadKadrem() { const nad = !this.sk && !this.wyb && !this.K.leci() && this.K.m > 1.45 ? this.okolicaPod() : null; if (nad !== this.nadOk) { this.nadOk = nad; this.na.nadOkolica && this.na.nadOkolica(nad); } },
  spoczynek() { this.nadKadrem(); if (this.W.odkrywanie.samaOkolica && !this.okol && !this.wyb && this.K.m > this.W.odkrywanie.progi[2] * 1.1) { const n = this.okolicaPod(); if (n) { this.ustOkolice(n); this.przelicz(); } } },
  /** wid – tylko dla całej postaci: jej mapy skóry (widoki z cala_postac.py) działają jak okolica; bez wid cała postać to po prostu brak okolicy */
  ustOkolice(id, wid) {
    if (id === 'o-cala-postac' && !wid) { if (this.okol === id) return; id = null; } const q = id && this.D.spis && (this.D.spis.okolice || {})[id], n = q ? id : null; if (n === this.okol) return; this.okol = n; const kl = this.D.spis ? this.D.spis.st : [], klucz = i => (kl[i].cz != null ? kl[i].id + '#' + kl[i].cz : kl[i].id), mapy = n === 'o-cala-postac', wlasna = q && q.st; if (mapy) { this.glPrzed ??= this.gleb === 'skora' ? this.W.glebokoscStart : this.gleb; this.gleb = 'skora'; } else if (this.glPrzed) { this.gleb = this.glPrzed; this.glPrzed = null; }
    this.sk = wlasna ? new Set(q.st.map(klucz)) : null; this.wid = wlasna && q.widoki ? (mapy ? wid : q.widoki[0].id) : null; if (!wlasna || !q.widoki) this.ustCiecie(null); this.tlS = wlasna && q.tl ? new Set(q.tl.map(klucz)) : null; this.skG = wlasna && q.gr ? new Set(q.gr) : null; this.tbS = new Set(wlasna && q.tb ? q.tb.map(klucz) : []); this.tnS = new Set(wlasna && q.tn ? q.tn.map(klucz) : []); if (q) this.okM = Math.max(1, this.kadrOkolicy(q).skala / this.K.calosc());
    // okolica może mieć własną nić głębokości (np. kora → jądra → komory), rozsuwane warstwy i „okno” wokół nerwu
    this.zastap = wlasna ? new Set([...this.sk].flatMap(k => (this.D.st.get(k).bryly || []).filter(b => b.endsWith('-wlasna')).map(b => b.slice(0, -7)))) : null;
    const wl = !!(wlasna && q.glebokosc && q.glebokosc.length); if (wl || this.wlasneGl) { this.gleb = wl ? this.wezelStart(q.glebokosc) : this.glebOg || this.W.glebokoscStart; this.wlasneGl = wl; } this.oknoOk = !!(wlasna && q.okno); this.rozsuniecie = wlasna && q.rozsun && q.rozsunStart != null ? q.rozsunStart : 1; this.przesunBryly(); this.przygas(); this.napisy.trzeba = true; this.na.okolica && this.na.okolica(n, q || null);
  },
  kluczSt(n) { const s = this.D.spis.st[n]; return s.cz != null ? s.id + '#' + s.cz : s.id; },
  wezelStart(W) { return (W.find(w => w.start) || W[0]).id; },
  /** okolica, na której stoi środek kadru: w jej obrysie, a spośród kilku – najbliższa środkiem i wielkością temu, co widać */
  okolicaPod(bez) { const K = this.K, W = this.D.spis && this.D.spis.okolice; if (!W || K.m < 1.4) return null; const [w, h] = K.wolne(), sz = w / K.skala, wy = h / K.skala; let nb = null, nw = 1e9; for (const [id, q] of Object.entries(W)) { if (id === 'o-cala-postac' || id === bez || (q.podstawa && id !== (W['o-cala-postac'].warstwy || {}).mozg) || !(q.st || []).length || (q.tryb || 'uklad') !== this.tryb) continue; const S = q.szer, H = q.wys || S, dx = Math.min(Math.abs(q.cel[0] - K.cel[0]), Math.abs(-q.cel[0] - K.cel[0])), dz = Math.abs(q.cel[2] - K.cel[2]), poza = Math.max(0, dx - S * .5) / S + Math.max(0, dz - H * .5) / H, r = Math.log(Math.max(S / sz, H / wy)), v = poza * 4 + Math.hypot(dx / S, dz / H) * 1.4 + (r > 0 ? r * .6 : -r * .45); if (v < nw) { nw = v; nb = id; } } return nw < 2 ? nb : null; },
  /** co ma być porcelanową nicią: przy wyborze – wszystko poza drogą wybranego nerwu; w okolicy – to, co do niej nie należy albo tylko tędy przechodzi */
  przygas() { const w = !!this.wyb, sk = this.sk, tl = this.tlS; for (const e of this.D.E) if (e) this.przC[e.nr] = w ? 1 : sk && (!sk.has(e.S.klucz) || (tl && tl.has(e.S.klucz) && this.tloNerwu(e.S) !== 'pelny')) ? 1 : 0; },
  odjechal() { const a = this.celS, c = this.K.cel; return !a || Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]) * this.K.skala > 26; },
  /** co okolica, widok albo nić głębokości mówi wprost o własnej bryle: 'pelny', 'brak', liczba; null – nic */
  tloWlasnej(B) { const q = this.sk && this.okolicaTeraz(), N = this.nazwyBryly(B), tu = B.baza || !(q && q.podstawa) || this.widNazwa(B); for (const [t, wz] of this.pietra || []) { if (t['=' + B.id] != null) return t['=' + B.id]; if (t[B.id] != null) return t[B.id]; for (const S of N) if (t[S.id] != null) return t[S.id]; if (B.gr && t[B.gr] != null) return t[B.gr]; for (let i = wz.length - 1; i >= 0; i--) if ((tu || wz[i][0].source !== '^.*$') && (wz[i][0].test(B.id) || N.some(S => wz[i][0].test(S.id)))) return wz[i][1]; } return null; },
  /** krycie brył: warstwa, wyjątki okolicy i głębokości, a po wyborze – unerwiane mięśnie i struktura, która jest bryłą */
  tloCele(odRazu) {
    this.barwyWidoku(); const w = this.zlozWarstwy(), S = this.W.szklo, y = this.wyb, mi = y && y.miesnie, bry = y && y.bryly && y.bryly.size ? y.bryly : null, zmLod = this.lodOst !== this.lodWys, puste = this.tryb !== 'uklad' && !this.sk, q = this.sk && this.zWidokiem(this.okolicaTeraz()), bokL = !!(q && q.bok === 'L'), prawa = q && q.prawa, rys = q && q.ciecie ? this.naMiejscu() : false, zdj = !!this.zdjTeraz(); this.prawaS = typeof prawa === 'number'; this.lodOst = this.lodWys;
    // klucz z „=” na początku dotyczy samej bryły, gdy tak samo nazywa się nerw (nerw wzrokowy ze skrzyżowaniem)
    const wprost = B => { let v = w['=' + B.id] ?? w[B.k] ?? w[B.id]; if (v == null && B.wl) v = w[this.brylaStruktura(B)]; if (v == null) for (const [r, x] of this.wzory) if (r.test(B.id)) return x; return v; };
    // własne bryły: każda warstwa ustawień po kolei, od najważniejszej – nazwa bryły, struktury, grupy (kora, pien, komory…), wzór
    const wprostWl = B => this.tloWlasnej(B);
    // bryła z cudzego pliku, której okolica nie wymienia w tlo: przechodząca tędy – cień (.16), znana tylko z przekroju – ukryta
    const domyslnie = B => { B.tlem = false; if (!q || !q.podstawa || !(this.tbS.size + this.tnS.size)) return 'pelny'; const N = this.nazwyBryly(B).filter(S => !S.grupa && this.sk.has(S.klucz)); if (!N.length || N.some(S => !this.tbS.has(S.klucz) && !this.tnS.has(S.klucz))) return 'pelny'; if (N.every(S => this.tnS.has(S.klucz))) return 'brak'; B.tlem = true; return .16; };
    // pole zostan=: części jednej powierzchni (małżowina, klocek skóry) – po wybraniu takiej części reszta nie robi się szklana, tylko przygasa; trwaly=1: tak samo po wybraniu samego nerwu
    const wybB = bry && q && q.zostan ? [...bry].map(k => this.bl.get(k)).filter(B => B && !B.wid && this.wSwoim(B.id) && wprostWl(B) !== 'brak') : [], wzost = B => q.zostan.includes(B.id) || q.zostan.includes(B.gr), zost = !!(y && q && q.trwaly) || wybB.length > 0 && (!!q.naturalne || wybB.every(B => wzost(B) && (this.cechy[B.id]?.tw || wprostWl(B) === 'pelny')));
    const pp = q && q.podstawa && this.pakPodstawy(), czekaPodstawa = !!pp && !this.gotowe.has(pp) && (this.D.spis.paczki[pp].id || []).some(id => this.potrzebna(id, pp));
    this.zamkniety = zost; const mv = this.wMies(); const szklo = !!(q && q.wybSzklo), zas = this.zaslon; for (const B of this.bl.values()) {
      B.zas = 0; const wl = B.wl ? wprostWl(B) : wprost(B), swoj = mi && mi.has(B.k), sam = bry && bry.has(B.k); B.osobno = B.war !== 'skora' && (B.wl || wl != null); let s = wl ?? w[B.war] ?? (KONCZYNY[B.war] ? w.kosc : null) ?? 'brak', pr = 0;
      if (!B.wl && this.zastap && this.zastap.has(B.id)) s = 'brak'; if (!B.wl && B.war === 'mozg' && q && q.podstawa) s = czekaPodstawa ? .3 : 'brak';      // w okolicy mózgowia dawne mózgowie ustępuje wspólnej podstawie; zastępuje ją tylko wtedy, gdy widok jej potrzebuje i właśnie się wczytuje
      // własne bryły okolicy (jądra, drogi, narządy zmysłów) widać tylko w niej i dopiero od swojego poziomu; ustawienie całej warstwy (np. mozg: 'brak') ich nie dotyczy, tylko podane wprost: nazwa bryły, struktury albo wzór
      const wid = B.wl && this.sk && this.widBryl ? this.widNazwa(B) || !!(q && q.tryb === 'zmysly' && wl != null && !this.nazwyBryly(B).length) || !!(q && q.naturalne && w[B.id] != null) : false;          // w okolicach zmysłów także bryła bez nazwy (tło preparatu), gdy okolica poda ją wprost w tlo
      if (B.wid) s = rys && B.wid[0] === this.okol && B.wid[1] === this.wid ? 'pelny' : 'brak';                              // pole na przekroju: tylko w swoim widoku, gdy płaszczyzna jest na miejscu
      else if (B.baza) s = !this.sk ? 'brak' : wl ?? (wid ? domyslnie(B) : 'brak');                                             // wspólna podstawa mózgowia: tam, gdzie okolica ją wskaże albo ma tę strukturę na liście
      else if (B.wl) { const st = this.D.st.get(this.brylaStruktura(B)); if (!st || st.poziom > 1 || (q && q.podstawa) || (this.cechy[B.id] || {}).dom) s = wid ? wl ?? domyslnie(B) : 'brak'; else if (!B.wspolna && !wid && w[B.id] == null) s = 'brak'; }      // poza swoją okolicą bez pytania widać tylko bryły wspólne: rdzeń kręgowy i korzenie nerwów; wycinki móżdżku, pnia i nerwów, raz wczytane, nie zostają na postaci ani w innych okolicach
      const tw = (this.cechy[B.id] || {}).tw, twJest = tw && this.wSwoim(B.id); if (tw) s = twJest ? wl ?? 'pelny' : 'brak';                                            // bryła przypisana do widoku (pole tylko=): poza nim jej nie ma
      if (prawa != null && B.str === 'P' && B.wl && !B.wid && !SZKIELET[B.gr] && s !== 'brak' && !(bry && bry.has(B.k))) s = prawa === 'brak' ? 'brak' : Math.min(s === 'pelny' ? 1 : +s || 0, prawa);     // jądra po prawej tylko w zarysie: obraz nie układa się w maskę
      if (y && B.wid) pr = sam ? 0 : 1; else if (y && q && q.ciecie && B.wl) pr = sam ? 0 : .9; else if (tw && !twJest) pr = 0; else if (zost && B.wl) { if (sam && q.trwaly) s = 'pelny'; pr = sam ? 0 : q.trwaly && B.mat === 'miesien-tk' ? .25 : 1; if (!sam && s === 'pelny') { B.zas = 1; if (zas && zas.has(B.k)) s = .22; } const wi = !sam && this.wybTlo(q); if (wi && wi.gr === B.gr && s !== 'brak') s = wi.inne; } else if (y && mv && B.war === 'miesien') { pr = sam ? 0 : 1; const wi = this.wybTlo(q); if (!sam && s !== 'brak' && wi && wi.inne != null) s = wi.inne; } else if (y) {
        if (sam) s = 'pelny'; else if (swoj) s = B.war === 'miesien' ? this.wybM ?? this.W.poWyborze.miesnie : 'pelny'; else if (B.war === 'miesien') { s = wl != null ? wl : 'brak'; pr = 1; }
        else if (B.war !== 'skora') {
          // reszta modelu przygasa, ale zostaje pełna; przejrzyste robi się tylko to, co zasłania wybraną strukturę (zaslony.js). Pole wybSzklo=1: po staremu, cała reszta jako szkło
          const cos = (bry || (q && q.podstawa) || (this.wNatP && this.sk && KOSTNE.includes(B.war))) && s !== 'brak', mozg = B.war === 'mozg' && !B.wl; pr = 1; if (cos && (szklo || !this.sk) && (B.wl || mozg)) s = B.wl ? Math.min(s === 'pelny' ? 1 : +s || 0, B.baza && SZKIELET[B.gr] ? .12 : .2) : Math.min(S.domyslne.mozg, s === 'pelny' || s === 'duch' ? 1 : s); else if (mozg && s === 'pelny' && y.czaszkowy) s = S.domyslne.mozg;
          else if (cos && s === 'pelny') { B.zas = B.wl && SZKIELET[B.gr] ? 2 : 1; if (zas && zas.has(B.k)) s = B.zas === 2 ? .14 : .22; }
        }
      } else if (B.str === 'P' && this.W.jednaStrona.includes(B.war) && wl == null) s = 'brak';
      if (bokL && B.str === 'P' && B.war !== 'skora' && (B.war !== 'mozg' || B.wl) && !swoj && !sam) s = 'brak'; if (puste) s = B.war === 'skora' ? 1.5 : 'brak';
      const sz = s === 'duch' ? S.domyslne[B.war] ?? .3 : B.war === 'skora' && s === 'pelny' ? 1 : +s || 0, pel = B.war !== 'skora' && (s === 'pelny' || sz >= .995); B.kpC = pel ? 1 : 0; B.kdC = pel || s === 'brak' ? 0 : sz * (B.war === 'skora' && y ? .5 / Math.max(.5, w.skora || 1) : 1); B.wC = y && sam && (B.wid ? zdj : B.mat === 'pole' || (mv && B.war === 'miesien')) ? 1 : y && sam && q && q.moje === 2 && B.wl ? (this.cienka(B) ? 1 : .8) : y && sam && !B.wid && B.wl && (B.mat === 'tkanka' || this.wTk) ? .5 : 0;                    // długi preparat: reszta tylko przygasa, więc wybrana tkanka dostaje lekki odcień (opona twarda ginęła wśród kości)
      B.pC = pr;
      const lekka = !B.wl && B.war !== 'skora' && !B.kpC && B.kdC <= LEKKIE; if (lekka !== !!B.lekka) { B.lekka = lekka; if (B.lod[1]) B.zmLod = true; }
      if (zmLod && B.lod[1]) B.zmLod = true; if (odRazu) { B.kp = B.kpC; B.kd = B.kdC; B.w = B.wC; B.p = pr; B.zmLod = true; }
    }
    if (y && q && q.podstawa && !q.ciecie) this.lekkieSzklo(odRazu); this.mapaCel(odRazu);
  },
  /** po wyborze półkule, móżdżek i pień są tylko bladym tłem: zamiast pełnych brył podstawy rysuje się ich gładka, kilkanaście razy lżejsza skorupa (szklo-kora, szklo-mozdzek, szklo-pien) o tym samym kryciu */
  lekkieSzklo(odRazu) {
    const G = new Map(); for (const B of this.bl.values()) if (B.baza && SKORUPY[B.gr]) { const k = SKORUPY[B.gr] + '|' + (B.gr === 'kora' ? B.str : 'S'); let g = G.get(k); if (!g) G.set(k, g = [0, []]); g[0]++; if (!B.kpC && B.kdC > 0 && B.kdC <= .25) g[1].push(B); }
    for (const [k, [n, L]] of G) { const s = this.bl.get(k); if (!s || L.length < n * .6) continue; s.kdC = Math.max(s.kdC, ...L.map(B => B.kdC)); s.osobno = true; for (const B of L) B.kdC = 0; if (odRazu) for (const B of [s, ...L]) { B.kd = B.kdC; B.zmLod = true; } }
  },
  /** cienki pręcik (droga i słup we wnętrzu rdzenia, korzeń): po wyborze sam lekki odcień ginie wśród sąsiednich barwnych pręcików, więc dostaje pełne złoto */
  cienka(B) { return (B.cienka ??= (p => [0, 1, 2].map(k => p[k + 3] - p[k]).sort((a, b) => a - b)[1] < 11)(this.pudlo(B))); },
  /** paczki potrzebne przy tym, co teraz widać: dokładniejsze kości, mięśnie, narządy, drobne nerwy okolicy */
  dociagnij(cel, mC) {
    const sp = this.D.spis; if (!sp || !this.gotoweWejscie()) return; const K = this.K, wT = this.wT; if (!cel && !K.leci() && (K.pal.size || K.wRuchu())) { this.dociag = true; return; } this.dociag = false; const m = mC || K.m, c = cel || K.cel, chce = [];     // w trakcie gestu nic nie wczytujemy (rozpakowanie zatrzymałoby obraz); przy locie – od razu to, co będzie potrzebne na miejscu
    for (const [n, p] of Object.entries(sp.paczki)) {
      if (this.gotowe.has(n) || this.wToku.has(n)) continue; if (p.tryb && p.tryb !== this.tryb) continue; const wid = cel || !p.b || K.wKadrze(p.b), blisko = !p.b || Math.hypot(p.b[0] * (p.lustro && c[0] < 0 ? -1 : 1) - c[0], p.b[1] - c[1], p.b[2] - c[2]) < p.b[3] + 160 / Math.max(.4, m / 3);
      if (p.typ === 'nerwy') { if (m > (p.od || 1.5) && wid && blisko) chce.push([n, 1]); continue; }
      if (p.typ === 'zdjecie') { if (this.sk && p.ok === this.okol && !(this.zdjZle && this.zdjZle.has(n))) chce.push([n, (this.widokTeraz() || {}).zdj === n || this.okolicaTeraz().obraz === n ? -1 : 3]); continue; }                     // zdjęcia przekrojów: najpierw to, na które się patrzy
      if (p.wlasne) { if (this.sk && (p.id || []).some(id => this.potrzebna(id, n))) chce.push([n, /^bryly-mozgowie/.test(n) ? 0 : 1]); continue; }                 // własne bryły: zawsze w swojej okolicy, bez względu na to, jak ustawiona jest ich warstwa
      if (this.sk && this.okolicaTeraz().podstawa && (p.war || []).includes('mozg')) continue;
      const wid_ = p.lod && this.sk ? v => jest(v) && !(+v <= LEKKIE) : jest, war = (p.war || []).some(w => (w === 'kosc' ? KOSTNE.some(x => wid_(wT[x])) : wid_(wT[w]))) || (this.wyb && this.wyb.pakMiesni && this.wyb.pakMiesni.has(n)) || (p.id || []).some(id => wid_(wT[id]));           // paczka dokładnych kształtów (lod): zbędna, gdy cała jej treść jest w okolicy bladym szkłem
      if (war && (p.od ? (m > p.od && wid && blisko) || (this.sk && (p.id || []).some(id => this.sk.has(id))) : !p.lod || (m > 1.75 && wid && blisko))) chce.push([n, p.lod || p.od ? 2 : 0]);
    }
    chce.sort((a, b) => a[1] - b[1]); for (const [n] of chce.slice(0, 2)) this.wczytaj(n).then(() => this.dociagnij(cel, mC), () => {});
  },
  /** czy bryła ma nazwę, którą na tym powiększeniu już widać: własną albo całości, do której należy (głowa jądra ogoniastego jest na wejściu częścią jądra ogoniastego) */
  widNazwa(B) { const N = this.nazwyBryly(B); return N.some(S => !S.grupa && this.sk.has(S.klucz)) && N.some(S => (S.grupa ? this.skG && this.skG.has(S.klucz) : this.sk.has(S.klucz)) && this.widBryl(S.poziom)); },
  /** bryła z polem tylko=[widoki] (mapa skóry, mięśnie według nerwów, obręcze przejść) istnieje wyłącznie w tych widokach swojej okolicy: gdzie indziej jej nie ma, nie wczytuje się i nie liczy przy wyborze nerwu */
  wSwoim(id, w) { const t = (this.cechy[id] || {}).tw; return !t || (!!this.sk && this.okol === t[0] && t[1].includes(w ? w.id : this.wid || (this.widokTeraz() || {}).id)); },
  /** pole widoku wybInne={nerw: {inne: krycie pozostałych mięśni, tlo: {…}}}: co po wybraniu tego nerwu odsłonić, żeby było widać jego głębokie mięśnie */
  wybTlo(q) { return (q && q.wybInne && this.wyb && q.wybInne[this.wyb.klucz]) || null; },
  /** krycie nerwu albo drogi podane wprost w tle okolicy, widoku lub węzła głębokości: 'pelny', 'brak' albo nic */
  tloNerwu(S) { for (const [t, wz] of this.pietra || []) { if (t[S.id] != null) return t[S.id]; for (let i = wz.length - 1; i >= 0; i--) if (wz[i][0].test(S.id)) return wz[i][1]; } return null; },
  /** czy własna bryła jest teraz potrzebna: ma pokazywaną strukturę, jest polem przekroju tej okolicy albo ktoś ją wskazał w tle */
  potrzebna(id, n) { const c = this.cechy[id] || {}, w = this.wT; if (c.wid) return c.wid[0] === this.okol; if (c.tw) return this.wSwoim(id); const N = this.nazwyBryly({ id }), wl = w['=' + id] ?? w[id] ?? N.map(S => w[S.id]).find(x => x != null) ?? w[c.gr]; if (wl === 'brak') return false; const q = this.okolicaTeraz(), tu = N.filter(S => S.klucz && this.sk.has(S.klucz));
    // ta sama miara co w tloCele(): bryła bez nazwy z listy okolicy pokaże się tylko wskazana wprost, więc samo podobieństwo nazwy grupy do warstwy („skora”) albo cień z cudzego przekroju nie ściąga paczki
    if (tu.length) return wl != null || !q.podstawa || q.tryb === 'zmysly' || !tu.every(S => !S.grupa && this.tnS.has(S.klucz)); return wl != null && (w['=' + id] != null || w[id] != null || /^bryly-mozgowie/.test(n || '') || q.tryb === 'zmysly'); },
  gotoweWejscie() { return this.D.spis.wejscie.every(n => this.gotowe.has(n)); },

  // ——— wejście: impuls rozchodzi się od mózgowia i rdzenia, nerwy wyrastają ku obwodowi ———
  krokWejscia(dt) { const w = this.wejscie; if (!w) return false; w.t += dt; const x = Math.min(1, w.t / w.T); this.wejF = (1 - Math.pow(1 - x, 1.8)) * 1500; if (x >= 1) this.koniecWejscia(); return true; },
  wzW(e) { const f = this.wejF, g = ogr((f - e.D0) / Math.max(1, e.dl), 0, 1), W = this.wejB || (this.wejB = new Float32Array(this.wz.length)); W[e.nr] = Math.min(this.wzC[e.nr], g * (this.wzC[e.nr] > .5 ? 1 : 0)); return W; },
  koniecWejscia() { if (this.wejscie) { this.wejscie = null; this.wejF = null; this.napisy.trzeba = true; this.brud = true; this.zadanie(); } },
};
