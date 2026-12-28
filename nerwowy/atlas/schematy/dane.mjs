// Dane atlasu dla budowania i kontroli schematów: rejestry struktur i sceny (tylko do czytania).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
export const TU = path.dirname(fileURLToPath(import.meta.url)), ATLAS = path.dirname(TU), DANE = path.join(ATLAS, 'dane');
/** kolejność części atlasu w spisie schematów; nowe części dochodzą na końcu */
const SWIATY = ['obwodowy', 'rdzen', 'pien', 'mozdzek', 'miedzymozgowie', 'kresomozgowie', 'drogi-opony', 'oko', 'ucho', 'smak-wech', 'skora'];
/** rodziny schematów: kod w pliku schematu → nazwa w kolejce scen (dane/kolejka.md) */
export const RODZINY = { splot: 'Splot', drzewko: 'Drzewko nerwu', droga: 'Droga', przekroj: 'Przekrój', tablica: 'Tablica powierzchni', 'mapa-skory': 'Mapa skóry', polaczenia: 'Schemat połączeń', naczynia: 'Drzewko naczyń', porownanie: 'Tablica porównawcza', obieg: 'Obieg', narzad: 'Przekrój narządu' };
/** słowa „forma” z plików scen → rodziny schematów (reguła z PLAN.md; pełne zestawienie: RODZINY.md) */
export const FORMY = {
  splot: 'splot', drzewko: 'drzewko', 'schemat nerwu': 'drzewko', 'schemat zwoju': 'drzewko', 'drzewko nerwu': 'drzewko', droga: 'droga', przekroj: 'przekroj', warstwy: 'narzad', 'przekroj narzadu': 'narzad', widok: 'tablica', 'tablica powierzchni': 'tablica', mapa: 'tablica', 'mapa jader': 'tablica', miejsca: 'tablica', 'mapa nerwow': 'tablica', 'mapa skory': 'mapa-skory', 'mapa miesni': 'mapa-skory', narzad: 'mapa-skory',
  polaczenia: 'polaczenia', 'schemat polaczen': 'polaczenia', uklad: 'polaczenia', 'schemat budowy': 'polaczenia', porownanie: 'porownanie', tablica: 'porownanie', 'tablica porownawcza': 'porownanie', linijka: 'porownanie', 'drzewko naczyn': 'naczynia', obieg: 'obieg',
};
export const bezOgonkow = t => String(t).toLowerCase().replace(/ł/g, 'l').normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
export const rodzinaZFormy = f => FORMY[bezOgonkow(f || '')] || null;

const czytaj = f => { try { return JSON.parse(fs.readFileSync(path.join(DANE, f), 'utf8')); } catch (e) { console.warn(`  uwaga: pomijam dane/${f} – nie da się go odczytać (${e.message.slice(0, 80)})`); return null; } };
const pliki = p => fs.readdirSync(DANE).filter(f => f.startsWith(p) && f.endsWith('.json')).sort();
let RJ, SC, KO;
/** pozycja w kolejce scen (rodzina, fala, trud, paczka, sceny do zrobienia razem), jeśli kolejka już ją ma */
export function kolejka(id) { if (!KO) KO = new Map((fs.existsSync(path.join(DANE, 'kolejka.json')) && czytaj('kolejka.json')?.kolejka || []).map(q => [q.id, q])); return KO.get(id) || null; }
/** rodzina schematu: z kolejki, a gdy go tam nie ma – ze słowa „forma” */
export const rodzinaSceny = sc => { const r = kolejka(sc.id)?.rodzina; return Object.keys(RODZINY).find(k => RODZINY[k] === r) || rodzinaZFormy(sc.forma); };
/** wszystkie struktury: id → wpis (pełny ma pierwszeństwo przed odsyłaczem) z polem rejestr */
export function rejestry() {
  if (RJ) return RJ; RJ = new Map();
  for (const f of pliki('rejestr_')) { const d = czytaj(f), rejestr = f.slice(8, -5); if (!d) continue; for (const [pole, pelny] of [['struktury', 1], ['odsylacze', 0]]) for (const q of d[pole] || []) { const s = RJ.get(q.id), w = pelny * 4 + !q.wspolne * 2 + (q.czesci ? 1 : 0); if (!s || w > s.waga) RJ.set(q.id, { ...(s && !pelny ? s : {}), ...q, rejestr, waga: w, pelny: !!pelny }); } }
  return RJ;
}
/** schematy ze wszystkich plików scen; ten sam schemat w kilku plikach: listy się sumują, a opis bierzemy z pliku głównego */
export function sceny() {
  if (SC) return SC; SC = new Map(); let k = 0;
  const F = pliki('sceny_').map(f => [f.slice(6, -5), f]).sort((a, b) => (SWIATY.indexOf(a[0]) + 1 || 99) - (SWIATY.indexOf(b[0]) + 1 || 99));
  for (const [swiat, f] of F) { const d = czytaj(f); if (!d) continue; const gr = d.opis?.grupy_schematow || []; (d.schematy || []).forEach((s, i) => {
    const kolej = (SWIATY.indexOf(swiat) + 1 || 20) * 10000 + (gr.indexOf(s.grupa) + 1 || 50) * 100 + i, n = { ...s, swiat, kolej, tryb: s.tryb || 'uklad', swiaty: [swiat] }, a = SC.get(s.id); k++;
    if (!a) { SC.set(s.id, n); return; } const [g, m] = a.plik_glowny && !s.plik_glowny ? [n, a] : [a, n], suma = p => [...new Set([...(g[p] || []), ...(m[p] || [])])]; SC.set(s.id, { ...m, ...g, struktury: suma('struktury'), okolice: suma('okolice'), podpisy: suma('podpisy'), miesnie: { ...m.miesnie, ...g.miesnie }, swiaty: suma('swiaty') });
  }); }
  return SC;
}
/** 'nerwy-szyjne.c5', 'nerwy-miedzyzebrowe#4' → nazwa struktury i człon serii */
export function rozbij(id) { const m = /^([^.#]+)(?:[.#](.+))?$/.exec(id); return m ? { baza: m[1], czlon: m[2] } : { baza: id }; }
/** czy taki identyfikator istnieje: struktura, odsyłacz albo element serii */
export function istnieje(id) { const R = rejestry(); if (R.has(id)) return true; const { baza, czlon } = rozbij(id), q = R.get(baza); if (!q || !czlon) return false; return (q.seria || []).some((s, i) => bezOgonkow(s).replace(/[^a-z0-9]+/g, '-') === bezOgonkow(czlon) || String(i + 1) === czlon); }
/** to, co schemat dostaje z danych: części nazw zbiorczych i mięśnie nerwów ze sceny */
export function daneSchematu(sc, cele = []) {
  const R = rejestry(), g = {}, dodaj = (id, gl = 0) => { const q = R.get(id); if (!q?.czesci?.length || g[id] || gl > 5) return; g[id] = q.czesci; q.czesci.forEach(c => dodaj(c, gl + 1)); };
  for (const id of [...(sc?.struktury || []), ...cele]) dodaj(id); const o = {}; if (Object.keys(g).length) o.grupy = g; if (sc?.miesnie && Object.keys(sc.miesnie).length) o.miesnie = sc.miesnie; return o;
}

// ——— narzędzia z maszyny ———
export function esbuild() { for (const k of [process.env.ATLAS_ROB, '/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/silnik', '/tmp/claude-0/s/560123589124/scratchpad/t3d', TU].filter(Boolean)) try { return createRequire(path.join(k, 'x.js'))('esbuild'); } catch { /* następny katalog */ } throw new Error('Brak esbuild: npm i --prefix KATALOG esbuild, potem ATLAS_ROB=KATALOG'); }
export function przegladarka() { for (const k of ['/opt/node22/lib/node_modules/', TU + '/']) try { return createRequire(k)('playwright').chromium; } catch { /* następny katalog */ } throw new Error('Brak Playwright.'); }
export const nazwa = id => { const { baza, czlon } = rozbij(id), q = rejestry().get(baza); return q ? q.pl + (czlon ? ' ' + czlon.toUpperCase() : '') : id; };

// node dane.mjs – zestawienie słów „forma” ze wszystkich plików scen: ile schematów i do jakiej rodziny trafiają (tabela w RODZINY.md)
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const F = {}, L = {}; for (const s of sceny().values()) { const f = String(s.forma).toLowerCase(), r = RODZINY[rodzinaSceny(s)] || 'BRAK RODZINY'; (F[f] ||= {})[r] = (F[f][r] || 0) + 1; L[r] = (L[r] || 0) + 1; }
  const suma = o => Object.values(o).reduce((a, b) => a + b, 0), wg = o => Object.entries(o).sort((a, b) => (typeof b[1] === 'number' ? b[1] - a[1] : suma(b[1]) - suma(a[1])));
  console.log(`schematów: ${sceny().size}\n\n| słowo | schematów | rodzina |\n|---|---|---|\n` + wg(F).map(([f, o]) => `| ${f} | ${suma(o)} | ${wg(o).map(([r, n]) => (Object.keys(o).length > 1 ? `${r} (${n})` : r)).join(', ')} |`).join('\n') + `\n\n| rodzina | schematów |\n|---|---|\n` + wg(L).map(([r, n]) => `| ${r} | ${n} |`).join('\n'));
}
