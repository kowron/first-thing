// Ciemnia plansz: ten sam silnik (Atlas3D) i to samo ciało, ale bez tła i z dowolnie dobranymi warstwami. Jedno ujęcie = {obraz bez tła (RGBA), rzuty osi naczyń}.
// Używają: buduj_plansze.js (pliki strony) i ciemnia.js (podgląd na żywo przy komponowaniu).
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path');
const SIL = path.dirname(__dirname), T3 = path.dirname(SIL), R = process.env.SERDUSZKARUM || '/home/user/first-thing/serduszkarum';
const TY = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png' };
function drzewo(uklad = 't') { const D = {}, L = []; (function w(n, p, r) { const q = { id: n.id, n: n.n, la: n.la, od: p, r: n.r || r, gr: n.typ === 'grupa', typ: n.typ, u: n.u }; D[n.id] = q; L.push(n.id); for (const c of n.c || []) w(c, n.id, q.r); })(JSON.parse(fs.readFileSync(R + '/data/' + (uklad === 'z' ? 'mapa_zyl' : 'mapa_tetnic') + '.json', 'utf8')).drzewo, null, 'klatka'); return { D, L }; }

/* ——— kod w przeglądarce ——— */
function wStronie() {
  const kl = o => `${o.g}/${o.id}/${o.str || 'S'}/g${o.gleb}${o.plec ? '/' + o.plec : ''}`;
  window.czekajNa = async f => { while (!f()) await new Promise(r => setTimeout(r, 40)); };
  window.kadruj = (a, U, W, H) => {                                        // cel i skala: podane wprost albo z naczyń
    const az = (U.az || 0) * Math.PI / 180, el = (U.el || 0) * Math.PI / 180, Rr = [Math.cos(az), Math.sin(az), 0], Uu = [-Math.sin(az) * Math.sin(el), Math.cos(az) * Math.sin(el), Math.cos(el)], F = [-Math.sin(az) * Math.cos(el), Math.cos(az) * Math.cos(el), -Math.sin(el)], il = (p, v) => p[0] * v[0] + p[1] * v[1] + p[2] * v[2];
    return { az: U.az || 0, el: U.el || 0, cel: U.cel, skala: Math.min(W / U.mm[0], H / U.mm[1]) };
  };
  window.ujecie = async (U, m, opc) => {
    const a = window.a, K = a.K, C = a.C, R = a.R, E = a.A.E, box = a.el, skal = opc.skala || 1, W = Math.round(U.px[0] * skal), H = Math.round(U.px[1] * skal);
    a.bez = K.bezRuchu = true; if (a.wejscie) a.koniecWejscia(); a.klatka = () => { a.raf = 0; }; box.style.width = W + 'px'; box.style.height = H + 'px'; a.rozmiar(); if (a.wyb) a.wybierz(null); if (a.mNazwa !== m) a.ustMotyw(m); a.mPrz = null; a.barwy(m, m, 0); a.pl = a.C.plec = U.plec || 'm';
    // ciało
    const reg = (U.cialo || []).map(([w, k]) => [new RegExp(w), k]); C.waga = o => { if (!o.id) return 0; if (o.plec && o.plec !== a.pl) return 0; const s = kl(o); for (const [w, k] of reg) if (w.test(s)) return k; return 0; }; C.oczy = false; C.przelicz(); C.zmiana = true; for (const p of C.paczki) p.gotowe = true; C.krok(3000, true); C.uSk.value.x = U.skora == null ? .55 : U.skora; C.uSk.value.y = 0; a.socz.ustaw([]); a.diskS = 0; a.krazki = [];
    // kamera
    const k = kadruj(a, U, W, H); K.lec({ az: k.az, el: k.el, cel: k.cel, skala: k.skala }, 0); K.licz();
    if (U.tnij) { const n = K.near = Math.max(20, K.D - U.tnij[0]), fa = K.far = K.D + U.tnij[1], M = K.kam.projectionMatrix.elements; M[10] = -(fa + n) / (fa - n); M[14] = -2 * fa * n / (fa - n); K.kam.projectionMatrixInverse.copy(K.kam.projectionMatrix).invert(); }      // przekrój: płaszczyzna cięcia przed i za środkiem kadru
    if (!window.pustaT) { const D = a.rury.tex; window.pustaT = new D.constructor(new Float32Array([-9999, -9999, 0, 0]), 1, 1, D.format, D.type); pustaT.needsUpdate = true; } a.socz.u.uSoczT.value = pustaT; a.socz.u.uSoczM.value = 0; const sr = a.socz.rysuj; a.socz.rysuj = (...q) => { sr.apply(a.socz, q); if (U.tnij) a.socz.u.uSoczM.value = .002; };
    // naczynia
    const par = U.str || 'LSP', wz = [...(U.tet || []), ...(U.kon || [])].map(x => typeof x === 'string' ? new RegExp(x) : x), nie = (U.bez || []).map(x => new RegExp(x)), jest = new Uint8Array(E.length);
    for (const e of E) { const s = e.id + '|' + e.str + '|' + e.cz; let j = (!e.plec || e.plec === a.pl) && par.includes(e.str) && wz.some(w => w.test(s)) && !nie.some(w => w.test(s)) ? 1 : 0; if (j && U.okno) { const [x0, x1, y0, y1, z0, z1] = U.okno, b = e.b; if (b[0] < x0 || b[0] > x1 || b[1] < y0 || b[1] > y1 || b[2] < z0 || b[2] > z1) j = 0; } jest[e.nr] = j; a.wz[e.nr] = a.wzC[e.nr] = j; for (const t of [a.przyg, a.wyr, a.naj, a.zlo]) t[e.nr] = 0; a.rury.ust(e.nr, 0, 0, j); for (const i of [1, 2, 3]) a.rury.ust(e.nr, 0, i, 0); a.rury.ust(e.nr, 1, 1, -1); a.rury.ust(e.nr, 1, 3, 0); a.wyrJest[e.nr] = 0; } a.rury.wyslij();
    // obraz na czarnym i na białym tle → krycie
    a.tlo.scena.visible = false; const gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, czyt = kol => { R.setClearColor(kol, 1); a.rysuj(); const b = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); return b; };
    if (opc.tylkoRzut !== true) { const B = czyt(0x000000), J = czyt(0xffffff), wy = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0, i = y * w * 4, j = (h - 1 - y) * w * 4; x < w; x++, i += 4, j += 4) { const d = Math.max(0, Math.min(255, 255 - ((J[i] - B[i]) + (J[i + 1] - B[i + 1]) + (J[i + 2] - B[i + 2])) / 3)); if (d < 1.5) continue; const q = 255 / d; wy[j] = Math.min(255, B[i] * q); wy[j + 1] = Math.min(255, B[i + 1] * q); wy[j + 2] = Math.min(255, B[i + 2] * q); wy[j + 3] = d; } a.socz.rysuj = sr; await fetch('/zapis?' + new URLSearchParams({ n: opc.plik, w, h }), { method: 'POST', body: wy }); }
    // głębokość ciała → które odcinki naczyń są zasłonięte
    const G = a.G, kk = Math.min(1, 1000 / Math.max(W, H)); G.w = Math.round(W * kk); G.h = Math.round(H * kk); G.rt.setSize(G.w, G.h); G.buf = new Uint8Array(G.w * G.h * 4); G.jest = false; await G.licz(R, C, K, a.socz);
    const tet = [], o = [0, 0, 0], q = [0, 0, 0, 0], f = K.f, zap = U.zapas == null ? 1.6 : U.zapas;
    for (const e of E) { if (!jest[e.nr]) continue; const P = []; let wid = 0, licz = 0, ost = null; const L = e.kon || e.dl, kr = Math.max(.5, 2.2 / (f / K.D)); const n = Math.max(1, Math.ceil(L / kr)); for (let i = 0; i <= n; i++) { const s = L * i / n; let A = 0, B = e.n - 1; while (B - A > 1) { const c = (A + B) >> 1; if (e.s[c] <= s) A = c; else B = c; } const t = (s - e.s[A]) / Math.max(1e-6, e.s[B] - e.s[A]); for (let x = 0; x < 3; x++) q[x] = e.P[3 * A + x] + (e.P[3 * B + x] - e.P[3 * A + x]) * t; q[3] = e.r[A] + (e.r[B] - e.r[A]) * t; K.rzut(q[0], q[1], q[2], o); const rp = q[3] * f / o[2]; let za = G.w_(o[0], o[1]) < o[2] - q[3] - zap ? 1 : 0; if (!za && rp > 4.5 && ost) { const dx = o[0] - ost[0], dy = o[1] - ost[1], l = Math.hypot(dx, dy); if (l > .2) for (const z of [-.62, .62]) if (G.w_(o[0] - dy / l * rp * z, o[1] + dx / l * rp * z) < o[2] - .78 * q[3] - zap) za = 1; } ost = [o[0], o[1]]; const wk = o[0] >= 0 && o[1] >= 0 && o[0] <= W && o[1] <= H; const cut = U.tnij && (o[2] < K.near || o[2] > K.far); P.push([o[0] / skal, o[1] / skal, q[3] * f / o[2] / skal, cut ? 2 : za, o[2]]); if (wk && !cut) { licz++; if (!za) wid++; } } if (licz > 0) tet.push({ i: e.id, s: e.str, c: e.cz, r: e.rod >= 0 && jest[e.rod] ? e.rod : -1, nr: e.nr, w: wid, P }); }
    return { tet, w, h };
  };
}
async function start({ dpr = 2, uklad = 't' } = {}) {
  const KES = uklad === 'z' ? 'plansze_z' : 'plansze', DANE = uklad === 'z' ? (process.env.PROBNE_Z || !fs.existsSync(T3 + '/dane3d_zyly.json') ? '/cache/dane3d_zyly_proba.json' : '/dane3d_zyly.json') : '/dane3d.json';
  const zap = {}; const S = http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/zapis') { const p = new URLSearchParams(q.url.split('?')[1]), k = []; q.on('data', c => k.push(c)); q.on('end', () => { fs.writeFileSync(p.get('n') + '.' + p.get('w') + 'x' + p.get('h') + '.raw', Buffer.concat(k)); r.end('ok'); }); return; }
    if (u === '/') { r.writeHead(200, { 'content-type': TY['.html'] }); return r.end('<!doctype html><meta charset="utf-8"><style>body{margin:0}#a{position:absolute;left:0;top:0;width:400px;height:400px}</style><div id="a"></div><script src="/cache/' + KES + '/silnik_ciemni.js"></script>'); }
    fs.readFile(path.join(T3, path.normalize(u)), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TY[path.extname(u)] || 'application/octet-stream' }); r.end(b); });
  }); await new Promise(r => S.listen(0, '127.0.0.1', r));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1300, height: 1300 }, deviceScaleFactor: dpr });
  p.on('console', m => m.type() === 'error' && !/favicon|404/.test(m.text()) && console.log('strona:', m.text().slice(0, 600))); p.on('pageerror', e => console.log('PE', (e.stack || e.message).slice(0, 900)));
  await p.goto(`http://127.0.0.1:${S.address().port}/`); await p.evaluate(`(${wStronie})()`); const { D } = drzewo(uklad);
  await p.evaluate(async ([D, DANE, uklad]) => { let ok; const g = new Promise(r => { ok = r; }); window.a = await Atlas3D.otworz(document.getElementById('a'), { dane: await (async () => { let j = await (await fetch(DANE)).json(); if (j.z && Atlas3D.rozkodujDane) j = await Atlas3D.rozkodujDane(j); return j; })(), uklad, cialo: '/cialo/wyjscie/', drzewo: D, motyw: 'noc', wejscie: false, nazwa: id => D[id] ? D[id].n : id, na: { gotowe: (q, n, r) => { if (n === r) ok(); }, blad: e => console.error(e.message) } }); await g; }, [D, DANE, uklad]);
  const dane = () => p.evaluate(async DANE => { let j = await (await fetch(DANE)).json(); if (j.z && Atlas3D.rozkodujDane) j = await Atlas3D.rozkodujDane(j); return j.e; }, DANE);
  return { dane, zrob: (U, m, opc) => p.evaluate(([U, m, o]) => ujecie(U, m, o), [U, m, opc]), stop: async () => { await b.close(); S.close(); }, strona: p };
}
module.exports = { start, drzewo, T3, SIL, R };
