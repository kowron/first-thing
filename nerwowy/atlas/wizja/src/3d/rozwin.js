// ROZWIŃ: nerw rozplata się na nici, a nici kładą się na kartce jako schemat (i z powrotem).
// Na ciele nici leżą ciasno w środku nerwu (jak prawdziwe pęczki), na kartce – dokładnie tam, gdzie rysuje je schemat, więc zamiana obrazu 3D na SVG jest niewidoczna.
import { BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, Vector3, Vector2, Color } from 'three';
const N = 84, K = 6;
const lamana = P => { const s = [0]; for (let i = 1; i < P.length; i++) { let d = 0; for (let k = 0; k < P[i].length; k++) d += (P[i][k] - P[i - 1][k]) ** 2; s.push(s[i - 1] + Math.sqrt(d)); } return s; };
const wez = (P, s, d) => { let a = 0, b = s.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (s[m] <= d) a = m; else b = m; } const t = Math.min(1, Math.max(0, (d - s[a]) / (s[b] - s[a] || 1))); return P[a].map((v, k) => v + (P[b][k] - v) * t); };
/** nici: [{ P3: [[x,y,z]…], w3: [ułamki długości – węzły], P2: [[x,y]…], w2: [ułamki], r3, przes: [kąt, promień], r2, ton: {g,b,j}, war, nr }] */
/** svg – schemat, na którym nici mają wylądować (z jego prawdziwego położenia na ekranie liczymy skalę i przesunięcie) */
export function rozwin(S, L, svg) {
  const nv = L.length * N * (K + 1), a = n => new Float32Array(nv * n), poz = a(3), nn = a(3), c2 = a(2), n2 = a(2), rr = a(4), kg = a(3), kb = a(3), kj = a(3), idx = []; let v = 0; const T = new Vector3(), M = new Vector3(), B = new Vector3();
  const inter = (w, u) => { const m = w.length - 1, x = u * m, i = Math.min(m - 1, Math.floor(x)); return w[i] + (w[i + 1] - w[i]) * (x - i); };
  for (const q of L) {
    const s3 = lamana(q.P3), l3 = s3[s3.length - 1], s2 = lamana(q.P2), l2 = s2[s2.length - 1], C = [], G = []; for (let i = 0; i < N; i++) { const u = i / (N - 1); C.push(new Vector3(...wez(q.P3, s3, inter(q.w3, u) * l3))); G.push(wez(q.P2, s2, inter(q.w2, u) * l2)); } let ost = null; const barwy = [q.ton.g, q.ton.b, q.ton.j].map(c => { const k = new Color(c).convertLinearToSRGB(); return [k.r, k.g, k.b]; });
    for (let i = 0; i < N; i++) {
      T.copy(C[Math.min(N - 1, i + 1)]).sub(C[Math.max(0, i - 1)]); if (T.lengthSq() < 1e-6) T.set(0, 0, -1); T.normalize(); if (!ost) M.set(Math.abs(T.x) > .8 ? 0 : 1, 0, Math.abs(T.x) > .8 ? 1 : 0); else M.copy(ost); M.addScaledVector(T, -M.dot(T)).normalize(); ost = M.clone(); B.crossVectors(T, M);
      const g0 = G[Math.max(0, i - 1)], g1 = G[Math.min(N - 1, i + 1)], gl = Math.hypot(g1[0] - g0[0], g1[1] - g0[1]) || 1, nx = -(g1[1] - g0[1]) / gl, ny = (g1[0] - g0[0]) / gl, o = q.przes, cx = C[i].x + (M.x * Math.cos(o[0]) + B.x * Math.sin(o[0])) * o[1], cy = C[i].y + (M.y * Math.cos(o[0]) + B.y * Math.sin(o[0])) * o[1], cz = C[i].z + (M.z * Math.cos(o[0]) + B.z * Math.sin(o[0])) * o[1];
      for (let j = 0; j <= K; j++) { const f = j / K * Math.PI * 2, cs = Math.cos(f), sn = Math.sin(f); poz.set([cx, cy, cz], v * 3); nn.set([M.x * cs + B.x * sn, M.y * cs + B.y * sn, M.z * cs + B.z * sn], v * 3); c2.set(G[i], v * 2); n2.set([nx, ny], v * 2); rr.set([q.r3, q.r2, f, q.war * 100 + q.nr], v * 4); kg.set(barwy[0], v * 3); kb.set(barwy[1], v * 3); kj.set(barwy[2], v * 3); if (i < N - 1 && j < K) { const A = v, Z = v + K + 1; idx.push(A, A + 1, Z, A + 1, Z + 1, Z); } v++; }
    }
  }
  const g = new BufferGeometry(); for (const [n, x, k] of [['position', poz, 3], ['nn', nn, 3], ['c2', c2, 2], ['n2', n2, 2], ['rr', rr, 4], ['kg', kg, 3], ['kb', kb, 3], ['kj', kj, 3]]) g.setAttribute(n, new BufferAttribute(x, k)); g.setIndex(idx);
  const m = new ShaderMaterial({ side: 2, uniforms: { ...S.wsp, zloto: { value: S.mc.zloto }, k: { value: 0 }, ek: { value: new Vector2(S.w, S.h) }, plan: { value: new Vector3(1, 0, 0) } },
    vertexShader: `attribute vec3 nn, kg, kb, kj; attribute vec2 c2, n2; attribute vec4 rr; uniform float k, pxMm; uniform vec2 ek, rozm; uniform vec3 plan; varying vec3 vN, a1, a2, a3; varying float vB, vQ;
      void main(){ float op = fract(rr.w * .0731) * .28, q = clamp((k - op) / .72, 0., 1.); q = q * q * q * (q * (q * 6. - 15.) + 10.); vec4 p = modelViewMatrix * vec4(position, 1.); vec4 c = projectionMatrix * p; vec2 a = c.xy / c.w; float px = -p.z * pxMm * (rozm.x / ek.x); float r3 = max(rr.x / px, .8); vec3 n = normalize(normalMatrix * nn);
        vec2 s = plan.yz + c2 * plan.x, b = vec2(s.x / ek.x * 2. - 1., 1. - s.y / ek.y * 2.); float cs = cos(rr.z), sn = sin(rr.z); vec3 m = vec3(n2.x * cs, -n2.y * cs, sn); vN = normalize(mix(n, m, q)); vB = cs; vQ = q; a1 = kg; a2 = kb; a3 = kj;
        float r = mix(r3, rr.y * plan.x, q); vec2 o = mix(a, b, q) + vN.xy * r * 2. / ek; float z2 = .3 - rr.w * .0009 - (sn > 0. ? .0003 : 0.); gl_Position = vec4(o, mix(c.z / c.w - vN.z * .0006, z2, smoothstep(.1, .5, q)), 1.); }`,
    fragmentShader: `uniform sampler2D zloto; varying vec3 vN, a1, a2, a3; varying float vB, vQ; void main(){ vec3 n = normalize(vN); vec3 z = texture2D(zloto, n.xy * .49 + .5).rgb; z *= mix(1., .62, pow(1. - abs(n.z), 2.4)); float b = abs(vB); vec3 s = mix(a1, a2, smoothstep(.68, .84, b)); s = mix(s, a3, .8 * (1. - smoothstep(.16, .30, abs(vB + .24)))); gl_FragColor = vec4(mix(z, s, smoothstep(.35, .95, vQ)), 1.); }` });
  const s = new Mesh(g, m); s.frustumCulled = false; s.renderOrder = 30; S.root.add(s);
  const plan = () => { const c = svg.getScreenCTM(), r = S.el.getBoundingClientRect(); if (c) m.uniforms.plan.value.set(c.a, c.e - r.left, c.f - r.top); m.uniforms.ek.value.set(S.w, S.h); };
  return { s, m, ustaw(k) { plan(); m.uniforms.k.value = k; S.odrysuj(); }, usun() { S.root.remove(s); g.dispose(); m.dispose(); S.odrysuj(); } };
}
