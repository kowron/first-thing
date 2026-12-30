// Próba „Pomiaru płynności”: prawdziwe dotknięcia na czterech ekranach. Pomiar przechodzi do końca, wynik ma wszystkie miejsca, kopiowanie działa
// (także gdy przeglądarka odmawia), atlas po pomiarze działa jak przedtem, „Przerwij” działa, konsola jest czysta, nic nie wychodzi na zewnątrz.
//   node narzedzia/testy/miernik.mjs [tablet pion telefon komputer] [--strona KATALOG]     (kilka minut na ekran – puść w tle)
// Bez --strona buduje stronę do katalogu roboczego (zbuduj.py strona --do …). Liczby z przeglądarki bez karty graficznej nie mówią nic o tablecie.
// Próba daje pomiarowi więcej czasu niż dwie minuty, żeby bez karty graficznej zmierzył wszystkie miejsca; POMIAR_CZAS=1 – zwykły limit.
import fs from 'fs'; import path from 'path'; import { spawn, execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
import { otworz, EK } from '../zrzuty.mjs';

const D = path.dirname(fileURLToPath(import.meta.url)), KAT = (process.env.ATLAS_SCRATCH || '/tmp/claude-0/s/560123589124/scratchpad') + '/miernik';
const ar = process.argv.slice(2), i = ar.indexOf('--strona'), gotowa = i >= 0 ? ar.splice(i, 2)[1] : null, ekrany = ar.length ? ar : ['tablet', 'pion', 'telefon', 'komputer'], strona = gotowa || KAT + '/strona', prawdziwyCzas = !!process.env.POMIAR_CZAS;
fs.mkdirSync(KAT, { recursive: true }); if (!gotowa) execFileSync('python3', [path.join(D, '../zbuduj.py'), 'strona', '--do', strona], { stdio: 'ignore' });
const port = 8700 + Math.floor(Math.random() * 900), serwer = spawn('node', [path.join(D, 'serwer.mjs'), strona, String(port)], { stdio: 'ignore' }), ADRES = `http://127.0.0.1:${port}/`; process.on('exit', () => serwer.kill()); for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => process.exit(1)); await new Promise(r => setTimeout(r, 700));
let zle = 0; const sprawdz = (ok, co) => { if (!ok) zle++; console.log(`  ${ok ? 'ok ' : 'ŹLE'} ${co}`); };

for (const ekran of ekrany) {
  console.log(`\n=== ${ekran} ${EK[ekran][0]}×${EK[ekran][1]} ===`); const { b, p, bledy } = await otworz({ ekran, strona: ADRES, wejscie: 0 }), dot = ekran !== 'komputer', obce = [];
  p.on('request', r => { if (!/^(data|blob):/.test(r.url()) && !r.url().startsWith(ADRES)) obce.push(r.url()); if (r.method() !== 'GET') obce.push(r.method() + ' ' + r.url()); });
  await p.context().grantPermissions(['clipboard-read', 'clipboard-write'], { origin: ADRES.slice(0, -1) });
  /** dotknięcie (albo kliknięcie) tego, co widać pod selektorem i tekstem */
  const dotknij = async (sel, tekst) => { const q = await p.evaluate(([s, t]) => { const e = [...document.querySelectorAll(s)].find(x => (!t || x.innerText.replace(/\s+/g, ' ').trim().startsWith(t)) && x.getBoundingClientRect().width && !x.closest('[hidden]')); if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(), c = [r.left + r.width / 2, r.top + r.height / 2], g = document.elementFromPoint(...c); return { c, zakryty: !(g === e || e.contains(g)) }; }, [sel, tekst]); if (!q || q.zakryty) return false; if (dot) await p.touchscreen.tap(...q.c); else await p.mouse.click(...q.c); return true; };
  const stan = () => p.evaluate(() => ({ tryb: a.tryb, okol: a.okol && a.sk ? a.okol : null, wyb: !!a.wyb, m: a.K.m, warstwy: [...document.querySelectorAll('.an-warstwa, .an-pom, .an-pom-wyniki')].filter(e => !e.hidden && e.getBoundingClientRect().width).map(e => e.className), spi: !!a.spi, przycisk: !!document.querySelector('.an-pom-wejscie') && !document.querySelector('.an-pom-wejscie').hidden, pamiec: localStorage.length + sessionStorage.length + document.cookie.length, v: Math.abs(a.K.v.az) }));
  const zwykly = async (kiedy) => { await p.waitForTimeout(700); await p.waitForFunction(() => !a.diag().praca && !a.wToku.size, null, { timeout: 90000 }).catch(() => {}); const s = await stan(); sprawdz(s.tryb === 'uklad' && !s.okol && !s.wyb && s.m < 1.15 && !s.warstwy.length && !s.spi && s.przycisk && !s.v, `${kiedy}: ekran startowy w zwykłym stanie ${JSON.stringify(s)}`); };

  await p.waitForTimeout(600); await p.screenshot({ path: `${KAT}/${ekran}-1-start.png` });
  await zwykly('przed pomiarem'); sprawdz(!(await p.evaluate(() => performance.getEntriesByType('resource').some(r => /pomiar\.(js|css)/.test(r.name)))), 'przed dotknięciem moduł pomiaru nie jest pobrany'); sprawdz(await dotknij('.an-pom-wejscie'), 'przycisk „Pomiar płynności” daje się dotknąć');
  // „Przerwij” zaraz po starcie; potem (moduł już jest) próba daje sobie dużo czasu, bo bez karty graficznej w dwie minuty nie zdążyłaby zmierzyć wszystkiego
  await p.waitForSelector('.an-pom-przerwij', { timeout: 20000 }); sprawdz(await dotknij('.an-pom-przerwij'), '„Przerwij” daje się dotknąć zaraz po starcie'); await p.waitForTimeout(1500); await zwykly('po przerwaniu na początku');
  if (!prawdziwyCzas) await p.evaluate(() => { AtlasPomiar.CZAS.budzet = 9e5; }); const t0 = Date.now(); sprawdz(await dotknij('.an-pom-wejscie'), 'pomiar rusza od nowa');
  let co = '', zrzut = 0; for (;;) { const s = await p.evaluate(() => ({ co: document.querySelector('.an-pom-co')?.textContent, koniec: !!document.querySelector('.an-pom-wyniki'), pom: !!document.querySelector('.an-pom') })); if (s.koniec) break; if (s.co && s.co !== co) { co = s.co; console.log(`     ${((Date.now() - t0) / 1000).toFixed(0).padStart(3)} s  ${co}`); } if (!zrzut && /^2 z/.test(co)) { zrzut = 1; await p.screenshot({ path: `${KAT}/${ekran}-2-trwa.png` }); } if ((!s.pom && Date.now() - t0 > 5000) || Date.now() - t0 > 900000) break; await p.waitForTimeout(1000); }
  const trwalo = (Date.now() - t0) / 1000; console.log(`     pomiar trwał ${trwalo.toFixed(0)} s`);
  const w = await p.evaluate(() => { const k = a.powloka.plynnosc.akt; return k && { tekst: document.querySelector('.an-pom-pole')?.value, W: k.wyniki, wiersze: document.querySelectorAll('.an-pom-tab tbody tr').length, szer: [document.querySelector('.an-pom-wyniki')?.scrollWidth, innerWidth] }; });
  sprawdz(!!w && !!w.tekst, 'jest ekran wyniku'); if (w && w.tekst) {
    console.log(w.tekst.split('\n').map(x => '     | ' + x).join('\n')); const L = w.tekst.split('\n');
    sprawdz(L.length === 12 && L[0].startsWith('Pomiar płynności; wydanie atlasu ') && L.slice(1).every((x, n) => x.startsWith(`${n + 1}. `)) && w.wiersze === 11, 'linia o urządzeniu i 11 miejsc, w tabeli i w bloku tekstu');
    sprawdz(w.W.every(x => prawdziwyCzas && x.brak === 'zabrakło czasu' || x.kl > 0 && !x.brak && !x.blad), 'każde miejsce zmierzone'); const puste = w.W.filter(x => x.rysunkow != null && x.rysunkow < .6 * x.klatek); sprawdz(!puste.length, 'w ruchu obraz naprawdę się przerysowywał' + (puste.length ? ': ' + puste.map(x => `${x.n} ${x.rysunkow}/${x.klatek}`).join(', ') : ''));
    console.log('     rysunki/klatki: ' + w.W.map(x => `${x.rysunkow ?? '–'}/${x.klatek}`).join(' ')); sprawdz(w.szer[0] <= w.szer[1], 'wynik nie wystaje w bok'); await p.screenshot({ path: `${KAT}/${ekran}-3-wynik.png` });
    sprawdz(await dotknij('.an-pom-kopiuj'), '„Kopiuj wynik” daje się dotknąć'); await p.waitForTimeout(300); const sch = await p.evaluate(() => navigator.clipboard.readText().catch(() => null)); sprawdz(sch === w.tekst, 'w schowku jest cały blok tekstu');
    await p.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new Error('odmowa')); document.execCommand = () => false; document.querySelector('.an-pom-mowi').textContent = ''; }); await dotknij('.an-pom-kopiuj'); await p.waitForTimeout(300);
    const od = await p.evaluate(() => { const e = document.querySelector('.an-pom-pole'); return { z: e.value.slice(e.selectionStart, e.selectionEnd) === e.value, m: document.querySelector('.an-pom-mowi').textContent, us: getComputedStyle(e).userSelect }; }); sprawdz(od.z && od.us === 'text' && /zaznaczony/.test(od.m), 'gdy przeglądarka odmówi schowka, tekst jest zaznaczony w polu'); await p.screenshot({ path: `${KAT}/${ekran}-4-zaznaczone.png` });
    sprawdz(await dotknij('.an-pom-zamknij'), '„Zamknij” daje się dotknąć'); await zwykly('po pomiarze');
  }
  // atlas działa jak przedtem: szukanie → splot ramienny → wstecz, obrót palcem
  await dotknij('.an-gora button[aria-label^="Szukaj"]'); await p.waitForTimeout(600); sprawdz(await dotknij('.an-okno .an-wynik', 'Splot ramienny'), 'spis się otwiera'); await p.waitForTimeout(2500); let s = await stan(); sprawdz(s.okol === 'o-splot-ramienny' && !s.przycisk, `po pomiarze wejście w okolicę działa, przycisk tam znika (${s.okol})`);
  await dotknij('.an-gora button[aria-label="Wróć"]'); await p.waitForTimeout(1500); await zwykly('po wyjściu z okolicy');
  const az = () => p.evaluate(() => a.K.az), a0 = await az(), [W, H] = EK[ekran]; await p.mouse.move(W * .42, H * .5); await p.mouse.down(); for (let k = 1; k <= 6; k++) await p.mouse.move(W * .42 + k * 18, H * .5); await p.mouse.up(); await p.waitForTimeout(1200); sprawdz(Math.abs(await az() - a0) > 3, 'przeciągnięcie obraca postać'); await p.evaluate(() => a.lec('calosc', 0)); await p.waitForTimeout(500);
  // „Przerwij” w różnych rodzajach miejsc (oko, ucho, schemat) – na skróconej liście, żeby nie czekać za każdym razem na ciężkie okolice
  const gdzie = { tablet: ['okolica', 'oko'], pion: ['ucho'], telefon: ['schemat'], komputer: ['oko', 'schemat'] }[ekran] || ['okolica'];
  for (const typ of gdzie) {
    await p.evaluate(typ => { const S = AtlasPomiar.STACJE; S.pelne ||= [...S]; S.splice(0, S.length, S.pelne.filter(s => s.typ === typ).pop(), S.pelne[0]); }, typ);
    sprawdz(await dotknij('.an-pom-wejscie'), `pomiar rusza (najpierw: ${typ})`); const t1 = Date.now(); for (;;) { const c = await p.evaluate(() => document.querySelector('.an-pom-co')?.textContent || ''); if (c.startsWith('1 z') || Date.now() - t1 > 60000) break; await p.waitForTimeout(100); }
    await p.waitForTimeout(typ === 'okolica' ? 600 : 1800); sprawdz(await dotknij('.an-pom-przerwij'), `„Przerwij” w miejscu rodzaju „${typ}” daje się dotknąć`); await p.waitForTimeout(6000); await zwykly(`po przerwaniu (${typ})`);
  }
  await p.keyboard.press('Escape'); await p.waitForTimeout(300); if (await dotknij('.an-pom-wejscie')) { await p.waitForTimeout(900); await p.keyboard.press('Escape'); await p.waitForTimeout(1500); await zwykly('po przerwaniu klawiszem Escape'); }
  const d = await p.evaluate(() => a.diag()); sprawdz(d.klatek > 0, 'atlas rysuje'); await p.screenshot({ path: `${KAT}/${ekran}-5-po.png` });
  sprawdz(!obce.length, 'żadnych żądań na zewnątrz' + (obce.length ? ': ' + obce.slice(0, 4).join(' ') : '')); const B = bledy.filter(x => !/Multiple instances of Three\.js|KHR_parallel_shader_compile/.test(x));          // dwa znane ostrzeżenia biblioteki (oko i ucho mają własne kopie; przeglądarka bez karty)
  sprawdz(!B.length, 'konsola czysta' + (B.length ? ': ' + [...new Set(B)].slice(0, 6).join(' | ') : '')); await b.close();
}
console.log(zle ? `\nNIE PRZESZŁO: ${zle}` : '\nwszystko przeszło'); process.exit(zle ? 1 : 0);
