// PĘTLA SPACERU: ruch, skok, kamera i rysowanie maskotki. Funkcje przeniesione z gry (serduszkarum/atlas3d/gra/gra.js: ruch, kamera, rysunek), bez jej mechanik.
// Świat jest nieruchomy, w jednostkach „wysokość maskotki” = 1. Układ: Y w górę, −Z ku środkowi głowy, +X do przodu (ucho prawe).
// Oś trasy (Rura) to jedna długa prosta wzdłuż −Z, więc współrzędne fizyki (s, x, y) są zwykłymi współrzędnymi świata: s = Z0 − z.
import * as THREE from 'three';
import { fizyka } from '../silnik/fizyka.js';
import { kamera as szukacz } from '../silnik/kamera.js';
import { Rura, cl, gl, lerp, TAU } from '../silnik/rura.js';
import { maskotka } from '../silnik/maskotka.js';

const { sin, cos, min, max, abs, exp, hypot, atan2, PI } = Math, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), kat = d => d - TAU * Math.round(d / TAU);
/** maskotka dostaje tylko te części biblioteki, których używa – dzięki temu reszta nie wchodzi do pliku */
const TRZY = { BufferAttribute: THREE.BufferAttribute, BufferGeometry: THREE.BufferGeometry, CircleGeometry: THREE.CircleGeometry, Color: THREE.Color, DataTexture: THREE.DataTexture, DoubleSide: THREE.DoubleSide, Euler: THREE.Euler, Group: THREE.Group, InstancedBufferGeometry: THREE.InstancedBufferGeometry, LinearFilter: THREE.LinearFilter, LinearMipmapLinearFilter: THREE.LinearMipmapLinearFilter, Matrix4: THREE.Matrix4, Mesh: THREE.Mesh, Points: THREE.Points, Quaternion: THREE.Quaternion, RGBAFormat: THREE.RGBAFormat, RepeatWrapping: THREE.RepeatWrapping, ShaderMaterial: THREE.ShaderMaterial, Sphere: THREE.Sphere, UniformsLib: THREE.UniformsLib, UniformsUtils: THREE.UniformsUtils, Vector2: THREE.Vector2, Vector3: THREE.Vector3, Vector4: THREE.Vector4 };
const GR = 17, SKOK = 7.7, CHOD = 3.1, BIEG = 5.6, KAT = .0052, PIT = 1.4, ZAS = 70;                                  // wysokości maskotki na sekundę – te same co w grze
const X = V(1, 0, 0), U = V(0, 1, 0), T = V(0, 0, -1);

/** wspólne zmienne cieniowania: „koło” – to, co stoi między kamerą a maskotką, znika sitem (KOLO w gra.js), latarenka, cień pod maskotką */
export const KOLO = { uKolo: { value: new THREE.Vector4(0, 0, 1, 1) }, uKoloZ: { value: -1 }, uKoloN: { value: new THREE.Vector4(0, 1, 0, 0) }, uKoloR: { value: new THREE.Vector4(1, 0, 1, 0) }, uKoloB: { value: V(1, 1, 1) }, uKoloE: { value: new THREE.Vector2(1, 1) }, uKoloP: { value: new THREE.Vector4(0, 0, 0, 1) }, uBl: { value: new THREE.Vector4(-1, .3, .9, 1) } };
/** wstawka na początek main(): sitko tuż przed obiektywem (tylko bryły, uCialo = 1) i w kole wokół maskotki */
export const GLSL_KOLO = `uniform vec4 uKolo,uKoloN,uKoloR,uBl,uKoloP; uniform float uKoloZ,uCialo; uniform vec3 uKoloB; uniform vec2 uKoloE;
void kolo(){ if(!((uCialo>.5&&gl_FragCoord.z<uBl.x)||gl_FragCoord.z<uKoloZ)) return; float zv=uKoloB.x/(uKoloB.y-gl_FragCoord.z*uKoloB.z), si=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); vec2 nd=gl_FragCoord.xy*uKoloE-1.; vec3 pk=vec3(zv*(nd.x+uKoloR.y)*uKoloR.x,zv*(nd.y+uKoloR.w)*uKoloR.z,-zv); float nad=dot(pk,uKoloN.xyz)+uKoloN.w;
 if(uCialo>.5&&gl_FragCoord.z<uBl.x){ float l=length(pk); if(si>=max(smoothstep(uBl.y,uBl.z,l),(1.-smoothstep(.10,.32,nad))*smoothstep(.2,.45,l))) discard; }
 if(gl_FragCoord.z<uKoloZ){ vec2 q=(gl_FragCoord.xy-uKolo.xy)*uKolo.zw; if(q.y<0.) q.y*=1.22; float d=dot(q,q); if(d<1.5&&si>=max(smoothstep(.62,1.5,d),(1.-smoothstep(.12,.36,nad))*(1.-smoothstep(uKoloP.w,uKoloP.w*1.6,distance(pk,uKoloP.xyz))))) discard; } }
`;

/** @param o {plotno, swiat: {g: grupa z bryłami, pokoje: {id: {g: siatki zderzeń}}, swiatlo?(kam, poz, dt, g)}, we: stan sterowania, dotyk, urz: 'telefon'|'tablet'|'komputer', po: funkcja po każdej klatce, reczny} */
export function petla(o) {
  const { plotno, swiat, we } = o, tel = o.urz !== 'komputer', ren = new THREE.WebGLRenderer({ canvas: plotno, antialias: !tel || devicePixelRatio < 2, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.zrzuty });
  ren.debug.checkShaderErrors = !!o.zrzuty; const sc = new THREE.Scene(), kam = new THREE.PerspectiveCamera(60, 1, .06, 170); sc.background = new THREE.Color(o.tlo || '#1b1513'); sc.add(swiat.g);
  const swH = new THREE.HemisphereLight('#fff3e6', '#7a5a50', 1.9), swK = new THREE.DirectionalLight('#fff4e4', 2.1); sc.add(swH, swK, swK.target);
  const ru = new Rura({ os: [[0, 0, ZAS], [0, 0, -ZAS]], gora: [0, 1, 0], r: () => 10, miara: () => 10, krok: 1 }); let podl = 0; ru.y = () => podl;                                                                   // „podłogę” zna fizyka z siatki; oś mówi tylko, gdzie jest dół
  const sale = Object.fromEntries(Object.entries(swiat.pokoje || { ucho: swiat }).map(([id, q]) => [id, { ru, g: q.g, id }])), sw = Object.values(sale)[0], S = { t: 0, pauza: false, zywy: true, lot: null, orbita: null }, g = { sw, ru, s: 0, x: 0, y: 0, vs: 0, vx: 0, vy: 0, ziemia: false, kier: 0, k: 1, up: U.clone(), skret: 0 }, c = { yaw: 0, pit: .2, dc: 3.4, zoom: 3.4, q: null, h: null, of: V(), bx: V() };
  const FZ = fizyka(), KK = szukacz(FZ), poz = V(), ostP = V(); let pierwszy = true;

  // — maskotka
  const mask = maskotka(TRZY, { jakosc: o.urz, cien: false }), ob = new THREE.Group(); ob.add(mask.obj); sc.add(ob); const mZnik = { value: 1 };
  ob.traverse(x => { const m = x.material; if (!m?.fragmentShader || m.uniforms.uZnik) return; m.uniforms.uZnik = mZnik; m.fragmentShader = m.fragmentShader.replace('void main(){', 'uniform float uZnik;\nvoid main(){ if(uZnik<.99){ float si=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(si>uZnik) discard; }'); });

  /** stawia maskotkę w punkcie świata p (stopy); kier: 0 = patrzy ku środkowi głowy, π/2 = do przodu; sala = pomieszczenie, z którego siatkami się zderza */
  function postaw(p, kier = 0, pit = .2, sala) { if (sala) g.sw = sale[sala]; S.orbita = null; Object.assign(g, { s: ZAS - p[2], x: p[0], y: p[1], vs: 0, vx: 0, vy: 0, kier, ziemia: false, _p: null, dno: 0, wyb: 0, bufor: 0 }); podl = p[1]; c.yaw = kier; c.pit = pit; S.lot = null; pierwszy = true; mask.przenies(); poz.set(...p); }

  // — ruch: tu tylko zamiar gracza, skok i ciążenie; zderzenia liczy silnik/fizyka.js na siatkach świata
  function ruch(dt) {
    const w = we, il = min(1, hypot(w.y, w.x)), a = c.yaw + atan2(w.x, w.y), v = il * (w.bieg || w.biegG ? BIEG : CHOD), cs = il ? cos(a) * v : 0, cx = il ? sin(a) * v : 0, ac = 1 - exp(-dt * (g.ziemia ? 9 : 3));
    g.vs += (cs - g.vs) * ac; g.vx += (cx - g.vx) * ac; if (il > .05) { const d = kat(a - g.kier); g.skret = lerp(g.skret, cl(d * 1.4, -1, 1), min(1, dt * 7)); g.kier += d * (1 - exp(-dt * 11)); } else g.skret *= exp(-dt * 6);
    if (w.skokN) { w.skokN = false; g.bufor = .16; } g.bufor = max(0, (g.bufor || 0) - dt); g.kojot = g.ziemia || g.napor > 0 ? .12 : max(0, (g.kojot || 0) - dt);
    if (g.napor > 0 && !g.ziemia && (w.skok && g.vy < 0 || g.bufor > 0 && g.lot > .1 && g.vy < 2.5)) { g.vy = SKOK * .8; g.bufor = 0; }                                                                          // skok przy ścianie: odbija się dalej w górę
    g.vy = max(-13, g.vy - GR * dt * (g.vy > 0 && !w.skok && !(g.napor > 0) ? 1.5 : 1));
    if (g.bufor > 0 && g.kojot > 0 && !(g.wyb > 0)) { g.wyb = g.ziemia ? .13 : .001; g.seria = S.t - (g.ost || 0) < .45; g.bufor = 0; g.wybOk = 0; }
    if (g.wyb > 0) { g.wyb -= dt; if (g.wybOk || g.wyb <= 0) { g.vy = SKOK * (g.wybOk > .3 && g.wybOk < 1 ? g.wybOk : g.seria ? .74 : 1); g.wyb = 0; g.kojot = 0; g.ziemia = false; g.lot = 0; } }
    const st0 = g.ziemia; FZ.krok(g, dt, g.vs, g.vx, { woda: -1e5, t: S.t, cs, cx }); g.lot = g.ziemia ? 0 : (st0 ? 0 : g.lot || 0) + dt;
  }

  /** podskok po łuku do punktu cel (przejście do innego pomieszczenia): bez zderzeń, kamera jedzie za maskotką jak zwykle; potem koniec() */
  function skocz(cel, T, koniec) { const a = poz.clone(), b = V(...cel), h = max(.5, .28 * a.distanceTo(b)), kier = atan2(b.x - a.x, a.z - b.z), k0 = g.kier; S.lot = { t: 0, wPow: true, ruch(dt) { const z = S.lot; z.t = min(1, z.t + dt / T); const e = z.t < .5 ? 2 * z.t * z.t : 1 - 2 * (1 - z.t) ** 2; g.s = ZAS - lerp(a.z, b.z, e); g.x = lerp(a.x, b.x, e); g.y = lerp(a.y, b.y, e) + h * 4 * e * (1 - e); g.kier = k0 + kat(kier - k0) * min(1, z.t * 3); g.vs = g.vx = g.vy = 0; g.ziemia = false; if (z.t >= 1) { S.lot = null; g._p = null; koniec(); } } }; }
  // — orbita: oglądanie bez maskotki; palec obraca, dwa palce albo kółko przybliżają
  function orbita(o) { S.orbita = o && { az: 0, el: .2, ro: 0, zn: 1, r: 20, min: 6, max: 40, ...o, cel: V(...o.cel) }; const z = S.orbita; if (z) z.dom = { az: z.az, el: z.el, r: z.r, cel: z.cel.clone() }; c.fv = null; }
  /** z powrotem ujęcie, od którego oglądanie się zaczęło */
  function prosto() { const d = S.orbita && S.orbita.dom; if (d) obroc(d.az, d.el, d.r); }
  /** łagodny obrót orbity tak, żeby patrzeć z kierunku (az, el); palec go przerywa */
  function obroc(az, el, r) { const z = S.orbita; if (!z) return; if (cos(z.el) < 0) { z.az += PI; z.el = atan2(sin(PI - z.el), cos(PI - z.el)); z.ro += PI; } z.ro = atan2(sin(z.ro), cos(z.ro)); z.ku = { az: z.az + atan2(sin(az - z.az), cos(az - z.az)), el, ro: 0, cel: z.dom.cel, r }; }   // ujęcie nazwane stawia obraz prosto
  function okraz(dt) { const z = S.orbita, ciagnie = we.dx || we.dy || we.px || we.py || we.skret || we.przech;
    if (we.start) { z.zn = cos(z.el) < -1e-6 ? -1 : 1; we.start = false; }                                            // do góry nogami palec w bok kręci w drugą stronę
    if (z.ku) { if (ciagnie) z.ku = null; else { const k = 1 - exp(-dt * 5), q = z.ku; z.az = lerp(z.az, q.az, k); z.el = lerp(z.el, q.el, k); z.ro = lerp(z.ro, q.ro, k); if (q.cel) z.cel.lerp(q.cel, k); if (q.r) z.r = lerp(z.r, q.r, k); if (abs(z.az - q.az) + abs(z.el - q.el) + abs(z.ro - q.ro) < .004 && (!q.r || abs(z.r - q.r) < .05) && (!q.cel || z.cel.distanceTo(q.cel) < .05)) z.ku = null; } }
    const cr = cos(z.ro), sr = sin(z.ro), dx = cr * we.dx + sr * we.dy, dy = cr * we.dy - sr * we.dx, el = z.el + dy * KAT; z.az -= dx * KAT * z.zn; z.el = atan2(sin(el), cos(el)); z.ro += we.skret * PI / 180 + we.przech;
    if (we.zoom) { z.r = cl(z.r * (1 + .08 * we.zoom), z.min, z.max); we.zoom = 0; } if (we.szczyp) { z.r = cl(z.r / we.szczyp, z.min, z.max); we.szczyp = 0; }
    const sa = sin(z.az), ca = cos(z.az), se = sin(z.el), ce = cos(z.el), c2 = cos(z.ro), s2 = sin(z.ro), gora = V(-sa * se * c2 - ca * s2, ce * c2, -ca * se * c2 + sa * s2), prawo = V(ca * c2 - sa * se * s2, ce * s2, -sa * c2 - ca * se * s2);
    const dal = z.r * (kam.aspect < 1 ? cl(.78 / kam.aspect, 1.2, 1.75) : 1); if (we.px || we.py) { const m = 2 * dal * Math.tan(17 * PI / 180) / max(1, ren.domElement.clientHeight); z.cel.addScaledVector(prawo, -we.px * m).addScaledVector(gora, we.py * m); }
    if (we.puszczone && !z.ku && abs(atan2(sin(z.ro), cos(z.ro))) < .105 && abs(z.ro) > .001) { z.ro = atan2(sin(z.ro), cos(z.ro)); z.ku = { az: z.az, el: z.el, ro: 0 }; } we.puszczone = false;
    we.dx = we.dy = we.px = we.py = we.skret = we.przech = 0;
    kam.up.copy(gora); kam.position.set(sa * ce, se, ca * ce).multiplyScalar(dal).add(z.cel); kam.lookAt(z.cel); const fv = 34; if (abs(kam.fov - fv) > .02) { kam.fov = fv; kam.updateProjectionMatrix(); } kam.updateMatrixWorld(); kam.matrixWorldInverse.copy(kam.matrixWorld).invert(); KOLO.uKoloZ.value = -1; KOLO.uBl.value.x = -1; }

  // — kamera: kierunek zmienia wyłącznie palec albo mysz; miejsce liczy silnik/kamera.js (kulka na sprężynie, która nie wchodzi w ściany)
  const kH = V(), kP = V(), kO = V(), kD = V(), kL = V(), kB = new THREE.Vector2();
  const dojdz = (k, cel, czas, dt) => { const w = 2 / max(.001, czas), x = w * dt, e = 1 / (1 + x + .48 * x * x + .235 * x * x * x), v = c['v_' + k] || 0, d = c[k] - cel, t = (v + w * d) * dt; c['v_' + k] = (v - w * t) * e; c[k] = cel + (d + t) * e; };
  function kamera(dt) {
    if (we.dx || we.dy) { c.yaw += we.dx * KAT; c.pit = cl(c.pit + we.dy * KAT, -PIT, PIT); we.dx = we.dy = 0; } if (we.zoom) { c.zoom = cl(c.zoom + we.zoom * .35, 1.7, 5.5); we.zoom = 0; }
    const cp = cos(c.pit), wG = gl(.25, 1, -c.pit); kL.copy(T).multiplyScalar(cos(c.yaw) * cp).addScaledVector(X, sin(c.yaw) * cp).addScaledVector(U, -sin(c.pit));
    if (pierwszy) { c.q = c.h = null; c.of.set(0, 0, 0); c.bx.set(0, 0, 0); c.bu = c.bv = 0; }
    const F_SR = FZ.F.SR; kO.copy(poz); let hT = min(1.2 + .4 * wG, max(.6, (g.luz ?? 9) - .3), lerp(.45 + .28 * (c.q ?? 9), 9, wG)); c.h ??= hT; dojdz('h', hT, .12, dt); c.h = min(c.h, hT + .15);
    kP.copy(U).multiplyScalar(c.h - F_SR).add(c.of); const kl = kP.length(); kH.copy(U).multiplyScalar(F_SR).add(kO); kP.divideScalar(kl); kH.addScaledVector(kP, max(0, min(kl, FZ.droga(g, kH, kP, kl + .2, .1) - .2)));
    kD.copy(kL).negate(); const cel = c.zoom, nowa = c.q == null; if (cel < (c.q ?? 9)) c.q = max(cel, (c.q ?? cel) - max(((c.q ?? cel) - cel) * (1 - exp(-dt * 20)), 6 * dt)); KK.krok(g, kH, kD, U, c, cel, dt, nowa);
    kam.up.copy(U); kam.position.copy(kH).addScaledVector(kL, -c.q).add(c.bx); { const t = cl(kam.position.y - poz.y, .3, .8); c.dc = min(c.q, kP.copy(U).multiplyScalar(t).add(poz).distanceTo(kam.position)); } kam.lookAt(kP.copy(kam.position).add(kL));
    const fv = (tel && kam.aspect < 1 ? 68 : 58) + 11 * gl(.5, 1.8, c.zoom - c.q); c.fv = pierwszy || c.fv == null ? fv : lerp(c.fv, fv, min(1, dt * 4)); if (abs(kam.fov - c.fv) > .02) { kam.fov = c.fv; kam.updateProjectionMatrix(); }
    kam.updateMatrixWorld(); kam.matrixWorldInverse.copy(kam.matrixWorld).invert();
  }
  /** koło wycięcia: elipsa sylwetki maskotki na ekranie i głębokość tuż przed nią */
  function kolo() {
    const B = ren.getDrawingBufferSize(kB), n = kam.near, F_ = kam.far, pe = kam.projectionMatrix.elements, r1 = lerp(1.02, 1.4, gl(1, 3, c.q)), d = -kP.copy(U).multiplyScalar(.56).add(poz).applyMatrix4(kam.matrixWorldInverse).z, f = B.y / 2 / Math.tan(kam.fov * PI / 360);
    KOLO.uKoloR.value.set(1 / pe[0], pe[8], 1 / pe[5], pe[9]); KOLO.uKoloB.value.set(F_ * n, F_, F_ - n); KOLO.uKoloE.value.set(2 / B.x, 2 / B.y); kO.copy(poz).applyMatrix4(kam.matrixWorldInverse); KOLO.uBl.value.set((F_ - F_ * n / r1) / (F_ - n), r1 * .52, r1, 1);
    kD.copy(U).lerp(g.up, g.ziemia ? .7 : 0).normalize().transformDirection(kam.matrixWorldInverse); KOLO.uKoloN.value.set(kD.x, kD.y, kD.z, -kD.dot(kO)); KOLO.uKoloP.value.set(kO.x, kO.y, kO.z, 1.4);
    if (c.dc < .7 || d < .5) { KOLO.uKoloZ.value = -1; return; } kP.applyMatrix4(kam.projectionMatrix); KOLO.uKolo.value.set((kP.x + 1) / 2 * B.x, (kP.y + 1) / 2 * B.y, d / (f * .50), d / (f * (.34 + .30 * abs(cos(c.pit))))); const zp = d - .42; KOLO.uKoloZ.value = zp <= n ? -1 : ((F_ + n) / (F_ - n) - 2 * F_ * n / (F_ - n) / zp) * .5 + .5;
  }

  const Mb = new THREE.Matrix4(), vA = V(), vB = V(), vC = V();
  function rysunek(dt) {
    if (S.orbita) { okraz(dt); ob.visible = false; swiat.swiatlo?.(kam, S.orbita.cel, dt, g); o.po?.(dt, kam, poz); ren.render(sc, kam); return; }
    ru.xy(g.s, g.x, g.y, poz);
    /* drobne podskoki maskotki nie trzęsą obrazem: punkt nad głową dogania ją – w pionie miękko, w poziomie prawie od razu */
    vA.copy(poz).sub(ostP); const l = vA.length(); if (l < 1.5 && !pierwszy) { c.of.sub(vA); const d = c.of.y; c.of.y = 0; c.of.multiplyScalar(exp(-dt * 26)); c.of.y = d * exp(-dt * 9); const m = lerp(.12, .6, gl(1.4, 3.4, c.q ?? 3.4)); if (c.of.length() > m) c.of.setLength(m); } else c.of.set(0, 0, 0); ostP.copy(poz);
    kamera(dt); kolo(); swiat.swiatlo?.(kam, poz, dt, g); swK.position.copy(poz).addScaledVector(U, 8).addScaledVector(X, 3).addScaledVector(kL, -4); swK.target.position.copy(poz);
    // maskotka: stoi na zboczu, patrzy w kierunku ruchu
    vC.copy(U); if (g.ziemia) vC.addScaledVector(T, -cl(g.ns || 0, -1.6, 1.6) * .55).addScaledVector(X, -cl(g.nx || 0, -1.6, 1.6) * .55).normalize(); g.up.lerp(vC, pierwszy ? 1 : min(1, dt * 11)).normalize(); vA.copy(T).multiplyScalar(cos(g.kier)).addScaledVector(X, sin(g.kier)); vA.addScaledVector(g.up, -vA.dot(g.up)).normalize(); vB.crossVectors(vA, g.up).normalize(); Mb.makeBasis(vB, g.up, vC.copy(vA).negate()); ob.quaternion.setFromRotationMatrix(Mb); ob.position.copy(poz);
    const sp = hypot(g.vs, g.vx), zn = gl(.7, 1, c.dc), wp = !g.ziemia; mZnik.value += (zn - mZnik.value) * min(1, dt * 14); ob.visible = mZnik.value > .02 && !S.bezMaskotki;
    const ev = mask.krok(dt, S.lot ? { ruch: 0, v: 0, wPowietrzu: !!S.lot.wPow, skok: !!S.lot.wPow, vy: 1 } : { ruch: cl(sp / CHOD), bieg: cl((sp - CHOD) / (BIEG - CHOD)), v: sp, skok: g.wyb > 0 || wp && g.vy > 0, spada: wp && g.vy <= 0 && (g.lot || 0) > .08, wPowietrzu: wp && (g.lot || 0) > .04, vy: g.vy, skret: g.skret, slizg: g.ziemia && hypot(g.ns || 0, g.nx || 0) > 1.5, laduje: g.lad || 0, patrzNa: null }); if (ev && ev.wybij) g.wybOk = ev.wybij; g.lad = 0;
    pierwszy = false; o.po?.(dt, kam, poz); ren.render(sc, kam);
  }

  // — rozdzielczość pilnuje płynności: gdy klatki się wydłużają, schodzi po stopniach (najpierw piksele, potem futro), a przy zapasie wraca
  const ST = [[1, 1], [.86, 1], [.74, .85], [.62, .65], [.52, .5]], FUTRO = o.urz === 'komputer' ? 30 : o.urz === 'tablet' ? 20 : 14, J = { poziom: 0, suma: 0, n: 0, dobrze: 0, dpr: 1, sr: 16, probnie: 1 };
  function wymiar() { const w = plotno.clientWidth, h = plotno.clientHeight; if (!w || !h) return; J.dpr = min(devicePixelRatio || 1, tel ? 1.6 : 1.75) * ST[J.poziom][0] * J.probnie; ren.setDrawingBufferSize(w, h, J.dpr); kam.aspect = w / h; kam.updateProjectionMatrix(); }
  function jakosc(ms) { if (ms > 400) return; J.sr += (ms - J.sr) * .1; J.suma += ms; if (++J.n < 45) return; const sr = J.suma / J.n; J.suma = J.n = 0; let p = J.poziom; if (sr > 24 && p < ST.length - 1) { p++; J.dobrze = 0; } else if (sr < 17.8 && p && ++J.dobrze > 12) { p--; J.dobrze = 0; } if (p !== J.poziom) { J.poziom = p; wymiar(); mask.warstwy(Math.round(FUTRO * ST[p][1])); } }
  let ost = 0, rama = 0;
  function krok(dt) { S.t += dt; if (S.orbita); else if (S.lot) S.lot.ruch(dt); else { const n = dt > .02 ? 2 : 1; for (let i = 0; i < n; i++) ruch(dt / n); } rysunek(dt); }
  function klatka(t) { rama = 0; if (!S.zywy || S.pauza || document.hidden) return; const d = t - ost; ost = t; if (d > 0) krok(min(d / 1000, .05)); jakosc(d); rama = requestAnimationFrame(klatka); }
  function budz() { if (!rama && S.zywy && !S.pauza && !o.reczny) { ost = performance.now(); rama = requestAnimationFrame(klatka); } }
  document.addEventListener('visibilitychange', budz); const RO = new ResizeObserver(() => { wymiar(); if (S.zywy && !pierwszy) ren.render(sc, kam); }); RO.observe(plotno); wymiar();
  return { S, g, c, ren, sc, kam, FZ, KK, mask, poz, J, ru, sale, postaw, skocz, orbita, obroc, prosto, krok, budz, wymiar, pauza(v) { S.pauza = v; if (!v) budz(); }, diag: () => ({ tr: ren.info.render.triangles, rys: ren.info.render.calls, dpr: J.dpr, ms: J.sr, stopien: J.poziom }),
    zwolnij() { S.zywy = false; cancelAnimationFrame(rama); document.removeEventListener('visibilitychange', budz); RO.disconnect(); mask.zwolnij(); sc.traverse(x => { x.geometry?.dispose?.(); x.material?.dispose?.(); }); ren.dispose(); ren.forceContextLoss?.(); } };
}
