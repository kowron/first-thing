// node gra/podglad/buduj_maskotka.mjs → gra/podglad/maskotka.html (jedna strona, bez plików zewnętrznych)
import { build } from '../../node_modules/esbuild/lib/main.js'
import { writeFileSync } from 'fs'
import { dirname } from 'path'; import { fileURLToPath } from 'url'
const D = dirname(fileURLToPath(import.meta.url)), T3 = D + '/../..'
const r = await build({ entryPoints: [D + '/maskotka_src.js'], bundle: true, minify: true, format: 'iife', write: false, nodePaths: [T3 + '/node_modules'], target: 'es2020' })
const B = [['idz', 'Chód'], ['biegnij', 'Bieg'], ['skok', 'Skok'], ['hops', 'Mały hops ×2'], ['slizg', 'Zjazd na pupie'], ['ciasno', 'Przeciskanie'], ['plyw', 'Pływanie'], ['nurk', 'Nurkowanie'], ['otrzep', 'Otrzepywanie'], ['radosc', 'Radość'], ['zdziw', 'Zdziwienie'], ['spij', 'Przysypianie'], ['gest', 'Gest w bezruchu']]
writeFileSync(D + '/maskotka.html', `<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Maskotka – strona próbna</title>
<style>*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;background:#d98f86;font:600 14px/1.3 system-ui,sans-serif;color:#4a1f1c}#c{position:fixed;inset:0;width:100%;height:100%;touch-action:none}.pas{position:fixed;left:0;right:0;bottom:0;padding:10px 12px calc(12px + env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.gora{position:fixed;top:10px;left:12px;right:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}button,select{font:inherit;color:inherit;min-height:40px;padding:8px 14px;border:0;border-radius:20px;background:#fff6eae0;box-shadow:0 2px 10px #5a1a1430;cursor:pointer}button:focus-visible,select:focus-visible{outline:3px solid #1f7f78}button.on{background:#1f7f78;color:#fff}#inf{font-weight:500;font-variant-numeric:tabular-nums}.proba .pas,.proba .gora{display:none}</style>
<canvas id="c"></canvas><div class="gora"><select id="jak" aria-label="Jakość"><option value="telefon">Jakość: telefon</option><option value="tablet">Jakość: tablet</option><option value="komputer">Jakość: komputer</option></select><button id="wid">Kamera: gra</button><button id="wol">Tempo: zwykłe</button><span id="inf"></span></div>
<div class="pas">${B.map(([a, b]) => `<button data-r="${a}">${b}</button>`).join('')}</div>
<script>${r.outputFiles[0].text.replace(/<\/script/g, '<\\/script')}</script></html>`)
console.log('maskotka.html', Math.round(r.outputFiles[0].text.length / 1024) + ' KB')
