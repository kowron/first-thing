// Czy opisy w atlasie nie powtarzają zdań z książki (repozytorium jest publiczne). Trafienie: wspólny ciąg ≥ 8 słów
// albo ≥ 70% zdania w ciągach (po ≥ 4 słowa) wziętych z książki. Jedna długa nazwa (≥ 8 słów pod rząd jak w książce)
// też jest trafieniem, choć to nazwa – czytana z pól nazw w JSON i z każdego innego miejsca. Teksty: wszystko z listy MIEJSCA – w źródłach JS i Pythona
// napisy i komentarze, w JSON wartości pól opisowych.
//   node kontrola_tekst.mjs [plik lub katalog …] [--dlugie] [--wyliczenia]      kod wyjścia 1 = są zdania do przepisania
// Przed wysyłką na stronę ten sam sprawdzian idzie po zbudowanym wydaniu: node kontrola_tekst.mjs --dlugie KATALOG_WYDANIA
// (--dlugie zgłasza tylko ciągi ≥ 8 słów: w paczkach są spisy nazw i identyfikatorów, krótkie zbieżności to tam szum).
// Książka leży w katalogu roboczym (ATLAS_SCRATCH albo ATLAS_KSIAZKA), bez niej sprawdzian się pomija. Niczego nie zapisuje do plików.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const TU = path.dirname(fileURLToPath(import.meta.url)), DANE = path.join(TU, '..', 'dane');
const KSIAZKA = process.env.ATLAS_KSIAZKA || (process.env.ATLAS_SCRATCH || '/tmp/claude-0/s/560123589124/scratchpad') + '/nerw/zrodla/tekst';
// W tym, co widzi czytelnik, nie ma nazwiska autora podręcznika (źródło to samo „t. IV, s. 316”); komentarze w kodzie się nie liczą.
const NAZWISKO = /bochen(e?k)/i, zNazwiskiem = ['schematy/wyjscie', 'schematy/rdzen', 'schematy/rdzen/rodziny', 'schematy/s', 'schematy/plytki', 'silnik/powloka'].flatMap(k => { const d = path.join(TU, '..', k); return fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.js')).map(f => path.join(d, f)) : []; })
  .filter(f => NAZWISKO.test(fs.readFileSync(f, 'utf8').replace(/(^|\s)\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '')));
if (zNazwiskiem.length) { console.log('NAZWISKO autora widoczne w: ' + zNazwiskiem.map(f => path.relative(path.join(TU, '..'), f)).join(', ')); process.exitCode = 1; }
if (!fs.existsSync(KSIAZKA)) { console.log('brak tekstu książki, pominięto'); process.exit(); }

// same litery i cyfry, bez znaków polskich – rozpoznany tekst książki gubi je nierówno
const slowa = t => t.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+/g) || [];

const B = [], strona = [], gdzie = new Map();
for (const f of fs.readdirSync(KSIAZKA).filter(f => f.endsWith('.txt')).sort())
  for (const w of slowa(fs.readFileSync(path.join(KSIAZKA, f), 'utf8').replace(/-\s*\n\s*/g, ''))) { B.push(w); strona.push(f.replace('.txt', '').replace('_s', ' s. ')); }
for (let i = 0; i + 3 < B.length; i++) { const k = B[i] + ' ' + B[i + 1] + ' ' + B[i + 2] + ' ' + B[i + 3]; (gdzie.get(k) || gdzie.set(k, []).get(k)).push(i); }

function porownaj(S) {
  const w = new Array(S.length).fill(false); let naj = 0, gdzieNaj = '';
  for (let i = 0; i + 3 < S.length; i++) for (const p of gdzie.get(S.slice(i, i + 4).join(' ')) || []) {
    let k = 4; while (i + k < S.length && B[p + k] === S[i + k]) k++;
    w.fill(true, i, i + k); if (k > naj) { naj = k; gdzieNaj = strona[p]; }
  }
  return { naj, pokrycie: w.filter(Boolean).length / S.length, strona: gdzieNaj };
}

// wyliczenie nazw: same nazwy jedna po drugiej – bez orzeczenia i bez przyimków (te robią z nazw opis położenia)
const rejestry = fs.readdirSync(DANE).filter(f => /^rejestr_.*\.json$/.test(f)).sort().map(f => [f, JSON.parse(fs.readFileSync(path.join(DANE, f), 'utf8'))]);
const nazwy = new Set(), ident = new Set(), calaNazwa = new Set(), rdzen = w => w.slice(0, Math.max(3, Math.min(5, w.length - 1)));
for (const [, d] of rejestry) for (const s of [...d.struktury, ...(d.odsylacze || [])]) {
  if (s.id.includes('-')) ident.add(s.id);
  for (const n of [s.pl, s.la, s.skr, ...[s.inne, s.inne_pl, s.inne_la].flat()]) if (n) calaNazwa.add(slowa(n).join(' '));
  for (const n of [s.pl, s.skr, ...(Array.isArray(s.inne) ? s.inne : [s.inne])]) if (n) slowa(n).forEach(w => { for (let k = 3; k <= 5; k++) nazwy.add(w.slice(0, k)); });
}
const SPOJKI = new Set('i oraz a albo lub'.split(' '));
const PRZYIMKI = new Set('z w do od na po ze we przez pod nad przy ku dla za o u bez miedzy obok'.split(' '));
const ORZECZENIE = /^(jest|sa|ma|maja|sie|dzieli|daje|daja|idzie|ida)$|(uje|uja|odzi|odza|iegnie|iegna|worzy|worza|aczy|acza|ezy|eza|era|eraja|ega|egaja|ika|ikaja|acza|dziela|ylega|pada|yka|ykaja)$/;
const BEZ_ZNACZENIA = /^([ivx]+|\d+|[a-z]|mm|nn|tt)$/;          // numery, skróty „m.”, „nn.”
const wyliczenie = S => { if (calaNazwa.has(S.join(' '))) return true; const T = S.filter(w => !SPOJKI.has(w) && !BEZ_ZNACZENIA.test(w)); return !S.some(w => ORZECZENIE.test(w) || PRZYIMKI.has(w)) &&
  (S.includes('m') || S.includes('mm') || T.filter(w => nazwy.has(rdzen(w))).length >= .8 * T.length); };       // „m. …, m. …” to lista mięśni

// napisy i komentarze ze źródła JS, z numerem wiersza
function zeZrodla(src) {
  const W = []; let i = 0, nr = 1, przed = '(';
  const dodaj = (t, od) => t.split('\n').forEach((c, k) => W.push([c, od + k])), wiersze = t => t.split('\n').length - 1;
  while (i < src.length) {
    const c = src[i], d = src[i + 1];
    if (c === '/' && d === '/') { let j = src.indexOf('\n', i); if (j < 0) j = src.length; dodaj(src.slice(i + 2, j), nr); i = j; continue; }
    if (c === '/' && d === '*') { const j = src.indexOf('*/', i + 2), t = src.slice(i + 2, j); W.push([t.replace(/\n\s*\*?/g, ' '), nr]); nr += wiersze(t); i = j + 2; continue; }
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1, t = ''; while (j < src.length && src[j] !== c) { if (src[j] === '\\') { t += src[j + 1] === 'n' ? '\n' : src[j + 1]; j += 2; } else t += src[j++]; }
      dodaj(t, nr); nr += wiersze(src.slice(i, j)); i = j + 1; przed = c; continue;
    }
    if (c === '/' && '(,=:[!&|?{};+'.includes(przed)) { let j = i + 1, kl = false; while (j < src.length && src[j] !== '\n' && (kl || src[j] !== '/')) { if (src[j] === '\\') j++; else if (src[j] === '[') kl = true; else if (src[j] === ']') kl = false; j++; } i = j + 1; przed = 'x'; continue; }
    if (c === '\n') nr++; else if (!/\s/.test(c)) przed = c;
    i++;
  }
  return W;
}
// to samo dla Pythona (źródła okolic i kart): napisy, także potrójne, i komentarze
function zPythona(src) {
  const W = []; let i = 0, nr = 1;
  while (i < src.length) {
    const c = src[i];
    if (c === '#') { let j = src.indexOf('\n', i); if (j < 0) j = src.length; W.push([src.slice(i + 1, j), nr]); i = j; continue; }
    if (c === '"' || c === "'") {
      const kon = src.startsWith(c + c + c, i) ? c + c + c : c; let j = i + kon.length, t = '';
      while (j < src.length && !src.startsWith(kon, j)) { if (src[j] === '\\') { t += src[j + 1] === 'n' ? '\n' : src[j + 1]; j += 2; } else t += src[j++]; }
      W.push([t.replace(/\s*\n\s*/g, ' '), nr]); nr += src.slice(i, j).split('\n').length - 1; i = j + kon.length; continue;
    }
    if (c === '\n') nr++;
    i++;
  }
  return W;
}
// kropka po skrócie (m., n., t., ok. …) nie kończy zdania; „|” rozdziela pola rysunku; [znaczniki] i identyfikatory nie są tekstem
const zdania = t => t.replace(/\[[^\]\n]*\]/g, ' ').replace(/(?<![\p{L}-])[so]-[a-z0-9]+(-[a-z0-9]+)*/gu, ' ').replace(/(?<![\p{L}-])[a-z0-9]+(-[a-z0-9]+)+(?![\p{L}-])/gu, m => (ident.has(m) ? ' ' : m))
  .replace(/\s+/g, ' ').split(/\||(?<=[.!?])(?<!\b(?:m|n|mm|nn|t|tt|s|ok|np|tzw|wg|itd|itp)\.)\s+(?=[„(]?[\p{Lu}])/u);

const arg = process.argv.slice(2), pokazWyliczenia = arg.includes('--wyliczenia'), tylkoDlugie = arg.includes('--dlugie');
// katalog = wszystkie pliki tekstowe w środku (tak się sprawdza zbudowane wydanie)
const rozwin = a => fs.statSync(a).isDirectory() ? fs.readdirSync(a).sort().flatMap(n => rozwin(path.join(a, n))) : /\.(js|mjs|json|py|md|txt|html|css)$/.test(a) ? [a] : [];
const podane = arg.filter(a => !a.startsWith('--')), pliki = podane.flatMap(rozwin);
if (podane.length && !pliki.length) { console.log('w podanych miejscach nie ma plików tekstowych'); process.exit(1); }
// gdzie w atlasie leży tekst (katalog, rozszerzenia, czy z podkatalogami); nowe miejsce z tekstem dopisz tutaj
const MIEJSCA = [['schematy/s', 'js'], ['dane', 'json', false, /^(rejestr|sceny)_/], ['dane/nerwy', 'py json'], ['spacer/dane', 'json'], ['spacer/src', 'js', true], ['spacer/model', 'py', true],
  ['oko', 'py'], ['oko/dane', 'json'], ['oko/src', 'js', true], ['wizja/src', 'js json', true], ['wizja/dane', 'js json', true], ['silnik/powloka', 'js']];
function* znajdz([kat, roz, w_glab, wzor]) {
  const d = path.join(TU, '..', kat); if (!fs.existsSync(d)) return;
  for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)))
    if (e.isDirectory()) { if (w_glab) yield* znajdz([path.join(kat, e.name), roz, w_glab, wzor]); }
    else if (roz.split(' ').includes(e.name.split('.').pop()) && (!wzor || wzor.test(e.name))) yield path.join(d, e.name);
}
// z JSON: pola opisowe; nazwy (także oboczne i łacińskie), spisy części i odsyłacze to nie zdania. Polskie nazwy
// idą osobno: dla nich liczy się tylko długi wspólny ciąg (DLUGA), bo krótka nazwa anatomiczna brzmi wszędzie tak samo
const NAZWY = new Set('id rodzic pl la skr inne inne_pl inne_la seria seria_la czesci sceny strona strona_dod okolica wspolne przy rejestr'.split(' '));
const POLSKIE = new Set('pl skr inne inne_pl seria'.split(' ')), DLUGA = 8;
const teksty = [];
for (const f of pliki.length ? pliki : MIEJSCA.flatMap(m => [...znajdz(m)])) {
  const src = fs.readFileSync(f, 'utf8'), skad = path.relative(path.join(TU, '..'), path.resolve(f));
  if (f.endsWith('.json')) {
    // w spisach spaceru i wizji listy stacji i nazw to same nazwy anatomiczne (polska i łacińska)
    const bez = skad.startsWith('spacer') ? 'st' : skad.startsWith('wizja') ? 'nazwy' : '';
    const idz = (x, k, nazwa) => { if (typeof x === 'string') teksty.push([`${skad} · ${k}`, x, nazwa]); else if (x && typeof x === 'object') for (const [n, v] of Object.entries(x)) if ((!NAZWY.has(n) || POLSKIE.has(n)) && n !== bez) idz(v, x.id ? `${x.id}.${n}` : k ? `${k}.${n}` : n, nazwa || POLSKIE.has(n)); };
    idz(JSON.parse(src), '');
  } else if (/\.(md|txt|html|css)$/.test(f)) src.split('\n').forEach((c, k) => c.split(/[·`*]/).forEach(x => teksty.push([`${skad}:${k + 1}`, x])));   // tekstem jest cały wiersz; „·”, ` i * dzielą go na pola
  else for (const [t, nr] of (f.endsWith('.py') ? zPythona : zeZrodla)(src)) teksty.push([`${skad}:${nr}`, t]);
}

let ile = 0, sprawdzone = 0; const W = [];
for (const [skad, t, nazwa] of teksty) for (const z of zdania(t)) {
  const S = slowa(z); if (S.length < 5) continue; sprawdzone++;
  const r = porownaj(S); if (r.naj < DLUGA && (nazwa || tylkoDlugie || r.pokrycie < .7)) continue;
  const dlugaNazwa = r.naj >= DLUGA && (nazwa || calaNazwa.has(S.join(' ')));
  const opis = `${skad}  pokrycie ${Math.round(r.pokrycie * 100)}% · ciąg ${r.naj} sł. · ${r.strona}\n  „${z.trim()}”`;
  // „identyfikator = nazwa” w komentarzu to też sama nazwa (po wycięciu identyfikatora zostaje „= nazwa”)
  if (!dlugaNazwa && (wyliczenie(S) || /^\s*=/.test(z))) W.push(opis); else { ile++; console.log(opis); }
}
// identyfikator to ta sama nazwa zapisana łącznikami (repozytorium widać tak samo), więc długi też się liczy
if (!pliki.length) for (const [f, d] of rejestry) for (const s of d.struktury) { const r = porownaj(slowa(s.id)); if (r.naj >= DLUGA) { ile++; console.log(`dane/${f} · identyfikator  ciąg ${r.naj} sł. · ${r.strona}\n  „${s.id}”`); } }
if (pokazWyliczenia && W.length) console.log('\nSame wyliczenia nazw (nie są naruszeniem):\n' + W.join('\n'));
console.log(`\nzdań sprawdzonych: ${sprawdzone} · do przepisania: ${ile} · wyliczeń nazw pominiętych: ${W.length}`);
process.exit(ile || zNazwiskiem.length ? 1 : 0);
