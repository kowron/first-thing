# Szkiełko

Spokojna gra w rozpoznawanie preparatów histologicznych. Strona w pełni statyczna
(Vite + React + TypeScript), postęp zapisuje się w `localStorage` przeglądarki.
Plan wyglądu i zachowania: [`docs/PROJEKT.md`](docs/PROJEKT.md).

## Uruchomienie

```bash
npm install
npm run dev       # serwer deweloperski
npm test          # testy logiki gry (Vitest)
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
