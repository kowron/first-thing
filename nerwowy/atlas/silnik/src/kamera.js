// Kamera „obrotowego stolika” i gesty. Stan = (azymut, wysokość, przechył, środek, ln skali); skala = piksele CSS na milimetr w miejscu, na które patrzymy.
// Obrót jest swobodny (przez bieguny, a dwoma palcami także w płaszczyźnie ekranu); wspólne reguły z innymi ekranami 3D: obrot.js.
// Zachowanie palców przejęte z dotychczasowych atlasów (ustalone z właścicielem):
//   jeden palec zawsze obraca – w bok dookoła, w pionie od góry i od dołu, na każdym przybliżeniu · dwa palce przybliżają i przesuwają, skręcone przechylają (dopiero po wyraźnym obrocie palców)
//   stuknięcie dwoma palcami oddala · dwa stuknięcia przybliżają · dwa stuknięcia z przeciągnięciem = przybliżanie jednym palcem · przytrzymanie = lupa z nazwą
//   dotknięcie w trakcie rozpędu tylko zatrzymuje · mysz i rysik: przeciąganie obraca, prawy przycisk albo Shift przesuwa, z Ctrl przechyla · gładzik: dwa palce przesuwają, rozsunięcie przybliża
// Odległość kamery nigdy nie spada poniżej D_MIN (dalsze przybliżanie zwęża kąt), więc kamera nie wchodzi do wnętrza ciała.
import { zawin, odkrec, zwrot, rownowazne, przechyl, PROG_SKRETU, PROSTUJ } from './obrot.js';

const D0 = 5420, D_MIN = 1150, RAD = Math.PI / 180;
export const ogr = (x, a, b) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { const t = ogr((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const SRODEK = [0, -92, 782], WYS = 1735, SZER = 700;                 // środek i wymiary postaci (mm); szerokość z rękami przy ciele
const PUDLO = [[-430, 430], [-240, 110], [-75, 1640]];
// osie części ciała [z, x, y, promień] od góry; ręka i noga – strona lewa, prawa jest odbiciem. Dzięki nim kadr nie zostaje w pustce, a cienka ręka obraca się zwinniej niż tułów
const TULOW = [[1650, 0, -92, 88], [1450, 0, -92, 98], [1370, 0, -85, 110], [1310, 0, -92, 185], [1150, 0, -100, 180], [900, 0, -100, 185], [780, 0, -100, 175]];
const REKA = [[1310, 160, -84, 75], [1200, 172, -81, 70], [1150, 187, -79, 66], [1050, 210, -70, 62], [950, 230, -91, 60], [850, 247, -111, 60], [750, 266, -138, 62], [650, 280, -182, 66], [590, 286, -192, 60]];
const NOGA = [[900, 74, -140, 100], [780, 74, -120, 100], [660, 90, -102, 92], [540, 82, -86, 80], [420, 72, -80, 72], [300, 77, -62, 70], [180, 86, -68, 66], [60, 86, -73, 74], [0, 88, -95, 110], [-75, 98, -140, 130]];
const CZESCI = [[TULOW, 1, 92], [REKA, 1, 50], [REKA, -1, 50], [NOGA, 1, 64], [NOGA, -1, 64]];
const naOsi = (T, zn, z) => { const n = T.length - 1; z = ogr(z, T[n][0], T[0][0]); let i = 0; while (i < n - 1 && z < T[i + 1][0]) i++; const a = T[i], b = T[i + 1], t = (a[0] - z) / (a[0] - b[0]); return [(a[1] + (b[1] - a[1]) * t) * zn, a[2] + (b[2] - a[2]) * t, z, a[3] + (b[3] - a[3]) * t]; };
/** najbliższa część ciała: d < 0 = wewnątrz niej, R – promień do czułości obrotu */
export const czesc = c => { let nb = null; for (const [T, zn, R] of CZESCI) { const o = naOsi(T, zn, c[2]), l = Math.hypot(c[0] - o[0], c[1] - o[1], c[2] - o[2]), d = l - o[3]; if (!nb || d < nb.d) nb = { d, l, o, R }; } return nb; };
const ZERO = () => ({ az: 0, el: 0, x: 0, y: 0, s: 0 });

export class Kamera {
  /** hak: {zadanie, klik, najazd, poczatek, nacisk, oddal, lupa, wlasny, punktPod, osObrotu} */
  constructor(el, hak) {
    this.el = el; this.hak = hak; this.PV = new Float32Array(16); this.V = new Float32Array(16);
    this.az = 0; this.elw = 0; this.ro = 0; this.zn = 1; this.cel = SRODEK.slice(); this.W = this.H = 1; this.mar = { lewy: 0, prawy: 0, gora: 0, dol: 0 }; this.marC = { ...this.mar }; this.marB = { ...this.mar };
    this.lnS = 0; this.lnC = null; this.kot = null; this.v = ZERO(); this.mag = null; this.stuk = null; this.lot = null; this.pal = new Map(); this.bezRuchu = false; this.gestem = false; this.maxPow = 90; this.licz();
    this.nasl = []; const on = (c, t, f, o) => { c.addEventListener(t, f, o); this.nasl.push(() => c.removeEventListener(t, f, o)); };
    on(el, 'pointerdown', e => this.dol(e)); on(el, 'pointermove', e => this.rusz(e)); on(el, 'pointerup', e => this.gora(e)); on(el, 'pointercancel', e => this.gora(e, true)); on(el, 'lostpointercapture', e => this.pal.has(e.pointerId) && this.gora(e, true));
    on(el, 'pointerleave', () => hak.najazd(null)); on(el, 'wheel', e => this.kolko(e), { passive: false }); on(el, 'contextmenu', e => e.preventDefault()); on(el, 'dblclick', e => e.preventDefault());
    on(el, 'gesturestart', e => { e.preventDefault(); this.gS = 1; }, { passive: false }); on(el, 'gesturechange', e => { e.preventDefault(); if (!this.pal.size) { this.przybliz(e.scale / (this.gS || 1), this.poz(e)); this.gS = e.scale; } }, { passive: false });
    // iPhone: bez tego dwa stuknięcia z przeciągnięciem otwierają systemową lupę do tekstu, a palec przy brzegu cofa stronę
    on(el, 'touchstart', e => { if (e.cancelable && !(e.target.closest && e.target.closest('button,a,input'))) e.preventDefault(); const f = document.activeElement; if (f && /^(INPUT|TEXTAREA)$/.test(f.tagName) && f.type !== 'range') f.blur(); }, { passive: false });
    on(document, 'visibilitychange', () => { if (document.hidden) this.zgub(); });
  }
  get skala() { return Math.exp(this.lnS); }
  /** powiększenie względem całej postaci: 1 = widać całego człowieka */
  get m() { return this.skala / this.calosc(); }
  /** skala, przy której mieści się cały człowiek; marB = ekran bez karty: wysunięcie karty nie zmienia powiększenia ani tego, co wyrosło */
  calosc(m = this.marB) { return Math.max(.05, Math.min((this.H - m.gora - m.dol) * .94 / WYS, (this.W - m.lewy - m.prawy) * .96 / SZER)); }
  srodekEkranu() { const m = this.mar; return [(m.lewy + this.W - m.prawy) / 2, (m.gora + this.H - m.dol) / 2]; }
  wolne(m = this.marC) { return [Math.max(60, this.W - m.lewy - m.prawy), Math.max(60, this.H - m.gora - m.dol)]; }
  odleglosc(s = this.skala) { return Math.hypot(D0 * this.calosc() / s, D_MIN); }
  licz() {
    const a = this.az * RAD, e = this.elw * RAD, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e), s = this.skala, D = this.D = this.odleglosc(s), f = this.f = s * D, c = this.cel;
    const [R, U] = przechyl([ca, sa, 0], [-sa * se, ca * se, ce], this.ro), F = this.F = [-sa * ce, ca * ce, -se], P = this.P = [c[0] - F[0] * D, c[1] - F[1] * D, c[2] - F[2] * D];
    this.R = R; this.U = U;
    [this.cx, this.cy] = this.srodekEkranu(); const n = this.blisko = Math.max(20, D - 1900), d = this.daleko = D + 2300;
    const V = this.V; V.set([R[0], U[0], -F[0], 0, R[1], U[1], -F[1], 0, R[2], U[2], -F[2], 0, -(R[0] * P[0] + R[1] * P[1] + R[2] * P[2]), -(U[0] * P[0] + U[1] * P[1] + U[2] * P[2]), F[0] * P[0] + F[1] * P[1] + F[2] * P[2], 1]);
    // projekcja: [2f/W, 0, 1−2cx/W; 0, 2f/H, 2cy/H−1; głębia]
    const A = 2 * f / this.W, B = 2 * f / this.H, C = 1 - 2 * this.cx / this.W, E = 2 * this.cy / this.H - 1, Z = -(d + n) / (d - n), T = -2 * d * n / (d - n), M = this.PV;
    for (let i = 0; i < 4; i++) { const x = V[4 * i], y = V[4 * i + 1], z = V[4 * i + 2], w = V[4 * i + 3]; M[4 * i] = A * x + C * z; M[4 * i + 1] = B * y + E * z; M[4 * i + 2] = Z * z + T * w; M[4 * i + 3] = -z; }
  }
  /** punkt świata → o[x px, y px, głębokość mm] */
  rzut(x, y, z, o) { const { P, R, U, F } = this, a = x - P[0], b = y - P[1], c = z - P[2], d = a * F[0] + b * F[1] + c * F[2], k = this.f / Math.max(1, d); o[0] = this.cx + (a * R[0] + b * R[1] + c * R[2]) * k; o[1] = this.cy - (a * U[0] + b * U[1] + c * U[2]) * k; o[2] = d; return o; }
  zEkranu(sx, sy, d) { const { P, R, U, F } = this, X = (sx - this.cx) / this.f * d, Y = -(sy - this.cy) / this.f * d; return [0, 1, 2].map(i => P[i] + R[i] * X + U[i] * Y + F[i] * d); }
  glebokosc(p) { const { P, F } = this; return (p[0] - P[0]) * F[0] + (p[1] - P[1]) * F[1] + (p[2] - P[2]) * F[2]; }
  /** czy kula (środek, promień) może być w kadrze */
  wKadrze(b, zapas = 0) { const o = this.rzut(b[0], b[1], b[2], KULA), r = (b[3] + zapas) * this.f / Math.max(1, o[2] - b[3]); return o[2] + b[3] > this.blisko && o[0] + r > 0 && o[0] - r < this.W && o[1] + r > 0 && o[1] - r < this.H; }
  /** ustaw środek tak, żeby punkt świata p był na ekranie w (sx,sy); dl = jego głębokość względem osi obrotu */
  przypnij(p, sx, sy, dl) { this.licz(); const { R, U, F } = this, Z = this.D + dl, X = (sx - this.cx) / this.f * Z, Y = -(sy - this.cy) / this.f * Z; for (let i = 0; i < 3; i++) this.cel[i] = p[i] - R[i] * X - U[i] * Y - F[i] * dl; this.licz(); }
  granice() { const c = this.calosc(), mala = this.hak.zbliz ? this.hak.zbliz(c, this.H) : 0; return [Math.log(Math.min(c, this.calosc(this.marC)) * .82), Math.log(Math.max(c * 14, Math.min(c * this.maxPow, 55), mala))]; }   // małe okolice: więcej (odkrywanie.js, zblizenieMax)

  // ——— gesty ———
  poz(e) { const r = this.el.getBoundingClientRect(); return [(e.clientX - r.left) * (this.W / (r.width || 1)), (e.clientY - r.top) * (this.H / (r.height || 1))]; }
  /** palce, których puszczenia system nie zgłosił (inna aplikacja, alert, zrzut ekranu), nie mogą zostać „na ekranie” */
  zgub(typ) {
    let n = 0; for (const [id, z] of [...this.pal]) if (!typ || z.typ === typ) { this.pal.delete(id); n++; try { this.el.releasePointerCapture(id); } catch { /* już go nie ma */ } }
    if (!n) return; clearTimeout(this.tPrz); if (this.tryb === 'lupa') this.hak.lupa(null); if (!this.pal.size) { this.tryb = this.dwa = this.dwaT = this.z1 = null; this.v = ZERO(); this.el.classList.remove('ciagnie'); } this.hak.zadanie();
  }
  dol(e) {
    if (e.pointerType === 'mouse' && e.button > 2) return; const p = this.poz(e), dot = e.pointerType === 'touch', st = this.stuk; if (dot ? e.isPrimary : e.pointerType === 'pen') this.zgub('touch');
    if (this.pal.size >= 2 || (dot && [...this.pal.values()].some(z => z.typ === 'pen'))) return;                                  // trzeci palec i nasada dłoni nie mieszają
    const q = { x: p[0], y: p[1], x0: p[0], y0: p[1], t0: e.timeStamp, typ: e.pointerType, prz: e.button === 1 || e.button === 2 || e.shiftKey, przech: e.pointerType === 'mouse' && e.button === 0 && (e.ctrlKey || e.altKey), cel: e.target, wyc: null }; this.pal.set(e.pointerId, q);
    try { this.el.setPointerCapture(e.pointerId); } catch { /* zdarzenia z testów */ }
    const blisko = (o, ms) => o && e.timeStamp - o.t < ms && Math.hypot(o.p[0] - p[0], o.p[1] - p[1]) < 46, jeden = this.pal.size === 1, dwa = jeden && dot && blisko(st, 340), poz = jeden && dot && !dwa && blisko(this.ostSt, 520), v = this.v;
    if (st && !dwa) { clearTimeout(st.tim); this.stuk = null; st.wyk(); }                                                             // palec już robi co innego: wybór z poprzedniego stuknięcia następuje od razu
    const lecial = !!this.lot; if (!poz) this.przerwij();
    if (jeden) q.stop = poz ? 'pozne' : Math.abs(v.az) + Math.abs(v.el) > .03 || Math.abs(v.x) + Math.abs(v.y) > .12 || (this.mag && this.mag.az != null && Math.abs(this.mag.az - this.az) > 8) ? 'rozped' : lecial ? 'lot' : null;
    this.v = ZERO(); this.vw = 0; this.mag = null; this.tOst = e.timeStamp; clearTimeout(this.tPrz);
    if (jeden) {
      this.ruszone = false; this.kotOb = null; this.tryb = null; this.dwaT = null; this.pocz = { az: this.az, el: this.elw, ro: this.ro, cel: this.cel.slice() };
      if (dwa) { clearTimeout(st.tim); this.stuk = null; this.tryb = 'zoom1'; const w = this.hak.punktPod(p[0], p[1]); this.z1 = { p: w, sx: p[0], sy: p[1], dl: this.glebokosc(w) - this.D, y: p[1], ln: this.lnS, rusz: false }; }
      else if (dot && !q.stop) {                                                                                                      // dwa kroki: na zajętym telefonie najpierw dochodzą zaległe ruchy palca
        const id = e.pointerId; this.tPrz = setTimeout(() => { this.tPrz = setTimeout(() => { if (this.pal.size === 1 && this.pal.has(id) && !this.ruszone && !this.tryb && this.hak.lupa([q.x, q.y]) !== false) { this.tryb = 'lupa'; this.tLup = performance.now(); try { navigator.vibrate && navigator.vibrate(8); } catch { /* */ } } }, 40); }, 430);
      }
    } else {
      if (this.tryb === 'lupa') this.hak.lupa(null); const [a, b] = [...this.pal.values()]; let ruch = this.ruszone; const P = this.pocz;
      if (ruch && !this.tryb && !a.wyc && a.typ === 'touch' && P && e.timeStamp - a.t0 < 240 && Math.hypot(a.x - a.x0, a.y - a.y0) < 44) { this.az = P.az; this.elw = P.el; this.ro = P.ro; this.cel = P.cel.slice(); this.licz(); ruch = false; }   // palce rzadko dotykają ekranu równo: to, co pierwszy zdążył obrócić, się cofa
      this.tryb = 'dwa'; this.dwa = null; for (const z of [a, b]) { z.wyc = null; z.x0 = z.x; z.y0 = z.y; } this.dwaT = { t0: Math.min(a.t0, b.t0), ruch, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, r: Math.hypot(a.x - b.x, a.y - b.y), k: Math.atan2(b.y - a.y, b.x - a.x) };
    }
  }
  ster(dx, dy, dot) { [this.sx, this.sy] = odkrec(dx, dy, this.ro); this.zn = zwrot(this.elw); this.kotOb = null; this.kat = this.czulosc(dot); this.vw = 0; this.v = ZERO(); }
  rusz(e) {
    const p = this.poz(e), q = this.pal.get(e.pointerId); if (!q) { if (e.pointerType !== 'touch' && !this.pal.size) this.hak.najazd(p, e); return; }
    if (q.typ === 'mouse' && e.isTrusted && !e.buttons) { this.gora(e, true); return; }                                              // przycisk puszczony poza oknem
    if (this.tryb === 'lupa') { if (Math.hypot(p[0] - q.x0, p[1] - q.y0) > (e.timeStamp - q.t0 < 430 ? 8 : 18) && (e.timeStamp - q.t0 < 430 || performance.now() - this.tLup < 200)) { this.tryb = null; this.hak.lupa(null); } else { q.x = p[0]; q.y = p[1]; this.hak.lupa(p); return; } }
    if (this.tryb === 'dwa' && this.pal.size === 2) {
      q.x = p[0]; q.y = p[1]; const D = this.dwaT, [a, b] = [...this.pal.values()];
      if (!D.ruch) { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, r = Math.hypot(a.x - b.x, a.y - b.y); if (Math.hypot(mx - D.x, my - D.y) < 6 && Math.abs(r - D.r) < 8 && Math.hypot(a.x - a.x0, a.y - a.y0) < 10 && Math.hypot(b.x - b.x0, b.y - b.y0) < 10) return; D.ruch = true; if (!this.ruszone) { this.ruszone = true; this.hak.poczatek(); } this.el.classList.add('ciagnie'); }
      if (this.lot) this.przerwij(); this.gestem = true; this.paT = e.timeStamp; this.hak.wlasny(); this.hak.zadanie(); return;
    }
    if (q.wyc) { const w = q.wyc; if (e.timeStamp - w.t < 150 || Math.hypot(p[0] - w.x, p[1] - w.y) < 26) return; this.ster(p[0] - w.x, p[1] - w.y, q.typ === 'touch'); q.wyc = null; q.x = q.x0 = p[0]; q.y = q.y0 = p[1]; this.tryb = null; this.tOst = e.timeStamp; this.lnC = null; return; }   // palec, który został po szczypaniu, nie szarpie widokiem
    if (this.tryb === 'zoom1') { this.zoomJednym(p, q, e.timeStamp); return; }
    const dot = q.typ === 'touch'; if (!this.ruszone && Math.hypot(p[0] - q.x0, p[1] - q.y0) < (dot ? 8 : 4)) return; if (this.lot) this.przerwij();
    if (!this.ruszone) { clearTimeout(this.tPrz); this.ruszone = true; this.ster(p[0] - q.x0, p[1] - q.y0, dot); q.x = p[0]; q.y = p[1]; this.el.classList.add('ciagnie'); this.hak.najazd(null); this.hak.poczatek(); this.gestem = true; this.tOst = e.timeStamp; return; }
    let dx = p[0] - q.x, dy = p[1] - q.y; q.x = p[0]; q.y = p[1]; const dt = Math.max(4, e.timeStamp - this.tOst); this.tOst = e.timeStamp; this.gestem = true;
    if (q.prz) { this.hak.wlasny(); this.przesun(dx, dy); this.pred(dt, 0, 0, dx, dy); this.hak.zadanie(); return; }
    if (q.przech) { const [sx, sy] = this.srodekEkranu(); this.hak.wlasny(); this.ro = zawin(this.ro + (Math.atan2(p[1] - sy, p[0] - sx) - Math.atan2(p[1] - dy - sy, p[0] - dx - sx)) / RAD); this.licz(); this.hak.zadanie(); return; }
    [dx, dy] = odkrec(dx, dy, this.ro);                                                                                              // po przechyle palec w bok nadal obraca w bok ekranu
    // drżenie palca przy ruchu prawie idealnie poziomym (pionowym) nie przechyla (nie kręci); od ok. 10° odchylenia druga oś dochodzi płynnie, od 18° działa w pełni
    if (dot) { const g = Math.exp(-Math.hypot(dx, dy) / 45), X = this.sx = this.sx * g + dx, Y = this.sy = this.sy * g + dy, l = Math.hypot(X, Y) || 1; dx *= sm(.1, .3, Math.abs(X) / l); dy *= sm(.1, .3, Math.abs(Y) / l); }
    const a = -dx * this.kat[0] * this.zn, b = dy * this.kat[1]; if (a || b) this.obrot(a, b); this.pred(dt, a, b, 0, 0); this.hak.zadanie();
  }
  /** stopnie na piksel [w bok, w pionie]: z daleka spokojnie, z bliska wolniej, ale zawsze tyle, żeby jednym pociągnięciem zajrzeć od góry */
  czulosc(dot) { const kr = Math.min(this.W, this.H), gr = ogr(205 / kr, .2, .5), k = ogr(57.3 / (this.skala * (dot && this.m > 1.6 ? czesc(this.cel).R : 92)), dot ? Math.min(gr, 95 / kr) : .09, gr); return [k, dot ? Math.max(k, Math.min(gr, ogr(125 / kr, .2, .32))) : k]; }
  zoomJednym(p, q, t) {
    this.kotP = null; const z = this.z1; let dy = p[1] - z.y; q.x = p[0]; q.y = p[1]; if (!z.rusz) { if (Math.abs(dy) < 7) return; z.rusz = true; z.y += Math.sign(dy) * 7; dy = p[1] - z.y; this.ruszone = true; this.hak.poczatek(); this.hak.wlasny(); }          // przy wolnych klatkach pierwszy zgłoszony ruch bywa długi – też się liczy
    const [lo, hi] = this.granice(); let c = z.ln + dy * .0078; if (c > hi) c = hi + (c - hi) * .2; if (c < lo) c = lo + (c - lo) * .2; const d = c - this.lnS; this.lnS = c; z.dl *= Math.min(1, Math.exp(-Math.abs(d) * 1.2)); this.przypnij(z.p, z.sx, z.sy, z.dl); this.gestem = true; this.tOst = t; this.hak.zadanie();
  }
  /** prędkość palca z ostatnich ok. 40 ms */
  pred(dt, a, b, x, y, s = 0) { const q = 1 - Math.exp(-dt / 38), W = this.vw = (this.vw || 0) * (1 - q) + q, w = q / W, v = this.v; v.az += (a / dt - v.az) * w; v.el += (b / dt - v.el) * w; v.x += (x / dt - v.x) * w; v.y += (y / dt - v.y) * w; v.s += (s / dt - v.s) * w; }
  palce(t = this.paT) {
    this.paT = null; if (t == null || this.pal.size < 2) return; this.kotP = null;                                                  // przesunięcie i przybliżenie wybierają nowy punkt obrotu, samo obracanie – nie
    const [a, b] = [...this.pal.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, r = Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), k = Math.atan2(b.y - a.y, b.x - a.x), d = this.dwa;
    if (!d) { const p = this.hak.punktPod(mx, my); this.dwa = { mx, my, r, k, p, dl: this.glebokosc(p) - this.D, sk: this.dwaT ? Math.atan2(Math.sin(k - this.dwaT.k), Math.cos(k - this.dwaT.k)) : 0, sr: 0, kreci: false }; this.tOst = t; this.vw = 0; return; }
    let dk = k - d.k; if (dk > Math.PI) dk -= 2 * Math.PI; if (dk < -Math.PI) dk += 2 * Math.PI; const [lo, hi] = this.granice(), sur = Math.log(r / d.r); let dl = sur * (a.typ === 'touch' ? 1.25 : 1); if ((this.lnS < lo && dl < 0) || (this.lnS > hi && dl > 0)) dl *= .25;
    d.sk += dk; d.sr += sur; if (!d.kreci && Math.abs(d.sk) > PROG_SKRETU && Math.abs(d.sr) < .3) d.kreci = true;
    this.lnS += dl; d.dl *= Math.min(1, Math.exp(-Math.abs(dl) * 1.2)); if (d.kreci) this.ro = zawin(this.ro + dk / RAD);
    const dt = Math.max(4, t - this.tOst); this.tOst = t; this.pred(dt, 0, 0, mx - d.mx, my - d.my, dl); this.przypnij(d.p, mx, my, d.dl); d.mx = mx; d.my = my; d.r = r; d.k = k; this.lnC = null;
  }
  gora(e, anul) {
    const q = this.pal.get(e.pointerId); if (!q) return; if (this.paT != null) this.palce(); this.pal.delete(e.pointerId); clearTimeout(this.tPrz); try { this.el.releasePointerCapture(e.pointerId); } catch { /* */ } const t = e.timeStamp;
    if (this.tryb === 'lupa') { this.tryb = null; this.hak.lupa(null, !anul); this.hak.zadanie(); return; }
    if (this.pal.size) {                                                                                                               // z dwóch palców został jeden: rozpęd przybliżania, a ten palec czeka
      const z = [...this.pal.values()][0], d = this.dwa; z.wyc = { t, x: z.x, y: z.y };
      if (d && t - this.tOst < 70 && !this.bezRuchu && Math.abs(this.v.s) > .0007) { const [lo, hi] = this.granice(); this.lnC = ogr(this.lnS + ogr(this.v.s * 120, -.38, .38), Math.min(lo, this.lnS), Math.max(hi, this.lnS)); this.kot = { p: d.p, sx: d.mx, sy: d.my, dl: d.dl, t: performance.now() }; this.v.x = this.v.y = 0; }
      this.dwa = null; this.kotOb = null; this.hak.zadanie(); return;
    }
    this.el.classList.remove('ciagnie'); this.dwa = null; const tr = this.tryb; this.tryb = null; if (t - this.tOst > 90 || this.bezRuchu || anul) this.v = ZERO(); { const v = this.v; v.az = ogr(v.az, -.32, .32); v.el = ogr(v.el, -.12, .12); v.x = ogr(v.x, -2.2, 2.2); v.y = ogr(v.y, -2.2, 2.2); }
    if (tr === 'dwa') { const D = this.dwaT; this.dwaT = null; if (D && !D.ruch && !anul && t - D.t0 < 380) this.hak.oddal([D.x, D.y]); else if (!this.bezRuchu && Math.abs(this.ro) < PROSTUJ && Math.abs(this.ro) > .05) this.mag = { ro: 0 }; this.hak.zadanie(); return; }
    if (tr === 'zoom1') { const z = this.z1; this.z1 = null; this.v = ZERO(); if (!z.rusz && !anul) this.hak.klik([q.x0, q.y0], q.typ, true, q.cel); this.hak.zadanie(); return; }
    if (this.ruszone && q.typ === 'touch' && !q.prz) this.magnes();
    if (!this.ruszone && !anul && t - q.t0 < 650 && q.stop !== 'rozped' && q.stop !== 'pozne') {                                      // dotknięcie rozpędzonego człowieka tylko go zatrzymuje
      this.v = ZERO(); const p = [q.x0, q.y0];
      if (q.typ === 'touch') {
        const nap = q.cel && q.cel.closest && q.cel.closest('[data-napis]'), wyk = () => this.hak.klik(p, q.typ, false, q.cel, q.stop === 'lot'); this.ostSt = { t, p };
        if (nap) wyk(); else { this.hak.nacisk(p); const st = this.stuk = { t, p, wyk, tim: setTimeout(() => { st.tim = setTimeout(() => { if (this.stuk === st) this.stuk = null; wyk(); }, 30); }, 255) }; }   // krótka chwila na drugie stuknięcie; nerw podświetla się od razu
      } else { const o = this.ostKlik, dwa = o && t - o.t < 340 && Math.hypot(o.p[0] - p[0], o.p[1] - p[1]) < 26; this.ostKlik = dwa ? null : { t, p }; if (e.button !== 2) this.hak.klik(p, q.typ, dwa, q.cel); }
    }
    this.hak.zadanie();
  }
  /** po puszczeniu palca obrót dojeżdża równo do tyłu albo boku, jeśli i tak zatrzymałby się tuż obok (tylko na całej postaci); z przodu nie – mózgowie widziane dokładnie na wprost przypomina maskę. Pochylenie wraca do wyjściowego (el0) */
  magnes() {
    if (this.bezRuchu) return; const M = {}, prosto = Math.abs(this.ro) < PROSTUJ;
    if (prosto && Math.abs(this.ro) > .05) M.ro = 0;
    if (this.m <= 1.7 && prosto && Math.cos(this.elw * RAD) > .2) {
      const v = this.v, T = 290, kon = this.az + v.az * T, cel = Math.round(kon / 90) * 90, d = cel - kon, el = this.elw + v.el * T;
      if (((cel % 360) + 360) % 360 !== 0 && Math.abs(d) < (Math.abs(v.az) > .02 ? 12 : 5)) { M.az = cel; M.ta = Math.abs(v.az) > .01 && (cel - this.az) / v.az > 0 ? ogr((cel - this.az) / v.az, 170, 430) : 190; v.az = 0; } const e0 = this.el0 || 0; if (Math.abs(el - e0) < 6 && Math.abs(this.elw - e0) > .05) { M.el = e0; M.te = 230; v.el = 0; }
    }
    if (M.az != null || M.el != null || M.ro != null) this.mag = M;
  }
  krokMagnesu(dt) { const M = this.mag; let a = 0, b = 0; if (M.az != null) { const d = M.az - this.az; a = Math.abs(d) < .06 ? d : d * (1 - Math.exp(-dt / M.ta)); if (a === d) M.az = null; } if (M.el != null) { const d = M.el - this.elw; b = Math.abs(d) < .06 ? d : d * (1 - Math.exp(-dt / M.te)); if (b === d) M.el = null; } if (M.ro != null) { const d = zawin(M.ro - this.ro), c = Math.abs(d) < .06 ? d : d * (1 - Math.exp(-dt / 190)); this.ro += c; if (c === d) { this.ro = M.ro; M.ro = null; } } if (a || b) this.obrot(a, b); if (M.az == null && M.el == null && M.ro == null) { this.mag = null; this.az = zawin(this.az); } }
  kolko(e) {
    e.preventDefault(); this.kotP = null; const p = this.poz(e), mn = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 400 : 1;
    // gładzik (małe, ułamkowe kroki albo ruch w bok): dwa palce przesuwają; ctrl = rozsuwanie palców; kółko myszy przybliża
    const gl = !e.ctrlKey && e.deltaMode === 0 && (e.deltaX !== 0 || Math.abs(e.deltaY) < 40 || (this.gladz && e.timeStamp - this.gladz < 400)); if (this.lot) this.przerwij(); this.hak.wlasny(); this.mag = null; this.v = ZERO();
    if (gl) { this.gladz = e.timeStamp; this.przesun(-e.deltaX, -e.deltaY); this.gestem = true; this.hak.zadanie(); return; }
    let d = ogr(e.deltaY * mn, -240, 240) * (e.ctrlKey ? .0085 : .00165); this.przybliz(Math.exp(-d), p);
  }
  /** płynne przybliżenie k razy wokół punktu ekranu */
  przybliz(k, p = this.srodekEkranu()) {
    const [lo, hi] = this.granice(), o = this.kot, t = performance.now(); this.lnC = ogr((this.lnC ?? this.lnS) + Math.log(k), lo, hi);
    if (!o || t - o.t > 420 || Math.hypot(o.sx - p[0], o.sy - p[1]) > 10) { const q = this.hak.punktPod(p[0], p[1]); this.kot = { p: q, sx: p[0], sy: p[1], dl: this.glebokosc(q) - this.D, t }; } else o.t = t;
    this.gestem = true; if (this.bezRuchu) { this.krok(1e4); this.skok = true; } this.hak.zadanie();
  }
  przesun(dx, dy) { this.kotP = null; const s = this.skala, { R, U } = this; for (let i = 0; i < 3; i++) this.cel[i] -= (R[i] * dx - U[i] * dy) / s; this.licz(); }
  obrot(a, b) {
    if (!this.kotOb) { const p = this.kotP || (this.kotP = this.hak.osObrotu()), o = this.rzut(p[0], p[1], p[2], []); this.kotOb = { p, sx: o[0], sy: o[1], dl: this.glebokosc(p) - this.D }; }
    this.elw = zawin(this.elw + b); this.az += a;                                                                                     // przez biegun bez oporu const k = this.kotOb; k.dl *= Math.exp(-(Math.abs(a) + Math.abs(b)) / 14); this.przypnij(k.p, k.sx, k.sy, k.dl);
  }
  // ——— ruch własny ———
  przerwij() { const l = this.lot; this.lot = null; this.lnC = null; this.kot = null; if (l) l.ok(false); }
  /** ujęcie zapisane głową do góry (wysokość w −90…90); patrzy się z tego samego miejsca */
  prosty() { return rownowazne(this.az, this.elw, this.ro); }
  /** lot do {az, el, cel, skala}; droga łagodnie oddala się po drodze (van Wijk). Ujęcie nazwane (z az albo el: przycisk, lista, karta) stawia obraz prosto; sam dolot do punktu zostawia obrót */
  lec(B, czas) {
    const nazwane = B.az != null || B.el != null; if (nazwane) { const q = this.prosty(); this.az = q.az; this.elw = q.el; this.ro = q.ro; }
    const A = { az: this.az, el: this.elw, ro: this.ro, cel: this.cel.slice(), w: 1 / this.skala }, da = B.az == null ? 0 : zawin(B.az - A.az), dr = nazwane ? zawin((B.ro || 0) - A.ro) : 0, b = { az: A.az + da, el: B.el ?? A.el, ro: A.ro + dr, cel: B.cel || A.cel, w: 1 / (B.skala || this.skala) }; this.przerwij(); this.v = ZERO(); this.mag = null; this.kotOb = this.kotP = null;
    if (this.bezRuchu || czas === 0) { this.az = b.az; this.elw = b.el; this.ro = zawin(b.ro); this.cel = b.cel.slice(); this.lnS = -Math.log(b.w); this.skok = true; this.licz(); this.hak.zadanie(); return Promise.resolve(true); }
    const d = Math.hypot(...b.cel.map((x, i) => x - A.cel[i])) * 1e-3, w0 = A.w, w1 = b.w, rho = 1.25, r2 = rho * rho, r4 = r2 * r2; let S, f;
    if (d < 1e-4) { S = Math.log(w1 / w0) / rho; f = t => [t, w0 * Math.exp(rho * t * S)]; }
    else { const b0 = (w1 * w1 - w0 * w0 + r4 * d * d) / (2 * w0 * r2 * d), b1 = (w1 * w1 - w0 * w0 - r4 * d * d) / (2 * w1 * r2 * d), q0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), q1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1); S = (q1 - q0) / rho; f = t => { const s = t * S; return [w0 / (r2 * d) * (Math.cosh(q0) * Math.tanh(rho * s + q0) - Math.sinh(q0)), w0 * Math.cosh(q0) / Math.cosh(rho * s + q0)]; }; }
    const T0 = czas || ogr(520 + 330 * Math.abs(S) + 3.2 * Math.max(Math.abs(da), Math.abs(dr)), 620, 1900); return new Promise(ok => { this.lot = { A, b, f, t: 0, T: T0, ok, cal: !!B.cal }; this.hak.zadanie(); });
  }
  /** jeden krok ruchu; true = coś się jeszcze rusza */
  krok(dt) {
    let r = !!this.skok; this.skok = false; if (this.paT != null) this.palce(); const M = this.mar, C = this.marC;
    for (const k in C) if (M[k] !== C[k]) { const q = this.bezRuchu ? 1 : 1 - Math.exp(-dt / 110); M[k] += (C[k] - M[k]) * q; if (Math.abs(C[k] - M[k]) < .3) M[k] = C[k]; r = true; }
    if (this.lot) {
      const L = this.lot; L.t = Math.min(1, L.t + dt / L.T); const x = L.t, t = x < .5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2, e = .35 * (x * x * (3 - 2 * x)) + .65 * t, [u, w] = L.f(e);
      this.az = L.A.az + (L.b.az - L.A.az) * e; this.elw = L.A.el + (L.b.el - L.A.el) * e; this.ro = L.A.ro + (L.b.ro - L.A.ro) * e; for (let i = 0; i < 3; i++) this.cel[i] = L.A.cel[i] + (L.b.cel[i] - L.A.cel[i]) * u; this.lnS = -Math.log(w); r = true;
      if (L.t >= 1) { this.az = zawin(L.b.az); this.elw = L.b.el; this.ro = zawin(L.b.ro); this.cel = L.b.cel.slice(); this.lnS = -Math.log(L.b.w); this.lot = null; L.ok(true); }
    } else {
      if (this.lnC != null) { const d = this.lnC - this.lnS, q = 1 - Math.exp(-dt / 62), k = this.kot; let x = d * q; if (Math.abs(d) < .0012) { x = d; this.lnC = null; } this.lnS += x; if (k) { k.dl *= Math.exp(-Math.abs(x) * 1.3); this.przypnij(k.p, k.sx, k.sy, k.dl); } r = true; }
      if (!this.pal.size) {
        const v = this.v, g = Math.exp(-dt / 290); if (Math.abs(v.az) + Math.abs(v.el) > .0035) { this.obrot(v.az * dt, v.el * dt); r = true; } else v.az = v.el = 0; if (Math.abs(v.x) + Math.abs(v.y) > .012) { this.przesun(v.x * dt, v.y * dt); r = true; } else v.x = v.y = 0; if (this.mag) { this.krokMagnesu(dt); r = true; } v.az *= g; v.el *= g; v.x *= g; v.y *= g;
        const [lo, hi] = this.granice(); if (this.lnC == null) { const l1 = Math.log(Math.min(this.calosc(), this.calosc(this.marC))), z = this.lnS < l1 ? l1 : this.lnS > hi ? hi : null; if (z != null) { const q = 1 - Math.exp(-dt / 90); this.lnS += (z - this.lnS) * q; if (Math.abs(z - this.lnS) < .001) this.lnS = z; else r = true; } }
        // miękkie granice: im dalej, tym bliżej środka postaci; na całym człowieku – dokładnie pośrodku
        const luz = ogr((this.skala / Math.min(this.calosc(), this.calosc(this.marC)) - 1.02) / 1.1, 0, 1); for (let i = 0; i < 3; i++) { const a = SRODEK[i] + (PUDLO[i][0] - SRODEK[i]) * luz, b = SRODEK[i] + (PUDLO[i][1] - SRODEK[i]) * luz, c = this.cel[i], z = ogr(c, a, b); if (Math.abs(z - c) > .05) { const q = 1 - Math.exp(-dt / 150); this.cel[i] += (z - c) * q; if (Math.abs(z - this.cel[i]) < .3) this.cel[i] = z; r = true; } }
        if (this.m > 1.7) { const k = czesc(this.cel), nad = k.d - Math.min(...this.wolne(this.marB)) / this.skala * .25; if (nad > .3) { const x = Math.min(1, nad / k.l) * (this.bezRuchu ? 1 : 1 - Math.exp(-dt / 150)); for (let i = 0; i < 3; i++) this.cel[i] += (k.o[i] - this.cel[i]) * x; r = true; } }   // po odsunięciu w pustkę kadr wraca do najbliższej części ciała
      }
    }
    this.licz(); return r;
  }
  leci() { return !!this.lot; }
  wRuchu() { return !!this.lot || !!this.mag || this.lnC != null || (this.pal.size && this.ruszone) || Math.abs(this.v.az) + Math.abs(this.v.el) + Math.abs(this.v.x) + Math.abs(this.v.y) > .004; }
  rozmiar(W, H) { const m = this.m, pierw = this.W <= 1; this.W = Math.max(1, W); this.H = Math.max(1, H); if (pierw || !isFinite(m) || m <= 0) { this.lnS = Math.log(this.calosc()); this.cel = SRODEK.slice(); } else this.lnS = Math.log(m * this.calosc()); this.licz(); this.celCalosci(); }
  /** m = marginesy zajęte przez panele; stoj: obraz zostaje na miejscu (karta wysuwa się po wyborze); baz = marginesy bez karty – od nich liczy się powiększenie */
  /** trwa lot do całej postaci, a zmieniło się wolne miejsce (karta, obrót tabletu, odsłonięta zakładka) – cel lotu też się zmienia */
  celCalosci() { const l = this.lot; if (!l || !l.cal) return; this.lot = null; this.lec({ az: l.b.az, el: l.b.el, ro: l.b.ro, cel: l.b.cel, skala: this.calosc(), cal: true }, Math.max(350, (1 - l.t) * l.T)).then(l.ok); }
  margines(m, odRazu, stoj, baz) {
    const p = this.m, c0 = this.calosc(); Object.assign(this.marC, m); Object.assign(this.marB, baz || m);
    if (stoj) { this.przerwij(); const c = this.cel.slice(), x = this.cx, y = this.cy; Object.assign(this.mar, this.marC); this.przypnij(c, x, y, 0); this.kotOb = null; this.dwa = null; this.skok = true; } else if (odRazu || this.bezRuchu) Object.assign(this.mar, this.marC);
    if (Math.abs(this.calosc() / c0 - 1) > 1e-4) this.celCalosci();
    if (p < 1.12 && !this.lot && Math.abs(this.calosc() / c0 - 1) > 1e-4) this.lnC = Math.log(this.calosc() * Math.max(1, p)); this.hak.zadanie();
  }
  zwolnij() { clearTimeout(this.tPrz); if (this.stuk) clearTimeout(this.stuk.tim); for (const f of this.nasl) f(); }
}
const KULA = [0, 0, 0];
