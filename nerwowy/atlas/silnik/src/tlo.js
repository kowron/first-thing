// Tło sceny (miękka poświata), cień pod stopami oraz linie i kropki odnośników rysowane razem z modelem – dzięki temu nie „pływają” względem niego.
import { Program, Siatka, SRGB_GLSL } from './gl.js';
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const VT = 'in vec2 aP;out vec2 vQ;void main(){vQ=aP;gl_Position=vec4(aP,0.,1.);}';
const FT = `in vec2 vQ;out vec4 wy;uniform vec3 uA,uB,uC;uniform vec3 uPos;uniform float uSila,uWysE;uniform vec4 uPasy;void main(){vec2 u=vQ*.5+.5;float d=length((vec2(u.x,1.-u.y)-vec2(.5,uPos.z))/uPos.xy);vec3 c=d<.52?mix(uA,uB,d/.52):mix(uB,uC,clamp((d-.52)/.48,0.,1.));float z=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float a=uWysE>0.?max(1.-smoothstep(uPasy.x,uPasy.y,uWysE-gl_FragCoord.y),1.-smoothstep(uPasy.z,uPasy.w,gl_FragCoord.y)):1.;if(a<.004)discard;wy=vec4(c+(z-.5)/255.,a);}`;
// cień pod stopami: miękka elipsa na ekranie, trochę wyższa, niż wynikałoby z perspektywy – inaczej z tej wysokości byłaby kreską
const VC = 'in vec2 aP;uniform vec4 uEl;out vec2 vQ;void main(){vQ=aP;gl_Position=vec4(uEl.xy+aP*uEl.zw,0.,1.);}';
const FC = 'in vec2 vQ;out vec4 wy;uniform vec3 uB;uniform float uM;void main(){float d=clamp(1.-length(vQ),0.,1.);wy=vec4(uB,uM*d);}';
// aQ = (odległość od osi linii albo od środka kropki, połowa grubości) w pikselach – z tego gładki brzeg
const VL = 'in vec4 aP;in vec4 aB;in vec3 aQ;uniform vec2 uE;out vec4 vB;out vec3 vQ;void main(){vB=aB;vQ=aQ;gl_Position=vec4(aP.x/uE.x*2.-1.,1.-aP.y/uE.y*2.,0.,1.);}';
const FL = `${SRGB_GLSL}in vec4 vB;in vec3 vQ;out vec4 wy;void main(){wy=vec4(sr(vB.rgb),vB.a*clamp(vQ.y+.5-abs(vQ.x),0.,1.));}`;

export class Tlo {
  constructor(gl) { this.gl = gl; this.t = new Program(gl, 'tło', VT, FT, {}, ['aP']); this.c = new Program(gl, 'cień', VC, FC, {}, ['aP']); this.s = new Siatka(gl, [[new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2]], new Uint16Array([0, 1, 2, 0, 2, 3])); }
  /** W – barwy motywu (atlas.barwy), cien – siła cienia pod stopami 0–1 (w okolicy go nie ma) */
  rysuj(K, W, dpr, cien) {
    const { gl } = this; gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.CULL_FACE); this.t.uzyj().daj({ uA: W.uA, uB: W.uB, uC: W.uC, uPos: [W.szer, W.wys, W.gora], uWysE: 0 }); this.s.rysuj([[0, 6]]);
    if (W.cienMoc * cien > .01 && K.F[2] < .208 && K.U[2] > -.01 && Math.abs(K.ro) < 25) { const o = K.rzut(0, -92, -84, []), s = K.f / Math.max(1, o[2]); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); this.c.uzyj().daj({ uEl: [o[0] / K.W * 2 - 1, 1 - o[1] / K.H * 2, 340 * s / K.W * 2, 56 * (1 + Math.max(0, K.elw) * .055) * s / K.H * 2], uB: W.cien, uM: W.cienMoc * cien * sm(-12, -2, K.elw) }); this.s.rysuj([[0, 6]]); gl.disable(gl.BLEND); }
    gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
  }
  /** to samo tło jeszcze raz, już na modelu, ale tylko w pasie tytułu i w pasie przełącznika widoków (g, d – wysokość w px ekranu, 0 = bez pasa): długi preparat rozpływa się przed napisami przy każdym obrocie i powiększeniu */
  pasy(W, dpr, wys, g, d, moc) {
    const { gl } = this, m = 54 * dpr; gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
    const p = (v, r) => (v ? [v * dpr * moc - r * (1 - moc), v * dpr * moc + r * moc + 1] : [-3, -2]); this.t.uzyj().daj({ uA: W.uA, uB: W.uB, uC: W.uC, uPos: [W.szer, W.wys, W.gora], uWysE: wys, uPasy: [...p(g, m), ...p(d, m * .8)] }); this.s.rysuj([[0, 6]]);
    gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
  }
  zwolnij() { this.t.zwolnij(); this.c.zwolnij(); this.s.zwolnij(); }
}

/** linie i kropki w pikselach ekranu */
export class Linie {
  constructor(gl) { this.gl = gl; this.p = new Program(gl, 'linie', VL, FL, {}, ['aP', 'aB', 'aQ']); this.vao = gl.createVertexArray(); this.b = gl.createBuffer(); gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.b); const f = 11 * 4; gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, f, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, f, 16); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, f, 32); gl.bindVertexArray(null); this.t = []; }
  czysc() { this.t.length = 0; }
  /** odcinek od a do b; g = szerokość px, k = [r,g,b] liniowo, m = krycie */
  linia(ax, ay, bx, by, g, k, m) { const l = Math.hypot(bx - ax, by - ay) || 1, w = g / 2 + 1, nx = -(by - ay) / l * w, ny = (bx - ax) / l * w, t = this.t, q = (x, y, s) => t.push(x, y, 0, 1, k[0], k[1], k[2], m, s * w, g / 2, 0); q(ax + nx, ay + ny, 1); q(bx + nx, by + ny, 1); q(bx - nx, by - ny, -1); q(ax + nx, ay + ny, 1); q(bx - nx, by - ny, -1); q(ax - nx, ay - ny, -1); }
  kropka(x, y, r, k, m) { const n = r > 40 ? 40 : 14, t = this.t, R = r + 1; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832; t.push(x, y, 0, 1, k[0], k[1], k[2], m, 0, r, 0, x + Math.cos(a) * R, y + Math.sin(a) * R, 0, 1, k[0], k[1], k[2], m, R, r, 0, x + Math.cos(b) * R, y + Math.sin(b) * R, 0, 1, k[0], k[1], k[2], m, R, r, 0); } }
  rysuj(W, H) { if (!this.t.length) return; const { gl } = this; gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.t), gl.STREAM_DRAW); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); this.p.uzyj().daj({ uE: [W, H] }); gl.drawArrays(gl.TRIANGLES, 0, this.t.length / 11); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.bindVertexArray(null); }
  zwolnij() { this.p.zwolnij(); this.gl.deleteBuffer(this.b); this.gl.deleteVertexArray(this.vao); }
}
