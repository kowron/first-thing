// Scena 3D wzorca: jedna postać, kamera na palec, rysowanie tylko wtedy, gdy coś się zmienia.
import { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BufferGeometry, BufferAttribute, DataTexture, RGBAFormat, FloatType, NearestFilter, LinearFilter, Vector2, Vector3, WebGLRenderTarget, DepthTexture, UnsignedIntType, TextureLoader, NoColorSpace, LinearSRGBColorSpace, NoBlending } from 'three';
import { matBryl, matNerwu, matSkory, MOTYWY } from './materialy.js';
import { geometriaNerwow } from './nerwy.js';
export { MOTYWY };
const lad = new TextureLoader();
export const tekstura = u => new Promise((r, e) => lad.load(u, t => { t.colorSpace = NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = LinearFilter; r(t); }, undefined, e));

export class Scena {
  /** el – element; opcje: {motyw:'dzien'|'noc', mc:{porcelana,zloto,ametyst,miesien} – tekstury, dpr} */
  constructor(el, { motyw = 'dzien', mc, dpr } = {}) {
    this.el = el; this.motyw = motyw; this.mc = mc;
    const g = this.g = new WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); g.outputColorSpace = LinearSRGBColorSpace; g.autoClear = false; g.setClearColor(0, 0); g.info.autoReset = false;
    this.dprMax = dpr || Math.min(devicePixelRatio || 1, 2); el.appendChild(g.domElement); g.domElement.className = 'plotno';
    this.sc = new Scene(); this.sc3 = new Scene(); this.root = new Group(); this.root.rotation.x = -Math.PI / 2; this.root.updateMatrixWorld(true); this.sc.add(this.root);
    this.kam = new PerspectiveCamera(20, 1, 40, 14000);
    this.rt = new WebGLRenderTarget(4, 4, { depthBuffer: true }); this.rt.depthTexture = new DepthTexture(4, 4, UnsignedIntType);
    this.wsp = { glebia: { value: this.rt.depthTexture }, rozm: { value: new Vector2(1, 1) }, zakres: { value: new Vector2(40, 14000) }, pxMm: { value: 1 }, minPx: { value: .8 }, grub: { value: 1 }, skoraK: { value: 1 }, czas: { value: 0 } };
    // kamera: cel (mm, układ ciała), azymut, wysokość, odległość; to samo jako cel lotu
    this.k = { cx: 0, cy: 10, cz: 850, az: -14, el: 4, d: 4700 }; this.kc = { ...this.k }; this.prz = { x: 0, y: 0 };   // prz – przesunięcie kadru (ułamek ekranu), gdy z boku leży karta
    this.brud = true; this.sluch = []; this.anim = new Set(); this.w = this.h = 1; this.paczki = {};
    new ResizeObserver(() => this.rozmiar()).observe(el); this.rozmiar(); this.petla = this.petla.bind(this); requestAnimationFrame(this.petla);
  }
  rozmiar() { const r = this.el.getBoundingClientRect(); if (!r.width || !r.height) return; this.w = r.width; this.h = r.height; this.ustDpr(this.dpr || this.dprMax); }
  ustDpr(d) { this.dpr = d; this.g.setPixelRatio(d); this.g.setSize(this.w, this.h); const W = Math.max(2, Math.round(this.w * d / 2)), H = Math.max(2, Math.round(this.h * d / 2)); this.rt.setSize(W, H); this.wsp.rozm.value.set(this.w * d, this.h * d); this.odrysuj(); }
  odrysuj() { this.brud = true; }
  bryly(nazwa, p, { mcap = 'porcelana', skora = false } = {}) {
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p.poz, 3, true)); g.setAttribute('oc', new BufferAttribute(p.nor, 2, true)); g.setAttribute('ao', new BufferAttribute(p.ao, 1, true)); g.setIndex(new BufferAttribute(p.idx, 1));
    const ob = new Float32Array(p.n); p.o.forEach((o, i) => ob.fill(i, o.v[0], o.v[0] + o.v[1])); g.setAttribute('ob', new BufferAttribute(ob, 1));
    const n = p.o.length, w = 32, h = Math.ceil(n / w), st = new Float32Array(w * h * 4); for (let i = 0; i < n; i++) st.set([1, 0, 0, 0], i * 4); const tex = new DataTexture(st, w, h, RGBAFormat, FloatType); tex.minFilter = tex.magFilter = NearestFilter; tex.needsUpdate = true;
    const q = { p, st, tex, siatki: [] }; this.paczki[nazwa] = q;
    const dodaj = (m, kol) => { m.uniforms.uMin.value.fromArray(p.min); m.uniforms.uSk.value = p.skala; const s = new Mesh(g, m); s.frustumCulled = false; s.renderOrder = kol; this.root.add(s); q.siatki.push(s); return s; };
    if (skora) { const m = matSkory({ szklo: this.mc.ametyst, motyw: this.motyw, wspolne: this.wsp }), d = m.clone(); d.uniforms = m.uniforms; d.colorWrite = false; d.depthWrite = true; d.blending = NoBlending; q.przed = dodaj(d, 20); dodaj(m, 21); }
    else { const op = { mcap: this.mc[mcap], motyw: this.motyw, wspolne: this.wsp, stan: tex, wst: [w, h] }; dodaj(matBryl(op), 1); q.szkl = dodaj(matBryl({ ...op, szklo: true }), 12); q.szkl.visible = false; }
    this.odrysuj(); return q;
  }
  nerwy(D) {
    const N = this.N = geometriaNerwow(D); N.D = D; const op = { zloto: this.mc.zloto, porcelana: this.mc.porcelana, motyw: this.motyw, wspolne: this.wsp, stan: N.tex, wst: N.wym };
    const sia = (m, kol, sc) => { const s = new Mesh(N.g, m); s.frustumCulled = false; s.renderOrder = kol; if (sc) { const r = new Group(); r.rotation.x = -Math.PI / 2; r.add(s); sc.add(r); } else this.root.add(s); return s; };
    N.s = sia(matNerwu(op), 2); N.x = sia(matNerwu({ ...op, przeswit: true }), 6); N.g3 = sia(matNerwu({ ...op, glebia: true }), 0, this.sc3); this.odrysuj(); return N;
  }
  /** krycie obiektów paczki: fn(obiekt) → 0–1 (mniej niż 1 = szkło) */
  krycie(nazwa, fn) { const q = this.paczki[nazwa]; if (!q) return; let sz = false; q.p.o.forEach((o, i) => { const k = fn(o); q.st[i * 4] = k; if (k > .003 && k < .996) sz = true; }); q.tex.needsUpdate = true; if (q.szkl) q.szkl.visible = sz; this.odrysuj(); }
  /** stan nerwów: fn(oś) → [widoczność, wybranie, przygaszenie] */
  stanNerwow(fn, czas = 0) {
    const N = this.N, cel = new Float32Array(N.st.length); N.D.e.forEach((e, i) => { const s = fn(e); cel.set([s[0], s[1], s[2], 1], i * 4); });
    if (!czas) { N.st.set(cel); N.tex.needsUpdate = true; this.odrysuj(); return; }
    const od = N.st.slice(), t0 = performance.now(); this.anim.delete(this.aN); this.aN = t => { const k = Math.min(1, (t - t0) / czas), q = k * k * (3 - 2 * k); for (let i = 0; i < cel.length; i++) N.st[i] = od[i] + (cel[i] - od[i]) * q; N.tex.needsUpdate = true; return k < 1; }; this.anim.add(this.aN); this.odrysuj();
  }
  lec(cel, czas = 900) { const od = { ...this.k }, t0 = performance.now(); Object.assign(this.kc, this.k, cel); let da = this.kc.az - od.az; da = ((da + 180) % 360 + 360) % 360 - 180; const kon = { ...this.kc, az: od.az + da }; this.anim.delete(this.aK); if (!czas) { Object.assign(this.k, this.kc); this.odrysuj(); return; }
    this.aK = t => { const k = Math.min(1, (t - t0) / czas), q = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; for (const x of ['cx', 'cy', 'cz', 'az', 'el']) this.k[x] = od[x] + (kon[x] - od[x]) * q; this.k.d = Math.exp(Math.log(od.d) + (Math.log(kon.d) - Math.log(od.d)) * q); return k < 1; }; this.anim.add(this.aK); this.odrysuj(); }
  ustawKamere() {
    const { cx, cy, cz, az, el, d } = this.k, a = az * Math.PI / 180, e = el * Math.PI / 180, c = this.cel = new Vector3(cx, cz, -cy); const k = this.kam; k.aspect = this.w / this.h;
    k.position.set(c.x + d * Math.sin(a) * Math.cos(e), c.y + d * Math.sin(e), c.z + d * Math.cos(a) * Math.cos(e)); k.lookAt(c); k.near = Math.max(8, d * .12); k.far = d + 2600; k.setViewOffset(this.w, this.h, -this.prz.x * this.w, this.prz.y * this.h, this.w, this.h); k.updateProjectionMatrix(); k.updateMatrixWorld(true);
    this.wsp.zakres.value.set(k.near, k.far); this.wsp.pxMm.value = 2 * Math.tan(k.fov * Math.PI / 360) / (this.h * this.dpr); this.mmPx = d * 2 * Math.tan(k.fov * Math.PI / 360) / this.h;
  }
  rysuj() {
    const g = this.g; this.ustawKamere(); g.info.reset();
    if (this.N) { this.wsp.glebia.value = null; g.setRenderTarget(this.rt); g.clear(true, true, false); g.render(this.sc3, this.kam); this.wsp.glebia.value = this.rt.depthTexture; }
    g.setRenderTarget(null); g.clear(true, true, false); g.render(this.sc, this.kam); this.klatek = (this.klatek || 0) + 1; for (const f of this.sluch) f(this);
  }
  petla(t) { requestAnimationFrame(this.petla); for (const f of [...this.anim]) { this.brud = true; if (!f(t)) this.anim.delete(f); } if (this.brud) { this.brud = false; this.rysuj(); } }
  /** punkt ciała (mm) → ekran [x, y, głębia] */
  rzut(x, y, z) { const v = new Vector3(x, z, -y).project(this.kam); return [(v.x * .5 + .5) * this.w, (-v.y * .5 + .5) * this.h, v.z]; }
}
