// Wybór ze spisu i zamknięcie karty krzyżykiem w każdym widoku okolicy, dla wszystkich struktur z podpisów. Wybór nie może wyprowadzić kamery poza małą okolicę,
// a po krzyżyku zostajemy w tej samej okolicy i w kadrze sprzed wyboru; w dużej okolicy sprawdza się tylko, czy zostajemy w niej, i wypisuje przybliżenia (do porównania przed zmianą i po niej).
//   node narzedzia/testy/wybor.mjs KATALOG_STRONY okolica [okolica …] [--ekran tablet|pion|telefon|komputer] [--co N]      --co N: co N-ta struktura
import { otworz } from '../zrzuty.mjs';
const ar = process.argv.slice(2), o = { ekran: 'tablet', co: 1 }; for (const k of ['ekran', 'co']) { const i = ar.indexOf('--' + k); if (i >= 0) { o[k] = ar[i + 1]; ar.splice(i, 2); } }
const [strona, ...OK] = ar, { b, p, bledy } = await otworz({ ekran: o.ekran, motyw: 'dzien', strona }); let zle = 0; p.setDefaultTimeout(1800000);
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
