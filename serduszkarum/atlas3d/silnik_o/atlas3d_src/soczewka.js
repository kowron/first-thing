// „Soczewka”: powierzchnia wykroju = maksimum stożków wokół ogniska i wzdłuż wybranej tętnicy (mała tekstura RG16F).
// R: płycej niż tu – usunięte, G: głębiej niż tu – pełne; pomiędzy miękkie przejście. Wartości w mm względem głębokości osi obrotu.
import * as T from 'three';
export const PUSTE = -9000, MAKS = 220;
export const SOCZ_UNI = `uniform highp sampler2D uSoczT;uniform vec2 uSoczE;uniform float uSoczD,uSoczM,uSzklo;`, TNIJ_UNI = `uniform vec4 uTnK;uniform float uTnM;`;       // uTnK: płaszczyzna cięcia w układzie kamery (widać stronę n·p+d ≥ 0), uTnM: 1 = tnij
export const SOCZ_FUN = `float soczewka(vec3 pk){if(uSoczM<.001)return 1.;vec2 c=texture(uSoczT,gl_FragCoord.xy/uSoczE).rg;if(c.g<-8000.)return 1.;float d=-pk.z-uSoczD;return smoothstep(0.,1.,clamp((d-c.r)/max(c.g-c.r,.5),0.,1.));}`;
export class Soczewka {
  constructor() {
    this.rt = new T.WebGLRenderTarget(4, 4, { format: T.RGFormat, type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, stencilBuffer: false, generateMipmaps: false });
    const g = this.geo = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.a = new T.InstancedBufferAttribute(new Float32Array(4 * MAKS), 4); this.b = new T.InstancedBufferAttribute(new Float32Array(4 * MAKS), 4); this.a.setUsage(T.DynamicDrawUsage); this.b.setUsage(T.DynamicDrawUsage); g.setAttribute('iA', this.a); g.setAttribute('iB', this.b); g.instanceCount = 0;
    this.mat = new T.RawShaderMaterial({ glslVersion: T.GLSL3, uniforms: { uPx: { value: 1 }, uE: { value: new T.Vector2() }, uD: { value: 0 } }, depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendEquation: T.MaxEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor,
      vertexShader: `precision highp float;in vec3 position;in vec4 iA;in vec4 iB;uniform mat4 viewMatrix,projectionMatrix;uniform float uPx;uniform vec2 uE;uniform float uD;out vec2 vU;flat out vec4 vQ;void main(){vec4 c=viewMatrix*vec4(iA.xyz,1.);float d=-c.z;vec4 p=projectionMatrix*c;p.xy+=position.xy*iA.w*2./uE*p.w;gl_Position=p;vU=position.xy;vQ=vec4(d-uD,iB.x,iA.w*d/uPx,iB.y);}`,
      // vQ: głębokość środka, zapas mm, promień w mm, siła 0–1; iB.z niewykorzystane
      fragmentShader: `precision highp float;in vec2 vU;flat in vec4 vQ;out vec4 w;float ciecie(float f){float b=smoothstep(.58,1.,f);return vQ.x-vQ.y-.95*vQ.z*f-1500.*b*b*b-(1.-vQ.w)*1500.;}void main(){float f=length(vU);if(f>=1.||vQ.w<=0.)discard;w=vec4(ciecie(f)-1.,ciecie(max(0.,f-.22))+2.5,0.,1.);}` });
    const s = this.siatka = new T.Mesh(g, this.mat); s.frustumCulled = false; this.scena = new T.Scene(); this.scena.add(s); this.scena.matrixWorldAutoUpdate = false;
    this.u = { uSoczT: { value: this.rt.texture }, uSoczE: { value: new T.Vector2(1, 1) }, uSoczD: { value: 0 }, uSoczM: { value: 0 }, uSzklo: { value: .3 }, uTnK: { value: new T.Vector4(0, 0, 0, 1) }, uTnM: { value: 0 }, uPrzT: { value: null } };       // uPrzT: co leży na płaszczyźnie cięcia (przekroj.js) this.lista = []; this.sila = 0;
  }
  rozmiar(W, H, dpr) { this.rt.setSize(Math.max(8, Math.ceil(W / 4)), Math.max(8, Math.ceil(H / 4))); this.W = W; this.H = H; this.u.uSoczE.value.set(W * dpr, H * dpr); }
  /** krazki: [{x,y,z, R px, zapas mm, sila}] */
  ustaw(krazki) { this.lista = krazki; let m = 0; const n = Math.min(MAKS, krazki.length); for (let i = 0; i < n; i++) { const k = krazki[i]; this.a.setXYZW(i, k.x, k.y, k.z, k.R); this.b.setXYZW(i, k.zapas, k.sila, 0, 0); if (k.sila > m) m = k.sila; } this.geo.instanceCount = n; this.a.needsUpdate = this.b.needsUpdate = true; this.sila = n ? m : 0; }
  rysuj(ren, K) {
    const u = this.u; u.uSoczD.value = K.D; u.uSoczM.value = this.sila; if (this.sila < .001) return; this.mat.uniforms.uPx.value = K.f; this.mat.uniforms.uE.value.set(K.W, K.H); this.mat.uniforms.uD.value = K.D;
    const c = ren.getClearColor(new T.Color()), a = ren.getClearAlpha(); ren.setRenderTarget(this.rt); ren.setClearColor(0, 1); const gl = ren.getContext(); if (this.ok === undefined) { this.ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; } if (!this.ok) { ren.setRenderTarget(null); ren.setClearColor(c, a); this.sila = u.uSoczM.value = 0; return; }       // bez tekstur połówkowych: po prostu bez soczewki
    ren.state.buffers.color.setMask(true); gl.clearBufferfv(gl.COLOR, 0, [PUSTE, PUSTE, 0, 1]); ren.render(this.scena, K.kam); ren.setRenderTarget(null); ren.setClearColor(c, a);
  }
  zwolnij() { this.rt.dispose(); this.geo.dispose(); this.mat.dispose(); }
}
