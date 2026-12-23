// Wtyczka esbuild: wersja 2 = calosc2.js zamiast calosc.js w gra.js, brakujące jeszcze pliki kart = puste, łatki silnika z w2_latki.mjs
import fs from 'fs'; import path from 'path';
export const styl16 = '';
export const karty16 = (D, LATKI = {}) => ({ name: 'wersja2', setup(b) {
  b.onResolve({ filter: /\/swiat\/calosc\.js$/ }, a => a.importer == D + '/gra.js' ? { path: D + '/swiat/calosc2.js' } : undefined);
  b.onResolve({ filter: /tresc\/karty(16|20)_\w+\.json$/ }, a => { const p = path.resolve(path.dirname(a.importer), a.path); return fs.existsSync(p) ? { path: p } : { path: p, namespace: 'puste' } });
  // spokojne miejsca kuleczek: wersja 2 ma własne rozmieszczenie (tematy_licz.mjs --2)
  b.onResolve({ filter: /rozmieszczenie_tematy\.json$/ }, () => fs.existsSync(D + '/tresc/rozmieszczenie_tematy2.json') ? { path: D + '/tresc/rozmieszczenie_tematy2.json' } : undefined);
  b.onLoad({ filter: /.*/, namespace: 'puste' }, a => { console.log('brak jeszcze', path.basename(a.path)); return { contents: '[]', loader: 'json' } });
  b.onLoad({ filter: /\.(js|css)$/ }, a => { const f = path.relative(D, a.path).replace(/\\/g, '/'), L = LATKI[f]; if (!L) return; let s = fs.readFileSync(a.path, 'utf8'); for (const w of L) { /* {albo: [[x,y]…]} – pierwszy pasujący; {opcja: [x,y]} – tylko gdy jest */ const [x, y] = w.albo ? w.albo.find(q => s.includes(q[0])) || w.albo[0] : w.opcja || w; if (w.opcja && !s.includes(x)) continue; if (!s.includes(x)) { if (!s.includes(y)) { console.log('BRAK', f, x.slice(0, 90)); process.exitCode = 1; if (!process.env.LUZNO) throw new Error('łatka wersji 2 nie pasuje do ' + f) } continue } s = s.replace(x, () => y) } return { contents: s, loader: f.endsWith('.css') ? 'text' : 'js', resolveDir: path.dirname(a.path) } });
} });
