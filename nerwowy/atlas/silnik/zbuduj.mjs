// Budowanie silnika: node silnik/zbuduj.mjs   → silnik/wyjscie/atlas.js (zwykły skrypt, globalnie AtlasNerwowy) i atlas.css
import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
const D = path.dirname(fileURLToPath(import.meta.url)), ROB = process.env.ATLAS_ROB || '/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/silnik';
let esbuild = null; for (const k of [ROB, D, '/tmp/claude-0/s/560123589124/scratchpad/t3d']) try { esbuild = createRequire(k + '/x.js')('esbuild'); break; } catch { /* następny katalog */ }
if (!esbuild) { console.error(`Brak esbuild: npm i --prefix ${ROB} esbuild`); process.exit(1); }
const W = process.argv.includes('--do') ? process.argv[process.argv.indexOf('--do') + 1] : D + '/wyjscie'; fs.mkdirSync(W, { recursive: true });
await esbuild.build({ entryPoints: [D + '/src/index.js'], bundle: true, minify: !process.argv.includes('--czytelny'), format: 'iife', loader: { '.webp': 'dataurl' }, globalName: 'AtlasNerwowy', target: ['es2020', 'safari15'], outfile: W + '/atlas.js', legalComments: 'none', logLevel: 'warning', charset: 'utf8', banner: { js: '/* Atlas układu nerwowego i zmysłów. Bryły ciała: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 */' } });
await esbuild.build({ stdin: { contents: fs.readFileSync(D + '/atlas.css', 'utf8') + (fs.existsSync(D + '/panel.css') ? fs.readFileSync(D + '/panel.css', 'utf8') : ''), loader: 'css' }, minify: true, outfile: W + '/atlas.css', logLevel: 'warning', charset: 'utf8' });
for (const f of ['atlas.js', 'atlas.css']) { const b = fs.readFileSync(W + '/' + f); console.log(f, (b.length / 1024).toFixed(1) + ' KB, spakowane', (zlib.gzipSync(b, { level: 9 }).length / 1024).toFixed(1) + ' KB'); }
