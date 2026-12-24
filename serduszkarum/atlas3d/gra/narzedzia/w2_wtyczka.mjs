// Wtyczka esbuild: wersja 2 = calosc2.js zamiast calosc.js w gra.js, brakujące jeszcze pliki kart = puste, łatki silnika z w2_latki.mjs
import fs from 'fs'; import path from 'path';
export const styl16 = '';
/** zagęszczone karty (tresc2/karty_A…H.json, decyzja z 23.12, 21:42) zastępują karty15/16; części z listy narzedzia/tresc2.json albo ze zmiennej T2 („ABCD”, „” = stare karty). F zawiera też karty wysp (dawny plik W), B – migdałek (dawny plik 14) */
export const czesci2 = D => { const p = D + '/narzedzia/tresc2.json', L = process.env.T2 != null ? [...process.env.T2] : fs.existsSync(p) ? JSON.parse(fs.readFileSync(p)) : []; return L.filter(x => fs.existsSync(`${D}/tresc2/karty_${x}.json`)) };
const DAWNE = { '14_migdalek': 'B', '16_W': 'F' };
export const karty16 = (D, LATKI = {}) => ({ name: 'wersja2', setup(b) { const T2 = czesci2(D);
  b.onResolve({ filter: /\/swiat\/calosc\.js$/ }, a => a.importer == D + '/gra.js' ? { path: D + '/swiat/calosc2.js' } : undefined);
  b.onResolve({ filter: /tresc\/karty(14|15|16)_\w+\.json$/ }, a => { const n = /karty(\d+_\w+)\.json$/.exec(a.path)[1], x = n.split('_')[1]; if (T2.includes(DAWNE[n])) return { path: path.resolve(path.dirname(a.importer), a.path), namespace: 'zastapione' }; if (!DAWNE[n] && T2.includes(x)) return { path: `${D}/tresc2/karty_${x}.json` } });
  b.onLoad({ filter: /.*/, namespace: 'zastapione' }, () => ({ contents: '[]', loader: 'json' }));
  b.onResolve({ filter: /tresc\/karty(16|20)_\w+\.json$/ }, a => { const p = path.resolve(path.dirname(a.importer), a.path); return fs.existsSync(p) ? { path: p } : { path: p, namespace: 'puste' } });
  // spokojne miejsca kuleczek: wersja 2 ma własne rozmieszczenie (tematy_licz.mjs --2)
  b.onResolve({ filter: /rozmieszczenie_tematy\.json$/ }, () => fs.existsSync(D + '/tresc/rozmieszczenie_tematy2.json') ? { path: D + '/tresc/rozmieszczenie_tematy2.json' } : undefined);
  // [nauka] pytania: wszystkie pliki tresc2/pytania_*.json w jednej liście (dopóki ich nie ma – pytania próbne)
  b.onResolve({ filter: /tresc2\/pytania\.json$/ }, a => ({ path: 'pytania', namespace: 'pytania' })); b.onLoad({ filter: /.*/, namespace: 'pytania' }, () => { const K = D + '/tresc2/', L = fs.readdirSync(K).filter(f => /^pytania_(?!probne)\w+\.json$/.test(f)), F = L.length ? L : fs.existsSync(K + 'pytania_probne.json') ? ['pytania_probne.json'] : [], W = F.flatMap(f => { const x = JSON.parse(fs.readFileSync(K + f)); return Array.isArray(x) ? x : x.pytania || [] }); console.log('pytań', W.length, F.join(' ')); return { contents: JSON.stringify(W), loader: 'json' } });
  b.onLoad({ filter: /.*/, namespace: 'puste' }, a => { console.log('brak jeszcze', path.basename(a.path)); return { contents: '[]', loader: 'json' } });
  b.onLoad({ filter: /\.(js|css)$/ }, a => { const f = path.relative(D, a.path).replace(/\\/g, '/'), L = LATKI[f]; if (!L) return; let s = fs.readFileSync(a.path, 'utf8'); for (const w of L) { /* {albo: [[x,y]…]} – pierwszy pasujący; {opcja: [x,y]} – tylko gdy jest */ const [x, y] = w.albo ? w.albo.find(q => s.includes(q[0])) || w.albo[0] : w.opcja || w; if (w.opcja && !s.includes(x)) continue; if (!s.includes(x)) { if (!s.includes(y)) { console.log('BRAK', f, x.slice(0, 90)); process.exitCode = 1; if (!process.env.LUZNO) throw new Error('łatka wersji 2 nie pasuje do ' + f) } continue } s = s.replace(x, () => y) } return { contents: s, loader: f.endsWith('.css') ? 'text' : 'js', resolveDir: path.dirname(a.path) } });
} });
