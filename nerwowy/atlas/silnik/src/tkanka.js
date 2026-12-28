// TKANKA: realne struktury wyglądają jak prawdziwy narząd, a nie jak szkło (WIZJA.md, p. 20). Dwie rzeczy:
// 1. materiał „tkanka” dla brył – matowa, miękko oświetlona powierzchnia z drobnym ziarnem, które łamie wilgotny połysk (wzór: wątroba ze starszego atlasu);
// 2. plaster – powierzchnia cięcia ze zdjęciem policzonym przy budowaniu (narzedzia/mozgowie_tkanka.py). Pola struktur to siatki, które tylko wycinają z niego swój kawałek, więc podział jest naturalny, a dotyk i podpisy działają jak dotąd.
import { Program, STAN_GLSL, SRGB_GLSL } from './gl.js';

/** mała kafelkowa tekstura szumu: R, G – nachylenie, B – grube ziarno, A – drobne ziarno */
export function teksturaSzumu(gl, n = 256) {
  let z = 7; const los = () => ((z = (z * 1664525 + 1013904223) >>> 0) / 4294967296), warstwa = k => { const S = Float32Array.from({ length: k * k }, () => los() * 2 - 1), W = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x * k / n, v = y * k / n, i = u | 0, j = v | 0, f = u - i, g = v - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), i1 = (i + 1) % k, j1 = (j + 1) % k; W[y * n + x] = (S[j * k + i] * (1 - a) + S[j * k + i1] * a) * (1 - b) + (S[j1 * k + i] * (1 - a) + S[j1 * k + i1] * a) * b; } return W; };
  const G = [[8, .55], [16, .5], [32, .42], [64, .3]].map(([k, w]) => [warstwa(k), w]), D = [[64, .6], [128, .5]].map(([k, w]) => [warstwa(k), w]), suma = (L, i) => L.reduce((s, [W, w]) => s + W[i] * w, 0), h = Float32Array.from({ length: n * n }, (_, i) => suma(G, i)), d = Float32Array.from({ length: n * n }, (_, i) => suma(D, i)), P = new Uint8Array(4 * n * n), q = v => Math.max(0, Math.min(255, Math.round(127.5 + 127.5 * v)));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, w = (X, a, b) => X[((b + n) % n) * n + ((a + n) % n)]; P[4 * i] = q((w(h, x + 1, y) - w(h, x - 1, y)) * 1.7 + (w(d, x + 1, y) - w(d, x - 1, y)) * .5); P[4 * i + 1] = q((w(h, x, y + 1) - w(h, x, y - 1)) * 1.7 + (w(d, x, y + 1) - w(d, x, y - 1)) * .5); P[4 * i + 2] = q(h[i] * .8); P[4 * i + 3] = q(d[i] * .9); }
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, P); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t;
}

/** wspólne światło tkanki. b – barwa, a – odsłonięcie (0 w głębi bruzdy), N, V – w układzie kamery, P – miejsce w mm, c – barwa cienia, M – układ postaci → kamera */
export const TKANKA_GLSL = `uniform sampler2D uSzum;uniform vec4 uTk;
vec3 swiatloTk(vec3 b,vec3 N,vec3 Np,vec3 V,float a,vec3 c){vec3 L=normalize(vec3(-.42,.70,.60));float nl=dot(N,L),d=clamp((nl+.38)/1.38,0.,1.),nv=clamp(dot(N,V),0.,1.);
 vec3 k=b*(uTk.x*mix(vec3(.80,.72,.74),vec3(1.),N.y*.5+.5)+uTk.y*d*d*(3.-2.*d));k*=mix(c,vec3(1.),a);k+=b*b*vec3(.30,.07,.04)*uTk.y*smoothstep(-.45,.05,nl)*smoothstep(.55,.05,nl)*a;
 vec3 H=normalize(L+V);float s=clamp(dot(Np,H),0.,1.);k+=(pow(s,26.)*.055+pow(s,170.)*.30)*uTk.z*a*a;k+=vec3(.75,.78,.9)*pow(1.-nv,4.)*.07*uTk.z*a;return k;}
vec3 tkanka(vec3 b,float a,vec3 N,vec3 V,vec3 P,vec3 c,mat3 M){vec3 Nw=N*M,w=pow(abs(Nw),vec3(4.));w/=w.x+w.y+w.z;vec3 q=P*.034;vec4 s=texture(uSzum,q.yz)*w.x+texture(uSzum,q.xz)*w.y+texture(uSzum,q.xy)*w.z;q=P*.145;vec4 t=texture(uSzum,q.yz)*w.x+texture(uSzum,q.xz)*w.y+texture(uSzum,q.xy)*w.z;
 s=s*2.-1.;t=t*2.-1.;vec3 g=vec3(0.,t.x,t.y)*w.x+vec3(t.x,0.,t.y)*w.y+vec3(t.x,t.y,0.)*w.z;vec3 Np=normalize(N+M*g*.42);
 b*=1.+.17*s.b+.085*t.b;b*=vec3(1.)+vec3(.05,-.035,-.03)*s.a;return swiatloTk(b,normalize(N+M*g*.10),Np,V,a,c);}
`;

const VS = `${STAN_GLSL}
in vec3 aP;in vec4 aN;in vec4 aS;uniform mat4 uPV,uV;uniform sampler2D uStan;uniform float uNr0,uKol;uniform vec3 uZP,uZU,uZV;out vec3 vP;out vec2 vQ;flat out vec4 vA;flat out vec3 vB;
void main(){int nr=int(aS.w*255.+.5)+256*int(aN.w*127.+.5)+int(uNr0+.5);vA=stan(uStan,nr,int(uKol),0);vB=stan(uStan,nr,int(uKol),1).rgb;vec3 p=aP+cross(uZU,uZV)*.05*vA.y;
 vec3 r=p-uZP;vQ=vec2(dot(r,uZU),dot(r,uZV));vP=(uV*vec4(p,1.)).xyz;gl_Position=vA.x<=.002?vec4(2.,2.,2.,1.):uPV*vec4(p,1.);}`;
const FS = `${SRGB_GLSL}${TKANKA_GLSL}in vec3 vP;in vec2 vQ;flat in vec4 vA;flat in vec3 vB;out vec4 wy;uniform sampler2D uZdj;uniform vec2 uZR;uniform vec3 uZN,uTkB;uniform mat4 uV;uniform vec3 uZU,uZV;uniform float uWyb;
void main(){vec3 b=texture(uZdj,vQ/uZR).rgb;
 vec4 s=texture(uSzum,vQ*.034)*2.-1.,t=texture(uSzum,vQ*.16)*2.-1.,d=texture(uSzum,vQ*.62)*2.-1.;b*=1.+.022*s.b+.022*t.a+.035*d.a;
 float l=dot(b,vec3(.30,.55,.15));if(uWyb>.001){b=mix(b,mix(b,vec3(l),.35)*.84,vA.z*uWyb);b=mix(b,vB*(.32+1.05*l),vA.y*.66);}
 vec3 N=normalize(mat3(uV)*uZN),V=normalize(-vP),g=mat3(uV)*(uZU*(t.x*.8+d.x*.45+s.x*.35)+uZV*(t.y*.8+d.y*.45+s.y*.35));if(dot(N,V)<0.)N=-N;vec3 Np=normalize(N+g*.17);
 vec3 L=normalize(vec3(-.30,.62,.72)),R=reflect(-V,Np);float r=clamp(dot(R,L),0.,1.),m=smoothstep(.05,.35,l);vec3 k=b*uTkB*(1.+.10*dot(g,vec3(-.42,.70,.0)));k+=(pow(r,9.)*.045+pow(r,60.)*.16)*uTk.z*m*vec3(1.,.985,.96);
 wy=vec4(sr(k),vA.x);}`;

/** jedno zdjęcie przekroju na karcie graficznej */
export async function wczytajZdjecie(gl, [, m, b64]) {
  const i = new Image(); await new Promise((ok, nie) => { i.onload = ok; i.onerror = nie; i.src = 'data:image/webp;base64,' + b64; }); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  const [a, b, c] = m.u, [d, f, g] = m.v; return { tex: t, uni: { uZdj: t, uZP: m.p0, uZU: m.u, uZV: m.v, uZR: [m.szer, m.wys], uZN: [b * g - c * f, c * d - a * g, a * f - b * d] } };
}

export class Plaster {
  constructor(gl) { this.gl = gl; this.p = new Program(gl, 'plaster', VS, FS, {}, ['aP', 'aN', 'aS']); }
  /** pola przekroju ze zdjęciem (zachodzą na siebie o 0,1 mm, więc na stykach nic nie prześwituje; zdjęcie jest wspólne, więc zakładki nie widać). L – [paczka, zakresy], kp – pojawianie się 0–1 */
  rysuj(U, zdj, L, kp, wyb, kol) {
    const { gl, p } = this; let w = 0; gl.disable(gl.CULL_FACE); const zm = kp < .995; if (zm) gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); p.uzyj().daj({ ...U, ...zdj.uni, uWyb: wyb, uKol: kol }); for (const [P, Z] of L) { p.daj({ uNr0: P.nr0 }); w += P.s.rysuj(Z); } if (zm) gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.CULL_FACE); return w;
  }
  zwolnij() { this.p.zwolnij(); }
}
