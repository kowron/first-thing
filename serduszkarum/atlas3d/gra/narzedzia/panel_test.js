// NODE_PATH=$(npm root -g) node gra/narzedzia/panel_test.js tel|tab|pc|poziom [sekcje: wstep,karta,dziennik,mapa,ust,pauza,dotyk,klaw,pamiec] – po panel_buduj.mjs
// Sprawdza obsługę gry w przeglądarce i robi zrzuty do gra/podglad/panel/r/<ekran>_*.png
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const G = path.dirname(__dirname), W = G + '/podglad/panel', R = W + '/r', DEV = process.argv[2] || 'tel', SEK = (process.argv[3] || 'wstep,karta,dziennik,mapa').split(',');
fs.mkdirSync(R, { recursive: true });
const V = { tel: [390, 780], tab: [820, 1180], pc: [1280, 800], poziom: [780, 390] }[DEV], dotyk = DEV != 'pc';
const srv = http.createServer((q, r) => { const f = path.join(W, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, x) => { if (e) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.webp') ? 'image/webp' : 'text/javascript' }); r.end(x) }) });
let zle = 0; const spr = (n, ok, d = '') => { if (!ok) zle++; console.log((ok ? 'ok   ' : 'ŹLE  ') + n + (d !== '' ? '  ' + (typeof d == 'string' ? d : JSON.stringify(d)) : '')) };
(async () => {
  await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const nowy = async (q = '?reczny=1', init) => {
    const c = await b.newContext({ viewport: { width: V[0], height: V[1] }, deviceScaleFactor: 1, isMobile: dotyk, hasTouch: dotyk }); if (init) await c.addInitScript(init);
    const p = await c.newPage(), er = []; p.on('pageerror', e => er.push(e.message)); p.on('console', m => /error|warn/i.test(m.type()) && !/GPU stall|favicon|KHR_parallel_shader_compile/.test(m.text()) && er.push(m.text().slice(0, 500)));
    await p.goto('http://127.0.0.1:' + srv.address().port + '/panel.html' + q); await p.waitForFunction(() => /gotowe|błąd/.test(document.title), null, { timeout: 40000 }); if (/błąd/.test(await p.title())) throw new Error(await p.title());
    await p.evaluate(() => { window.krok = (n = 1, dt = 1 / 30) => { const r = g.ren.render.bind(g.ren); g.ren.render = () => { }; for (let i = 0; i < n - 1; i++) g.krok(dt); g.ren.render = r; g.krok(dt) } });
    return { c, p, er };
  };
  const zrzut = (p, n) => p.screenshot({ path: `${R}/${DEV}_${n}.png` });
  const spij = (p, ms) => p.waitForTimeout(ms);
  const klik = async (p, sel) => dotyk ? p.tap(sel, { timeout: 15000 }) : p.click(sel, { timeout: 15000 });
  // pola dotyku ≥ 44 px (wszystko, co widać i da się nacisnąć)
  const pola = async (p, gdzie) => { const m = await p.evaluate(() => { const top = [...document.querySelectorAll('.gra-okno')].pop() || document.querySelector('.gra'); return [...top.querySelectorAll('button,input[type=range],input[type=search],a[href]')].filter(x => { const s = getComputedStyle(x); return x.getClientRects().length && s.visibility != 'hidden' && s.opacity != '0' && !x.closest('[inert]') && !x.closest('.gra-karta:not(.w)') }).map(x => { const el_ = x.type == 'search' ? x.closest('label') : x; return { n: x.className || x.tagName, t: (x.textContent || '').trim().slice(0, 20), w: el_.offsetWidth ?? el_.getBoundingClientRect().width, h: el_.offsetHeight ?? el_.getBoundingClientRect().height } }).filter(r => (r.w < 43.5 || r.h < 43.5)) }); spr('pola ≥ 44 px: ' + gdzie, !m.length, m.slice(0, 6)) };
  const wPole = async (p, gdzie) => { const m = await p.evaluate(() => [...document.querySelectorAll('.gra-pudlo,.gra-arkusz>.gra-karta,.gra-karta.w,.gra-gora>*')].filter(x => x.getClientRects().length).map(x => ({ n: x.className, r: x.getBoundingClientRect() })).filter(o => o.r.left < -1 || o.r.right > innerWidth + 1 || o.r.top < -1 || o.r.bottom > innerHeight + 1).map(o => [o.n, Math.round(o.r.left), Math.round(o.r.top), Math.round(o.r.right), Math.round(o.r.bottom)])); spr('nic nie wystaje poza ekran: ' + gdzie, !m.length, m) };
  const aktywny = p => p.evaluate(() => { const a = document.activeElement; return a ? (a.tagName + '.' + a.className + ' „' + (a.textContent || '').trim().slice(0, 30) + '”') : '' });
  // gdzie na ekranie stoi maskotka (prostokąt od stóp do czubka uszu)
  const maskotka = p => p.evaluate(() => { const k = g.kam, v = y => { const q = k.position.clone().set(0, y, 0).project(k); return [(q.x + 1) / 2 * innerWidth, (1 - q.y) / 2 * innerHeight] }, a = v(0), b = v(1.25), h = a[1] - b[1]; return { l: a[0] - h * .45, r: a[0] + h * .45, t: b[1], b: a[1] } });
  const tam = async (p, id, przed = 1, ile = 40) => p.evaluate(([id, przed, ile]) => { const w = g.zb.glowna, k = w.karty.find(x => x.karta == id), s = k.s - przed * w.ru.skala(k.s); g.postaw('glowna', s, w.ru.promien(s) * Math.sin(k.th) * .55, 0); krok(ile) }, [id, przed, ile]);
  try {
    let S;
    if (SEK.includes('wstep')) {
      const { c, p, er } = await nowy('?reczny=1&wstep=1'); await spij(p, 1400);
      spr('wstęp widać przy pierwszym wejściu', await p.locator('.gra-wstep').isVisible()); spr('fokus na „Ruszam”', /Ruszam/.test(await aktywny(p)), await aktywny(p)); spr('wstęp pauzuje grę', await p.evaluate(() => g.S.pauza));
      await p.evaluate(() => krok(5)); await spij(p, 300); await zrzut(p, '01_wstep'); await pola(p, 'wstęp'); await wPole(p, 'wstęp');
      await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); spr('Tab zostaje w oknie', await p.evaluate(() => !!document.activeElement.closest('.gra-wstep')), await aktywny(p));
      await p.keyboard.press('Enter'); await spij(p, 200); spr('Enter zamyka wstęp', !(await p.locator('.gra-wstep').count())); spr('po wstępie gra rusza', await p.evaluate(() => !g.S.pauza)); spr('fokus wraca na obraz', /CANVAS/.test(await aktywny(p)), await aktywny(p));
      spr('wstęp zapamiętany', await p.evaluate(() => localStorage.getItem('brzuszek:gra:wstep') == '1'));
      spr('konsola czysta (wstęp)', !er.length, er.slice(0, 4)); await c.close();
    }
    if (SEK.includes('karta')) {
      const { c, p, er } = await nowy();
      await p.evaluate(() => { krok(40) }); await tam(p, 'k-zoladek-faldy'); await spij(p, 700);
      spr('karta sama się pojawia', await p.locator('.gra-karta.w').count() == 1);
      const zr = await p.evaluate(() => { const z = document.querySelector('.gra-karta.w .zr'); return z && z.textContent }); spr('znak źródła ze stroną', /(Junqueira|Bochenek).*s\. \d/.test(zr || ''), zr);
      const nachodzi = async () => { const m = await maskotka(p), k = await p.evaluate(() => { const r = document.querySelector('.gra-karta.w').getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom } }); const x = Math.max(0, Math.min(m.r, k.r) - Math.max(m.l, k.l)), y = Math.max(0, Math.min(m.b, k.b) - Math.max(m.t, k.t)); return { pole: Math.round(x * y), maska: m, karta: k } };
      const n = await nachodzi(); spr('karta nie zasłania maskotki', n.pole < 200, n.pole ? n : 'ok');
      await zrzut(p, '02_karta_J'); await pola(p, 'karta'); await wPole(p, 'karta');
      await klik(p, '.gra-karta.w .gra-wi'); await spij(p, 600); spr('„Więcej” otwiera pełną kartę i pauzuje', await p.evaluate(() => !!document.querySelector('.gra-arkusz') && g.S.pauza));
      await zrzut(p, '03_wiecej'); await pola(p, 'pełna karta'); await wPole(p, 'pełna karta');
      await p.keyboard.press('Escape'); await spij(p, 200); spr('Escape zamyka i wznawia', await p.evaluate(() => !document.querySelector('.gra-arkusz') && !g.S.pauza));
      await tam(p, 'k-boch-trzon'); await spij(p, 4600); await p.evaluate(() => krok(2)); await spij(p, 500);
      spr('następna karta (Bochenek) zastępuje po chwili', /Bochenek/.test(await p.evaluate(() => document.querySelector('.gra-karta.w')?.textContent || ''))); spr('Bochenek bez „Więcej”', !(await p.locator('.gra-karta.w .gra-wi').count())); await zrzut(p, '04_karta_B');
      await klik(p, '.gra-karta.w .gra-zam'); await spij(p, 400); spr('krzyżyk chowa kartę', !(await p.locator('.gra-karta.w').count()));
      // kolejka i zwijanie: czas przyspieszony przez podmianę performance.now
      await tam(p, 'k-zoladek-nablonek'); await p.evaluate(() => { const o = performance.now.bind(performance); let d = 0; performance.now = () => o() + (d += 900) }); await spij(p, 7500);
      const zw = await p.evaluate(() => document.querySelector('.gra-karta')?.className); spr('karta sama się zwija w pasek', /zw/.test(zw), zw); await zrzut(p, '05_pasek'); await pola(p, 'pasek');
      spr('licznik w dzienniku', await p.evaluate(() => +document.querySelector('.gra-dzb em').textContent >= 3), await p.evaluate(() => document.querySelector('.gra-dzb em').textContent));
      await klik(p, '.gra-pasek'); await spij(p, 300); spr('dotknięcie paska rozwija kartę', await p.evaluate(() => /gra-karta w J/.test(document.querySelector('.gra-karta').className)));
      spr('konsola czysta (karta)', !er.length, er.slice(0, 4)); await c.close();
    }
    if (SEK.includes('dziennik')) {
      const { c, p, er } = await nowy('?reczny=1', () => { if (!localStorage.getItem('brzuszek:gra:odkryte')) { const o = {}; for (const id of ['k-usta-tab', 'k-jezyk-smaki', 'k-jc-kosmki', 'k-zoladek-faldy', 'k-boch-trzon', 'k-jc-enterocyt', 'k-jc-krypty', 'k-jc-kubkowe']) o[id] = 1000; localStorage.setItem('brzuszek:gra:odkryte', JSON.stringify(o)) } });
      await p.evaluate(() => krok(40)); await tam(p, 'k-zoladek-czesci');
      if (dotyk) await p.tap('.gra-dzb'); else await p.keyboard.press('KeyJ'); await spij(p, 500);
      spr('dziennik się otwiera i pauzuje', await p.evaluate(() => !!document.querySelector('.gra-dz') && g.S.pauza));
      const licz = await p.evaluate(() => document.querySelector('.gra-licz').textContent); spr('licznik: N z 220', /\d+ z 220/.test(licz), licz);
      spr('14 krain wzdłuż drogi', await p.locator('.gra-kraina').count() == 14, await p.locator('.gra-kraina').count());
      await zrzut(p, '06_dziennik'); await pola(p, 'dziennik'); await wPole(p, 'dziennik');
      await p.fill('.gra-szukaj input', 'kosmk'); await spij(p, 500); const traf = await p.locator('.gra-poz').count(); spr('wyszukiwarka (bez polskich znaków)', traf >= 1 && traf < 40, traf); await zrzut(p, '07_szukaj');
      await p.fill('.gra-szukaj input', ''); await klik(p, '.gra-seg [data-zr=B]'); await spij(p, 300); const lb = await p.evaluate(() => document.querySelector('.gra-licz').textContent); spr('filtr Bochenek', /z 47 /.test(lb), lb);
      await klik(p, '.gra-seg [data-zr=J]'); await spij(p, 300); const lj = await p.evaluate(() => document.querySelector('.gra-licz').textContent); spr('filtr Junqueira', /z 173 /.test(lj), lj);
      await klik(p, '.gra-seg [data-zr=""]'); await p.fill('.gra-szukaj input', 'enterocyt'); await spij(p, 500); await klik(p, '.gra-poz.J'); await spij(p, 500);
      spr('odkrytą kartę można czytać', await p.evaluate(() => /Junqueira/.test(document.querySelector('.gra-arkusz .zr').textContent)));
      const prep = await p.evaluate(async () => { const i = document.querySelector('.gra-prep img'); if (!i) return null; i.scrollIntoView(); await new Promise(r => i.complete ? r() : (i.onload = r)); return { w: i.naturalWidth, podpis: document.querySelector('.gra-prep small').textContent } }); spr('zdjęcie preparatu z podpisem CC BY', prep && prep.w > 100 && /CC BY 4\.0/.test(prep.podpis), prep);
      await spij(p, 400); await zrzut(p, '08_preparat'); await pola(p, 'karta z dziennika'); await wPole(p, 'karta z dziennika');
      await klik(p, '.gra-foto'); await spij(p, 400); spr('zdjęcie się powiększa, podpis widać', await p.evaluate(() => { const s = document.querySelector('.gra-lupa small'); if (!s) return false; const r = s.getBoundingClientRect(); return r.height > 0 && r.top < innerHeight })); await zrzut(p, '09_lupa'); await p.keyboard.press('Escape'); await spij(p, 200);
      spr('Escape wraca do karty', await p.evaluate(() => !!document.querySelector('.gra-arkusz') && !document.querySelector('.gra-lupa')));
      await p.keyboard.press('Escape'); await spij(p, 200); spr('potem do dziennika', await p.evaluate(() => !!document.querySelector('.gra-dz') && !document.querySelector('.gra-arkusz') && g.S.pauza));
      // nieodkryte: tylko miejsce
      await p.fill('.gra-szukaj input', 'brodawk'); await spij(p, 500); const nie = await p.evaluate(() => { const b = document.querySelector('.gra-poz.nie'); return b && b.textContent }); spr('nieodkryte pokazuje tylko miejsce', nie && /nieodkryte/.test(nie), nie);
      if (nie) { await klik(p, '.gra-poz.nie'); await spij(p, 400); const t = await p.evaluate(() => document.querySelector('.gra-arkusz').textContent); spr('nieodkryta karta nie zdradza treści', /czeka na odkrycie/.test(t) && !(await p.locator('.gra-arkusz .wstep').count()), t.slice(0, 120)); await zrzut(p, '10_nieodkryte'); await p.keyboard.press('Escape') }
      // powtórka
      await p.fill('.gra-szukaj input', ''); await spij(p, 400); await klik(p, '.gra-powtorka'); await spij(p, 400); const t1 = await p.evaluate(() => document.querySelector('#gra-tyt').textContent); await klik(p, '.gra-stopka .gra-krok:last-child'); await spij(p, 300); const t2 = await p.evaluate(() => document.querySelector('#gra-tyt').textContent); spr('powtórka: strzałki przewijają odkryte', t1 != t2, [t1, t2]); await p.keyboard.press('Escape'); await spij(p, 200);
      // zabierz mnie tam
      await p.fill('.gra-szukaj input', 'rugae faldy'); await spij(p, 500); const s0 = await p.evaluate(() => g.stan().s); await klik(p, '.gra-poz.J'); await spij(p, 300); await klik(p, '.gra-stopka .gra-druk'); await spij(p, 500); await p.evaluate(() => krok(20)); await spij(p, 400);
      const po = await p.evaluate(() => ({ s: g.stan().s, pauza: g.S.pauza, okna: document.querySelectorAll('.gra-okno').length, karta: document.querySelector('.gra-karta.w h3')?.textContent })); spr('„Zabierz mnie tam” przenosi i zamyka okna', Math.abs(po.s - s0) > 1 && !po.pauza && !po.okna, { s0, ...po });
      spr('konsola czysta (dziennik)', !er.length, er.slice(0, 4)); await c.close();
    }
    if (SEK.includes('mapa')) {
      const { c, p, er } = await nowy('?reczny=1', () => { const o = {}; for (const id of ['k-usta-tab', 'k-jezyk-smaki', 'k-jc-kosmki', 'k-zoladek-faldy', 'k-boch-trzon', 'k-jc-paneth', 'k-d-kubkowe', 'k-boch-d-katnica']) o[id] = 1000; localStorage.setItem('brzuszek:gra:odkryte', JSON.stringify(o)) });
      await p.evaluate(() => krok(40)); await tam(p, 'k-zoladek-czesci'); await spij(p, 300); await zrzut(p, '11_ekran');
      if (dotyk) await p.tap('.gra-mapa'); else await p.keyboard.press('KeyM'); await spij(p, 500);
      spr('mapa się otwiera i pauzuje', await p.evaluate(() => !!document.querySelector('.gra-mapad') && g.S.pauza)); spr('14 krain na mapie', await p.locator('.gra-mapad li button').count() == 14);
      spr('jest „tu jesteś” i znacznik', await p.evaluate(() => { const t = document.querySelector('.gra-plan .gra-tu'); return /tu jesteś/.test(document.querySelector('.gra-mapad [aria-current]')?.textContent || '') && /translate/.test(t.getAttribute('transform') || '') }));
      await zrzut(p, '12_mapa'); await pola(p, 'mapa'); await wPole(p, 'mapa');
      await klik(p, '.gra-mapad [data-kr=przelyk]'); await spij(p, 300); spr('kraina spoza wersji: komunikat, mapa zostaje', await p.evaluate(() => !!document.querySelector('.gra-mapad') && /jeszcze nie/.test(document.querySelector('.gra-dymek.w')?.textContent || '')));
      const s0 = await p.evaluate(() => g.stan().s); await klik(p, '.gra-mapad [data-kr=dwunastnica]'); await spij(p, 300); await p.evaluate(() => krok(20)); await spij(p, 300);
      const po = await p.evaluate(() => [g.stan().s, g.S.pauza, document.querySelector('.gra-miejsce b').textContent]); spr('skok do krainy', po[0] > s0 + 10 && !po[1] && /Dwunast/.test(po[2]), [s0, ...po]); await zrzut(p, '13_po_skoku');
      spr('konsola czysta (mapa)', !er.length, er.slice(0, 4)); await c.close();
    }
    if (SEK.includes('ust')) {
      const { c, p, er } = await nowy();
      await p.evaluate(() => krok(40)); await tam(p, 'k-zoladek-faldy');
      await klik(p, '.gra-pauzab'); await spij(p, 300); spr('menu pauzy', await p.evaluate(() => !!document.querySelector('.gra-menu') && g.S.pauza)); await zrzut(p, '14_pauza'); await pola(p, 'pauza'); await wPole(p, 'pauza');
      await klik(p, '.gra-przyciski button:nth-child(4)'); await spij(p, 300); await zrzut(p, '15_ustawienia'); await pola(p, 'ustawienia'); await wPole(p, 'ustawienia');
      await klik(p, '.gra-ust [data-v="1.3"]'); await klik(p, '.gra-ust [data-v="en"]'); await p.evaluate(() => { const r = document.querySelector('.gra-ust input[type=range]'); r.value = 1.6; r.dispatchEvent(new Event('input')) });
      for (const t of ['Odwróć obrót w bok', 'Odwróć obrót góra–dół', 'Mniej ruchu', 'Podpowiedzi sterowania']) await klik(p, `.gra-przel[aria-label="${t}"]`);
      await klik(p, '.gra-ust [data-v="telefon"]'); await spij(p, 300); await zrzut(p, '16_ustawienia_duze'); await pola(p, 'ustawienia, duże litery'); await wPole(p, 'ustawienia, duże litery');
      await p.keyboard.press('Escape'); await spij(p, 200); spr('Escape wraca do menu pauzy', await p.evaluate(() => !!document.querySelector('.gra-przyciski') && g.S.pauza));
      await klik(p, '.gra-przyciski button:nth-child(5)'); await spij(p, 300); await zrzut(p, '17_zrodla'); spr('źródła z CC BY i ISBN', await p.evaluate(() => /CC BY 4\.0/.test(document.querySelector('.gra-zrodla').textContent) && /978-83-7509-467-1/.test(document.querySelector('.gra-zrodla').textContent))); await p.keyboard.press('Escape');
      await klik(p, '.gra-przyciski .gra-glowny'); await spij(p, 300); spr('„Wracam” wznawia', await p.evaluate(() => !g.S.pauza && !document.querySelector('.gra-okno')));
      const stan = await p.evaluate(() => ({ ob: document.querySelector('.gra-karta.w .ob')?.textContent, u: JSON.parse(localStorage.getItem('brzuszek:gra:ust')), la: localStorage.getItem('cialko:lang') }));
      spr('nazwy angielskie na karcie, klucz cialko:lang', stan.la == 'en' && /rugae|folds/i.test(stan.ob || ''), stan); spr('ustawienia zapisane', stan.u.czulosc == 1.6 && stan.u.odwrocX && stan.u.odwrocY && stan.u.spokoj && !stan.u.podpowiedzi && stan.u.litery == 1.3 && stan.u.jakosc == 'telefon', stan.u);
      await spij(p, 300); await zrzut(p, '18_karta_duze');
      // czułość i odwrócenie działają na przeciągnięcie
      await p.evaluate(() => { g.P.we.dx = g.P.we.dy = 0 });
      const d = await p.evaluate(() => { const c = document.querySelector('.gra canvas'), ev = (t, x, y) => c.dispatchEvent(new PointerEvent(t, { pointerId: 9, pointerType: 'mouse', clientX: x, clientY: y, bubbles: true })); ev('pointerdown', 300, 400); ev('pointermove', 310, 410); const r = [g.P.we.dx, g.P.we.dy]; ev('pointerup', 310, 410); return r });
      spr('czułość 1,6 i obie osie odwrócone', Math.abs(d[0] + 16) < .1 && Math.abs(d[1] + 16) < .1, d);
      // po ponownym wejściu jakość „telefon” dochodzi do gry, a ustawienia zostają
      await p.reload(); await p.waitForFunction(() => /gotowe|błąd/.test(document.title), null, { timeout: 30000 });
      const po = await p.evaluate(() => ({ j: g.P.jakosc, dpr: g.stan().dpr, lit: document.querySelector('.gra').style.getPropertyValue('--lit'), spok: document.querySelector('.gra').classList.contains('gra-spok') })); spr('ustawienia po ponownym wejściu', po.j?.maska == 'telefon' && po.lit == '1.3' && po.spok, po);
      spr('konsola czysta (ustawienia)', !er.length, er.slice(0, 4)); await c.close();
    }
    if (SEK.includes('petla')) { // prawdziwa pętla: pauza naprawdę zatrzymuje liczenie
      const { c, p, er } = await nowy('?staly=1&j=0.35');
      await spij(p, 1500); const a = await p.evaluate(() => [g.S.t, g.ren.info.render.frame]); await spij(p, 1200); const b1 = await p.evaluate(() => [g.S.t, g.ren.info.render.frame]); spr('pętla chodzi', b1[0] > a[0] && b1[1] > a[1], [a, b1]);
      await p[dotyk ? 'tap' : 'click']('.gra-pauzab', { timeout: 25000 }); await spij(p, 500); const c1 = await p.evaluate(() => [g.S.t, g.ren.info.render.frame]); await spij(p, 2000); const c2 = await p.evaluate(() => [g.S.t, g.ren.info.render.frame]); spr('pauza: czas i rysowanie stoją', c1[0] == c2[0] && c1[1] == c2[1], [c1, c2]);
      await p.setViewportSize({ width: V[0], height: V[1] - 60 }); await spij(p, 800); const c3 = await p.evaluate(() => g.ren.info.render.frame); spr('zmiana rozmiaru w pauzie odrysowuje jedną klatkę', c3 >= c2[1] + 1 && c3 <= c2[1] + 3, c3 - c2[1]); await zrzut(p, '19_pauza_po_zmianie');
      await p.keyboard.press('Escape'); await spij(p, 1500); const d = await p.evaluate(() => [g.S.t, g.ren.info.render.frame]); spr('po pauzie rusza', d[0] > c2[0] && d[1] > c3, d);
      spr('konsola czysta (pętla)', !er.length, er.slice(0, 4)); await c.close();
    }
    if (SEK.includes('dotyk') && dotyk) {
      const { c, p, er } = await nowy('?staly=1&j=0.35');
      await spij(p, 1000); const cd = await c.newCDPSession(p), T = (t, P) => cd.send('Input.dispatchTouchEvent', { type: t, touchPoints: P }); const x = V[0] * .2, y = V[1] * .74;
      const s0 = await p.evaluate(() => g.stan().s); await T('touchStart', [{ x, y, id: 1 }]); await T('touchMove', [{ x, y: y - 60, id: 1 }]); await spij(p, 1800);
      const w1 = await p.evaluate(() => [g.P.we.x, g.P.we.y]); spr('gałka: chód do przodu', w1[1] > .8, w1);
      await T('touchStart', [{ x, y: y - 60, id: 1 }, { x: V[0] * .75, y: V[1] * .5, id: 2 }]); const y0 = await p.evaluate(() => g.c.yaw); await T('touchMove', [{ x, y: y - 60, id: 1 }, { x: V[0] * .75 + 60, y: V[1] * .5, id: 2 }]); await spij(p, 700); await zrzut(p, '20_dotyk'); await T('touchEnd', []); await spij(p, 300);
      const po = await p.evaluate(() => [g.stan().s, g.c.yaw, g.P.we.x, g.P.we.y]); spr('maskotka poszła, kamera się obróciła, po puszczeniu stoi', Math.abs(po[0] - s0) > .5 && Math.abs(po[1] - y0) > .1 && !po[2] && !po[3], [s0, y0, ...po]);
      await p.evaluate(() => { window.__skok = 0; const w = g.P.we; let v = w.skok; Object.defineProperty(w, 'skok', { get: () => v, set: n => { if (n) window.__skok++; v = n } }) }); await p.tap('.gra-skok'); await spij(p, 200); spr('przycisk Skok', await p.evaluate(() => window.__skok > 0));
      await pola(p, 'sterowanie'); spr('konsola czysta (dotyk)', !er.length, er.slice(0, 4)); await c.close();
    }
    if (SEK.includes('klaw')) {
      const { c, p, er } = await nowy('?staly=1&j=0.35');
      await spij(p, 1000); const s0 = await p.evaluate(() => g.stan().s); await p.keyboard.down('KeyW'); await spij(p, 2000); const w = await p.evaluate(() => g.P.we.y); await p.keyboard.up('KeyW'); spr('WASD chodzi', w == 1 && Math.abs(await p.evaluate(() => g.stan().s) - s0) > .5, [w, s0]);
      await p.keyboard.down('Space'); const sk = await p.evaluate(() => g.P.we.skok); await p.keyboard.up('Space'); spr('spacja skacze', sk === true);
      await p.keyboard.press('Tab'); const a1 = await aktywny(p); await zrzut(p, '21_fokus'); spr('Tab pokazuje fokus na guziku', /gra-mapa|gra-kolo/.test(a1), a1);
      await p.keyboard.press('Tab'); spr('kolejny Tab: dziennik', /gra-dzb/.test(await aktywny(p)), await aktywny(p)); await zrzut(p, '22_fokus_dz');
      await p.keyboard.press('Enter'); await spij(p, 500); spr('Enter na guziku otwiera dziennik', await p.evaluate(() => !!document.querySelector('.gra-dz') && g.S.pauza));
      await p.keyboard.down('KeyW'); await spij(p, 200); spr('w oknie klawisze nie ruszają maskotki', await p.evaluate(() => g.P.we.y == 0)); await p.keyboard.up('KeyW');
      for (let i = 0; i < 30; i++) await p.keyboard.press('Tab'); spr('fokus nie ucieka z dziennika', await p.evaluate(() => !!document.activeElement.closest('.gra-dz')), await aktywny(p));
      await p.keyboard.press('Escape'); await spij(p, 300); spr('Escape zamyka, fokus wraca na guzik', /gra-dzb/.test(await aktywny(p)) && await p.evaluate(() => !g.S.pauza), await aktywny(p));
      await p.keyboard.press('Space'); await spij(p, 400); spr('spacja na guziku też go naciska', await p.evaluate(() => !!document.querySelector('.gra-dz'))); await p.keyboard.press('Escape'); await spij(p, 200);
      await p.evaluate(() => g.P.pl.focus()); await p.keyboard.press('Escape'); await spij(p, 300); spr('Escape w grze: pauza', await p.evaluate(() => !!document.querySelector('.gra-przyciski') && g.S.pauza)); await p.keyboard.press('Escape'); await spij(p, 200); spr('drugi Escape: powrót', await p.evaluate(() => !g.S.pauza));
      if (!dotyk) { for (const [a, x] of [['.gra-mapa', '.gra-mapad .gra-x'], ['.gra-dzb', '.gra-dz .gra-x']]) { await p.click(a, { timeout: 20000 }); await spij(p, 300); await p.click(x, { timeout: 20000 }); await spij(p, 200); await p.keyboard.down('Space'); const sk2 = await p.evaluate(() => g.P.we.skok); await p.keyboard.up('Space'); await spij(p, 300); const s2 = [sk2, await p.evaluate(() => document.querySelectorAll('.gra-okno').length)]; spr('po zamknięciu myszą spacja skacze, nie otwiera ' + a, s2[0] && !s2[1], s2) } }
      spr('konsola czysta (klawiatura)', !er.length, er.slice(0, 4)); await c.close();
    }
    if (SEK.includes('pamiec')) { // pamięć przeglądarki zablokowana
      const { c, p, er } = await nowy('?reczny=1&wstep=1', () => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('zablokowane', 'SecurityError') } }));
      await spij(p, 500); await klik(p, '.gra-wstep .gra-glowny'); await p.evaluate(() => krok(40)); await tam(p, 'k-zoladek-faldy'); await spij(p, 300);
      spr('bez pamięci: karta i licznik działają', await p.evaluate(() => !!document.querySelector('.gra-karta.w') && !document.querySelector('.gra-dzb em').hidden));
      await klik(p, '.gra-dzb'); await spij(p, 300); spr('bez pamięci: dziennik pamięta w tej sesji', await p.evaluate(() => /[1-9]\d* z 220/.test(document.querySelector('.gra-licz').textContent)));
      spr('bez pamięci: konsola czysta', !er.length, er.slice(0, 4)); await c.close();
    }
  } catch (e) { zle++; console.log('BŁĄD testu:', e.message.slice(0, 700)) }
  console.log(DEV, zle ? `NIEZALICZONE: ${zle}` : 'wszystko ok'); await b.close(); srv.close();
})();
