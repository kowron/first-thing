// Budowanie schematów.
//   node zbuduj.mjs s-nerw-udowy            jeden schemat (albo kilka) do osobnego katalogu z podglądem: _robocze/s-nerw-udowy/index.html
//   node zbuduj.mjs s-nerw-udowy --do KAT   to samo, do podanego katalogu
//   node zbuduj.mjs wszystko                wspólny wynik: wyjscie/ (tylko osoba scalająca partię)
// Zepsuty plik innego autora nie przeszkadza: przy jednym schemacie w ogóle nie jest czytany, przy „wszystko” zostaje pominięty i wypisany.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
import { zapewnij, sprzatnij, plytkiSchematu, KAT as PODKLADY } from './podklady.mjs';
import { TU, ATLAS, rejestry, sceny, trybySceny, daneSchematu, esbuild, przegladarka, rozbij } from './dane.mjs';

const LIMIT_PACZKI = 170 * 1024, NAJWIECEJ_PACZEK = 17, LIMIT_OBRAZOW = 300 * 1024, NAJWIECEJ_OBRAZOW = 70;                     // strona ma limit plików: na schematy przypada najwyżej 90 (UMOWA, p. 1)
const kb = n => (n / 1024).toFixed(1), gz = b => zlib.gzipSync(b, { level: 9 }).length;
const wspolne = { bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'], legalComments: 'none', charset: 'utf8', logLevel: 'silent', loader: { '.webp': 'dataurl', '.png': 'dataurl', '.json': 'json' } };
/** w paczkach rdzeń nie jest powielany: import z rdzen/klocki.js zamienia się na obiekt AtlasSchematy.klocki */
const zRdzenia = { name: 'rdzen', setup(b) { b.onResolve({ filter: /rdzen\/klocki\.js$/ }, () => ({ path: 'klocki', namespace: 'rdzen' })); b.onLoad({ filter: /.*/, namespace: 'rdzen' }, () => ({ contents: 'module.exports=self.AtlasSchematy.klocki', loader: 'js' })); } };
export const bladBudowania = e => (e.errors?.length ? e.errors.map(x => `${x.location ? path.relative(TU, path.resolve(x.location.file)) + ':' + x.location.line + ' ' : ''}${x.text}`).join('\n') : e.message);

/** plik schematu: identyfikator z s/, albo ścieżka (np. _robocze/s-proba.js) */
export function plik(x) { const p = x.endsWith('.js') ? path.resolve(x) : path.join(TU, 's', x + '.js'); if (!fs.existsSync(p)) throw new Error(`Nie ma pliku ${path.relative(process.cwd(), p)}.`); return p; }
async function paczka(es, nazwa, P) {
  const imp = P.map((q, i) => `import s${i} from ${JSON.stringify(q.plik)};`).join('\n'), lista = P.map((q, i) => `{...s${i},dane:${JSON.stringify(q.dane)}}`).join(',');
  const r = await es.build({ ...wspolne, stdin: { contents: `${imp}\nself.AtlasSchematy.dodaj([${lista}]);`, resolveDir: TU, loader: 'js' }, write: false, plugins: [zRdzenia] }); return Buffer.from(r.outputFiles[0].contents);
}
/** opis schematu odczytany z jego pliku (bez przeglądarki): rodzina, tytuły, temat */
async function opis(es, p) {
  const r = await es.build({ ...wspolne, minify: false, format: 'esm', stdin: { contents: `import s from ${JSON.stringify(p)}; export default { id: s.id, rodzina: s.rodzina, tytul: s.tytul, la: s.la ?? null, temat: s.temat || [], bez: s.bez || null, idy: s.idy || null, calosc: s };`, resolveDir: TU, loader: 'js' }, write: false, platform: 'node' });
  return (await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].contents).toString('base64'))).default;
}

/** spis dla powłoki: jedna zmienna z listą schematów; identyfikatory struktur zapisane raz i podstawiane przy wczytaniu, bo ta sama struktura jest na wielu schematach */
function tekstSpisu(L) { const N = [...new Set(L.flatMap(s => s.cele))].sort(), nr = new Map(N.map((c, i) => [c, i])); return `self.ATLAS_SCHEMATY=(N=>${JSON.stringify(L.map(s => ({ ...s, cele: s.cele.map(c => nr.get(c)) })))}.map(s=>({...s,cele:s.cele.map(i=>N[i])})))(${JSON.stringify(N.join(' '))}.split(' ')${N.length ? '' : '.slice(1)'});\n`; }

export async function zbuduj(lista, wyj, { wszystko = false, podglad = !wszystko, cicho = false } = {}) {
  const es = esbuild(), SC = sceny(), log = cicho ? () => {} : console.log, odrzucone = []; let S = [];
  for (const x of lista) try { const p = plik(x), o = await opis(es, p), sc = SC.get(o.id); if (path.dirname(p) === path.join(TU, 's') && path.basename(p, '.js') !== o.id) throw new Error(`plik nazywa się inaczej niż schemat (id: ${o.id})`); const pl = plytkiSchematu(o.calosc); delete o.calosc; S.push({ ...o, pl, plik: p, sc, dane: daneSchematu(sc, o.temat, o.idy), wzor: !sc }); } catch (e) { odrzucone.push([x, bladBudowania(e)]); }
  if (!S.length) throw new Error('Nie ma czego zbudować.\n' + odrzucone.map(q => q.join(': ')).join('\n'));
  fs.rmSync(wyj, { recursive: true, force: true }); fs.mkdirSync(wyj, { recursive: true });
  // rdzeń i style; miniatura w spisie nie leży w .an-schemat, więc te same reguły obowiązują też w .sch-mini
  const js = await es.build({ ...wspolne, entryPoints: [path.join(TU, 'rdzen/wejscie.js')], write: false }), css = await es.build({ ...wspolne, entryPoints: [path.join(TU, 'rdzen/schematy.css')], write: false });
  const W = { 'schematy.js': Buffer.from(js.outputFiles[0].contents), 'schematy.css': Buffer.from(css.outputFiles[0].text.replaceAll('.an-schemat.sch-mini', '.sch-mini').replaceAll('.an-schemat .', ':is(.an-schemat,.sch-mini) .')) };
  // paczki: ta sama część atlasu i kolejne działy razem, dopóki paczka nie jest za ciężka
  S.sort((a, b) => (a.sc?.kolej ?? 1e9) - (b.sc?.kolej ?? 1e9) || a.id.localeCompare(b.id)); const P = []; let limit = LIMIT_PACZKI;
  for (const s of S) try { s.waga = (await paczka(es, s.id, [s])).length; } catch (e) { odrzucone.push([s.id, bladBudowania(e)]); s.zly = 1; }
  S = S.filter(s => !s.zly); for (;;) { P.length = 0; for (const s of S) { const q = P[P.length - 1], sw = s.sc?.swiat || 'wzor'; if (q && q.swiat === sw && q.waga + s.waga <= limit) { q.L.push(s); q.waga += s.waga; } else P.push({ swiat: sw, waga: s.waga, L: [s] }); } if (P.length <= NAJWIECEJ_PACZEK) break; limit *= 1.2; }
  const nr = {}; for (const q of P) { const ile = P.filter(x => x.swiat === q.swiat).length; q.nazwa = `r-${q.swiat}` + (ile > 1 ? '-' + (nr[q.swiat] = (nr[q.swiat] || 0) + 1) : ''); W[q.nazwa + '.js'] = await paczka(es, q.nazwa, q.L); for (const s of q.L) s.paczka = q.nazwa; }
  // podkłady przekrojów: malują się tylko brakujące; obrazy używane razem trafiają do wspólnych paczek p-*.js, a schemat wczytuje tylko swoje
  if (wszystko) await sprzatnij(S.flatMap(s => s.pl.map(p => p.id))); const GR = zapewnij(S.flatMap(s => s.pl), { log }), OB = new Map(); let lim = LIMIT_OBRAZOW, B = []; for (const s of S) for (const p of s.pl) if (GR[p.id] && !OB.has(p.id)) { const w = 'data:image/webp;base64,' + fs.readFileSync(path.join(PODKLADY, p.id + '.webp')).toString('base64'); OB.set(p.id, { w, waga: w.length }); }
  // obrazy jednego schematu trzymają się razem: grupa idzie do tej z ostatnich paczek, w której zostanie po niej najmniej miejsca; dopiero gdy nigdzie się nie mieści, powstaje nowa
  const GRUPY = []; { const byl = new Set(); for (const s of S) { const L = [...new Set(s.pl.map(p => p.id))].filter(id => OB.has(id) && !byl.has(id)); L.forEach(id => byl.add(id)); if (L.length) GRUPY.push(L); } }
  if (OB.size) for (;;) { B = []; const wloz = L => { const w = L.reduce((a, id) => a + OB.get(id).waga, 0), b = B.slice(-6).filter(b => b.waga + w <= lim).sort((a, c) => c.waga - a.waga)[0]; if (b) { b.L.push(...L); b.waga += w; } else if (w <= lim || L.length === 1) B.push({ waga: w, L: [...L] }); else L.forEach(id => wloz([id])); }; GRUPY.forEach(wloz); if (B.length <= NAJWIECEJ_OBRAZOW) break; lim *= 1.02; }
  B.forEach((b, i) => { b.nazwa = 'p-' + (i + 1); W[b.nazwa + '.js'] = Buffer.from(`self.AtlasSchematy.obrazy({${b.L.map(id => `${JSON.stringify(id)}:{g:${JSON.stringify(GR[id])},url:"${OB.get(id).w}"}`).join(',')}});`); }); const wPaczce = id => B.find(b => b.L.includes(id))?.nazwa;
  for (const f in W) fs.writeFileSync(path.join(wyj, f), W[f]);
  // co da się wybrać na gotowym rysunku – pytamy sam rysunek
  const spis = S.map(s => ({ id: s.id, tytul: s.tytul, la: s.la, grupa: s.sc?.grupa || 'Wzory', kolej: s.sc?.kolej ?? 990000, forma: s.rodzina, tryb: s.sc?.tryb || 'uklad', tryby: trybySceny(s.sc).length > 1 ? trybySceny(s.sc) : undefined, okolice: s.sc?.okolice || [], temat: s.temat, cele: [], p: s.paczka, o: ((L) => (L.length ? L : undefined))([...new Set(s.pl.map(p => wPaczce(p.id)).filter(Boolean))]) })), zapisz = L => fs.writeFileSync(path.join(wyj, 'spis.js'), tekstSpisu(L)); zapisz(spis);
  const b = await przegladarka().launch(), str = await b.newPage({ viewport: { width: 1280, height: 800 } }); fs.writeFileSync(path.join(wyj, '_cele.html'), `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="schematy.css"><body><div class="an"><div class="an-schemat" id="k" style="position:relative;width:1280px;height:800px"></div></div><script src="spis.js"></script><script src="schematy.js"></script>`);
  await str.goto(pathToFileURL(path.join(wyj, '_cele.html')).href);
  for (const q of spis) { const sc = SC.get(q.id), r = await str.evaluate(async ([id, lista]) => { const el = document.getElementById('k'), ekran = { urz: 'tablet', w: 1280, h: 800, pion: false, karta: null, wolne: { x: 0, y: 84, w: 1280, h: 716 } }; try { const s = await AtlasSchematy.otworz(el, { id, ekran, ruch: false, P: {} }), W = s.cele(); for (const x of lista) if (!W.includes(x) && s.jest(x)) W.push(x); s.zwolnij(); return { cele: W }; } catch (e) { return { blad: String(e.message || e).slice(0, 300) }; } }, [q.id, sc?.struktury || []]); if (r.blad) { odrzucone.push([q.id, 'nie rysuje się: ' + r.blad]); q.zly = 1; } else q.cele = r.cele; }
  await b.close(); fs.rmSync(path.join(wyj, '_cele.html')); const dobre = spis.filter(q => !q.zly); zapisz(dobre);
  if (podglad) zrobPodglad(es, wyj, dobre, SC);
  const F = [...Object.keys(W), 'spis.js'].map(f => { const x = fs.readFileSync(path.join(wyj, f)); return [f, x.length, gz(x)]; }); for (const [f, n, g] of F) log(`  ${f.padEnd(26)} ${kb(n).padStart(8)} KB   po spakowaniu ${kb(g).padStart(6)} KB`); log(`  razem ${F.length} plików, ${kb(F.reduce((a, q) => a + q[1], 0))} KB (${kb(F.reduce((a, q) => a + q[2], 0))} KB po spakowaniu); schematów: ${dobre.length}`);
  for (const [x, t] of odrzucone) console.error(`POMINIĘTY ${x}:\n   ${t.replaceAll('\n', '\n   ')}`); return { spis: dobre, odrzucone, pliki: F, wyj, bez: Object.fromEntries(S.filter(s => s.bez).map(s => [s.id, s.bez])) };
}
/** strona podglądu: te same pliki i prosta makieta powłoki (podglad/makieta.js) z danymi samych potrzebnych struktur */
function zrobPodglad(es, wyj, spis, SC) {
  const R = rejestry(), K = {}, bierz = id => { const { baza, czlon } = rozbij(id), q = R.get(baza); if (!q || K[id]) return; K[id] = { id, pl: q.pl + (czlon ? ' ' + czlon.replace(/^c/, 'C').replace(/^th/, 'Th') : ''), la: q.la, skr: q.skr || q.pl.replace(/^nerwy /, 'nn. ').replace(/^nerw /, 'n. ').replace(/^gałęzie /, 'gg. ').replace(/^gałąź /, 'g. ').replace(/^mięsień /, 'm. '), segmenty: q.segmenty, wlokna: q.wlokna, strona: q.strona, czesci: q.czesci }; };
  for (const q of spis) for (const id of [...q.cele, ...q.temat, ...(SC.get(q.id)?.struktury || [])]) bierz(id);
  const kroje = path.join(ATLAS, 'wizja/src/kroje'), url = n => 'data:font/woff2;base64,' + fs.readFileSync(path.join(kroje, n)).toString('base64'), zm = fs.readFileSync(path.join(ATLAS, 'wizja/src/styl/zmienne.css'), 'utf8');
  fs.writeFileSync(path.join(wyj, 'makieta.css'), zm.replace(/url\(\.\.\/kroje\/([^)]+)\)/g, (_, n) => `url(${url(n)})`).replace(':root', '.an') + fs.readFileSync(path.join(TU, 'podglad/makieta.css'), 'utf8'));
  fs.writeFileSync(path.join(wyj, 'rejestr.js'), 'self.MAKIETA_REJESTR=' + JSON.stringify(K) + ';\n'); fs.copyFileSync(path.join(TU, 'podglad/makieta.js'), path.join(wyj, 'makieta.js')); fs.copyFileSync(path.join(TU, 'podglad/index.html'), path.join(wyj, 'index.html'));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const A = process.argv.slice(2), i = A.indexOf('--do'), doo = i >= 0 ? A.splice(i, 2)[1] : null, wszystko = A[0] === 'wszystko'; if (!A.length) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 5).join('\n')); process.exit(1); }
  const lista = wszystko ? fs.readdirSync(path.join(TU, 's')).filter(f => f.endsWith('.js') && !/^\/\/ SZKIC/.test(fs.readFileSync(path.join(TU, 's', f), 'utf8'))).map(f => f.slice(0, -3)) : A, wyj = path.resolve(doo || (wszystko ? path.join(TU, 'wyjscie') : path.join(TU, '_robocze', path.basename(A[0], '.js'))));
  try { const r = await zbuduj(lista, wyj, { wszystko, podglad: !wszystko || !!doo }); console.log(wszystko && !doo ? `wspólny wynik: ${wyj}` : `podgląd: ${wyj}/index.html`); process.exit(r.odrzucone.length ? 1 : 0); } catch (e) { console.error(bladBudowania(e)); process.exit(1); }
}
