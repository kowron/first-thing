// TKANKA: realne struktury wyglądają jak prawdziwy narząd, a nie jak szkło (WIZJA.md, p. 20). Dwie rzeczy:
// 1. materiał „tkanka” dla brył – matowa, miękko oświetlona powierzchnia z drobnym ziarnem, które łamie wilgotny połysk (wzór: wątroba ze starszego atlasu);
// 2. plaster – powierzchnia cięcia ze zdjęciem policzonym przy budowaniu (narzedzia/mozgowie_tkanka.py). Pola struktur to siatki, które tylko wycinają z niego swój kawałek, więc podział jest naturalny, a dotyk i podpisy działają jak dotąd.
import { Program, STAN_GLSL, SRGB_GLSL } from './gl.js';

/** mała kafelkowa tekstura szumu (rozmyte ziarno, bez kratki i zmarszczek): R, G – nachylenie, B – grube plamki, A – drobne ziarno */
export function teksturaSzumu(gl, n = 256) {
  let z = 7; const los = () => ((z = (z * 1664525 + 1013904223) >>> 0) / 4294967296), N = n * n, i_ = (x, y) => ((y + n) % n) * n + ((x + n) % n);
  const plamki = r => { let A = Float32Array.from({ length: N }, () => los() - .5), B = new Float32Array(N); for (let k = 0; k < 6; k++) { for (let y = 0; y < n; y++) { let s = 0; for (let x = -r; x <= r; x++) s += A[i_(x, y)]; for (let x = 0; x < n; x++) { B[x * n + y] = s; s += A[i_(x + r + 1, y)] - A[i_(x - r, y)]; } } [A, B] = [B, A]; } let v = 0; for (const a of A) v += a * a; v = 1 / Math.sqrt(v / N); return A.map(a => a * v); };      // trzy przebiegi w każdą stronę ≈ rozmycie gaussowskie
  const D = plamki(1), S = plamki(3), G = plamki(9), h = Float32Array.from({ length: N }, (_, i) => G[i] * 1.6 + S[i] * .75 + D[i] * .22), P = new Uint8Array(4 * N), q = v => Math.max(0, Math.min(255, Math.round(127.5 + 127.5 * v)));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x; P[4 * i] = q((h[i_(x + 1, y)] - h[i_(x - 1, y)]) * .55); P[4 * i + 1] = q((h[i_(x, y + 1)] - h[i_(x, y - 1)]) * .55); P[4 * i + 2] = q((G[i] * .8 + S[i] * .5) * .36); P[4 * i + 3] = q((D[i] * .8 + S[i] * .5) * .34); }
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, P); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t;
}

/** wspólne światło tkanki. b – barwa, a – odsłonięcie (0 w głębi bruzdy), N, V – w układzie kamery, P – miejsce w mm, c – barwa cienia, M – układ postaci → kamera */
export const TKANKA_GLSL = `uniform sampler2D uSzum;uniform vec4 uTk;float gMok=1.;                                          // gMok – wilgotność bryły: 0 sucha kość, 1 jak dotąd, ponad 1 śluzówka
vec3 swiatloTk(vec3 b,vec3 N,vec3 Np,vec3 V,float a,vec3 c){vec3 L=normalize(vec3(-.42,.70,.60));float nl=dot(N,L),d=clamp((nl+.38)/1.38,0.,1.),nv=clamp(dot(N,V),0.,1.);
 vec3 k=b*(uTk.x*mix(vec3(.80,.72,.74),vec3(1.),N.y*.5+.5)+uTk.y*d*d*(3.-2.*d));k*=mix(c,vec3(1.),a);k+=b*b*vec3(.30,.07,.04)*uTk.y*smoothstep(-.45,.05,nl)*smoothstep(.55,.05,nl)*a;
 vec3 H=normalize(L+V);float s=clamp(dot(Np,H),0.,1.);k+=(pow(s,26.)*.055+pow(s,170.)*.30)*uTk.z*gMok*a*a;k+=vec3(.75,.78,.9)*pow(1.-nv,4.)*.07*uTk.z*min(gMok,1.)*a;return k;}
vec3 tkankaP(vec3 b,float a,vec3 N,vec3 V,vec3 P,vec3 c,mat3 M,float q0){vec3 Nw=abs(N*M);bool jx=Nw.x>Nw.y&&Nw.x>Nw.z,jy=!jx&&Nw.y>Nw.z;vec2 q=jx?P.yz:jy?P.xz:P.xy;                                       // szum rzutowany z najbliższej osi: dwa odczyty zamiast sześciu, a szwu w drobnym ziarnie nie widać
 vec4 s=texture(uSzum,q*.034)*2.-1.,t=texture(uSzum,q*.145)*2.-1.;vec3 g=jx?vec3(0.,t.x,t.y):jy?vec3(t.x,0.,t.y):vec3(t.x,t.y,0.);vec3 Np=normalize(N+M*g*.42);
 b*=1.+(.17*s.b+.085*t.b)*q0;b*=vec3(1.)+vec3(.05,-.035,-.03)*s.a*q0;return swiatloTk(b,normalize(N+M*g*.10),Np,V,a,c);}
vec3 tkanka(vec3 b,float a,vec3 N,vec3 V,vec3 P,vec3 c,mat3 M){return tkankaP(b,a,N,V,P,c,M,1.);}
`;

const VS = `${STAN_GLSL}
in vec3 aP;in vec4 aN;in vec4 aS;uniform mat4 uPV,uV;uniform sampler2D uStan;uniform float uNr0,uKol;uniform vec3 uZP,uZU,uZV;out vec3 vP;out vec2 vQ;flat out vec4 vA;flat out vec3 vB;
void main(){int nr=int(aS.w*255.+.5)+256*int(aN.w*127.+.5)+int(uNr0+.5);vA=stan(uStan,nr,int(uKol),0);vB=stan(uStan,nr,int(uKol),1).rgb;vec3 p=aP+cross(uZU,uZV)*.05*vA.y;
 vec3 r=p-uZP;vQ=vec2(dot(r,uZU),dot(r,uZV));vP=(uV*vec4(p,1.)).xyz;
 vec4 c=uPV*vec4(p,1.),b=uPV*vec4(p-normalize(vP)*mat3(uV)*.9,1.);c.z=b.z/b.w*c.w;gl_Position=vA.x<=.002?vec4(2.,2.,2.,1.):c;}`;
const FS = `${SRGB_GLSL}${TKANKA_GLSL}in vec3 vP;in vec2 vQ;flat in vec4 vA;flat in vec3 vB;out vec4 wy;uniform sampler2D uZdj;uniform vec2 uZR;uniform vec3 uZN,uTkB;uniform mat4 uV;uniform vec3 uZU,uZV;uniform float uWyb,uPrzygasO;uniform vec4 uPrzygasT;
void main(){vec3 b=texture(uZdj,vQ/uZR).rgb;
 vec4 s=texture(uSzum,vQ*.034)*2.-1.,t=texture(uSzum,vQ*.16)*2.-1.,d=texture(uSzum,vQ*.62)*2.-1.;b*=1.+.022*s.b+.022*t.a+.035*d.a;
 float l=dot(b,vec3(.30,.55,.15));if(uWyb>.001){vec3 pt=uPrzygasT.rgb/max(.02,dot(uPrzygasT.rgb,vec3(.3,.55,.15)));b=mix(b,mix(mix(b,l*mix(vec3(1.),pt,.55),uPrzygasO)*mix(1.,uPrzygasT.w,.9),uPrzygasT.rgb,.12),vA.z*uWyb);vec3 q=max(mix(vec3(dot(vB,vec3(.3,.55,.15))),vB,1.35),0.);b=mix(b,q*(.26+1.1*l),vA.y*.66);}
 vec3 N=normalize(mat3(uV)*uZN),V=normalize(-vP),g=mat3(uV)*(uZU*(t.x*.8+d.x*.45+s.x*.35)+uZV*(t.y*.8+d.y*.45+s.y*.35));if(dot(N,V)<0.)N=-N;vec3 Np=normalize(N+g*.13);
 vec3 L=normalize(vec3(-.42,.36,.83)),R=reflect(-V,Np);float r=clamp(dot(R,L),0.,1.),m=smoothstep(.05,.35,l);vec3 k=b*uTkB*(1.+.10*dot(g,vec3(-.42,.70,.0)));k+=(pow(r,7.)*.030+pow(r,36.)*.085)*uTk.z*m*(1.-.55*l)*vec3(1.,.985,.96);
 wy=vec4(sr(k),vA.x);}`;

/** jedno zdjęcie przekroju na karcie graficznej */
export async function wczytajZdjecie(gl, [, m, b64]) {
  const i = new Image(); await new Promise((ok, nie) => { i.onload = ok; i.onerror = nie; i.src = 'data:image/webp;base64,' + b64; }); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  const [a, b, c] = m.u, [d, f, g] = m.v; return { tex: t, rz: m.rz, uni: { uZdj: t, uZP: m.p0, uZU: m.u, uZV: m.v, uZR: [m.szer, m.wys], uZN: [b * g - c * f, c * d - a * g, a * f - b * d] } };
}

export class Plaster {
  constructor(gl) { this.gl = gl; this.p = new Program(gl, 'plaster', VS, FS, {}, ['aP', 'aN', 'aS']); }
  /** pola przekroju ze zdjęciem (zachodzą na siebie o 0,1 mm, więc na stykach nic nie prześwituje; zdjęcie jest wspólne, więc zakładki nie widać). L – [paczka, zakresy], kp – pojawianie się 0–1 */
  rysuj(U, zdj, L, kp, wyb, kol) {
    const { gl, p } = this; let w = 0; const zm = kp < .995; if (zm) gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); p.uzyj().daj({ ...U, ...zdj.uni, uWyb: wyb, uKol: kol }); for (const [P, Z] of L) { p.daj({ uNr0: P.nr0 }); w += P.s.rysuj(Z); } if (zm) gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); return w;
  }
  zwolnij() { this.p.zwolnij(); }
}
