// WIDOKI OKOLICY: kilka nazwanych spojrzeń na tę samą okolicę (z boku, z góry, przekrój czołowy…), wybieranych jednym dotknięciem.
// Widok to kilka wierszy danych w pliku okolicy (O.widok, O.przekroj – BRIEF_OKOLICA.md): ustawienie kamery, to, co odsłonięte, własny zestaw podpisów i ewentualnie płaszczyzna cięcia.
// Pole kadry={węzeł nici głębokości: {cel, szer, wys, az, el, tel, pion, pod, tlo}} – nić prowadzi wtedy kamerę (cały przebieg drogi, samo skrzyżowanie…); widać tylko węzły, które widok wymienia.
// Wszystko, czego widok nie podaje, bierze się z okolicy. Pierwszy na liście jest widok podstawowy.
import { ogr } from './kamera.js';

export const Widoki = {
  /** widoki bieżącej okolicy (pusta lista = okolica ma jedno spojrzenie) */
  widokiOkolicy() { const q = this.sk && this.okolicaTeraz(); return !q || !q.widoki ? [] : this.okol === 'o-cala-postac' ? q.widoki.filter(w => w.id !== 'calosc') : q.widoki; },
  /** mięśnie według nerwów (pole widoku miesnieN={nerw: [bryły postaci]}): w takim widoku mięsień należy do swojego nerwu – dotknięty wybiera nerw, a wybrany nerw rozjaśnia swoje mięśnie. {naN: bryła → nerw, nM: nerw → bryły} albo null */
  wMies() { const w = this.sk && this.widokTeraz(), M = w && w.miesnieN; if (!M) return null; if (this.mies_ && this.mies_.M === M) return this.mies_; const naN = new Map(); for (const [n, L] of Object.entries(M)) for (const b of L) naN.set(b, n); return (this.mies_ = { M, naN, nM: new Map(Object.entries(M)) }); },
  /** mapa skóry całej postaci, na której jest struktura nieobecna gdzie indziej (dermatom, linia graniczna): identyfikator widoku albo null */
  mapaCala(L) { const q = this.D.spis.okolice['o-cala-postac']; if (!q || !q.widoki || !L.length) return null; const w = S => (S.nry.L.length + S.nry.P.length + S.nry.S.length || S.p || !(S.bryly || []).length ? null : S.bryly.map(b => (this.cechy[b] || {}).tw).every(t => t && t[0] === 'o-cala-postac') ? this.cechy[S.bryly[0]].tw[1][0] : null), v = L.map(w); return v.every(Boolean) ? v[0] : null; },
  /** bieżący widok albo null */
  widokTeraz() { const W = this.widokiOkolicy(); return W.find(w => w.id === this.wid) || W[0] || null; },
  /** pole okolicy z nałożonym widokiem: kadr, strona napisów, poziom… (kadr na telefon i na ekran pionowy z okolicy nie obowiązuje, gdy widok ma własny) */
  zWidokiem(q, w = q && this.okol && q === this.okolicaTeraz() ? this.widokTeraz() : null) { if (!w) return q; const kd = w.kadry && w.kadry[this.gleb]; if (kd) w = kd.cel ? { ...w, tel: null, pion: null, niski: null, ...kd } : { ...w, ...kd }; const wl = w.cel || w.szer || w.az != null; return { ...q, ...w, tlo: q.tlo, n: q.n, pod: w.pod || q.pod, st: q.st, tel: w.tel || (wl ? null : q.tel), pion: w.pion || (wl ? null : q.pion), niski: w.niski || (wl ? null : q.niski) }; },
  /** przejście do widoku: kamera leci, warstwy przenikają się, płaszczyzna cięcia wsuwa się w bryły. o: {czas: ms, 0 – od razu; lot: false – bez ruchu kamery} */
  ustWidok(id, o = {}) {
    const q = this.sk && this.okolicaTeraz(), W = this.widokiOkolicy(), w = W.find(x => x.id === id) || W[0]; if (!q || !w) return Promise.resolve(false); const zmiana = this.wid !== w.id; this.wid = w.id; if (w.kadry && !this.wezlyGl().some(g => g.id === this.gleb)) this.gleb = this.wezelStart(this.wezlyGl()); else this.naprawGl(); const k = this.kadrOkolicy(q); this.okM = Math.max(1, k.skala / this.K.calosc());
    if (w.gleb && this.wezlyGl().some(g => g.id === w.gleb)) this.gleb = w.gleb; else if (zmiana && w.gleb === undefined && this.wlasneGl && !w.kadry) this.gleb = this.wezelStart(this.wezlyGl()); if (q.rozsun) { this.rozsuniecie = w.rozsun ?? q.rozsunStart ?? 0; this.przesunBryly(); this.na.rozsun && this.na.rozsun(this.rozsuniecie); }
    if (zmiana && !o.wybor && this.wyb && ![...this.wyb.L, ...(this.wyb.grupa ? [this.wyb.grupa] : [])].some(S => this.widacS(S))) this.wybierz(null, { skad: 'widok' });
    if (zmiana && this.wyb && o.skad === 'pasek' && this.pozaWidokiem(w)) this.wybierz(null, { skad: 'karta' }); this.napisy.kolK = null; this.ustCiecie(w.ciecie || null, o.lot === false); this.trzymaj = true; this.zlozWarstwy(); this.dociagnij(k.cel, k.skala / this.K.calosc()); const l = o.lot === false ? (this.przelicz(true), Promise.resolve(true)) : this.K.lec(k, o.czas ?? this.W.ruch.lot); this.przelicz(); this.trzymaj = false; this.glebia.nieaktualna(); this.na.widok && this.na.widok(w); this.zadanie(); return l;
  },
  /** czy wybranej struktury nie ma w tym widoku: pole skóry z innej mapy albo – w widoku z prawdziwej tkanki, który wprost wymienia, co pokazuje – nerw spoza listy */
  pozaWidokiem(w) {
    const L = this.wyb.L, t = w.tlo || {}, wz = Object.keys(t).filter(k => k.includes('*') && k !== '*').map(k => [new RegExp('^' + k.replace(/\*/g, '.*') + '$'), t[k]]), jest = S => { const v = t[S.id] ?? (wz.filter(q => q[0].test(S.id)).pop() || [])[1]; return v != null && v !== 'brak'; };
    if (!L.some(s => s.p || s.nry.L.length || s.nry.P.length || s.nry.S.length || (s.bryly || []).some(b => this.wSwoim(b, w)))) return true; return !!(w.naturalne || w.przez) && t['*'] === 'brak' && !L.some(S => jest(S) || (S.bryly || []).some(b => (this.cechy[b] || {}).tw && this.wSwoim(b, w))) && !(w.miesnieN && L.some(S => w.miesnieN[S.id])) && !(w.miesnieN && this.wyb.grupa && w.miesnieN[this.wyb.grupa.id]);
  },
  /** barwa nadana bryle przez widok (pole barwy=: pola kory, płaty móżdżku): po nazwie bryły, struktury, nazwy zbiorczej albo grupy */
  barwaWidoku(o) { const W = this.wBar, B = o.B || this.bl.get(o.id + '|' + o.str); return W[o.id] || (B && (this.nazwyBryly(B).map(S => W[S.id]).find(Boolean) || W[B.gr])) || null; },
  barwyWidoku() { const w = this.sk && this.widokTeraz(), q = this.sk && this.okolicaTeraz(), b = (w && w.barwy) || null, nB = (w && w.nerwyB) || null; this.wPrzez = (w && w.przez) || 0; if (nB !== (this.wNerB || null)) { this.wNerB = nB; for (const e of this.D.E) if (e) this.kolorOdcinka(e); this.brud = true; } const tk = !!((w && w.tkanka) ?? (q && q.tkanka)), nat = !!(w && w.naturalne), natP = this.W.natura.wlaczona && (q ? this.W.natura.gdzie.includes(this.okol) : this.tryb === 'uklad'); if (b === (this.wBar || null) && tk === !!this.wTk && nat === !!this.wNat && natP === !!this.wNatP) return; this.wBar = b; this.wTk = tk; this.wNat = nat; this.wNatP = natP; for (const B of this.bl.values()) for (const o of B.lod) if (o) this.stanBryly(o); this.brud = true; },
  /** czy strukturę widać w bieżącym widoku: ma bryłę trójwymiarową, nerw, miejsce – albo pole na tym przekroju; na przekroju liczy się też bryła, której płaszczyzna nie tnie (pole cale: cały rdzeń w przeciętym kręgosłupie), gdy widok ją pokazuje */
  widacS(S, w = this.widokTeraz()) { if (this.ukryteW(S, w)) return false; const q0 = this.sk && this.okolicaTeraz(); if (w && q0 && q0.scisle && !S.grupa && (w.tlo || q0.tlo || {})[S.id] === 'brak') return false; const B0 = S.bryly || [], B = w ? B0.filter(b => this.wSwoim(b, w)) : B0, P = B.filter(b => this.plyty.has(b)); if (B0.length && !B.length && !S.grupa && !S.p && !(S.nry.L.length + S.nry.P.length + S.nry.S.length)) return false; if (w && w.ciecie && w.plyta) return P.some(b => this.plyty.get(b) === w.id) || (this.tryb === 'uklad' && B.some(b => ((this.cechy[b] || {}).cale || (this.okolicaTeraz() || {}).moje === 2) && ((w.tlo || {})[b] ?? 'brak') !== 'brak')); return !P.length || P.length < B.length || S.grupa || S.nry.L.length + S.nry.P.length + S.nry.S.length > 0 || !!S.p; },
  /** czy bryła jest polem na przekroju tego widoku w tej okolicy (sama nazwa widoku nie wystarcza: „calosc” ma wiele okolic) */
  poleTu(b, w) { const c = (this.cechy[b] || {}).wid; return !!(c && w && w.plyta && c[0] === this.okol && c[1] === w.id); },
  /** okolica zmysłów (i każda z polem moje=2) miewa kilka preparatów (skóra owłosiona i opuszka palca): struktury, której wszystkie bryły ten widok wprost ukrywa w każdym swoim węźle, trzeba szukać w innym widoku */
  ukryteW(S, w) {
    const q = this.sk && this.okolicaTeraz(); if (!q || (q.tryb !== 'zmysly' && q.moje !== 2) || !w || (S.p && !this.naPreparacie(S)) || S.grupa || (q.moje === 2 && (S.bryly || []).some(b => this.poleTu(b, w)))) return false; const B = this.brylyTu(S).filter(b => !this.plyty.has(b)), T = w.tlo ? [w.tlo] : (q.glebokosc || []).map(g => g.tlo || {}), O = B.length ? [] : (S.bryly || []).filter(b => this.obca(b, S)); if (O.length && O.every(b => !this.plyty.has(b)) && !(S.nry.L.length + S.nry.P.length + S.nry.S.length)) return true; if (!B.length || !T.length) return false;
    return B.every(b => T.every(t => (t[b] ?? (q.tlo || {})[b]) === 'brak'));
  },
  /** węzeł nici głębokości, w którym strukturę widać, gdy bieżący wprost ją ukrywa (splot żylny w klocku skóry, młoteczek pod skórą ucha); tylko okolice zmysłów. null = zostaje bieżący */
  wezelDla(L) {
    const q = this.sk && this.okolicaTeraz(), w = this.widokTeraz(); if (!q || q.tryb !== 'zmysly' || !q.glebokosc || this.bezGl() || (w && w.tlo) || L.some(S => S.p && !this.naPreparacie(S))) return null; const B = L.flatMap(S => this.brylyTu(S)).filter(b => !this.plyty.has(b)), G = this.wezlyGl(), T = this.wezelGl(), jak = (g, b) => (g.tlo || {})[b] ?? (q.tlo || {})[b];
    if (!B.length || !T || B.some(b => jak(T, b) !== 'brak')) return null; return (G.find(g => B.some(b => jak(g, b) === 'pelny')) || G.find(g => B.some(b => jak(g, b) !== 'brak')) || {}).id ?? null;
  },
  /** widok, w którym widać strukturę: bieżący, jeśli się nadaje, potem widok podstawowy, potem przekrój, na którym jest */
  widokDla(L, o = {}) {
    const W = this.widokiOkolicy(), teraz = this.widokTeraz(), q = (this.sk && this.okolicaTeraz()) || {}; if (!teraz) return null;
    // pole widokWyb={struktura: widok albo [widoki]}: okolica sama mówi, w którym widoku strukturę naprawdę widać (malowany przekrój pośrodkowy zasłania wszystko, co leży z boku); wybór z listy otwiera pierwszy z nich, chyba że już jesteśmy w jednym z pozostałych
    const wW = q.widokWyb && !/^(model|napis|lupa)$/.test(o.skad || '') && (x => x && [].concat(x))(L.map(S => q.widokWyb[S.id]).filter(Boolean).pop()); if (wW) return wW.includes(teraz.id) || !W.some(w => w.id === wW[0]) ? null : wW[0];
    // pole dookola= (preparat, który się obchodzi): struktura wybrana ze spisu, a zasłonięta z tej strony albo ukryta w tym widoku, otwiera widok, który ma ją w podpisach (dla nazwy zbiorczej: najwięcej jej części), a gdy żaden – ten z dookola=
    const ma = w => w !== teraz && !w.ciecie && L.some(S => this.widacS(S, w)), ile = w => (w.pod || []).filter(i => L.some(S => S.id === i)).length;
    const najlepszy = () => ([...W.slice(1), W[0]].filter(w => ma(w) && ile(w)).sort((x, y) => ile(y) - ile(x))[0] || W.find(w => w.id === q.dookola && ma(w)) || {}).id ?? null;
    // mapa skóry (twarz, kończyna): nerw, który nie ma na niej pola, byłby kreską na wierzchu skóry – pokazuje go zwykły widok okolicy
    if (this.mapaSkory(teraz)) { const N = L.filter(S => !S.grupa), nerw = S => S.nry.L.length + S.nry.P.length + S.nry.S.length > 0, w = N.length && N.every(S => nerw(S) && !this.brylyTu(S).some(b => ['L', 'P', 'S'].some(s => (this.bl.get(b + '|' + s) || {}).mat === 'pole'))) && W.find(w => w !== teraz && !w.ciecie && !this.mapaSkory(w) && N.some(S => this.widacS(S, w))); if (w) return w.id; }
    if (L.some(S => this.widacS(S, teraz))) { const M = L.filter(S => (!S.p || this.naPreparacie(S)) && !S.grupa), zList = !/^(model|napis|lupa)$/.test(o.skad || '');
      // zwykła okolica z kilkoma widokami: struktura z listy, w bieżącym widoku schowana za resztą (wzgórki dolne, gdy patrzymy na pień od przodu), otwiera widok, który ma ją w podpisach
      if (!q.dookola) { const B = zList && !teraz.ciecie && M.length && M.every(S => !(S.nry.L.length + S.nry.P.length + S.nry.S.length)) ? M.flatMap(S => this.brylyTu(S)).flatMap(b => ['L', 'P', 'S'].map(s => this.bl.get(b + '|' + s))).filter(x => x && !x.wid) : []; if (!B.length) return null; const k0 = this.kadrOkolicy(q), ile0 = this.widocznaCzesc(B, k0); if (ile0 >= ((teraz.pod || []).some(i => L.some(S => S.id === i)) ? .13 : .25)) return null;
        // z widoków, które mają ją w podpisach – ten, z którego naprawdę widać ją wyraźnie lepiej
        const K = W.filter(w => ma(w) && ile(w)).map(w => { const z = this.zWidokiem(q, w); return [w.id, this.widocznaCzesc(B, { ...k0, az: z.az ?? k0.az, el: z.el ?? k0.el, cel: z.cel || k0.cel })]; }).sort((x, y) => y[1] - x[1])[0]; return K && K[1] > ile0 + .15 ? K[0] : null; }
      return !q.dookola || /^(model|napis|lupa)$/.test(o.skad || '') || teraz.ciecie || !M.length || M.some(S => this.odslonieta(S)) ? null : najlepszy(); }
    return (q.dookola && najlepszy()) || (W.find(w => !w.ciecie && L.some(S => this.widacS(S, w))) || W.find(w => L.some(S => this.widacS(S, w))) || {}).id || null;
  },
  /** czy widok jest mapą skóry: ma własne bryły z polami nerwów na nieprzezroczystej skórze */
  mapaSkory(w) { for (const B of this.bl.values()) if (B.mat === 'pole') { const t = (this.cechy[B.id] || {}).tw; if (t && t[0] === this.okol && t[1].includes(w.id)) return true; } return false; },
  /** czy z obecnego miejsca kamery widać przynajmniej kawałek struktury (próbka wierzchołków jej brył i mapa głębokości) */
  odslonieta(S) {
    const K = this.K, o = [0, 0, 0]; let n = 0, w = 0; for (const b of this.brylyTu(S)) for (const s of ['L', 'P', 'S']) { const B = this.bl.get(b + '|' + s), ob = B && !B.wid && B.kpC > 0 && this.lodDla(B); if (!ob) continue; const P = ob.pak.poz, d = B.o3, [v0, m] = ob.w, kr = Math.max(1, Math.floor(m / 80)); for (let i = v0; i < v0 + m; i += kr) { K.rzut(P[3 * i] + d[0], P[3 * i + 1] + d[1], P[3 * i + 2] + d[2], o); n++; if (o[0] > 0 && o[0] < K.W && o[1] > 0 && o[1] < K.H && this.glebia.w(o[0], o[1]) >= o[2] - 1.5) w++; } }
    return n ? w / n > .15 : !(S.bryly || []).length;
  },

  // ——— płaszczyzna cięcia widoku ———
  /** pl: {n, d} – znika strona, w którą pokazuje n; płaszczyzna wsuwa się od zewnątrz, a gdy dojdzie na miejsce, pojawia się rysunek przekroju (pola struktur policzone przy budowaniu) */
  ustCiecie(pl, odRazu) {
    const c = this.ciecie; if (!pl) { if (!c) return; if (odRazu || this.bez) { this.ciecie = null; this.przekroj(null); } else Object.assign(c, { t: 0, T: 420, od: c.s, do: 1, koniec: true }); return; }
    const ten = c && !c.koniec && c.n.every((v, i) => Math.abs(v - pl.n[i]) < 1e-3) && Math.abs(c.d - pl.d) < .01; if (ten) return; const od = odRazu || this.bez ? 0 : 1; this.ciecie = { n: pl.n, d: pl.d, droga: pl.droga || 95, s: od, od, do: 0, t: 0, T: 1150, koniec: false }; this.tnijTeraz();
  },
  tnijTeraz() { const c = this.ciecie, d = c.d - c.s * c.droga; this.przekroj({ n: c.n, d, nerwy: 'cale', widok: true }); },
  /** czy rysunek przekroju ma być widoczny (płaszczyzna jest już prawie na miejscu) */
  naMiejscu() { const c = this.ciecie, w = c && this.sk && this.widokTeraz(), z = w && w.zdj; return !!c && !c.koniec && c.s < .05 && (!z || this.zdjecia.has(z) || !!(this.zdjZle && this.zdjZle.has(z))); },
  krokCiecia(dt) {
    const c = this.ciecie; if (!c || c.s === c.do) { if (c && c.koniec) { this.ciecie = null; this.przekroj(null); this.tloCele(); } return false; } const bylo = this.naMiejscu(); c.t += dt; const x = ogr(c.t / c.T, 0, 1), e = x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; c.s = x >= 1 ? c.do : c.od + (c.do - c.od) * e; this.tnijTeraz(); if (this.naMiejscu() !== bylo) this.tloCele(); return true;
  },
};
