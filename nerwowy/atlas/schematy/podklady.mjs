// PODKŁADY – obrazy tkanki pod polami przekrojów. Maluje je malarz/malarz.py z kształtów zapisanych w plytki/*.js i s/*.js; gotowe leżą w podklady/ i idą do repozytorium.
//   node podklady.mjs                       spis gotowych: wymiary, waga
//   node podklady.mjs rdzen-szyjny s-…      namaluj te (gdy coś się w nich zmieniło)          --od-nowa – także niezmienione
//   node podklady.mjs wszystkie             wszystkie płytki i schematy
// Ani zbuduj.mjs, ani kontrola.mjs nie wymagają pamiętania o tym: brakujące i nieaktualne podkłady malują same.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import os from 'node:os'; import { spawnSync } from 'node:child_process'; import { pathToFileURL } from 'node:url';
import { TU } from './dane.mjs'; import { warstwyPlytki, graniceObrazu } from './malarz/warstwy.mjs';

export const KAT = path.join(TU, 'podklady'), SPIS = path.join(KAT, 'spis.json'), BOK = 1080;      // najdłuższy bok obrazu w px
const WERSJA = 12;                                                            // zmiana wyglądu malarza: podnieś, a wszystkie podkłady namalują się od nowa
/** spis gotowych: jeden wiersz na obraz – czytany wierszami, bo git skleja spisy dwóch autorów wiersz do wiersza (podklady/.gitattributes) */
export const spis = () => (fs.existsSync(SPIS) ? Object.fromEntries(fs.readFileSync(SPIS, 'utf8').split('\n').filter(w => /^"/.test(w)).map(w => Object.entries(JSON.parse(`{${w.trim().replace(/,$/, '')}}`))[0])) : {});
/** płytki, z których składa się schemat (przekrój, przekroje pod sobą, piętra drogi) */
export const plytkiSchematu = s => [...new Set([...(s.przekroj ? (s.przekroj.plytka.czesci ? s.przekroj.plytka.czesci.map(c => c.p) : [s.przekroj.plytka]) : []), ...(s.pietra || []).map(q => q.plytka), ...(s.podklady || [])])].filter(p => p?.id);
/** zadania malarza dla płytek; jedna płytka – jeden obraz o nazwie p.id */
export function zadanie(p) { const w = warstwyPlytki(p); if (!w.length) return null; if (p.zdjecie) { const f = path.join(KAT, (p.zdjecie.z || p.id) + '.webp'), z = { nazwa: p.id, granice: p.zdjecie.g, warstwy: w, cien: 0, brzeg: 0, naczynka: 0, mokre: .6, ...(p.malarz || {}), podloze: path.relative(TU, f) }; return { ...z, skrot: crypto.createHash('sha1').update(WERSJA + JSON.stringify(z) + (fs.existsSync(f) ? crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex') : '')).digest('hex').slice(0, 12) }; } const g = graniceObrazu(p, w), bok = Math.max(g[2] - g[0], (g[3] - g[1]) * 1.15), z = { nazwa: p.id, granice: g, px: Math.round((p.bok || BOK) / bok * 1000) / 1000, warstwy: w, ...(p.malarz || {}) }; return { ...z, skrot: crypto.createHash('sha1').update(WERSJA + JSON.stringify(z)).digest('hex').slice(0, 12) }; }
/** (p.gotowy: 1 – sam obraz pożyczony od innej płytki, bez malowania)
 *  pilnuje, żeby podkłady tych płytek istniały i były aktualne; zwraca { id: [x0, y0, x1, y1] } */
export function zapewnij(P, { odNowa = false, log = console.log } = {}) {
  const S = spis(), Z = [], W = {}; for (const p of new Map([...P].sort((a, b) => (b.gotowy || 0) - (a.gotowy || 0)).map(p => [p.id, p])).values()) { if (p.gotowy) { if (S[p.id]) W[p.id] = S[p.id].g; continue; } const z = zadanie(p); if (!z) { if (p.zdjecie) W[p.id] = p.zdjecie.g; continue; } if (p.zdjecie && (p.zdjecie.z || p.id) === p.id) throw new Error(`Podkład „${p.id}” domalowuje coś na zdjęciu, więc potrzebuje własnego id i pola zdjecie: { ...W.zdjecie, z: W.id }.`); W[p.id] = z.granice; const f = path.join(KAT, p.id + '.webp'); if (odNowa || S[p.id]?.skrot !== z.skrot || !fs.existsSync(f)) Z.push(z); }
  if (Z.length) {
    fs.mkdirSync(KAT, { recursive: true }); const tym = fs.mkdtempSync(path.join(os.tmpdir(), 'malarz-')), f = path.join(tym, 'zadania.json'); for (const z of Z) z.do = path.join(tym, z.nazwa + '.webp'); fs.writeFileSync(f, JSON.stringify(Z)); log(`maluję podkłady: ${Z.length}`); const r = spawnSync('python3', [path.join(TU, 'malarz/malarz.py'), f], { cwd: TU, encoding: 'utf8', maxBuffer: 1e8, env: { ...process.env, NUMBA_NUM_THREADS: '2', NUMBA_CACHE_DIR: path.join(os.tmpdir(), 'malarz-numba') } });
    if (r.stdout) log(r.stdout.trimEnd()); const brak = Z.filter(z => !fs.existsSync(z.do)); for (const z of Z) if (!brak.includes(z)) { fs.copyFileSync(z.do, path.join(KAT, z.nazwa + '.webp')); }
    const T = spis(); for (const z of Z) if (!brak.includes(z)) T[z.nazwa] = { skrot: z.skrot, g: z.granice, kb: Math.round(fs.statSync(z.do).size / 102.4) / 10 }; fs.writeFileSync(SPIS, zapis(T)); fs.rmSync(tym, { recursive: true, force: true });
    if (brak.length) { const t = (r.stderr || '').trim().split('\n').slice(-4).join('\n'); if (brak.every(z => fs.existsSync(path.join(KAT, z.nazwa + '.webp')))) log('  uwaga: nie da się teraz malować (' + (r.error?.message || t) + ') – zostają poprzednie podkłady: ' + brak.map(z => z.nazwa).join(', ')); else throw new Error('Malarz nie namalował: ' + brak.map(z => z.nazwa).join(', ') + '\n' + (r.error?.message || t)); }
  } return W;
}
/** usuwa obrazy, których nie używa już żadna płytka ani żaden schemat */
export async function sprzatnij(uzyte) { const S = spis(), U = new Set(uzyte); for (const f of fs.readdirSync(path.join(TU, 'plytki')).filter(f => f.endsWith('.js') && f[0] !== '_')) { const p = (await modul(path.join(TU, 'plytki', f)))?.id; if (p) U.add(p); } for (const f of fs.readdirSync(path.join(TU, 'plytki/wolumen'))) U.add(path.basename(f, '.js')); const Z = Object.keys(S).filter(k => !U.has(k)); for (const k of Z) { delete S[k]; fs.rmSync(path.join(KAT, k + '.webp'), { force: true }); } if (Z.length) fs.writeFileSync(SPIS, zapis(S)); return Z; }
const zapis = T => '{\n' + Object.keys(T).sort().map(k => JSON.stringify(k) + ': ' + JSON.stringify(T[k])).join(',\n') + '\n}\n';
const modul = async f => (await import(pathToFileURL(path.resolve(f)).href)).default;
export async function plytkiZPliku(x) { const f = [x, path.join(TU, 'plytki', x + '.js'), path.join(TU, 's', x + '.js')].find(q => q.endsWith('.js') && fs.existsSync(q)); if (!f) throw new Error(`Nie ma płytki ani schematu „${x}”.`); const m = await modul(f); return m.rodzina ? plytkiSchematu(m) : [m]; }

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const A = process.argv.slice(2), odNowa = A.includes('--od-nowa'), L = A.filter(a => a !== '--od-nowa'); if (!L.length) { const S = spis(); let s = 0; for (const k in S) { console.log(`  ${k.padEnd(40)} ${String(S[k].kb).padStart(6)} KB`); s += S[k].kb; } console.log(`  razem ${Object.keys(S).length}, ${Math.round(s)} KB`); process.exit(0); }
  const wsz = k => fs.readdirSync(path.join(TU, k)).filter(f => f.endsWith('.js') && f[0] !== '_' && !/^\/\/ SZKIC/.test(fs.readFileSync(path.join(TU, k, f), 'utf8'))).map(f => f.slice(0, -3)); try { const P = []; for (const x of L[0] === 'wszystkie' ? [...wsz('plytki'), ...wsz('s')] : L) P.push(...await plytkiZPliku(x)); zapewnij(P, { odNowa }); process.exit(0); } catch (e) { console.error(e.message); process.exit(1); }
}
