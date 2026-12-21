#!/usr/bin/env node
/**
 * Import fiszek z pytaniami: npm run fiszki:import -- <katalog z plikami cards*.js>
 *
 * Czyta wszystkie pliki *.js z katalogu (w kolejności nazw), wykonuje każdy w odciętym
 * kontekście z pustym `window`, sprawdza karty i zapisuje src/dane/fiszki-karty.ts.
 * Przy błędach nic nie zapisuje i kończy się kodem 1.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { plikDanych, sprawdzKarty, wczytajPlik } from './fiszki-import.mjs';

const korzen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cel = path.join(korzen, 'src/dane/fiszki-karty.ts');

const katalog = process.argv[2];
if (!katalog) {
  console.error('Użycie: npm run fiszki:import -- <katalog z plikami cards*.js>');
  process.exit(2);
}

// Metadane (rozdziały, talie) z ręcznie pisanego pliku aplikacji.
const meta = await import(path.join(korzen, 'src/dane/fiszki.ts'));

const nazwy = fs
  .readdirSync(katalog)
  .filter((n) => n.endsWith('.js'))
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
if (nazwy.length === 0) {
  console.error(`W katalogu ${katalog} nie ma plików .js.`);
  process.exit(1);
}

const pliki = [];
try {
  for (const nazwa of nazwy) {
    for (const { zmienna, karty } of wczytajPlik(nazwa, fs.readFileSync(path.join(katalog, nazwa), 'utf8'))) {
      pliki.push({ plik: `${nazwa} (${zmienna})`, karty });
    }
  }
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}

const { karty, bledy, ostrzezenia } = sprawdzKarty(pliki, meta.TALIE_ROZDZIALOW, meta.TEMAT_KLINICZNY);
for (const o of ostrzezenia) console.warn(`Uwaga: ${o}`);
if (bledy.length) {
  for (const b of bledy.slice(0, 50)) console.error(`Błąd: ${b}`);
  if (bledy.length > 50) console.error(`…i ${bledy.length - 50} kolejnych błędów.`);
  console.error(`Nic nie zapisano (${bledy.length} błędów).`);
  process.exit(1);
}

fs.writeFileSync(cel, plikDanych(karty, nazwy));
console.log(`Zapisano ${path.relative(korzen, cel)}: ${karty.length} kart z ${nazwy.length} plików.`);
for (const t of meta.TALIE_ROZDZIALOW) {
  const z = karty.filter((k) => t.rozdzialy.includes(k[1]));
  const poziomy = [...new Set(z.map((k) => k[5]))].sort((a, b) => a - b);
  console.log(`  ${t.id.padEnd(10)} ${String(z.length).padStart(4)} kart, kody poziomów: ${poziomy.join(', ') || '—'}`);
}
