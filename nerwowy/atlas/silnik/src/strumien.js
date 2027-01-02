// STRUMIEŃ: ruch wzdłuż drogi, która nie jest nerwem – łzy od gruczołu do nosa, dźwięk od małżowiny do ślimaka.
// Okolica, widok albo węzeł głębokości podaje w danych:  strumien: { p: [[x, y, z], …], barwa: '#…', noc: '#…', r: mm, ile: kropel naraz, ms: czas całej drogi, s: [struktury, po których wybraniu rusza], gleb: [węzły nici, w których go widać] }  – także kilka takich w tablicy.
// Rusza po wejściu w widok i po wybraniu struktury z tej drogi, przepływa kilka razy i gaśnie; przy ustawieniu „mniej ruchu” krople stoją na swojej drodze.
import { Program, SRGB_GLSL, liniowy } from './gl.js';
const CZAS = 7800, OGON = 16, ogr = (x, a, b) => Math.max(a, Math.min(b, x));
const VS = `in vec4 aP;in float aM;uniform mat4 uPV,uV;uniform float uPx,uLuz;out float vM;void main(){vec4 e=uV*vec4(aP.xyz,1.);vec4 c=uPV*vec4(aP.xyz,1.);gl_Position=c;gl_PointSize=max(3.,2.*aP.w*uPx/max(1.,-e.z));vM=aM;}`;
const FS = `${SRGB_GLSL}in float vM;out vec4 wy;uniform vec3 uB;uniform float uM;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;vec3 n=vec3(q.x,-q.y,sqrt(1.-r));float d=clamp(dot(n,normalize(vec3(-.42,.70,.60)))*.5+.55,0.,1.),b=pow(clamp(dot(n,normalize(vec3(-.35,.6,.72))),0.,1.),40.);wy=vec4(sr(uB*(.55+.75*d)+b*.8),vM*uM*smoothstep(1.,.72,r));}`;
/** gładka łamana o równym kroku przez podane punkty */
function gladka(P, krok = .25) {
  const W = [], d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); for (let i = 0; i + 1 < P.length; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)], n = Math.max(2, Math.ceil(d(b, c) / krok)); for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; W.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t3))); } } W.push(P[P.length - 1]);
  const s = [0]; for (let i = 1; i < W.length; i++) s.push(s[i - 1] + d(W[i], W[i - 1])); return { W, s, dl: s[s.length - 1] };
}
export class Strumien {
  constructor(gl) { this.gl = gl; this.p = new Program(gl, 'strumien', VS, FS, {}, ['aP', 'aM']); this.vao = gl.createVertexArray(); this.b = gl.createBuffer(); gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 20, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 20, 16); gl.bindVertexArray(null); this.kl = ''; this.L = []; this.t = 1e9; this.drogi = new WeakMap(); }
  /** krok ruchu; true – trzeba rysować dalej */
  krok(dt, A) {
    const q = A.sk && A.zWidokiem(A.okolicaTeraz()), D = q && q.strumien ? [].concat(q.strumien).filter(d => !d.gleb || d.gleb.includes(A.gleb)) : [], w = A.wyb && D.some(d => (d.s || []).includes(A.wyb.L[0].id)) ? A.wyb.klucz : '', k = D.length ? [A.okol, A.wid, D.map(d => d.gleb ? A.gleb : '').join(), w].join('|') : '';
    if (k !== this.kl) { const nowy = k && (w || this.kl.split('|').slice(0, 3).join('|') !== k.split('|').slice(0, 3).join('|')); this.kl = k; if (!k) { this.L = []; return true; } this.L = D; this.tO = 0; if (nowy) this.t = w ? 0 : -1300; }                   // po wejściu w widok ruch zaczyna się, gdy kamera dolatuje
    if (!this.L.length) return false; if (A.bez) { const z = this.m !== .8; this.m = .8; this.t = CZAS * .5; return z; } if (this.t >= CZAS) { const z = this.m > 0; this.m = 0; return z; } const teraz = performance.now(); this.t += Math.min(240, Math.max(dt, teraz - (this.tO || teraz))); this.tO = teraz; this.m = ogr(Math.min(this.t / 500, (CZAS - this.t) / 900), 0, 1); return true;
  }
  rysuj(A, w) {
    if (!this.L.length || !(this.m > 0) || (A.wyb && !this.kl.split('|')[3])) return; const { gl } = this, f = A.K.f * A.dpr; gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false);
    for (const d of this.L) {
      let G = this.drogi.get(d); if (!G) this.drogi.set(d, G = gladka(d.p)); const n = d.ile || 7, r = d.r || .6, T = [], v = d.ms || Math.max(4200, G.dl * 70); for (let i = 0; i < n; i++) { const u = ((this.t / v + i / n) % 1 + 1) % 1; for (let o = OGON; o >= 0; o--) { const s = u * G.dl - o * r * .42; if (s < 0) continue; let a = 0, b = G.s.length - 1; while (b - a > 1) { const m = (a + b) >> 1; G.s[m] <= s ? a = m : b = m; } const t = (s - G.s[a]) / Math.max(1e-6, G.s[b] - G.s[a]), z = 1 - o / (OGON + 1); T.push(...G.W[a].map((x, j) => x + (G.W[b][j] - x) * t), r * (.25 + .75 * z), (o ? .5 * z * z : 1) * Math.min(1, u * 9, (1 - u) * 9)); } }
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(T), gl.STREAM_DRAW); this.p.uzyj().daj({ uPV: A.K.PV, uV: A.K.V, uPx: f, uB: liniowy(A.mot === 'noc' && d.noc || d.barwa || '#8EC8E6') });
      gl.depthFunc(gl.GREATER); this.p.daj({ uM: .42 * this.m }); gl.drawArrays(gl.POINTS, 0, T.length / 5); gl.depthFunc(gl.LEQUAL); this.p.daj({ uM: this.m }); gl.drawArrays(gl.POINTS, 0, T.length / 5); A.wywolan += 2;
    }
    gl.depthMask(true); gl.disable(gl.BLEND); gl.bindVertexArray(null);
  }
  zwolnij() { this.p.zwolnij(); this.gl.deleteBuffer(this.b); this.gl.deleteVertexArray(this.vao); }
}
