// Nerwy: z osi robi jedną siatkę "żywych" rurek – promień liczy karta graficzna, więc nerw nigdy nie znika przy oddaleniu i zwęża się ku obwodowi.
import { BufferGeometry, BufferAttribute, InstancedBufferAttribute, DataTexture, RGBAFormat, FloatType, NearestFilter, Vector3 } from 'three';
/** dane z paczki → geometria + tekstura stanu (4 liczby na nerw: widoczność, wybranie, przygaszenie, wzrost 0–1) */
export function geometriaNerwow(D) {
  const E = D.e, n = E.length, bok = e => e.r[0] > 1.8 ? 9 : e.r[0] > .85 ? 7 : 5;
  let nv = 0, nt = 0; for (const e of E) { const k = bok(e); nv += e.n * (k + 1) + 1; nt += (e.n - 1) * k * 2 + k; }
  const poz = new Float32Array(nv * 3), nor = new Int8Array(nv * 4), sty = new Int8Array(nv * 4), dan = new Float32Array(nv * 4), idx = new Uint32Array(nt * 3);
  let v = 0, t = 0; const T = new Vector3(), N = new Vector3(), B = new Vector3(), a = new Vector3(), b = new Vector3(), Z = new Vector3();
  // droga od początku pnia (do wzrostu i impulsu)
  for (const e of E) e.s0 = e.od ? E[e.od[0]].s0 + e.od[1] * E[e.od[0]].dl : 0;
  for (const e of E) {
    const k = bok(e), P = i => a.fromArray(D.P, (e.o + i) * 3).clone(), v0 = v; let ost = null;
    for (let i = 0; i < e.n; i++) {
      const p = P(i), q0 = P(Math.max(0, i - 1)), q1 = P(Math.min(e.n - 1, i + 1)); T.copy(q1).sub(q0).normalize();
      if (!ost) { N.set(Math.abs(T.x) > .8 ? 0 : 1, 0, Math.abs(T.x) > .8 ? 1 : 0); N.addScaledVector(T, -N.dot(T)).normalize(); } else { N.copy(ost).addScaledVector(T, -ost.dot(T)).normalize(); } ost = N.clone(); B.crossVectors(T, N);
      const u = D.U[e.o + i] / 65535, r9 = e.r[0] + (e.r[1] - e.r[0]) * Math.pow(u, .8), q = e.r[2] ? Math.exp(-u * e.dl / 9) : 0, r = r9 + ((e.r[2] || 0) - r9) * q;   // przedłużenie zaczyna się tą samą grubością, którą kończy się pień
      for (let j = 0; j <= k; j++) { const f = j / k * Math.PI * 2, c = Math.cos(f), s = Math.sin(f); poz.set([p.x, p.y, p.z], v * 3); nor.set([(N.x * c + B.x * s) * 127, (N.y * c + B.y * s) * 127, (N.z * c + B.z * s) * 127, 0], v * 4); sty.set([T.x * 127, T.y * 127, T.z * 127, 0], v * 4); dan.set([r, e.s0 + u * e.dl, e.nr, j / k], v * 4); v++; }
    }
    const p = P(e.n - 1); poz.set([p.x, p.y, p.z], v * 3); nor.set([T.x * 127, T.y * 127, T.z * 127, 127], v * 4); sty.set([T.x * 127, T.y * 127, T.z * 127, 0], v * 4); dan.set([e.r[1], e.s0 + e.dl, e.nr, 0], v * 4); const kon = v++;
    e.t0 = t; for (let i = 0; i < e.n - 1; i++) for (let j = 0; j < k; j++) { const A = v0 + i * (k + 1) + j, C = A + k + 1; idx.set([A, A + 1, C, A + 1, C + 1, C], t); t += 6; }
    for (let j = 0; j < k; j++) { const A = v0 + (e.n - 1) * (k + 1) + j; idx.set([A, A + 1, kon], t); t += 3; } e.t1 = t;
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(poz, 3)); g.setAttribute('nn', new BufferAttribute(nor, 4, true)); g.setAttribute('tt', new BufferAttribute(sty, 4, true)); g.setAttribute('dd', new BufferAttribute(dan, 4)); g.setIndex(new BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  const w = 64, h = Math.ceil(n / w), st = new Float32Array(w * h * 4); for (let i = 0; i < n; i++) st.set([1, 0, 0, 1], i * 4);
  const tex = new DataTexture(st, w, h, RGBAFormat, FloatType); tex.minFilter = tex.magFilter = NearestFilter; tex.needsUpdate = true;
  return { g, st, tex, wym: [w, h], tr: nt };
}
