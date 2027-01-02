// node gra/narzedzia/panel_buduj.mjs – strona próbna panelu: gra/podglad/panel/panel.html (kopia gra.js z dołożonymi uchwytami, o które prosi panel).
// node gra/narzedzia/panel_buduj.mjs --stary-silnik – to samo z niezmienioną gra.js (sprawdzian zgodności wstecz)
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { execFileSync } from 'child_process';
const G = path.dirname(path.dirname(fileURLToPath(import.meta.url))), T3 = path.dirname(G), W = G + '/podglad/panel', require = createRequire(T3 + '/node_modules/x.js'), { build } = require('esbuild'), stary = process.argv.includes('--stary-silnik');
execFileSync(process.execPath, [G + '/narzedzia/panel_gen.mjs'], { stdio: 'inherit' });
let s = fs.readFileSync(G + '/gra.js', 'utf8').replace(/from '\.\//g, "from '../../");
const brak = [];
const z = (co, na) => { if (stary) return; if (!s.includes(co)) { brak.push(co.slice(0, 70)); return } s = s.replace(co, () => na) };
// uchwyty dla panelu (te same prośby co w USTALENIA.md, dział GRA)
z("na: { pauza: v => { S.pauza = v; if (!v) budz() },", "na: { idz: m => idz(m), odrysuj: () => rysunek(.001), pauza: v => { S.pauza = v; if (!v) budz() },");
z("const jak = o.jakosc || (", "const jak = o.jakosc || P.jakosc?.jak || (");
z("min(devicePixelRatio || 1, P.dot ? 1.6 : 1.75)", "min(devicePixelRatio || 1, P.jakosc?.dpr || (P.dot ? 1.6 : 1.75))");
z("{ jakosc: P.dot ? (P.G.clientWidth > 700 ? 'tablet' : 'telefon') : 'komputer', cien: false }", "{ jakosc: P.jakosc?.maska || (P.dot ? (P.G.clientWidth > 700 ? 'tablet' : 'telefon') : 'komputer'), cien: false }");
z("mapka([p.x, -p.z])", "mapka([p.x, -p.z, p.y])");
z("const fv = (P.dot && kam.aspect < 1 ? 68 : 58) + min(10, (g.pchnieta || 0) * .9) + (", "const fv = (P.dot && kam.aspect < 1 ? 68 : 58) + (P.ust?.spokoj ? 0 : 1) * min(10, (g.pchnieta || 0) * .9) + (P.ust?.spokoj ? 0 : 1) * (");
z("  // — nastrój (mgła, światło) płynnie", `  // „zabierz mnie tam” z dziennika: najpierw karty rozmieszczone w świecie, potem odcinek toru
  function idz(m) {
    const przed = (sw, k) => Math.max(sw === G0 ? 8 : 6, k.s - sw.ru.skala(k.s)), bok = (sw, s, k) => sw.ru.promien(s) * Math.sin(k.th) * .5;
    let k = G0.karty.find(x => x.karta == m.id); if (k) { const s = przed(G0, k); skocz(s); postaw(G0, s, bok(G0, s, k), 0, .5); return true }
    if (/komorka|gruczol|warstwa/.test(m.typ)) { mikro(); for (const sw of [zb.gruczol, zb.sciana]) { k = sw.karty.find(x => x.karta == m.id); if (k) { postaw(sw, przed(sw, k), 0, 0); ustawNastroj(1); P.karta(null); kart = null; return true } } }
    const q = G0.K.find(q => q.tor == m.tor && m.s >= q.od - .02 && m.s <= q.do + .02); if (!q) return false;
    skocz(q.s0 + (q.s1 - q.s0) * cl((m.s - q.od) / (q.do - q.od))); return true
  }
  // — nastrój (mgła, światło) płynnie`);
if (brak.length) { console.error('BRAK w gra.js (zmienił się silnik?):', brak); process.exit(1) }
fs.writeFileSync(W + '/panel_gra.js', s);
const m = G + '/maskotki/maskotka.js', karty = fs.readdirSync(G + '/tresc').filter(f => /^karty\d+_\w+\.json$/.test(f)).map(f => G + '/tresc/' + f);
const we = `import {Gra} from '${W}/panel_gra.js'; import css from '${G}/panel.css'; import trasa from '${G}/trasa.json'; import tz from '${G}/tory/tor_zoladek.json'; import karty0 from '${G}/tresc/_proba_wzor.json'; ${karty.map((f, i) => `import t${i} from '${f}';`).join(' ')} import rozmieszczenie from '${G}/tresc/rozmieszczenie.json'; import {maskotka} from '${m}'; const st=document.createElement('style'); st.textContent=css; document.head.append(st); window.GRA=Gra; window.DANE={trasa,tory:tz.tory,karty:[...karty0${karty.map((f, i) => `,...t${i}`).join('')}],rozmieszczenie,maskotka};`;
await build({ stdin: { contents: we, resolveDir: G, loader: 'js' }, bundle: true, minify: true, format: 'iife', target: ['es2021', 'safari15'], outfile: W + '/panel.out.js', loader: { '.css': 'text', '.json': 'json' }, nodePaths: [T3 + '/node_modules'], legalComments: 'none', logLevel: 'warning' });
fs.writeFileSync(W + '/panel.html', fs.readFileSync(G + '/podglad/gra.html', 'utf8').replace('src="gra.out.js"', 'src="panel.out.js"'));
fs.mkdirSync(W + '/preparaty', { recursive: true }); for (const f of fs.existsSync(G + '/preparaty') ? fs.readdirSync(G + '/preparaty').filter(f => /\.(webp|jpg|png)$/.test(f)) : []) fs.copyFileSync(G + '/preparaty/' + f, W + '/preparaty/' + f);
console.log('panel.html', Math.round(fs.statSync(W + '/panel.out.js').size / 1024), 'KB', stary ? '(gra.js bez zmian)' : '(gra.js z uchwytami)');
