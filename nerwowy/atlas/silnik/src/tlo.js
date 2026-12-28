// Tło sceny (miękka poświata), cień pod stopami oraz linie i kropki odnośników rysowane razem z modelem – dzięki temu nie „pływają” względem niego.
import { Program, Siatka, SRGB_GLSL } from './gl.js';
const VT = 'in vec2 aP;out vec2 vQ;void main(){vQ=aP;gl_Position=vec4(aP,0.,1.);}';
const FT = `${SRGB_GLSL}in vec2 vQ;out vec4 wy;uniform vec3 uA,uB;uniform vec2 uS,uK;uniform float uPr;void main(){vec2 p=(vQ-uS)*uK;float d=smoothstep(0.,1.,length(p)/uPr);float z=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));wy=vec4(sr(mix(uA,uB,d))+(z-.5)/255.,1.);}`;
const VC = 'in vec2 aP;uniform mat4 uPV;out vec2 vQ;void main(){vQ=aP;gl_Position=uPV*vec4(aP.x*330.,-92.+aP.y*230.,-80.,1.);}';
const FC = `${SRGB_GLSL}in vec2 vQ;out vec4 wy;uniform vec3 uB;uniform float uM;void main(){float d=clamp(1.-length(vQ),0.,1.);wy=vec4(sr(uB),uM*d*d*(3.-2.*d));}`;
// aQ = (odległość od osi linii albo od środka kropki, połowa grubości) w pikselach – z tego gładki brzeg
const VL = 'in vec4 aP;in vec4 aB;in vec3 aQ;uniform vec2 uE;out vec4 vB;out vec3 vQ;void main(){vB=aB;vQ=aQ;gl_Position=vec4(aP.x/uE.x*2.-1.,1.-aP.y/uE.y*2.,0.,1.);}';
const FL = `${SRGB_GLSL}in vec4 vB;in vec3 vQ;out vec4 wy;void main(){wy=vec4(sr(vB.rgb),vB.a*clamp(vQ.y+.5-abs(vQ.x),0.,1.));}`;

export class Tlo {
  constructor(gl) { this.gl = gl; this.t = new Program(gl, 'tło', VT, FT, {}, ['aP']); this.c = new Program(gl, 'cień', VC, FC, {}, ['aP']); this.s = new Siatka(gl, [[new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2]], new Uint16Array([0, 1, 2, 0, 2, 3])); }
  rysuj(K, W) { const { gl } = this; gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.CULL_FACE); const s = [2 * K.cx / K.W - 1, 1 - 2 * K.cy / K.H]; this.t.uzyj().daj({ uA: W.srodek, uB: W.brzeg, uPr: W.promien, uS: s, uK: [Math.min(1.25, K.W / K.H), Math.min(1.25, K.H / K.W + .25)] }); this.s.rysuj([[0, 6]]); if (W.cienMoc > 0 && K.elw > -3) { gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); this.c.uzyj().daj({ uPV: K.PV, uB: W.cien, uM: W.cienMoc }); this.s.rysuj([[0, 6]]); gl.disable(gl.BLEND); } gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); }
  zwolnij() { this.t.zwolnij(); this.c.zwolnij(); this.s.zwolnij(); }
}

/** linie i kropki w pikselach ekranu */
export class Linie {
  constructor(gl) { this.gl = gl; this.p = new Program(gl, 'linie', VL, FL, {}, ['aP', 'aB', 'aQ']); this.vao = gl.createVertexArray(); this.b = gl.createBuffer(); gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.b); const f = 11 * 4; gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, f, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, f, 16); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, f, 32); gl.bindVertexArray(null); this.t = []; }
  czysc() { this.t.length = 0; }
  /** odcinek od a do b; g = szerokość px, k = [r,g,b] liniowo, m = krycie */
  linia(ax, ay, bx, by, g, k, m) { const l = Math.hypot(bx - ax, by - ay) || 1, w = g / 2 + 1, nx = -(by - ay) / l * w, ny = (bx - ax) / l * w, t = this.t, q = (x, y, s) => t.push(x, y, 0, 1, k[0], k[1], k[2], m, s * w, g / 2, 0); q(ax + nx, ay + ny, 1); q(bx + nx, by + ny, 1); q(bx - nx, by - ny, -1); q(ax + nx, ay + ny, 1); q(bx - nx, by - ny, -1); q(ax - nx, ay - ny, -1); }
  kropka(x, y, r, k, m) { const n = 14, t = this.t, R = r + 1; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832; t.push(x, y, 0, 1, k[0], k[1], k[2], m, 0, r, 0, x + Math.cos(a) * R, y + Math.sin(a) * R, 0, 1, k[0], k[1], k[2], m, R, r, 0, x + Math.cos(b) * R, y + Math.sin(b) * R, 0, 1, k[0], k[1], k[2], m, R, r, 0); } }
  rysuj(W, H) { if (!this.t.length) return; const { gl } = this; gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.t), gl.STREAM_DRAW); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); this.p.uzyj().daj({ uE: [W, H] }); gl.drawArrays(gl.TRIANGLES, 0, this.t.length / 11); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.bindVertexArray(null); }
  zwolnij() { this.p.zwolnij(); this.gl.deleteBuffer(this.b); this.gl.deleteVertexArray(this.vao); }
}
