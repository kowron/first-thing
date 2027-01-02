# Atlas układu nerwowego – opis techniczny

Dla osób, które rozwijają silnik i powłokę, scalają prace autorów albo wstawiają atlas na stronę. Autorzy okolic pracują z `BRIEF_OKOLICA.md`, autorzy schematów z `UMOWA_SCHEMATY.md` i instrukcją w `schematy/`. Wygląd opisuje `WIZJA.md`; jej wzorzec (`wizja/`) zostaje do porównań i nie jest rozwijany.

## 1. Jak zbudować i obejrzeć

Wszystko z katalogu `nerwowy/atlas`. `S` to katalog roboczy sesji (zmienna `ATLAS_SCRATCH`, domyślny w `narzedzia/cialo.py`).

| Kto | Polecenie | Co robi |
|---|---|---|
| autor okolicy | `python3 narzedzia/zbuduj.py okolica oczodol` | tylko jego okolica, w `S/nerw/atlas/okolice/oczodol/` + kontrola; nic wspólnego się nie zmienia |
| scalający partię | `python3 narzedzia/zbuduj.py scal > dziennik 2>&1` (w tle, ok. 3 min) | wszystkie okolice → paczki → strona → kontrola każdej okolicy → tabela: struktury, braki, błędy, trójkąty, polecenia rysowania |
| scalający partię | `python3 narzedzia/zbuduj.py wydanie` | strona działu z atlasem w środku → `S/nerw/atlas/wydanie/` i lista plików do wysłania; po wysłaniu `wydanie --wyslane`, dzięki czemu następnym razem lista zawiera tylko zmiany |
| kod, wygląd, powłoka | `python3 narzedzia/zbuduj.py strona` (3 s) | silnik i powłoka + gotowe paczki + schematy → próbna strona `S/nerw/atlas/proba/` |
| – ze schematami z innego katalogu | `zbuduj.py strona --schematy KATALOG --do KATALOG` | |
| rejestry, sceny, nazwy | `zbuduj.py nerwy`, potem `strona` | spis i paczki nerwów z gotowych osi |
| podział brył ciała na paczki | `zbuduj.py bryly`, potem `nerwy` i `strona` | |

Stronę `index.html` otwiera się dwuklikiem, bez serwera. Ustawienia z adresu: `?motyw=noc`, `?wejscie=0` (bez animacji otwarcia), `?okolica=o-udo`, `?wybrana=nerw-udowy`, `?schemat=s-splot-ramienny`, `?tryb=zmysly`, `?miernik=1`, `?powloka=0` (sam obraz), `?urz=tablet`.

**Kto co zapisuje w repozytorium.** Autorzy: tylko swoje źródła (`dane/nerwy/<okolica>.py`, ewentualnie `dane/nerwy/bryly/<okolica>.npz`). Wspólne wyniki (`dane/nerwy/gotowe/`, `silnik/paczki/`) – tylko scalający. `silnik/wyjscie/` powstaje samo i nie jest w repozytorium. Zepsuty plik jednej okolicy nie zatrzymuje scalania: zostają jej poprzednie wyniki, a błąd jest w dzienniku.

## 2. Z czego się składa

| Część | Skąd |
|---|---|
| kamera, gesty, zapis siatek | z dotychczasowych atlasów (dopracowane na tablecie) |
| nerwy jako rurki, okolice, szkło, napisy, pola skóry | nowe, własny kod bez bibliotek |
| powłoka: przyciski, nić głębokości, karta, szukanie, miejsce na schematy | według wzorca `wizja/` |
| schematy | osobny podsystem w `schematy/`, wczytywany dopiero przy pierwszym schemacie |
| spacer po uchu | osobny ekran w `spacer/`, wczytywany dopiero po dotknięciu „Ucho” (rozdział 12) |
| oko: gałka i oczodół | osobny ekran w `oko/`, wczytywany dopiero po dotknięciu „Oko” (rozdział 13) |

Stare atlasy są nietknięte.

## 3. Katalogi

```
dane/nerwy/<okolica>.py       opis przebiegów i brył – źródło prawdy (jeden plik = jedna okolica)
dane/nerwy/bryly/             własne siatki okolic (źródła, gdy nie liczy ich sam plik okolicy)
  mozgowie_objetosc.npz       wolumen mózgowia: 158 etykiet co 0,5 mm i dopasowanie do naszej głowy; mozgowie_podstawa.npz – wspólne bryły
dane/nerwy/gotowe/            wynik: osie, promienie, bryły – przebudowuje scalający
dane/nerwy/okolice.json       kamera całej postaci i nazwy, które na niej stoją (nazwa, struktura, dokąd prowadzi, strona, punkt)
dane/nerwy/punkty.json        punkty orientacyjne na kościach
dane/nerwy/zrodla.json        podpisy i licencje modeli („Źródła modeli” w atlasie)
dane/rejestr_*.json, sceny_*.json   rejestry struktur i scen (czytane automatycznie, także nowe)
narzedzia/                    narzędzia autora, budowanie, pomiar; przyklad_bryly.py – bryła obrotowa i błona kulista
  mozgowie_tkanka.py          naturalne barwy tkanek i zdjęcia przekrojów
  mozgowie.py                 bryły i przekroje z wolumenu mózgowia; mozgowie_podstawa.py i mozgowie_objetosc.py – jednorazowe przygotowanie danych
silnik/src/                   silnik;  wyglad.js – wszystko, co da się stroić w obrazie
silnik/powloka/               powłoka: powloka.js (całość), karta.js, szukaj.js, schematy.js, miernik.js, ui.js, powloka.css, zmienne.css
silnik/paczki/                dane dla przeglądarki i LICENCJE.md
silnik/proba.html             szablon próbnej strony
schematy/                     podsystem schematów (UMOWA_SCHEMATY.md)
spacer/                       spacer po uchu: model ucha, świat do chodzenia, próby (rozdział 12)
oko/                          ekran „Oko”: gałka i oczodół, widoki, karty z rejestru, próby (rozdział 13)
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

**Mózgowie.** Trzy kroki, każdy ma swój skrypt:

- **Wolumen** (`mozgowie_objetosc.py`): atlas mózgowia z etykietami co 0,5 mm, wpasowany w głowę naszej postaci przekształceniem liniowym i gładką siatką przesunięć. Średnia odległość od brył postaci po dopasowaniu: kora, jądra podstawne i komory 1–2,8 mm, wzgórze 3,6 mm, móżdżek 4,2 mm. Istotę białą wokół jądra soczewkowatego (sześć części torebki wewnętrznej, torebki, blaszki rdzenne, wieniec promienisty) podzieliliśmy sami według opisu.
- **Podstawa** (`mozgowie_podstawa.py` → `dane/nerwy/mozgowie_podstawa.py`): półkule podzielone na zakręty, istota biała, komory, wzgórze, spoidła, hipokamp; pień, móżdżek i pasmo wzrokowe wzięte z modelu postaci, bo do nich dochodzą nerwy. Okolica z `podstawa=True` dostaje ją gotową, a stare, uproszczone mózgowie na ten czas znika.
- **Bryły i przekroje okolicy** (`mozgowie.py`): powierzchnie z etykiet, wygładzone i uproszczone; pole przekroju to płaska siatka z tego samego wolumenu, więc zawsze zgadza się z bryłami.
- **Zdjęcie przekroju** (`mozgowie_tkanka.py`): obraz powierzchni cięcia, 0,1 mm na piksel, ok. 100–150 KB, policzony z tych samych etykiet. Włókna idą po polu potencjału od ciała modzelowatego i torebki wewnętrznej do kory; granice, warstwy kory, bruzdy, naczynia i splot są namalowane w obrazie. W przeglądarce rysuje go `silnik/src/tkanka.js` (`Plaster`): pola wycinają z niego swój kawałek, a barwa akcentu wchodzi tylko na wybrane. Ten sam plik ma materiał `tkanka` dla brył i zawiera całe światło tkanek. Tabela barw: `TKANKI`.

Jedna bryła może mieć kilka nazw (część i całość). Z daleka podpisana jest całość, po zbliżeniu części; dotknięcie wybiera to, co jest podpisane, a drugie dotknięcie – część.

**Kilka rejestrów naraz.** Gdy struktura jest w dwóch rejestrach, pierwszeństwo ma kolejno: pełny wpis przed odsyłaczem; wpis bez `wspolne`; wpis z bryłą 3D; niższy poziom; więcej scen. Listy scen się sumują. Kod: `rejestry()` w `narzedzia/nerwy.py` – jedyne miejsce, które o tym decyduje.

**Współrzędne**: mm, x+ lewa strona ciała, y− przód, z góra. Prawa strona powstaje z odbicia, chyba że autor podał osobny przebieg.

**Wejście do okolic mózgowia** (powłoka): dotknięcie mózgowia na postaci otwiera okolicę z pola `warstwy` (`okolice.json`). Każda okolica z `podstawa` trafia sama na listę pod nazwą u góry ekranu; karta struktury prowadzi do okolicy `o-<id struktury>`, a części mózgowia – do okolicy, w której mają swoje miejsce. Nowej okolicy nie trzeba nigdzie dopisywać.

## 5. Paczki i ładowanie

| Paczka | Kiedy się wczytuje |
|---|---|
| `spis`, `nerwy`, `nerwy-bp43`, `cialo`, `bryly-wlasne` | od razu – to jest całe wejście |
| `nerwy-<część>` | po wejściu w okolicę (struktury poziomu 3 i 4); w wolnej chwili dociągają się same |
| `bryly-<zbiór>` | własne bryły okolic – zawsze i tylko w ich okolicy |
| `bryly-mozgowie`, `-istota-biala`, `-srodek`, `-pien` | wspólna podstawa: po wejściu w pierwszą okolicę mózgowia, potem jest gotowa dla wszystkich |
| `bryly-ciecia-<okolica>` | pola przekrojów jednej okolicy |
| `bryly-zdjecie-<okolica>-<widok>` | zdjęcie jednego przekroju; najpierw to, na które się patrzy, pozostałe w tle. W pamięci karty najwyżej 4 |
| `kosci-*`, `mozg` | dokładniejsze bryły przy zbliżeniu |
| `miesnie*`, `narzady` | gdy ktoś włączy tę warstwę albo wybierze nerw, który ma mięśnie |
| `rejestr` | przy pierwszym szukaniu albo schemacie: nazwy i strony wszystkiego, czego nie ma na postaci |

Pliki `.js` są wczytywane znacznikiem `<script>`, dlatego atlas działa także z dysku. Okolice jednego rejestru trafiają do wspólnej paczki (`zbior()` w `zbuduj.py`), a duża paczka dzieli się na okolice, więc plików nie przybywa z każdą okolicą. Wszystkie adresy mają dopisek `?v=wersja`; numer jest w `wersja.js`.

**Widoki okolicy** (`silnik/src/widoki.js`). Widok to kadr, krycie, węzeł nici, kolejność podpisów i – jeśli trzeba – własne barwy brył albo płaszczyzna cięcia; pierwszy na liście jest zwykły widok okolicy. Krycie bierze się z pierwszego miejsca, które coś mówi o bryle: polecenie z zewnątrz → węzeł nici → widok → okolica. Pola przekroju to zwykłe bryły przypisane do jednego widoku: leżą na płaszczyźnie cięcia, nie są cięte i pojawiają się, gdy płaszczyzna dojedzie na miejsce. Wybranie struktury, której w bieżącym widoku nie ma, samo przełącza na taki, w którym ją widać.

## 6. Osadzenie na stronie

Zrobione w zakładce Atlas strony działu (`robocza/final/src/atlas.js`): po dotknięciu zakładki atlas zajmuje całe okno i dopiero wtedy pobiera pliki z katalogu `atlas/` obok `index.html`. W skrócie:

```js
await skrypt('atlas/wersja.js?t=' + Date.now());                              // numer wersji zawsze świeży
await Promise.all([arkusz('atlas/atlas.css?v=' + WERSJA_ATLASU), skrypt('atlas/atlas.js?v=' + WERSJA_ATLASU)]);
const atlas = await AtlasNerwowy.otworz(pustyElementZWysokoscia, { baza: 'atlas/paczki/', wersja: WERSJA_ATLASU, powloka: true, na: { wyjscie: zamknij } });
```

- `na.wyjscie` – użytkownik nacisnął strzałkę na całej postaci. Bez tej funkcji strzałki na całej postaci nie ma.
- `atlas.powloka.cofnij(true)` – jeden krok wstecz dla systemowego „wstecz”; `false` = nie ma już dokąd, można zamknąć okno.
- Element ma mieć wysokość w chwili otwarcia i nie może mieć własnego `position` – ustawia je atlas. Ukryty element nic nie rysuje i nie zużywa baterii.
- Kroje pisma (Ysabeau, Atkinson Hyperlegible Next) wnosi strona; próbna strona ma je w środku.
- Klasy atlasu zaczynają się od `an-`, zmienne CSS są ustawione na `.an`, więc nie mieszają się ze stroną.

## 7. Polecenia

`AtlasNerwowy.otworz(element, opcje)` zwraca atlas.

| Opcja | Znaczenie |
|---|---|
| `baza`, `schematy`, `spacer`, `oko`, `wersja` | katalog paczek; katalogi schematów, spaceru i oka (domyślnie obok paczek; `false` – bez nich); dopisek do adresu |
| `tryb`, `motyw` | `'uklad'` albo `'zmysly'`; `'dzien'` albo `'noc'` |
| `powloka` | `true` – przyciski, karta, szukanie, schematy; `false` – samo płótno i napisy |
| `wejscie` | `false` – bez animacji otwarcia |
| `miernik` | `true` – licznik płynności od początku |
| `wyglad`, `warstwy` | zmiany względem `wyglad.js` |
| `stan` | wynik `atlas.stan()` – powrót do zapisanego widoku |
| `na` | zdarzenia: `wyjscie`, `wybor`, `najazd`, `okolica`, `schemat`, `tryb`, `motyw`, `glebokosc`, `widok`, `rozsun`, `kamera`, `gest`, `lupa`, `bryla`, `paczka`, `rozmiar`, `gotowe`, `odbudowa`, `blad` |

| Polecenie | Co robi |
|---|---|
| `lec('calosc')`, `lec('o-udo')`, `lec('o-udo', {az:158, strona:-1})`, `lec({cel, szer, wys, az, el})` | lot kamery; okolica ustawia swoje tło i nić głębokości |
| `lec('o-jadra-podstawne', {widok:'przekroj-czolowy'})`, `ustWidok('warstwy', {czas:0})` | widok okolicy: od razu przy wejściu albo później; lista: `widokiOkolicy()`, bieżący: `widokTeraz()`. Zapisuje się w `stan().widok` |
| `wybierz(id, {str:'L'})` | wybiera strukturę, nazwę zbiorczą albo element serii (`'nerwy-miedzyzebrowe#4'`); `null` – odznacza. Nigdy nie oddala |
| `powloka.pokazNaPostaci(id)` | jak z szukania: wchodzi w okolicę struktury i pokazuje ją z najlepszej strony |
| `glebokosc('miesnie')` | węzeł nici: `skora`, `miesnie`, `kosci`, `nerwy` albo własny okolicy |
| `rozsun(0…1)` | rozkłada bryły okolicy, która ma pole `rozsun` |
| `tloCiala({miesien: .4, obojczyk: 'brak', 'jadro-*': .2})` | krycie warstw, brył, struktur i grup: `'pelny'`, `'brak'`, `'duch'` albo 0–1 |
| `przekroj({os:'z', poz:1030, strona:1, nerwy:'cale'})`, `okno(true)` | przekrój z domkniętymi powierzchniami; szkło tylko wokół wybranego nerwu. Oba działają, ale powłoka nie ma do nich przycisków, tak jak wzorzec |
| `motyw('noc')`, `ustTryb('zmysly')`, `napisy.ustJezyk('la')` | dzień i noc; tryb; język nazw na scenie |
| `margines({prawy:336})` | ile miejsca zajmują nakładki – środek obrazu się przesuwa |
| `stan()`, `ustaw(stan)` | zapis i odtworzenie widoku |
| `rozwijanie.*`, `osNerwu(id, 'L')`, `naEkran([x,y,z])` | dla schematu, który wyrasta z postaci (`UMOWA_SCHEMATY.md`, p. 8) |
| `zdjecie({px, az, el, cel, szer, tlo, punkty})` | obraz sceny na białym tle z miejscami struktur, bez ruszania widoku użytkownika (`silnik/src/zdjecie.js`; opis w `UMOWA_SCHEMATY.md`, p. 4) |
| `uspij(true)` | zatrzymuje rysowanie pod schematem |
| `diag()`, `napisy.lista()` | liczby do pomiarów; położenie napisów (do testów nakładania) |
| `zwolnij()` | zamknięcie i zwolnienie pamięci |

**Tryby.** Okolica i schemat należą do „Zmysłów”, gdy ich scena w `dane/sceny_*.json` ma `tryb: "zmysly"`; bez tego pola – do „Układu nerwowego”. Schemat wspólny obu trybów ma w spisie schematów dodatkowo `tryby: ['uklad', 'zmysly']`: jest na liście w obu, a wybranie go z szukania nie zmienia trybu. Spis pokazuje bieżący tryb, szukanie oba, z oznaczeniem. Kamea zmysłu pojawia się na postaci, gdy powstanie pierwsza jego okolica (oko, ucho, węch, smak, skóra; przy kilku zmysłach w jednym rejestrze rozstrzyga pole `zmysl` w `widok`).

**Karta** bierze dane w tej kolejności: `O.karta(...)` z pliku okolicy → rejestr i sceny (segmenty, włókna, mięśnie, strony) → powiązania w modelu (rodzic, gałęzie). Czego nie ma w danych, tego karta nie pokazuje.

## 8. Wygląd: jedno miejsce

Wszystko, co widać na płótnie, ustawia się w `silnik/src/wyglad.js`; każda pozycja ma opis. Najważniejsze:

| Pole | Co zmienia |
|---|---|
| `kule` | kule materiałowe z `wizja/dane/matcap/` i materiał każdej warstwy |
| `szklo.calosc`, `szklo.okolica`, `szklo.domyslne` | co widać na całej postaci, po wejściu w okolicę i ile znaczy samo „duch” |
| `glebokosc` | węzły nici głębokości i to, co każdy zmienia |
| `motywy.dzien`, `motywy.noc` | tło, barwy materiałów, nerwów, skóry, pól i napisów |
| `grubosc` | grubość nerwów i najmniejsza grubość na ekranie |
| `odkrywanie` | przy jakim zbliżeniu wyrastają kolejne poziomy |
| `napisy` | ile nazw na każdym ekranie, łamanie, odstępy od tematu. `postac` – cała postać przy każdym zbliżeniu (tablet poziomo 16, pionowo 14, telefon 12); `obwod` – okolice z listy `natura.gdzie` na tablecie i komputerze (wejście / po zbliżeniu); `ile` – pozostałe okolice i stan po wyborze; `telefonStrony` – strona nazwy i miejsce kropki na całej postaci; `wRuchu` – krycie napisów w ruchu (1 – nie bledną) |
| `grubosc.minPx` | najmniejsza grubość nerwu na ekranie (promień w px), osobno na telefon |
| `poWyborze`, `ruch`, `kamera`, `jednaStrona`, `jakosc` | zachowanie po wyborze, czasy, widok wyjściowy, warstwy tylko po lewej, rozdzielczość |

**Kość jak kość** (`natura` i `motywy.*.natura`). Na całej postaci i w okolicach z listy `natura.gdzie` kości, chrząstki, narządy i naczynia postaci mają naturalne barwy i matowy materiał tkanki, a kości, którym plik okolicy daje krycie szkła, stoją pełne. **Powrót do dawnego wyglądu: `natura.wlaczona: false`** i `zbuduj.py strona` (na próbę w konsoli: `atlas.wyglad({natura: {wlaczona: false}})`).

- `natura.okolice` – co w pierwszym widoku okolicy zdjąć z preparatu, żeby pełna kość nie zasłaniała nerwów (otwarta klatka, szyja bez twarzoczaszki, miednica bez lewej kości miednicznej). Ma pierwszeństwo przed `tlo=` z pliku okolicy. `bryła|L` to jedna strona.
- `motywy.*.natura` – barwy, zagłębienia (`cien`), połysk (`wilgoc`), plamki, ciemniejszy brzeg nerwu (`brzegNerwu`), nić nerwu za kością (`przezKosc`); osobno dzień i noc.
- Po wyborze nerwu kość, która go zasłania, robi się przejrzysta (`zaslony.js`), reszta tylko przygasa.
- Bez zmian: sylwetka ciała, mapy skóry, mięśnie (warstwa i barwy według nerwu), okolice mózgowia, zmysłów i głębokie okolice głowy.

Przyciski, karta i spis: `silnik/powloka/powloka.css`, barwy i kroje: `zmienne.css`.

## 9. Trzy sposoby na to, co zasłania

| Sposób | Jak działa | O ile dłużej liczy się obraz |
|---|---|---|
| **szkło** (krycie 0–1) | z każdej warstwy tylko najbliższa powierzchnia, mocniejszy brzeg; bryły podane osobno są osobnym szkłem, więc jądro widać w szklanym mózgowiu | mięśnie uda: 40–80 % (pełne mięśnie: ok. 35 %) |
| **okno** | tylko to, co leży przed wybranym nerwem, zamienia się wokół niego w szkło | ok. 30 % |
| **przekrój** | płaszczyzna tnie bryły, a przecięcia są domknięte barwą tkanki; nerwy mogą zostać całe | ok. 20 % |

Atlas używa szkła, a w okolicach mózgowia także przekrojów – jako widoków na przełączniku. Okno jest poleceniem bez przycisku.

### Cała postać pod palcami

- **Zbliżanie niczego nie otwiera.** Całą postać ogląda się przy każdym powiększeniu, nerwy zostają złote i podpisane. Do okolicy prowadzą: nazwa okolicy na postaci, przycisk „Otwórz: …” (prawy dolny róg, gdy kadr stoi na okolicy; `okolicaPod`, zdarzenie `nadOkolica`) i przycisk na karcie nerwu (ekrany od 640 px wysokości). Dawne samoczynne wejście: `odkrywanie.samaOkolica: true`. Kto odjedzie od okolicy, wraca do całej postaci.
- **Kolejność nazw**: pole `nazwy` w `dane/nerwy/okolice.json`. Wiersz z nazwą i okolicą to wejście do okolicy, wiersz `[null, "nerw-…"]` to zwykła nazwa nerwu. Od zbliżenia 1,4 do 1,9 raza lista łagodnie ustępuje temu, co akurat widać; nerw schowany za kością dostaje nazwę po widocznych.
- **W ruchu** (`napisy.js`, `krok`) nazwy idą za swoimi punktami, a co 0,14–0,48 s układają się od nowa (2–4 ms liczenia, w dwóch klatkach). Zasłonięcia biorą się z ostatniej mapy głębi, rzutowanej jej własną kamerą (`glebia.zaslania`); po większym obrocie mapa liczy się także w ruchu. Nazwa, która zmienia stronę, gaśnie i zapala się po drugiej. Po zatrzymaniu: jeden układ z dokładną mapą, wliczający nerwy, które dopiero wyrastają.
- **Próba**: `narzedzia/testy/postac.mjs KATALOG tabletApp|tabletDuzy|tablet|pion|telefon360 [zrzuty]` – liczy nazwy w każdej klatce, także w trakcie gestu; `DALEJ=1` dokłada przegląd 12 miejsc ciała w czterech zbliżeniach.

### Po wyborze struktury

- Reszta modelu **przygasa, ale zostaje pełna** (kształt i cieniowanie): barwa schodzi ku szarości zabarwionej tłem. Siła: `motywy.*.przygaszonaBryla` (`tlo`, `jasnosc`, `odbarwienie`) w `wyglad.js`; działa na bryły, plaster przekroju, domknięcia cięcia i nerwy. To jedna liczba w teksturze stanu, więc nie dokłada poleceń rysowania.
- **Przejrzyste robi się tylko to, co zasłania** wybraną strukturę (`silnik/src/zaslony.js`): próbka jej punktów i trójkąty brył przed nią, liczone raz na ustawienie kamery (10–80 ms). Bryły ustępują od tej, która zasłania najwięcej, aż widać ok. 70% próbek. Kora, móżdżek i pień ustępują całymi grupami. Po obróceniu liczy się od nowa.
- Pole okolicy albo widoku `wybSzklo=1` przywraca dawne zachowanie (cała reszta jako blade szkło). Dziś nie używa go żadna okolica. `trwaly=1` działa jak dotąd (nic nie robi się przejrzyste, mięśnie zostają czerwone).
- **Kadr** (`skalaBliska`, `zOtoczeniem`, `podejdz` w `wybor.js`): struktura ma zająć ok. ⅓ wolnego pola (na telefonie prawie połowę), ale dla samej wygody kamera podchodzi najwyżej 1,25 raza bliżej niż kadr okolicy w zamkniętym preparacie (telefon: 1,4; mózgowie, ucho, rdzeń, skóra…), a 2,5 raza w okolicy ciała. Więcej – do 5 razy (telefon: 5,5) – dostaje tylko to, co byłoby mniejsze niż 17% pola; gałęzie świecące razem z nerwem liczą się do jego wielkości. Środek kadru zostaje możliwie blisko środka okolicy, więc preparat widać prawie cały. Stałe: początek `wybor.js`.
- **Struktura w kawałkach** (jądro na trzech odcinkach rdzenia): kadr liczy się z największej grupy (`najwiekszaCzesc`). **Telefon pionowo, wysoka okolica**: długi nerw dostaje kadr do 1,7 raza bliższy (`blizejNaTelefonie`).
- **Inny widok albo inna okolica**: gdy bieżący widok nie ma czym pokazać struktury albo prawie całą ją zasłania, otwiera się widok, który ma ją w podpisach (`widokDla`), a gdy okolica nie ma jej wcale – okolica, w której ją widać, najpierw jej własna (`przeniesWybor`, `zTylu`, `pozaOkolica`).
- **Okolica sama wskazuje widok** – pole okolicy `widokWyb={struktura: [widok, …]}`: wybór z listy albo ze szukania otwiera pierwszy z podanych widoków, chyba że już jesteśmy w jednym z nich; dotknięcie modelu, napisu i lupa zostają w miejscu. Potrzebne tam, gdzie malowany przekrój pośrodkowy zasłania to, co leży z boku (Komora trzecia, Komora czwarta, Pień). Pole okolicy albo widoku `blizej=10`: do drobnej struktury wolno podejść tyle razy bliżej niż kadr (zwykle 5), nie dalej niż pozwala zbliżenie palcami (`pow`).
- **Zamknięty preparat** (`trwaly=1`, `zostan=`) zostaje pełny, chyba że wybranej bryły nie byłoby widać prawie wcale – wtedy to, co ją zasłania, robi się przejrzyste. Mięśnie postaci nie wchodzą do okolic ze `stoj=1` i `moje=2`.
- **Podpis** ma każda wybrana struktura, także schowana; miejsce bez własnej bryły (cieśń trąbki) podświetla to, czego jest częścią. Cienkie pręciki we wnętrzu rdzenia dostają pełne złoto.
- Nerw, który tylko przechodzi przez okolicę, dostaje kadr z tej części, która w niej leży, we wszystkich okolicach nerwowych poza mózgowiem i `moje=2` (`wyborTu=0` wyłącza). Po zamknięciu karty krzyżykiem kamera wraca.
- **Próba**: `narzedzia/testy/widac.mjs KATALOG wszystkie --ekran telefon360 --do wynik.jsonl` – każda struktura każdej okolicy; porównuje gotowy obraz z tą strukturą i bez niej, więc mierzy to, co naprawdę widać, oraz podpis, wielkość i ucięcie. `--lista wynik.jsonl` robi z tego spis.
- Ekran oka, dział „oczodół”, działa tak samo (`oko/src/ekran.js`: `zaslony()`, `drobna()`); podpisane jest tylko to, co wybrane, i jego para mięsień–nerw. Rozkładana gałka („warstwy”) bez zmian.

## 10. Płynność

- Rysujemy tylko wtedy, gdy coś się zmienia, i tylko to, co w kadrze. Schemat na całym ekranie i ukryta zakładka zatrzymują rysowanie postaci.
- Nerwy mają dwie siatki: lekką (z daleka, gotowa od razu) i dokładną (z bliska, budowaną po kawałku między klatkami). Prześwit przez kość rysuje się lekką.
- W ruchu rozdzielczość sama spada, gdy klatka trwa dłużej niż `jakosc.celMs`, a po zatrzymaniu wraca do pełnej.
- Plaster przekroju rysuje się pierwszy, więc tego, co zasłania, karta już nie liczy, a brył w całości schowanych za plastrem i korą nie rysuje wcale. Dzięki temu przekrój ze zdjęciem kosztuje tyle samo, co dawne płaskie pola (232 i 192 ms na klatkę na tej maszynie; przedtem 224–238 i 183–193).
- Szkło rysuje się dwa razy (głębokość, potem barwa), więc szklane tło kosztuje więcej niż pełne. Najtaniej jest czegoś w okolicy nie pokazywać (`'brak'`).
- Po utracie karty graficznej (częste na tabletach po uśpieniu) scena odbudowuje się sama, razem z wyborem i kartą.

**Licznik płynności**: `?miernik=1` w adresie albo słowo „miernik” wpisane w szukanie (to samo wyłącza). Pokazuje klatki na sekundę, czas klatki, trójkąty i polecenia rysowania; dotknięcie licznika uruchamia sześciosekundową próbę obrotu i zostawia wynik.

Pomiary na tej maszynie: obraz liczy zwykły procesor, bez karty graficznej, więc czasy służą tylko do porównań.

| | Tablet 1280 × 800 | Telefon 390 × 844 | Komputer 1440 × 900 |
|---|---|---|---|
| pierwsze otwarcie | 1,5 s | 1,4 s | 1,3 s |
| cała postać: trójkąty / polecenia | 203 tys. / 43 | 203 tys. / 43 | 203 tys. / 43 |
| okolice, średnio | 278 tys. / 47 | 260 tys. / 43 | 284 tys. / 47 |
| szklane mózgowie (`o-jadra-podstawne`): całość / przekrój | 325 tys. / 34, 196 tys. / 30 | 325 tys. / 34, 196 tys. / 30 | 325 tys. / 34, 196 tys. / 30 |
| najcięższa okolica | 454 tys. / 91 | 442 tys. / 65 | 454 tys. / 91 |
| wybrany n. promieniowy z mięśniami i polem skóry | 306 tys. / 78 | 178 tys. / 45 | |

Cel z wizji to 500 tys. trójkątów, górna granica 670–860 tys. Poleceń rysowania jest więcej niż w celu (40–90 zamiast 10); zmniejszenie ich to osobne zadanie. Pomiar wszystkich okolic: `node narzedzia/pomiar.mjs KATALOG wynik.json` (robi go też `scal`).

Wejście waży 433 KB po spakowaniu: silnik z powłoką 134, spis i nerwy 96, ciało 203. Cały katalog `atlas/` to 52 pliki, 5,3 MB na dysku. Pierwsza okolica mózgowia dociąga 625 KB: 385 wspólnej podstawy (dla następnych jest już gotowa) i 240 własnych brył, a potem, w tle, dwa zdjęcia przekrojów po 94 i 134 KB.

## 11. Sprawdzone i niesprawdzone

Sprawdzone w Chromium prawdziwymi zdarzeniami dotyku, na czterech ekranach, w dzień i w nocy: wejście → okolica → nerw → karta → sąsiedni nerw → wstecz → szukanie → spis → tryby; gesty z `USTALENIA_SKROT.md`; nakładanie napisów w 21 okolicach i po wybraniu głównych nerwów; brak odwołań na zewnątrz i nieudanych żądań; zero klatek w spoczynku i w ukrytej zakładce; utrata karty graficznej; zamknięcie i ponowne otwarcie; osadzenie na stronie działu z systemowym „wstecz”.

Te sprawdziany można powtórzyć po każdej partii (`narzedzia/testy/`, sposób użycia jest w pierwszych wierszach plików): `droga.mjs` – cała droga studenta, `widoki.mjs` – to samo dla okolicy z widokami: każdy węzeł nici i każdy widok, `napisy.mjs` – nakładanie napisów w każdej okolicy, `gesty.mjs`, `schematy.mjs`, `osadzenie.mjs` – zakładka na stronie działu, `kod.mjs` – żądania, spoczynek, utrata karty graficznej.

Niesprawdzone i ograniczenia:

- **Prawdziwy tablet i Safari.** Płynność trzeba odczytać z licznika na urządzeniu właściciela.
- Pola skóry są opisane tylko dla kończyn, więc na mapie pól głowa i tułów są puste.
- Suwak rozsuwania przesuwa bryły, nie rurki nerwów.
- Szkieł podanych osobno może być naraz najwyżej 14 (kora, móżdżek, pień, prawa strona i części jednej powierzchni liczą się po jednym); przy większej liczbie rysują się wspólnie i wewnętrzne znikają.
- Przekroje rysują się z wolumenu mózgowia. Dla oka, ucha i rdzenia cięcie przez własne bryły daje polecenie `przekroj`, ale gotowych pól z podpisami jeszcze nie ma.
- Móżdżek w podstawie jest gładki, bez zakrętów; dokładny powstanie z okolicą móżdżku.
- Kość krzyżowa w modelu nie ma kanału, a kanał wzrokowy jest zamknięty. Korzenie krzyżowe i n. wzrokowy przechodzą więc przez kość; widać je dzięki szkłu.
- „Mózgowie” na całej postaci – nazwa i samo dotknięcie mózgu – prowadzi do `o-jadra-podstawne`. Pierwszą okolicę zmienia się w dwóch miejscach `dane/nerwy/okolice.json`: przy nazwie i w polu `warstwy`. Kolejne okolice mózgowia wchodzą do spisu same.
- Silnik wymaga WebGL 2 (Android i iPad z ostatnich lat). Bez niego `otworz` zgłasza błąd `brak-webgl` ze zrozumiałym opisem.

### Kość skroniowa: cztery sposoby otwarcia

`licz_skroniowa.py` liczy pierwszy widok, `licz_skroniowa2.py` trzy dalsze i składa wspólny obraz okolicy (`skroniowa_obraz.webp`). Kolejno: `UCHO_ROB=KATALOG python3 _ucho_robocze/preparat/kosc.py --od-nowa`, w `_obwod_robocze` `python3 -c "import licz_skroniowa as L; L.bryly()"`, `python3 licz_skroniowa2.py b v d --od-nowa`, `python3 licz_skroniowa2.py` (razem ok. 7 min, pliki pośrednie ok. 1,4 GB).

- `Preparat` – jedno otwarcie kości: kierunek patrzenia (`az`, `el`), punkty powierzchni cięcia `(s, t, w)` w układzie tego kierunku, wycinek, obrys, kanały do wydrążenia. Nowy widok to jedna funkcja `prep_…`, lista nerwów i podział na nazwane części.
- Bryły każdego widoku mają `tylko=[widok]`, także te z pierwszego: wybrany nerw świeci wtedy tylko kształtem, na który się patrzy. W `zostan=` okolicy muszą być wszystkie.
- `podklad()` kładzie pod granicami nazwanych części pasek tej samej powierzchni – bez niego na stykach widać szpary.

## 12. Spacer po uchu

Tryb Zmysły → **Ucho** otwiera osobny ekran: maskotka chodzi po prawym uchu (przewód słuchowy → błona bębenkowa → jama bębenkowa → jama sutkowa i przedsionek), a kanały półkoliste i ślimak ogląda się z zewnątrz, obracając palcem. Błędnik jest tam z kości, a ślimak jest naprawdę otwarty: od strony patrzącego ściana jest zdjęta i widać wrzecionko, blaszkę spiralną i oboje schodów. Dotknięcie struktury podświetla ją i otwiera kartę; dotknięcie ściany pokazuje też to, co leży za nią. Do struktury ucha prowadzi także szukanie. Gdy powstanie okolica ucha, kamea otworzy okolicę, a do spaceru wejdzie się z niej przyciskiem „Wejdź do ucha” – powłoka robi to sama dla okolic z rejestru `ucho`.

| Plik | Co w nim jest |
|---|---|
| `spacer/model/` | budowa modelu: `buduj_model.py` (z siatek OpenEar i opisu ścian w `jama.py`), `kapsulka.py` (błędnik kostny z zewnątrz i otwarty ślimak), `pakuj.py` (cienie, światło, zapis), `karty.py` (nazwy i karty – wyłącznie z rejestrów), `do_okolic.py` (bryły dla zwykłych okolic) |
| `spacer/dane/` | wynik: `ucho-model.json`, `ucho-karty.json`, `spis.json` (szukanie i źródła w atlasie) |
| `spacer/silnik/` | ruch, fizyka, kamera i maskotka przeniesione z gry; skąd i co zmienione: `SKAD.md` |
| `spacer/src/` | `spacer.js` – ekran, `swiat.js` – obraz i dotykanie, `napisy.js`, `petla.js`, `sterowanie.js` |
| `silnik/powloka/spacer.js` | wejście z atlasu i powrót |

**Budowanie.** `node spacer/buduj.mjs` składa trzy pliki: `spacer.js`, `ucho-dane.js`, `spacer.css` (razem 1,42 MB, 0,7 MB po spakowaniu). `zbuduj.py strona` i `wydanie` robią to same i kładą je w `atlas/spacer/`. Do zmiany nazw, kart albo opisu wystarczy `python3 spacer/model/karty.py`. Cały model przelicza `spacer/model/zrob.sh` (ok. 3 minut); siatki źródłowe leżą w `spacer/model/zrodlo/`, a kolejność dalszych kroków jest w nagłówku skryptu.

**Osobno od atlasu:** `SpacerUcho.otworz(element, { jezyk: 'pl' | 'la', struktura, na: { wyjscie } })` zwraca `{ cofnij(), pokaz(id), idz(miejsce), zwolnij() }`. Element ma być na wierzchu i mieć rozmiar. Styl przycisków i kart bierze z `atlas.css`.

**Bryły ucha dla autorów okolic** `o-ucho`, `o-blednik` i `o-kosc-skroniowa`: `wczytaj_bryly('ucho')` – 41 brył z identyfikatorami z rejestru, układ ciała, strona lewa, bez dziur; źródło `zr='openear'`.

**Próby** (`spacer/proby/`): `strona.py` składa próbną stronę, `trasa.mjs [tablet|pion|telefon|komputer]` przechodzi całą trasę prawdziwym dotykiem, `struktury.mjs [rozmiar] [od] [ile]` dotyka każdej struktury i sprawdza kartę, `pokrycie.py` sprawdza, czy nic z wycofanych scen nie zginęło, `wydanie.mjs` przechodzi spacer na gotowej stronie działu (dzień, noc, szukanie, „wstecz”), `kadry.mjs` robi arkusz ujęć. Po zmianie modelu `stanowiska.mjs` i `ujecia.mjs` wybierają na nowo, skąd widać każdą strukturę.

## 13. Ekran „Oko”: gałka i oczodół

Tryb Zmysły → **Oko** otwiera osobny ekran z dwoma działami, między którymi przechodzi się bez wychodzenia (przełącznik „gałka · oczodół”):

- **gałka** – okolica `o-galka-oczna` z widokami `s-dno-oka` i `s-twardowka`: warstwy, naczynia, kierunki, dno oka, twardówka;
- **oczodół** – okolica `o-miesnie-oka` z widokami `s-miesnie-galki` („mięśnie”, „z góry”) i `s-przyczepy-miesni` („przyczepy”), a do tego nerwy, naczynia i osłony. Dotknięty mięsień pociąga gałkę w swoją stronę, a jego nerw świeci.

Widok „warstwy” to oryginalne oko ze wzorca wyglądu (`wizja/src/3d/oko.js`, `ekran_oko.js`), a nie bryły silnika: suwak składa je i rozkłada jak obiektyw, a wygląd dziewięciu warstw jest zatwierdzony (porównanie: `wizja/oko-wzorzec-i-atlas.png`). Jedyna późniejsza zmiana to położenie tarczy, plamki i nerwu według Bochenka (`wizja/oko-dno-przed-i-po.png`). Dlatego w `dane/nerwy/` nie ma plików `galka_oczna.py` ani `miesnie_oka.py` i nie trzeba ich robić.

| Plik | Co w nim jest |
|---|---|
| `oko/dane/struktury.json` | które struktury widać i gdzie: `wid` – w których widokach (pierwszy – główny), `gl` – widok, do którego prowadzi szukanie, `w` – warstwa, `m`, `mo` – z jakich brył się składa (`mo` – w oczodole), `a`, `ao` – miejsce napisu (`{"b":1}` – samo znajdzie widoczny punkt bryły), `tlo: "duch"` – warstwa blednie, `tez` – co zostaje obok, `k`, `kw`, `ko` – skąd patrzeć po wybraniu |
| `oko/src/widoki.js` | widoki obu działów: kadr, bryły z tkanki (`ma`), bryły przygaszone (`duch`), kolejność nazw (`L`); `RUCH` – dokąd mięsień obraca oko |
| `oko/karty.py` | karty i lista do szukania (`oko-karty.json`, `spis.json`) – wyłącznie z rejestrów; wypisuje, czego ze scen brakuje. Uruchomić po zmianie rejestru oka albo `struktury.json` |
| `oko/src/oko.js` | dziewięć warstw przeniesionych ze wzorca. Zmiany tylko za zgodą właściciela |
| `oko/src/czesci.js` | części warstw, schowane do chwili wybrania; materiał tkanki `matTkanki` |
| `oko/src/naczynia.js`, `dno.js` | naczynia, osie i twardówka z zewnątrz; dno oka namalowane na płótnie |
| `oko/src/oczodol.js` | oczodół: rozpakowanie modelu, barwy tkanek, obrót gałki (gałka cała, mięsień tylko końcem przy przyczepie, nerw i naczynia coraz słabiej ku szczytowi) |
| `oko/model/` | budowa oczodołu: `oczodol.py` (całość, ok. 20 s) → `oko/dane/oczodol.json`; `kosc.py` – mapa ścian, z której powstają kość, okostna i tłuszcz; `miesnie.py` – przekroje mięśni zmierzone na siatkach. Wymaga siatek BodyParts3D 4.0 w katalogu roboczym |
| `oko/src/ekran.js`, `napisy.js`, `scena.js` | ekran, wybór, kamera; napisy w dwóch kolumnach; pętla rysowania |
| `silnik/powloka/oko.js` | wejście z atlasu, góra ekranu, powrót, przejście na postać |

**Telefon.** Karta wysuwa się od dołu, a przełącznik widoków staje wtedy nad nią (`ekran.js` podaje stylom jej wysokość, `--an-oko-karta`; napisy i kadr dna oka nie wchodzą pod żadne z nich). Na niskim telefonie karta jest krótsza i przewija treść. Dotknięcie widoku zamyka kartę i przełącza widok, jak na tablecie.

**Układ i skala.** Środek gałki = 0, +Z przód, +Y góra, +X nos; oko prawe. Gałka modelu ciała ma promień 13,13 mm, nasza 12, więc cały oczodół jest pomniejszony do 0,914. Ścięgna mięśni prostych kończą się 5,5 · 6,5 · 7 · 7,7 mm od rogówki.

**Budowanie.** `node oko/buduj.mjs` składa `oko.js` z `oko.css` (198 KB po spakowaniu, w tym three.js) i `oczodol.js` (353 KB, pobierany przy pierwszym wejściu do oczodołu); `zbuduj.py strona` i `wydanie` robią to same i kładą je w `atlas/oko/`. Okno próbne: `index.html?okolica=o-galka-oczna&wybrana=soczewka`, `?okolica=o-miesnie-oka`.

**Widok „nerwy” oczodołu** nie ma szkła: mięśnie leżące głębiej są z tkanki, a trzy zasłaniające (prosty górny, prosty boczny, skośny górny) są odcięte płaszczyzną czołową przy gałce – pole widoku `kikut: {mięsień: z}` w `oko/src/widoki.js`. Nerw wzrokowy ma tu osłonkę rozciętą wzdłuż (`rynna()` w `oczodol.js`; `tylkoW`/`bezW` – bryła tylko w tym widoku albo poza nim). Po wyborze sąsiednie nerwy bledną lekko, reszta jak wszędzie. `kot: {struktura: [[x, y, z], …]}` – gdzie w danym widoku staje kropka podpisu.

**Droga.** Dotknięcie warstwy przybliża ją i podpisuje jej części; strzałka cofa o jeden wybór, a potem do atlasu. Karta ma przejście na schemat, a przy nerwach także „Pokaż na postaci” – do okolicy `o-oczodol`, skąd strzałka wraca do tego samego nerwu w oku. Z `o-oczodol` do mięśni prowadzi przycisk „Mięśnie oka”. Ze schematu do oka: „Pokaż w oku” – tylko przy strukturach, których nie ma na postaci.

**Osobno od atlasu:** `AtlasOko.otworz(element, { motyw, bez, jezyk: () => 'pl', struktura, widok, ui: { h, rysujKarte }, przyciski, dane: nazwa => obietnica, na: { wybor, widok, blad } })` zwraca `{ wybierz(id), widok(nazwa), rozloz(0…1), cofnij(), motyw(m), diag(), zwolnij() }`.

**Pomiary** (tablet): warstwy 124 tys. trójkątów i 51 poleceń rysowania, naczynia 180 / 32, twardówka 111 / 31, kierunki 140 / 56, dno oka 29 / 1; oczodół: mięśnie 96 / 14, pozostałe widoki do 130 / 25. W spoczynku nic się nie rysuje, a postać pod spodem śpi.

**Próby** (`oko/proby/`): `droga.mjs` – złożenie, rozłożenie, karta, powrót; `oczodol.mjs` – mięśnie, nerwy, postać i z powrotem; `przejscia.mjs` – szukanie, schemat nad okiem, noc, łacina, widoki, utrata karty graficznej; `struktury.mjs` – każda struktura po kolei, z arkuszem miniatur.
