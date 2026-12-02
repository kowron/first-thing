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

1. Wrzuć zdjęcia do `public/preparaty/<id>/`, np. `public/preparaty/chrzastka-szklista/1.webp`
   (WebP lub JPEG, dłuższy bok ok. 1600 px).
2. Dopisz jeden wpis w `src/dane/preparaty.ts` — `id` taki sam jak nazwa folderu,
   a w `obrazy` ścieżki względem `public/preparaty/`, np. `chrzastka-szklista/1.webp`.
   Wzór wpisu jest w komentarzu na początku pliku.

Nowe zajęcia dopisuje się w `src/dane/zajecia.ts`.

Jeśli pliku obrazu brakuje (albo nie da się go wczytać), aplikacja pokazuje w jego
miejscu pusty stan „Miejsce na zdjęcie preparatu” — nic się nie psuje.

## Dane demonstracyjne

Obecne wpisy (`demo: true`) są przykładowe i nie mają zdjęć — wszędzie widać pusty stan.
Usuń je, gdy pojawią się prawdziwe preparaty; razem z nimi zniknie pigułka
„Wersja demonstracyjna”.

Na razie obrazy preparatów są trzymane poza repozytorium (`public/preparaty/*/` jest
w `.gitignore`), dopóki nie zapadnie decyzja w sprawie praw do nich.
