// Początek pracy nad schematem: node nowy.mjs s-splot-szyjny   (albo cała paczka z kolejki: node nowy.mjs p-splot-szyjny; same płytki przekrojów: node nowy.mjs plytki)
// Zakłada s/<id>.js z wzoru rodziny (istniejącego pliku nie rusza) i wypisuje kartę zadania: co pokazać, w jakiej kolejności, skąd, jak podpisać. Karta zostaje w _robocze/<id>/karta.txt.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { TU, DANE, RODZINY, rejestry, sceny, kolejka, rodzinaSceny, rozbij } from './dane.mjs';

const ZR = '/tmp/claude-0/s/560123589124/scratchpad/nerw', PRZYKLAD = { splot: 's/s-splot-ramienny.js', drzewko: 's/s-nerw-twarzowy.js', droga: 's/s-droga-korowo-rdzeniowa.js' }, TOM = { IV: 'osr', V: 'obw' };
/** nazwa z rejestru → napis na schemacie: skróty jak na rycinach */
const SKR = [[/(^|\s)nerwy(?=\s)/gi, '$1nn.'], [/(^|\s)nerw(u|owi|em)?(?=\s)/gi, '$1n.'], [/(^|\s)gałęzie(?=\s)/gi, '$1gg.'], [/(^|\s)gał(ąź|ęzi)(?=\s)/gi, '$1g.'], [/(^|\s)mięśnie(?=\s)/gi, '$1mm.'], [/(^|\s)mięś?(sień|śnia|śniem)(?=\s)/gi, '$1m.'], [/(^|\s)tętnice(?=\s)/gi, '$1tt.'], [/(^|\s)tętnic(a|y|ę)(?=\s)/gi, '$1t.'], [/(^|\s)żyły(?=\s)/gi, '$1żż.'], [/(^|\s)żył(a|ę)(?=\s)/gi, '$1ż.']];
const SKL = [[/^nervi\b/, 'nn.'], [/^rami\b/, 'rr.'], [/^musculi\b/, 'mm.'], [/^arteriae\b/, 'aa.'], [/^venae\b/, 'vv.'], [/\bnerv(us|i|o|um)\b/g, 'n.'], [/\bram(us|i|o|um)\b/g, 'r.'], [/\bmuscul(us|i|o|um)\b/g, 'm.'], [/\barteria(e|m)?\b/g, 'a.'], [/\bvena(e|m)?\b/g, 'v.']];      // na początku nazwy liczba mnoga, dalej dopełniacz
export const napis = q => q.skr || SKR.reduce((t, [a, b]) => t.replace(a, b), q.pl), lacina = q => (q.la ? SKL.reduce((t, [a, b]) => t.replace(a, b), q.la) : '');
const lista = (L, n = 99) => (L || []).slice(0, n).join(', '), zakresy = t => [...String(t || '').matchAll(/t\. (IV|V), s\. ([\d–, -]+)/g)].flatMap(([, tom, s]) => s.split(',').map(x => x.trim()).filter(Boolean).map(x => { const [a, b] = x.split(/[–-]/).map(Number); return [TOM[tom], a, b && b >= a ? b : a]; })).filter(x => x[1]);
export async function plytki() { const W = []; for (const f of fs.readdirSync(path.join(TU, 'plytki')).filter(f => f.endsWith('.js')).sort()) { const p = (await import(pathToFileURL(path.join(TU, 'plytki', f)))).default; if (p?.pola) W.push(`  ${f} – ${p.nazwa}, ${p.poziom} (${p.str || ''}) · pola: ${lista(p.pola.map(q => q.cel).filter(Boolean))}${Object.keys(p.drogi || {}).length ? ` · drogi: ${lista(Object.keys(p.drogi))}` : ''}`); } return W; }

/** osie na ciele (do pola os3d odcinka): identyfikator → klucze z danych silnika */
let OS; function osie(id) { if (!OS) { OS = new Map(); const k = path.join(DANE, 'nerwy/gotowe'); for (const f of fs.existsSync(k) ? fs.readdirSync(k).filter(f => f.endsWith('.json')) : []) try { for (const q of JSON.parse(fs.readFileSync(path.join(k, f), 'utf8')).struktury || []) if (q.krzywe?.length) { if (!OS.has(q.id)) OS.set(q.id, []); OS.get(q.id).push(q.cz != null ? `${q.id}#${q.cz}${q.ozn ? ` (${q.ozn})` : ''}` : q.id); } } catch { /* plik właśnie zapisywany przez kogoś innego */ } } return OS.get(id) || []; }

export async function karta(sc) {
  const R = rejestry(), K = kolejka(sc.id) || {}, rodz = rodzinaSceny(sc), W = [], pis = t => W.push(t), wzor = fs.existsSync(path.join(TU, 'wzory', rodz + '.js'));
  pis(`${sc.id} · ${sc.tytul}`); pis(`rodzina: ${RODZINY[rodz]} („${rodz}”)${wzor ? ` · wzór: wzory/${rodz}.js${PRZYKLAD[rodz] ? ` · pełny przykład: ${PRZYKLAD[rodz]}` : ''}` : ' · UWAGA: ta rodzina nie ma jeszcze wzoru'}${K.fala ? ` · fala ${K.fala}, trud ${K.trud}` : ''}${K.razem_z?.length ? ` · do zrobienia razem z: ${lista(K.razem_z)}` : ''}`);
  pis(`co pokazuje: ${sc.pokazuje}`); pis(`strony: ${sc.strony}`); const Z = zakresy(sc.strony); if (Z.length) pis('  tekst: ' + Z.map(([t, a, b]) => `python3 ${ZR}/czyt.py ${t} ${a} ${b}`).join(' ; '));
  for (const r of sc.ryciny || []) { const f = `${ZR}/zrodla/strony/${TOM[r.tom]}_s${String(r.s).padStart(3, '0')}.png`; pis(`  ryc. ${r.nr} (t. ${r.tom}, s. ${r.s}) – porównaj układ: ${fs.existsSync(f) ? f : 'brak obrazu strony'}`); }
  if (sc.kroki?.length) { pis('\nkolejność rysowania i nauki:'); sc.kroki.forEach((k, i) => pis(`  ${i + 1}. ${k.tytul}: ${lista(k.struktury)}`)); }
  for (const [pole, t] of [['cele', 'dokąd to prowadzi'], ['tlo', 'w tle'], ['pary', 'zestawienia'], ['wersje', 'wersje'], ['uszkodzenia', 'skutki uszkodzeń (do „poCieciu”)']]) if (sc[pole]?.length) pis(`\n${t}:\n` + sc[pole].map(x => '  · ' + (typeof x === 'string' ? x : JSON.stringify(x))).join('\n'));
  if (sc.miesnie) pis('\nmięśnie (dołączą się do kart same):\n' + Object.entries(sc.miesnie).map(([k, v]) => `  ${k}: ${lista(v)}`).join('\n'));
  pis(`\nstruktury (${sc.struktury.length}); ● nazwa widoczna od razu, ○ dopiero po dotknięciu (poziom: 2 albo 3):`); pis('  identyfikator | napis | łacina | strona | poziom'); const pod = new Set(sc.podpisy || []);
  for (const id of sc.struktury) { const q = R.get(id); if (!q) { pis(`  ? ${id} – nie ma w rejestrze`); continue; } const p = q.poziom_schemat || 1; pis(`  ${pod.has(id) || p === 1 ? '●' : '○'} ${id} | ${napis(q)} | ${lacina(q) || '–'} | ${q.strona}${q.strona_dod ? ` (${q.strona_dod})` : ''} | ${p}`);
    const d = [['skad', 'od'], ['dokad', 'do'], ['czesci', 'części'], ['zaopatruje', 'zaopatruje'], ['laczy', 'łączy'], ['seria', 'człony']].filter(([k]) => q[k]?.length).map(([k, t]) => `${t}: ${lista(q[k], 14)}`); if (q.segmenty) d.push('segmenty: ' + q.segmenty); if (q.wlokna?.length) d.push('włókna: ' + lista(q.wlokna)); if (q.przewodzi) d.push('przewodzi: ' + q.przewodzi); if (q.czynnosc) d.push('czynność: ' + q.czynnosc);
    if (q.neurony) d.push('neurony: ' + q.neurony.map(n => `${n.nr}. ${lista(n.cialo)} → ${lista(n.wlokna)}`).join('; ')); if (q.przebieg) d.push('przebieg: ' + q.przebieg.map(n => `${n.pietro} (${lista(n.przez)})`).join(' → ')); if (q.skrzyzowanie) d.push(`skrzyżowanie: ${q.skrzyzowanie.jest}${q.skrzyzowanie.gdzie ? `, ${lista([].concat(q.skrzyzowanie.gdzie))}` : ''}${q.skrzyzowanie.opis ? ` (${q.skrzyzowanie.opis})` : ''}`); if (q.uwaga) d.push('uwaga: ' + q.uwaga); if (['splot', 'drzewko'].includes(rodz)) { const o = osie(id); if (o.length) d.push('oś na ciele (os3d): ' + lista([...new Set(o)], 12)); } if (d.length) pis('      ' + d.join(' · ')); }
  if (sc.uwagi) pis('\nuwagi ze spisu scen: ' + sc.uwagi); if (sc.powiazane?.length) pis('schematy pokrewne: ' + lista(sc.powiazane));
  if (['droga', 'przekroj'].includes(rodz)) { pis('\ngotowe płytki przekrojów (plytki/):'); W.push(...await plytki()); }
  return W.join('\n');
}
/** plik schematu z wzoru rodziny, z wpisanym identyfikatorem, tytułem, łaciną i tematem */
export function zaloz(sc) {
  const rodz = rodzinaSceny(sc), wz = path.join(TU, 'wzory', rodz + '.js'), do_ = path.join(TU, 's', sc.id + '.js'); if (fs.existsSync(do_)) return `plik już jest: ${do_} – poprawiaj go, nie zaczynaj od nowa`; if (!fs.existsSync(wz)) return `rodzina „${RODZINY[rodz]}” nie ma jeszcze wzoru – pliku nie założono`;
  const R = rejestry(), nazwa = sc.id.slice(2), glowna = [nazwa, ...(sc.podpisy || []), ...sc.struktury].find(id => R.has(id)), q = R.get(glowna), t = sc.tytul.split(/ – | - |: /)[0], S = x => JSON.stringify(x).slice(1, -1).replace(/\\"/g, '"').replace(/'/g, '’');
  fs.writeFileSync(do_, fs.readFileSync(wz, 'utf8').replace(/id: 's-wzor-[a-z-]+'/, `id: '${sc.id}'`).replace(/tytul: 'Wzór: [^']*', la: '[^']*'/, `tytul: '${S(t.length <= 30 ? t : t.slice(0, 30))}', la: ${q?.la ? `'${q.la}'` : 'null'}`).replace(/temat: \[[^\]]*\]/, `temat: ['${glowna}']`)); return `założono: ${do_} (z wzoru; zostały w nim struktury wzoru – zastąp je swoimi)`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const A = process.argv.slice(2), tylko = A.includes('--tylko-karta'), L = A.filter(x => !x.startsWith('--')); if (!L.length) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(0, 2).join('\n')); process.exit(1); }
  if (L[0] === 'plytki') { console.log((await plytki()).join('\n')); process.exit(0); }
  const ids = L.flatMap(x => { if (!x.startsWith('p-')) return [x]; const p = JSON.parse(fs.readFileSync(path.join(DANE, 'kolejka.json'), 'utf8')).paczki.find(q => q.id === x); if (!p) { console.log(`nie ma paczki ${x} w dane/kolejka.json`); process.exit(1); } if (p.uwagi?.length) console.log('uwagi do paczki: ' + p.uwagi.join(' · ')); return p.schematy; }); let zle = 0;
  for (const id of ids) { const sc = sceny().get(id); if (!sc) { console.log(`nie ma schematu ${id} w dane/sceny_*.json`); zle++; continue; } const k = await karta(sc), kat = path.join(TU, '_robocze', id); fs.mkdirSync(kat, { recursive: true }); fs.writeFileSync(path.join(kat, 'karta.txt'), k + '\n'); console.log('\n' + k + '\n'); if (!tylko) console.log(zaloz(sc)); } process.exit(zle ? 1 : 0);
}
