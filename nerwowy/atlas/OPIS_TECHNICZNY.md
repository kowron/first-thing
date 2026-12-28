# Atlas układu nerwowego – opis techniczny

Dla osób, które rozwijają silnik, stroją wygląd albo wstawiają atlas na stronę. Autorzy okolic pracują z `BRIEF_OKOLICA.md`. Wygląd opisuje `WIZJA.md`.

## 1. Jak zbudować i obejrzeć

```bash
cd nerwowy/atlas
python3 narzedzia/zbuduj.py wszystko
```

To jedno polecenie buduje wszystko: okolice → paczki danych → silnik → próbna strona (ok. 35 s). Stronę `index.html` w katalogu próbnym (`nerw/atlas/proba/` w katalogu roboczym) otwiera się dwuklikiem, bez serwera. Na serwer przenosi się cały katalog.

Po mniejszych zmianach wystarczy część:

| Co się zmieniło | Polecenie |
|---|---|
| jedna okolica | `python3 dane/nerwy/<okolica>.py`, potem `zbuduj.py nerwy` i `zbuduj.py strona` |
| rejestry, sceny, własne bryły | `zbuduj.py nerwy` i `zbuduj.py strona` |
| wygląd, kod silnika, panel | `zbuduj.py strona` (3 s) |
| podział brył ciała na paczki | `zbuduj.py bryly` (4 s), potem `nerwy` i `strona` |
| podgląd bez ruszania repozytorium | `zbuduj.py proba KATALOG` |

Ustawienia próbnej strony z adresu: `?motyw=noc`, `?wejscie=0` (bez animacji otwarcia), `?tryb=zmysly`, `?panel=0` (sam obraz, bez przycisków), `?urz=tablet`.

## 2. Co wzięte ze starego silnika, a co napisane od nowa

| Wzięte z dotychczasowych atlasów | Napisane od nowa |
|---|---|
| kamera i gesty palcami (dopracowane na tablecie) | nerwy jako rurki z osi, z płynnymi rozgałęzieniami |
| zapis i odczyt siatek (mały rozmiar) | szkło warstwami, „okno” wokół wybranego nerwu, domknięty przekrój |
| stan każdej struktury w małym obrazku na karcie graficznej – przygaszenie jednej bryły nie wymaga przebudowy sceny | odkrywanie przy zbliżaniu, okolice, droga od korzeni, pola skóry |
| | napisy z osobnymi limitami, dane i narzędzia dla autorów |

Silnik nie używa żadnej biblioteki. Po spakowaniu to ok. 73 KB, razem z kulami materiałowymi (upieczonym światłem) i panelem. Stare atlasy są nietknięte.

## 3. Katalogi

```
dane/nerwy/<okolica>.py       opis przebiegów – źródło prawdy (jeden plik = jedna okolica)
dane/nerwy/gotowe/            wynik powyższych: osie, promienie, własne bryły
dane/nerwy/okolice.json       kamera całej postaci i nazwy okolic, które na niej stoją
dane/nerwy/punkty.json        punkty orientacyjne na kościach
dane/nerwy/zrodla.json        podpisy i licencje modeli
dane/rejestr_*.json, sceny_*.json   rejestry struktur i scen (czytane automatycznie, także nowe)
narzedzia/                    narzędzia autora i budowanie
silnik/src/                   kod silnika;  wyglad.js – wszystko, co da się stroić
silnik/panel.js, panel.css    prosty panel do prób (przyciski, arkusze, karta) – można go wymienić na docelowy
silnik/paczki/                dane dla przeglądarki i LICENCJE.md
silnik/wyjscie/               atlas.js i atlas.css
```

## 4. Skąd co się bierze

1. Autor opisuje nerw w `dane/nerwy/<okolica>.py`. Wynikiem jest oś (punkty w mm), promień i rodzic.
2. `zbuduj.py nerwy` łączy wszystkie okolice:
   - **przedłużenie** (np. n. kulszowy → n. piszczelowy) przechodzi bez szwu,
   - **zlanie** kilku korzeni: jeden idzie dalej jako pień, pozostałe wchodzą z boku,
   - **gałąź** wychodzi z powierzchni rodzica przez zaokrąglone przejście,
   - **stykające się końce** w splotach spajają się same.
3. Z rejestrów pochodzą: poziom, okolica główna, lista struktur sceny, kolejność podpisów i nazwy zbiorcze.
4. Wynik trafia do paczek. Paczka = jedno źródło modeli i jedna część ciała, żeby licencje się nie mieszały i żeby dociągać tylko to, co potrzebne.

**Kilka rejestrów naraz.** Gdy struktura jest w dwóch rejestrach, pierwszeństwo ma kolejno: pełny wpis przed odsyłaczem; wpis bez `wspolne`; wpis z bryłą 3D; niższy poziom; więcej scen. Listy scen się sumują. Kod: `rejestry()` w `narzedzia/nerwy.py` – jedyne miejsce, które o tym decyduje.

**Współrzędne**: mm, x+ lewa strona ciała, y− przód, z góra. Prawa strona powstaje z odbicia, chyba że autor podał osobny przebieg.

## 5. Paczki i ładowanie

| Paczka | Kiedy się wczytuje |
|---|---|
| `spis`, `nerwy`, `nerwy-bp43`, `cialo`, `bryly-wlasne` | od razu – to jest całe wejście |
| `nerwy-<część>` | po wejściu w okolicę (struktury poziomu 3 i 4) |
| `bryly-<zbiór>` | własne bryły okolic, dopiero w ich okolicy |
| `kosci-*`, `mozg` | dokładniejsze bryły przy zbliżeniu |
| `miesnie*`, `narzady` | gdy ktoś włączy tę warstwę albo wybierze nerw, który ma mięśnie |

Pliki `.js` są wczytywane znacznikiem `<script>`, dlatego atlas działa także z dysku. Okolice jednego rejestru trafiają do wspólnej paczki (`zbior()` w `zbuduj.py`), więc plików nie przybywa z każdą okolicą.

## 6. Osadzenie na stronie

```html
<link rel="stylesheet" href="atlas/atlas.css">
<div id="atlas" style="position:relative; height:100%"></div>
<script src="atlas/atlas.js"></script>
<script>
let atlas;
async function otworzAtlas() {                                   // pierwsze wejście w zakładkę
  atlas ??= await AtlasNerwowy.otworz(document.getElementById('atlas'), {
    baza: 'atlas/paczki/', wersja: 'abc123', motyw: 'dzien', panel: true,
    na: { wybor: (struktura, { str }) => {}, okolica: (id) => {} } });
}
</script>
```

W dziale układu nerwowego (`robocza/final/`):

1. Dodać w `src/` zakładkę z pustym elementem i powyższym skryptem.
2. Katalog `atlas/` (pliki `atlas.js`, `atlas.css`, `paczki/`) położyć obok `index.html`. Nie wklejać go do środka strony: `zbuduj.py` działu łączy wszystko w jeden plik, a atlas ma się dociągać dopiero po wejściu w zakładkę.
3. Sprawdzenie „żadnych odwołań na zewnątrz” w `zbuduj.py` działu musi przepuścić ścieżkę `atlas/`.
4. Element musi mieć wysokość w chwili otwarcia. Ukryta zakładka nic nie rysuje i nie zużywa baterii.

Kroje pisma (Atkinson Hyperlegible Next, Ysabeau) wnosi strona; próbna strona ma je w środku.

## 7. Polecenia

`AtlasNerwowy.otworz(element, opcje)` zwraca atlas.

| Opcja | Znaczenie |
|---|---|
| `baza`, `wersja` | katalog paczek; dopisek do adresu po zmianie danych |
| `tryb` | `'uklad'` albo `'zmysly'` |
| `motyw` | `'dzien'`, `'noc'` |
| `panel` | `true` – wbudowany panel; `false` – sam obraz |
| `wejscie` | `false` – bez animacji otwarcia |
| `wyglad`, `warstwy` | zmiany względem `wyglad.js` |
| `stan` | wynik `atlas.stan()` – powrót do zapisanego widoku |
| `nazwa` | `(struktura, język) => napis` – własne nazwy na scenie |
| `na` | zdarzenia: `wybor`, `najazd`, `okolica`, `tryb`, `warstwy`, `motyw`, `kamera`, `gest`, `lupa`, `bryla`, `paczka`, `rozmiar`, `blad` |

| Polecenie | Co robi |
|---|---|
| `wybierz(id, {str:'L'})` | wybiera nerw, nazwę zbiorczą albo element serii (`'nerwy-miedzyzebrowe#4'`, `'galaz-brzuszna-nerwu-rdzeniowego.c5'`); `null` – odznacza |
| `lec('calosc')`, `lec('o-udo')`, `lec('o-udo', {az:158})`, `lec({cel, szer, wys, az, el})` | lot kamery |
| `widok('przod')` | `przod`, `tyl`, `lewy`, `prawy`, `gora`, `dol` |
| `tloCiala({miesien:'duch', obojczyk:'brak'})` | warstwy albo pojedyncze bryły: `pelny`, `duch`, `brak` |
| `przekroj({os:'z', poz:1030, strona:1, nerwy:'cale'})` | przekrój; `null` – wyłącza |
| `okno(true)` | szkło wokół wybranego nerwu |
| `motyw('noc')`, `ustTryb('zmysly')` | dzień albo noc; tryb atlasu |
| `margines({prawy:336})` | ile miejsca zajmują nakładki – środek obrazu się przesuwa |
| `stan()`, `ustaw(stan)` | zapis i odtworzenie widoku |
| `osNerwu(id, 'L')`, `naEkran([x,y,z])` | osie w mm i położenie na ekranie – dla schematu, który wyrasta z postaci |
| `wyglad({…})` | strojenie na żywo |
| `napisy.pokaz(false)`, `napisy.jezyk = 'la'` | napisy |
| `diag()` | liczby do pomiarów |
| `zwolnij()` | zamknięcie atlasu i zwolnienie pamięci |

**Schemat ↔ postać.** Element schematu ma `data-cel="identyfikator-z-rejestru"`. Dotknięcie: `atlas.wybierz(el.dataset.cel)`. W drugą stronę: zdarzenie `na.wybor` podaje strukturę z polem `id`. Gdy struktury nie ma na modelu, `wybierz` zwraca `false`.

**Zmysły.** Tryb jest gotowy, ale pusty. Struktura z polem `tryb='zmysly'` (w pliku okolicy) pokazuje się tylko w nim. Ciało zostaje to samo, więc kamera nie skacze.

## 8. Wygląd: jedno miejsce

Wszystko, co widać, ustawia się w `silnik/src/wyglad.js`; każda pozycja ma opis. Najważniejsze:

| Pole | Co zmienia |
|---|---|
| `kule` | kule materiałowe z `wizja/dane/matcap/` i barwa każdego materiału |
| `motywy.*.wybrany`, `przygaszone`, `przezKosc`, `impuls` | nerw wybrany, pozostałe, prześwit przez kość, fala |
| `motywy.*.obszarSkory` | pole skóry: barwa, obrys w pikselach, krycie |
| `krycieDucha` | siła szkła każdej warstwy |
| `grubosc` | najmniejsza grubość nerwu na ekranie, osobno dla poziomów |
| `odkrywanie` | przy jakim zbliżeniu wyrastają kolejne poziomy |
| `napisy` | ile nazw (telefon, tablet, komputer), krój, rozmiar, układ, nazwy okolic albo nerwów na całej postaci |
| `jednaStrona` | warstwy pokazywane tylko po lewej |
| `poWyborze`, `okno`, `przekroj`, `ruch`, `kamera` | zachowanie po wyborze, czasy, widok wyjściowy |
| `jakosc` | rozdzielczość w ruchu i na spoczynku, cień nerwu |

## 9. Trzy sposoby na to, co zasłania

| Sposób | Jak działa | O ile dłużej liczy się obraz |
|---|---|---|
| **szkło** (`duch`) | z każdej warstwy tylko najbliższa powierzchnia, mocniejszy brzeg | mięśnie uda: 40–80 % (pełne mięśnie: ok. 35 %) |
| **okno** | tylko to, co leży przed wybranym nerwem, zamienia się wokół niego w szkło | ok. 30 % |
| **przekrój** | płaszczyzna tnie bryły, a przecięcia są domknięte barwą tkanki; nerwy mogą zostać całe | ok. 20 % |

Domyślnie: czaszka, kręgosłup, klatka, obojczyk i skóra są ze szkła, okno działa po wybraniu nerwu, przekrój włącza użytkownik.

## 10. Płynność

- Rysujemy tylko wtedy, gdy coś się zmienia, i tylko to, co w kadrze.
- Nerwy mają dwie siatki: lekką (z daleka, gotowa od razu) i dokładną (z bliska, budowaną po kawałku między klatkami).
- W ruchu rozdzielczość sama spada, gdy klatka trwa dłużej niż `jakosc.celMs`, a po zatrzymaniu wraca do pełnej.
- Po utracie karty graficznej (częste na tabletach po uśpieniu) scena odbudowuje się sama, razem z wyborem.

Pomiary na tej maszynie: obraz liczy zwykły procesor, bez karty graficznej, więc czasy klatki są zawyżone i służą tylko do porównań.

| | Tablet 1280 × 800 | Telefon 390 × 844 |
|---|---|---|
| pierwszy obraz | 1,2 s | 1,0 s |
| – z procesorem zwolnionym 4 razy | 2,8 s | 2,1 s |
| praca procesora na klatkę: obrót całej postaci | 0,8 ms (zwolniony: 3,2) | 0,6 ms (2,4) |
| – zbliżanie dwoma palcami | 3,7 ms, najdłużej 16 (21,5; 54) | 1,5 ms, najdłużej 8 (7,5; 27) |
| – obrót z bliska | 0,6 ms (3,4) | 1,6 ms (3,9) |

Na płynny ruch jest 16 ms na klatkę.

| Trójkąty w klatce (tablet) | |
|---|---|
| cała postać | 203 tys. |
| okolice | 190–370 tys. |
| wybrany nerw z mięśniami i polem skóry | 406 tys. |
| przekrój brzucha ze wszystkim | 507 tys. |

Cel z wizji to 500 tys., górna granica 670–860 tys. Poleceń rysowania jest więcej niż w celu (40–220 zamiast 10): każde jest małe, a dzięki podziałowi rysuje się tylko to, co w kadrze.

Wejście waży 406 KB po spakowaniu. Cała próbna strona to 24 pliki, 3,4 MB.

Pomiar powtórzysz przez `atlas.diag()`: `trojkatyKlatki`, `wywolan`, `ms` (praca procesora na klatkę), `dpr`.

## 11. Granice

- **Nie sprawdzone na prawdziwym tablecie.** Płynność trzeba potwierdzić na urządzeniu właściciela.
- Pola skóry są opisane tylko dla kończyn. Mapa wszystkich pól naraz (punkt 5 z `WIZJA.md`, rozdział 16) nie jest zrobiona.
- Kość krzyżowa w modelu nie ma kanału, a kanał wzrokowy jest zamknięty. Korzenie krzyżowe i n. wzrokowy przechodzą więc przez kość; widać je dzięki szkłu.
- Panel jest do prób. Docelowe przyciski, kartę i „nić głębokości” z wizji buduje się na poleceniach z punktu 7.
- Silnik wymaga WebGL 2 (Android i iPad z ostatnich lat). Bez niego `otworz` zgłasza błąd `brak-webgl` ze zrozumiałym opisem.
