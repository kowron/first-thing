// Tło: miękka poświata za postacią, podłoga z cieniem i delikatną podziałką obrotowego stolika.
import * as T from 'three';
import { liniowy } from './motyw.js';
const SR = `vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}`;
export class Tlo {
  constructor() {
    this.scena = new T.Scene(); this.scena.matrixWorldAutoUpdate = false; const u = this.u = { uA: { value: new T.Vector3() }, uB: { value: new T.Vector3() }, uS: { value: new T.Vector4(.5, .5, 1, 1) }, uP: { value: new T.Vector3() }, uPm: { value: .2 }, uC: { value: .5 }, uZ: { value: 1 }, uPc: { value: 0 } };
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.m1 = new T.RawShaderMaterial({ glslVersion: T.GLSL3, uniforms: u, depthTest: false, depthWrite: false, vertexShader: 'precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `precision highp float;in vec2 v;out vec4 w;uniform vec3 uA,uB;uniform vec4 uS;uniform float uPc;${SR}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(v-uS.xy)*uS.zw;float r=length(d*vec2(1.,.82));float k=exp(-r*r*2.1);vec3 c=mix(uB,uA,k);c*=1.-uPc;w=vec4(sr(c)+(h(gl_FragCoord.xy)-.5)/200.,1.);}` });
    const t = new T.Mesh(g, this.m1); t.frustumCulled = false; t.renderOrder = 0;
    const p = new T.PlaneGeometry(1700, 1700); this.m2 = new T.RawShaderMaterial({ glslVersion: T.GLSL3, uniforms: u, transparent: true, depthWrite: false, depthTest: false, side: T.DoubleSide, vertexShader: 'precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(position.x,position.y-70.,-80.,1.);}',
      fragmentShader: `precision highp float;in vec2 v;out vec4 w;uniform vec3 uP;uniform float uPm,uC,uZ,uPc;void main(){float r=length(v);vec2 q=vec2((abs(v.x)-92.)/72.,(v.y+36.)/150.);float ci=uC*(.72*exp(-dot(q,q)*1.35)+.42*exp(-r*r/68000.));float a=atan(v.y,v.x)*57.29578;float px=fwidth(r)+.001;float ob=smoothstep(1.6*px+.8,0.,abs(r-372.))+.5*smoothstep(1.3*px+.5,0.,abs(r-404.));float k=abs(fract(a/10.+.5)-.5)*10.*r/57.3,k9=abs(fract(a/90.+.5)-.5)*90.*r/57.3;float kr=smoothstep(px*1.2+.7,0.,k)*step(380.,r)*step(r,397.)*.75+smoothstep(px*1.4+1.5,0.,k9)*step(380.,r)*step(r,424.);float po=.10*exp(-r*r/210000.);float al=uPm*(ob+kr)+po*uPm*2.;al*=uZ;ci*=uZ;float A=al+ci*(1.-al);w=vec4(uP*al/max(A,1e-4),A*(1.-uPc));}` });
    const f = this.pod = new T.Mesh(p, this.m2); f.frustumCulled = false; f.renderOrder = 1; for (const s of [t, f]) { s.matrixAutoUpdate = false; this.scena.add(s); }
  }
  motyw(m, n = m, t = 0) { const w = (p, f = x => x) => { const x = liniowy(m[p]), y = liniowy(n[p]); return x.map((v, i) => f(v + (y[i] - v) * t)); }, l = p => m[p] + (n[p] - m[p]) * t; this.u.uA.value.set(...w('tloA')); this.u.uB.value.set(...w('tloB')); this.u.uP.value.set(...w('podloga', x => Math.pow(x, 1 / 2.2))); this.u.uPm.value = l('podlogaMoc') * 3.2; this.u.uC.value = l('cien'); }
  ustaw(K) { const m = K.m, z = Math.min(1, Math.max(0, (3 - m) / 1.4)); this.u.uZ.value = z * z * (3 - 2 * z); this.pod.visible = z > .01 && K.elw > -8; const s = Math.max(K.W, K.H) / Math.min(K.W, K.H); this.u.uS.value.set(K.cx / K.W, 1 - K.cy / K.H + .04, K.W > K.H ? 1.25 * s * .72 : 1.25, K.W > K.H ? 1.25 * .9 : 1.0 * s * .72); }
  zwolnij() { this.m1.dispose(); this.m2.dispose(); this.scena.traverse(o => o.geometry && o.geometry.dispose()); }
}
