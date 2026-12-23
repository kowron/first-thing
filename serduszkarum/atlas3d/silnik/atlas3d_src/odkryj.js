// Odkrywanie części (układ pokarmowy, a gdy dane mają pole odk – także oddechowy): bez wybierania widać podpisy najważniejszych części okolicy, a przybliżanie i obracanie odsłania kolejne, coraz drobniejsze.
// Łatki, linie i punkty wyrastają razem ze swoim podpisem i razem z nim znikają – tak jak gałęzie tętnic. Kolejność i lista: silnik/odkryj.mjs → dane.odk = {w: ważność, z: widoczność z zewnątrz, n: nazwa z dopowiedzeniem („dno pęcherzyka”)}.
import { OKOLICE } from './main.js';
const ogr = (x, a, b) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = ogr((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
/* pole na powierzchni narządu: małe delikatnie zabarwione, duże zostaje w barwie narządu (pokazuje je najechanie i dotknięcie) */ const NA_POW = /^(obszar|plat\d|watroba|zoladek|jelito|krete|okreznica|przelyk|trzustka|sledziona|slinianka|zolc|jezyk|warga|sluzowka|dziaslo|szkliwo|zab|otrzewna|droga)$/;
export const Odkrywanie = {
  /** skala kadru, w którym otwiera się okolica */
  skalaOkol(o) { const O = OKOLICE[o], [fw, fh] = this.K.wolne(this.K.marB); return O ? Math.max(Math.min(fw * .86 / O[3], fh * .88 / O[4]), this.K.calosc()) : this.K.calosc(); },
  /** okolica zostaje przy przybliżaniu, obracaniu i małym przesunięciu; puszcza dopiero, gdy wyraźnie oddalimy albo odjedziemy w inne miejsce */
  trzymaOkol(o = this.okol) { const O = o && OKOLICE[o], K = this.K; if (!O || !this.A.odk) return false; const c = K.cel; return K.skala > this.skalaOkol(o) * .6 && Math.hypot(c[0] - O[0][0], c[1] - O[0][1], c[2] - O[0][2]) < .72 * Math.max(O[3], O[4]); },
  /** raz na zmianę kadru: czy odkrywamy, i jak mocno (na całej postaci nic, dalej części dochodzą płynnie) */
  krokOdkryj() {
    const A = this.A; if (!A.odk) { this.odkG = 0; return; } if (this.okol && !this.K.lot && !this.K.pal.size && this.okol !== 'calosc' && !this.trzymaOkol()) { this.okol = null; if (this.scOk) this.scenaOkolicy(null); }
    const trz = !!this.okol && this.okol !== 'calosc', srod = this.wyb && this.odkS && this.odkS.size, g = (this.wyb && !srod) || this.org || this.rozw || this.rozkl || this.napisy.zak || !this.napisy.tryb || this.graP ? 0 : trz || srod ? 1 : sm(1.75, 3.2, this.K.m); if (g !== this.odkG) this.napisy.trzeba = true; this.odkG = g; if (!g && this.odkW && this.odkW.size) this.odkUstaw(null);
  },
  /** czy ta część może teraz dostać podpis, choć jeszcze jej nie widać */
  odkMozna(e) { if (!this.odkG || e.pusta) return false; if (this.wyb) { const r = this.rola[e.nr]; return (!r || r === 9) && !!this.odkS && this.odkS.has(e.id) && !(e.plec && e.plec !== this.pl) && (this.wyb.str === 'S' || e.str === 'S' || e.str === this.wyb.str); } if (!e.odw) return false; if (e.plec && e.plec !== this.pl) return false; const r = (this.A.D[e.id] || {}).r, o = this.okol; if (e.br && !e.lt && this.scU && this.scU.test(e.id)) return false; return o && o !== 'calosc' ? this.wOkol(r, o) : r !== 'otrzewna'; },
  /** wartość podpisu: ważność części + to, czy na ekranie ma właściwą wielkość (za mała jeszcze czeka, większa od ekranu ustępuje drobniejszym) */
  odkWartosc(e, px) { const [fw, fh] = this.K.wolne(), x = px / Math.min(fw, fh), cale = e.br && !e.lt && this.wz[e.nr] > .5; return .82 * (e.odw || e.odi) - (cale ? 0 : (1 - this.odkG) * 74) + (x < .07 ? (x - .07) * (e.pier ? 160 : 420) : 8 * sm(.07, .3, x)) - 46 * sm(.75, 2.4, x); },
  /** otwarty model (wnętrze, warstwy): inne części, które ma ta sama scena – dostają podpisy obok wybranej, bez klikania po kolei */
  modelOtwarty(sk) { const A = this.A, s = sk && A.sceny[sk]; if (!A.odk || !s || !s.pokaz || !s.pokaz.length) return null; const M = A.modele || (A.modele = new Map()); if (M.has(sk)) return M.get(sk); const P = new Set(s.pokaz), W = new Set(); for (const i of A.poId.keys()) { if (!A.poId.get(i).some(n => { const e = A.E[n]; return e.lt || e.lin || e.pier; })) continue; let k = i; while (k && !A.sceny[k]) k = (A.D[k] || {}).od; const q = k && A.sceny[k].pokaz; if (!q || !q.length) continue; let w = 0; for (const x of q) if (P.has(x)) w++; if (w / (P.size + q.length - w) >= .55 && !P.has(i)) W.add(i); } M.set(sk, W); return W; },
  /** po ułożeniu podpisów: pokazujemy dokładnie to, co podpisane */
  odkUstaw(L) {
    const S = new Map(), [fw, fh] = this.K.wolne(), kr = Math.min(fw, fh); if (L && this.odkG) for (const l of L) for (const n of this.A.poId.get(l.id) || []) { const e = this.A.E[n]; if (!this.odkMozna(e) || (e.br && !e.lt && this.widacO(e)) || (l.str !== 'S' && e.str !== 'S' && e.str !== l.str)) continue; const x = 2 * e.b[3] * this.K.skala / kr; S.set(n, e.br && e.lt ? (/^(jama|przewod|zatoka)$/.test(e.br.bar) ? .34 : NA_POW.test(e.br.bar) ? +(.5 - .5 * sm(.14, .4, x)).toFixed(2) : .92) : 1); }
    const p = this.odkW; let zm = !p || p.size !== S.size; if (!zm) for (const [n, k] of S) if (!p.has(n) || Math.abs(p.get(n) - k) > .06) { zm = true; break; } if (!zm) return; this.odkW = S; this.rosnie = true; this.zadanie();
  },
};
