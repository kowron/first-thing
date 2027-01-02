// Zdjęcie sceny dla schematów („tablica powierzchni”): postać, która i tak śpi pod schematem, na chwilę ustawia się do obrazu i wraca do poprzedniego widoku. Umowa: UMOWA_SCHEMATY.md, p. 4.
import { os } from './rury.js';
const PUSTE = { gora: 0, dol: 0, lewy: 0, prawy: 0 }, czekaj = ms => new Promise(r => setTimeout(r, ms));

export const Zdjecie = {
  /** o: {px: [szerokość, wysokość] obrazu, okolica, az, el, cel: [x, y, z] mm, szer, wys mm, tlo: {warstwy, bryły}, glebokosc, nerwy: false, punkty: [id, …], str: 'L'}; czego nie podano, bierze się z okolicy
   *  → {obraz: canvas na białym tle, punkty: {id: [x, y] na widocznej powierzchni}, rzut([x, y, z]) → [x, y]}, wszystko w pikselach px; null – przerwane. Zdjęcia robią się po kolei */
  zdjecie(o) { const nr = this.zdjNr || 0; return (this.zdjKol = (this.zdjKol || Promise.resolve()).then(() => (nr === (this.zdjNr || 0) && !this.koniec ? this.zrobZdjecie(o, nr) : null)).catch(e => { this.blad(e); return null; })); },
  /** kończy bieżące i zapomina oczekujące; obietnica – gdy postać jest znów w swoim widoku */
  przerwijZdjecia() { this.zdjNr = (this.zdjNr || 0) + 1; return this.zdjKol || Promise.resolve(); },
  async zrobZdjecie(o, nr) {
    for (let i = 0; i < 18 && !this.spi; i++) await czekaj(40);                                                                        // najpierw schemat zasłania postać
    const stop = () => nr !== (this.zdjNr || 0) || this.koniec || this.utrata || !this.el.clientWidth, K = this.K; if (stop()) return null;
    const { wyb, ...st } = this.stan(), na = this.na, byl = { spi: this.spi, bez: this.bez, kb: K.bezRuchu, mar: { ...K.marC }, baz: { ...K.marB }, kadr: this.kadr, ost: this.ostKadr }, [w, h] = o.px, q = (this.D.spis.okolice || {})[o.okolica] || {}, bierz = n => o[n] ?? q[n];
    this.zdjTrwa = true; this.na = {}; this.spi = true; cancelAnimationFrame(this.raf); this.raf = 0; this.bez = K.bezRuchu = true; let wynik = null;
    try {
      if (wyb) await this.wybierz(null, { cicho: true }); this.motyw('dzien', true); K.przerwij(); K.margines(PUSTE, true); K.rozmiar(w, h); this.ustGestosc(Math.min(window.devicePixelRatio || 1, 2)); this.glebia.rozmiar();
      this.ustOkolice(o.okolica || null); this.warstwy = { ...(o.tlo || {}) }; if (o.glebokosc) this.glebokosc(o.glebokosc); const cel = bierz('cel') || [0, -80, 1560], szer = bierz('szer') || 200, wys = o.wys ?? (o.szer ? o.szer * h / w : q.wys || szer * h / w);
      K.az = bierz('az') ?? 90; K.elw = bierz('el') ?? 0; K.ro = 0; K.cel = [...cel]; K.lnS = Math.log(Math.min(w / szer, h / wys)); K.skok = true; K.licz(); this.przelicz(true);
      for (let cisza = 0, i = 0; cisza < 3 && i < 500; i++) { this.dociagnij(cel, K.m); await czekaj(20); if (stop()) return null; cisza = this.wToku.size ? 0 : cisza + 1; }
      this.przelicz(true); for (let i = 0; i < 4; i++) this.krokStanow(60); this.bezNerwow = !o.nerwy; this.lekko = false;
      if (o.nerwy) for (let i = 0, dal = true; dal && i < 300; i++) { dal = false; for (const R of this.rury) if (R.dokladaj(K, this.wzC, 40, K.skala * this.dpr)) dal = true; await czekaj(0); if (stop()) return null; }
      const L = o.punkty || []; if (L.length) { this.sN.wyslij(); this.sB.wyslij(); this.glebia.licz('zdjecie'); for (let i = 0; i < 60 && !this.glebia.jest; i++) await czekaj(10); if (stop()) return null; }
      this.bezTla = true; this.rysuj(); const obraz = document.createElement('canvas'); obraz.width = this.plotno.width; obraz.height = this.plotno.height; obraz.getContext('2d').drawImage(this.plotno, 0, 0);          // kopia od razu: płótno pamięta obraz tylko do końca tego zadania
      const PV = K.PV.slice(), rzut = p => { const v = [0, 1, 3].map(k => PV[k] * p[0] + PV[4 + k] * p[1] + PV[8 + k] * p[2] + PV[12 + k]); return [(v[0] / v[2] + 1) / 2 * w, (1 - v[1] / v[2]) / 2 * h]; };
      wynik = { obraz, rzut, punkty: Object.fromEntries(L.map(id => [id, this.punktZdjecia(id, o.str || 'L', w, h)]).filter(x => x[1])) };
    } finally {
      this.bezTla = this.bezNerwow = false; if (!this.koniec) { K.margines(byl.mar, true, false, byl.baz); this.zdjTrwa = false; this.trzymaj = true; if (!this.utrata) this.rozmiar(true); this.ustaw(st); if (wyb) await this.wybierz(wyb[0], { str: wyb[1], lot: false, cicho: true }); this.trzymaj = false; K.az = st.az; K.elw = st.el; K.cel = [...st.cel]; K.licz(); this.kadr = byl.kadr; this.ostKadr = byl.ost; this.bez = byl.bez; K.bezRuchu = byl.kb; this.na = na; this.uspij(byl.spi); } this.zdjTrwa = false;
    }
    return wynik;
  },
  /** gdzie na obrazie postawić kropkę struktury: środek tego, co z niej widać */
  punktZdjecia(id, str, w, h) {
    const S = this.znajdz(id), L = S ? S.L : [{ bryly: [id] }]; let nb = null;                                  // część ciała, której nie ma jeszcze w żadnej okolicy, można podać nazwą bryły
    for (const s of L) for (const b of s.bryly || []) for (const k of [str, 'S']) { const B = this.bl.get(b + '|' + k); if (!B || (B.kp < .5 && B.kd < .1)) continue; for (const t of this.napisy.punktyBryly(B, 6, 6, w - 6, h - 6)) if (!nb || t.q > nb.q) nb = t; }
    if (!nb) for (const s of L) if (s.p) { const p = this.punktMiejsca(s, str), r = this.K.rzut(...p, []); nb = { x: r[0], y: r[1] }; }
    if (!nb) { const T = [], r = []; for (const s of L) for (const n of [...((s.nry || {})[str] || []), ...((s.nry || {}).S || [])]) { const o = os(this.D.E[n]); for (let i = 0; i < o.n; i++) { this.K.rzut(o.P[3 * i], o.P[3 * i + 1], o.P[3 * i + 2], r); if (r[0] > 6 && r[0] < w - 6 && r[1] > 6 && r[1] < h - 6 && this.glebia.w(r[0], r[1]) > r[2] - 3) T.push({ x: r[0], y: r[1] }); } } nb = T[T.length >> 1] || null; }                              // nerw: środek widocznego odcinka
    return nb && [Math.round(nb.x * 10) / 10, Math.round(nb.y * 10) / 10];
  },
};
