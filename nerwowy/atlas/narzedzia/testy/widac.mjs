// CZY PO WYBORZE WIDAĆ TO, CO WYBRANE – każda struktura z listy każdej okolicy. Mierzy się gotowy obraz, a nie same liczby kamery: klatka z wybraną strukturą i ta sama klatka bez niej;
// piksele, które się różnią, to dokładnie to, co z niej naprawdę widać (za kością, za szkłem, pod kartą – wszystko jest już policzone).
//   node narzedzia/testy/widac.mjs KATALOG_STRONY wszystkie|okolica… --ekran tablet|pion|telefon|telefon360|komputer --do WYNIK.jsonl [--zrzuty KATALOG] [--tylko id,id] [--bez okolica,okolica] [--co N]
//   node narzedzia/testy/widac.mjs --lista WYNIK.jsonl [WYNIK2.jsonl …] > lista.md      spis nieudanych wyborów z gotowych wyników (i liczby)
// Wynik dopisuje się okolicami; okolica już zapisana w pliku jest pomijana, więc przerwany przebieg można wznowić. Jedna okolica to jedna świeża strona.
// Wybór: struktura, której ta okolica jest miejscem głównym – jak ze szukania (powloka.pokazNaPostaci); pozostałe z jej listy – jak z listy nazw.
import fs from 'fs';
import { otworz } from '../zrzuty.mjs';
/** ocena jednego wyboru: nazwa usterki albo null */
export function ocena(r) {
  if (r.blad) return 'BŁĄD'; if (r.nic) return 'NIC NIE WYBRANO'; if (r.oko) return null; const krotszy = Math.min(r.pole[2], r.pole[3]), dl = Math.max(r.wg, r.hg), przebieg = r.nerw || r.skora;
  if (r.px < 15) return r.miejsce && r.podpis ? null : 'NIE WIDAĆ'; if (!r.podpis) return 'BRAK PODPISU'; if (r.px < 60 && dl < 24 && !r.miejsce) return 'LEDWO WIDAĆ';
  if (dl < .1 * krotszy && !r.miejsce && !r.maks) return 'ZA MAŁA'; if (!przebieg && r.wPolu < .55 && Math.max(r.w / r.pole[2], r.h / r.pole[3]) < .6) return 'UCIĘTA';                    // długa droga albo opona, która wypełnia ekran od brzegu do brzegu, nie jest ucięta przez pomyłkę
  return null;
}
const ar = process.argv.slice(2);
if (ar[0] === '--lista') { lista(ar.slice(1)); process.exit(0); }
const o = { ekran: 'tablet', co: 1 }; for (const k of ['ekran', 'do', 'zrzuty', 'tylko', 'bez', 'co']) { const i = ar.indexOf('--' + k); if (i >= 0) { o[k] = ar[i + 1]; ar.splice(i, 2); } }
const [strona, ...OK] = ar, gotowe = new Set(o.do && fs.existsSync(o.do) ? fs.readFileSync(o.do, 'utf8').trim().split('\n').filter(Boolean).map(x => JSON.parse(x).okolica) : []); if (o.zrzuty) fs.mkdirSync(o.zrzuty, { recursive: true });
let b = null, lista_ = OK; const wejscie = async () => { const q = await otworz({ ekran: o.ekran, motyw: 'dzien', strona, b }); b = q.b; q.p.setDefaultTimeout(180000); await q.p.evaluate(pomiar); return q; };
if (OK[0] === 'wszystkie') { const q = await wejscie(); lista_ = await q.p.evaluate(() => Object.keys(atlas.D.spis.okolice).filter(k => (atlas.D.spis.okolice[k].st || []).length)); await q.p.context().close(); } const bez = (o.bez || '').split(',');
let ile = 0, zle = 0; for (const okolica of lista_) {
  if (bez.includes(okolica) || gotowe.has(okolica)) continue; let q = await wejscie(); const t0 = Date.now(); let L = await q.p.evaluate(ok => { const a = atlas, q = a.D.spis.okolice[ok], id = [...new Set([...(q.pod || []), ...(q.widoki || []).flatMap(w => w.pod || []), ...(q.st || []).map(n => a.D.spis.st[n].id)])].filter(i => a.znajdz(i)); return id.map(i => { const z = a.znajdz(i); return [i, (z.G || z.L[0]).okolica === ok ? 'szukanie' : 'lista', (z.G || z.L[0]).pl]; }); }, okolica); if (o.tylko) L = L.filter(x => o.tylko.split(',').includes(x[0])); L = L.filter((_, i) => i % +o.co === 0);
  const W = []; for (const [s, droga, pl] of L) { let r; try { r = await q.p.evaluate(([ok, s, d]) => sprawdz(ok, s, d), [okolica, s, droga]); } catch (e) { r = { blad: String(e.message).split('\n')[0].slice(0, 160) }; await q.p.context().close().catch(() => {}); q = await wejscie(); } Object.assign(r, { okolica, s, pl, droga, ekran: o.ekran }); r.zle = ocena(r); W.push(r); ile++; if (r.zle) zle++; if (o.zrzuty && (r.zle || o.tylko)) { await q.p.evaluate(() => klatkaTeraz()); await q.p.screenshot({ path: `${o.zrzuty}/${okolica.slice(2)}-${s}-${o.ekran}.jpg`, type: 'jpeg', quality: 72 }); } if (o.tylko) console.log(JSON.stringify(r)); }
  if (o.do) fs.appendFileSync(o.do, W.map(x => JSON.stringify(x) + '\n').join('')); const Z = W.filter(r => r.zle); console.log(`${okolica} [${o.ekran}] · wyborów ${W.length} · nieudanych ${Z.length} · ${Math.round((Date.now() - t0) / 1000)} s`); if (!o.do) for (const r of Z) console.log('  ' + wiersz(r)); const bl = [...new Set(q.bledy)]; if (bl.length) console.log('  konsola: ' + bl.slice(0, 3).join(' | ')); await q.p.context().close();
}
console.log(`RAZEM wyborów ${ile}, nieudanych ${zle}`); await b.close(); process.exit(zle ? 1 : 0);

function wiersz(r) { return `${r.zle} · ${r.pl} (\`${r.s}\`) · ${r.droga} · ` + (r.blad || (r.okol == null && r.nic ? '' : `${r.okol || 'postać'}/${r.wid || '–'} · widać ${r.px} px, ${r.w}×${r.h} · w polu ${Math.round(100 * r.wPolu)}% · ×${r.zbl} kadru okolicy${r.podpis ? '' : ' · bez podpisu'}`)); }
function lista(P) { const R = [...new Map(P.flatMap(f => fs.readFileSync(f, 'utf8').trim().split('\n').map(x => JSON.parse(x))).map(r => [r.ekran + r.okolica + '|' + r.s, r])).values()].map(r => ({ ...r, zle: ocena(r) })), E = [...new Set(R.map(r => r.ekran))]; for (const e of E) { const T = R.filter(r => r.ekran === e), Z = T.filter(r => r.zle), il = {}; for (const r of Z) il[r.zle] = (il[r.zle] || 0) + 1; console.log(`# ${e}: ${Z.length} nieudanych z ${T.length} wyborów\n\n${Object.entries(il).map(([k, v]) => `- ${k}: ${v}`).join('\n')}\n`); for (const ok of [...new Set(Z.map(r => r.okolica))]) { const q = Z.filter(r => r.okolica === ok); console.log(`\n## ${ok} (${q.length} z ${T.filter(r => r.okolica === ok).length})\n`); for (const r of q) console.log('- ' + wiersz(r)); } console.log(''); } }

/** w przeglądarce: pomiar */
function pomiar() {
  const a = atlas, K = a.K, gl = a.gl, rysuj = a.rysuj; a.bez = K.bezRuchu = true; const pusta = function () { this.sN.wyslij(); this.sB.wyslij(); }; a.rysuj = pusta;                    // w drodze nic się nie rysuje (bez karty graficznej to prawie cały czas próby)
  window.klatkaTeraz = async () => { a.rysuj = rysuj; a.brud = true; a.zadanie(); await czekaj(120); while (a.raf) await czekaj(30); a.rysuj = pusta; };
  const spokoj = async mx => { const t = performance.now(); let n = 0; while (performance.now() - t < mx) { await czekaj(20); const ile = a.diag(); if (!ile.praca && !a.wToku.size && !a.glebia.czeka() && !a.napisy.trzeba && !a.trzymaj) { if (++n > 2) return; } else n = 0; } };
  const obraz = () => { rysuj.call(a); const w = a.plotno.width, h = a.plotno.height, D = new Uint8Array(w * h * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, D); return [D, w, h]; };
  /** piksele, którymi różnią się dwie klatki, poza przyciskami i kartą: ile (px ekranu) i jak rozległe (bez skrajnego 1%) */
  const roznica = ([D, W, H], [E], Zj) => {
    const d = W / K.W, X = new Uint32Array(W), Y = new Uint32Array(H); let n = 0, kon = 0; for (let j = 0; j < H; j++) { const yy = H - 1 - j; for (let i = 0; i < W; i++) { const q = 4 * (j * W + i), r = Math.abs(D[q] - E[q]) + Math.abs(D[q + 1] - E[q + 1]) + Math.abs(D[q + 2] - E[q + 2]); if (r < 30) continue; let z = 0; for (const u of Zj) if (i > u[0] && i < u[2] && yy > u[1] && yy < u[3]) { z = 1; break; } if (z) continue; n++; kon += r; X[i]++; Y[yy]++; } }
    const zak = T => { let s = 0, p = 0, k = T.length - 1; while (p < k && (s += T[p]) < n * .01) p++; s = 0; while (k > p && (s += T[k]) < n * .01) k--; return n ? Math.round((k - p + 1) / d) : 0; }; return { px: Math.round(n / d / d), w: zak(X), h: zak(Y), kontrast: n ? Math.round(kon / n) : 0 };
  };
  window.sprawdz = async (ok, s, droga) => {
    if (a.wyb) await a.wybierz(null, { skad: 'karta' }); const tr = (a.D.spis.okolice[ok] || {}).tryb === 'zmysly' ? 'zmysly' : 'uklad'; if (a.tryb !== tr) a.ustTryb(tr); const w1 = ok === 'o-cala-postac' ? a.D.spis.okolice[ok].widoki[1].id : ((a.D.spis.okolice[ok].widoki || [])[0] || {}).id; a.lec(ok, { czas: 0, widok: w1 }); await spokoj(6000);
    if (droga === 'szukanie') await a.powloka.pokazNaPostaci(s); else await a.wybierz(s, { skad: 'spis' }); await czekaj(60); await spokoj(9000); if (document.querySelector('.ok-ekran, .an-oko, .su')) { a.powloka.oko.zamknij(); return { oko: 1 }; } const y = a.wyb; if (!y) return { nic: 1, okol: a.okol, wid: a.wid }; if (!a.napisy.lista().some(e => e.rodz === 'wybrany')) { await czekaj(450); await spokoj(4000); }                    // podpis bywa o jedno ułożenie spóźniony (dociąga się paczka mięśni)
    const A = obraz(), zN = [], zB = [], wl = new Set(y.L.flatMap(S => [...(S.nry[y.str] || []), ...S.nry.S])), swoje = a.D.E.filter(e => e && a.rola[e.nr] === 1 && a.wz[e.nr] > .35), tu = swoje.length ? swoje : a.D.E.filter(e => e && y.L.some(S => S.p) && a.rola[e.nr] === 2), ps = a.poleS; for (const e of tu) { zN.push([e.nr, a.sN.bierz(e.nr, 0)]); a.sN.ust(e.nr, 0, 0); }
    for (const k of y.bryly) { const B = a.bl.get(k); if (B) for (const q of B.lod) if (q) for (const c of [0, 3]) { zB.push([q.nr, c, a.sB.bierz(q.nr, c)]); a.sB.ust(q.nr, c, 0); } } a.poleS = 0; const B = obraz(); a.poleS = ps; for (const [n, v] of zN) a.sN.ust(n, 0, v); for (const [n, c, v] of zB) a.sB.ust(n, c, v);
    const W = A[1], H = A[2], d = W / K.W, Zj = a.napisy.zajete.map(r => [(r.x) * d, (r.y) * d, (r.x + r.w) * d, (r.y + r.h) * d]), R1 = roznica(A, B, Zj); let R2 = R1;
    // nerw świeci razem z gałęziami: o tym, czy ma dość miejsca na ekranie, decyduje całość; sam musi być choć trochę widoczny
    if (swoje.length && Math.max(R1.w, R1.h) < 90) { const z2 = []; for (const e of a.D.E) if (e && (a.rola[e.nr] === 3 || a.rola[e.nr] === 1)) { z2.push([e.nr, a.sN.bierz(e.nr, 0)]); a.sN.ust(e.nr, 0, 0); } if (z2.length > swoje.length) R2 = roznica(A, obraz(), Zj); for (const [n, v] of z2) a.sN.ust(n, 0, v); }
    const [fw, fh] = K.wolne(), [sx, sy] = K.srodekEkranu(), P = a.punktyPowierzchni ? a.punktyPowierzchni(y) : [], c = [0, 0, 0]; let w = 0; for (const p of P) { K.rzut(p[0], p[1], p[2], c); if (Math.abs(c[0] - sx) < fw / 2 && Math.abs(c[1] - sy) < fh / 2) w++; }
    return { okol: a.okol, wid: a.sk ? a.wid : null, ...R1, wg: R2.w, hg: R2.h, podpis: a.napisy.lista().filter(e => e.rodz === 'wybrany').length, nazw: a.napisy.lista().length, wPolu: P.length ? +(w / P.length).toFixed(2) : 1, zbl: +(K.m / a.okM).toFixed(2), m: +K.m.toFixed(1), maks: K.lnS > K.granice()[1] - .02 || undefined, nerw: swoje.length || undefined, bryl: [...y.bryly].filter(k => a.bl.has(k)).length, miejsce: y.L.every(S => S.p) && !swoje.length || undefined, skora: (y.pola && y.pola.length) || undefined, zasl: a.zaslon ? a.zaslon.size : 0, pole: [sx - fw / 2, sy - fh / 2, fw, fh].map(Math.round), tr: Math.round(a.trKl / 1000), pol: a.wywolan };
  };
}
