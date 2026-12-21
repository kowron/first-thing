/**
 * Logika importu fiszek: odczyt plików cards*.js, walidacja i treść pliku src/dane/fiszki-karty.ts.
 * Bez zapisu na dysk — to robi importuj-fiszki.mjs. Testy: fiszki-import.test.mjs.
 */
import vm from 'node:vm';

/** Znaczniki, które aplikacja pokazuje jako formatowanie; inne wyjdą na karcie jako zwykły tekst. */
const DOZWOLONE_ZNACZNIKI = new Set(['b', 'i', 'sub', 'sup', 'br']);

/**
 * Wykonuje plik w osobnym kontekście, w którym jest tylko puste `window` (bez require, process, fetch).
 * Zwraca wszystkie talie, które plik przypisał do `window` (obiekty z tablicą `cards`).
 */
export function wczytajPlik(nazwa, tresc) {
  const window = Object.create(null);
  const kontekst = vm.createContext({ window });
  try {
    vm.runInContext(tresc, kontekst, { filename: nazwa, timeout: 2000 });
  } catch (e) {
    throw new Error(`${nazwa}: nie da się odczytać pliku (${e instanceof Error ? e.message : String(e)})`);
  }
  const talie = Object.entries(window).filter(([, v]) => v && typeof v === 'object' && Array.isArray(v.cards));
  if (talie.length === 0) throw new Error(`${nazwa}: plik nie przypisuje do window żadnej talii z polem cards`);
  // Przez JSON, żeby nic z kontekstu vm (prototypy, gettery) nie przeszło dalej.
  return talie.map(([zmienna, v]) => ({ zmienna, karty: JSON.parse(JSON.stringify(v.cards)) }));
}

const tekst = (v) => (typeof v === 'string' ? v.trim() : '');

/**
 * Sprawdza karty ze wszystkich plików i zwraca je w formacie aplikacji.
 * @param {{plik: string, karty: unknown[]}[]} pliki w kolejności nauki
 * @param {{rozdzialy: number[], id: string}[]} talie metadane z src/dane/fiszki.ts
 * @param {string} temaKliniczny temat, który zawsze oznacza kartę kliniczną
 */
export function sprawdzKarty(pliki, talie, temaKliniczny) {
  const bledy = [];
  const ostrzezenia = [];
  const znane = new Map();
  for (const t of talie) for (const r of t.rozdzialy) znane.set(r, t.id);
  const klucze = new Map();
  const wynik = [];
  const naTalie = new Map(talie.map((t) => [t.id, { karty: 0, zPoziomem: 0 }]));

  for (const { plik, karty } of pliki) {
    karty.forEach((k, i) => {
      const gdzie = `${plik}, karta ${i + 1}`;
      if (!Array.isArray(k) || k.length < 5 || k.length > 7) {
        bledy.push(`${gdzie}: zły format (potrzebne [klucz, rozdział, temat, pytanie, odpowiedź, poziom?, kliniczna?])`);
        return;
      }
      const [klucz, rozdzial, temat, pytanie, odpowiedz, poziom = 0, kliniczna = 0] = k;
      const opis = `${gdzie} (klucz ${JSON.stringify(klucz)})`;
      let dobra = true;
      const blad = (s) => {
        bledy.push(`${opis}: ${s}`);
        dobra = false;
      };
      if (!Number.isSafeInteger(klucz) || klucz < 0) blad('klucz musi być nieujemną liczbą całkowitą');
      else if (klucze.has(klucz)) blad(`powtórzony klucz (pierwszy raz: ${klucze.get(klucz)})`);
      else klucze.set(klucz, gdzie);
      if (!Number.isInteger(rozdzial) || !znane.has(rozdzial)) blad(`nieznany rozdział ${JSON.stringify(rozdzial)} — dopisz go w src/dane/fiszki.ts`);
      if (typeof temat !== 'string' || !tekst(temat)) blad('pusty temat');
      if (typeof pytanie !== 'string' || !tekst(pytanie)) blad('puste pytanie');
      if (typeof odpowiedz !== 'string' || !tekst(odpowiedz)) blad('pusta odpowiedź');
      if (!Number.isInteger(poziom) || poziom < 0) blad(`zły poziom ${JSON.stringify(poziom)}`);
      if (![0, 1, true, false].includes(kliniczna)) blad(`pole „kliniczna” musi być 0 albo 1, jest ${JSON.stringify(kliniczna)}`);
      if (!dobra) return;

      for (const [nazwa, html] of [
        ['pytanie', pytanie],
        ['odpowiedź', odpowiedz],
      ]) {
        const obce = [...html.matchAll(/<\/?\s*([a-zA-Z][\w-]*)[^>]*>/g)].map((m) => m[1].toLowerCase()).filter((z) => !DOZWOLONE_ZNACZNIKI.has(z));
        if (obce.length) ostrzezenia.push(`${opis}: ${nazwa} ma znaczniki spoza listy (${[...new Set(obce)].join(', ')}) — pokażą się jako tekst`);
      }

      const talia = znane.get(rozdzial);
      const licznik = naTalie.get(talia);
      licznik.karty++;
      if (poziom > 0) licznik.zPoziomem++;
      const kl = kliniczna === 1 || kliniczna === true || tekst(temat) === temaKliniczny ? 1 : 0;
      wynik.push([klucz, rozdzial, tekst(temat), tekst(pytanie), tekst(odpowiedz), poziom, kl]);
    });
  }

  for (const [id, { karty, zPoziomem }] of naTalie) {
    if (karty === 0) ostrzezenia.push(`talia ${id}: brak kart — na stronie pokaże się jako pusta`);
    else if (zPoziomem > 0 && zPoziomem < karty) ostrzezenia.push(`talia ${id}: ${karty - zPoziomem} kart bez poziomu — trafią do grupy „Bez poziomu”`);
  }
  return { karty: wynik, bledy, ostrzezenia };
}

/** Treść pliku src/dane/fiszki-karty.ts: jedna karta w wierszu, bez dat (ten sam wsad = ten sam plik). */
export function plikDanych(karty, zrodla) {
  const wiersze = karty.map((k) => `  ${JSON.stringify(k)},`);
  return [
    '// Plik wygenerowany przez skrypty/importuj-fiszki.mjs (npm run fiszki:import) — nie edytuj ręcznie.',
    `// Źródła: ${zrodla.join(', ')}. Kart: ${karty.length}.`,
    '// Format karty: [klucz, rozdział, temat, pytanie, odpowiedź, poziom, kliniczna] (typ SurowaKarta w fiszki.ts).',
    "import type { SurowaKarta } from './fiszki';",
    '',
    'export const KARTY: readonly SurowaKarta[] = [',
    ...wiersze,
    '];',
    '',
  ].join('\n');
}
