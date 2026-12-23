// Odkrywanie części (układ pokarmowy, a gdy dane mają pole odk – także oddechowy): bez wybierania widać podpisy najważniejszych części okolicy, a przybliżanie i obracanie odsłania kolejne, coraz drobniejsze.
// Łatki, linie i punkty wyrastają razem ze swoim podpisem i razem z nim znikają – tak jak gałęzie tętnic. Kolejność i lista: silnik/odkryj.mjs → dane.odk = {w: ważność, z: widoczność z zewnątrz, n: nazwa z dopowiedzeniem („dno pęcherzyka”)}.
import { OKOLICE } from './main.js';
import { DOD, punkt } from './dane.js';
const ogr = (x, a, b) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = ogr((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
/* pole na powierzchni narządu: małe delikatnie zabarwione, duże zostaje w barwie narządu (pokazuje je najechanie i dotknięcie) */ const NA_POW = /^(obszar|plat\d|watroba|zoladek|jelito|krete|okreznica|przelyk|trzustka|sledziona|slinianka|zolc|jezyk|warga|sluzowka|dziaslo|szkliwo|zab|otrzewna|droga)$/;
/* części tylko jednej płci (dane nie zawsze mają pole plec) */ const ZENSKIE = /macic|jajnik|jajowod|pochw/, MESKIE = /odbytniczo-pecherzow|sterczow|nasienn/;
export const Odkrywanie = {
  /** skala kadru, w którym otwiera się okolica */
  skalaOkol(o) { const O = OKOLICE[o], [fw, fh] = this.K.wolne(this.K.marB); return O ? Math.max(Math.min(fw * .86 / O[3], fh * .88 / O[4]), this.K.calosc()) : this.K.calosc(); },
  /** okolica zostaje przy przybliżaniu, obracaniu i małym przesunięciu; puszcza dopiero, gdy wyraźnie oddalimy albo odjedziemy w inne miejsce */
  trzymaOkol(o = this.okol) { return !!(o && OKOLICE[o] && this.A.odk) && this.K.skala > this.skalaOkol(o) * .6 && this.przyOkol(o); },
  przyOkol(o) { const O = OKOLICE[o], c = this.K.cel; return !!O && Math.hypot(c[0] - O[0][0], c[1] - O[0][1], c[2] - O[0][2]) < .72 * Math.max(O[3], O[4]); },
  /** raz na zmianę kadru: czy odkrywamy, i jak mocno (na całej postaci nic, dalej części dochodzą płynnie) */
  krokOdkryj() {
    const A = this.A; if (!A.odk) { this.odkG = 0; return; } if (this.okol && !this.K.lot && !this.K.pal.size && this.okol !== 'calosc' && !this.trzymaOkol()) { this.okB = this.okol; this.okol = null; if (this.scOk) this.scenaOkolicy(null); } if (this.okB && (this.okol || this.wyb || this.K.m < 1.6 || !this.przyOkol(this.okB))) this.okB = null;       /* po oddaleniu z okolicy nadal liczy się jej miara: oddalanie nigdy nie dokłada nazw */
    const trz = !!this.okol && this.okol !== 'calosc', srod = this.wyb && this.odkS && this.odkS.size, g = (this.wyb && !srod) || this.org || this.rozw || this.rozkl || this.napisy.zak || !this.napisy.tryb || this.graP ? 0 : trz || srod ? 1 : sm(1.75, 3.2, this.K.m); if (g !== this.odkG) this.napisy.trzeba = true; this.odkG = g; if (!g && this.odkW && this.odkW.size) this.odkUstaw(null);
  },
  /** ile nazw naraz (ek 0 telefon, 1 tablet, 2 komputer): cała postać i wejście w okolicę – kilka głównych, każde przybliżenie dokłada następne, tak jak wyrastają kolejne piętra gałęzi tętnic */
  odkIle(ek) { const maks = [8, 12, 16][ek]; if (!this.A.odk || this.wyb || this.org || this.rozw) return maks; if (!this.odkG) return this.napisy.zak ? maks : [6, 8, 10][ek]; const o = this.okol && this.okol !== 'calosc' ? this.okol : this.okB || null, z = o && OKOLICE[o] ? this.K.skala / this.skalaOkol(o) : this.K.m, P = (o ? [[4, 5, 6], [5, 7, 9], [7, 9, 12], [8, 12, 16]] : [[6, 8, 10], [6, 9, 12], [7, 11, 14], [8, 12, 16]]).map(q => q[ek]), T = o ? [1.12, 1.55, 2.2, 3.2] : [1.7, 3, 5, 8];       /* bez wybranej okolicy (samo szczypanie od całej postaci) liczy się powiększenie całego człowieka, jak przy tętnicach */ let i = 0; while (i < 3 && z > T[i + 1]) i++; return i === 3 ? P[3] : Math.round(P[i] + (P[i + 1] - P[i]) * ogr((z - T[i]) / (T[i + 1] - T[i]), 0, 1)); },
  /** pole leży na widocznej bryle narządu (wargi jej nie mają: tam pole samo jest narządem) */
  maNosny(e) { return this.nosne(e).some(h => h.pk.d.obiekty[h.ob].krO >= .3); },
  /** bryły narządów, na których leży pole: podana w danych albo znaleziona pod nim (pole na kilku odcinkach jelita, np. wypuklenia okrężnicy) */
  nosne(e) {
    if (!e.lt || !e.N || e.pusta) return []; const E = this.A.E, kl = this.C.paczki.length * 2 + (this.A.laduje ? 1 : 0); if (e.nosK === kl) return e.nosB; const r = (this.A.D[e.id] || {}).r, n = e.baza ? e.baza.n : e.n, h0 = e.rb >= 0 && E[e.rb].br && !E[e.rb].pusta ? E[e.rb] : null, jest = new Set(), krok = Math.max(1, Math.floor(n / 9)); let ile = 0;
    const pod = x => { let w = 0; for (let i = 0; i < n; i += krok) { const N = [0, 1, 2].map(k => e.N[3 * i + k]); for (const z of [1, -1]) { const h = this.promien(x, [0, 1, 2].map(k => e.P[3 * i + k] + z * N[k] * 3), N.map(v => -z * v), null); if (h && h.t < 10) { w++; jest.add(i); break; } } } return w; }; for (let i = 0; i < n; i += krok) ile++;
    const L = []; if (h0) { if (pod(h0)) L.push(h0); } else for (const x of E) if (x.br && !x.lt && !x.pusta && (this.A.D[x.id] || {}).r === r && NA_POW.test(x.br.bar) && !/^(dziaslo|szkliwo|zab|warga|otrzewna)$/.test(x.br.bar) && pod(x)) L.push(x);
    e.nosK = kl; e.nosB = jest.size >= ile * .5 ? L : []; return e.nosB;       // pole wiszące w świetle narządu (zachyłek gruszkowaty) nie ma pod sobą ściany: samo jest widoczną częścią
  },
  naPow(e) { return NA_POW.test(e.br.bar); },
  /** pole bez ściany narządu pod spodem – samo zasłania to, co za nim */
  plachta(e) { return !!e.br && !!e.lt && !e.pusta && this.A.k === 'p' && !(this.scP && this.scP.has(e.br.ob)) && !this.maNosny(e); },
  zaslania(f, p) { const e = this.A.E[p.n]; if (e === f || e.id === f.id || this.wlasneO(f).has(e.nr) || this.wlasneO(e).has(f.nr)) return false; const O = this.K.P, q = punkt(e, p.s, [0, 0, 0, 0]), D = [q[0] - O[0], q[1] - O[1], q[2] - O[2]], l = Math.hypot(...D), h = this.promien(f, O, D.map(v => v / l), this.tnO && this.tnO.t > .5 ? this.tnO.v : null); return !!h && h.t < l - (e.lt || !e.br ? 3 : 1.2); },
  /** po każdym zatrzymaniu kadru: promienie przez siatkę miejsc ekranu dokładają punkty zaczepienia tam, na co właśnie patrzymy – z bliska narząd większy od ekranu i jego pola nadal mają swoje podpisy */
  dosiej() {
    const A = this.A, K = this.K; if (!A.odk || !this.odkG || this.org || this.graP || K.wRuchu()) return; const t0 = this.tnO && this.tnO.t > .5 ? this.tnO.v : null, kl = [K.az, K.elw, K.skala, ...K.cel].map(v => (+v).toFixed(2)).join() + '|' + (A.zost ? A.zost.length : 0) + (this.wyb ? this.wyb.id : '') + (t0 ? t0.join() : '') + this.okol; if (kl === this.dosK) return; this.dosK = kl;
    const [cx, cy] = K.srodekEkranu(), [fw, fh] = K.wolne(), O = K.P, il = v => v[0] * t0[0] + v[1] * t0[1] + v[2] * t0[2], C = []; for (const e of A.E) if (e.br && !e.pusta && (e.lt ? this.odkMozna(e) : this.wz[e.nr] > .5 && e.pk.d.obiekty[e.ob].krO >= .3)) C.push(e);
    for (const gx of [0, -.17, .17, -.34, .34]) for (const gy of [0, -.16, .16, -.32, .32]) {
      const q = K.zEkranu(cx + gx * fw, cy + gy * fh, 1000), D = [q[0] - O[0], q[1] - O[1], q[2] - O[2]], l = Math.hypot(...D); for (let i = 0; i < 3; i++) D[i] /= l; const od = t0 ? il(O) + t0[3] : 1, tp = t0 && od < 0 && Math.abs(il(D)) > .05 ? -od / il(D) : 1e9; let t1 = 1e9; const L = [];
      for (const e of C) { const h = this.promien(e, O, D, t0); if (!h) continue; const t = t0 && h.wy && tp > 0 && this.wBryle(e, O, D, tp) ? Math.min(h.t, tp) : h.t; L.push([e, t]); if (!e.lt && t < t1) t1 = t; }
      for (const [e, t] of L) if (t < t1 + (e.lt ? 4 : .5)) this.dodajPunkt(e, [0, 1, 2].map(i => O[i] + D[i] * t), D, 30 / K.skala);
    }
  },
  dodajPunkt(e, p, D, r) {
    const blisko = (P, n) => { for (let i = 0; i < n; i++) if (Math.hypot(P[3 * i] - p[0], P[3 * i + 1] - p[1], P[3 * i + 2] - p[2]) < r) return true; return false; }; if (blisko(e.P, e.n) || (e.dod && blisko(e.dod.P, e.dod.n))) return;
    const M = 40, d = e.dod || (e.dod = Object.assign(Object.create(e), { P: new Float32Array(3 * M), N: new Float32Array(3 * M), n: 0, nPrz: 0, k: 0 })); let i = d.k++ % M; if (d.n < M) d.n = Math.max(d.n, i + 1); else for (let z = 0; z < 6 && [...this.napisy.m.values()].some(l => l.n === e.nr && l.cel && l.s === DOD + i); z++) i = d.k++ % M; for (let k = 0; k < 3; k++) { d.P[3 * i + k] = p[k]; d.N[3 * i + k] = -D[k]; }
  },
  /** 0 – powierzchnia zwrócona do nas, 1 – oglądana z boku, przy samym zarysie (tam kropka myli się z sąsiadem) */
  skosO(e, i) { const N = e.N, F = this.K.F; return N ? sm(-.5, .12, N[3 * i] * F[0] + N[3 * i + 1] * F[1] + N[3 * i + 2] * F[2]) : 0; },
  /** czy ta część może teraz dostać podpis, choć jeszcze jej nie widać */
  odkMozna(e) { if (!this.odkG || e.pusta || (this.pl === 'k' ? MESKIE : ZENSKIE).test(e.id)) return false; if (this.wyb) { const r = this.rola[e.nr]; return (!r || r === 9) && !!this.odkS && this.odkS.has(e.id) && !(e.plec && e.plec !== this.pl) && (this.wyb.str === 'S' || e.str === 'S' || e.str === this.wyb.str); } if (!e.odw) return false; if (e.plec && e.plec !== this.pl) return false; const r = (this.A.D[e.id] || {}).r, o = this.okol; if (e.br && !e.lt && this.scU && this.scU.test(e.id)) return false; return o && o !== 'calosc' ? this.wOkol(r, o) : r !== 'otrzewna'; },
  /** wartość podpisu: ważność części + to, czy na ekranie ma właściwą wielkość (za mała jeszcze czeka, większa od ekranu ustępuje drobniejszym) */
  odkWartosc(e, px) { const [fw, fh] = this.K.wolne(), x = px / Math.min(fw, fh), cale = e.br && !e.lt && this.wz[e.nr] > .5; return .82 * (e.odw || e.odi) - (cale ? 0 : (1 - this.odkG) * 74) + (x < .07 ? (x - .07) * (e.pier ? 160 : 420) : 8 * sm(.07, .3, x)) - 46 * sm(.75, 2.4, x) - (this.A.k === 'p' && this.plachta(e) ? 44 * sm(.9, 1.5, x) : 0);       /* z bliska wargi ustępują zębom, które zasłaniają */ },
  /** otwarty model (wnętrze, warstwy): inne części, które ma ta sama scena – dostają podpisy obok wybranej, bez klikania po kolei */
  modelOtwarty(sk) { const A = this.A, s = sk && A.sceny[sk]; if (!A.odk || !s || !s.pokaz || !s.pokaz.length) return null; const M = A.modele || (A.modele = new Map()); if (M.has(sk)) return M.get(sk); const P = new Set(s.pokaz), W = new Set(); for (const i of A.poId.keys()) { if (!A.poId.get(i).some(n => { const e = A.E[n]; return e.lt || e.lin || e.pier; })) continue; let k = i; while (k && !A.sceny[k]) k = (A.D[k] || {}).od; const q = k && A.sceny[k].pokaz; if (!q || !q.length) continue; let w = 0; for (const x of q) if (P.has(x)) w++; if (w / (P.size + q.length - w) >= .55 && !P.has(i)) W.add(i); } M.set(sk, W); return W; },
  /** po ułożeniu podpisów: pokazujemy dokładnie to, co podpisane */
  odkUstaw(L) {
    const S = new Map(), [fw, fh] = this.K.wolne(), kr = Math.min(fw, fh); if (L && this.odkG) for (const l of L) for (const n of this.A.poId.get(l.id) || []) { const e = this.A.E[n]; if (!this.odkMozna(e) || (e.br && !e.lt && this.widacO(e)) || (l.str !== 'S' && e.str !== 'S' && e.str !== l.str)) continue; const x = 2 * e.b[3] * this.K.skala / kr; S.set(n, e.br && e.lt ? (/^(jama|przewod|zatoka)$/.test(e.br.bar) ? .34 : NA_POW.test(e.br.bar) && this.maNosny(e) ? +(.5 - .5 * sm(.14, .4, x)).toFixed(2) : (this.A.D[e.id] || {}).r === 'otrzewna' ? +(.92 - .6 * sm(.16, .5, x)).toFixed(2) : e.br.bar === 'obszar' ? +(.92 - .4 * sm(.16, .45, x)).toFixed(2) : .92) : 1); }
    const p = this.odkW; let zm = !p || p.size !== S.size; if (!zm) for (const [n, k] of S) if (!p.has(n) || Math.abs(p.get(n) - k) > .06) { zm = true; break; } if (!zm) return; this.odkW = S; this.rosnie = true; this.zadanie();
  },
};
