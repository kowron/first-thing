import sys
B='/tmp/claude-0/s/560123589124/scratchpad/'
def zm(p,L):
    s=open(p).read()
    for a,b in L:
        if b in s: continue
        assert s.count(a)==1,(p,s.count(a),a[:110]); s=s.replace(a,b)
    open(p,'w').write(s)
GEST='''  // ——— gesty ———
  // Dotyk: jeden palec w bok = obrót (powierzchnia idzie za palcem), w pionie = na całej postaci przechył, po przybliżeniu jazda wzdłuż ciała;
  // dwa palce = przybliżanie i przesuwanie (skręt dopiero po wyraźnym obrocie palców), stuknięcie dwoma = oddalenie, dwa stuknięcia = przybliżenie,
  // dwa stuknięcia z przeciągnięciem = przybliżanie jednym palcem, przytrzymanie = lupa z nazwą. Mysz i rysik bez zmian: przeciąganie obraca, prawy przycisk przesuwa.
  poz(e) { const r = this.el.getBoundingClientRect(); return [(e.clientX - r.left) * (this.W / (r.width || 1)), (e.clientY - r.top) * (this.H / (r.height || 1))]; }
  dol(e) {
    if (e.pointerType === 'mouse' && e.button > 2) return; const p = this.poz(e), dot = e.pointerType === 'touch', st = this.stuk; if (this.pal.size >= 2) return;       // trzeci palec i nasada dłoni nie mieszają
    const q = { x: p[0], y: p[1], x0: p[0], y0: p[1], t0: e.timeStamp, typ: e.pointerType, prz: e.button === 1 || e.button === 2 || e.shiftKey, cel: e.target, wyc: null }; this.pal.set(e.pointerId, q);
    try { this.el.setPointerCapture(e.pointerId); } catch { /* syntetyczne zdarzenia */ }
    const lecial = !!this.lot; this.przerwij(); this.v = { az: 0, el: 0, x: 0, y: 0, j: 0, s: 0 }; this.mag = null; this.tOst = e.timeStamp; clearTimeout(this.tPrz);
    if (this.pal.size === 1) {
      this.ruszone = false; this.kotOb = null; this.os = null; this.tryb = null; this.dwaT = null; this.sx = this.sy = 0;
      if (dot && st && e.timeStamp - st.t < 330 && Math.hypot(st.p[0] - p[0], st.p[1] - p[1]) < 46) { clearTimeout(st.tim); this.stuk = null; this.tryb = 'zoom1'; const w = this.hak.punktPod(p[0], p[1]); this.z1 = { p: w, sx: p[0], sy: p[1], dl: this.glebokosc(w) - this.D, y: p[1], ln: this.lnS, rusz: false }; }
      else if (dot && this.hak.lupa && !lecial) { const id = e.pointerId; this.tPrz = setTimeout(() => { this.tPrz = setTimeout(() => { if (this.pal.size === 1 && this.pal.has(id) && !this.ruszone && !this.tryb && this.hak.lupa([q.x, q.y]) !== false) { this.tryb = 'lupa'; try { navigator.vibrate && navigator.vibrate(8); } catch { /* */ } } }, 40); }, 340); }       // dwa kroki: na zajętym telefonie najpierw dochodzą zaległe ruchy palca
    } else {
      if (this.tryb === 'lupa') this.hak.lupa(null); const [a, b] = [...this.pal.values()]; this.tryb = 'dwa'; this.dwa = null; for (const z of [a, b]) { z.wyc = null; z.x0 = z.x; z.y0 = z.y; } this.dwaT = { t0: Math.min(a.t0, b.t0), ruch: this.ruszone, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, r: Math.hypot(a.x - b.x, a.y - b.y) };
    }
  }
  rusz(e) {
    const p = this.poz(e), q = this.pal.get(e.pointerId); if (!q) { if (e.pointerType !== 'touch' && !this.pal.size) this.hak.najazd(p, e); return; }
    if (this.tryb === 'lupa') { if (e.timeStamp - q.t0 < 330 && Math.hypot(p[0] - q.x0, p[1] - q.y0) > 8) { this.tryb = null; this.hak.lupa(null); } else { q.x = p[0]; q.y = p[1]; this.hak.lupa(p); return; } }       // spóźniony ruch na zaciętym ekranie to jednak przeciąganie
    if (this.tryb === 'dwa' && this.pal.size === 2) { q.x = p[0]; q.y = p[1]; const D = this.dwaT, [a, b] = [...this.pal.values()]; if (!D.ruch) { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, r = Math.hypot(a.x - b.x, a.y - b.y); if (Math.hypot(mx - D.x, my - D.y) < 6 && Math.abs(r - D.r) < 8 && Math.hypot(a.x - a.x0, a.y - a.y0) < 10 && Math.hypot(b.x - b.x0, b.y - b.y0) < 10) return; D.ruch = true; if (!this.ruszone) { this.ruszone = true; this.hak.poczatek(); } this.el.classList.add('ciag'); } this.gestem = true; this.palce(e.timeStamp); this.hak.wlasny(); this.hak.zadanie(); return; }
    if (q.wyc) { if (e.timeStamp - q.wyc.t < 150 || Math.hypot(p[0] - q.wyc.x, p[1] - q.wyc.y) < 26) return; q.wyc = null; q.x0 = p[0]; q.y0 = p[1]; this.tryb = null; this.kotOb = null; this.os = 'hv'; q.x = p[0]; q.y = p[1]; this.tOst = e.timeStamp; this.lnC = null; this.v = { az: 0, el: 0, x: 0, y: 0, j: 0, s: 0 }; return; }       // palec, który został po szczypaniu, nie szarpie widokiem
    if (this.tryb === 'zoom1') { this.zoomJednym(p, q, e.timeStamp); return; }
    const dot = q.typ === 'touch'; if (!this.ruszone && Math.hypot(p[0] - q.x0, p[1] - q.y0) < (dot ? 8 : 4)) return;
    if (!this.ruszone) { const ax = Math.abs(p[0] - q.x0), ay = Math.abs(p[1] - q.y0); clearTimeout(this.tPrz); this.ruszone = true; this.os = !dot ? 'hv' : ax > ay * 1.7 ? 'h' : ay > ax * 1.7 ? 'v' : 'hv'; q.x = p[0]; q.y = p[1]; this.el.classList.add('ciag'); this.hak.najazd(null); this.hak.poczatek(); this.gestem = true; this.tOst = e.timeStamp; return; }
    let dx = p[0] - q.x, dy = p[1] - q.y; q.x = p[0]; q.y = p[1]; const dt = Math.max(4, e.timeStamp - this.tOst); this.tOst = e.timeStamp; this.gestem = true;
    if (q.prz) { this.hak.wlasny(); this.przesun(dx, dy); this.pred(dt, 0, 0, dx, dy); this.hak.zadanie(); return; }
    // oś ruchu: wyraźnie poziomy albo pionowy gest trzyma się swojej osi, dopóki palec wyraźnie nie skręci
    this.sx = this.sx * .9 + dx; this.sy = this.sy * .9 + dy; if (this.os === 'h') { if (Math.abs(this.sy) > 26 && Math.abs(this.sy) > Math.abs(this.sx) * .8) this.os = 'hv'; else dy = 0; } else if (this.os === 'v') { if (Math.abs(this.sx) > 26 && Math.abs(this.sx) > Math.abs(this.sy) * .8) this.os = 'hv'; else dx = 0; }
    const k = this.czulosc(), w = dot && this.jazda !== false ? sm(1.18, 1.6, this.m) : 0, kel = dy * k * (1 - w); if (dx || kel) this.obrot(-dx * k, kel); if (w && dy) { this.jedz(dy * w); this.hak.wlasny(); } this.pred(dt, -dx * k, kel, 0, 0, dy * w); this.hak.zadanie();
  }
  /** stopnie na piksel: z daleka spokojnie, z bliska tyle, żeby powierzchnia szła za palcem, a nie uciekała */
  czulosc() { return ogr(57.3 / (this.skala * 92), .09, ogr(205 / Math.min(this.W, this.H), .2, .5)); }
  /** jazda wzdłuż ciała (oś pionowa człowieka): treść idzie za palcem; za głową i stopami opór */
  jedz(dy) { const [a, b] = PUD[2], z = this.cel[2], s = this.skala * Math.max(.45, Math.cos(this.elw * RAD)); let d = dy / s; if ((z > b && d > 0) || (z < a && d < 0)) d *= .28; this.cel[2] += d; this.jech = (this.jech || 0) + Math.abs(dy); if (this.kotOb) { if (this.jech > 70) { this.kotOb = null; this.jech = 0; } else { this.licz(); const k = this.kotOb, o = this.rzut(k.p[0], k.p[1], k.p[2], []); k.sx = o[0]; k.sy = o[1]; k.dl = this.glebokosc(k.p) - this.D; } } this.licz(); }
  zoomJednym(p, q, t) {
    const z = this.z1, dy = p[1] - z.y; q.x = p[0]; q.y = p[1]; if (!z.rusz) { if (Math.abs(dy) < 7) return; z.rusz = true; z.y = p[1]; this.ruszone = true; this.hak.poczatek(); this.hak.wlasny(); this.tOst = t; return; }
    const [lo, hi] = this.granice(); let c = z.ln + dy * .0078; if (c > hi) c = hi + (c - hi) * .2; if (c < lo) c = lo + (c - lo) * .2; const d = c - this.lnS; this.lnS = c; z.dl *= Math.min(1, Math.exp(-Math.abs(d) * 1.2)); this.przypnij(z.p, z.sx, z.sy, z.dl); this.gestem = true; this.tOst = t; this.hak.zadanie();
  }
  pred(dt, a, b, x, y, j = 0, s = 0) { const w = Math.min(1, dt / 45), v = this.v; v.az += (a / dt - v.az) * w; v.el += (b / dt - v.el) * w; v.x += (x / dt - v.x) * w; v.y += (y / dt - v.y) * w; v.j += (j / dt - v.j) * w; v.s += (s / dt - v.s) * w; }
  palce(t) {
    const [a, b] = [...this.pal.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, r = Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), k = Math.atan2(b.y - a.y, b.x - a.x), d = this.dwa;
    if (!d) { const p = this.hak.punktPod(mx, my); this.dwa = { mx, my, r, k, p, dl: this.glebokosc(p) - this.D, sk: 0, sr: 0, kreci: false }; this.tOst = t; return; }
    let dk = k - d.k; if (dk > Math.PI) dk -= 2 * Math.PI; if (dk < -Math.PI) dk += 2 * Math.PI; const [lo, hi] = this.granice(), sur = Math.log(r / d.r); let dl = sur * (a.typ === 'touch' ? 1.25 : 1); if ((this.lnS < lo && dl < 0) || (this.lnS > hi && dl > 0)) dl *= .25;
    d.sk += dk; d.sr += sur; if (!d.kreci && Math.abs(d.sk) > .26 && Math.abs(d.sr) < .3) d.kreci = true;       // skręt palcami obraca człowieka dopiero po ok. 15° i tylko wtedy, gdy to nie jest szczypanie
    this.lnS += dl; d.dl *= Math.min(1, Math.exp(-Math.abs(dl) * 1.2)); if (d.kreci) this.az += dk / RAD * .9; const dt = Math.max(4, t - this.tOst); this.tOst = t; this.pred(dt, 0, 0, mx - d.mx, my - d.my, 0, dl); this.przypnij(d.p, mx, my, d.dl); d.mx = mx; d.my = my; d.r = r; d.k = k; this.lnC = null;
  }
  gora(e, anul) {
    const q = this.pal.get(e.pointerId); if (!q) return; this.pal.delete(e.pointerId); clearTimeout(this.tPrz); try { this.el.releasePointerCapture(e.pointerId); } catch { /* */ } const t = e.timeStamp;
    if (this.tryb === 'lupa') { this.tryb = null; this.hak.lupa(null, !anul); this.hak.zadanie(); return; }
    if (this.pal.size) {       // z dwóch palców został jeden: rozpęd przybliżania, a ten palec czeka
      const z = [...this.pal.values()][0], d = this.dwa; z.wyc = { t, x: z.x, y: z.y }; if (d && t - this.tOst < 70 && !this.bezRuchu && Math.abs(this.v.s) > .0007) { const [lo, hi] = this.granice(); this.lnC = ogr(this.lnS + ogr(this.v.s * 120, -.38, .38), Math.min(lo, this.lnS), Math.max(hi, this.lnS)); this.kot = { p: d.p, sx: d.mx, sy: d.my, dl: d.dl, t: performance.now() }; this.v.x = this.v.y = 0; } this.dwa = null; this.kotOb = null; this.hak.zadanie(); return;
    }
    this.el.classList.remove('ciag'); this.dwa = null; this.jech = 0; const tr = this.tryb; this.tryb = null; if (t - this.tOst > 90 || this.bezRuchu) this.v = { az: 0, el: 0, x: 0, y: 0, j: 0, s: 0 }; { const v = this.v; v.az = ogr(v.az, -.32, .32); v.el = ogr(v.el, -.12, .12); v.x = ogr(v.x, -2.2, 2.2); v.y = ogr(v.y, -2.2, 2.2); v.j = ogr(v.j, -3.2, 3.2); }
    if (tr === 'dwa') { const D = this.dwaT; this.dwaT = null; if (D && !D.ruch && !anul && t - D.t0 < 380 && this.hak.oddal) this.hak.oddal([D.x, D.y]); this.hak.zadanie(); return; }
    if (tr === 'zoom1') { const z = this.z1; this.z1 = null; this.v = { az: 0, el: 0, x: 0, y: 0, j: 0, s: 0 }; if (!z.rusz && !anul) this.hak.klik([q.x0, q.y0], q.typ, true, q.cel); this.hak.zadanie(); return; }
    if (this.ruszone && q.typ === 'touch' && !q.prz) this.magnes();
    if (!this.ruszone && !anul && t - q.t0 < 650) {
      this.v = { az: 0, el: 0, x: 0, y: 0, j: 0, s: 0 }; const p = [q.x0, q.y0];
      if (q.typ === 'touch') { const nap = q.cel && q.cel.closest && q.cel.closest('.a3d-n'); if (nap) this.hak.klik(p, q.typ, false, q.cel); else { if (this.hak.nacisk) this.hak.nacisk(p); const st = this.stuk = { t, p, tim: setTimeout(() => { st.tim = setTimeout(() => { if (this.stuk === st) this.stuk = null; this.hak.klik(p, q.typ, false, q.cel); }, 30); }, 210) }; } }       // krótka chwila na drugie stuknięcie; naczynie podświetla się od razu
      else { const o = this.ostKlik, dwa = o && t - o.t < 340 && Math.hypot(o.p[0] - p[0], o.p[1] - p[1]) < 26; this.ostKlik = dwa ? null : { t, p }; if (e.button !== 2) this.hak.klik(p, q.typ, dwa, q.cel); }
    }
    this.hak.zadanie();
  }
  /** po puszczeniu palca obrót dojeżdża równo do przodu, tyłu albo boku, jeśli i tak zatrzymałby się tuż obok (tylko na całej postaci) */
  magnes() {
    if (this.bezRuchu || this.m > 1.7) return; const v = this.v, T = 290, kon = this.az + v.az * T, cel = Math.round(kon / 90) * 90, d = cel - kon, el = this.elw + v.el * T, M = {}; if (Math.abs(d) < (Math.abs(v.az) > .02 ? 13 : 6)) { M.az = cel; M.ta = Math.abs(v.az) > .01 && (cel - this.az) / v.az > 0 ? ogr((cel - this.az) / v.az, 170, 430) : 190; v.az = 0; } if (Math.abs(el) < 8 && Math.abs(this.elw) > .05) { M.el = 0; M.te = 230; v.el = 0; } if (M.az != null || M.el != null) this.mag = M;
  }
  krokMagnesu(dt) { const M = this.mag; let a = 0, b = 0; if (M.az != null) { const d = M.az - this.az; a = Math.abs(d) < .06 ? d : d * (1 - Math.exp(-dt / M.ta)); if (a === d) M.az = null; } if (M.el != null) { const d = M.el - this.elw; b = Math.abs(d) < .06 ? d : d * (1 - Math.exp(-dt / M.te)); if (b === d) M.el = null; } if (a || b) this.obrot(a, b); if (M.az == null && M.el == null) { this.mag = null; this.az = ((this.az + 180) % 360 + 360) % 360 - 180; } }
  /** obracanie z zewnątrz (figurka w panelu): swobodnie w obu osiach, z tym samym dociąganiem po puszczeniu */
  krec(dx, dy, dt = 16) { if (this.lot) this.przerwij(); this.mag = null; const k = .62; this.obrot(-dx * k, dy * k); this.pred(Math.max(4, dt), -dx * k, dy * k, 0, 0); this.gestem = true; this.hak.zadanie(); }
  pusc() { const v = this.v; v.az = ogr(v.az, -.32, .32); v.el = 0; this.magnes(); this.hak.zadanie(); }
'''
def kamera(p):
    s=open(p).read()
    if 'zoomJednym' in s: return
    i=s.index('  // ——— gesty ———'); j=s.index('  kolko(e) {'); s=s[:i]+GEST+s[j:]
    def r(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:100]); s=s.replace(a,b)
    r("ogr = (x, a, b) => Math.min(b, Math.max(a, x));","ogr = (x, a, b) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { const t = ogr((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };")
    r("this.v = { az: 0, el: 0, x: 0, y: 0 }; this.lot = null; this.pal = new Map();","this.v = { az: 0, el: 0, x: 0, y: 0, j: 0, s: 0 }; this.jazda = true; this.mag = null; this.stuk = null; this.lot = null; this.pal = new Map();")
    r("this.przerwij(); this.v = { az: 0, el: 0, x: 0, y: 0 }; this.kotOb = null;\n    if (this.bezRuchu || czas === 0)","this.przerwij(); this.v = { az: 0, el: 0, x: 0, y: 0, j: 0, s: 0 }; this.mag = null; this.kotOb = null;\n    if (this.bezRuchu || czas === 0)")
    r("else v.x = v.y = 0; v.az *= g;","else v.x = v.y = 0; if (Math.abs(v.j) > .012) { this.jedz(v.j * dt); r = true; } else v.j = 0; v.j *= Math.exp(-dt / 330); if (this.mag) { this.krokMagnesu(dt); r = true; } v.az *= g;")
    r("this.lnC = ogr((this.lnC ?? this.lnS) - d, lo, hi); this.v.x = this.v.y = 0;","this.lnC = ogr((this.lnC ?? this.lnS) - d, lo, hi); this.mag = null; this.v.x = this.v.y = this.v.j = 0;")
    r("wRuchu() { return !!this.lot ||","wRuchu() { return !!this.lot || !!this.mag || Math.abs(this.v.j) > .012 ||")
    r("  margines(m, od_razu) { const p = this.m; Object.assign(this.marC, m);","  /** stoj: obraz zostaje na miejscu (np. karta zwija się w trakcie gestu), zmienia się tylko wolny obszar */\n  margines(m, od_razu, stoj) { if (stoj && !this.lot) { const p = this.cel.slice(), x = this.cx, y = this.cy; Object.assign(this.marC, m); Object.assign(this.mar, this.marC); this.przypnij(p, x, y, 0); this.kotOb = null; this.dwa = null; this.skok = true; this.hak.zadanie(); return; } const p = this.m; Object.assign(this.marC, m);")
    r("zwolnij() { for (const f of this.nasl) f(); }","zwolnij() { clearTimeout(this.tPrz); if (this.stuk) clearTimeout(this.stuk.tim); for (const f of this.nasl) f(); }")
    open(p,'w').write(s)
for T in sys.argv[1:]:
    Z=B+T+'/silnik/'; kamera(Z+'atlas3d_src/kamera.js')
    zm(Z+'atlas3d_src/main.js',[
     ("poczatek: () => { this.oglPocz = true; }","poczatek: () => { this.oglPocz = true; if (this.na.ruch) this.na.ruch(); }, nacisk: p => { const t = this.traf(p[0], p[1], 22); if (t) this.ustNaj(t.n, null); }, oddal: () => { const K = this.K, s = K.skala / 2.3; K.lec(s < K.calosc() * 1.12 ? { cel: CALOSC.cel, skala: K.calosc() } : { skala: s }, 460); }, lupa: (p, wyb) => this.lupa(p, wyb)"),
     ("this.wybierz(null); }, 330);\n  }","this.wybierz(null); }, typ === 'touch' ? 0 : 330);\n  }\n"+'''  /** lupa pod przytrzymanym palcem: powiększony wycinek obrazu nad palcem, nazwa naczynia, po puszczeniu – wybór. p = null kończy */
  lupa(p, wyb) {
    let l = this.lup; if (!p) { if (!l) return; this.lup = null; l.e.remove(); this.ustNaj(-1); if (wyb && l.n >= 0) { const e = this.A.E[l.n]; if (this.na.wybor && this.na.wybor(e.id, e.str, 'lupa') === false) return; this.wybierz(e.id, { str: e.str }); } return; }
    if (this.rozkl || this.wejscie) return false; if (!l) { const e = document.createElement('div'), c = document.createElement('canvas'), b = document.createElement('b'); e.className = 'a3d-lupa'; e.append(c, b); this.el.append(e); const S = 148, d = Math.min(3, window.devicePixelRatio || 1); c.width = c.height = Math.round(S * d); l = this.lup = { e, c, b, S, d, n: -1, x: 0, y: 0, k: 2.3 }; this.dym.classList.remove('w'); }
    l.x = p[0]; l.y = p[1]; const t = this.traf(p[0], p[1], 13), n = t ? t.n : -1; if (n !== l.n || !l.b.textContent) { l.n = n; this.ustNaj(n, null); const e = n >= 0 ? this.A.E[n] : null; l.b.textContent = e ? (this.napisy.zak && this.napisy.zak(e.id, e.str) ? '?' : this.nazwa(e.id, e.str)) : 'przesuń palec na naczynie'; l.e.classList.toggle('jest', !!e); }
    const { W, H } = this.K, S = l.S, w = l.b.offsetWidth, gora = p[1] - S - 62 > 4, x = ogr(p[0] - S / 2, 6, W - S - 6), y = gora ? p[1] - S - 62 : ogr(p[1] - S / 2, 6, H - S - 40); l.e.style.transform = `translate(${gora ? x : p[0] < W / 2 ? Math.min(W - S - 6, p[0] + 58) : Math.max(6, p[0] - S - 58)}px,${y}px)`; void w; this.brud = true; this.zadanie(); return true;
  }
  rysujLupe() { const l = this.lup, c = l.c.getContext('2d'), Z = this.R.domElement, sk = Z.width / this.K.W, b = l.S / l.k, N = l.c.width; c.fillStyle = this.mNazwa === 'dzien' ? '#f6ecdd' : '#1d1311'; c.fillRect(0, 0, N, N); c.imageSmoothingQuality = 'high'; c.drawImage(Z, (l.x - b / 2) * sk, (l.y - b / 2) * sk, b * sk, b * sk, 0, 0, N, N); c.strokeStyle = this.mNazwa === 'dzien' ? '#3d2b20' : '#fff3e2'; c.lineWidth = 1.5 * l.d; c.beginPath(); c.arc(N / 2, N / 2, 7 * l.d, 0, 7); c.stroke(); }'''),
     ("R.render(C.skora, K.kam); if (this.rozkl) this.rozkl.rysuj(R);","R.render(C.skora, K.kam); if (this.rozkl) this.rozkl.rysuj(R); if (this.lup) this.rysujLupe();"),
     ("  margines(m) { this.K.margines(m);","  /** jeden palec w pionie: true = jazda wzdłuż ciała po przybliżeniu, false = zawsze przechył */\n  jazda(t) { if (t != null) this.K.jazda = !!t; return this.K.jazda; }\n  krec(dx, dy, dt) { this.koniecWejscia(); this.okol = null; this.K.krec(dx, dy, dt); }\n  pusc() { this.K.pusc(); }\n  margines(m, stoj) { this.K.margines(m, false, stoj);"),
    ])
    zm(Z+'atlas3d_src/motyw.js',[(".a3d-roz .a3d-n{font-size:14px;max-width:170px}",".a3d-roz .a3d-n{font-size:14px;max-width:170px}\n.a3d-lupa{position:absolute;left:0;top:0;width:148px;z-index:5;pointer-events:none;text-align:center;animation:a3d-lu .14s ease-out}.a3d-lupa canvas{display:block;width:148px;height:148px;border-radius:50%;box-shadow:0 0 0 3px #fff3e2,0 8px 30px #000a;background:#1d1311}.a3d.dzien .a3d-lupa canvas{box-shadow:0 0 0 3px #fffaf0,0 6px 26px #4a221255}.a3d-lupa b{position:relative;display:inline-block;margin:-15px -40px 0;max-width:228px;padding:6px 12px;border-radius:12px;font-size:14px;line-height:1.2;font-weight:650;background:#2b1a17;color:#d9c3b4;box-shadow:0 2px 12px #0007}.a3d-lupa.jest b{background:#fff3e2;color:#33241b}@keyframes a3d-lu{from{opacity:0;scale:.8}}")])
    zm(Z+'atlas3d_src/main.js',[("  klik(p, typ, dwa, cel) {\n","  klik(p, typ, dwa, cel) {\n    if (typ === 'touch' && this.najN >= 0) this.ustNaj(-1);\n")])
    s=open(Z+'app3d.js').read()
    k="if (p && p.go) { f._ciag = 1;"
    zm(Z+'app3d.js',[
     ("p.go = 1; a.obroc(-dx * 1.3, dy * .8); p.x = e.clientX;","p.go = 1; if (a.krec) { a.krec(dx * 1.9, dy * 1.5, e.timeStamp - (p.t || 0)); p.t = e.timeStamp; } else a.obroc(-dx * 1.3, dy * .8); p.x = e.clientX;"),
     (k,"if (p && p.go) { if (a && a.pusc) a.pusc(); f._ciag = 1;"),
     ("ostM = k; a.margines(m);","ostM = k; a.margines(m, stoj);"),
     ("  function marginesy() {","  function marginesy(stoj) {"),
     ("  let ostM = '';\n","  let ostM = '', zwin = false;\n  /** ruszanie człowiekiem na telefonie: karta sama ustępuje miejsca (zostaje nazwa i zakładki), przy następnym naczyniu wraca */\n  function ruchCiala() { if ((uk !== 'tel' && uk !== 'tab') || !ST.sel || Q || rozl || ST.ark === 'maly') return; zwin = true; ST.ark = 'maly'; karty(false, true); marginesy(true); }\n"),
     ("na: {wybor: zCiala,","na: {ruch: ruchCiala, wybor: zCiala,"),
     ("if (ST.ark === 'duzy') ST.ark = 'pol'; } } root.classList.add('sel');","if (ST.ark === 'duzy' || zwin) ST.ark = 'pol'; zwin = false; } } root.classList.add('sel');"),
     ("KG = 'naczyniarum:mapa-tetnic:gesty';","KG = 'naczyniarum:mapa-tetnic:gesty2', KJ = 'naczyniarum:mapa-tetnic:jazda';"),
     ("[['obrot', dot ? 'Przeciągnij palcem' : 'Przeciągnij', 'obracasz człowieka'], ['lupa2', dot ? 'Rozsuń dwa palce' : 'Zakręć kółkiem', SL_.rosna], ['reka', SL_.dotk, SL_.dotk2]]","dot ? [['obrot', 'Jeden palec', 'w bok – obracasz; w górę i w dół – po przybliżeniu jedziesz wzdłuż ciała'], ['lupa2', 'Dwa palce', 'przybliżasz i przesuwasz; stuknięcie dwoma palcami oddala'], ['reka', SL_.dotk, SL_.dotk2], ['szukaj', 'Przytrzymaj palec', 'lupa z nazwą – trafisz nawet w najcieńsze naczynie']] : [['obrot', 'Przeciągnij', 'obracasz człowieka'], ['lupa2', 'Zakręć kółkiem', SL_.rosna], ['reka', SL_.dotk, SL_.dotk2]]"),
    ])
    zm(Z+'app3d.js',[
     ("if (g.length === 3) { g[1].lastChild.data = SL_.rosna; g[2]","if (g.length >= 3) { if (g.length === 3) g[1].lastChild.data = SL_.rosna; g[2]"),
     ("ST.lab === '0']]); }\n    if (uk === 'pc' && U === 'z'","ST.lab === '0']]); f.append(el('span', 'a3-k', 'Jeden palec w górę i w dół')); f.append(seg([['1', 'Jedzie po ciele'], ['0', 'Przechyla']], wczyt(KJ) === 0 ? '0' : '1', k => { oknoZamknij(); zapisz(KJ, +k); if (a && a.jazda) a.jazda(k === '1'); }, 'Jeden palec w górę i w dół')); }\n    if (uk === 'pc' && U === 'z'"),
     ("a = nowy; clearTimeout(straz);","a = nowy; clearTimeout(straz); if (a.jazda) a.jazda(wczyt(KJ) !== 0);"),
    ])

    zm(Z+'app3d.js',[("const ten = ST.sel === id && ST.str === s; if (!ten)","const ten = ST.sel === id && ST.str === s; if (zwin) { ST.ark = 'pol'; zwin = false; } if (!ten)")])
