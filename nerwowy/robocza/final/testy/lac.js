// próby działania: wstecz, klawiatura, wznowienie, szufladka, szukanie, dopasowanie wszystkich nazw, Baza bez zmian
const { chromium, URL, O, siew } = require('./a.js');
const assert = (n, w) => console.log(w ? 'ok  ' : 'ŹLE ', n);
const wg = () => { const q = document.querySelector('.lac-okno .lac-q'); const t = q.childNodes[0].textContent.replace(/\u00a0/g, ' '); for (const w of NERWOWY_LACINA.worlds) for (const s of w.sections) for (const i of s.items) if (i.pl === t || i.la === t) return i; };
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 1280, height: 800 }, hasTouch: true, isMobile: true }); let p = await c.newPage();
  const err = []; const pod = p => { p.on('pageerror', e => err.push(e.stack.slice(0, 400))); p.on('console', m => m.type() === 'error' && err.push(m.text())); }; pod(p);
  await p.goto(URL); await p.evaluate(siew); await p.reload();
  // 1. wstecz przy otwartym pytaniu w Bazie
  await p.tap('.otworz'); await p.waitForTimeout(400); await p.tap('#z-lacina'); await p.waitForTimeout(300);
  await p.evaluate(() => scrollTo(0, 120)); await p.tap('.lac-start'); await p.waitForTimeout(300); await p.goBack(); await p.waitForTimeout(400);
  assert('wstecz zamyka ćwiczenie, zostaje Łacina', await p.evaluate(() => !document.querySelector('.lac-okno') && !document.querySelector('#p-lacina').hidden && document.querySelector('#p-baza').hidden && scrollY === 120));
  await p.tap('.lac-start'); await p.waitForTimeout(300); await p.tap('.lac-plansza'); await p.tap('.lac-wroc'); await p.waitForTimeout(400);
  assert('Saszetki: to samo', await p.evaluate(() => !document.querySelector('.lac-okno') && !document.querySelector('#p-lacina').hidden && document.querySelector('#p-baza').hidden && location.hash.startsWith('#pytanie')));
  await p.tap('#z-baza'); await p.waitForTimeout(200); assert('Baza: dalej otwarte pytanie', await p.evaluate(() => !document.querySelector('#w-pytanie').hidden)); await p.tap('#w-pytanie .wroc'); await p.waitForTimeout(300);
  assert('Baza: lista', await p.evaluate(() => !document.querySelector('#w-lista').hidden)); await p.tap('#z-lacina');
  // 2. domyślny wybór: pierwsze stuknięcie zastępuje, drugie dokłada
  const zazn = () => p.$$eval('.lac-saszetka[aria-pressed=true]', x => x.length);
  await p.tap('[data-lac=swiat][data-v=kresomozgowie]'); await p.waitForTimeout(700); await p.tap('.lac-saszetki li:nth-child(3) button'); assert('zastępuje', await zazn() === 1); await p.tap('.lac-saszetki li:nth-child(4) button'); assert('dokłada', await zazn() === 2); await p.tap('.lac-saszetki li:nth-child(3) button'); assert('odejmuje', await zazn() === 1);
  // 3. wpisywanie: klawiatura, podpowiedź, zalicz, wznowienie po przeładowaniu
  await p.evaluate(() => document.querySelector('.lac-belka [data-v=wpisz]').click()); await p.tap('.lac-start'); await p.waitForTimeout(100);
  assert('kursor w polu od razu', await p.evaluate(() => document.activeElement.id === 'lac-in'));
  await p.keyboard.type('a'); await p.waitForTimeout(100); assert('pisanie zdejmuje planszę', !(await p.$('.lac-plansza')));
  await p.fill('#lac-in', ''); await p.tap('[data-lac=podpowiedz]'); await p.tap('[data-lac=podpowiedz]'); let it = await p.evaluate(wg);
  assert('podpowiedź 2 litery', (await p.inputValue('#lac-in')) === it.la.slice(0, 2)); await p.fill('#lac-in', it.la.toUpperCase()); await p.press('#lac-in', 'Enter'); await p.waitForTimeout(100);
  assert('uwaga o podpowiedzi', (await p.textContent('.lac-odp')).includes('jeszcze wróci')); await p.fill('#lac-in', 'zmiana'); assert('pole stoi', (await p.inputValue('#lac-in')) === it.la.toUpperCase());
  await p.waitForTimeout(2000); assert('samo idzie dalej, kursor w polu', await p.evaluate(() => document.activeElement.id === 'lac-in' && document.querySelector('.lac-licznik').textContent === '2 z 25'));
  for (let i = 0; i < 4; i++) { it = await p.evaluate(wg); await p.fill('#lac-in', it.la); await p.press('#lac-in', 'Enter'); await p.press('#lac-in', 'Enter'); await p.waitForTimeout(60); }
  assert('seria 4', (await p.textContent('.lac-seria')) === '4 z rzędu'); await p.fill('#lac-in', 'xx'); await p.press('#lac-in', 'Enter'); await p.tap('[data-lac=zalicz]'); await p.waitForTimeout(60);
  assert('zalicz liczy się do serii', (await p.textContent('.lac-seria')) === '5 z rzędu'); await p.tap('[data-lac=niewiem]'); await p.waitForTimeout(60); await p.screenshot({ path: O + 'f-niewiem.png' }); await p.tap('.lac-form button'); await p.waitForTimeout(60);
  assert('po błędzie seria znika', !(await p.$('.lac-seria.on'))); await p.reload(); await p.waitForTimeout(300); await p.tap('#z-lacina');
  assert('Kontynuuj po przeładowaniu', (await p.textContent('.lac-start')).startsWith('Kontynuuj')); console.log('     belka:', (await p.textContent('.lac-info')).trim()); await p.screenshot({ path: O + 'f-kontynuuj.png' });
  await p.tap('.lac-start'); await p.waitForTimeout(200); assert('Wracasz', (await p.textContent('.lac-plansza h2')) === 'Wracasz' && (await p.$$('.lac-gora .lac-sznur .t')).length === 5); await p.tap('.lac-plansza'); await p.tap('.lac-wroc'); await p.waitForTimeout(300);
  // 4. naucz się: po ABCD kursor trafia do pola w trakcie dotknięcia
  await p.evaluate(() => { const S = JSON.parse(localStorage['nerwowy-lacina']); S.learn = {}; localStorage['nerwowy-lacina'] = JSON.stringify(S); });
  await p.reload(); await p.tap('#z-lacina'); await p.evaluate(() => document.querySelector('.lac-belka [data-v=naucz]').click());
  await p.tap('[data-lac=ustawienia]'); await p.tap('[data-co=przepisuj]'); await p.tap('h1'); assert('stuknięcie obok zamyka ustawienia', !(await p.$('.lac-ustaw')));
  await p.tap('.lac-start'); await p.waitForTimeout(100); await p.tap('.lac-plansza'); let rundy = 0, foc = null, miesz = false, bylopisanie = false;
  for (let k = 0; k < 60 && rundy < 3; k++) {
    if (await p.$('.lac-w-wynik')) { rundy++; bylopisanie = false; if (rundy < 3) { await p.tap('[data-lac=runda]'); await p.waitForTimeout(80); } continue; }
    it = await p.evaluate(wg);
    if (await p.$('.lac-w-abcd')) { if (bylopisanie) miesz = true; const o = await p.$$('.lac-abcd button'); for (const x of o) if ((await x.innerText()).trim().split('\n').pop() === it.la) { await x.tap(); break; }
      if (await p.evaluate(() => document.activeElement.id === 'lac-in')) foc = (await p.$('.lac-w-abcd')) ? 'w trakcie dotknięcia' : 'po'; await p.waitForTimeout(900); }
    else { bylopisanie = true; if (rundy === 1 && !foc) foc = '-'; await p.fill('#lac-in', k % 5 ? it.la : 'zle'); await p.press('#lac-in', 'Enter'); await p.waitForTimeout(60); if (!(k % 5)) { await p.screenshot({ path: O + 'f-przepisz.png' }); await p.fill('#lac-in', it.la); } await p.press('#lac-in', 'Enter'); await p.waitForTimeout(80); }
  }
  assert('w rundzie ABCD przed pisaniem', !miesz); console.log('     kursor po ABCD:', foc); await p.tap('.lac-wroc'); await p.waitForTimeout(300);
  // 5. szukanie → saszetka
  await p.fill('#p-lacina .szukaj input', 'nervus vagus'); await p.waitForTimeout(150); assert('w innej części', (await p.textContent('.lac-brak')).includes('Obwodowy')); await p.tap('.lac-brak [data-lac=czesc]'); await p.waitForTimeout(150);
  await p.tap('[data-lac=do-saszetki]'); await p.waitForTimeout(300); assert('przejście do saszetki', await zazn() === 1 && (await p.textContent('.lac-swiat h2')) === 'Nerwy czaszkowe'.replace(' ', ' ')); await p.screenshot({ path: O + 'f-dosaszetki.png' });
  // 6. szufladka
  await p.tap('[data-lac=szufladka]'); await p.evaluate(() => document.querySelector('.lac-belka [data-v=fiszki]').click()); const przed = +(await p.textContent('.szuf b')); await p.tap('.lac-start'); await p.waitForTimeout(100); await p.tap('.lac-plansza'); await p.tap('.lac-dol .przejdz'); await p.waitForTimeout(400); await p.tap('.lac-dol .przejdz:last-child'); await p.waitForTimeout(300); await p.tap('.lac-wroc'); await p.waitForTimeout(300);
  assert('dobra odpowiedź wyjmuje z szufladki', +(await p.textContent('.szuf b')) === przed - 1); assert('szufladka: Kontynuuj', (await p.textContent('.lac-start')).startsWith('Kontynuuj'));
  console.log('błędy w konsoli:', err);
  // 7. każda nazwa w obu kierunkach mieści się na tafli
  for (const [w, h, n] of [[1280, 800, 'tablet'], [1280, 410, 'tablet z klawiaturą'], [390, 844, 'telefon'], [390, 500, 'telefon z klawiaturą'], [844, 390, 'telefon poziomo']]) {
    const q = await b.newPage({ viewport: { width: w, height: h } }); pod(q); await q.goto(URL); await q.evaluate(() => localStorage.clear()); await q.reload(); await q.click('#z-lacina'); await q.evaluate(() => document.querySelector('.lac-belka [data-v=wpisz]').click()); await q.evaluate(() => document.querySelector('.lac-start').click()); await q.waitForTimeout(300);
    console.log('    ', n, JSON.stringify(await q.evaluate(() => {
      const pl = document.querySelector('.lac-plyta'), x = pl.querySelector('.lac-q'), o = pl.querySelector('.lac-odp'); let zle = 0, min = 999, przyk = '';
      const kl = s => s.length > 44 ? ' dl3' : s.length > 28 ? ' dl2' : s.length > 16 ? ' dl1' : '';
      for (const w of NERWOWY_LACINA.worlds) for (const s of w.sections) for (const i of s.items) {
        x.className = 'lac-q' + kl(i.pl); x.textContent = i.pl; o.className = 'lac-odp zle'; o.innerHTML = `<p class="t" lang="la">${i.la}</p><p class="u">Twoja odpowiedź: <span class="tw" lang="la">${i.la}</span></p>`;
        window.dispatchEvent(new Event('resize')); const f = parseFloat(getComputedStyle(x).fontSize); if (f < min) { min = f; }
        if (pl.scrollHeight > pl.clientHeight + 1 || x.scrollWidth > x.clientWidth + 1) { zle++; przyk = i.pl; }
      } return { nieMieszczaSie: zle, najmniejszaNazwa: Math.round(min), przyk }; }))); await q.close();
  }
  console.log('błędy w konsoli:', err); await b.close();
})();
