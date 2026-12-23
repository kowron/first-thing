// Wtyczka esbuild: wersja 2 = calosc2.js zamiast calosc.js w gra.js, brakujące jeszcze pliki kart = puste, łatki silnika z w2_latki.mjs
import fs from 'fs'; import path from 'path';
export const styl16 = '';
export const karty16 = (D, LATKI = {}) => ({ name: 'wersja2', setup(b) {
  b.onResolve({ filter: /\/swiat\/calosc\.js$/ }, a => a.importer.endsWith('/gra/gra.js') ? { path: D + '/swiat/calosc2.js' } : undefined);
  b.onResolve({ filter: /tresc\/karty(16|20)_\w+\.json$/ }, a => { const p = path.resolve(path.dirname(a.importer), a.path); return fs.existsSync(p) ? { path: p } : { path: p, namespace: 'puste' } });
  b.onLoad({ filter: /.*/, namespace: 'puste' }, a => { console.log('brak jeszcze', path.basename(a.path)); return { contents: '[]', loader: 'json' } });
  b.onLoad({ filter: /\/gra\/.*\.(js|css)$/ }, a => { const f = path.relative(D, a.path), L = LATKI[f]; if (!L) return; let s = fs.readFileSync(a.path, 'utf8'); for (const [x, y] of L) { if (!s.includes(x)) { if (!s.includes(y)) console.log('BRAK', f, x.slice(0, 90)); continue } s = s.replace(x, () => y) } return { contents: s, loader: f.endsWith('.css') ? 'text' : 'js', resolveDir: path.dirname(a.path) } });
} });
