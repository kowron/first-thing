"""SWIAT-JELITA: z zapisanej kopii silnika (podglad/jelita_gra_wzor.js = gra.js + zmiany SWIAT-USTA) robi podglad/jelita_gra.js. Każda zmiana poniżej = prośba do silnika (opis w USTALENIA.md, dział GRA)."""
import os, sys; G = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); s = open(G+'/podglad/jelita_gra_wzor.js').read(); nr = 0
def z(a, b, ile=1):
    global s, nr; nr += 1
    if s.count(a) < 1: print('BRAK', nr, a[:160]); sys.exit(1)
    s = s.replace(a, b) if ile == 0 else s.replace(a, b, ile)
def od_do(a, b, n):
    global s, nr; nr += 1
    if a not in s or b not in s[s.index(a):]: print('BRAK', nr, a[:80], '…', b[:80]); sys.exit(1)
    i = s.index(a); j = s.index(b, i); s = s[:i]+n+s[j:]
z("import { gora } from '../swiat/gora.js';", "import { jelita } from '../swiat/jelita.js';"); z("'../swiat/usta-mikro.js'", "'../swiat/jelita-mikro.js'")
# 1. kilka dużych światów naraz: G0 = ten, w którym jesteśmy (jelito cienkie, grube, wyrostek)
z("const G0 = gora({ tor: o.tor, przelykTor: o.przelyk, jakosc: jak }); sc.add(G0.g); const zb = { gora: G0 }, ustaw = c => G0.buduj(c); let mk0 = null; // mk0 = otwarty mikroświat", "const J = jelita({ tor: o.tor, jakosc: jak, telefon: P.dot }); let G0 = J.start.sw; const zb = { ...J.swiaty }; for (const x of J.lista) sc.add(x.g); let mk0 = null, mk1 = null; // mk0 = otwarty mikroświat, mk1 = wnętrze ściany za nim")
z("start = o.start != null ? o.start : G0.start.s / G0.ru.L", "start = o.start != null ? o.start : J.start.s / G0.ru.L")
od_do("  { const K = G0.kawalki, sS", "  function mikro(w) {", "")
od_do("  function mikro(w) {", "  // — znaczniki kart", """  function wolny(m) { if (!m) return; sc.remove(m.g); delete zb[m.id]; m.g.traverse(x => { x.geometry?.dispose?.() }) }
  function mikro(w, rodzic) {
    const id = w.cel + '|' + w.id, st = rodzic ? mk1 : mk0; if (st && st.klucz == id) return st; if (!rodzic) { wolny(mk1); mk1 = null; wolny(mk0) } else wolny(mk1); const m = MIKRO[w.cel], b = m.zbuduj(jak, w, rodzic, P.dot); let korzen;
    if (rodzic) korzen = rodzic.korzen; else { const f = G0.ramka(w), n = f.n.clone().normalize(), Z = f.przod.clone().addScaledVector(n, -f.przod.dot(n)).normalize(), X = V().crossVectors(n, Z); w.pw = f.p.clone(); korzen = { poz: f.p.clone(), q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, n, Z)), skala: m.jedn } }
    const q = zb[m.id] = { id: m.id, klucz: id, ...b, w, m, korzen, rodzic, dom: rodzic ? rodzic.dom : G0 }; if (rodzic) mk1 = q; else mk0 = q; q.karty = b.karty.map(x => ({ ...x })); sc.add(b.g); b.g.visible = false; if (!rodzic) G0.otworz?.(w, m); znaki(q); return q;
  }
""")
z("znaki(G0); let ma", "for (const x of J.lista) znaki(x); let ma")
# 2. mapa i skoki: numer świata × 10000 + s
z("function skocz(s) { postaw(G0, cl(s, 8, G0.ru.L - 8), 0, 0, 2); for (const k of G0.kawalki) if (abs(k.a - s) < 60) ustaw(k); ustawNastroj(1); P.karta(null) }", "function skocz(v) { const i = Math.floor(v / 10000); G0 = J.lista[i]; const s = v - i * 10000; S.jazda = null; J.stan.final = 0; G0.dobuduj(s, 1e4, 34, 12); postaw(G0, cl(s, 1.5 * G0.ru.skala(s), G0.ru.L - 8), 0, 0, 1.2); ustawNastroj(1); P.karta(null); pierwszy = true }")
od_do("  const mapka = P.mapka(", "  // — nastrój", """  // na mapie pętle jelita cienkiego są wygładzone, żeby droga była czytelna
  const naM = (w, s) => { const a = w.id == 'cienkie' ? 34 : 5, p = V(), q = V(); let W_ = 0; for (let i = -4; i <= 4; i++) { const e = exp(-(i * i) / 5); p.addScaledVector(w.ru.v3(w.ru.C, cl(s + i * a, 0, w.ru.L), q), e); W_ += e } p.divideScalar(W_); return [p.x, -p.z] };
  const naMapie = [J.lista[0], J.lista[1]].flatMap((w, i) => Array.from({ length: i ? 90 : 150 }, (_, j) => { const p = naM(w, j / (i ? 89 : 149) * w.ru.L); return p })), mapka = P.mapka(naMapie, J.lista.flatMap((w, i) => w.K.filter(q => q.id != 'kanal' || 1).map(q => ({ n: q.n, s: i * 10000 + (q.id == 'katnica' ? w.wsp.zastawka.s - 4 : q.id == 'wyrostek' ? 5 : q.s0 + (i ? 7 : 9)) }))));
""")
# 3. wejścia i przejścia
od_do("  const osM = sg =>", "  const Q1 = new THREE.Quaternion(), poz", """  const osM = sg => { const r = mk0.ru; return sg < 0 ? r.v3(r.C, 0).addScaledVector(r.v3(r.T, 0), sg) : r.v3(r.C, min(sg, r.L)) }, kwat = (sw, s) => klatkaRury(sw.ru, s).premultiply(sw.korzen.q);
  // przejście „p”: z miejsca A (świat, skala, obrót) po łuku do miejsca B w dowolnym innym świecie; wielkość zbiega wykładniczo, dip = chwilowe zmniejszenie w ciasnym miejscu
  function przejdz({ do: cel, przez, s, x = 0, yB = 0, zGory = 0, T = 2.6, dip = 0, ciasno = 1, dalej, brama, lad }) { const A = swiatP(g.sw, g.ru.xy(g.s, g.x, g.y)), kA = g.k * g.sw.korzen.skala, kB = cel.ru.skala(s) * cel.korzen.skala, B = swiatP(cel, cel.ru.xy(s, x, cel.ru.y(s, x) + zGory * cel.ru.skala(s))); cel.g.visible = true; if (cel.glowny) cel.dobuduj(s, 60, 30, 14); S.przej = { typ: 'p', t: 0, T, P: new THREE.CatmullRomCurve3([A, ...przez, B], false, 'centripetal'), kA, kB, dip, ciasno, qA: kwat(g.sw, g.s), qB: kwat(cel, s), yA: c.yaw, yB, cel, s, x, zGory, z: g.sw, dalej, brama, lad } }
  function wejdz(w) { S.jazda = null; const M1 = g.sw == mk1 ? mk1 : null;
    if (w.zamkniete) { g.vs = -3; g.vy = 5; g.ziemia = false; g.zdziw = 1; P.dymek?.('Zastawka puszcza tylko w jedną stronę'); return }
    if (w.rura) { przejdz({ ...J.przejscia[w.rura](), do: J.swiaty[J.przejscia[w.rura]().do] }) }
    else if (M1 && (w.cel == 'wroc' || w.cel == 'wyplyn')) { const m = mk0, e = M1.w, r = m.ru, d = M1.ru, dr = []; for (let q = g.s - 5; q > 4; q -= 6) dr.push(d.v3(d.C, q)); const s2 = cl(e.s - 4 * r.skala(e.s), 5, r.L - 2); przejdz({ do: m, przez: [...dr, d.v3(d.C, .8), r.punkt(e.s, e.th, r.R0(e.s, e.th) * .6)].map(p => swiatP(m, p)), s: s2, yB: PI, T: 2.0 + g.s * .022, dalej: w.cel == 'wyplyn' }) }
    else if (w.cel == 'wyplyn') { const e = mk0.w, r = G0.ru, sB = cl(e.s + (e.ds ?? 3), 1, r.L - 1); S.przej = { typ: 'z', t: 0, T: 6.0, s0: g.s, p0: g.ru.xy(g.s, g.x, g.y), qA: klatkaRury(r, sB), qM: klatkaRury(g.ru, g.s), yA: c.yaw, sB, xB: (e.x ?? r.promien(e.s) * sin(e.th) * .8) * (e.kx ?? .8), w: e } }
    else if (!g.sw.glowny) { const m = mk0, q = mikro(w, m), r = m.ru, d = q.ru; przejdz({ do: q, przez: [r.punkt(w.s, w.th, r.R0(w.s, w.th) * .62), r.punkt(w.s, w.th, r.R0(w.s, w.th)), d.v3(d.C, 2.2)].map(p => swiatP(m, p)), s: 4.6, T: 2.8 }) }
    else { mikro(w); S.przej = { typ: 'w', t: 0, T: 6.0, A: swiatP(g.sw, g.ru.xy(g.s, g.x, g.y)), kA: g.k, qA: klatkaRury(g.ru, g.s), yA: c.yaw, w }; mk0.g.visible = true; g.radosc = 1 }
    P.akcja(null); P.karta(null); g.plywa = false }
""")
z("function krokPrzej(dt) { const z = S.przej; z.t += dt; const p = min(1, z.t / z.T), M = mk0,", """function krokPrzej(dt) { const z = S.przej; z.t += dt; const p = min(1, z.t / z.T);
    if (z.typ == 'p') { const e = p * p * (3 - 2 * p); z.P.getPoint(e, poz); kw = exp(lerp(log(z.kA), log(z.kB), gl(.1, .9, p))) * (1 - z.dip * sin(PI * cl((p - .08) / .8)) ** 2); qR.copy(z.qA).slerp(z.qB, gl(.25, .85, p)); g.przeciska = z.ciasno * gl(.10, .32, p) * gl(.92, .70, p); c.yaw = z.yA + kat(z.yB - z.yA) * e; g.kier = c.yaw; if (p >= 1) { if (z.cel.glowny) { G0 = z.cel; if (z.z.glowny) wolny(mk0), mk0 = null } postaw(z.cel, z.s, z.x, z.yB, z.zGory); g.przeciska = 0; if (z.lad) g.radosc = 1; if (z.dalej) wejdz({ cel: 'wyplyn' }) } return }
    const M = mk0,""")
# 4. ruch: jazda na fali robaczkowej, kilka bram, pęd od świata
z("function ruch(dt) { const w = P.we, r = g.ru,", """function jazda(dt) { const w = P.we, r = g.ru, k = g.k = r.skala(g.s), j = S.jazda; j.t += dt; const zo = (j.cel - g.s) / k; j.moc = gl(0, .5, j.t) * gl(0, 9, zo + 2); j.v = min(j.v + dt * 16, j.vm, 4 + max(0, zo) * 1.5); g.vs = j.v; g.vx += (w.x * 2.4 - g.x / k * 1.2 - g.vx) * min(1, dt * 5); const s2 = min(j.cel, g.s + j.v * dt * k / r.krzyw(g.s, g.x, g.y)); g.s = s2; const kn = r.skala(s2); g.x += g.vx * dt * kn; const lim = r.promien(s2) * .4; g.x = cl(g.x, -lim, lim); const yp = min(-r.promien(s2) + (1.75 + .14 * sin(S.t * 5)) * kn, r.y(s2, g.x, true) - 1.5 * kn), yd = max(yp, r.y(s2, g.x) + .05 * kn); g.y += (yd - g.y) * min(1, dt * 7); g.k = kn; g.kier += kat(g.vx * .06 - g.kier) * min(1, dt * 6); c.yaw += kat(0 - c.yaw) * (S.t - c.reka > 1.1 ? min(1, dt * 2.5) : 0); g.skret = cl(g.vx * .3, -1, 1); g.vy = 0; g.ziemia = false; g.plywa = false; g.pchnieta = j.v * .55; g.pod = 1; g.ns = g.nx = 0; g.mokro = 0;
    if (zo < .4 || (w.y < -.4 && j.t > .6)) { S.jazda = null; g.vs = 4; g.radosc = 1; S.poFali = S.t } }
  const bramy = () => { const r = g.ru, L = [r.fale[2], r.fale[3]].filter(q => q.x > -900 && !(S.jazda)); return L };
  function ruch(dt) { if (S.jazda) return jazda(dt); const w = P.we, r = g.ru,""")
z("if (g.sw == G0) { const Z = r.fale[2], dz = g.s - Z.x; pw = G0.pchnij(g, S, dt); if (abs(dz) < 13 && Z.z < .45) pw += 4.2;", "if (g.sw.glowny || g.sw.pchnij) { pw = g.sw.pchnij(g, S, dt); if (abs(g.vs) < .3 && w.y == 0 && pw < 5 && !g.sw.pcha) pw *= .5;")
z("{ const Z = r.fale[2], dz = g.s - Z.x; if (g.sw == G0 && abs(dz) < 7 && Z.z > .5) {", "{ const Z = bramy().find(q => abs(g.s - q.x) < 2.2 / q.y * .5 && q.z > .5 && g.s > q.x - .3 / q.y); if (g.sw.glowny && Z) {")
z("if (wol < .95 && !(S.wyrzut > 0))", "if (wol < (r.fale.some(q => q.z > .3 && abs(s2 - q.x) * q.y < 2.4) ? .95 : .55) && !(S.wyrzut > 0))")
# 5. kamera: podjeżdża przy każdej bramie i na końcu otwartej rury
z("const po = V(), dzw = g.sw == G0 ? min(abs(g.s - G0.sZ - 3), abs(g.s - G0.sW)) / g.k * 1.3 : 99, zo_ = c.zoom * lerp(.62, 1, gl(5, 16, dzw));", "const po = V(), dzw = g.sw.glowny ? min(99, ...[g.ru.fale[2], g.ru.fale[3]].map(q => q.x > -900 && q.z > .3 && !S.jazda ? abs(g.s - q.x - 1.5 * g.k) / g.k * 2.2 : 99)) : 99, zo_ = (S.jazda ? min(4.4, c.zoom * 1.15) : c.zoom) * lerp(.62, 1, gl(3, 10, dzw));")
z("G0.rytm(S, g, dt); mk0?.rytm?.(S, g, dt)", "for (const x of J.lista) x.rytm(S, g, dt); mk0?.rytm?.(S, g, dt); mk1?.rytm?.(S, g, dt)")
# 6. rysowanie: wszystkie duże rury we wspólnych mm, sąsiad tylko blisko ujścia; budowa w tle
od_do("    for (const sw of M ? [G0, M] : [G0]) {", "\n    kamera(dt)", """    const sas = new Map([[G0, G0 == g.sw ? g.s : G0.sKot]]); if (g.sw.glowny || S.przej) for (const q of J.sasiedzi(G0, G0 == g.sw ? g.s : G0.sKot)) sas.set(q.sw, q.s); if (S.przej?.cel?.glowny) sas.set(S.przej.cel, S.przej.s); for (const sw of [...J.lista, mk0, mk1]) if (sw) { const q = sw.korzen; sw.g.position.copy(q.poz).sub(poz).divideScalar(kw); sw.g.quaternion.copy(q.q); sw.g.scale.setScalar(q.skala / kw) } const mik = !!M && kw < .2 * G0.ru.skala(M.w.s); const wM = !g.sw.glowny && !S.przej; for (const x of J.lista) x.g.visible = sas.has(x) && !wM; if (M) { M.g.visible = g.sw == M || !!S.przej && (S.przej.typ != 'p' || !S.przej.cel.glowny) || g.sw == mk1 && g.s < 14 || g.sw.glowny && M.dom == G0 && poz.distanceTo(M.w.pw) < 12 * kw; if (M.g.visible) M.rysuj?.(g, S, { poz, kw }) } if (mk1) { mk1.g.visible = g.sw == mk1 || S.przej?.typ == 'p' && (S.przej.cel == mk1 || S.przej.z == mk1) || g.sw == M && abs(g.s - mk1.w.s) < 14; if (mk1.g.visible) mk1.rysuj?.(g, S, { poz, kw }) }""")
z("if (G0.g.visible) G0.rysuj({ poz, kw, kam: kX, zas: 3.0 / max(W.uGest.value, .01) * .62, mik, g })", "for (const [x, s] of sas) if (x.g.visible) x.rysuj({ poz, kw, kam: kX, zas: 3.0 / max(W.uGest.value, .01) * .62, mik, g, S, s })\n    { const t0 = S.jazda ? 6 : 3.2; let q = 0; if (!wM) for (const [x, s] of sas) q += x.dobuduj(s, t0, x == G0 ? min(62, 2.0 / max(W.uGest.value, .01) + (S.jazda ? 12 : 0)) : 14, x == G0 ? 13 : 14, x == G0 && cos(c.yaw) < 0 && !S.jazda ? -1 : 1); S.buduje = q }")
z("// znaczniki i karty\n    let naj = null, dn = 9;", "// znaczniki i karty\n    let naj = null, dn = S.jazda ? 0 : 9;")
z("k.m.visible = ak; if (!ak) continue;", "k.m.visible = ak && abs(k.s - g.s) < 34 * g.k; if (!k.m.visible) continue;")
# 7. wejścia w zasięgu; przycisk fali i zwieracza zewnętrznego
z("const p = G0 == g.sw ? G0.ramka(q).p.clone() : g.ru.punkt(q.s, q.th, g.ru.R0(q.s, q.th)), d = p.sub", "if (abs(q.s - g.s) > 5 * g.k) continue; const p = G0 == g.sw ? G0.ramka(q).p.clone() : g.ru.punkt(q.s, q.th, g.ru.R0(q.s, q.th)), d = p.sub")
od_do("if (!w && g.sw == mk0 && (g.s < 12", "P.akcja(t); if (P.we.akcja && w)", """if (!w && !g.sw.glowny) { const r = g.ru; if (g.sw == mk1) { if (g.s < 8) { w = { cel: 'wroc' }; t = mk0.m.wroc || 'Wróć do krypty' } else if (g.s > r.L - 16) { w = { cel: 'wyplyn' }; t = 'Wypłyń na powierzchnię' } } else if (g.s < 11 * r.skala(0) || g.s > r.L - (mk0.m.koniec || 14)) { w = { cel: 'wyplyn' }; t = mk0.m.powrot || 'Wypłyń na powierzchnię' } }
      if (!w && g.sw.glowny) { const pr = g.sw.przystanki.find(q => q > g.s + 26 * g.k), wz = g.sw.wsp.zwieracze; if (S.jazda) { w = { stop: 1 }; t = 'Zeskocz z fali' } else if (wz && g.s > wz[1] - 9 && g.s < wz[1] + 2 && J.stan.zew < .5) { w = { zew: 1 }; t = 'Poproś zwieracz zewnętrzny' } else if (pr && S.naFali) { w = { fala: pr }; t = 'Złap falę robaczkową' } }
      if (P.we.akcja && w && (w.fala || w.stop || w.zew)) { P.we.akcja = false; if (w.fala) { S.jazda = { cel: w.fala, t: 0, v: 5, vm: P.dot ? 19 : 22, moc: 0 }; g.radosc = 1 } else if (w.stop) S.jazda = null; else J.stan.prosi = 5; w = null } """)
z("bl.material.uniforms.uA.value = gl(.45, .95, kw / kH)", "bl.material.uniforms.uA.value = (e.rura ? .35 : 1) * gl(.45, .95, kw / kH)")
z("{ let e = null, bd = 26; for (const q of G0.wejscia) { const d", "{ let e = null, bd = 26; for (const q of G0.wejscia) { if (q.zamkniete || abs(q.s - g.s) > 60) continue; const d")
z("{ const p = poz; mapka([p.x, -p.z]) }", "mapka(G0.id == 'wyrostek' ? [poz.x, -poz.z] : naM(G0, g.s));")
z("P.miejsce(nm, g.sw == G0 ? '' : g.sw.m.podpis || '')", "P.miejsce(nm, g.sw.glowny ? '' : g.sw.m.podpis || '')")
# 8. finał
z("P.plywa(g.plywa); if (S.t > 14)", "if (J.stan.final == 1) { J.stan.final = 2; na.koniec?.(); P.koniec?.(J.FINAL, { od: () => skocz(9) }) } P.plywa(g.plywa); if (S.t > 14)")
z("if (S.kolej.length) ustaw(S.kolej.shift()); rysunek(dt)", "rysunek(dt)")
od_do("  postaw(G0, start * G0.ru.L", "P.gotowe();", "  G0.dobuduj(start * G0.ru.L, 1e4, o.reczny ? 40 : 14, 9); postaw(G0, start * G0.ru.L, 0, 0, .5); rytm(1); ustawNastroj(1); const tG = performance.now(); if (!o.reczny) { try { await ren.compileAsync(sc, kam) } catch (e) { } rysunek(.001); await new Promise(r => setTimeout(r, 0)) } ")
od_do("wejdz: id => wejdz(id ==", "zamknij, stan:", """J, G0: () => G0, wejdz: id => { if (id == 'wyplyn') return wejdz({ cel: id }); if (J.przejscia[id]) return przejdz({ ...J.przejscia[id](), do: J.swiaty[J.przejscia[id]().do] }); const w = g.sw.wejscia.find(w => w.id == id); wejdz(w) }, postaw: (id, s, x = 0, k = 0) => { if (J.swiaty[id]) { G0 = J.swiaty[id]; G0.dobuduj(s, 1e4, 40, 14); for (const q of J.sasiedzi(G0, s)) q.sw.dobuduj(q.s, 1e4, 14, 14); postaw(G0, s, x, k) } else { let w; for (const x of J.lista) for (const q of x.wejscia) if (q.cel == id || q.id == id) { w = q; G0 = x } if (w) { G0.sKot = w.s; postaw(mikro(w), s, x, k) } else { let rod = mk0; const e = rod.wejscia.find(q => q.cel == id); postaw(mikro(e, rod), s, x, k) } } rytm(1); ustawNastroj(1); pierwszy = true }, """)
z("dl: g.ru.miarka(g.ru.L)", "dl: g.ru.miarka(g.ru.L), kaw: G0.kawalki.filter(c => c.gotowy).length, otw: J.stan")
open(G+'/podglad/jelita_gra.js', 'w').write(s); print('zmian', nr, len(s))
