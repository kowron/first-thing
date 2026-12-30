// Budowanie silnika i powłoki: node silnik/zbuduj.mjs [--do KATALOG]   → atlas.js (zwykły skrypt, globalnie AtlasNerwowy) i atlas.css; domyślnie do silnik/wyjscie
import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
const D = path.dirname(fileURLToPath(import.meta.url)), ROB = process.env.ATLAS_ROB || '/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/silnik';
let esbuild = null; for (const k of [ROB, D, '/tmp/claude-0/s/560123589124/scratchpad/t3d']) try { esbuild = createRequire(k + '/x.js')('esbuild'); break; } catch { /* następny katalog */ }
if (!esbuild) { console.error(`Brak esbuild: npm i --prefix ${ROB} esbuild`); process.exit(1); }
const W = process.argv.includes('--do') ? process.argv[process.argv.indexOf('--do') + 1] : D + '/wyjscie', wspolne = { bundle: true, minify: !process.argv.includes('--czytelny'), loader: { '.webp': 'dataurl' }, target: ['es2020', 'safari15'], legalComments: 'none', logLevel: 'warning', charset: 'utf8' }; fs.mkdirSync(W, { recursive: true });
// „Pomiar płynności” (wydanie robocze): wyłącznik to PRZYCISK_POMIARU w narzedzia/zbuduj.py. Wyłączony – w atlas.js nie ma przycisku, a plików pomiar.* nie ma wcale
const POMIAR = process.env.ATLAS_POMIAR !== '0';
for (const f of ['pomiar.js', 'pomiar.css']) fs.rmSync(W + '/' + f, { force: true });
if (POMIAR) { await esbuild.build({ ...wspolne, entryPoints: [D + '/powloka/pomiar/pomiar.js'], format: 'iife', globalName: 'AtlasPomiar', outfile: W + '/pomiar.js' }); await esbuild.build({ ...wspolne, entryPoints: [D + '/powloka/pomiar/pomiar.css'], outfile: W + '/pomiar.css' }); }
await esbuild.build({ ...wspolne, define: { ATLAS_POMIAR: String(POMIAR) }, entryPoints: [D + '/src/index.js'], format: 'iife', globalName: 'AtlasNerwowy', outfile: W + '/atlas.js', banner: { js: '/* Atlas układu nerwowego i zmysłów. Bryły ciała: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 */' } });
await esbuild.build({ ...wspolne, entryPoints: [D + '/styl.css'], outfile: W + '/atlas.css', external: ['grafika/znaki/*'] });      // pięć kamei zmysłów to osobne pliki: przeglądarka pobiera je dopiero w trybie Zmysły
fs.mkdirSync(W + '/grafika/znaki', { recursive: true }); for (const f of fs.readdirSync(D + '/powloka/grafika/znaki')) fs.copyFileSync(D + '/powloka/grafika/znaki/' + f, W + '/grafika/znaki/' + f);
for (const f of ['atlas.js', 'atlas.css']) { const b = fs.readFileSync(W + '/' + f); console.log(f, (b.length / 1024).toFixed(1) + ' KB, spakowane', (zlib.gzipSync(b, { level: 9 }).length / 1024).toFixed(1) + ' KB'); }
