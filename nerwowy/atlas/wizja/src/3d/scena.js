// Scena 3D wzorca: jedna postać, kamera na palec, rysowanie tylko wtedy, gdy coś się zmienia.
import { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BufferGeometry, BufferAttribute, DataTexture, RGBAFormat, FloatType, NearestFilter, LinearFilter, Vector2, Vector3, WebGLRenderTarget, DepthTexture, UnsignedIntType, TextureLoader, NoColorSpace, LinearSRGBColorSpace, NoBlending, Color } from 'three';
import { matBryl, matNerwu, matSkory, matPola, matGlebi, MOTYWY } from './materialy.js';
import { geometriaNerwow } from './nerwy.js';
export { MOTYWY };
const lad = new TextureLoader(), spokoj = () => matchMedia('(prefers-reduced-motion: reduce)').matches;   // kto prosi system o spokój, dostaje zmiany bez lotów
export const tekstura = u => new Promise((r, e) => lad.load(u, t => { t.colorSpace = NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = LinearFilter; r(t); }, undefined, e));

export class Scena {
  /** el – element; opcje: {motyw:'dzien'|'noc', mc:{porcelana,zloto,ametyst,miesien} – tekstury, dpr} */
  constructor(el, { motyw = 'dzien', mc, dpr } = {}) {
    this.el = el; this.motyw = motyw; this.mc = mc;
    const g = this.g = new WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); g.outputColorSpace = LinearSRGBColorSpace; g.autoClear = false; g.setClearColor(0, 0); g.info.autoReset = false;
    this.dprMax = dpr || Math.min(devicePixelRatio || 1, 2); this.dprRuch = Math.min(this.dprMax, Math.max(1, this.dprMax * .62)); el.appendChild(g.domElement); g.domElement.className = 'plotno';
    this.sc = new Scene(); this.sc3 = new Scene(); this.root = new Group(); this.root.rotation.x = -Math.PI / 2; this.root.updateMatrixWorld(true); this.sc.add(this.root);
    this.kam = new PerspectiveCamera(20, 1, 40, 14000);
    this.rt = new WebGLRenderTarget(4, 4, { depthBuffer: true }); this.rt.depthTexture = new DepthTexture(4, 4, UnsignedIntType);
    this.wsp = { glebia: { value: this.rt.depthTexture }, rozm: { value: new Vector2(1, 1) }, zakres: { value: new Vector2(40, 14000) }, pxMm: { value: 1 }, minPx: { value: .8 }, grub: { value: 1 }, skoraK: { value: 1 }, wzrost: { value: 1e5 }, impuls: { value: -1e4 } }; this.sc4 = new Scene(); this.rt2 = new WebGLRenderTarget(320, 200);
    // kamera: cel (mm, układ ciała), azymut, wysokość, odległość; to samo jako cel lotu
    this.k = { cx: 0, cy: 10, cz: 850, az: -14, el: 4, d: 4700 }; this.kc = { ...this.k }; this.prz = { x: 0, y: 0 };   // prz – przesunięcie kadru (ułamek ekranu), gdy z boku leży karta
    this.brud = true; this.sluch = []; this.anim = new Set(); this.w = this.h = 1; this.paczki = {};
    new ResizeObserver(() => this.rozmiar()).observe(el); this.rozmiar(); this.petla = this.petla.bind(this); requestAnimationFrame(this.petla);
  }
  rozmiar() { const r = this.el.getBoundingClientRect(); if (!r.width || !r.height) return; this.w = r.width; this.h = r.height; this.ustDpr(this.dpr || this.dprMax); }
  ustDpr(d) { this.dpr = d; this.g.setPixelRatio(d); if (this.pole) this.pole.m.uniforms.lin.value = 2.6 * d; if (this.mapa) for (const s of this.mapa.L) s.material.uniforms.lin.value = 1.1 * d; this.g.setSize(this.w, this.h); const W = Math.max(2, Math.round(this.w * d / 2)), H = Math.max(2, Math.round(this.h * d / 2)); this.rt.setSize(W, H); this.wsp.rozm.value.set(this.w * d, this.h * d); this.odrysuj(); }
  odrysuj() { this.brud = true; }
  bryly(nazwa, p, { mcap = 'porcelana', skora = false, tylkoSzklo = false, barwa, cienAO, jasnosc = 1, zaslania = false, jednaWarstwa = false, wlokna = 0 } = {}) {
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p.poz, 3, true)); g.setAttribute('oc', new BufferAttribute(p.nor, 2, true)); g.setAttribute('ao', new BufferAttribute(p.ao, 1, true)); g.setIndex(new BufferAttribute(p.idx.slice(), 1));
    const ob = new Float32Array(p.n); p.o.forEach((o, i) => ob.fill(i, o.v[0], o.v[0] + o.v[1])); g.setAttribute('ob', new BufferAttribute(ob, 1));
    const n = p.o.length, w = 32, h = Math.ceil(n / w), st = new Float32Array(w * h * 4); for (let i = 0; i < n; i++) st.set([1, 1, 1, 1], i * 4); const tex = new DataTexture(st, w, h, RGBAFormat, FloatType); tex.minFilter = tex.magFilter = NearestFilter; tex.needsUpdate = true;
    const q = { p, st, tex, siatki: [] }; this.paczki[nazwa] = q;
    const dodaj = (m, kol, gg = g) => { m.uniforms.uMin.value.fromArray(p.min); m.uniforms.uSk.value = p.skala; const s = new Mesh(gg, m); s.frustumCulled = false; s.renderOrder = kol; this.root.add(s); q.siatki.push(s); return s; };
    if (skora) { const m = matSkory({ szklo: this.mc.ametyst, motyw: this.motyw, wspolne: this.wsp }), d = m.clone(); d.uniforms = m.uniforms; d.colorWrite = false; d.depthWrite = true; d.blending = NoBlending; q.przed = dodaj(d, 20); dodaj(m, 21); }
    else { const op = { mcap: this.mc[mcap], motyw: this.motyw, wspolne: this.wsp, stan: tex, wst: [w, h], barwa, cienAO, jasnosc, wlokna, lustro: jednaWarstwa }; const g2 = new BufferGeometry(); for (const a of ['position', 'oc', 'ao', 'ob']) g2.setAttribute(a, g.getAttribute(a)); g2.setIndex(new BufferAttribute(new Uint32Array(p.idx.length), 1)); if (!tylkoSzklo) q.pel = dodaj(matBryl(op), 1); q.szkl = dodaj(matBryl({ ...op, szklo: true }), jednaWarstwa ? 15 : 12, g2); q.szkl.visible = false; if (jednaWarstwa) { const d = q.szkl.material.clone(); d.uniforms = q.szkl.material.uniforms; d.colorWrite = false; d.depthWrite = true; d.blending = NoBlending; q.przed = dodaj(d, 14, g2); q.przed.visible = false; } if (zaslania) { const g3 = new BufferGeometry(); for (const a of ['position', 'ob']) g3.setAttribute(a, g.getAttribute(a)); const cz = new Uint32Array(p.o.reduce((x, o) => x + o.t[1] * 3, 0)); let ci = 0; for (const o of p.o) { cz.set(p.idx.subarray(o.t[0] * 3, (o.t[0] + o.t[1]) * 3), ci); ci += o.t[1] * 3; } g3.setIndex(new BufferAttribute(cz, 1)); const m = matGlebi(op), s = new Mesh(g3, m), r = new Group(); m.uniforms.uMin.value.fromArray(p.min); m.uniforms.uSk.value = p.skala; s.frustumCulled = false; r.rotation.x = -Math.PI / 2; r.add(s); this.sc4.add(r); } }
    this.odrysuj(); return q;
  }
  nerwy(D) {
    const N = this.N = geometriaNerwow(D); N.D = D; const op = { zloto: this.mc.zloto, porcelana: this.mc.porcelana, motyw: this.motyw, wspolne: this.wsp, stan: N.tex, wst: N.wym };
    const sia = (m, kol, sc) => { const s = new Mesh(N.g, m); s.frustumCulled = false; s.renderOrder = kol; if (sc) { const r = new Group(); r.rotation.x = -Math.PI / 2; r.add(s); sc.add(r); } else this.root.add(s); return s; };
    N.s = sia(matNerwu(op), 2); N.x = sia(matNerwu({ ...op, przeswit: true }), 6); N.g3 = sia(matNerwu({ ...op, glebia: true }), 0, this.sc3); this.odrysuj(); return N;
  }
  /** barwa obiektów paczki: fn(obiekt) → '#rrggbb' albo null */
  barwy(nazwa, fn) { const q = this.paczki[nazwa]; q.p.o.forEach((o, i) => { const c = fn(o); if (!c) { q.st.set([1, 1, 1], i * 4 + 1); return; } const k = new Color(c).convertLinearToSRGB(); q.st.set([k.r, k.g, k.b], i * 4 + 1); }); q.tex.needsUpdate = true; this.odrysuj(); }
  /** pola skóry: jedna siatka z etykietą nerwu na wierzchołek; granicę wygładza kilka uśrednień po sąsiadach */
  pola(p, etykiety) {
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p.poz, 3, true)); g.setAttribute('oc', new BufferAttribute(p.nor, 2, true)); g.setIndex(new BufferAttribute(p.idx, 1)); const wg = new Float32Array(p.n), at = new BufferAttribute(wg, 1); g.setAttribute('waga', at);
    const m = matPola({ wspolne: this.wsp, szklo: this.mc.ametyst }); m.uniforms.uMin.value.fromArray(p.min); m.uniforms.uSk.value = p.skala; const s = new Mesh(g, m); s.frustumCulled = false; s.renderOrder = 23; s.visible = false; this.root.add(s); const T = p.idx;
    m.uniforms.lin.value = 2.6 * this.dpr; this.pole = { s, m, ustaw: nr => { const ma = new Uint8Array(256); nr.forEach(i => ma[i] = 1); let a = Float32Array.from(etykiety, e => ma[e]), ile = new Float32Array(p.n); for (let k = 0; k < 16; k++) { const b = new Float32Array(p.n); ile.fill(0); for (let i = 0; i < T.length; i += 3) { const x = T[i], y = T[i + 1], z = T[i + 2], su = a[x] + a[y] + a[z]; b[x] += su; b[y] += su; b[z] += su; ile[x] += 3; ile[y] += 3; ile[z] += 3; } for (let i = 0; i < p.n; i++) b[i] = ile[i] ? b[i] / ile[i] : a[i]; a = b; } wg.set(a); at.needsUpdate = true; } };
  }
  /** MAPA SKÓRY: wszystkie pola naraz, każde w swoim odcieniu fajansu, między nimi jasna linia. fn barwy: numer pola → '#hex' */
  mapaSkory(p, etykiety, barwa) {
    const T = p.idx, ile = Math.max(...etykiety), kr = { value: 0 }, L = []; for (let e = 1; e <= ile; e++) {
      let a = Float32Array.from(etykiety, x => x === e ? 1 : 0); if (!a.includes(1)) continue; const il = new Float32Array(p.n); for (let k = 0; k < 26; k++) { const b = new Float32Array(p.n); il.fill(0); for (let i = 0; i < T.length; i += 3) { const x = T[i], y = T[i + 1], z = T[i + 2], su = a[x] + a[y] + a[z]; if (su) { b[x] += su; b[y] += su; b[z] += su; } il[x] += 3; il[y] += 3; il[z] += 3; } for (let i = 0; i < p.n; i++) b[i] = il[i] ? b[i] / il[i] : a[i]; a = b; }
      const I = []; for (let i = 0; i < T.length; i += 3) if (a[T[i]] > .3 || a[T[i + 1]] > .3 || a[T[i + 2]] > .3) I.push(T[i], T[i + 1], T[i + 2]); const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p.poz, 3, true)); g.setAttribute('oc', new BufferAttribute(p.nor, 2, true)); g.setAttribute('waga', new BufferAttribute(a, 1)); g.setIndex(I);
      const m = matPola({ wspolne: this.wsp, szklo: this.mc.porcelana, mapa: true }); m.uniforms.uMin.value.fromArray(p.min); m.uniforms.uSk.value = p.skala; m.uniforms.barwa.value = new Color(barwa(e)).convertLinearToSRGB(); m.uniforms.kr = kr; const s = new Mesh(g, m); s.frustumCulled = false; s.renderOrder = 22; s.visible = false; this.root.add(s); L.push(s); }
    this.mapa = { L, kr, pokaz: (t, czas = 500) => { if (t) for (const s of L) s.visible = true; this.wartosc(kr, t ? 1 : 0, czas, () => { if (!t) for (const s of L) s.visible = false; }); } }; return this.mapa;
  }
  wartosc(u, cel, czas = 500, po) { if (spokoj()) czas = 1; const a = u.value, t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / czas), q = k * k * (3 - 2 * k); u.value = a + (cel - a) * q; if (k >= 1 && po) po(); return k < 1; }; this.anim.add(f); this.odrysuj(); return f; }
  /** mapa głębi kości (do napisów): zwraca fn(x, y) → odległość od kamery albo Infinity */
  mapaGlebi() { const g = this.g, W = 320, H = 200, B = new Uint8Array(W * H * 4); this.ustawKamere(); g.setRenderTarget(this.rt2); const c = g.getClearColor(new Color()), a = g.getClearAlpha(); g.setClearColor(0, 0); g.clear(); g.render(this.sc4, this.kam); g.readRenderTargetPixels(this.rt2, 0, 0, W, H, B); g.setRenderTarget(null); g.setClearColor(c, a); return (x, y) => { const i = Math.floor(x / this.w * W), j = Math.floor((1 - y / this.h) * H); if (i < 0 || j < 0 || i >= W || j >= H) return Infinity; const o = (j * W + i) * 4; return B[o + 3] ? (B[o] + B[o + 1] / 255) / 255 * 8192 : Infinity; }; }
  /** zajętość ekranu: fn(x0, y0, x1, y1) → ułamek pola zakryty czymś nieprzezroczystym (szkło się nie liczy) */
  zajetosc() { const g = this.g, W = 128, H = Math.max(32, Math.round(W * this.h / this.w)), rt = this.rt3 && this.rt3.height === H ? this.rt3 : this.rt3 = new WebGLRenderTarget(W, H), B = new Uint8Array(W * H * 4), I = new Float32Array((W + 1) * (H + 1)); this.ustawKamere(); const px = this.wsp.pxMm.value, ro = this.wsp.rozm.value.clone(); this.wsp.pxMm.value = px * ro.y / H; this.wsp.rozm.value.set(W, H); g.setRenderTarget(rt); g.clear(true, true, false); g.render(this.sc, this.kam); g.readRenderTargetPixels(rt, 0, 0, W, H, B); g.setRenderTarget(null); this.wsp.pxMm.value = px; this.wsp.rozm.value.copy(ro);
    for (let j = 0; j < H; j++) { let r = 0; for (let i = 0; i < W; i++) { r += B[((H - 1 - j) * W + i) * 4 + 3] > 120 ? 1 : 0; I[(j + 1) * (W + 1) + i + 1] = I[j * (W + 1) + i + 1] + r; } }
    const kx = W / this.w, ky = H / this.h, k = (v, m) => Math.max(0, Math.min(m, Math.round(v))); return (x0, y0, x1, y1) => { const a = k(x0 * kx, W), b = k(x1 * kx, W), c = k(y0 * ky, H), d = k(y1 * ky, H), q = (b - a) * (d - c); return q ? (I[d * (W + 1) + b] - I[c * (W + 1) + b] - I[d * (W + 1) + a] + I[c * (W + 1) + a]) / q : 1; }; }
  /** krycie obiektów paczki: fn(obiekt) → 0–1 (mniej niż 1 = szkło) */
  krycie(nazwa, fn) { const q = this.paczki[nazwa]; if (!q) return; let a = 0, b = 0; const I = q.p.idx, A = q.pel && q.pel.geometry.index, B = q.szkl && q.szkl.geometry.index; q.p.o.forEach((o, i) => { const k = fn(o), x = o.t[0] * 3, y = x + o.t[1] * 3; q.st[i * 4] = k; if (k <= .003) return; if (k >= .996 && A) { A.array.set(I.subarray(x, y), a); a += y - x; } else if (B) { B.array.set(I.subarray(x, y), b); b += y - x; } }); q.tex.needsUpdate = true; if (A) { A.needsUpdate = true; q.pel.geometry.setDrawRange(0, a); q.pel.visible = a > 0; } if (B) { B.needsUpdate = true; q.szkl.geometry.setDrawRange(0, b); q.szkl.visible = b > 0; if (q.przed) q.przed.visible = b > 0; } this.odrysuj(); }
  /** stan nerwów: fn(oś) → [widoczność, wybranie, przygaszenie, dokąd (mm od rdzenia; dalej nić cichnie)] */
  stanNerwow(fn, czas = 0) {
    const N = this.N, cel = new Float32Array(N.st.length); N.D.e.forEach((e, i) => { const s = fn(e); cel.set([s[0], s[1], s[2], s[3] || 1], i * 4); });
    // rysujemy tylko te nerwy, które widać (indeks siatki składany z kawałków)
    const zwez = f => { const A = N.g.index.array, Z = N.idx0 || (N.idx0 = A.slice()); let a = 0; N.D.e.forEach((e, i) => { if (!f(i * 4)) return; A.set(Z.subarray(e.t0, e.t1), a); a += e.t1 - e.t0; }); N.g.index.needsUpdate = true; N.g.setDrawRange(0, a); };
    this.anim.delete(this.aN); if (!czas) { N.st.set(cel); zwez(i => cel[i] > .01); N.tex.needsUpdate = true; this.odrysuj(); return; } zwez(i => cel[i] > .01 || N.st[i] > .01);
    const od = N.st.slice(), t0 = performance.now(); this.anim.delete(this.aN); this.aN = t => { const k = Math.min(1, (t - t0) / czas), q = k * k * (3 - 2 * k); for (let i = 0; i < cel.length; i++) N.st[i] = od[i] + (cel[i] - od[i]) * q; N.tex.needsUpdate = true; if (k >= 1) zwez(i => cel[i] > .01); return k < 1; }; this.anim.add(this.aN); this.odrysuj();
  }
  lec(cel, czas = 900) { if (spokoj()) czas = 0; const od = { ...this.k }, t0 = performance.now(); Object.assign(this.kc, this.k, cel); let da = this.kc.az - od.az; da = ((da + 180) % 360 + 360) % 360 - 180; const kon = { ...this.kc, az: od.az + da }; this.anim.delete(this.aK); if (!czas) { Object.assign(this.k, this.kc); this.odrysuj(); return; }
    this.aK = t => { const k = Math.min(1, (t - t0) / czas), q = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; for (const x of ['cx', 'cy', 'cz', 'az', 'el']) this.k[x] = od[x] + (kon[x] - od[x]) * q; this.k.d = Math.exp(Math.log(od.d) + (Math.log(kon.d) - Math.log(od.d)) * q); return k < 1; }; this.anim.add(this.aK); this.odrysuj(); }
  ustawKamere() {
    const { cx, cy, cz, az, el, d } = this.k, a = az * Math.PI / 180, e = el * Math.PI / 180, c = this.cel = new Vector3(cx, cz, -cy); const k = this.kam; k.aspect = this.w / this.h;
    k.position.set(c.x + d * Math.sin(a) * Math.cos(e), c.y + d * Math.sin(e), c.z + d * Math.cos(a) * Math.cos(e)); k.lookAt(c); k.near = Math.max(this.kMin || 8, d * .12); k.far = d + 2600; k.setViewOffset(this.w, this.h, -this.prz.x * this.w, this.prz.y * this.h, this.w, this.h); k.updateProjectionMatrix(); k.updateMatrixWorld(true);
    this.wsp.zakres.value.set(k.near, k.far); this.wsp.pxMm.value = 2 * Math.tan(k.fov * Math.PI / 360) / (this.h * this.dpr); this.mmPx = d * 2 * Math.tan(k.fov * Math.PI / 360) / this.h;
  }
  rysuj() {
    const g = this.g; this.ustawKamere(); g.info.reset();
    if (this.N) { this.wsp.glebia.value = null; g.setRenderTarget(this.rt); g.clear(true, true, false); if (this.k.d < 3300) g.render(this.sc3, this.kam); this.wsp.glebia.value = this.rt.depthTexture; }
    g.setRenderTarget(null); g.clear(true, true, false); g.render(this.sc, this.kam); this.klatek = (this.klatek || 0) + 1; for (const f of this.sluch) f(this);
  }
  petla(t) { requestAnimationFrame(this.petla); for (const f of [...this.anim]) { this.brud = true; if (!f(t)) this.anim.delete(f); } if (!this.brud) { if (this.dpr < this.dprMax && t - this.tR > 130) { this.ustDpr(this.dprMax); this.brud = false; this.rysuj(); } return; }
    this.brud = false; const dt = t - (this.tR || 0); if (dt < 90 && this.dpr === this.dprMax && this.dprMax > this.dprRuch) { this.srk = (this.srk || dt) * .8 + dt * .2; if (this.srk > 20) this.ustDpr(this.dprRuch); } else if (dt > 130) this.srk = 0; this.brud = false; this.tR = t; this.rysuj(); }
  /** punkt ciała (mm) → ekran [x, y, głębia] */
  rzut(x, y, z) { const v = new Vector3(x, z, -y), d = v.clone().applyMatrix4(this.kam.matrixWorldInverse).z; v.project(this.kam); return [(v.x * .5 + .5) * this.w, (-v.y * .5 + .5) * this.h, -d]; }
}
