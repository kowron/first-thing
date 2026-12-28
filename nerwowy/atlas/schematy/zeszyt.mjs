// ZESZYT WYKONAWCY – jedno polecenie na całą paczkę z kolejki:
//   node zeszyt.mjs p-dwa-neurony            stan paczki i 5 następnych schematów: zakłada szkice w s/ i wypisuje je razem ze źródłami
//   node zeszyt.mjs p-dwa-neurony --po 10    więcej naraz (albo --po 0 – tylko stan)
//   node zeszyt.mjs s-nerw-udowy s-…         wybrane schematy
// Szkic ma w pierwszym wierszu „// SZKIC”; budowanie i strona go pomijają, dopóki tego wiersza nie usuniesz. Stan bierze się z plików i z ostatniej kontroli.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { pathToFileURL } from 'node:url';
import { TU, DANE, RODZINY, sceny, rodzinaSceny, tylkoTu } from './dane.mjs';
import { plik } from './szkielet.mjs';

const ZR = '/tmp/claude-0/s/560123589124/scratchpad/nerw', TOM = { IV: 'osr', V: 'obw' }, WYNIKI = path.join(TU, '_robocze/kontrola'), PIERWSZY = '// SZKIC – usuń ten wiersz, gdy schemat jest gotowy';
const adres = id => path.join(TU, 's', id + '.js'), zakresy = t => [...String(t || '').matchAll(/t\. (IV|V), s\. ([\d–, -]+)/g)].flatMap(([, tom, s]) => s.split(',').map(x => x.trim()).filter(Boolean).map(x => { const [a, b] = x.split(/[–-]/).map(Number); return [TOM[tom], a, b && b >= a ? b : a]; })).filter(x => x[1]);
export const skrot = f => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 12), czySzkic = f => /^\/\/ SZKIC/.test(fs.readFileSync(f, 'utf8'));
/** wynik kontroli zapamiętany razem ze skrótem pliku: po zmianie pliku przestaje się liczyć */
export function zapiszWynik(id, f, bledy) { fs.mkdirSync(WYNIKI, { recursive: true }); fs.writeFileSync(path.join(WYNIKI, id + '.json'), JSON.stringify({ skrot: skrot(f), bledy })); }
/** 'brak' – nie zaczęty · 'szkic' · 'blad' – kontrola znalazła błędy · 'niesprawdzony' – gotowy, ale bez kontroli po ostatniej zmianie · 'gotowy' */
export function stan(id) { const f = adres(id), w = path.join(WYNIKI, id + '.json'); if (!fs.existsSync(f)) return { s: 'brak' }; if (czySzkic(f)) return { s: 'szkic' }; const r = fs.existsSync(w) ? JSON.parse(fs.readFileSync(w, 'utf8')) : null; return !r || r.skrot !== skrot(f) ? { s: 'niesprawdzony' } : r.bledy.length ? { s: 'blad', b: r.bledy } : { s: 'gotowy' }; }
export function paczka(id) { const p = JSON.parse(fs.readFileSync(path.join(DANE, 'kolejka.json'), 'utf8')).paczki.find(q => q.id === id); if (!p) throw new Error(`Nie ma paczki ${id} w dane/kolejka.json.`); return p; }
const ZNAK = { gotowy: '✓ zrobione', blad: '✗ z błędem kontroli', niesprawdzony: '? gotowe, bez kontroli', szkic: '… szkic', brak: '○ do zrobienia' };
function pokazStan(p) { const G = {}; for (const id of p.schematy) { const { s, b } = stan(id); (G[s] ||= []).push(id + (b ? ` (${b.join('; ')})` : '')); } console.log(`${p.id} · ${p.rodzina} · ${p.schematy.length} schematów`); for (const s in ZNAK) if (G[s]) console.log(`${ZNAK[s]}: ${G[s].length}${['gotowy', 'brak'].includes(s) && G[s].length > 12 ? '' : ' – ' + G[s].join(', ')}`); }
/** źródła i sam plik; to jest całe zadanie */
export function karta(sc) {
  const W = [`══ ${sc.id} · ${sc.tytul} · ${RODZINY[rodzinaSceny(sc)]}`, `pokazuje: ${sc.pokazuje}`], Z = zakresy(sc.strony); W.push(`Bochenek: ${sc.strony}${Z.length ? ' → ' + Z.map(([t, a, b]) => `$CZYT ${t} ${a} ${b}`).join(' ; ') : ''}`);
  const Y = (sc.ryciny || []).map(r => { const f = `${TOM[r.tom]}_s${String(r.s).padStart(3, '0')}.png`; return `ryc. ${r.nr} – ${fs.existsSync(`${ZR}/zrodla/strony/${f}`) ? '$STR/' + f : `t. ${r.tom}, s. ${r.s} (brak obrazu)`}`; }); if (Y.length) W.push(Y.join(' · '));
  const T = tylkoTu(sc); if (T.length) W.push('muszą być (nie ma ich nigdzie indziej): ' + T.join(', ')); if (sc.uklad_z_opisu) W.push('NIE MA NA RYCINIE: ' + sc.uklad_z_opisu); if (sc.wyjatek) W.push('wyjątek (tego nie widać na postaci): ' + sc.wyjatek); if (sc.uwagi) W.push('uwagi: ' + sc.uwagi); if (sc.uszkodzenia?.length) W.push('po uszkodzeniu: ' + sc.uszkodzenia.map(x => (typeof x === 'string' ? x : Object.values(x).flat().join(' – '))).join(' · ')); return W.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const A = process.argv.slice(2), po = A.includes('--po') ? +A.splice(A.indexOf('--po'), 2)[1] : 5; if (!A.length) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(0, 5).join('\n')); process.exit(1); }
  let L = A; if (A[0].startsWith('p-')) { const p = paczka(A[0]); pokazStan(p); if (p.uwagi?.length) console.log('uwagi do paczki: ' + p.uwagi.join(' · ')); L = p.schematy.filter(id => ['brak', 'szkic', 'blad'].includes(stan(id).s)).slice(0, po); if (L.length) console.log(`\nnastępne: ${L.length}`); }
  if (L.length) console.log(`CZYT="python3 ${ZR}/czyt.py"   STR=${ZR}/zrodla/strony`);
  for (const id of L) { const sc = sceny().get(id); if (!sc) { console.log(`\nnie ma schematu ${id} w dane/sceny_*.json`); continue; } const f = adres(id); if (!fs.existsSync(f)) fs.writeFileSync(f, PIERWSZY + '\n' + plik(sc)); console.log(`\n${karta(sc)}\n── s/${id}.js${czySzkic(f) ? '' : ' (już bez znacznika szkicu)'}\n${fs.readFileSync(f, 'utf8').split('\n').slice(czySzkic(f) ? 2 : 1).join('\n').trimEnd()}`); }
}
