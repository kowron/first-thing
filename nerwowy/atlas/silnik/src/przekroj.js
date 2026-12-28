// Przekrój płaszczyzną: część ciała po jednej stronie znika, a miejsce cięcia jest zamknięte gładką powierzchnią w barwie tkanki (bufor szablonu, bez dodatkowych siatek).
import { Program, Siatka, SRGB_GLSL } from './gl.js';

export const TNIJ_GLSL = 'uniform vec4 uTnij;uniform float uTnijM;\nvoid tnij(vec3 p){if(uTnijM>.5&&dot(p,uTnij.xyz)+uTnij.w>0.)discard;}\n';
const VS = 'in vec3 aP;uniform mat4 uPV;uniform vec3 uO,uA,uB;out vec2 vQ;void main(){vQ=aP.xy;gl_Position=uPV*vec4(uO+uA*aP.x+uB*aP.y,1.);}';
const FS = `${SRGB_GLSL}in vec2 vQ;out vec4 wy;uniform vec3 uBarwa,uBarwa2;uniform float uKresk,uMm;
void main(){float k=0.;if(uKresk>0.){float a=(vQ.x+vQ.y)*.7071/uMm;k=smoothstep(.40,.5,abs(fract(a)-.5))*uKresk;}wy=vec4(sr(mix(uBarwa,uBarwa2,k)),1.);}`;

export class Przekroj {
  constructor(gl) { this.gl = gl; this.p = new Program(gl, 'przekrój', VS, FS, {}, ['aP']); const q = 1200; this.s = new Siatka(gl, [[new Float32Array([-q, -q, 0, q, -q, 0, q, q, 0, -q, q, 0]), 3]], new Uint16Array([0, 1, 2, 0, 2, 3])); this.pl = null; this.uni = { uTnij: new Float32Array(4), uTnijM: 0 }; }
  /** pl: {n:[x,y,z], d} – znika strona, w którą pokazuje n (n·p + d > 0); null wyłącza */
  ustaw(pl) { this.pl = pl; if (pl) { const l = Math.hypot(...pl.n) || 1; this.uni.uTnij.set([pl.n[0] / l, pl.n[1] / l, pl.n[2] / l, pl.d / l]); } this.uni.uTnijM = pl ? 1 : 0; }
  /** zamknięcie cięcia jednej grupy brył: rysujSiatke() rysuje jej trójkąty (po obu stronach), barwa – wnętrze */
  zamknij(K, rysujSiatke, W) {
    const { gl, uni: { uTnij: t } } = this; gl.enable(gl.STENCIL_TEST); gl.stencilMask(255); gl.clear(gl.STENCIL_BUFFER_BIT); gl.colorMask(false, false, false, false); gl.depthMask(false); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.stencilFunc(gl.ALWAYS, 0, 255); gl.stencilOpSeparate(gl.FRONT, gl.KEEP, gl.KEEP, gl.DECR_WRAP); gl.stencilOpSeparate(gl.BACK, gl.KEEP, gl.KEEP, gl.INCR_WRAP);
    rysujSiatke(); gl.colorMask(true, true, true, true); gl.depthMask(true); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.stencilFunc(gl.NOTEQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP);
    const c = K.cel, o = t[0] * c[0] + t[1] * c[1] + t[2] * c[2] + t[3], O = [c[0] - t[0] * o, c[1] - t[1] * o, c[2] - t[2] * o], g = Math.abs(t[2]) < .9 ? [0, 0, 1] : [0, 1, 0]; let A = [g[1] * t[2] - g[2] * t[1], g[2] * t[0] - g[0] * t[2], g[0] * t[1] - g[1] * t[0]]; const l = Math.hypot(...A); A = A.map(v => v / l); const B = [t[1] * A[2] - t[2] * A[1], t[2] * A[0] - t[0] * A[2], t[0] * A[1] - t[1] * A[0]];
    this.p.uzyj().daj({ uPV: K.PV, uO: O, uA: A, uB: B, ...W }); this.s.rysuj([[0, 6]]); gl.disable(gl.STENCIL_TEST); gl.enable(gl.CULL_FACE);
  }
  zwolnij() { this.p.zwolnij(); this.s.zwolnij(); }
}
