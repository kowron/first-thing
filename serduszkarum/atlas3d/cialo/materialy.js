// Materiały ciała (moduł ES bez importów; three.js podaje się jako T). Wymaga WebGL2.
//   const M = materialy(T, {motyw:'noc', wstawki}), g = geometria(T, d), siatka = new T.Mesh(g, M.lista(d)); siatka zawiera całą paczkę
//   M.stan(d) → {ustaw(nr, {alfa, ton, blask}), odswiez()};  M.motyw('dzien');  M.wspolne = uniformy (światło) wspólne dla wszystkich
// Styl: rzeźba anatomiczna w dobrym świetle. Światło kluczowe przypięte do kamery, światło z góry i cień zagłębień zapisane w wierzchołkach.

/** jedna geometria na paczkę; grupy = ciągi obiektów o tym samym materiale */
export function geometria(T, d) {
  const g = new T.BufferGeometry(), n = d.n, N = new Int16Array(n * 4), S = new Uint8Array(n * 4), R = new Uint16Array(n * 2)
  for (let i = 0; i < n; i++) { N[i * 4] = d.nor[i * 3] * 32767; N[i * 4 + 1] = d.nor[i * 3 + 1] * 32767; N[i * 4 + 2] = d.nor[i * 3 + 2] * 32767; S[i * 4] = d.ao[i]; S[i * 4 + 1] = d.go[i]; S[i * 4 + 2] = d.kr[i]; R[i * 2] = d.nr[i] }
  g.setAttribute('position', new T.BufferAttribute(d.poz, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 4, true)); g.setAttribute('aSw', new T.BufferAttribute(S, 4, true)); g.setAttribute('aNr', new T.BufferAttribute(R, 2))
  if (d.wl) g.setAttribute('aWl', new T.BufferAttribute(d.wl, 4, true)); g.setIndex(new T.BufferAttribute(d.idx, 1))
  const maty = []; for (const o of d.obiekty) { if (maty[maty.length - 1] !== o.mat) { maty.push(o.mat); g.addGroup(o.t[0], 0, maty.length - 1) } g.groups[g.groups.length - 1].count += o.t[1] }
  g.userData.maty = maty; let r = 0; for (const o of d.obiekty) r = Math.max(r, Math.hypot(o.b[0], o.b[1], o.b[2] - 780) + o.b[3]); g.boundingSphere = new T.Sphere(new T.Vector3(0, 0, 780), r); return g
}

// ---------- szum 3D (jedna mała tekstura zamiast liczenia w każdym pikselu): R chmury, G ziarno, B odległość od komórki, A granica komórek ----------
function szum3D(T, K = 64) {
  const D = new Uint8Array(K * K * K * 4), los = (x, y, z, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 - 1274126177) ^ Math.imul(s, 1103515245); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296 }
  const war = (k, s) => { const L = new Float32Array(k * k * k); for (let i = 0; i < L.length; i++) L[i] = los(i % k, (i / k | 0) % k, i / k / k | 0, s); const q = K / k, w = t => t * t * t * (t * (t * 6 - 15) + 10), O = new Float32Array(K * K * K); let i = 0
    for (let z = 0; z < K; z++) { const c = z / q | 0, fz = w(z / q - c), c1 = (c + 1) % k; for (let y = 0; y < K; y++) { const b = y / q | 0, fy = w(y / q - b), b1 = (b + 1) % k; for (let x = 0; x < K; x++) { const a = x / q | 0, fx = w(x / q - a), a1 = (a + 1) % k, f = (p, r) => { const u = L[a + p * k + r * k * k]; return u + (L[a1 + p * k + r * k * k] - u) * fx }, A = f(b, c), B = f(b1, c), C = f(b, c1), E = f(b1, c1), P = A + (B - A) * fy; O[i++] = P + (C + (E - C) * fy - P) * fz } } } return O }
  const a = war(4, 1), b = war(8, 2), c = war(16, 3), e = war(32, 4), k = 8, q = K / k; const px = new Float32Array(k * k * k * 3); for (let i = 0; i < k * k * k; i++) for (let j = 0; j < 3; j++) px[i * 3 + j] = .04 + .92 * los(i % k, (i / k | 0) % k, i / k / k | 0, 9 + j)
  let i = 0; for (let z = 0; z < K; z++) for (let y = 0; y < K; y++) for (let x = 0; x < K; x++, i++) {
    const X = (x + .5) / q, Y = (y + .5) / q, Z = (z + .5) / q, cx = X | 0, cy = Y | 0, cz = Z | 0; let f1 = 9, f2 = 9
    for (let r = -1; r < 2; r++) for (let s = -1; s < 2; s++) for (let t = -1; t < 2; t++) { const u = ((cx + t + k) % k + ((cy + s + k) % k) * k + ((cz + r + k) % k) * k * k) * 3, dx = cx + t + px[u] - X, dy = cy + s + px[u + 1] - Y, dz = cz + r + px[u + 2] - Z, d = dx * dx + dy * dy + dz * dz; if (d < f1) { f2 = f1; f1 = d } else if (d < f2) f2 = d }
    D[i * 4] = 255 * (a[i] * .55 + b[i] * .3 + c[i] * .15); D[i * 4 + 1] = 255 * (c[i] * .5 + e[i] * .5); D[i * 4 + 2] = 255 * Math.min(1, Math.sqrt(f1)); D[i * 4 + 3] = 255 * Math.min(1, (Math.sqrt(f2) - Math.sqrt(f1)) * 1.6)
  }
  const t = new T.Data3DTexture(D, K, K, K); t.format = T.RGBAFormat; t.type = T.UnsignedByteType; t.wrapS = t.wrapT = t.wrapR = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t
}

// ---------- światło ----------
const MOTYWY = {
  noc: { klucz: [1.0, .925, .82], sila: 1.22, wyp: [.62, .70, .82], silaW: .085, tyl: [1, .70, .48], silaT: .62, niebo: [1, .92, .84], silaN: .34, ziemia: [.55, .30, .20], silaZ: .10, mgla: [.030, .021, .018], skora: [1, .70, .52], skoraSila: 1.35 },
  dzien: { klucz: [1.0, .96, .89], sila: 1.02, wyp: [.75, .83, .95], silaW: .17, tyl: [1, .93, .84], silaT: .10, niebo: [1, .985, .96], silaN: .52, ziemia: [.86, .66, .52], silaZ: .20, mgla: [.90, .855, .77], skora: [.72, .43, .30], skoraSila: .8 }
}
export const SWIATLO_GLSL = /* glsl */`
uniform vec3 uKlucz, uKluczK, uWyp, uWypK, uTylK, uNiebo, uZiemia;
/* alb – kolor (liniowy), N, V – układ kamery, ao/go – zapisane w wierzchołkach, r – szorstkość 0–1, f0 – siła odbicia, gleb – barwa światła prześwitującego przez brzeg cienia */
vec3 oswietl(vec3 alb, vec3 N, vec3 V, float ao, float go, float r, float f0, vec3 pod, float owin){
  float nl = dot(N, uKlucz), nv = clamp(dot(N, V), 0., 1.), d = max((nl + owin) / (1. + owin), 0.), c = mix(1., ao, .62);
  vec3 dyf = uKluczK * d * c + pod * (smoothstep(-owin - .15, .12, nl) * (1. - smoothstep(.02, .55, nl))) * c;
  dyf += uWypK * (dot(N, uWyp) * .5 + .5) * ao + uNiebo * go + uZiemia * ao * ao;
  vec3 H = normalize(uKlucz + V); float nh = max(dot(N, H), 0.), lh = max(dot(uKlucz, H), 0.), a = max(r * r, .02), a2 = a * a, q = nh * nh * (a2 - 1.) + 1.;
  float D = a2 / (q * q), sp = min(D / (lh * lh * (r + .5) * 4.), 14.) * max(nl, 0.) * c;
  float fr = f0 + (1. - f0) * pow(1. - nv, 5.) * (1. - r * .75);
  vec3 R = reflect(-V, N); float okno = smoothstep(.20 - r * .5, .95, dot(R, normalize(uKlucz + vec3(-.35, .1, 0.)))) * (1. - r) + .35 * smoothstep(-.4, 1., R.y);
  vec3 s = uKluczK * (sp * f0 * .32) + (uNiebo * okno) * fr * ao;
  float rim = pow(1. - nv, 3.2) * smoothstep(-.35, .75, N.y * .8 + N.x * .35 + .15); s += uTylK * rim * ao * (.35 + .65 * go);
  return alb * dyf + s;
}`
const VERT = /* glsl */`
in vec4 aSw; in vec2 aNr;
#ifdef WLOKNA
in vec4 aWl; out vec4 vWl;
#endif
uniform highp sampler2D tStan;
out vec3 vPk, vPs, vN; out vec3 vSw; flat out vec4 vSt; flat out vec4 vKo; out float vGl; flat out vec3 vWi; flat out float vNt;
void main(){
  int nr = int(aNr.x + .5); vSt = texelFetch(tStan, ivec2(nr, 0), 0); vKo = texelFetch(tStan, ivec2(nr, 1), 0); vGl = vSt.w * 255. / 60.; vec4 wi = texelFetch(tStan, ivec2(nr, 2), 0); vWi = vec3(wi.x * 255., wi.y * 1020., wi.z * 7.); vNt = wi.w;
  vec4 p = modelMatrix * vec4(position, 1.); vPs = p.xyz; p = viewMatrix * p; vPk = p.xyz; vN = normalMatrix * normal; vSw = vec3(aSw.xy, (aSw.z * 255. - 128.) / 124.);
  #ifdef WLOKNA
  vWl = vec4(aWl.x, aWl.yz * 2. - 1., aWl.w);
  #endif
  gl_Position = projectionMatrix * p; if (vSt.x < .004) gl_Position = vec4(3., 3., 3., 1.);
}`
const FRAG = /* glsl */`
precision highp float; precision highp sampler3D;
uniform sampler3D tSzum; uniform float uKrycie; uniform vec3 uMglaK; uniform vec2 uMgla; uniform vec4 uBarwa, uBarwa2;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; flat in vec3 vWi; flat in float vNt; /* vNt: 1 = narząd, którego soczewka nie wycina (serce, nerki, mózg) */
#ifdef WLOKNA
in vec4 vWl;
#endif
layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${SWIATLO_GLSL}
/*WSTAWKA_FRAG*/
vec4 sz(vec3 p){ return texture(tSzum, p); }
/* gładkie próbkowanie z bliska (bez kratki przy pochylaniu normalnej) */
vec4 szg(vec3 p){ vec3 t = p * 64. + .5, i = floor(t), f = t - i; f = f * f * f * (f * (f * 6. - 15.) + 10.); return texture(tSzum, (i + f - .5) / 64.); }
/* wypukłość z pola wysokości h (mm) – pochyla normalną bez dodatkowych tekstur */
vec3 relief(vec3 N, float h, float sila){ vec3 dx = dFdx(vPk), dy = dFdy(vPk), a = cross(dy, N), b = cross(N, dx); float w = dot(dx, a); vec3 g = sign(w) * (dFdx(h) * a + dFdy(h) * b); return normalize(abs(w) * N - g * sila); }
void main(){
  float alfa = uKrycie * vSt.x; vec3 V = normalize(-vPk), N = normalize(vN); if (!gl_FrontFacing) N = -N;
  float ao = vSw.x, go = vSw.y, kr = vSw.z, r = .6, f0 = .04, owin = .18, mm = length(fwidth(vPs)) * .6; vec3 alb, pod = vec3(0.), P = vPs; float bl = 1. - smoothstep(.10, .55, mm); /* bl: 1 = z bliska widać drobny rysunek */
  /*MATERIAL*/
  float wyb = step(.996, vSt.z), blk = mix(vSt.z, .12, wyb); alb = mix(alb, vec3(.896, .381, .042) * (.62 + 1.1 * dot(alb, vec3(.3, .5, .2))), .60 * wyb);   /* blask = 1: wybrana część w barwie wyróżnienia (pole bryły sw) */
  vec3 kolor = oswietl(alb, N, V, ao, go, r, f0, pod, owin);
  kolor *= 1. - .72 * vSt.y; kolor = mix(kolor, kolor * 1.25 + vec3(.55, .22, .10) * (.15 + pow(1. - max(dot(N, V), 0.), 2.)), blk);
  if (uMgla.y > 0.) kolor = mix(kolor, uMglaK, smoothstep(uMgla.x, uMgla.x + uMgla.y, -vPk.z) * .55);
  /*WSTAWKA_ALFA*/
  gl_FragColor = vec4(kolor, alfa);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
const L = h => { const f = c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; return [16, 8, 0].map(s => f((h >> s & 255) / 255)) }, g3 = h => `vec3(${L(h).map(x => x.toFixed(4)).join(',')})`
// ciało shadera dla każdego materiału: ustala alb, r, f0, pod, ew. pochyla N
const MAT = {
  kosc: { frag: /* glsl */`
    vec4 a = sz(P * .0085), b = sz(P * .041 + a.r * .15); float por = sz(P * .5).g;
    alb = mix(${g3(0xE8DDC8)}, ${g3(0xDBC8A6)}, smoothstep(.34, .70, a.r) * .85); alb = mix(alb, ${g3(0xF1EADC)}, smoothstep(.52, .72, b.r) * .30); alb *= .94 + .12 * b.g;
    alb *= 1. + .22 * max(kr, 0.) - .16 * smoothstep(.55, .78, por) * bl; float zag = clamp((1. - ao) * 1.15 - kr * .30, 0., 1.); alb = mix(alb, ${g3(0x7C4A28)}, smoothstep(.12, .95, zag) * .88); alb *= mix(1., .78, smoothstep(.1, -.8, kr));
    N = relief(N, szg(P * .8).g * .045 + b.g * .09, bl * .6); r = .50 + .14 * b.r; f0 = .040; pod = ${g3(0xA8431F)} * alb * .42; owin = .14;` },
  zab: { frag: /* glsl */`alb = mix(${g3(0xF3EEE1)}, ${g3(0xDCC491)}, smoothstep(.08, .7, 1. - ao)); alb *= 1. + .08 * kr; r = .24; f0 = .06; owin = .28; pod = ${g3(0xE0A878)} * .10;` },
  chrzastka: { frag: /* glsl */`float a = sz(P * .02).r; alb = mix(${g3(0xD0D5CF)}, ${g3(0xE2DCCB)}, a); alb = mix(alb, ${g3(0x86705C)}, (1. - ao) * .6); r = .38; f0 = .045; owin = .30; pod = ${g3(0xC9A98C)} * .08;` },
  miesien: { wlokna: true, frag: /* glsl */`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .046, vWl.x * vWi.y * .0022 + vWi.z)), d = sz(vec3(vWl.yz * vWi.x * .15, vWl.x * vWi.y * .005 + vWi.z)); float peczek = smoothstep(.32, .68, w.r), wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.3, mm)), wlo2 = mix(.5, d.g, bl);
    alb = mix(${g3(0x6A2B2A)}, ${g3(0x935049)}, peczek * .55 + .45 * wlo); alb *= .80 + .26 * wlo + .16 * wlo2; alb = mix(alb, ${g3(0xBE8F80)}, (1. - smoothstep(.0, .04, abs(w.r - .5))) * .11 * (1. - smoothstep(.5, 1.6, mm)));
    float sc = smoothstep(.30, .70, vWl.w + (wlo - .5) * .40 + (w.r - .5) * .60); vec3 sci = mix(${g3(0xACA18F)}, ${g3(0xDCD4C5)}, wlo * .6 + .4 * wlo2); alb = mix(alb, sci, sc);
    ao = ao * mix(1., ao, .55); float zag = clamp((1. - ao) * 1.15 - kr * .25, 0., 1.); alb = mix(alb, alb * ${g3(0x8C5048)}, smoothstep(.12, 1., zag)); alb *= 1. + .16 * kr;
    N = relief(N, w.r * .65 + wlo * .14 + wlo2 * .04, .50 * (1. - smoothstep(.5, 1.8, mm)) * (1. - sc * .6)); r = mix(.50, .36, sc); f0 = .042; pod = mix(${g3(0xB0402A)} * .10, ${g3(0xC99A70)} * .10, sc); owin = .15;` },
  sciegno: { wlokna: true, frag: /* glsl */`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .046, vWl.x * vWi.y * .0022 + vWi.z)), d = sz(vec3(vWl.yz * vWi.x * .15, vWl.x * vWi.y * .005 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.4, mm)), wlo2 = mix(.5, d.g, bl);
    alb = mix(${g3(0xA39A8A)}, ${g3(0xDDD6C8)}, w.r * .45 + wlo * .38 + wlo2 * .17); ao *= mix(1., ao, .4); alb = mix(alb, ${g3(0x7A5844)}, clamp((1. - ao) * .7, 0., 1.)); N = relief(N, w.r * .45 + wlo * .16, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .36; f0 = .048; pod = ${g3(0xC99A70)} * .08; owin = .20;` },
  blona: { przezr: true, dwustronny: true, frag: /* glsl */`
    vec4 w = sz(P * vec3(.05, .05, .012)), d = sz(P * vec3(.16, .16, .03)); alb = mix(${g3(0xE0B9A6)}, ${g3(0xF3E2D3)}, w.g * .6 + d.g * .4 * bl); r = .32; f0 = .05; owin = .4; alfa *= .50 + .35 * pow(1. - abs(dot(N, V)), 1.5) + .12 * (w.g - .5);` },
  serce: { wlokna: true, frag: /* glsl */`
    vec4 a = sz(P * .02), w = szg(vec3(vWl.yz * vWi.x * .050, vWl.x * vWi.y * .0040 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.2, mm)); alb = mix(${g3(0x6B2A28)}, ${g3(0x98504A)}, w.r * .55 + a.r * .25 + wlo * .20); alb *= .86 + .28 * wlo;
    vec4 g = sz(P * .034 + a.gba * .05); float tl = smoothstep(.40, .86, vWl.w * .95 + (a.r - .5) * .60 + (g.r - .5) * .35 + (1. - ao) * .25 - kr * .20), zr = smoothstep(.0, .5, g.b); vec3 tlu = mix(${g3(0xD8B076)}, ${g3(0xEFD9AC)}, g.r * .55 + g.g * .45); tlu *= .90 + .12 * zr; alb = mix(alb, tlu, tl * .74);
    alb = mix(alb, alb * ${g3(0x9A5A50)}, smoothstep(.2, 1., 1. - ao)); alb *= 1. + .12 * kr; N = relief(N, mix(w.r * .35 + wlo * .10, g.b * .55 + g.r * .5, tl), .50 * (1. - smoothstep(.3, 1.2, mm))); r = mix(.34, .30, tl); f0 = .05; pod = mix(${g3(0xB0301E)} * .09, ${g3(0xE0A050)} * .12, tl); owin = .16;` },
  krezka: { przezr: true, dwustronny: true, frag: /* glsl */`vec4 w = sz(P * .03); alb = mix(${g3(0xE3BFA6)}, ${g3(0xF3E0C6)}, w.r); r = .36; f0 = .05; owin = .4; alfa *= .10 + .42 * pow(1. - abs(dot(N, V)), 2.) + .10 * smoothstep(.5, .75, w.r);` },
  naczynie: { frag: /* glsl */`vec4 a = sz(P * .05); alb = mix(${g3(0x5E5F86)}, ${g3(0x7C7BA0)}, a.r); alb = mix(alb, ${g3(0x2F2338)}, (1. - ao) * .6); N = relief(N, sz(P * .16).g * .12, bl * .5); r = .30; f0 = .05; pod = ${g3(0x8A3A60)} * .10; owin = .18;` },
  zyla: { frag: /* glsl */`vec4 a = sz(P * .05); alb = mix(${g3(0x465C86)}, ${g3(0x6680A8)}, a.r); alb = mix(alb, ${g3(0x1C2438)}, (1. - ao) * .6); N = relief(N, sz(P * .16).g * .12, bl * .5); r = .30; f0 = .05; pod = ${g3(0x5A3A70)} * .08; owin = .18;` },
  pluco: { frag: /* glsl */`
    vec4 a = sz(P * .012), k = sz(P * .021 + a.rgb * .05), m = sz(P * .062); alb = mix(${g3(0xC08078)}, ${g3(0xDDAFA4)}, a.r * .6 + m.b * .55); float ln = (1. - smoothstep(.02, .16, k.a)) * .55 + (1. - smoothstep(.02, .22, m.a)) * .30 * (1. - smoothstep(.6, 2., mm)); alb = mix(alb, ${g3(0x4E3038)}, ln * (.35 + .5 * a.g)); alb = mix(alb, ${g3(0x6E2F2C)}, smoothstep(.2, 1., 1. - ao) * .8); alb *= 1. + .10 * kr;
    N = relief(N, m.b * .9 + k.b * .8, .35 * (1. - smoothstep(.8, 2.6, mm))); r = .42; f0 = .05; pod = ${g3(0xD0503A)} * .13; owin = .24;` },
  narzad: { frag: /* glsl */`
    int od = int(vKo.w * 255. + .5); vec3 bz = pow(vKo.rgb, vec3(2.2)); vec4 a = sz(P * .014), b = sz(P * .05); alb = bz * (.82 + .36 * a.r) * (.90 + .20 * b.g); float h = b.r * .5; r = .30 + .10 * a.g; f0 = .055;
    if (od == 1) { float z1 = 1. - smoothstep(.35, 1.1, mm); vec4 k = szg(P * .036 + sz(P * .016 + .3).rgb * .14); float kb = mix(.5, smoothstep(.1, .85, k.b), z1); alb *= .86 + .22 * (1. - kb); h = -kb * .45; r = .36; }                       /* gruczoł: zraziki */
    else if (od == 2) { vec4 k = sz(vec3(P.xy * .035, P.z * .035) + a.rgb * .12); float zy = 1. - smoothstep(.0, .05, abs(k.r - .5)); alb = mix(alb, ${g3(0xB0352C)}, zy * .30 * bl); h += k.g * .3; r = .28; }                /* jelito: naczyńka */
    else if (od == 3) { vec4 k = sz(P * vec3(.10, .10, .022)); alb *= .86 + .26 * k.g; h = k.g * .5; r = .33; }                                                             /* ściana mięśniowa */
    else if (od == 4) { alb *= .93 + .14 * sz(P * .3).g; r = .38; }
    alb = mix(alb, alb * alb * 1.1 + ${g3(0x2A0C0A)} * .35, smoothstep(.12, 1., 1. - ao) * .85); alb *= 1. + .14 * kr; N = relief(N, h, .36 * (1. - smoothstep(.25, 1.1, mm))); pod = alb * vec3(.45, .17, .12) * .45; owin = .18;` },
  mozg: { frag: /* glsl */`
    vec4 a = sz(P * .02), b = sz(P * .07); alb = mix(${g3(0xD3A494)}, ${g3(0xE6C8B6)}, a.r * .7 + b.g * .3); float br = clamp((1. - ao) * 1.35 - kr * .45, 0., 1.); alb = mix(alb, ${g3(0x7E3A34)}, smoothstep(.15, 1., br) * .9); float zy = 1. - smoothstep(.0, .035, abs(sz(P * .045 + 3.).r - .5)); alb = mix(alb, ${g3(0xA63A34)}, zy * .22 * bl); alb *= 1. + .12 * max(kr, 0.);
    N = relief(N, b.g * .22, .4 * bl); r = .26 + .1 * a.g; f0 = .06; pod = ${g3(0xE05A48)} * .12; owin = .22;` },
  istota: { frag: /* glsl */`vec4 a = sz(P * .03), b = sz(P * .10); alb = mix(${g3(0xDCC6B2)}, ${g3(0xEFE2D2)}, a.r * .7 + b.g * .3); alb = mix(alb, ${g3(0x8E5A4C)}, smoothstep(.1, 1., 1. - ao) * .8); alb *= 1. + .12 * kr; N = relief(N, b.g * .2, .35 * bl); r = .32; f0 = .055; pod = ${g3(0xE07A58)} * .10; owin = .24;` },
  mozdzek: { frag: /* glsl */`vec4 a = sz(P * .03); vec2 q = vec2(length(vec2(vPs.y + 82., vPs.z - 1482.)), atan(vPs.z - 1482., vPs.y + 82.)); float fo = sin((q.y * 46. + vPs.x * .012 + a.r * 2.2) + q.x * .25), li = smoothstep(-.2, -.95, fo) * (1. - smoothstep(.35, 1.4, mm)); alb = mix(${g3(0xC58E80)}, ${g3(0xDDB3A2)}, a.r); alb = mix(alb, ${g3(0x74342E)}, clamp(smoothstep(.12, 1., 1. - ao + max(-kr, 0.) * .5) * .85 + li * .45, 0., 1.)); alb *= 1. + .14 * max(kr, 0.); N = relief(N, fo * .22, .5 * (1. - smoothstep(.35, 1.4, mm))); r = .30; f0 = .055; pod = ${g3(0xE05A48)} * .11; owin = .22;` },
  oko: { frag: /* glsl */`
    int od = int(vKo.w * 255. + .5); vec3 bz = pow(vKo.rgb, vec3(2.2)); vec4 a = sz(P * .12); alb = bz * (.93 + .14 * a.r); r = .12; f0 = .08; owin = .3; if (od == 1) { alb = mix(alb, ${g3(0xB8463C)}, (1. - smoothstep(0., .03, abs(a.r - .5))) * .22 * bl); } if (od == 2) { alb *= .55 + .9 * sz(P * .45).g; r = .3; }` },
  rogowka: { przezr: true, frag: /* glsl */`alb = vec3(.02); r = .06; f0 = .10; owin = .1; alfa *= .10 + .9 * pow(1. - abs(dot(N, V)), 3.) + 1.2 * pow(max(dot(N, normalize(uKlucz + V)), 0.), 180.);` },
  przepona: { wlokna: true, dwustronny: true, frag: /* glsl */`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .05, vWl.x * vWi.y * .0030 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.4, 1.6, mm)); vec2 q = (vPs.xy - vec2(0., -112.)) / vec2(74., 40.); float srod = 1. - smoothstep(.55, 1.05, length(q) + (wlo - .5) * .3); srod *= smoothstep(1118., 1150., vPs.z); alb = mix(mix(${g3(0x6E2F2C)}, ${g3(0x96524A)}, w.r * .6 + wlo * .4), mix(${g3(0xACA18F)}, ${g3(0xDCD4C5)}, w.r), srod); ao *= mix(1., ao, .4); alb *= mix(1., .7, smoothstep(.2, 1., 1. - ao)); N = relief(N, w.r * .5, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .44; pod = ${g3(0xB0402A)} * .10; owin = .2;` },
  ucho: { frag: /* glsl */`vec4 a = sz(P * .03); alb = mix(${g3(0xC98F78)}, ${g3(0xDDB09A)}, a.r); alb = mix(alb, ${g3(0x7A3A2E)}, clamp((1. - ao) * .9, 0., 1.)); r = .48; f0 = .04; pod = ${g3(0xD0452A)} * .20; owin = .3;` },
  dziaslo: { frag: /* glsl */`vec4 a = sz(P * .08); alb = mix(${g3(0xC58A80)}, ${g3(0xDDB0A6)}, a.r); alb = mix(alb, ${g3(0x8A4A42)}, (1. - ao) * .6); r = .24; f0 = .055; pod = ${g3(0xD0402A)} * .12; owin = .22;` },
  skora: { przezr: true, frag: '' }
}
MAT.skora.caly = /* glsl */`
precision highp float; uniform float uKrycie; uniform vec3 uSkora; uniform float uSkoraSila, uJasne;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${SWIATLO_GLSL}
/*WSTAWKA_FRAG*/
void main(){
  vec3 V = normalize(-vPk), N = normalize(vN); float nv = abs(dot(N, V)), k = 1. - nv, alfa = uKrycie * vSt.x;
  float brzeg = pow(k, 2.5) , cien = pow(k, 1.25); vec3 H = normalize(uKlucz + V); float bl = pow(max(dot(N, H), 0.), 60.) * .22 + pow(max(dot(N, H), 0.), 9.) * .05;
  float gora = .55 + .45 * N.y; vec3 kolor = uSkora * (brzeg * (.85 + .5 * gora) + cien * .16 * gora + .012) + uKluczK * bl * .35;
  float a = clamp(brzeg * .80 + cien * .20 + bl * .8 + .018, 0., 1.) * uSkoraSila; kolor = mix(kolor / max(brzeg * .80 + cien * .20 + bl * .8 + .018, .02), uSkora * (.35 + .65 * nv), uJasne); alfa *= a;
  /*WSTAWKA_ALFA*/
  gl_FragColor = vec4(kolor, alfa);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
/** barwy narządów i odmiana rysunku (materiały 'narzad' i 'oko'): id → [barwa sRGB, odmiana]; 0 gładki, 1 gruczoł, 2 jelito, 3 ściana mięśniowa, 4 gładki matowy */
export const BARWY = {
  watroba: [0x7E4840, 0], 'pecherzyk-zolciowy': [0x6F7E45, 0], zoladek: [0xC98A7C, 3], sledziona: [0x74464A, 0], nerka: [0x965A50, 0], 'pecherz-moczowy': [0xC79A86, 3], nadnercze: [0xD0A24E, 1], trzustka: [0xDDB79C, 1], dwunastnica: [0xCB8A74, 2], 'jelito-czcze': [0xD39685, 2], 'jelito-krete': [0xD09A8C, 2], katnica: [0xC08E7A, 2], okreznica: [0xBE8C78, 2], odbytnica: [0xBC8474, 3], 'wyrostek-robaczkowy': [0xCB9080, 2], 'wiezadla-macicy': [0xD2A08C, 3],
  przelyk: [0xC08072, 3], gruczol: [0xD2A080, 1], tarczyca: [0xB87266, 1], 'slinianka-przyuszna': [0xDDBFAE, 1], 'slinianka-podzuchwowa': [0xD9B096, 1], 'slinianka-podjezykowa': [0xD9B096, 1], grasica: [0xD8B48C, 1], jezyk: [0xC0605A, 4], macica: [0xD39488, 3], 'szyjka-macicy': [0xD9A79A, 3], jajnik: [0xE8D6C4, 1], jajowod: [0xDB9A8C, 0], pochwa: [0xD08E84, 3], jadro: [0xDCC0A8, 0], najadrze: [0xCE9A84, 1], prostata: [0xC2826C, 1], 'pecherzyk-nasienny': [0xD0A080, 1], nasieniowod: [0xD8BFA4, 0], moczowod: [0xD2A48E, 0], cewka: [0xC98F80, 0], pracie: [0xB48C86, 3],
  twardowka: [0xDDD6CA, 1], teczowka: [0x7A5A38, 2], naczyniowka: [0x0C0808, 0], soczewka: [0x120C0A, 0], 'nerw-wzrokowy': [0xE8D9B4, 0], 'gruczol-lzowy': [0xC9A294, 1], przysadka: [0xC98A78, 0], szyszynka: [0xB88070, 0]
}
const barwa = id => BARWY[id] || BARWY[Object.keys(BARWY).find(k => id.startsWith(k))] || [0xC09080, 0]

let wspolnySzum = null
export function materialy(T, { motyw = 'noc', wstawki = {}, tekstura, przezroczyste = false } = {}) {
  const v3 = a => new T.Vector3(...a), w = { uKlucz: { value: v3([-.46, .62, .64]).normalize() }, uKluczK: { value: v3([1, 1, 1]) }, uWyp: { value: v3([.85, .05, .5]).normalize() }, uWypK: { value: v3([0, 0, 0]) }, uTylK: { value: v3([0, 0, 0]) }, uNiebo: { value: v3([0, 0, 0]) }, uZiemia: { value: v3([0, 0, 0]) }, uMglaK: { value: v3([0, 0, 0]) }, uMgla: { value: new T.Vector2(0, 0) }, uSkora: { value: v3([1, .7, .5]) }, uSkoraSila: { value: 1 }, uJasne: { value: 0 }, tSzum: { value: tekstura || (wspolnySzum ||= szum3D(T)) } }
  const M = { wspolne: w, zrobione: new Map(), nazwaMotywu: motyw }
  /** motyw albo mieszanka: motyw('noc'), motyw('dzien'), motyw('noc','dzien',0.4) */
  M.motyw = (a, b = a, t = 0) => { const A = MOTYWY[a], B = MOTYWY[b], s = (u, k, i) => u.value.fromArray(A[k].map((x, j) => (x * (i ? A[i] : 1)) * (1 - t) + B[k][j] * (i ? B[i] : 1) * t)); s(w.uKluczK, 'klucz', 'sila'); s(w.uWypK, 'wyp', 'silaW'); s(w.uTylK, 'tyl', 'silaT'); s(w.uNiebo, 'niebo', 'silaN'); s(w.uZiemia, 'ziemia', 'silaZ'); s(w.uMglaK, 'mgla'); s(w.uSkora, 'skora'); w.uSkoraSila.value = A.skoraSila * (1 - t) + B.skoraSila * t; w.uJasne.value = (a === 'dzien') * (1 - t) + (b === 'dzien') * t; M.nazwaMotywu = t < .5 ? a : b }
  M.motyw(motyw)
  /** materiał `mat` ze stanem obiektów paczki d (tekstura stanu jest osobna dla każdej paczki) */
  M.material = (mat, st) => {
    const o = MAT[mat] || MAT.narzad, wl = !!o.wlokna; let f = (o.caly || FRAG).replace('/*MATERIAL*/', o.frag || '').replace('/*WSTAWKA_FRAG*/', wstawki.frag || '').replace('/*WSTAWKA_ALFA*/', wstawki.alfa || '')
    const m = new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: VERT, fragmentShader: f.replace(/^\s*precision highp float;/m, ''), uniforms: { ...w, tStan: { value: st }, uKrycie: { value: 1 }, ...(wstawki.uniformy || {}) }, defines: wl ? { WLOKNA: 1 } : {}, transparent: przezroczyste || !!o.przezr, depthWrite: !przezroczyste && !o.przezr, side: o.dwustronny ? T.DoubleSide : T.FrontSide }); m.name = mat; m.toneMapped = true; return m
  }
  M.stan = d => {
    if (d._stan) return d._stan; const n = d.obiekty.length, D = new Uint8Array(n * 12); d.obiekty.forEach((o, i) => { D[i * 4] = 255; D[i * 4 + 3] = o.gleb * 60; const b = barwa(o.id); D[(2 * n + i) * 4] = Math.min(255, o.sz || 20); D[(2 * n + i) * 4 + 1] = Math.min(255, (o.dl || 100) / 4); D[(2 * n + i) * 4 + 2] = i * 73 & 255; D[(n + i) * 4] = b[0] >> 16; D[(n + i) * 4 + 1] = b[0] >> 8 & 255; D[(n + i) * 4 + 2] = b[0] & 255; D[(n + i) * 4 + 3] = b[1] })
    const t = new T.DataTexture(D, n, 3, T.RGBAFormat, T.UnsignedByteType); t.minFilter = t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.unpackAlignment = 1; t.needsUpdate = true
    return d._stan = { tekstura: t, dane: D, ustaw(nr, { alfa, ton, blask, nt }) { if (nt != null) D[(2 * n + nr) * 4 + 3] = nt ? 255 : 0; if (alfa != null) D[nr * 4] = Math.round(alfa * 255); if (ton != null) D[nr * 4 + 1] = Math.round(ton * 255); if (blask != null) D[nr * 4 + 2] = Math.round(blask * 255) }, odswiez() { t.needsUpdate = true } }
  }
  M.lista = d => { const st = M.stan(d).tekstura, maty = []; for (const o of d.obiekty) if (maty[maty.length - 1] !== o.mat) maty.push(o.mat); return maty.map(m => M.material(m, st)) }
  return M
}
