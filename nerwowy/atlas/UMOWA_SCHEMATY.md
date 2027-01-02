# Umowa: powłoka atlasu ↔ schematy

Dla autora podsystemu schematów (`nerwowy/atlas/schematy/`) i dla autorów pojedynczych schematów.
**Powłoka** to wszystko, co otacza rysunek: górny pasek, przyciski, karta, szukanie, spis. Leży w `silnik/powloka/`. **Schemat** to sam rysunek i to, co się na nim dzieje po dotknięciu.

Zasada podziału: ramę, kartę i drogę powrotną robi powłoka, więc każdy schemat wygląda i zachowuje się tak samo. Schemat nie rysuje własnego nagłówka, karty ani przycisku „Wróć”.

---

## 1. Pliki

Podsystem schematów buduje się do `schematy/wyjscie/`. `zbuduj.py strona` kopiuje ten katalog obok atlasu:

```
atlas/
  atlas.js, atlas.css          silnik i powłoka
  paczki/                      dane 3D
  schematy/
    spis.js                    spis zbudowanych schematów – mały, powłoka wczytuje go po pierwszym obrazie
    schematy.js                kod schematów – wczytywany dopiero przy pierwszym otwarciu schematu
    schematy.css               style rysunków – razem ze schematy.js
    …                          własne paczki rysunków; dociąga je podsystem, nie powłoka
```

- Wszystko wczytuje się znacznikiem `<script>` / `<link>`, nie przez `fetch` – atlas ma działać także otwarty z dysku. Żadnych odwołań na zewnątrz.
- Rysunki łącz w paczki (np. jedna na grupę ze spisu). Cała strona ma limit 512 plików, dla schematów liczymy **najwyżej 90** (paczki kodu i paczki malowanych obrazów – każda do ok. 300 KB, obrazy jednego schematu razem, żeby dociągały się szybko).
- Dopóki `schematy/wyjscie/` nie istnieje, `zbuduj.py strona` tworzy pusty `spis.js` i w atlasie nie ma ani jednego przycisku „Schemat”.
- `schematy/wyjscie/` przebudowuje tylko osoba scalająca partię. Autor jednego schematu wypycha same źródła, a buduje i ogląda swój schemat we własnym katalogu.

## 2. Spis: skąd powłoka wie, co jest gotowe

`spis.js` ustawia jedną zmienną. **Czego w niej nie ma, tego atlas nie pokazuje** – ani w szukaniu, ani na karcie, ani jako „wkrótce”.

```js
self.ATLAS_SCHEMATY = [
  { id: 's-splot-ramienny',                       // identyfikator z dane/sceny_*.json
    tytul: 'Splot ramienny', la: 'plexus brachialis',   // krótki tytuł na górę ekranu (do ok. 30 znaków)
    grupa: 'Sploty', kolej: 20,                   // dział w spisie i miejsce (rosnąco; grupy stoją w kolejności najmniejszego „kolej”)
    forma: 'splot',                               // rodzaj z WIZJA.md, p. 8
    tryb: 'uklad',                                // albo 'zmysly'
    okolice: ['o-splot-ramienny', 'o-reka'],      // w których okolicach 3D pokazać przycisk „Schemat”; pierwsza = główna
    temat: ['splot-ramienny'],                    // o czym jest ten schemat: karta tej struktury otwiera go w pierwszej kolejności
    cele: ['nerw-promieniowy', 'nerw-pachowy'] }, // wszystkie struktury, które da się na nim wybrać (data-cel)
];
```

`tytul`, `grupa`, `okolice` bierz ze scen, a `cele` – z gotowego rysunku, nie z listy `struktury`. Przycisk „Rozłóż na schemat” na karcie pojawia się tylko wtedy, gdy struktura jest w `cele` albo w `temat` któregoś schematu.

## 3. Otwarcie

```js
self.AtlasSchematy = {
  wersja: 1,
  async otworz(el, o) { … return schemat; },
  async miniatura(id, el) { … return true; },     // wkłada do el mały, nieklikalny rysunek (pole 1280 : 800); false = nie ma
};
```

`el` – pusty pojemnik na cały ekran atlasu, z klasą `an-schemat` i tłem kartki. Leży pod górnym paskiem i kartą. Powłoka go tworzy, pokazuje (przenikanie 0,32 s) i usuwa.

`o` – wszystko, co schemat dostaje na wejściu:

| Pole | Co to jest |
|---|---|
| `id` | który schemat |
| `wybrana` | identyfikator struktury z rejestru albo `null` – od razu zaznaczona |
| `str` | strona ciała, z której przyszedł użytkownik: `'L'` / `'P'` (można pominąć) |
| `motyw` | `'dzien'` / `'noc'` – w chwili otwarcia; w nocy kartka ciemnieje razem z obwódką |
| `ekran` | `{ urz, w, h, pion, wolne: { x, y, w, h }, karta }` – patrz p. 5 |
| `ruch` | `false`, gdy w systemie włączone „mniej ruchu”: bez animacji |
| `baza`, `wersja` | katalog plików schematów i numer wersji (sam numer; do adresu dopisujesz `?v=` + wersja) |
| `P` | polecenia powłoki – patrz p. 4 |

`otworz` zwraca obiekt schematu:

| Metoda | Kiedy woła ją powłoka |
|---|---|
| `wybierz(id)` | ma zaznaczyć strukturę (z karty, z szukania); `null` – odznaczyć. Zwraca `false`, gdy tej struktury nie ma na rysunku. **Nie woła wtedy `P.wybrano`** |
| `rozmiar(ekran)` | zmienił się ekran albo wysunęła się karta |
| `dodatki(id)` | *(nieobowiązkowe)* to samo, co schemat podaje w `P.wybrano(id, dodatki)` – powłoka pyta o to, gdy sama otwiera kartę (wejście z wybraną strukturą, odsyłacz, „Wróć”) |
| `cofnij()` | *(nieobowiązkowe)* użytkownik nacisnął „Wróć”. `true` = schemat sam cofnął coś swojego (np. wyłączył „Przetnij”); `false` = powłoka wraca do poprzedniego zaznaczenia na tym schemacie, a gdy go nie było – wychodzi ze schematu |
| `motyw(m)` | *(nieobowiązkowe)* zmiana dnia na noc albo odwrotnie przy otwartym schemacie: przemaluj kartkę |
| `zwolnij()` | koniec: zatrzymaj animacje, odłącz nasłuchy |

## 4. Co schemat mówi powłoce: `o.P`

| Polecenie | Znaczenie |
|---|---|
| `P.wybrano(id, dodatki?)` | użytkownik dotknął struktury na rysunku. Powłoka wysuwa jej zwykłą kartę z danych rejestru (tytuł, łacina, segmenty, „Porusza”, „Czuje”, gałęzie, strona Bochenka). `dodatki: { opis, wiersze }` – treść, którą zna tylko schemat. `P.wybrano(null)` chowa kartę |
| `P.karta(opis)` | własna karta, gdy to, co wybrano, nie jest strukturą z rejestru: przecięcie, piętro drogi, korzeń. `null` – chowa |
| `P.przyciski([…])` | najwyżej **dwa** własne przyciski: `{ id, ikona, napis, na: () => {}, wcisniety }`, np. „Przetnij”, „Puść impuls”. Powłoka stawia je u góry po prawej, a na telefonie pod kciukiem. „Na postaci” i „Wróć” dodaje sama |
| `P.naPostaci(id)` | prośba: pokaż tę strukturę na postaci. Powłoka zamyka schemat i wybiera ją w 3D. Bez `id` – to, co wybrane, a gdy nic – okolicę główną schematu |
| `P.schemat(id, wybrana)` | przejście do innego schematu |
| `P.zamknij()` | wyjście tam, skąd użytkownik przyszedł |
| `P.struktura(id)` | wpis struktury: `{ id, pl, la, skr, segmenty, wlokna, strona }` albo `null` |
| `P.jestNaPostaci(id)` | czy ma swoje miejsce w 3D |
| `P.zdjecie({…})` | zatrzymany obraz sceny 3D dla rodziny „tablica powierzchni” – patrz niżej |
| `P.blad(e)` | zgłoszenie błędu |
| `P.ui` | gotowe klocki: `h` (tworzenie elementów), `ik` (ikony), `ZNAK` (wrzecionko, płatek, kropla, gałąź, trasa, brak). Te same co w `wizja/src/ui.js` |

**Zdjęcie sceny.** `P.zdjecie(o)` ustawia na chwilę postać, która i tak śpi pod schematem, robi obraz i przywraca poprzedni widok. Użytkownik tego nie widzi.

```js
const z = await o.P.zdjecie({ px: [900, 640],                     // wielkość obrazu w px (ostrość ekranu dobiera się sama)
  az: 90, el: 6, cel: [0, -80, 1550], szer: 230,                  // skąd patrzymy: 90 = lewa strona ciała; środek i szerokość kadru w mm. Zamiast tego: okolica: 'o-reka'
  tlo: { mozg: 'pelny', skora: 'brak', czaszka: 'brak', twarz: 'brak', kregoslup: 'brak', kosc: 'brak' },      // warstwy, bryły, struktury: 'pelny', 'brak' albo 0–1
  nerwy: false, punkty: ['zakret-przedsrodkowy', 'most'] });      // dla tych struktur policzy miejsce na kropkę
if (z) { el.append(z.obraz); z.punkty['most']; z.rzut([x, y, z]); }   // canvas na białym tle; [x, y] w px obrazu; null, gdy tej części nie widać
```

Wynik `null` znaczy, że schemat zdążono zamknąć. Obraz ma białe tło: na kartce daj mu `mix-blend-mode: multiply`. `punkty` przyjmują identyfikatory struktur, a gdy części nie ma jeszcze w żadnej okolicy – nazwę bryły (`punkt.py szukaj zakret`). To samo polecenie dostaje miniatura: `miniatura(id, el, { zdjecie })`. Dotyk na obrazie obsługuje schemat: najbliższy punkt z `punkty` albo własne pola.

Opis karty (`P.karta` i `dodatki`):

```js
{ tytul: 'Zespół górny (Erba-Duchenne’a)', la: null,
  segmenty: ['C5', 'C6'],                         // krążki w barwach korzeni
  opis: 'Jedno zdanie.',
  wiersze: [ { znak: 'ruch',                      // ruch, czucie, gruczol, galaz, trasa, brak, czesci, nalezy
               tytul: 'Nie działają', zdanie: '…', lista: ['…', { t: 'nerw pachowy', id: 'nerw-pachowy' }], otwarte: true } ],
  zrodlo: 't. V, s. 39–40' }
```

Element listy z polem `id` staje się odsyłaczem do tej struktury. Na postaci i na schemacie prowadzi tak samo.

**Jeden identyfikator wszędzie.** `data-cel` na rysunku = `id` z rejestru (`dane/rejestr_*.json`), bez własnych skrótów. Element serii: `nerwy-szyjne.c5`. Dzięki temu wybrany nerw przechodzi razem z użytkownikiem w obie strony.

## 5. Miejsce na ekranie

- `ekran.urz` – `telefon`, `tablet`, `komputer`; `pion` – ekran wyższy niż szerszy; `w`, `h` – cały ekran atlasu w px.
- `ekran.wolne` – prostokąt, w którym ma się zmieścić to, co ważne: bez górnego paska, przycisków i karty. Tablet i komputer: karta zabiera 336 px po prawej. Telefon i tablet w pionie: karta to arkusz od dołu.
- `ekran.karta` – `'bok'`, `'dol'` albo `null`.
- Tablet w poziomie: gdy wysuwa się karta, rysunek zmniejsza się do `wolne`. Telefon i tablet w pionie: wstęga przesuwa się tak, żeby wybrany koniec był w `wolne` (WIZJA.md, p. 8 „Na mniejszym ekranie”).
- Rozmiar bierz z `ekran`, nie z `innerWidth`: atlas bywa częścią większej strony i nie zawsze zajmuje całe okno. To samo dotyczy zapytań `@media` – zamiast nich użyj klas, które pojemnik już ma: `an-tel`, `an-tab`, `an-komp`, `an-pion`.

## 6. Barwy, kroje, klasy

- Barwy i kroje to zmienne z `wizja/src/styl/zmienne.css`, pod tymi samymi nazwami (`--z1`…`--z5`, `--ruch`, `--czucie-j`, `--wspol`, `--przyw`, `--plyn`, `--ametyst`, `--sliwka`, `--wrzos`, `--nitka`, `--tytuly`, `--tekst`, `--ruch-osi`, `--kartka`). W atlasie są ustawione na elemencie `.an`, więc działają wewnątrz pojemnika; `getComputedStyle` czytaj z `el`, nie z `document.documentElement`. Własnych barw nie dodajesz.
- Kroje pisma wnosi strona. Nazwy rodzin: `Ysabeau` i `Atkinson`.
- Każda reguła w `schematy.css` zaczyna się od `.an-schemat`. Atlas leży na stronie działu, która ma swoje style: **nie używaj klas** `gora`, `karta`, `kartka`, `mleko`, `spis`, `szklo`, `cichy`, `t`, `wroc`, `pasek`, `lista` – mają tam inne znaczenie. Strona ustawia też wygląd gołych znaczników (`button`, `h1`–`h3`, `p`, `ul`, `svg`, `input`).
- `id` we wzornikach `<defs>` z przedrostkiem schematu (`s-splot-ramienny-kora`); wspólne wzorniki rysuj raz, nie w każdym schemacie.

## 7. Dotyk

- Pojemnik schematu dostaje zwykłe zdarzenia; gesty postaci tam nie działają. Przewijanie wstęgi: `overflow: auto` i `touch-action: pan-x pan-y`.
- Dotknięcie pustego miejsca = odznaczenie (`P.wybrano(null)`).
- Klawisz Escape obsługuje powłoka tak samo jak „Wróć”.

## 8. Rozwijanie nerwu na schemat (WIZJA.md, p. 9)

Zrobi się je później. Silnik ma na to gotowe wejście `atlas.rozwijanie`; schemat nie musi go na razie używać, wystarczy zwykłe przenikanie.

| Polecenie | Co daje |
|---|---|
| `os(id, 'L')` | osie nerwu w mm: `[{ klucz, str, n, P: [x,y,z,…], r: [mm…], s: [mm…], D0 }]`; `D0` – droga od rdzenia do początku osi |
| `naEkranie(id, 'L')` | te same osie na ekranie: `[{ klucz, n, XY: [x,y,…], r: [px…], u: [0…1] }]`, w px od lewego górnego rogu atlasu – w tym samym układzie co pojemnik schematu |
| `cialo(k)` | krycie całej postaci: 1 – zwykły obraz, 0 – samo tło |
| `nerwy(k, [id, …])` | krycie samych podanych nerwów (gdy zastąpiły je nici) |
| `poKlatce(f)` | `f()` po każdej narysowanej klatce; zwraca funkcję, która to odłącza |

Schemat, który umie się rozwijać, dostanie dodatkowe metody: `nici()` – `[{ os: ['nerw-…', …], XY, r, ton }]`, czyli którędy każda nić biegnie na ciele i na rysunku – oraz `krycie(k)`. Szczegóły ustalimy przy budowie; nazwy `nici` i `krycie` są na to zarezerwowane.

## 9. Podgląd i sprawdzenie

- Próbna strona atlasu otwiera schemat z adresu: `index.html?schemat=s-splot-ramienny&wybrana=nerw-promieniowy`.
- `python3 narzedzia/zbuduj.py strona --schematy KATALOG --do WYJSCIE` składa stronę ze schematami z podanego katalogu zamiast wspólnego `schematy/wyjscie/`.
- Schemat można też uruchomić bez atlasu: wystarczy `<div class="an an-dzien">`, `atlas.css` i proste `P`, które tylko wypisuje wywołania.

Zmiana w umowie: najpierw wpis tutaj i w `STAN.md`, potem kod.

## 10. Zmiany

**28.12, po próbie z trzema schematami.** Nic nie trzeba zmieniać w kodzie schematów; tak działa powłoka:

- „Wróć” liczy kroki na schemacie: każde `P.wybrano(id)` i każdy odsyłacz z karty to jeden krok. Kto wszedł z karty nerwu („Rozłóż na schemat”) i niczego nie dotknął, wraca od razu na postać, a nerw jest tam nadal wybrany. Krzyżyk karty kasuje kroki.
- Dotknięcia i przeciąganie na schemacie nie docierają już do postaci pod spodem (dotąd obracały ją i odznaczały nerw).
- Spis schematów okolicy bierze też pola `schematy` i `schematy_z_innych_plikow` z plików scen, w tej kolejności; pole `okolice` schematu działa jak dotąd.
- Schemat należy do trybu „Zmysły”, gdy jego scena ma `tryb: "zmysly"`; bez tego pola – do „Układu nerwowego”.
- Miniatura dostaje pojemnik z `position: relative`, w proporcji 1280 × 800.

**28.12, po `schematy/UWAGI_DO_UMOWY.md`.** Zrobione w powłoce, w schematach nic się nie zmienia:

- karta otwarta przez powłokę pyta schemat o `dodatki(id)`; wiersze z `gdyBrak: true` ustępują pełniejszym z rejestru;
- na tablecie w pionie karta na schemacie wysuwa się od dołu;
- trzy przyciski na telefonie pokazują się jako same ikony;
- miniatury, które odjechały poza ekran, znikają ze strony i rysują się ponownie po powrocie;
- `P.karta` z polem `id` ustawia cel przycisku „Na postaci”;
- **nowe polecenie `P.zdjecie`** (p. 4) dla tablic powierzchni.
