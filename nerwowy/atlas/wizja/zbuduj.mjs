// Składa wzorzec i wzornik z plików w src/.  Użycie: node zbuduj.mjs /ścieżka/do/node_modules   (potrzebne: esbuild, three)
import { createRequire } from 'node:module'; import { dirname, resolve } from 'node:path'; import { fileURLToPath } from 'node:url';
const M = resolve(process.argv[2] || 'node_modules'), W = dirname(fileURLToPath(import.meta.url)), { build } = createRequire(M + '/')('esbuild');
for (const [z, d] of [['start', 'atlas'], ['wzornik', 'wzornik']]) await build({ entryPoints: [`${W}/src/${z}.js`], bundle: true, format: 'iife', minify: true, outfile: `${W}/${d}.js`, nodePaths: [M], logLevel: 'warning', legalComments: 'none', banner: { js: '/* Wzorzec atlasu układu nerwowego. three.js (MIT). Modele: patrz dane/LICENCJE.md */' } });
console.log('gotowe: atlas.js, wzornik.js');
