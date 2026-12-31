#!/usr/bin/env node
// Na stronie nie ma nazwiska autora podręcznika (źródło to samo „t. IV, s. 316”). Przeszukuje to, co dostaje czytelnik: wszystkie pliki, także
// rozpakowane bloki z danymi. Bez argumentów: pliki zapisane w repozytorium (paczki atlasu, strona działu, wzór wyglądu); z argumentami: podane
// katalogi, np. zbudowane wydanie.   node narzedzia/testy/nazwiska.mjs [katalog|plik ...]        kod wyjścia 1 = coś zostało
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url';

const ATLAS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), NAZWISKO = /bochen(e?k)/ig;
const domyslne = ['silnik/paczki', 'wizja/index.html', 'wizja/wzornik.html', 'wizja/atlas.js', 'wizja/wzornik.js', 'wizja/src/styl', 'wizja/dane', '../robocza/final/index.html', '../robocza/final/wzornik.html'].map(p => path.join(ATLAS, p));
const cele = process.argv.length > 2 ? process.argv.slice(2).map(p => path.resolve(p)) : domyslne;

const rozpakuj = b => { for (const f of [zlib.gunzipSync, zlib.inflateSync, zlib.inflateRawSync]) try { return f(b); } catch { /* nie ten rodzaj */ } return null; };
function* warstwy(tekst, skad, g = 0) {
  yield [skad, tekst]; if (g > 2) return;
  for (const m of tekst.matchAll(/[A-Za-z0-9+/]{120,}={0,2}/g)) { const u = rozpakuj(Buffer.from(m[0], 'base64')); if (u) yield* warstwy(u.toString('utf8'), `${skad} (blok ${m.index})`, g + 1); }
}
const pliki = p => fs.statSync(p).isDirectory() ? fs.readdirSync(p).flatMap(n => pliki(path.join(p, n))) : [p];

let ile = 0, n = 0;
for (const cel of cele) for (const f of pliki(cel)) {
  let b = fs.readFileSync(f); if (b[0] === 0x1f && b[1] === 0x8b) b = zlib.gunzipSync(b); n++;
  for (const [skad, t] of warstwy(b.toString('utf8'), path.relative(ATLAS, f))) for (const m of t.matchAll(NAZWISKO)) { if (++ile <= 20) console.log(`  ${skad}: …${t.slice(Math.max(0, m.index - 60), m.index + 30).replace(/\s+/g, ' ')}…`); }
}
console.log(ile ? `NAZWISKO: ${ile} trafień (plików przejrzanych: ${n})` : `bez nazwiska (plików przejrzanych: ${n})`); process.exit(ile ? 1 : 0);
