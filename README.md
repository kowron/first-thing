# Szkiełko

Rozpoznawanie preparatów histologicznych i fiszki przed egzaminem praktycznym. Strona
w pełni statyczna (Vite + React + TypeScript), postęp zapisuje się w `localStorage` przeglądarki.
Plan wyglądu i zachowania: [`docs/PROJEKT.md`](docs/PROJEKT.md).

## Uruchomienie

```bash
npm install
npm run dev       # serwer deweloperski
npm test          # testy logiki gry i postępu fiszek (Vitest)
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

Jeśli pliku obrazu brakuje (albo nie da się go wczytać), aplikacja pokazuje w jego
miejscu pusty stan „Miejsce na zdjęcie preparatu” — nic się nie psuje.

## Fiszki

Fiszek ze zdjęciami preparatów (zdjęcie z przodu, nazwa i narząd z tyłu) nie trzeba
dopisywać: aplikacja robi je sama z `src/dane/preparaty.ts`, po jednej talii na ćwiczenie.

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

- **Metadane** są w ręcznie pisanym `src/dane/fiszki.ts`: które rozdziały tworzą talię
  (`TALIE_ROZDZIALOW`), kolokwia i ich talie (`KOLOKWIA`; pusta lista = „Brak fiszek”),
  podpisy poziomów (`OPISY_POZIOMOW`). Karta z rozdziału, którego tu nie ma, zatrzyma import.
- **Poziomy** wynikają z danych: każdy kod poziomu w kartach talii to jeden poziom.
  Kod 1 = podsumowanie (zawsze pierwsze), pozostałe kody rosnąco jako „Poziom 1, 2…”;
  plik bez poziomów daje rozdział bez listy poziomów.
- **Karta kliniczna** to karta z polem `kliniczna` = 1 albo z tematem „Aspekty kliniczne”.
- **Postęp** zapisuje się po kluczu karty. Poprawka treści karty z tym samym kluczem nie
  kasuje postępu; karty usunięte z pliku po prostu przestają się liczyć.
- W pytaniu i odpowiedzi działają `<b>`, `<i>`, `<sub>`, `<sup>`, `<br>`. Wszystko inne
  (inne znaczniki, atrybuty) pokaże się jako zwykły tekst. Wiersze odpowiedzi zaczynające
  się od „– ” (co najmniej dwa pod rząd) stają się listą.

## Dane

Preparaty pochodzą z książki „Przewodnik do ćwiczeń z histologii. Semestr I”
(M. Brzozowa-Zasada, M. Michalski, Ł. Mielańczyk, A. Piecuch; Śląski Uniwersytet Medyczny
w Katowicach; licencja CC BY 4.0): 8 zajęć (rozdziały „Ćwiczenie 1–8”), 34 preparaty
(Ryc. 1–34) i 100 zdjęć. Jeden wpis w `src/dane/preparaty.ts` to jedna rycina; opis
zdjęcia to numer ryciny i strona książki (np. „Ryc. 1a, s. 13”). Zdjęcia są wycięte
z książki bez podpisów rycin, ale z opisami struktur, które autorzy nanieśli na zdjęcie.

Obrazy preparatów są trzymane poza repozytorium (`public/preparaty/*/` jest w `.gitignore`),
dopóki nie zapadnie decyzja w sprawie praw do nich. Po świeżym `git clone` zdjęć więc nie
ma i aplikacja pokazuje pusty stan — pliki trzeba położyć w `public/preparaty/<id>/`
(oczekiwane ścieżki są wypisane w `src/dane/preparaty.ts`).
