// Scena rozkładanego oka: kamera, pętla i rzut na ekran takie same jak we wzorcu wyglądu (wizja/src/3d/scena.js), bez tego, czego oko nie używa (postać, nerwy, skóra). Rysuje tylko wtedy, gdy coś się zmienia.
import { WebGLRenderer, Scene, PerspectiveCamera, TextureLoader, NoColorSpace, LinearSRGBColorSpace, LinearFilter, Vector3, WebGLRenderTarget, ShaderMaterial, DoubleSide } from 'three';
import porcelanaD from '../grafika/porcelana-d.webp'; import porcelanaN from '../grafika/porcelana-n.webp'; import zlotoD from '../grafika/zloto-d.webp'; import zlotoN from '../grafika/zloto-n.webp'; import ametystD from '../grafika/ametyst-d.webp'; import ametystN from '../grafika/ametyst-n.webp';
const KULE = { dzien: { porcelana: porcelanaD, zloto: zlotoD, ametyst: ametystD }, noc: { porcelana: porcelanaN, zloto: zlotoN, ametyst: ametystN } }, lad = new TextureLoader();
const tekstura = u => new Promise((r, e) => lad.load(u, t => { t.colorSpace = NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = LinearFilter; r(t); }, undefined, e));
/** kule światła dla motywu: { porcelana, zloto, ametyst } */
export const kule = async motyw => Object.fromEntries(await Promise.all(Object.entries(KULE[motyw] || KULE.dzien).map(async ([n, u]) => [n, await tekstura(u)])));

export class Scena {
  constructor(el, { mc, bez = false } = {}) {
    this.el = el; this.mc = mc; this.bez = bez;
    const g = this.g = new WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); g.outputColorSpace = LinearSRGBColorSpace; g.autoClear = false; g.setClearColor(0, 0); g.info.autoReset = false;
    this.dprMax = Math.min(devicePixelRatio || 1, 2); this.dprRuch = Math.min(this.dprMax, Math.max(1, this.dprMax * .62)); el.appendChild(g.domElement); g.domElement.className = 'an-oko-plotno'; g.domElement.addEventListener('webglcontextrestored', () => { this.utrata = true; this.odrysuj(); });
    this.sc = new Scene(); this.kam = new PerspectiveCamera(20, 1, 40, 14000); this.k = { cx: 0, cy: 0, cz: 0, az: 31, el: 17, ro: 0, d: 240 }; this.prz = { x: 0, y: 0 };          // prz – przesunięcie kadru (ułamek ekranu), gdy z boku leży karta
    this.brud = true; this.sluch = []; this.anim = new Set(); /* dal – ile razy dalej staje kamera (dno oka oglądane z boku i z tyłu) */ this.dal = 1; this.w = this.h = 1; this.ob = new ResizeObserver(() => this.rozmiar()); this.ob.observe(el); this.rozmiar(); this.petla = this.petla.bind(this); this.rq = requestAnimationFrame(this.petla);
  }
  rozmiar() { const r = this.el.getBoundingClientRect(); if (!r.width || !r.height) return; this.w = r.width; this.h = r.height; this.ustDpr(this.dpr || this.dprMax); }
  ustDpr(d) { this.dpr = d; this.g.setPixelRatio(d); this.g.setSize(this.w, this.h); this.odrysuj(); }
  odrysuj() { this.brud = true; }
  /** animacja: f(q) z q od 0 do 1, łagodnie; kto prosi system o spokój, dostaje od razu wynik */
  plynnie(czas, f, po) { if (this.bez || !czas) { f(1); po && po(); this.odrysuj(); return null; } const t0 = performance.now(), a = t => { const k = Math.min(1, Math.max(0, (t - t0) / czas)); f(k * k * (3 - 2 * k)); if (k >= 1 && po) po(); return k < 1; }; this.anim.add(a); this.odrysuj(); return a; }
  ustawKamere() {
    if (this.granice) this.granice(this.k);
    const { cx, cy, cz, az, el, ro = 0 } = this.k, d = this.k.d * this.dal, a = az * Math.PI / 180, e = el * Math.PI / 180, c = new Vector3(cx, cz, -cy), k = this.kam; k.aspect = this.w / this.h;
    k.position.set(c.x + d * Math.sin(a) * Math.cos(e), c.y + d * Math.sin(e), c.z + d * Math.cos(a) * Math.cos(e)); { const r = ro * Math.PI / 180, cr = Math.cos(r), sr = Math.sin(r), se = Math.sin(e); k.up.set(-Math.sin(a) * se * cr - Math.cos(a) * sr, Math.cos(e) * cr, -Math.cos(a) * se * cr + Math.sin(a) * sr); }   // „góra” liczona wprost: działa przez bieguny i przy przechyle
    k.lookAt(c); k.near = Math.max(1, d * .12); k.far = d + 2600; k.setViewOffset(this.w, this.h, -this.prz.x * this.w, this.prz.y * this.h, this.w, this.h); k.updateProjectionMatrix(); k.updateMatrixWorld(true);
    this.mmPx = d * 2 * Math.tan(k.fov * Math.PI / 360) / this.h;
  }
  rysuj() { const g = this.g; this.ustawKamere(); g.info.reset(); g.setRenderTarget(null); g.clear(true, true, false); g.render(this.sc, this.kam); this.klatek = (this.klatek || 0) + 1; for (const f of this.sluch) f(this); }
  petla(t) {
    if (this.koniec) return; this.rq = requestAnimationFrame(this.petla); for (const f of [...this.anim]) { this.brud = true; if (!f(t)) this.anim.delete(f); } if (!this.brud) { if (this.dpr < this.dprMax && t - this.tR > 130) { this.ustDpr(this.dprMax); this.brud = false; this.rysuj(); } return; }
    this.brud = false; const dt = t - (this.tR || 0); if (dt < 90 && this.dpr === this.dprMax && this.dprMax > this.dprRuch) { this.srk = (this.srk || dt) * .8 + dt * .2; if (this.srk > 20) this.ustDpr(this.dprRuch); } else if (dt > 130) this.srk = 0; this.brud = false; this.tR = t; this.rysuj();
  }
  /** punkt [x w prawo, y w głąb (ze znakiem minus), z w górę] → ekran [x, y, głębia] */
  rzut(x, y, z) { const v = new Vector3(x, z, -y), d = v.clone().applyMatrix4(this.kam.matrixWorldInverse).z; v.project(this.kam); return [(v.x * .5 + .5) * this.w, (-v.y * .5 + .5) * this.h, -d]; }
  /** punkt świata sceny (Vector3) → ekran [x, y, głębia] */
  ekran(v) { const q = v.clone(), d = q.clone().applyMatrix4(this.kam.matrixWorldInverse).z; q.project(this.kam); return [(q.x * .5 + .5) * this.w, (-q.y * .5 + .5) * this.h, -d]; }
  /** obraz głębi tego, co nieprzezroczyste: zwraca fn([x, y, głębia]) → czy tego punktu nic nie zasłania */
  glebokosci() {
    const g = this.g, W = 360, H = Math.max(64, Math.round(W * this.h / this.w)), rt = this.rt && this.rt.height === H ? this.rt : (this.rt && this.rt.dispose(), this.rt = new WebGLRenderTarget(W, H)), B = new Uint8Array(W * H * 4), S = []; this.mG ||= new ShaderMaterial({ side: DoubleSide, vertexShader: 'varying float z; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); z = -p.z; gl_Position = projectionMatrix * p; }', fragmentShader: 'varying float z; void main(){ float v = clamp(z / 1024., 0., .9999) * 255.; gl_FragColor = vec4(floor(v) / 255., floor(fract(v) * 255.) / 255., floor(fract(fract(v) * 255.) * 255.) / 255., 1.); }' });
    this.ustawKamere(); this.sc.traverse(s => { if (s.material && s.visible && (s.material.transparent || !s.isMesh)) { S.push(s); s.visible = false; } }); this.sc.overrideMaterial = this.mG; g.setRenderTarget(rt); g.clear(true, true, false); g.render(this.sc, this.kam); g.readRenderTargetPixels(rt, 0, 0, W, H, B); g.setRenderTarget(null); this.sc.overrideMaterial = null; for (const s of S) s.visible = true;
    return ([x, y, d]) => { const i = Math.floor(x / this.w * W), j = Math.floor((1 - y / this.h) * H); if (i < 1 || j < 1 || i >= W - 1 || j >= H - 1) return false; let naj = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const o = ((j + a) * W + i + b) * 4; naj = Math.max(naj, B[o + 3] ? (B[o] + (B[o + 1] + B[o + 2] / 255) / 255) / 255 * 1024 : 1e9); } return d < naj + .45; };
  }
  zwolnij() { this.koniec = true; cancelAnimationFrame(this.rq); this.ob.disconnect(); if (!this.utrata) { this.sc.traverse(s => { s.geometry && s.geometry.dispose(); s.material && s.material.dispose(); }); for (const t of Object.values(this.mc)) t.dispose(); if (this.rt) this.rt.dispose(); this.g.dispose(); } /* po utracie karty graficznej obiekty należą do poprzedniego kontekstu: wystarczy zamknąć nowy */ this.g.forceContextLoss(); this.g.domElement.remove(); }
}
