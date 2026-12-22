// Podgląd przy komponowaniu: node plansze_src/ciemnia.js [port] – trzyma otwarty silnik; potem: curl "localhost:8791/?u=1a,1b&m=noc&s=.5&o=/ścieżka.png"
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), { start, T3 } = require('./kamera_plansz.js'), KESZ = T3 + '/cache/plansze';
(async () => {
  const k = await start({ dpr: 1 }); let zaj = Promise.resolve(); console.log('gotowe');
  http.createServer((q, r) => { const p = new URL(q.url, 'http://x').searchParams; if (p.get('stop')) { r.end('koniec'); k.stop().then(() => process.exit(0)); return; }
    zaj = zaj.then(async () => { const t0 = Date.now(); try { delete require.cache[require.resolve('./ujecia.js')]; const { UJECIA } = require('./ujecia.js'), L = p.get('u').split(',').map(i => UJECIA.find(u => u.id === i)), m = p.get('m') || 'noc', s = +(p.get('s') || .6), w = []; for (const U of L) { for (const f of fs.readdirSync(KESZ)) if (f.startsWith('_p_' + U.id + '_' + m + '.')) fs.unlinkSync(KESZ + '/' + f); const d = await k.zrob(U, m, { plik: KESZ + '/_p_' + U.id + '_' + m, skala: s }); fs.writeFileSync(KESZ + '/_p_' + U.id + '.json', JSON.stringify(d)); w.push(KESZ + '/_p_' + U.id + '_' + m + '.' + d.w + 'x' + d.h + '.raw'); }
      const o = p.get('o') || KESZ + '/_p.png'; execFileSync('python3', [__dirname + '/arkusz.py', o, m, p.get('kol') || '4', ...w]); r.end(o + ' ' + (Date.now() - t0) + ' ms\n'); } catch (e) { r.end('BŁĄD ' + (e.stack || e) + '\n'); } }); }).listen(+process.argv[2] || 8791, '127.0.0.1');
})();
