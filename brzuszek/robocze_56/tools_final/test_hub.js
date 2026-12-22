// Test złożonego Ciałka przez lokalny serwer: strona główna -> Brzuszek w ramce, wszystkie rozdziały notatek (ryciny doczytane),
// wszystkie pytania, tryb łaciński i angielski, 320/390/1280 px. node test_hub.js KATALOG_OUT
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const root = path.resolve(process.argv[2]);
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d) }) });
(async () => {
  await new Promise(r => srv.listen(0, r)); const U = 'http://127.0.0.1:' + srv.address().port + '/';
  const b = await chromium.launch(); let bad = 0;
  const SZ = process.argv[3] ? process.argv[3].split(',').map(x => x.split('x').map(Number)) : [[320, 700], [390, 844], [820, 1180], [1280, 900]], LG = process.argv[4] ? process.argv[4].split(',') : ['la', 'en'];
  for (const [w, h] of SZ) for (const lang of LG) {
    if (w === 820 && lang === 'en') continue;
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 1000 }); const p = await ctx.newPage();
    const er = [], nf = []; p.on('pageerror', e => er.push(e.message)); p.on('console', m => { if (m.type() === 'error') er.push(m.text()) }); p.on('response', x => { if (x.status() >= 400 && !/favicon/.test(x.url())) nf.push(x.url()) });
    await p.addInitScript(l => { try { localStorage.setItem('cialko:lang', l) } catch (e) {} }, lang);
    await p.goto(U + 'brzuszek/index.html'); await p.waitForTimeout(500);
    const lb = await p.$('#langbox [data-v=' + lang + ']'); if (lb && await lb.isVisible()) { await lb.click(); await p.waitForTimeout(300) }
    const info = { ch: fs.readdirSync(path.join(root, 'brzuszek/ryciny')).map(x => x.replace(/\.js$/, '')) };
    const over = [], nofig = [], empty = [];
    for (const c of info.ch) {
      await p.evaluate(i => { location.hash = '#notatki/' + i }, c); await p.waitForTimeout(500);
      const figs = await p.evaluate(async () => { const F = [...document.querySelectorAll('figure')]; for (const f of F) { f.scrollIntoView({ block: 'center' }); await new Promise(r => setTimeout(r, 160)) } await new Promise(r => setTimeout(r, 300));
        return { n: F.length, brak: [...document.querySelectorAll('figure')].filter(f => !f.querySelector('svg')).length, ov: document.documentElement.scrollWidth - innerWidth, len: (document.querySelector('.ntbk') || {}).innerText.length } });
      if (figs.ov > 0) over.push(c + ':' + figs.ov); if (figs.brak) nofig.push(c + ':' + figs.brak + '/' + figs.n); if (!(figs.len > 400)) empty.push(c);
    }
    let q = 0, qa = 0;
    for (const sys of ['pok', 'mp']) { await p.evaluate(h => { location.hash = h }, '#bazum-' + sys); await p.waitForTimeout(400);
      const ids = await p.$$eval('[data-act="bzq"]', x => x.map(e => e.getAttribute('data-v')));
      if (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) > 0) over.push('lista ' + sys);
      for (const id of ids) { q++; if (/^a-/.test(id)) qa++; await p.evaluate(h => { location.hash = h }, '#bazum/' + id); await p.waitForTimeout(60);
        const r = await p.evaluate(() => ({ o: document.documentElement.scrollWidth - innerWidth, n: document.querySelectorAll('#app li').length, t: (document.querySelector('#app h1') || {}).textContent || '' }));
        if (r.o > 0) over.push(id + ':' + r.o); if (r.n < 2 || !r.t) empty.push(id) } }
    await p.evaluate(() => { location.hash = '#lacina' }); await p.waitForTimeout(400); if (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) > 0) over.push('łacina');
    const z = over.length + nofig.length + empty.length + er.length + nf.length; bad += z;
    console.log(`${w}px ${lang}: rozdziałów ${info.ch.length}, pytań ${q} (analogicznych ${qa}) | w bok: ${over.length} ${over.slice(0, 5)} | bez ryciny: ${nofig.length} ${nofig.slice(0, 5)} | puste: ${empty.length} ${empty.slice(0, 5)} | błędy: ${er.length} ${er.slice(0, 2)} | 404: ${nf.length} ${nf.slice(0, 2)}`);
    await ctx.close();
  }
  // z poziomu strony głównej, w ramce
  { const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.goto(U + 'index.html#brzuszek'); await p.waitForTimeout(2500); const fr = p.frames().map(f => f.url().replace(U, '')); console.log('ramki po #brzuszek:', fr.join(' | '), '| błędy:', er.length, er.slice(0, 2)); bad += er.length;
    const f = p.frames().find(x => /brzuszek\//.test(x.url())); if (!f) { console.log('brak ramki Brzuszka'); bad++ } else {
      await f.evaluate(() => { location.hash = '#notatki/zoladek' }); await p.waitForTimeout(800); const n = await f.evaluate(async () => { const F = [...document.querySelectorAll('figure')]; for (const x of F) { x.scrollIntoView(); await new Promise(r => setTimeout(r, 200)) } return [F.length, document.querySelectorAll('figure svg').length] }); console.log('w ramce: ryciny żołądka', n.join('/')); if (n[1] < n[0]) bad++ } }
  console.log(bad ? 'NIEZALICZONE: ' + bad : 'WSZYSTKO OK'); await b.close(); srv.close();
})();
