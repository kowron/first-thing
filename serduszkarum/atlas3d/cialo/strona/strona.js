import * as T from 'three'; import { rozpakuj } from '../dekoder.js'; import { geometria, materialy } from '../materialy.js'
(async () => {
  const q = await (await fetch('/zlecenie.json')).json(), W = q.w, H = q.h, r = new T.WebGLRenderer({ antialias: q.aa !== 0, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); r.setPixelRatio(1); r.setSize(W * q.kol, H * Math.ceil(q.widoki.length / q.kol)); r.autoClear = false; r.toneMapping = T.NeutralToneMapping; document.body.append(r.domElement); r.setScissorTest(true)
  const paczki = []; const t0 = performance.now(); for (const p of q.paczki) { const j = await (await fetch('/wyjscie/' + p + '.json')).json(), d = await rozpakuj(j, { plynnie: false }); paczki.push(d) } const t1 = performance.now()
  const sceny = {}; const daj = m => { if (sceny[m]) return sceny[m]; const M = materialy(T, { motyw: m }), s = new T.Scene(); s.background = null; const K = paczki.map(d => { const D = { ...d, _stan: null }, g = geometria(T, D), l = M.lista(D), mesh = new T.Mesh(g, l); mesh.frustumCulled = false; s.add(mesh); return { d: D, mesh, l, st: M.stan(D) } }); return sceny[m] = { M, s, K } }
  if (q.surowe) { const m = await (await fetch('/surowe.json')).json(), b = await (await fetch('/surowe.bin')).arrayBuffer(); window.SUR = { m, b } }
  const RAD = Math.PI / 180; let nr = 0, czas = []
  for (const v of q.widoki) {
    const S = daj(v.m || q.motyw || 'noc'), tlo = { noc: 0x17100e, dzien: 0xf4eee2 }[v.m || q.motyw || 'noc'], x = (nr % q.kol) * W, y = Math.floor(nr / q.kol) * H, Y = r.domElement.height - y - H; nr++
    for (const p of S.K) { p.d.obiekty.forEach((o, i) => { let a = 1; const f = v.tylko && new RegExp(v.tylko), nf = v.bez && new RegExp(v.bez), t = `${p.d.pak}/${o.g}/${o.mat}/${o.id}/${o.str}/g${o.gleb}`; if (f && !f.test(t)) a = 0; if (nf && nf.test(t)) a = 0; p.st.ustaw(i, { alfa: a, ton: 0, blask: 0 }) }); p.st.odswiez(); p.l.forEach(m => { m.uniforms.uKrycie.value = m.name === 'skora' ? (v.skora ?? 1) : 1 }) }
    const c = new T.PerspectiveCamera(v.f || 20, W / H, 5, 20000), A = v.az * RAD, E = (v.el || 0) * RAD, d = v.k / 2 / Math.tan((v.f || 20) / 2 * RAD), [X, Yy, Z] = v.c; c.up.set(0, 0, 1); if (Math.abs(v.el) > 89) c.up.set(-Math.sin(A), Math.cos(A), 0); c.position.set(X + Math.sin(A) * Math.cos(E) * d, Yy - Math.cos(A) * Math.cos(E) * d, Z + Math.sin(E) * d); c.lookAt(X, Yy, Z); c.near = Math.max(5, d - 1200); c.far = d + 1500; c.updateProjectionMatrix()
    r.setViewport(x, Y, W, H); r.setScissor(x, Y, W, H); r.setClearColor(tlo); r.clear(); const t = performance.now(); r.render(S.s, c); czas.push(Math.round(performance.now() - t))
  }
  window.wynik = { dekoder: Math.round(t1 - t0), czas, wywolania: r.info.render.calls, tr: r.info.render.triangles, prog: r.info.programs.length }; const g = r.getContext(); g.finish(); window.ok = 1
})().catch(e => { console.error(e.stack); window.ok = 2 })
