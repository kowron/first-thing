// Układ oddechowy: bryły, linie i punkty na równi z rurami – co widać (progi, krycie), trafianie promieniem, wybór ze sceną i cięciem, oddech powietrza.
import { para, droga, punkt, potomkowie, osadzBryle } from './dane.js';
import { KRYCIE_BAR } from './motyw.js';
const ogr = (x, a, b) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = ogr((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const PLATY = { 'o-plat-gorny-p': 'o-op-gorne-prawe', 'o-plat-srodkowy': 'o-op-srodkowe', 'o-plat-dolny-p': 'o-op-dolne-prawe', 'o-plat-gorny-l': 'o-op-gorne-lewe', 'o-plat-dolny-l': 'o-op-dolne-lewe', 'o-pluco-prawe': 'o-oskrzele-glowne-prawe', 'o-pluco-lewe': 'o-oskrzele-glowne-lewe' }, ODWR = Object.fromEntries(Object.entries(PLATY).map(([a, b]) => [b, a]));
/** segment ↔ jego oskrzele, płat ↔ oskrzele płatowe */
export const wspol = id => { const m = /^o-s(\d+)-([pl])$/.exec(id); if (m) return 'o-os' + m[1] + '-' + m[2]; const k = /^o-os(\d+)-([pl])$/.exec(id); if (k) return 'o-s' + k[1] + '-' + k[2]; return PLATY[id] || ODWR[id] || null; };
const OSLONA = /^o-chrzastka-(tarczowata|naglosniowa)$/, plucny = b => /^(plat|segment)/.test(b);

export const Oddechowy = {
  /** paczki siatek układu – dopiero po włączeniu układu; potem bryły dostają punkty zaczepienia */
  async wczytajOdd() {
    if (!this.A.odd || !this.adresC) return; const A = this.A; if (A.wczytane) { this.dubO(); return; } A.wczytane = true; this.dubO(); const bary = new Map(); for (const e of A.E) if (e.br) bary.set(e.br.ob + '|' + e.str, e.br.bar);
    for (const n of A.paczki) {
      if (this.koniec) return; try { const j = await this.plik(this.adresC, n + '.json'); if (this.koniec) return; const d = await rozpakujO(j); if (this.koniec) return; const poz = d.poz, nor = d.nor, pk = this.C.dodajOdd(d, n, bary); const ix = new Map(); d.obiekty.forEach((o, i) => ix.set(o.id + '|' + o.str, i));
        for (const e of A.E) if (e.br && e.br.pak === n) { const i = ix.get(e.br.ob + '|' + e.str); if (i == null) continue; osadzBryle(e, d.obiekty[i], poz, nor); e.pk = pk; e.ob = i; }
        await this.skompiluj(pk); if (this.A === A) { this.rosnie = true; this.gotGl = false; this.napisy.trzeba = true; this.brud = true; this.mOst = null; this.zadanie(); if (this.czekaO) { const [id, o] = this.czekaO; if (para(A, id, o.str, this.pl).nry.every(q => !A.E[q].pusta)) { this.czekaO = null; this.wyb = null; this.wybierz(id, o); } } if (this.na.gotowe) this.na.gotowe(n); }
      } catch (e) { this.blad(Object.assign(e, { kod: e.kod || 'dane' })); }
    }
  },
  /** to, co paczki układu rysują same, znika z ciała podstawowego (płuca, chrząstki krtani, małżowiny…) */
  dubO() { const m = i => this.A.poId.has(i), W = []; if (!this.A.odd) return; if (m('o-plat-gorny-p')) W.push('pluc'); if (m('o-tchawica')) W.push('tchawica'); if (m('o-chrzastka-tarczowata')) W.push('chrzastka-tarcz', 'chrzastka-piers', 'chrzastki-nalew', 'naglosnia', 'blona-tarcz', 'pierscienno-tarcz'); if (m('o-chrzastka-przegrody-nosa')) W.push('chrzastki-nosa'); if (m('o-malzowina-dolna')) W.push('malzowina-dolna'); if (m('o-lemiesz')) W.push('lemiesz'); this.C.dubO = W.length ? new RegExp('^(' + W.join('|') + ')') : null; this.C.przelicz(); },
  /** krycie brył: bez wyboru zależy od powiększenia (płuca: płaty → segmenty → same oskrzela), przy wyborze od roli */
  kryciaO() {
    const { A, K, rola } = this, m = K.m, jest = !!this.wyb, seg = A.segm ?? (A.segm = A.E.some(e => e.br && /^segment/.test(e.br.bar))), S = sm(2.3, 3.6, m), Z = sm(4.6, 8, m), okW = jest && (A.D[this.wyb.id] || {}).r, tlo = jest && this.wyb.nry.some(n => { const e = A.E[n]; return !e.br || !/^(chrzastka|plat|segment|oplucna)/.test(e.br.bar); });
    for (const e of A.E) {
      if (!e.br || e.pusta) continue; const n = e.nr, r = rola[n], b = e.br.bar, naj = this.najN === n || (this.najZ && this.najZ.has(n)), zl = this.zlC[n], K0 = KRYCIE_BAR[b] || [1, 1]; let k = K0[0], bl = 0;
      if (plucny(b)) { const p = b[0] === 'p'; k = p ? (seg ? .52 * (1 - .84 * S) : .52 * (1 - .60 * S)) : .30 * S * (1 - .55 * Z); if (jest) k = r === 5 ? (p ? .46 : .52) : r === 4 ? .32 : r === 8 ? .30 : r === 3 || r === 9 ? .13 : .045; }
      else if (jest) k = r === 5 ? K0[1] : r === 4 || r === 3 ? (e.lt ? 0 : K0[0]) : r === 9 ? (e.lt ? 0 : Math.min(K0[0], this.scT ? 1 : .55)) : r === 8 ? K0[0] * .5 : this.scT && !e.lt ? (K0[0] >= 1 ? 1 : K0[0] * .3) : K0[0] >= 1 ? .10 : .03;
      /* przyczepy: mięsień, więzadło, staw czy błona zawsze na tle swoich chrząstek (te, które osłaniają od przodu – szkliste) */ if (jest && !r && b === 'chrzastka' && tlo && okW === 'krtan' && (A.D[e.id] || {}).r === okW) k = this.scT ? 1 : OSLONA.test(e.id) ? .26 : 1;
      if (e.lt && !(r === 5 || naj || zl)) k = 0; if (this.scU && this.scU.test(e.id) && r !== 5) k = 0; if (this.scP && this.scP.has(e.br.ob)) k = Math.max(k, K0[0]);
      if (naj || zl) { k = Math.max(k, plucny(b) ? .5 : e.lt ? .9 : Math.min(1, K0[1])); bl = .34; } if (r === 5) bl = plucny(b) ? .10 : .20; const g = this.wzC[n]; if (g < .5 && !naj && !zl) k = 0; this.C.celO(e.pk, e.ob, +k.toFixed(3), bl);
    }
    for (const p of this.C.paczki) if (p.odd) p.d.obiekty.forEach((o, i) => { if (!o.wpis) this.C.celO(p, i, this.scP && this.scP.has(o.id) ? 1 : 0); });       // tło sceny: obiekty bez własnej pozycji
  },
  /** bryły pod punktem ekranu: najbliższe trafienia promienia (liczone tylko dla brył, na których kulę pada promień) */
  trafBryle(x, y) {
    const { A, K } = this, O = K.P, q = K.zEkranu(x, y, 1000), D = [q[0] - O[0], q[1] - O[1], q[2] - O[2]], l = Math.hypot(...D); for (let i = 0; i < 3; i++) D[i] /= l; const t0 = this.tnO && this.tnO.t > .5 ? this.tnO.v : null, L = [];
    for (const e of A.E) {
      if (!e.br || e.pusta || this.wz[e.nr] < .5) continue; const p = e.pk, ob = p.d.obiekty[e.ob], kr = ob.krO; if (kr < .04 && !(e.lt && this.rola[e.nr])) continue; const c = ob.b, ax = c[0] - O[0], ay = c[1] - O[1], az = c[2] - O[2], s = ax * D[0] + ay * D[1] + az * D[2]; if (ax * ax + ay * ay + az * az - s * s > c[3] * c[3] * 1.02) continue;
      const P = p.poz, I = p.idx; let nb = 1e9; for (let i = ob.t[0], k = ob.t[0] + ob.t[1]; i < k; i += 3) {
        const a = 3 * I[i], b = 3 * I[i + 1], d = 3 * I[i + 2], e1x = P[b] - P[a], e1y = P[b + 1] - P[a + 1], e1z = P[b + 2] - P[a + 2], e2x = P[d] - P[a], e2y = P[d + 1] - P[a + 1], e2z = P[d + 2] - P[a + 2], px = D[1] * e2z - D[2] * e2y, py = D[2] * e2x - D[0] * e2z, pz = D[0] * e2y - D[1] * e2x, det = e1x * px + e1y * py + e1z * pz; if (det < 1e-9 && det > -1e-9) continue; const f = 1 / det, tx = O[0] - P[a], ty = O[1] - P[a + 1], tz = O[2] - P[a + 2], u = f * (tx * px + ty * py + tz * pz); if (u < 0 || u > 1) continue;
        const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = f * (D[0] * qx + D[1] * qy + D[2] * qz); if (v < 0 || u + v > 1) continue; const t = f * (e2x * qx + e2y * qy + e2z * qz); if (t < 1 || t >= nb) continue; if (t0 && (O[0] + D[0] * t) * t0[0] + (O[1] + D[1] * t) * t0[1] + (O[2] + D[2] * t) * t0[2] + t0[3] < 0) continue; nb = t; }
      if (nb < 1e8) L.push({ e, t: nb, kr });
    }
    if (!L.length) return null; L.sort((a, b) => a.t - b.t); const pel = L.find(q => q.kr >= .6 && !q.e.lt), gr = pel ? pel.t : 1e9, lat = L.filter(q => q.e.lt && q.t < Math.min(gr, L[0].t + 60) + 1.6).sort((a, b) => a.e.b[3] - b.e.b[3])[0], w = lat || pel || L[0], pt = [O[0] + D[0] * w.t, O[1] + D[1] * w.t, O[2] + D[2] * w.t]; let s = 0, ns = 1e9; for (let i = 0; i < w.e.n; i++) { const r = Math.hypot(w.e.P[3 * i] - pt[0], w.e.P[3 * i + 1] - pt[1], w.e.P[3 * i + 2] - pt[2]); if (r < ns) { ns = r; s = i; } }
    return { n: w.e.nr, s, d: 0, z: K.glebokosc(pt), zasl: false, pt, szklo: w.kr < .6 && !w.e.lt };
  },
  /** ruch, który czeka na wczytanie siatek, wraca sam; zwraca jak wybierz() */
  wybierzO(id, { str, lot = true } = {}) {
    const { A } = this, E = A.E, p = para(A, id, str, this.pl); if (!p.nry.length) return false; if (this.wyb && this.wyb.id === id && this.wyb.str === p.str && !this.czekaO) { this.zadanie(); return true; }
    if (this.wyb && this.wyb.id !== id && !this.wyb.zbior) this.wyb = null; const nry = p.nry.filter(n => !E[n].pusta); if (nry.length < p.nry.length) { this.czekaO = [id, { str, lot }]; if (!nry.length) return true; } else this.czekaO = null;
    const zb = new Set(nry), zgodna = n => p.str === 'S' || E[n].str === p.str || E[n].str === 'S', sasied = (p.grupa ? [] : potomkowie(A, (A.D[id] || {}).od || '')).filter(n => !zb.has(n) && zgodna(n)), gal = potomkowie(A, id).filter(n => !zb.has(n) && zgodna(n)); if (p.grupa) for (const n of nry) for (const g of potomkowie(A, E[n].id)) if (!zb.has(g) && !E[g].lt && zgodna(g)) gal.push(g);
    this.rola.fill(0); for (const n of sasied) this.rola[n] = 9; for (const n of gal) this.rola[n] = 4; for (const n of [...nry, ...gal, ...sasied]) for (let r = E[n].rb, i = 0; r >= 0 && i < 6; r = E[r].rb, i++) if (!this.rola[r] || this.rola[r] === 9) this.rola[r] = 3;
    const w = wspol(id), wn = w ? (A.poId.get(w) || []).filter(n => !E[n].pusta) : []; for (const n of wn) this.rola[n] = E[n].br ? 8 : 4; for (const n of nry) this.rola[n] = 5;
    // droga powietrza: od tchawicy do wybranego oskrzela (dla segmentu i płata – do jego oskrzela)
    const dr = n => !E[n].br && !E[n].lin && !E[n].pier && E[n].kol < 8, rury = nry.filter(dr), glR = (rury.length ? rury : wn.filter(dr)).reduce((a, b) => (a < 0 || E[b].cz < E[a].cz || (E[b].cz === E[a].cz && E[b].gl < E[a].gl) ? b : a), -1); this.drogaZero(); let D = [], dal = 0; const po = new Set();
    if (glR >= 0) { D = droga(A, glR); for (const q of D) if (!this.rola[q.nr]) this.rola[q.nr] = q.nr === E[glR].rod ? 3 : 2; const st = [...(rury.length ? rury : wn.filter(dr))]; while (st.length) { const n = st.pop(); if (po.has(n)) continue; po.add(n); if (!this.rola[n]) this.rola[n] = 4; st.push(...E[n].dz); } for (const q of D) { this.rury.ust(q.nr, 1, 0, q.od); this.rury.ust(q.nr, 1, 1, q.do); dal = Math.max(dal, q.od + q.do); } for (const n of po) if (!D.some(q => q.nr === n && n !== glR)) { this.rury.ust(n, 1, 0, E[n].d0); this.rury.ust(n, 1, 1, E[n].dl); dal = Math.max(dal, E[n].d0 + E[n].dl); } }
    else for (const n of nry) if (E[n].rod >= 0) for (let r = E[n].rod, i = 0; r >= 0 && i < 40; r = E[r].rod, i++) if (!this.rola[r]) this.rola[r] = 2;       // naczynia: droga do pnia
    this.rury.wyslij(); const gl = nry.reduce((a, b) => (E[b].b[3] > E[a].b[3] ? b : a), nry[0]), sr = [0, 1, 2].map(k => nry.reduce((a, n) => a + E[n].b[k], 0) / nry.length);
    // scena: własna albo odziedziczona po przodku; cięcie, ukryte i dołożone obiekty
    let s = null, sk = null; for (let i = id, k = 0; i && k < 14; i = (A.D[i] || {}).od, k++) if (A.sceny[i]) { s = A.sceny[i]; sk = i; break; } if (!s && p.grupa) { const g = new Map(); let ile = 0; for (const n of nry) for (let i = E[n].id, k = 0; i && i !== id && k < 14; i = (A.D[i] || {}).od, k++) { const t = A.sceny[i] && A.sceny[i].tnij; if (A.sceny[i]) { if (t) { const q = t.join(); g.set(q, (g.get(q) || 0) + 1); } break; } } for (const n of nry) ile++; const nb = [...g].sort((a, b) => b[1] - a[1])[0]; if (nb && nb[1] > ile * .42) s = { tnij: nb[0].split(',').map(Number) }; }       // pozycja zbiorcza bez własnej sceny: takie cięcie, jakie ma większość jej części
    const okol = (A.D[id] || {}).r; let sc = s; if (s && s.tnij && p.str === 'P' && sk && Math.abs(s.tnij[0]) > .5 && !s.obie) sc = { ...s, tnij: [-s.tnij[0], ...s.tnij.slice(1)], widok: s.widok && [-s.widok[0], s.widok[1]] };
    this.C.scenaO('o:' + okol + ':' + (sk || '') + ':' + p.str + (s ? '' : id), sc, p.str, okol); this.scU = sc && sc.ukryj && sc.ukryj.length ? new RegExp('^(' + sc.ukryj.map(q => String(q).replace(/[^\w-]/g, '')).join('|') + ')$') : null; this.scP = sc && sc.pokaz ? new Set(sc.pokaz) : null; this.tnij(sc && sc.tnij ? sc.tnij : null);
    this.wyb = { id, str: p.str, nry, gal, gl, droga: D, srodek: sr, zbior: zb, grupa: !!p.grupa }; this.imp = this.bez || glR < 0 ? null : { t: lot ? -250 : 0, T: ogr(1500 + dal * 2.2, 1900, 3000), razy: 4, dl: dal, oddech: true, blysk: null }; this.skalaCel = null; if (lot) this.lotDoO(nry, gal); this.korytarz(); this.napisy.trzeba = true; this.mOst = null; this.gotGl = false; this.zadanie(); return true;
  },
  /** kadr na bryły, linie i punkty: z ich punktów zaczepienia, od strony, w którą patrzy powierzchnia */
  lotDoO(nry, gal, czas) {
    const E = this.A.E, K = this.K, P = [], N = [0, 0, 0], q = [0, 0, 0, 0], dod = (n, w) => { const e = E[n]; if (e.pusta) return; if (e.br) for (let i = 0; i < e.n; i++) { P.push([e.P[3 * i], e.P[3 * i + 1], e.P[3 * i + 2], w]); if (w === 1 && e.lt) for (let k = 0; k < 3; k++) N[k] += e.N[3 * i + k]; } else { const k = Math.max(2, Math.min(24, Math.ceil(e.dl / 8))); for (let i = 0; i <= k; i++) { punkt(e, e.dl * i / k, q); P.push([q[0], q[1], q[2], w]); } } }; for (const n of nry) dod(n, 1); if (!P.length) return;
    let kr = 0; { const c = [0, 1, 2].map(k => P.reduce((a, p) => a + p[k], 0) / P.length); for (const p of P) kr = Math.max(kr, Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])); } if (kr < 60) for (const n of gal) if (E[n].b[3] < Math.max(30, kr * 2.4)) dod(n, .6);
    const gl = E[nry.find(n => E[n].widok) ?? nry[0]], l = Math.hypot(...N); let w = this.C.widokSc; if (!w && gl.widok) { const L = gl.str === 'P' && (this.A.poId.get(gl.id) || []).map(n => E[n]).find(e => e.str === 'L' && e.widok); w = L && L.widok[0] === gl.widok[0] && L.widok[1] === gl.widok[1] ? [-gl.widok[0], gl.widok[1]] : gl.widok; } if (!w && l > .25 * P.length) w = [Math.atan2(N[0], -N[1]) * 57.3, ogr(Math.asin(N[2] / l) * 57.3 * .8, -50, 60)]; if (!w) { const c = [0, 1, 2].map(k => P.reduce((a, p) => a + p[k], 0) / P.length); w = [Math.abs(c[0]) > 12 ? ogr(c[0] * 1.1, -45, 45) : 24, 8]; }
    if (this.scT && !this.C.widokSc) { const t = this.scT, a = w[0] * Math.PI / 180, e = w[1] * Math.PI / 180, na = -(Math.sin(a) * Math.cos(e) * t[0] - Math.cos(a) * Math.cos(e) * t[1] + Math.sin(e) * t[2]); if (na < .45) w = Math.abs(t[2]) > .7 ? [0, t[2] < 0 ? 78 : -70] : [Math.atan2(-t[0], t[1]) * 57.2958, 4]; }       // przekrój ogląda się od strony cięcia
    const [fw, fh] = K.wolne(), a = w[0] * Math.PI / 180, e = w[1] * Math.PI / 180, R = [Math.cos(a), Math.sin(a), 0], U = [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], F = [-Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), -Math.sin(e)], il = (p, v) => p[0] * v[0] + p[1] * v[1] + p[2] * v[2]; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z = 0; for (const p of P) { const x = il(p, R), y = il(p, U); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z += il(p, F) / P.length; }
    const X = (x0 + x1) / 2, Y = (y0 + y1) / 2, cel = [0, 1, 2].map(i => R[i] * X + U[i] * Y + F[i] * z), c = K.calosc(), mn = this.C.kadrMin || Math.max(44, Math.min(96, kr * 3.4)), sk = ogr(Math.min(fw * .56 / Math.max(6, x1 - x0), fh * .60 / Math.max(6, y1 - y0), Math.min(fw, fh * 1.15) / mn), c * 1.02, 26); this.skalaCel = sk; return K.lec({ az: w[0], el: w[1], cel, skala: sk }, czas);
  },
  /** płaszczyzna cięcia; null = zasuwa się z powrotem. Przy włączaniu przesuwa się od brzegu ciała do miejsca przekroju */
  tnij(v) { const o = this.tnO, ta = o && v && o.v.every((x, i) => Math.abs(x - v[i]) < 1e-3); this.scT = v ? v.slice() : null; if (v && !ta) this.tnO = { v: v.slice(), t: this.bez ? 1 : 0, cel: 1 }; else if (o) o.cel = v ? 1 : 0; this.zadanie(); },
  krokCiecia(dt) { const o = this.tnO; if (!o) return false; if (o.t === o.cel) { if (!o.cel) { this.tnO = null; this.socz.u.uTnM.value = 0; this.brud = true; } return false; } o.t = this.bez ? o.cel : ogr(o.t + (o.cel ? dt / 760 : -dt / 380), 0, 1); return true; },
  /** przed rysowaniem: płaszczyzna w układzie kamery, przekrój policzony do tekstury */
  ustawCiecie() {
    const o = this.tnO, u = this.socz.u; if (!o || o.t <= 0) { u.uTnM.value = 0; return false; } const K = this.K, s = o.t * o.t * (3 - 2 * o.t), n = o.v, d = n[3] + (1 - s) * 105, il = v => n[0] * v[0] + n[1] * v[1] + n[2] * v[2]; u.uTnM.value = 1; u.uTnK.value.set(il(K.R), il(K.U), -il(K.F), il(K.P) + d); return this.C.prz.licz(this.R, K, [n[0], n[1], n[2], d], K.W, K.H, this.dpr);
  },
  zaslonB(e, i, o) { const F = this.K.F, N = e.N; if (e.br && !e.pier && N[3 * i] * F[0] + N[3 * i + 1] * F[1] + N[3 * i + 2] * F[2] > .15) return true; return this.poCieciu(e.P[3 * i], e.P[3 * i + 1], e.P[3 * i + 2]) || this.G.w_(o[0], o[1]) < o[2] - 1.6 - Math.min(4, e.b[3] * .05); },
  poCieciu(x, y, z) { const t = this.tnO && this.tnO.cel && this.tnO.v; return !!t && x * t[0] + y * t[1] + z * t[2] + t[3] < -.3; },
};
let rozpakujO = null; export const ustawRozpakuj = f => { rozpakujO = f; };
