// node gra/narzedzia/calosc_pamiec.js [rundy] – pamięć: skoki po całej trasie i zejścia, w kółko; po każdej rundzie geometrie, tekstury, programy na karcie graficznej i pamięć JavaScriptu po sprzątaniu
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'); const N = +process.argv[2] || 4, R = (process.env.W2R || path.dirname(__dirname) + '/podglad');
const srv = http.createServer((q, r) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, x) => { if (e) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : 'text/javascript' }); r.end(x) }) });
(async () => {
  await new Promise(r => srv.listen(0, r)); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), c = await b.newContext({ viewport: { width: 130, height: 200 }, isMobile: true, hasTouch: true }), p = await c.newPage(), er = [], s = await c.newCDPSession(p); p.on('pageerror', e => er.push(e.message));
  await p.goto('http://127.0.0.1:' + srv.address().port + '/calosc2.html?reczny=1'); await p.waitForFunction(() => /gotowe|błąd/.test(document.title), null, { timeout: 60000 });
  for (let n = 0; n <= N; n++) {
    if (n) await p.evaluate(() => {
      g.WZ.ustawSpokojny(true); g.S.wTle = true; const r = g.ren.render.bind(g.ren); let i = 0; g.ren.render = (a, b) => { if (++i % 6 == 0) r(a, b) }; const kl = n => { for (let i = 0; i < n; i++) g.krok(1 / 30) };
      for (const [w, s] of [['gora', 41], ['gora', 90], ['gora', 200], ['gora', 400], ['cienkie', 30], ['cienkie', 130], ['cienkie', 200], ['cienkie', 420], ['cienkie', 900], ['cienkie', 1600], ['cienkie', 2290], ['grube', 47], ['grube', 300], ['grube', 700], ['grube', 830], ['wyrostek', 30]]) { g.postaw(w, s, 0, 0); g.P.we.y = 1; kl(36) }
      g.P.we.y = 0; for (const id of ['szczelina', 'rowek', 'dolek', 'brunner', 'kosmek', 'grudka', 'krypta-ok', 'sciana', 'sciana-jelita']) { g.postaw(id, null); kl(20) }
      g.postaw('gora', 41, 0, 0); kl(20); g.ren.render = r;
    });
    await s.send('HeapProfiler.collectGarbage'); const m = await s.send('Runtime.getHeapUsage');
    console.log('runda', n, JSON.stringify(await p.evaluate(() => ({ geom: g.ren.info.memory.geometries, tekst: g.ren.info.memory.textures, prog: g.ren.info.programs.length, dzieciSceny: g.sc.children.length }))), 'JS', (m.usedSize / 1048576).toFixed(1) + ' MB');
  }
  console.log('błędy', er.slice(0, 3)); await b.close(); srv.close();
})().catch(e => { console.error(e.message); process.exit(1) });
