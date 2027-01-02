// GAŁKA OCZNA – bryła policzona z wymiarów Bochenka (s. 508–509): oś 24 mm, twardówka r = 12 mm, rogówka r = 7,8 mm, grubość rogówki 0,6–1 mm.
// Trzy błony = trzy barwy: włóknista – porcelana, naczyniowa – burgund, nerwowa (siatkówka) – ametyst; włókna nerwu wzrokowego – złoto; ośrodki przezroczyste – szkło.
// Ściana ma okno od strony widza: biegun tylny z tarczą nerwu i plamką zostaje cały i widać go przez okno.
import { BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, Color, Group, DoubleSide, CatmullRomCurve3, TubeGeometry, Vector3, LineSegments, LineBasicMaterial, PlaneGeometry } from 'three';
const PI = Math.PI, A0 = 3.45, DA = 2 * PI - 1.72, CZASZA = PI - .56;
/** bryła obrotowa wokół osi Z z zamkniętego profilu [[r, z]…]; od kąta a0 na długości da (wycinek), z zaślepkami */
function obrot(prof, a0 = 0, da = 2 * PI, n = 72, wz = null) {
  let pp = 0; prof.forEach((p, i) => { const q = prof[(i + 1) % prof.length]; pp += p[0] * q[1] - q[0] * p[1]; }); const P = pp < 0 ? prof.slice().reverse() : prof, m = P.length, pelny = da > 2 * PI - .01, V = [], N = [], U = [], I = []; const no = P.map((p, i) => { const a = P[(i + m - 1) % m], b = P[(i + 1) % m]; let x = b[1] - a[1], y = -(b[0] - a[0]); const d = Math.hypot(x, y) || 1; return [x / d, y / d]; });
  // ostre krawędzie: rozdwajamy wierzchołki, gdy profil się załamuje
  const L = []; for (let i = 0; i < m; i++) { const a = P[(i + m - 1) % m], p = P[i], b = P[(i + 1) % m], u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]], du = Math.hypot(...u) || 1, dv = Math.hypot(...v) || 1, c = (u[0] * v[0] + u[1] * v[1]) / du / dv; if (c < .6) { L.push([p, [u[1] / du, -u[0] / du], 1]); L.push([p, [v[1] / dv, -v[0] / dv], 0]); } else L.push([p, no[i], 0]); }
  const k = L.length; for (let j = 0; j <= n; j++) { const f = a0 + da * j / n, c = Math.cos(f), s = Math.sin(f); for (const [p, q] of L) { const r = p[0] + (wz ? wz(f, p) : 0); V.push(r * c, r * s, p[1]); N.push(q[0] * c, q[0] * s, q[1]); U.push(f, p[0]); } }
  for (let j = 0; j < n; j++) for (let i = 0; i < k; i++) { if (L[i][2]) continue; const a = j * k + i, b = j * k + (i + 1) % k, c = a + k, d = b + k; I.push(a, c, b, b, c, d); }
  if (!pelny) for (const [f, zn] of [[a0, -1], [a0 + da, 1]]) { const c = Math.cos(f), s = Math.sin(f), o = V.length / 3; for (const p of P) { V.push(p[0] * c, p[0] * s, p[1]); N.push(-s * zn, c * zn, 0); U.push(f, p[0]); } for (const t of trojk(P)) zn > 0 ? I.push(o + t[0], o + t[1], o + t[2]) : I.push(o + t[0], o + t[2], o + t[1]); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(V), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(N), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(U), 2)); g.setIndex(I); return g;
}
/** triangulacja prostego wielokąta (uszy) */
function trojk(P) { const I = P.map((_, i) => i), T = [], pole = (a, b, c) => (P[b][0] - P[a][0]) * (P[c][1] - P[a][1]) - (P[b][1] - P[a][1]) * (P[c][0] - P[a][0]); let s = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; s += p[0] * q[1] - q[0] * p[1]; }); const zn = Math.sign(s) || 1; let ile = 0; while (I.length > 3 && ile++ < 5000) { let ok = false; for (let i = 0; i < I.length; i++) { const a = I[(i + I.length - 1) % I.length], b = I[i], c = I[(i + 1) % I.length]; if (pole(a, b, c) * zn <= 1e-9) continue; if (I.some(q => q !== a && q !== b && q !== c && pole(a, b, q) * zn >= 0 && pole(b, c, q) * zn >= 0 && pole(c, a, q) * zn >= 0)) continue; T.push([a, b, c]); I.splice(i, 1); ok = true; break; } if (!ok) break; } if (I.length === 3) T.push([I[0], I[1], I[2]]); return zn > 0 ? T : T.map(t => [t[0], t[2], t[1]]); }
const luk = (r, z0, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const f = a + (b - a) * i / n; return [Math.max(0, r * Math.sin(f)), z0 + r * Math.cos(f)]; });   // kąt od przedniego bieguna
const skorupa = (rz, rw, a, b, n = 44, z0 = 0) => [...luk(rz, z0, a, b, n), ...luk(rw, z0, b, a, n)];
/** ściana z oknem: część przednia z wyciętym klinem + cała czasza tylna */
const sciana = (rz, rw, a) => [obrot(skorupa(rz, rw, a, PI - .003, 56), A0, DA, 96), obrot(skorupa(rz, rw, CZASZA, PI - .003, 14), A0 + DA, 2 * PI - DA, 36)];
const barwaE = (b, j = 1) => new Color(b).convertLinearToSRGB().multiplyScalar(j);
export function matOka(S, { mcap, barwa = '#fff', krycie = 1, szklo = 0, wzor = 0, jasnosc = 1, wnetrze = .70 }) {
  const m = new ShaderMaterial({ transparent: krycie < 1 || szklo > 0, depthWrite: !szklo, side: DoubleSide, uniforms: { mcap: { value: mcap }, barwa: { value: barwaE(barwa, jasnosc) }, kr: { value: krycie }, zgas: { value: 0 }, wne: { value: wnetrze } },
    vertexShader: `varying vec3 vN, vV; varying vec2 vU; varying vec3 vP; varying float vI; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -p.xyz; vU = uv; vP = position; vI = step(dot(normal, position), 0.); gl_Position = projectionMatrix * p; }`,
    fragmentShader: `uniform sampler2D mcap; uniform vec3 barwa; uniform float kr, zgas, wne; varying vec3 vN, vV, vP; varying vec2 vU; varying float vI;
      vec2 mcUV(vec3 n, vec3 v){ vec3 x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); return vec2(dot(x, n), dot(y, n)) * .492 + .5; }
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float dn = dot(n, v); if (dn < 0.) n = normalize(n - 2. * dn * v); float nv = abs(dn); vec3 m = texture2D(mcap, mcUV(n, v)).rgb; vec3 c = m * barwa; float a = kr;
        ${szklo ? '' : 'c *= mix(vec3(1.), mix(vec3(wne, wne * .90, wne * 1.06), vec3(1.), smoothstep(-13., 7., vP.z)), vI);'}
        ${wzor === 1 ? `float f = vU.x * 30.; float w = sin(f * 2.7 + sin(vU.y * 1.7 + f) * .8) * .5 + sin(f * 6.1 + vU.y * 1.3) * .3 + sin(f * 13.7) * .2; float k = smoothstep(3.1, 3.6, vU.y); c *= mix(1.16 + w * .34, .94 + w * .24, k); c = mix(c, c * .55, smoothstep(2.4, 1.9, vU.y)); c *= mix(1., .72, smoothstep(5.4, 6.1, vU.y)); c = mix(c, vec3(1., .80, .78), .30 * exp(-pow((vU.y - 3.3) / .34, 2.)) * (.7 + .5 * w));` : ''}
        ${wzor === 2 ? `float w = sin(vU.x * 26. + sin(vP.z * .8) * 1.5) * .5 + sin(vU.x * 61. + vP.z * .7) * .3; c *= 1. + w * .09;` : ''}
        ${wzor === 3 ? `float an = atan(vP.y, vP.x); float w = sin(an * 23. + sin(vP.z * 1.1 + an * 3.) * 1.4) * .5 + sin(an * 51. + sin(vP.z * 1.9 + an * 5.) * 1.1) * .35; c *= 1. + w * .13;` : ''}
        ${wzor === 4 ? `vec2 q = vP.xy * 3.2; vec2 g = fract(q + vec2(.5 * mod(floor(q.y), 2.), 0.)) - .5; float kr2 = smoothstep(.46, .30, length(g)) * step(vP.z, -14.7); c *= mix(1., .78, step(vP.z, -14.7)); c += kr2 * .20;` : ''}
        ${szklo ? `float fr = pow(1. - nv, 2.4); float bl = smoothstep(.84, 1., dot(m, vec3(.3, .5, .2))); a = clamp(kr * (.20 + 1.7 * fr) + bl * .5, 0., .96); c = mix(barwa * (.72 + .28 * m), vec3(1.), clamp(bl + fr * .10, 0., 1.));` : ''}
        gl_FragColor = vec4(mix(c, vec3(.87, .83, .94), zgas * .62), a * mix(1., .20, zgas)); }` });
  m.userData.szklo = m.transparent; return m;
}
/** siatkówka od środka: punkt (mm w poziomie i pionie od bieguna tylnego) → miejsce na czaszy */
const naDnie = (u, v, r = 10.33) => { const d = Math.hypot(u, v), t = d / r; return new Vector3(d ? r * Math.sin(t) * u / d : 0, d ? r * Math.sin(t) * v / d : 0, -r * Math.cos(t)); };
/** warstwy: [{id, g, rozsun}] – rozsun: przesunięcie wzdłuż osi (mm) przy pełnym rozłożeniu; oś: +Z = przód oka */
export function oko(S) {
  const mc = S.mc, W = [], G = new Group(), Gw = new Group(); G.add(Gw); const kaw = (g, ge, op, kol = 1) => { const s = new Mesh(ge, matOka(S, op)); s.renderOrder = kol; g.add(s); return s; }, d = (id, rozsun, r, L) => { const g = new Group(); for (const [ge, op, kol] of L) for (const x of [ge].flat()) kaw(g, x, op, kol); Gw.add(g); W.push({ id, g, rozsun, r }); return g; };
  const po = { mcap: mc.porcelana }, LIM = .515;      // kąt rąbka rogówki
  d('rogowka', 43, 5.8, [[obrot([...luk(7.8, 4.75, 0, .845, 26), ...luk(7.1, 4.73, .862, 0, 26)], 0, 2 * PI, 90), { mcap: mc.porcelana, barwa: '#A9D8EA', krycie: .62, szklo: 1 }, 9]]);
  const te = [[6.05, 8.15], [5.2, 8.62], [3.4, 8.95], [2.2, 9.05], [1.85, 8.9], [1.95, 8.62], [3.3, 8.45], [5.2, 8.1], [6.05, 7.85]]; d('teczowka', 34.5, 6, [[obrot(te, 0, 2 * PI, 120), { ...po, barwa: '#C9789C', wzor: 1, jasnosc: 1.08 }]]);
  // ciało rzęskowe: pełny pierścień; wyrostki rzęskowe stoją w wieńcu od strony soczewki
  const cr = [[7.5, 8.1], [8.7, 6.75], [9.6, 5.35], [10.22, 3.85], [9.92, 3.75], [9.1, 5.05], [8.2, 6.05], [7.1, 6.75], [6.6, 7.4], [6.85, 8.0]]; d('rzeskowe', 25.5, 9.9, [[obrot(cr, 0, 2 * PI, 288, (f, p) => p[0] < 8.4 && p[1] < 7.6 ? Math.pow(Math.max(0, Math.sin(f * 36)), .7) * .9 * Math.min(1, (8.7 - p[0]) / 1.4) : 0), { ...po, barwa: '#B9638A', jasnosc: 1.06, wzor: 2 }]]);
  const so = [...Array.from({ length: 19 }, (_, i) => { const t = i / 18 * PI / 2; return [4.7 * Math.sin(t), 7.05 + 1.65 * Math.pow(Math.cos(t), .9)]; }), ...Array.from({ length: 18 }, (_, i) => { const t = PI / 2 - (i + 1) / 18 * PI / 2; return [4.7 * Math.sin(t), 7.05 - 2.35 * Math.pow(Math.cos(t), .85)]; })];
  const gs = d('soczewka', 12.5, 4.9, [[obrot(so, 0, 2 * PI, 90), { mcap: mc.porcelana, barwa: '#C3D8F2', krycie: .80, szklo: 1 }, 8]]);
  { const V = []; for (let i = 0; i < 108; i++) { const f = i / 108 * 2 * PI + (i % 3) * .008, r0 = 4.6, r1 = 6.75, z0 = 7.05 + [.34, 0, -.34][i % 3]; V.push(r0 * Math.cos(f), r0 * Math.sin(f), z0, r1 * Math.cos(f), r1 * Math.sin(f), 7.0 + [.25, .0, -.35][i % 3]); } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(V), 3)); const l = new LineSegments(g, new LineBasicMaterial({ color: barwaE('#9F8CC8'), transparent: true, opacity: .8 })); l.renderOrder = 7; gs.add(l); }
  const cs = [...luk(10.3, 0, .62, PI, 46), [0, 4.35], ...Array.from({ length: 12 }, (_, i) => { const t = (i + 1) / 12; return [5.6 * Math.sin(t * PI / 2), 7.0 - 2.65 * Math.cos(t * PI / 2)]; })]; d('szkliste', 2, 10.3, [[obrot(cs, 0, 2 * PI, 96), { mcap: mc.porcelana, barwa: '#CFE4F1', krycie: .30, szklo: 1 }, 7]]);
  const rs = d('siatkowka', -11.5, 10.8, [[sciana(10.78, 10.38, 1.02), { mcap: mc.ametyst, barwa: '#ffffff', jasnosc: 1.16, wnetrze: .82 }]]);
  d('naczyniowka', -23.5, 11.2, [[sciana(11.2, 10.82, .98), { ...po, barwa: '#A34B70', wzor: 3 }]]);
  d('twardowka', -35.5, 12, [[sciana(12, 11.24, LIM), { ...po, barwa: '#FFFFFF' }]]);
  // nerw wzrokowy: złoty pęczek włókien w porcelanowej osłonce; biegun leży tuż obok osi
  const TX = 1.75, TY = -.75, gn = new Group(), go = new Group(); kaw(gn, obrot([[0, 0], [1.5, 0], [1.5, -14.9], [1.42, -15], [0, -15]], 0, 2 * PI, 48), { mcap: mc.zloto, barwa: '#fff', wzor: 4 }); kaw(gn, obrot([[1.62, -.5], [2.3, -.9], [2.3, -11.4], [2.2, -11.55], [1.62, -11.55]], 0, 2 * PI, 48), { ...po, barwa: '#FBF6FF' }); gn.position.set(TX * 1.06, TY * 1.06, -11.0); gn.rotation.set(-.07, -.16, 0); go.add(gn); Gw.add(go); W.push({ id: 'nerw', g: go, rozsun: -43, r: 2.3 });
  // dno: tarcza nerwu wzrokowego, plamka żółta z dołkiem, drzewko naczyń siatkówki
  const plaski = (u, v, r, op, h = .1) => { const s = kaw(rs, obrot([[0, h], [r * .82, h], [r, 0], [0, 0]], 0, 2 * PI, 40), op); s.position.copy(naDnie(u, v, 10.36)); s.lookAt(0, 0, 0); return s; };
  plaski(TX, TY, .95, { mcap: mc.zloto, barwa: '#FFF3D6' }); plaski(-1.9, .8, 1.35, { ...po, barwa: '#F2CF62' }, .05); plaski(-1.9, .8, .38, { ...po, barwa: '#8A4B22' }, .09);
  const KA = Math.atan2(TY, TX), ob = (x, y) => { const c = Math.cos(KA + PI), s = Math.sin(KA + PI); return [TX + x * c - y * s, TY + x * s + y * c]; };   // x: od tarczy ku plamce
  const nacz = (L, r0, r1, kol) => { const P = L.map(([x, y]) => naDnie(...ob(x, y))), k = new CatmullRomCurve3(P), n = 46, g = new TubeGeometry(k, n, 1, 6), p = g.attributes.position, no = g.attributes.normal, q = new Vector3(); for (let i = 0; i <= n; i++) { k.getPointAt(i / n, q); const r = r0 + (r1 - r0) * i / n; for (let j = 0; j <= 6; j++) { const o = i * 7 + j; p.setXYZ(o, q.x + no.getX(o) * r, q.y + no.getY(o) * r, q.z + no.getZ(o) * r); } } kaw(rs, g, { ...po, barwa: kol, wnetrze: .95 }, 2); };
  for (const [z, kol, dx] of [[1, '#C8324F', 0], [1, '#5B4FB4', .42]]) for (const s of [1, -1]) {   // górne i dolne, skroniowe łukiem wokół plamki, nosowe prosto
    nacz([[0, .2 * s], [.35 + dx, 1.6 * s], [1.7 + dx, (3.5 + dx) * s], [4.6, (4.5 + dx) * s], [8, (4.1 + dx) * s], [11, (3.2 + dx) * s]], .17, .06, kol); nacz([[1.7 + dx, (3.5 + dx) * s], [3.4, (5.6 + dx) * s], [6.4, (7.4 + dx) * s], [9.5, (8.4 + dx) * s]], .11, .045, kol); nacz([[4.6, (4.5 + dx) * s], [5.6, (3.3 + dx * .6) * s], [6.0, (2.0 + dx * .6) * s]], .07, .03, kol); nacz([[2.6 + dx, (3.95 + dx) * s], [3.2 + dx, 2.7 * s], [3.35 + dx * .5, 1.7 * s]], .06, .03, kol);
    nacz([[0, .2 * s], [-.9 - dx, 1.5 * s], [-3 - dx, (3.2 + dx) * s], [-6, (5.2 + dx) * s], [-9, (6.6 + dx) * s]], .14, .05, kol); nacz([[-3 - dx, (3.2 + dx) * s], [-5.4, (2.5 + dx) * s], [-8.4, (2.3 + dx) * s]], .09, .04, kol);
  }
  // oś optyczna i cienie na podłodze
  const os = new Mesh(obrot([[0, -62], [.055, -62], [.055, 58], [0, 58]], 0, 2 * PI, 8), matOka(S, { ...po, barwa: '#A995D6' })); os.renderOrder = 0; G.add(os);
  const Cn = W.map(w => { const s = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float k; varying vec2 u; void main(){ float r = length(u), sz = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5; gl_FragColor = vec4(.27, .17, .50, max(0., .24 * k * pow(max(0., 1. - r), 1.7) + sz * .009 * step(r, .98))); }' })); s.rotation.x = -PI / 2; s.renderOrder = -1; S.sc.add(s); return s; });
  S.sc.add(G); const O = { G, W, os, pion: false, SR: { rogowka: 11, teczowka: 8.5, rzeskowe: 6.2, soczewka: 6.6, szkliste: 0, siatkowka: -4, naczyniowka: -4, twardowka: -3, nerw: -18 },
    uloz(pion) { O.pion = pion; G.rotation.set(pion ? -PI / 2 : 0, pion ? 0 : PI / 2, 0); Gw.rotation.z = pion ? 2.05 : 0; Cn.forEach(c => c.visible = !pion); },
    /** środek i brzeg warstwy w układzie sceny (do napisów) */
    /** punkt na krawędzi okna: promień r, kąt od przedniego bieguna a */ krawedz(r, a, f = A0) { const v = new Vector3(r * Math.sin(a) * Math.cos(f), r * Math.sin(a) * Math.sin(f), r * Math.cos(a)); G.updateMatrixWorld(true); Gw.localToWorld(v); return [v.x, -v.z, v.y]; },
    miejsce(w, bok) { const z = O.SR[w.id] + w.g.position.z; return O.pion ? [w.r * bok, 0, z] : [z, 0, w.r * bok]; },
    rozloz(k) { for (const [i, w] of W.entries()) { w.g.position.z = w.rozsun * k; const c = Cn[i], x = O.SR[w.id] + w.g.position.z, cienka = ['rogowka', 'teczowka', 'soczewka', 'rzeskowe'].includes(w.id) ? .55 : 1.25; c.position.set(x, -17, 1.5); c.scale.set((w.id === 'nerw' ? 17 : w.r * 2 * cienka) + 5, w.r * 2.1 + 4, 1); c.material.uniforms.k.value = .35 + .65 * k; } os.material.uniforms.kr.value = k; os.visible = k > .06; os.material.transparent = true; S.odrysuj(); } };
  O.uloz(false); return O;
}
