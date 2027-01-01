// Wybór ze spisu i zamknięcie karty krzyżykiem w każdym widoku okolicy, dla wszystkich struktur z podpisów. Wybór nie może wyprowadzić kamery poza małą okolicę,
// a po krzyżyku zostajemy w tej samej okolicy i w kadrze sprzed wyboru; w dużej okolicy sprawdza się tylko, czy zostajemy w niej, i wypisuje przybliżenia (do porównania przed zmianą i po niej).
//   node narzedzia/testy/wybor.mjs KATALOG_STRONY okolica [okolica …] [--ekran tablet|pion|telefon|komputer] [--co N]      --co N: co N-ta struktura
//   … --droga szukanie|lista|obie [--co N] [--od i] [--zrzuty KATALOG] [--tylko id,id]      wybór ze szukania (na zmianę: z całej postaci i z okolicy) i z listy nazw okolicy; zamiast okolic można podać „wszystkie”
// Tu po każdym wyborze sprawdza się, CZY STRUKTURĘ WIDAĆ: punkty jej powierzchni (nerwu, pola na przekroju, miejsca) w wolnym polu ekranu – poza tytułem, paskiem i kartą – i czy nic ich nie zasłania.
// PUSTY EKRAN – nic na ekranie; NIE WIDAĆ – ekran nie jest pusty, ale wybranej struktury nie ma w kadrze; ZASŁONIĘTA – w kadrze jest, ale za innymi bryłami; „drobna” – ma do 18 px, choć kamera mogłaby podejść (sama informacja, nie liczy się jako błąd).
import { otworz } from '../zrzuty.mjs';
const ar = process.argv.slice(2), o = { ekran: 'tablet', co: 1 }; for (const k of ['ekran', 'co', 'droga', 'od', 'zrzuty', 'tylko']) { const i = ar.indexOf('--' + k); if (i >= 0) { o[k] = ar[i + 1]; ar.splice(i, 2); } }
const [strona, ...OK] = ar, { b, p, bledy } = await otworz({ ekran: o.ekran, motyw: 'dzien', strona }); let zle = 0; p.setDefaultTimeout(1800000);
if (o.droga) { await drogi(); process.exit(zle ? 1 : 0); }
/** wybór ze szukania i z listy: wejście jak w powłoce (przejdz, pokazNaPostaci), potem pomiar widoczności */
async function drogi() {
  p.setDefaultTimeout(240000); const g = await b.newPage({ viewport: { width: 400, height: 300 } }); let ile = 0, okolic = 0; const LICZ = {};
  await p.evaluate(() => {
    const a = window.atlas, K = a.K; a.bez = K.bezRuchu = true;
    /** punkty wybranej struktury na ekranie: ile w wolnym polu, ile z nich naprawdę widać */
    window.widacWybor = () => {
      const y = a.wyb; if (!y) return null; const [fw, fh] = K.wolne(), [sx, sy] = K.srodekEkranu(), w = q => Math.abs(q[0] - sx) <= fw / 2 && Math.abs(q[1] - sy) <= fh / 2, r = [0, 0, 0], W = { punkty: 0, wKadrze: 0, widac: 0, x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9, pole: [sx - fw / 2, sy - fh / 2, fw, fh].map(Math.round) };
      const licz = (x, z, u, sprawdz) => { K.rzut(x, z, u, r); if (r[2] <= 1) return; W.punkty++; if (r[0] < W.x0) W.x0 = r[0]; if (r[0] > W.x1) W.x1 = r[0]; if (r[1] < W.y0) W.y0 = r[1]; if (r[1] > W.y1) W.y1 = r[1]; if (!w(r)) return; W.wKadrze++; if (sprawdz === true || sprawdz(r[0], r[1])) W.widac++; };
      const B = [...y.bryly].map(k => a.bl.get(k)).filter(B => B && (B.kp > .3 || B.kd > .12 || (B.wid && B.kpC > .5))), nasza = (px, py) => { const h = a.trafBryle(px, py, true); return !h || y.bryly.has(h.k) || h.kp < .5; }, naBryle = Math.max(8, Math.ceil(240 / Math.max(1, B.length)));
      for (const b of B) { const ob = a.lodDla(b); if (!ob) continue; const P = ob.pak.poz, d = b.o3, [v0, n] = ob.w, I = ob.pak.idx, [t0, tn] = ob.t, kr = Math.max(1, Math.floor(n / naBryle)), ktr = 3 * Math.max(1, Math.floor(tn / 3 / naBryle));
        // pole na przekroju (płaska łatka): punkty ze środków trójkątów – wierzchołki leżą na jego obrysie, gdzie promień trafia w sąsiednie pole i drobna łatka (spoidło białe) wychodziła na „zasłoniętą”
        const pkt = []; if (b.wid) for (let i = t0; i < t0 + tn; i += ktr) pkt.push([0, 1, 2].map(j => (P[3 * I[i] + j] + P[3 * I[i + 1] + j] + P[3 * I[i + 2] + j]) / 3 + d[j])); else for (let i = v0; i < v0 + n; i += kr) pkt.push([P[3 * i] + d[0], P[3 * i + 1] + d[1], P[3 * i + 2] + d[2]]);
        for (const X of pkt) { if (a.tnie && !b.wid && !b.cale) { const T = a.prze.uni.uTnij; if (T[0] * X[0] + T[1] * X[1] + T[2] * X[2] + T[3] > 0) continue; } licz(...X, nasza); } }
      // nerwy-rurki: punkty osi w kadrze; rura za kością prześwieca, więc zasłonięcia się nie liczy, ale nerw schowany przez widok (wz) – tak
      const wK = W.wKadrze, wW = W.widac; for (const S of y.L) { for (const n of [...((S.nry || {})[y.str] || []), ...((S.nry || {}).S || [])]) { const e = a.D.E[n]; if (!e || a.wz[n] < .35 || !e.o) continue; const O = e.o, kr = Math.max(1, Math.floor(O.n / 12)); for (let i = 0; i < O.n; i += kr) licz(O.P[3 * i], O.P[3 * i + 1], O.P[3 * i + 2], true); } if (S.p) { const q = a.punktMiejsca(S, y.str); licz(q[0], q[1], q[2], true); } }
      // nerw przechodzący (wyborTu=1: pień poza okolicą, kadr z wKadrzeOkolicy): w kadrze są tylko jego gałęzie, wyróżnione razem z nim (rola 1 albo 3) – liczy się ich widoczność
      const tu = a.sk && a.okolicaTeraz(); if (!W.wKadrze && tu && tu.wyborTu) for (const e of a.D.E) { if (!e || (a.rola[e.nr] !== 1 && a.rola[e.nr] !== 3) || a.wz[e.nr] < .35 || !e.o) continue; const O = e.o, kr = Math.max(1, Math.floor(O.n / 12)); for (let i = 0; i < O.n; i += kr) licz(O.P[3 * i], O.P[3 * i + 1], O.P[3 * i + 2], true); }
      W.nerwy = [W.wKadrze - wK, W.widac - wW];
      if (y.pola && y.pola.length && !W.punkty) { W.punkty = W.wKadrze = W.widac = 1; W.x0 = W.y0 = 0; W.x1 = W.y1 = 100; }                    // samo pole skóry: rysuje się na całym ciele
      return { ...W, okol: a.okol, wid: a.wid, m: +K.m.toFixed(2), okM: +a.okM.toFixed(2), maks: K.m >= a.okM * 1.14 * 1.6 };
    };
  });
  const O = OK[0] === 'wszystkie' ? await p.evaluate(() => Object.keys(atlas.D.spis.okolice).filter(k => k !== 'o-cala-postac' && (atlas.D.spis.okolice[k].st || []).length)) : OK;
  for (const okolica of O) {
    const Z = await p.evaluate(([ok, dr]) => { const a = atlas, q = a.D.spis.okolice[ok]; if (!q) return null; const id = [...new Set((q.st || []).map(n => a.D.spis.st[n].id))].filter(i => { const z = a.znajdz(i); return z && (z.G || z.L[0]).okolica === ok; }), gr = [...a.D.grupy.values()].filter(G => G.okolica === ok).map(G => G.id), pod = [...new Set([...(q.pod || []), ...(q.widoki || []).flatMap(w => w.pod || [])])].filter(i => a.znajdz(i)); return { szukanie: dr === 'lista' ? [] : [...new Set([...gr, ...id])], lista: dr === 'szukanie' ? [] : pod }; }, [okolica, o.droga]); if (!Z) { console.log(okolica + ': nie ma takiej okolicy'); zle++; continue; } if (o.tylko) for (const k of ['szukanie', 'lista']) Z[k] = Z[k].filter(i => o.tylko.split(',').includes(i));
    okolic++; const U = [], D = []; let n = 0; const t0 = Date.now();
    for (const dr of ['szukanie', 'lista']) for (let i = +(o.od || 0) % Math.max(1, +o.co); i < Z[dr].length; i += +o.co) {
      const s = Z[dr][i], zPostaci = dr === 'szukanie' && (i / +o.co | 0) % 2 === 1; let r; n++;
      try { r = await p.evaluate(async ([ok, s, dr, zPostaci]) => { const a = atlas; if (a.wyb) await a.wybierz(null, { skad: 'karta' }); a.ustTryb((a.D.spis.okolice[ok] || {}).tryb === 'zmysly' ? 'zmysly' : 'uklad'); if (zPostaci) a.lec('calosc', { czas: 0 }); else a.lec(ok, { czas: 0 }); await cisza(5000); if (dr === 'szukanie') await a.powloka.przejdz({ id: s }); else await a.wybierz(s, { skad: 'spis' }); await czekaj(60); for (let i = 0; i < 200 && !a.wyb; i++) await czekaj(150); await cisza(12000); await czekaj(80); return widacWybor(); }, [okolica, s, dr, zPostaci]); } catch (e) { U.push(`${dr} · ${s}: ${String(e.message).split('\n')[0].slice(0, 160)}`); continue; }
      const gdzie = `${dr}${zPostaci ? ' z postaci' : ''} · ${s}`; if (!r) { if (await p.evaluate(() => !!document.querySelector('.ok-ekran, .an-oko, .su'))) continue; U.push(`${gdzie}: nic nie wybrano`); LICZ.bez = (LICZ.bez || 0) + 1; continue; }
      let co = null; const d = Math.max(r.x1 - r.x0, r.y1 - r.y0); if (!r.widac) { const jpg = (await p.screenshot({ type: 'jpeg', quality: 70, clip: { x: Math.max(0, r.pole[0]), y: Math.max(0, r.pole[1]), width: r.pole[2], height: r.pole[3] } })).toString('base64'), pelne = await g.evaluate(async z => { const i = new Image(); i.src = 'data:image/jpeg;base64,' + z; await i.decode(); const c = document.createElement('canvas'); c.width = 80; c.height = 50; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 80, 50); const d = x.getImageData(0, 0, 80, 50).data; let n = 0; for (let y = 0; y < 50; y++) for (let k = 1; k < 80; k++) { const p = (y * 80 + k) * 4; if (Math.abs(d[p] - d[p - 4]) + Math.abs(d[p + 1] - d[p - 3]) + Math.abs(d[p + 2] - d[p - 2]) > 24) n++; } return n / 4000; }, jpg); co = pelne < .012 ? 'PUSTY EKRAN' : r.wKadrze ? 'ZASŁONIĘTA' : 'NIE WIDAĆ'; } else if (!r.nerwy[1] && r.wKadrze >= 12 && r.widac / r.wKadrze < .06) co = 'ZASŁONIĘTA'; else if (!r.nerwy[0] && r.punkty > 3 && d < 18 && !r.maks) co = 'drobna';
      if (co) { LICZ[co] = (LICZ[co] || 0) + 1; (co === 'drobna' ? D : U).push(`${co} · ${gdzie} · ${r.okol || 'postać'}/${r.wid || '–'} · widać ${r.widac} z ${r.wKadrze} w kadrze, z ${r.punkty}, na ekranie ${Math.round(r.x1 - r.x0)} × ${Math.round(r.y1 - r.y0)} px · ×${r.m} (okolica ×${r.okM})`); if (o.zrzuty) await p.screenshot({ path: `${o.zrzuty}/${okolica}-${dr}-${s}.jpg`, type: 'jpeg', quality: 70 }); }
    }
    ile += n; zle += U.length; console.log(`${okolica} [${o.ekran}] · wyborów ${n} (szukanie ${Math.ceil(Math.max(0, Z.szukanie.length - (+(o.od || 0) % +o.co)) / +o.co)}, lista ${Math.ceil(Math.max(0, Z.lista.length - (+(o.od || 0) % +o.co)) / +o.co)}) · uwag ${U.length} · ${Math.round((Date.now() - t0) / 1000)} s`); for (const u of U) console.log('  ŹLE ' + u); for (const u of D) console.log('  ' + u);
  }
  if (bledy.length) { console.log('konsola:', [...new Set(bledy)].slice(0, 5)); zle++; } console.log(`RAZEM okolic ${okolic}, wyborów ${ile}, uwag ${zle} ${JSON.stringify(LICZ)}`); await b.close();
}
for (const okolica of OK) {
  const w = await p.evaluate(async ([ok, co]) => {
    const a = window.atlas, K = a.K, cz = ms => new Promise(r => setTimeout(r, ms)), stoi = async () => { await cz(60); for (let i = 0; i < 200 && (K.leci() || a.trzymaj); i++) await cz(40); await cz(40); }, U = [], M = []; a.bez = K.bezRuchu = true;
    const wejdz = async w => { if (a.wyb) await a.wybierz(null, { skad: 'karta' }); a.ustTryb((a.D.spis.okolice[ok] || {}).tryb === 'zmysly' ? 'zmysly' : 'uklad'); a.lec(ok, { czas: 0, widok: w }); await stoi(); }; await wejdz(); await cz(2500); await wejdz(); const q = a.okolicaTeraz(); if (!q) return { U: ['nie weszło w okolicę'], M, n: 0 };
    let n = 0, nr = 0, tr = [0, '']; const W = a.widokiOkolicy().length ? a.widokiOkolicy() : [{ id: null, pod: q.pod }];
    for (const w of W) for (const s of (w.pod || q.pod || []).filter(x => { const z = a.znajdz(x); return z && z.L.some(S => a.sk.has(S.klucz)); })) {
      if (nr++ % co) continue; await wejdz(w.id); const z = [...K.cel, K.m], mala = a.malaOkolica && a.malaOkolica(), okM = a.okM, gdzie = `${w.id || 'okolica'} · ${s}`; if (!await a.wybierz(s, { skad: 'spis' })) { U.push(`${gdzie}: nie da się wybrać`); continue; } await stoi(); await cz(120); n++;
      const po = a.okol, m = K.m; M.push([gdzie, +(m / okM).toFixed(2)]); const t = a.diag ? a.diag().trojkatyKlatki : 0; if (t > tr[0]) tr = [t, gdzie]; if (po !== ok) { U.push(`${gdzie}: po wyborze ${po}`); continue; } if (mala && m < a.okM * .74) U.push(`${gdzie}: kadr za daleko, ${(m / a.okM).toFixed(2)} skali okolicy`);
      const wid = a.wid, x = document.querySelector('.an-karta .an-zamknij'); if (!x) { U.push(`${gdzie}: brak krzyżyka`); continue; } x.click(); await stoi(); await cz(150); if (a.okol !== ok) { U.push(`${gdzie}: po krzyżyku ${a.okol}`); continue; } if (a.wyb) U.push(`${gdzie}: karta się nie zamknęła`);
      if (mala && wid === w.id) { const d = Math.hypot(K.cel[0] - z[0], K.cel[1] - z[1], K.cel[2] - z[2]); if (d > mala * .02 || Math.abs(K.m / z[3] - 1) > .03) U.push(`${gdzie}: po krzyżyku inny kadr (${d.toFixed(1)} mm obok, ${(K.m / z[3]).toFixed(2)} przybliżenia)`); }
    }
    return { U, M, n, tr, mala: a.malaOkolica ? a.malaOkolica() : null };
  }, [okolica, +o.co]);
  const m = w.M.map(x => x[1]).sort((a, b) => a - b); console.log(`${okolica} [${o.ekran}] · ${w.mala ? `mała, kadr ${w.mala} mm` : 'duża'} · sprawdzone ${w.n} · skala po wyborze do skali okolicy: ${m[0]} … ${m[m.length - 1]}, środek ${m[m.length >> 1]} · najwięcej trójkątów ${w.tr ? Math.round(w.tr[0] / 1000) + ' tys. (' + w.tr[1] + ')' : '–'}`); for (const u of w.U) console.log('  ŹLE ' + u); zle += w.U.length;
}
if (bledy.length) { console.log('konsola:', [...new Set(bledy)].slice(0, 5)); zle++; } console.log(zle ? `uwag: ${zle}` : 'bez uwag, konsola czysta'); await b.close(); process.exit(zle ? 1 : 0);
