# Szkiełko

Rozpoznawanie preparatów histologicznych i fiszki przed egzaminem praktycznym. Strona
w pełni statyczna (Vite + React + TypeScript), postęp zapisuje się w `localStorage` przeglądarki.
Plan wyglądu i zachowania: [`docs/PROJEKT.md`](docs/PROJEKT.md).

Ozdobne wzory na stronie to kalejdoskop: przeglądarka składa je na żywo z prawdziwych zdjęć
preparatów (`src/wzory/`). W repozytorium nie ma żadnych gotowych ornamentów.

## Uruchomienie

```bash
npm install
npm run dev       # serwer deweloperski
npm test          # testy logiki gry, fiszek i katalogu wzorów (Vitest)
npm run build     # wersja produkcyjna w dist/
npm run preview   # podgląd wersji produkcyjnej
```

Zawartość `dist/` można wrzucić na dowolny hosting statyczny (routing działa przez `#`).

## Jak dodać preparat

1. Wrzuć zdjęcia do `public/preparaty/<id>/`, np. `public/preparaty/nablonek-jednowarstwowy-szescienny/1.jpg`
   (JPEG lub WebP, dłuższy bok do ok. 1800 px — tak są przygotowane obecne zdjęcia).
2. Dopisz jeden wpis w `src/dane/preparaty.ts` — `id` taki sam jak nazwa folderu,
   a w `obrazy` ścieżki względem `public/preparaty/`, np. `nablonek-jednowarstwowy-szescienny/1.jpg`.
   Wzór wpisu jest w komentarzu na początku pliku.

Nowe zajęcia dopisuje się w `src/dane/zajecia.ts`.

Nowy preparat od razu działa wszędzie i dostaje wzór ze środka pierwszego zdjęcia. Ładniejszy
można mu wybrać w `src/wzory/katalog.ts` (`MATERIALY`): podaje się prostokąty bez nadrukowanych
podpisów i miejsce, z którego składa się rozeta. `npm test` sprawdzi, czy wzór nie zahacza
o podpisy.

### Wersje bez podpisów i miniatury

Obok `public/preparaty/` leżą dwa katalogi z tymi samymi ścieżkami `<id>/<n>.jpg`:

- `public/preparaty-pytania/` — zdjęcia, na których zamalowano tekst podpisów zdradzających
  odpowiedź (same wnętrza białych pól; linie i tkanka są bez zmian, wymiary też). Widać je
  w pytaniu, na przodzie fiszki i w Atlasie przy „Ukryj nazwy”. Ma je 82 ze 100 zdjęć, reszta nie
  ma takich podpisów; lista jest w `src/dane/wersje.ts`.
- `public/preparaty-mini/` — wszystkie zdjęcia pomniejszone do 480 px na dłuższym boku
  (JPEG, jakość ok. 80), z podpisami. Używane tam, gdzie zdjęcie jest małe.

Oba powstały z oryginałów zwykłą obróbką obrazu, poza aplikacją. Do nowego zdjęcia zrób miniaturę,
a jeśli podpis na nim zdradza nazwę, także wersję zamalowaną, i dopisz jej numer w `wersje.ts`.
Bez tych plików wszystko działa: pokazuje się oryginał.

Jeśli pliku obrazu brakuje (albo nie da się go wczytać), aplikacja pokazuje w jego
miejscu pusty stan „Miejsce na zdjęcie preparatu” — nic się nie psuje.

## Fiszki

Fiszek ze zdjęciami preparatów (zdjęcie z przodu, nazwa i narząd z tyłu) nie trzeba
dopisywać: aplikacja robi je sama z `src/dane/preparaty.ts`, po jednej talii na ćwiczenie.

### Jak działa runda

- Kartę przesuwa się palcem albo myszą: w prawo „umiem”, w lewo „jeszcze nie”. Dotknięcie
  (kliknięcie) ją odwraca. Przyciski i klawisze (spacja, 1 / 2, strzałki) robią to samo.
- „Jeszcze nie” wraca w tej samej rundzie po 4–8 innych kartach, a gdy zostało ich mniej, na
  końcu (`src/fiszki/runda.ts`). Runda kończy się, gdy umiesz wszystkie karty.
- Progi gestu są w `src/fiszki/gest.ts`, a ruch karty w `src/ekrany/usePrzesuwanie.ts`.

### Jak zaimportować fiszki z pytaniami

Fiszki z pytaniami (Junqueira) przychodzą jako pliki `cards*.js`
(`window.DECK… = { cards: [[klucz, rozdział, temat, pytanie, odpowiedź, poziom, kliniczna], …] }`,
dwa ostatnie pola są opcjonalne). Import:

```bash
npm run fiszki:import -- ścieżka/do/katalogu/z/plikami
```

Skrypt (`skrypty/importuj-fiszki.mjs`) bierze wszystkie pliki `*.js` z katalogu, wykonuje
każdy w odciętym kontekście z pustym `window` (bez dostępu do Node i sieci), sprawdza karty
(unikalne klucze, niepuste temat, pytanie i odpowiedź, znany rozdział, poprawny poziom)
i zapisuje `src/dane/fiszki-karty.ts`. Ten plik jest generowany — nie edytuj go ręcznie.
Przy błędach skrypt nic nie zapisuje i wypisuje, co jest nie tak. Potem `npm test`
i `npm run build`.

- **Metadane** są w ręcznie pisanym `src/dane/fiszki.ts`: rozdziały i ich tytuły
  (`TALIE_ROZDZIALOW`), kolokwia (`KOLOKWIA`), tytuły i opisy poziomów
  (`OPISY_POZIOMOW_TALII`). Karta z rozdziału, którego tu nie ma, zatrzyma import. Rozdział
  bez kart nie pokazuje się na stronie.
- **Każdy rozdział to osobna talia.** Żeby przenieść go do kolokwium (np. gdy znany będzie plan
  semestru), dopisz jego id, np. `'rozdz-17'`, do listy `talie` tego kolokwium w `KOLOKWIA` albo
  dodaj tam nowe kolokwium. Nic więcej: z „Pozostałych rozdziałów” zniknie sam, a postęp zostanie.
- **Poziomy** wynikają z danych: każdy kod poziomu w kartach talii (1, 2, 3…) to jeden poziom,
  od ogółu do szczegółu. Plik bez poziomów daje rozdział bez listy poziomów. Nauka całego kolokwium
  łączy te same kody ze wszystkich jego rozdziałów. Nowy poziom potrzebuje tytułu i opisu
  w `OPISY_POZIOMOW_TALII`; przypomni o tym `npm test`.
- **Karta kliniczna** to karta z polem `kliniczna` = 1 albo z tematem „Aspekty kliniczne”.
- **Postęp** zapisuje się po kluczu karty. Poprawka treści karty z tym samym kluczem nie
  kasuje postępu; karty usunięte z pliku po prostu przestają się liczyć, a karta, która zmieniła
  rozdział, zabiera swoje zaznaczenie ze sobą.
- W pytaniu i odpowiedzi działają `<b>`, `<i>`, `<sub>`, `<sup>`, `<br>`. Wszystko inne
  (inne znaczniki, atrybuty) pokaże się jako zwykły tekst. Wiersze odpowiedzi zaczynające
  się od „– ” (co najmniej dwa pod rząd) stają się listą.

## Dane

Preparaty pochodzą z książki „Przewodnik do ćwiczeń z histologii. Semestr I”
(M. Brzozowa-Zasada, M. Michalski, Ł. Mielańczyk, A. Piecuch; Śląski Uniwersytet Medyczny
w Katowicach; licencja CC BY 4.0): 8 zajęć (rozdziały „Ćwiczenie 1–8”), 33 preparaty
(Ryc. 1–34) i 100 zdjęć. Jeden wpis w `src/dane/preparaty.ts` to jedna rycina (wyjątek:
dwie ryciny rdzenia kręgowego są jednym wpisem); opis zdjęcia to numer ryciny i strona
książki (np. „Ryc. 1a, s. 13”). Zdjęcia są wycięte z książki bez podpisów rycin, ale
z opisami struktur, które autorzy nanieśli na zdjęcie. Kalejdoskopowe wzory i wersje zdjęć
bez tych opisów są przeróbką zdjęć z książki.

Licencja wymaga podania autorów i zaznaczenia zmian. Robi to notka „Skąd są zdjęcia” na dole Atlasu
(`src/ekrany/Atlas.tsx`) i podpis pod zdjęciem (`NAZWY_ZRODEL` w `src/dane/typy.ts`): nie
usuwaj ich, a zdjęciom z innego źródła dodaj własny podpis w obu miejscach.

Obrazy preparatów są trzymane poza repozytorium (`public/preparaty/*/`,
`public/preparaty-pytania/` i `public/preparaty-mini/` są w `.gitignore`),
dopóki nie zapadnie decyzja w sprawie praw do nich. Po świeżym `git clone` zdjęć więc nie
ma i aplikacja pokazuje pusty stan — pliki trzeba położyć w `public/preparaty/<id>/`
(oczekiwane ścieżki są wypisane w `src/dane/preparaty.ts`).
