// node gra/podglad/zrzut_maskotka.js <scena.js> <wyjście.png> – scena: treść funkcji async (P, arkusz) wykonywanej na stronie próbnej
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), fs = require('fs')
const [, , plik, wyj, arg = ''] = process.argv
;(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] })
  const p = await b.newPage({ viewport: { width: 900, height: 900 } }); p.on('pageerror', e => console.log('BŁĄD', e.message)); p.on('console', m => ['error', 'warning', 'log'].includes(m.type()) && !/GPU stall|GL_CLOSE/.test(m.text()) && console.log(m.text().slice(0, 1800)))
  await p.goto('file://' + __dirname + '/maskotka.html?proba=1&' + arg); await p.waitForFunction(() => window.gotowe, null, { timeout: 60000 })
  const u = await p.evaluate(async kod => {
    const T = P.THREE
    // arkusz(kolumny, szer, wys, [[podpis, f], …]) – f ustawia scenę, potem rysunek trafia do kratki
    const arkusz = (kol, w, h, L) => { const wi = Math.ceil(L.length / kol), c = document.createElement('canvas'); c.width = kol * w; c.height = wi * h; const x = c.getContext('2d'); P.R.setPixelRatio(1); P.R.setSize(w, h, false); P.kam.aspect = w / h; P.kam.updateProjectionMatrix(); L.forEach(([n, f], i) => { f && f(); P.rysuj(); x.drawImage(P.R.domElement, i % kol * w, Math.floor(i / kol) * h); if (n) { x.font = '600 15px sans-serif'; x.fillStyle = '#4a1f1c'; x.fillText(n, i % kol * w + 8, Math.floor(i / kol) * h + 20) } }); return c.toDataURL('image/png') }
    // kamera wokół maskotki: kąt (0 = od tyłu, 180 = od przodu), wzniesienie, odległość, wysokość celu
    const kam = (az, el, od, y = 0.52, fov = 42) => { const a = az * Math.PI / 180 + P.m().obj.rotation.y, e = el * Math.PI / 180, o = P.m().obj.position; P.kam.fov = fov; P.kam.updateProjectionMatrix(); P.kam.position.set(o.x + Math.sin(a) * Math.cos(e) * od, y + Math.sin(e) * od, o.z + Math.cos(a) * Math.cos(e) * od); P.kam.lookAt(o.x, y, o.z) }
    return await (new Function('P', 'T', 'arkusz', 'kam', 'return (async()=>{' + kod + '})()'))(P, T, arkusz, kam)
  }, fs.readFileSync(plik, 'utf8'))
  if (typeof u === 'string' && u.startsWith('data:')) fs.writeFileSync(wyj, Buffer.from(u.split(',')[1], 'base64')); else console.log(JSON.stringify(u)); await b.close()
})()
