# Jak zrobić schemat według wzoru

Instrukcja dla autora jednego schematu albo paczki 2–4 schematów. Dostajesz identyfikatory (np. `s-nerw-zaslonowy`) i gotowy wzór rodziny. Robisz **tak samo jak wzór**, nie wymyślasz nowego sposobu. Do pracy wystarczy ten plik, karta zadania i wzór; kodu w `schematy/rdzen/` nie musisz czytać i nie wolno go zmieniać.

Schemat to jeden plik `schematy/s/<identyfikator>.js`. Opisujesz w nim, którędy biegną nici, gdzie stoją znaki i nazwy. Resztę – dotykanie, wyciszanie, kartę, „Przetnij”, „Puść impuls”, telefon, „Na postaci” – robi rdzeń.

## 1. Polecenia (z katalogu `nerwowy/atlas/schematy`)

```bash
node nowy.mjs s-nerw-zaslonowy                 # zakłada plik z wzoru i wypisuje kartę zadania; cała paczka: node nowy.mjs p-…
node zbuduj.mjs s-nerw-zaslonowy               # sam Twój schemat → _robocze/s-nerw-zaslonowy/index.html (3 s)
node kontrola.mjs s-nerw-zaslonowy --zrzuty    # wszystkie sprawdzenia i zrzuty → _robocze/zrzuty/ (ok. pół minuty)
node plytki.mjs [nazwa]                        # spis gotowych płytek; z nazwą – obraz płytki z siatką współrzędnych → _robocze/plytki/
```

Budujesz i oglądasz tylko swój schemat, w swoim katalogu `_robocze/` (nie trafia do repozytorium). Cudzy, właśnie pisany plik niczego Ci nie zepsuje. **`node zbuduj.mjs wszystko` uruchamia tylko osoba scalająca partię.**

| Twoje – to wypychasz | Tylko czytaj |
|---|---|
| `schematy/s/<identyfikator>.js` | `schematy/rdzen/`, cudze pliki w `s/`, `wzory/`, `*.mjs` |
| nowa płytka przekroju `schematy/plytki/<nazwa>.js`, jeśli jej nie było | gotowe płytki, `dane/`, `silnik/`, `wizja/`, `schematy/wyjscie/` |

Brakuje czegoś w rdzeniu, rejestrze albo gotowej płytce? Napisz to w podsumowaniu, nie poprawiaj sam.

## 2. Kroki

1. **Karta zadania** (`nowy.mjs`): co schemat ma pokazać, kolejność rysowania, struktury z napisami, łaciną, stronami i połączeniami, mięśnie, uwagi, ścieżki do stron z rycinami.
2. **Bochenek**: przeczytaj podane strony (polecenie jest na karcie) i obejrzyj ryciny (obrazy stron). Rycina służy do porównania układu i kolejności, nie do odrysowania. Repozytorium jest publiczne: żadnych skanów ani zdań z książki, żadnych nazwisk (poza nazwami anatomicznymi z Bochenka), lat ani danych osobowych – także w komentarzach.
3. **Szkic**: zacznij od wzoru, nie od pełnego przykładu (przykłady są dwa razy bardziej zawiłe; zaglądaj do nich po rozwiązania). Jak ma wyglądać gotowy schemat: zrzuty w `/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/schematy/zrzuty/`. Na kartce 1280 × 800 rozstaw osie odcinków. Najpierw drogi z jak najmniejszą liczbą skrzyżowań, potem nazwy.
4. Wpisz odcinki i nici, zbuduj, obejrzyj. Potem znaki i nazwy, na końcu szczegóły (`poziom: 2`).
5. `kontrola.mjs … --zrzuty`: popraw każdy BŁĄD, przeczytaj każdą uwagę. Obejrzyj `<id>-arkusz.png` (wszystkie ekrany naraz) i `<id>-tablet-dzien.png` w pełnej wielkości.
6. Usuń z pliku komentarze „tu wpisz”, wypchnij, napisz podsumowanie (rozdz. 11).

**Nie piszesz treści do nauki.** Nazwy bierzesz z rejestru, połączenia z rejestru i Bochenka. Jeśli się różnią, rację ma Bochenek, a różnicę podajesz w podsumowaniu. Czego u Bochenka nie ma, tego nie dopisujesz.

## 3. Zasady wyglądu

- **Jeden temat na schemat. Mniej znaczy czytelniej.** Od razu widać tylko nazwy z ● na karcie (zwykle 10–20, najwyżej 30). Reszta struktur jest na rysunku, ale ich nazwy pojawiają się po dotknięciu.
- Nerw to pęczek nici; każda nić ma początek, drogę i koniec i kończy się znakiem: krążek = nerw idzie dalej, wrzecionko = mięsień, płatek = skóra albo śluzówka, kropla = gruczoł, główka w panewce = staw, kula = zwój albo jądro.
- Barwa mówi **albo** o korzeniu (złota), **albo** o czynności (ruch, czucie, współczulne, przywspółczulne). Nigdy o obu naraz. Nie podajesz własnych barw.
- Liczba nici coś znaczy. Jeśli nie wiadomo nic więcej, daj trzy na nerw, jedną na drobną gałąź.
- Rysunek idzie od lewej (ośrodek) do prawej (obwód) albo od góry (kora) do dołu (rdzeń).
- Nazwa nerwu biegnie wzdłuż niego, bez kreski. Kreski są tylko w przekrojach.
- Kość, kanał i narząd to spokojne kształty pod nićmi. Nic nie może przypominać twarzy ani stworka.
- Nie zmniejszasz liter i nie zawijasz nazw w trzy wiersze. Nazwa się nie mieści? Przesuń drogę albo schowaj szczegół.

**Miejsce na kartce 1280 × 800:** treść w x 36–1240, y 84–760. Lewy górny róg (330 × 76) zajmuje tytuł, prawy górny przyciski (od x 950, do y 76). Końce nerwów stoją co najmniej 52 jednostki od siebie, a ich nazwy zaczynają się najdalej na x ok. 1030 (karta wysuwa się z prawej, rysunek sam się wtedy zmniejsza). Środek ciężkości rysunku ma leżeć na środku, bez pustej połowy.

## 4. Nici

```js
R.nici({ szer: 4.1, przerwa: .25,                       // splot 5.4 / .3 · drzewko 4.1 / .25
  odcinki: {
    pien:  { os: [[90, 370], [330, 370]], kol: ['a', 'b'], cel: 'nerw-…', os3d: 'nerw-…' },   // kawałek drogi: punkty osi od ośrodka ku obwodowi
    a:     { os: [[500, 226], [690, 218]], cel: 'galaz-…' },
    b:     { os: [[500, 516], [690, 524]] },
  },
  nici: [ { id: 'a0', skr: 'a', cel: 'galaz-…', ton: 'ruch', war: 1, droga: ['pien', 'a'] }, … ] });
```

- **Odcinek** to kawałek, na którym nici biegną równolegle. Między odcinkami łuk robi się sam: zostaw na niego 100–180 jednostek przerwy. Na końcach odcinka oś ma iść w tę stronę, w którą nici mają biec dalej.
- Gałąź, która odchodzi wcześniej niż sąsiednie, dostaje **dłuższy** odcinek końcowy (np. od x 640, a nie od 880), inaczej przetnie sąsiadów. Najwcześniejsze gałęzie idą na skraj: na samą górę albo na sam dół.
- `kol` – kolejność nici w poprzek (`skr`, `cel` albo `id` nici): od góry, gdy odcinek biegnie w prawo; od **prawej**, gdy biegnie w dół. Ta sama kolejność na kolejnych odcinkach = brak skrzyżowań.
- `cel` odcinka – struktura, którą ten kawałek jest (pień, pęczek, nerw). Dotknięcie wybiera ją i wszystkie nici, które tędy biegną.
- **Nić**: `cel` – nerw albo gałąź, do której należy; `skr` – krótki znak używany w pliku; `ton` – barwa; `war` – warstwa (wyższa leży na wierzchu i rzuca cień); `nr` – kolejność w swojej grupie; `droga` – lista odcinków po kolei.
- Tony: korzenie `z1` (najwyższy, jasny) … `z5` (najniższy, ciemny), a przy większej liczbie korzeni też półtony `z12 z23 z34 z45`; czynność `ruch ruch2 ruch3 czucie czucie2 czucie3 wspol przyw`; `porc` – cudzy nerw w tle.
- Dodatkowo na odcinku: `ciasno: .7` ścieśnia nici, `sila: .3–.6` zmienia łuk przed odcinkiem, `nazwa` – nazwa na karcie po przecięciu, gdy odcinek nie ma `cel`.
- `os3d` – klucz tego samego kawałka na ciele (jest na karcie zadania); w splotach dla każdego odcinka. Serie: `galaz-brzuszna-nerwu-rdzeniowego#n`, C1–C8 = 1–8, Th1–Th12 = 9–20, L1–L5 = 21–25, S1–S5 = 26–30.

## 5. Polecenia rysowania

Współrzędne to jednostki kartki. Prawie każde polecenie przyjmuje na końcu `{ cel: 'identyfikator' }` – wtedy rzecz da się dotknąć i cichnie razem ze swoim nerwem.

| Polecenie | Co robi |
|---|---|
| `R.koniec('id', { odcinek: 'a', nazwa, la, opis })` | koniec nerwu na końcu odcinka: krążek i nazwa po prawej, pod nią łacina (`la`) albo szczegół (`opis`) |
| … `znak: 'miesien' / 'skora' / 'gruczol' / 'staw' / 'zwoj'` | inny znak niż krążek; przy nim pisz, **co** nerw zaopatruje („przywodziciel wielki”), a „gg. mięśniowe” najwyżej w `opis` |
| … `poziom: 2` | znak widać od razu, nazwę dopiero po dotknięciu |
| … `kot: 'middle', nx, ny, klasa: 'nap-m'` | nazwa w innym miejscu (nerwy wychodzące w górę albo w dół) |
| … `tylko: 'skr'` | znak należy tylko do tych nici nerwu (np. gruczoł do przywspółczulnych) |
| `R.rzeka('odc', 'n. łokciowy', { cel, klasa: 'nap', bok: 1, t: .5, dx })` | nazwa wzdłuż odcinka; bez `bok` nad nićmi, `bok: 1` pod nimi; `luk: true` – litery po krzywej |
| `R.napis(x, y, 'nap-m', 'tekst', { cel, kot: 'middle', poziom, przy })` | zwykły napis; klasy: `nap` nazwa, `nap-la` łacina, `nap-m` szczegół, `'nap-m ciemny'`, `nap-cz` część rysunku, `nap-os` wzdłuż nici |
| `R.naglowki(98, [[x0, x1, 'pnie', cel, odcinki], …])` | nagłówki kolumn |
| `R.slup({ x, od, doo, segmenty: [['C5', y, cel, odcinek], …] })` | rdzeń kręgowy z lewej |
| `R.zwoj(x, y, r, barwa, { cel, w: 'spod' })` | kula: zwój, jądro; barwy `zwoj ruch czucie pw ws`; `w: 'spod'` – pod nićmi |
| `R.otwor('odc', .5, { cel })` | pierścień, przez który przechodzą nici; miejsce i kąt liczą się same |
| `R.nitka([[x, y], …], 'przyw', { cel, po: 'cel nici', przerywana: true })` | pojedyncza nić poza pęczkiem; przerywana = za zwojem; `po` – czyim jest dalszym ciągiem |
| `R.plyta(punkty, { z: 'kosc' })`, `R.wneka(…)`, `R.kanal(['odc', …], { szer, cel })` | kość albo narząd, zagłębienie, kanał wokół odcinków |
| `R.tetnica(punkty, { napis, szer, cel })`, `R.rurka(punkty, { cel })` | blade naczynie, cudzy nerw albo przewód w tle; `r: R.podNicmi(1)` – między nićmi |
| `R.miesien / R.skora / R.gruczol / R.staw(x, y, { cel, kat })`, `R.kolbka(x, y, kat, ton, { cel, ciemna })` | sam znak; kolbka synapsy (ciemna = hamuje) |
| `R.spis(x, y, [{ barwa, n, opis, cel }, …])` | podpisy jąder obok rysunku |
| `R.plytka(p, { x, y, skala })`, `R.odnosniki(p, { x, y, skala, nx })` | mały przekrój na rysunku i kolumna jego nazw |

`punkty` to `[[x, y], …]` (gładki, zamknięty kształt) albo ścieżka `'M…Z'`. Kolejność poleceń nie ma znaczenia dla warstw: tło, spód, nici, znaki, napisy układają się same – ale `R.nici` musi być **pierwsze**, bo reszta pyta o odcinki.

**Które nici należą do struktury?** Rdzeń wie to z pola `cel` nici i odcinka. Gdy struktura nie jest nicią ani odcinkiem (zwój, otwór, narząd), dopisz `odcinek: 'odc'` albo `nici: ['skr', …]` – ożywi się razem z nimi.

## 6. Od razu czy po dotknięciu

- Nazwa z ○ na karcie: rysujesz ją na swoim miejscu z `poziom: 2`. Jest niewidoczna, dopóki ktoś nie dotknie nerwu, z którym ma wspólne nici, albo jej samej. Nie może leżeć na nazwie widocznej od razu (tamta tylko blednie). Dwa szczegóły mogą zajmować to samo miejsce, jeśli nigdy nie pojawiają się razem.
- `przy: ['id', …]` – pokaż szczegół tylko razem z tymi strukturami.
- Każda struktura z listy sceny musi być na rysunku: jako nić, odcinek, znak albo napis. Kilka drobnych gałęzi może mieć wspólną nić i osobne napisy `poziom: 2`.
- Struktura naprawdę nie pasuje do tematu? `bez: { 'id': 'powód' }`. To wyjątek, nie wygoda.

## 7. Karta i przecięcie

Karta sama pokazuje nazwę, łacinę, segmenty i stronę z rejestru, mięśnie z karty zadania i listę „Włókna biegną do”. Dopisujesz tylko to, co jest w danych sceny albo wprost u Bochenka, zawsze ze stroną:

```js
karty: { 'nerw-…': { czuje: ['skóra …'], pobudza: ['…'], porusza: ['…'], zrodlo: 't. V, s. 114' } },
poCieciu: { 'nerw-… albo nazwa odcinka': { tytul: 'nazwa zespołu', wiersze: [{ znak: 'ruch', tytul: 'Nie działają', lista: ['…'], otwarte: true }], zrodlo: 't. V, s. …' } },
```

`poCieciu` tylko wtedy, gdy Bochenek opisuje porażenie. Bez wpisu karta układa się sama (które nerwy zostają bez włókien i co przestaje działać). Znaki wierszy: `ruch czucie gruczol brak galaz trasa`. Struktura z polem `tytul` w `karty` dostaje własną kartę zamiast karty z rejestru (np. „Korzeń C5”).

## 8. Rodziny

**Splot** (`wzory/splot.js`, przykład `s/s-splot-ramienny.js`). Rdzeń z lewej, dalej kolumny: korzenie, pnie, pęczki, nerwy; długie nerwy na prawej krawędzi, krótkie u góry i u dołu. Barwa = korzeń, więc każda nić ma ton swojego korzenia i nie zmienia go. Nerwy na prawej krawędzi ustaw w kolejności korzeni, od najwyższego. `umie: ['przetnij']`.

**Drzewko nerwu** (`wzory/drzewko.js`, przykład `s/s-nerw-twarzowy.js`). Z lewej początek (jądra, splot albo pień), w środku otwory i zwoje, z prawej cele jeden pod drugim. Barwa = czynność; nerw mieszany ma nici ruchowe i czuciowe obok siebie. Gałęzie odchodzą w tej kolejności, w jakiej opisuje je Bochenek. `umie: ['przetnij']`.

**Droga** (`wzory/droga.js`, przykład w dół `s/s-droga-korowo-rdzeniowa.js`). Stos płytek, przez które biegnie droga; obok na wprost piętro, na którym jesteś, i 1–3 krótkie zdania o nim (to jedyne zdania, które piszesz: fakty z podanych stron, własnymi słowami). Bierz 5–8 pięter: tylko te, na których coś się dzieje. Droga w dół ma nici od góry do dołu, droga czuciowa od dołu do góry. Każdy neuron to osobna grupa nici, a przełączenie zaznacza `kula`; skrzyżowanie rysujesz na płytce, na której zachodzi. Nazwy miejsc, które nie są polem płytki, daje `dodaj`. `umie: ['impuls']`.

**Przekrój** (`wzory/przekroj.js`). Jedna płytka na wprost i kolumna nazw. Rozmieszczenie liczy się samo, także na telefonie. Więcej niż 14 nazw: resztę daj z `bezNazwy: 1` w polu płytki (da się je dotknąć, nazwę pokaże karta).

**Płytki** (`wzory/plytka.js`). Najpierw sprawdź, czy płytka już jest (spis na karcie zadania). Obejrzyj ją z siatką (`node plytki.mjs rdzen-kregowy-szyjny`), żeby wiedzieć, gdzie wpisać swoje. Brakuje na niej pola albo drogi? Rozszerz ją **u siebie**, w pliku schematu:

```js
const moja = { ...szyjna, pola: [...szyjna.pola, { cel, n: 'pole', b: 'cz', k: elipsa(88, 10, 14, 8) }],
  drogi: { ...szyjna.drogi, 'droga-…': { n: 'droga …', k: elipsa(88, 10, 14, 8), os: [88, 10] } } };      // os – którędy przechodzą nici
```

Nie ma takiego przekroju? Zrób nową płytkę w osobnym pliku. Tył u góry, przód u dołu, rysujesz prawą połowę.

Inne rodziny (tablica powierzchni, schemat połączeń, tablica porównawcza, przekrój narządu, mapa skóry, drzewko naczyń, obieg) dostaną własne wzory; ich rozdziały dopiszą tu autorzy tych wzorów. Bez wzoru nie zaczynaj.

Schemat ma **jedną** czynność: `przetnij` albo `impuls` (przy obu na telefonie zostają same ikony). Przekrój nie ma żadnej.

## 9. Telefon i tablet w pionie

Na wąskim ekranie ten sam rysunek staje się wstęgą: ma pełną wysokość i przesuwa się w bok. Nic nie trzeba robić – byle rysunek zaczynał się z lewej czymś ważnym (rdzeń, jądro, pień). Gdy rysunek nie nadaje się na wstęgę (nie idzie z lewej w prawo), dodaj osobny układ: `pion: { pole: [0, 0, 500, 820], rysuj(R) { … } }` – szerokość 480–520, te same litery i te same struktury.

## 10. Kontrola: co znaczą komunikaty

| Komunikat | Co zrobić |
|---|---|
| brakuje struktur z listy sceny | dorysuj albo dopisz `bez` z powodem |
| napis na napisie | przesuń jeden (`t`, `dx`, `bok`, `nx/ny`) albo daj mniej ważnemu `poziom: 2`; gdy komunikat mówi „po wybraniu: x”, zderzają się nazwy widoczne razem – rozsuń je albo ogranicz `przy` |
| napis na nici | odsuń; nazwy wzdłuż nici pisz przez `R.rzeka` |
| napis poza kartką / pod tytułem / nazwa ucięta brzegiem ekranu | zmieść w x 36–1240, y 84–760 i poza rogami; w przekroju skróć nazwę albo złam ją znakiem `\|` |
| dotknięcie nie wybiera tego, co trzeba | dwie rzeczy leżą na sobie: rozsuń je albo daj strukturze własny, większy znak |
| pole dotyku mniejsze niż 18 px | za ciasno: rozsuń albo powiększ |
| data-cel spoza rejestru | literówka – skopiuj identyfikator z karty |
| „Przetnij” | sprawdź, czy każda nić ma `droga` do końca, a `poCieciu` ma tytuł i wiersze |
| uwaga: napis inny niż nazwa w rejestrze | sprawdź, czy to na pewno ta struktura; skrót jest w porządku |
| uwaga: nazwa z „podpisy” nie jest widoczna od razu | w porządku tylko wtedy, gdy byłoby za tłoczno |

Kontrola nie widzi wszystkiego. **Własnym okiem** sprawdź na zrzutach: czy pierwsze, co widać, to temat; czy nici nie zaplatają się bez potrzeby; czy łuki są gładkie, bez dzióbków; czy nie ma wielkiej pustki obok tłoku; czy kolejność zgadza się z ryciną; czy dałoby się go odtworzyć z pamięci na kartce.

**Typowe błędy:** osie za krótkie albo zwrócone w bok (nić robi zakręt w miejscu) · brak `kol`, więc nici plączą się w każdym węźle · nazwa celu użyta dwa razy dla dwóch różnych rzeczy · zwój bez `odcinek`, więc nie cichnie z resztą · pełna nazwa z rejestru tam, gdzie wystarczy skrót z karty · wszystkie szczegóły widoczne od razu · własne barwy albo własne `<defs>` bez `R.id('nazwa')` · zostawione struktury wzoru.

## 11. Oddanie

Schemat jest gotowy, gdy kontrola nie zgłasza błędów, a arkusz zrzutów i widok tabletu w pełnej wielkości są obejrzane. Z katalogu głównego repozytorium:

```bash
git add nerwowy/atlas/schematy/s/<id>.js && git commit -m "Atlas nerwowy: schemat – <tytuł>" -- nerwowy/atlas/schematy/s/<id>.js
git push origin HEAD:<gałąź>                                           # gałąź i stopka commitu: ze zlecenia
```

Zapisujesz tylko własne pliki (dokładnie tak, z `--` i ścieżką), bo w tym samym katalogu pracują inni. Gdy push zostanie odrzucony: `git pull --rebase origin <gałąź>` i jeszcze raz; jeśli przeszkadzają cudze niezapisane pliki, nie chowaj ich i nie cofaj – napisz o tym w podsumowaniu. Zrzutów nie wypychasz.

**Podsumowanie** (krótko, zwykłym polskim): które schematy gotowe · wiersz kontroli dla każdego (struktury x z y, napisów na spoczynku, uwagi, które zostały, i dlaczego) · co pominięto w `bez` · różnice między rejestrem a Bochenkiem (identyfikator, strona) · czego brakowało w rdzeniu, płytkach albo w tej instrukcji · gdzie leżą zrzuty · identyfikator commitu.
