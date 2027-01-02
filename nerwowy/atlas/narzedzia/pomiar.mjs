// Pomiar gotowej strony w przeglądarce (bez karty graficznej): trójkąty, polecenia rysowania i liczba napisów na okolicę, błędy w konsoli i nieudane żądania.
//   node narzedzia/pomiar.mjs KATALOG_STRONY wynik.json [--ekrany tablet,telefon] [--zrzuty przedrostek]
import fs from 'fs'; import { otworz } from './zrzuty.mjs';
const [strona, wy, ...r] = process.argv.slice(2), opc = n => (r.includes('--' + n) ? r[r.indexOf('--' + n) + 1] : null), W = { bledy: [] };
for (const ekran of (opc('ekrany') || 'tablet,telefon').split(',')) {
  const { b, p, bledy, start } = await otworz({ ekran, motyw: opc('motyw') || 'dzien', strona }); p.on('requestfailed', q => bledy.push('żądanie: ' + q.url().split('/').pop())); W[ekran] = { start }; const ok = await p.evaluate(() => (window.a ? Object.keys(a.D.spis.okolice) : [])).catch(() => []); if (ok.length) await p.evaluate(() => { a.bez = a.K.bezRuchu = true; });
  for (const o of ok) { await p.evaluate(async o => { await a.wybierz(null); a.lec(o === 'o-cala-postac' ? 'calosc' : o); await cisza(); }, o); W[ekran][o] = await p.evaluate(() => { const d = a.diag(); return { tr: d.trojkatyKlatki, wyw: d.wywolan, nap: a.napisy.lista().length }; }); if (opc('zrzuty')) await p.screenshot({ path: `${opc('zrzuty')}-${ekran}-${o}.png` }); }
  W.bledy.push(...new Set(bledy)); await b.close(); fs.writeFileSync(wy, JSON.stringify(W, null, 1)); console.log(ekran + ':', ok.length, 'okolic, pierwsze otwarcie', start, 'ms,', bledy.length ? bledy.length + ' błędów' : 'bez błędów');
}
