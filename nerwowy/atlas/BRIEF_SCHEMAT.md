# Schematy – instrukcja dla wykonawcy paczki

Schemat to **krótki plik danych** `schematy/s/<id>.js`: co, w jakiej kolejności, po której stronie. Rysunek, nici, napisy, ich omijanie, dotyk, kartę, tablet, telefon i noc robi wspólny kod. Nie rysujesz ścieżek i nie ustawiasz napisów.

**Ma być prosto: jedna myśl na schemat.** Bez legend, dopisków, tablic i zestawień. Jeśli scena prosi o więcej, wybierz to, co najważniejsze.

## 1. Praca z paczką

Wszystko z katalogu `nerwowy/atlas/schematy/`.

```bash
node zeszyt.mjs p-dwa-neurony              # stan paczki i 5 następnych: źródła + szkice już założone w s/
#   popraw szkice, usuń z gotowego pliku pierwszy wiersz „// SZKIC …”
node kontrola.mjs p-dwa-neurony --zrzuty   # sprawdza gotowe, a jeszcze niesprawdzone schematy tej paczki
#   obejrzyj _robocze/zrzuty/<id>-arkusz.png: tablet, pion, telefon, wybrana struktura, przecięcie, noc
git add s/s-nerw-pachowy.js s/s-nerw-lokciowy.js podklady/
git commit -m "Atlas nerwowy: schematy – nerw pachowy, łokciowy" -- s/s-nerw-pachowy.js s/s-nerw-lokciowy.js podklady/
git push origin HEAD:claude/zen-hawking-d99r94      # odrzucone? git pull --rebase origin claude/zen-hawking-d99r94 i jeszcze raz
node zeszyt.mjs p-dwa-neurony              # następne 5
```

- **Teksty własnymi słowami** (repozytorium jest publiczne): po zmianach `node kontrola_tekst.mjs` ma dać 0 zdań do przepisania (bez katalogu roboczego z książką pomija się).
- **Zapisuj i wypychaj co 5–8 schematów.** Po przerwaniu to samo polecenie `zeszyt.mjs` pokaże, co zrobione, co jest szkicem, a co ma błąd kontroli. `--po 0` pokazuje sam stan, `--po 10` daje więcej naraz.
- Kontrola trwa ok. pół minuty na schemat. Dłuższą puszczaj w tle z dziennikiem, a wiele schematów w częściach: `--czesc 1/3`, `--czesc 2/3`, `--czesc 3/3` naraz.
- Commitujesz tylko swoje pliki `s/*.js`, ewentualne nowe `plytki/*.js` i obrazy tkanek z `podklady/`. Szkiców i `_robocze/` nie commitujesz. Po skończonej paczce (i po każdej zmianie wspólnego kodu) `node zbuduj.mjs wszystko` i commit `wyjscie/` razem ze źródłami – z repozytorium buduje się strona robocza. Inni pracują w tym samym katalogu: nie cofaj, nie odkładaj i nie poprawiaj ich plików. Kodu w `rdzen/` nie zmieniasz.
- Zwykły schemat to 10–25 wierszy i kilka minut. Gdy coś nie daje się zapisać w krótkiej postaci, zostaw szkic, idź dalej i zgłoś to w podsumowaniu.

## 2. Zasady wspólne

- Jedyne źródło anatomii: Bochenek. Zeszyt podaje polecenie, które wypisuje tekst stron, i obraz strony z ryciną. Rycinę **porównujesz okiem** (układ, kolejność, sąsiedztwo), nie odrysowujesz.
- **Nie czytaj całych rozdziałów** – szkic już z nich powstał. Oglądasz rycinę, a wątpliwe miejsce sprawdzasz samymi zdaniami: `$CZYT obw 105 113 | tr '.' '\n' | grep -i 'udowo-gol'`.
- Szkic pochodzi z rejestru. Sprawdzasz: kolejność odchodzenia, strony, dokąd co dochodzi. Różnicę między rejestrem a książką zapisujesz w podsumowaniu; rejestrów nie zmieniasz.
- Nazwy biorą się same z rejestru. Własny napis dajesz tylko wtedy, gdy nazwa jest za długa.
- **Muszą być:** struktury podpisane od razu (lista „podpisy” sceny – w szkicu są zawsze) i te z wiersza „muszą być” w zeszycie. Resztę dodajesz, jeśli ma na schemacie naturalne miejsce.
- Bez nazwisk (eponimy z Bochenka są w porządku), lat i dat. Bez skanów i cytatów z książki. Bez twarzy i oczu patrzących na użytkownika.

Pola, które działają w każdej rodzinie:

```js
karty: { 'nerw-strzemiaczkowy': { opis: 'Jedno, dwa zdania.', zrodlo: 't. V, s. 216', porusza: ['…'], czuje: ['…'] } },   // tylko gdy karta z rejestru to za mało
grupy: { 'rozstep-miesni': ['nerw-udowy'] },     // struktura bez własnego miejsca: co ma świecić zamiast niej (dodaje się do grupy z rejestru)
bez: { 'identyfikator': 'powód' },               // musiała być, ale nie ma jej z ważnego powodu
```

## 3. Drzewko nerwu, Drzewko naczyń

Szkic jest prawie gotowy: wiersz = jedna struktura, wcięcie = „odchodzi od”, kolejność wierszy = kolejność odchodzenia. To, co odchodzi pierwsze, ląduje najdalej od pnia, więc nic się nie krzyżuje.

```js
export default drzewko({                              // s/s-nerw-udowy.js
  id: 's-nerw-udowy', tytul: 'Nerw udowy', la: 'nervus femoralis',
  drzewo: `
    < splot-ledzwiowy                                 // skąd się zaczyna; może być kilka takich wierszy
    nerw-udowy
      galezie-miesniowe-blizsze-nerwu-udowego
      rozstep-miesni                                  // otwór, kanał, bruzda: nerw przez nie przechodzi
      galaz-do-miesnia-grzebieniowego
      nerw-udowo-goleniowy [pien]                     // biegnie dalej prosto
        galaz-podrzepkowa = g. podrzepkowa > skóra pod kolanem [skora]
  `,
});
```

- `= napis` – własny, krótszy napis · `> dokąd` – co stoi przy końcu gałęzi · `// …` – komentarz.
- W nawiasie: `^` w górę, `v` w dół, `pien` prosto dalej; znak na końcu: `miesien skora gruczol staw nerw zwoj`; liczba nici: `r3` ruch, `c2` czucie, `s1` smak, `p1` przywspółczulne, `w1` współczulne; `miejsce`, `zwoj`, `galaz` – czym struktura jest, gdy rejestr mówi co innego; `~` – za zwojem (nić kreskowana). `glowna` i `otwarta` – patrz niżej. Na drzewku nerwu nazwa **każdej widocznej gałęzi stoi od razu**; `2` znaczy „gałąź drobna” (mniejsze pismo), a na otworze, kanale i bruździe – nazwa dopiero po dotknięciu; `1` – nazwa od razu także tam, gdzie scena jej nie wymienia. W naczyniach nazwa każdej gałęzi stoi od razu (bez `1`, a `2` kontrola odrzuca), a `> dokąd` jest mniejszym pismem pod nazwą.
- **Duże drzewko nerwu rozwija się samo** (więcej niż ok. 12–15 zakończeń): na początku stoi pień i gałęzie główne, gałąź ze swoimi gałęziami ma plakietkę „+ 3 gałęzie”, a drobne gałęzie pnia są zebrane w jedną pozycję „+ 4 dalsze”. Dotknięcie gałęzi rozwija ją, drugie dotknięcie (albo „zwiń”) zwija; wyszukana struktura sama się odsłania. Nic nie ginie, więc niczego nie skreślasz dla miejsca – pilnujesz tylko **wcięć** (to, co siedzi głęboko, pokazuje się dopiero po rozwinięciu) i tego, **co jest gałęzią główną**.
- **Gałąź główna** to sama z siebie każda, która ma własne gałęzie, i każda z listy „podpisy” sceny (albo z `1`). Gdy w przeglądzie nie stoi to, co student ma zobaczyć najpierw, dopisz `glowna` przy właściwych gałęziach – **wtedy przy tym samym pniu główne są tylko oznaczone**, więc oznacz wszystkie, które mają zostać. `otwarta` przy gałęzi rozwija ją od razu, o ile się zmieści. Gałąź najważniejsza dla myśli schematu nie może siedzieć w „+ n dalsze”.
- **Przejście dla jednego początku:** otwór albo bruzda, przez którą przechodzi tylko to, co przychodzi z jednego początku (np. otwór wielki dla korzeni rdzeniowych), to wiersz `[miejsce]` wcięty pod linią `<` tego początku.
- Kolejność i wcięcia mają wynikać z książki, a nie z tego, jak się zwija.
- Wiersz „poza pniem” na końcu szkicu: przenieś te struktury w drzewo tam, gdzie należą, albo skasuj.
- Naczynia: `naczynia({ … })`, wzór `s/s-tetnica-oczna.js`; dla żył `zyly: true` – krew płynie wtedy do pnia (blade strzałki w środku naczyń). `<` to naczynie, od którego odchodzi pień (w żyłach: do którego uchodzi). Rodzina sama rysuje rurki z objętością: grubość maleje z każdym podziałem, gałąź wyrasta z pnia, a barwę i kształt daje rodzaj naczynia z rejestru (tętnica, żyła, zatoka, naczynia chłonne). Gdy rejestr nie mówi (np. „sieć naczyń”), dopisz w nawiasie `tet`, `zyl`, `zat` albo `chl` (idzie też na gałęzie). Na jednym drzewku mogą stać tętnice i żyły (kilka pni bez wcięcia), a kilka wierszy `<` dotyczy pnia, który stoi pod nimi.
- Uwaga scen „tętnice blade, bez obrysu” dotyczy naczyń jako tła (okolice 3D, tętnica obok nerwu) i **nie obowiązuje na schematach, których tematem są naczynia** – tam zostają pełne, nasycone rurki; nie przerabiaj ich na blade kreski.
- Splot autonomiczny bez korzeni (sercowy, trzewny) to też drzewko: `<` nerwy, które do niego dochodzą, pień – splot, gałęzie – dokąd idą.

## 4. Splot

```js
export default splot({                                // s/s-splot-ledzwiowy.js
  id: 's-splot-ledzwiowy', tytul: 'Splot lędźwiowy', la: 'plexus lumbalis', temat: ['splot-ledzwiowy'],
  korzenie: 'Th12 L1 L2 L3 L4',
  pnie: { 'pien-…': 'L4 L5' },                        // tylko gdy są: z których korzeni powstaje pień
  nerwy: `
    nerw-biodrowo-podbrzuszny: Th12 L1                // od góry; wiersz = jeden nerw i jego korzenie
    nerw-udowy: L2 L3x2 L4x2                          // x2 – dwie nici, bo ten korzeń daje więcej
    nerw-promieniowy: C5 C6 C7 / pien peczek-tylny-…  // po „/”: przez co przechodzi; „pien” = pień swojego korzenia
  `,
});
```

Kolejność nerwów dobierz tak, żeby nici krzyżowały się jak najmniej. Nerw złożony z dwóch pęczków zapisujesz w dwóch wierszach (wzór: stała `PION` w `s/s-splot-ramienny.js`).

## 5. Droga

Droga biegnie przez stos prawdziwych przekrojów. Podajesz piętra od góry; skrzyżowanie, neurony i końce rysują się same. **Krótsza droga, łuk albo krąg** (odruch źrenicy, krąg limbiczny) to schemat połączeń z polem `rodzina: 'droga'` – szkic sam wybiera postać.

```js
import wzgorkiGorne from '../plytki/pien-8-wzgorki-gorne.js';       // podkłady: spis w p. 7
export default droga({                                // w dół: s/s-droga-czerwienno-rdzeniowa.js, w górę: s/s-drogi-rdzeniowo-opuszkowe.js
  id: 's-droga-czerwienno-rdzeniowa', tytul: 'Droga czerwienno-rdzeniowa', la: 'tractus rubrospinalis', temat: ['droga-czerwienno-rdzeniowa'], ton: 'ruch',
  pietra: [
    { p: wzgorkiGorne, w: 'jadro-czerwienne', s: 'L', str: '110', o: 'Zaczyna się w **jądrze czerwiennym** i przechodzi na drugą stronę.' },
    { p: most, w: [87, 2, 8, 7], s: 'P', str: '110', o: 'W moście trzyma się **strony bocznej**.' },
    { p: szyjny, w: 'droga-czerwienno-rdzeniowa', s: 'P', str: '110', o: 'Leży w **sznurze bocznym**.', nazwy: ['rog-przedni-rdzenia-kregowego'] },
  ],
  konce: [{ pietro: 2, do: 'mięśnie' }],              // droga w górę: ton: 'czucie', poczatki: [{ pietro: 2, od: 'skóra' }]
});
```

- `p` – podkład; `w` – nazwa pola na nim (`node plytki.mjs` wypisuje wszystkie) albo `[x, y, szerokość, wysokość]`; `s` – strona obrazu, a gdzie się zmienia, tam jest skrzyżowanie; `o` – jedno, dwa krótkie zdania.
- `n: 'jądro'` – tu kończy się jeden neuron, a zaczyna następny; `neurony: ['…', '…']` – nazwy kolejnych odcinków.
- Najwyższe piętro bywa półkulą (`polkule-wzgorze`, `polkule-suteczkowate`): zamiast `w` podajesz `kora: .2` (gdzie na korze: 0 – przy szczelinie, 1 – z boku), a gdy droga przełącza się we wzgórzu: `n: ['jadro-…', 27, -14]`.
- Nazwy na dużym przekroju: sama droga i kilka punktów orientacyjnych podkładu. Inne punkty: `nazwy: ['id', …]`; dopisek: `dodaj: [{ n, cel, x, y }]`; `bez: ['id']` usuwa pole razem z nazwą (np. `sznur-tylny`, gdy świecą w nim pęczki – wtedy dopisz `grupy: { 'sznur-tylny': ['peczek-smukly', 'peczek-klinowaty'] }`).

## 6. Schemat połączeń, Obieg

```js
export default polaczenia({                           // s/s-cialo-suteczkowate.js; płyn: obieg({ … }), wzór s/s-droga-lez.js
  id: 's-cialo-suteczkowate', tytul: 'Ciało suteczkowate', la: 'corpus mamillare', temat: ['ciala-suteczkowate'],
  uklad: `
    jadra-przednie-wzgorza | | twor-siatkowaty        // wiersz = rząd od góry, | rozdziela miejsca, puste miejsce zostaje puste
    | peczek-suteczkowy-glowny |
    | ciala-suteczkowate |
    hipokamp | | nakrywka-srodmozgowia
  `,
  polaczenia: `
    hipokamp -> ciala-suteczkowate : slup-sklepienia [x3 czucie 1]     // -> pobudza, -| hamuje, - bez kierunku, <-> w obie strony
    ciala-suteczkowate -> peczek-suteczkowy-glowny [x4 ruch]           // po „:” nazwa drogi; x3 – grubość; 1 – nazwa od razu
  `,
});
```

- Ustaw węzły tak, jak leżą (kora u góry, rdzeń u dołu). **Najwyżej 3–4 w rzędzie i ok. 12 w całości** – inaczej telefon nie pokaże tego czytelnie; więcej (ok. 18) mieści tylko pionowy słup z dopływami po bokach, 2–3 w rzędzie i bez nazw na liniach (np. `s/s-pien-wspolczulny.js`, `s/s-wspolczulny-szyja-i-glowa.js`). Jądra zbiorcze zamiast listy drobnych, tylko te połączenia, które niosą myśl schematu.
- **Całość z częściami** (jądro i jego części, układ z członami): `ramki: { 'jadro-czerwienne': ['czesc-…', 'czesc-…'] }` – obwódka z nazwą wokół tych węzłów (ustaw je w `uklad` obok siebie, w jednym słupku albo rzędzie); połączenie może iść od ramki albo do niej (`jadro-czerwienne -> …`), a wybranie ramki zapala części. Wzór `s/s-jadro-czerwienne.js`.
- Barwy połączeń: `ruch czucie przyw wspol`, bez podania złota (`z1`…`z5` – odcienie od jasnego do ciemnego, np. co wchodzi jasne, co wychodzi ciemne). Kółko węzła: `id [ruch]` (`ruch czucie pw ws zwoj` – tu przywspółczulne i współczulne to `pw` i `ws`; dla dwóch warstw istoty czarnej `ciemna` i `rdzawa`). `a <-> b` to jedna linia z grotami na obu końcach; `[przer]` – linia przerywana, gdy połączenie jest niepewne. Krew zamiast płynu: `obieg({ plynie: 'tet' })` albo `'zyl'`.
- **Dużo węzłów w kilku kolumnach:** `tabela: 1` – na wąskim ekranie kolumny trzymają pion, napisy łamią się w krótkie wiersze, rysunek przewija się w dół (najwyżej ok. 12 rzędów po 3; przy 4 kolumnach litery są za małe). `ukladSzeroki` – te same węzły inaczej rozmieszczone na szeroki ekran.
- **Ta sama struktura w drugim miejscu** (druga strona, inne piętro): `identyfikator#2 = napis` – wybranie zapala oba. Ramka może obejmować ramkę zapisaną wcześniej.
- **Rysunek nad napisem węzła:** komórki `[kom1] [kom2] [komp] [komw] [komk]`, tkanka `[jadro] [pole] [blaszka] [peczek] [droga] [skrzyzowanie] [rzutowa] [kojarzeniowa] [spoidlowa]`.
- **Karta** sama dopisuje „Włókna biegną z / do” (obieg: „Dopływa z / Płynie do”). Gdy kreski nie są włóknami ani przepływem (rozwój, podział, hormony): `bezKoncow: 1`. Bez impulsu: `umie: []`.
- **Sam podpis** (kierunek, nagłówek – nie struktura, więc bez dotyku i karty): węzeł `~klucz = napis`, np. `~gora = w górę`. W napisie węzła ` / ` łamie wiersz (nazwa, pod nią krótki dopisek, np. nerw).

## 7. Przekrój, Przekrój narządu, Mapa skóry

Rysunek ma wyglądać jak **preparat albo rycina z dobrego atlasu, nie jak kolorowanka**: istota biała kremowa z włóknami, szara szaroróżowa, mięsień z pęczkami. Tkanki maluje program (malarz); Ty podajesz kształty i nazwy tkanek. Pełna barwa wchodzi dopiero na strukturę, której ktoś dotknie.

### Najpierw gotowy podkład

Do większości schematów jest gotowy podkład: obraz z nazwanymi polami. Szkic sam go wybiera (lista: `schematy/malarz/propozycje.mjs`), a wtedy plik ma kilka wierszy:

```js
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/pien-8-wzgorki-gorne.js';

export default przekroj({ id: 's-przekroj-wzgorki-gorne', tytul: 'Śródmózgowie – wzgórki górne', la: 'mesencephalon', temat: ['srodmozgowie'], podklad });
```

- Na ekranie są tylko te pola podkładu, które ma lista struktur sceny. Nazwę od razu mają struktury z listy „podpisy”, reszta – po dotknięciu.
- Szkic wypisuje w komentarzu, czego na podkładzie nie ma. Masz na to cztery sposoby:

```js
  pola: [
    ['droga-…', 'cz', [[60, 10], [72, 14], [66, 30]]],              // strefa: cienka granica i lekkie zabarwienie; barwa mówi o czynności albo rozróżnia sąsiadów
    ['tetnica-…', 'tet', pas([[0, 90], [2, 40], [30, 10]], [4, 2])],     // z nazwą tkanki – domalowane na podkładzie jak prawdziwe naczynie
  ],
  dodaj: [['jadro-…', 34, -4]],                                     // sama nazwa w miejscu x, y
  grupy: { 'istota-…': ['pole-a', 'pole-b'] },                      // co ma świecić zamiast struktury bez własnego miejsca
  bez: { 'pole-…': 'powód' },                                       // pole podkładu, które tu przeszkadza
  pokaz: ['pole-…'],                                                // pole podkładu spoza listy struktur sceny, a tu potrzebne (to z „grupy” włącza się samo)
```

- **Barwy stref:** `cz` czucie, `ru` ruch, `pw` przywspółczulne, `ws` współczulne, `zl` włókna, `am` bez znaczenia; `n1`–`n8` – osiem spokojnych barw dla sąsiadujących pól (nerwy skóry, płaty); bez barwy (`0`) – sama kreskowana granica.
- **Współrzędne:** `node plytki.mjs <podkład>` albo `node plytki.mjs s/<id>.js` → obraz z siatką i nazwami pól w `_robocze/plytki/`. Na przekrojach rdzenia i pnia podajesz prawą połowę (x > 0), lewa powstaje z odbicia; `{ strona: 1 }` – tylko z jednej strony, `{ srodek: 1 }` – pole w linii pośrodkowej. Tył u góry, przód u dołu.
- **Kilka podkładów:** `obok: [{ p: glowa, napis: 'z boku', pola: […] }, { p: cialo, napis: 'z przodu', pola: […] }]` (wzór `s/s-wlosy-rodzaje.js`) albo jeden pod drugim: `poziomy: [[szyjny, 'część szyjna'], [ledzwiowy, 'część lędźwiowa']]` – wybrana struktura świeci na wszystkich.
- **Mapa skóry:** `narzad({ rodzina: 'mapa-skory', podklad, pola })`; strefy same przycinają się do sylwetki (wzór `s/s-jezyk.js`).

| podkłady | co jest |
|---|---|
| rdzeń | `rdzen-szyjny` `rdzen-piersiowy` `rdzen-ledzwiowy` `rdzen-krzyzowy` – rogi, sznury, jądra, blaszki I–X, wszystkie drogi; `kregoslup-przekroj` – opony, korzenie, zwój, gałęzie nerwu, pień współczulny |
| pień | `pien-1-piramidy` `pien-2-wstegi` `pien-3-oliwki` `pien-4-most-dolny` `pien-5-most-srodkowy` `pien-6-most-gorny` `pien-7-wzgorki-dolne` `pien-8-wzgorki-gorne` |
| półkule, czołowe od przodu do tyłu | `polkule-rogi-przednie` `polkule-skrzyzowanie` `polkule-suteczkowate` `polkule-wzgorze` `polkule-rog-tylny`; poziome `polkule-poziomy-jadra` `polkule-srodek-polowalny`; `mozgowie-posrodkowe` |
| zbliżenia półkul | `miedzymozgowie-przod` `miedzymozgowie-guz` `miedzymozgowie-suteczkowate` `miedzymozgowie-wzgorze` `miedzymozgowie-tyl` `miedzymozgowie-posrodkowe`, `jadra-poziomo`, `rog-przedni-przekroj` `rog-tylny-przekroj`, `hipokamp` (rysowany, z zakrętem zębatym) `hipokamp-przekroj` (całe otoczenie), `cialo-migdalowate-przekroj` |
| móżdżek, opony | `robak` `mozdzek-jadra` `opony-glowa` `siodlo-tureckie` (przysadka, zatoki jamiste) |
| pod mikroskopem | `kora-mozgu-warstwy` `kora-mozdzku-warstwy` `siatkowka` `przewod-slimakowy` `nerw-przekroj` |
| oko, ucho | `galka-oczna` `oko-przod` `oko-kat` `powieka` `oczodol-czolowy` `oczodol-gleboki`; `ucho-czolowo` `slimak-os` `malzowina` (sam zarys) |
| skóra, ciało | `skora` `cialo-przod` `cialo-tyl` `tulow-przod` `tulow-tyl` `glowa-bok` `glowa-tyl` `ramie-przekroj` `przedramie-przekroj` `udo-przekroj` `podudzie-przekroj` `jezyk` `podniebienie` `podstawa-czaszki` `przepona-gora` `przepona-dol` |

### Rysunek własny

Gdy podkładu nie ma, podajesz kształty od najniższej warstwy – obraz tkanki powstaje sam przy kontroli:

```js
export default narzad({
  id: 's-…', tytul: '…', la: '…', temat: ['…'],
  pola: [                                             // [identyfikator, tkanka, kształt, { opcje }]; 0 zamiast identyfikatora – tło bez nazwy, 0 zamiast tkanki – samo miejsce do dotknięcia
    [0, 'kosc', [[-90, -20], [-40, -44], [30, -40], [80, -10], [60, 40], [-70, 44]]],      // gładka krzywa przez punkty
    ['jama-…', 'swiatlo', elipsa(-10, 0, 30, 14, 20)],                     // środek, pół szerokości, pół wysokości, obrót
    ['nerw-…', 'nerw', pas([[-90, 10], [-30, 4], [40, 20]], [8, 6, 4])],   // pas wzdłuż linii; grubość na początku, …, na końcu
    ['zrazik-…', 'gruczol', [elipsa(50, 0, 8, 6), elipsa(60, 12, 7, 6)]],  // kilka kształtów jednej struktury
  ],
  wierzch: [['pasma', [[-40, 10], [0, 4], [40, 12]], { szer: [10, 6, 12], ile: 12, sila: .5 }]],      // cienkie włókna na wierzchu, tylko dla oka; tlo: […] – to samo pod spodem
});
```

- **Układ nerwowy:** `bi` biała, `wl` z wyraźnymi włóknami, `pk` pęczek przecięty w poprzek, `mi` mieszana (pień), `ts` twór siatkowaty; `sz sz2` szara i jaśniejsza, `sg` galaretowata, `ru cz pw` jądra ruchowe, czuciowe, autonomiczne, `ci` istota czarna, `rubin` jądro czerwienne, `kora`, `splot`, `zwoj`, `nerw` (z boku), `nerwp` (w poprzek).
- **Jamy, płyny, naczynia:** `jama` komora, `swiatlo` kanał z powietrzem, `pl` płyn, `ciecz`; `tet zyl chl` naczynie z boku; w poprzek: ściana `scianat scianaz`, a w niej `krew krewz`.
- **Tkanki:** `kosc gabczasta chrzastka miesien miesienp` (w poprzek) `sciegno laczna powiez tluszcz skora wlasciwa naskorek rogowa paznokiec wlos mieszek sluz gruczol przewod opona pajecza miekka`; oko: `twardowka rogowka soczewka szkliste naczyniowka siatkowka teczowka barwnik`.
- **Pod mikroskopem:** `m-nablonek m-plaski m-walcowaty m-geste` (gęste jądra) `m-rzadkie m-wlokniste m-splotowate m-komorka` (jeden kształt = jedna komórka z jądrem).
- **Opcje (rzadko potrzebne):** `kol: '#C8A08E'` inna barwa tej samej tkanki (naturalna, nie z palety strony), `wl: 90` kierunek włókien w stopniach albo `'wzdluz'`, `'promien'`, `{ linie: [[…]] }`; `peczki: .6` drobniejszy deseń, `sila` wyrazistość włókien, `miekko: 3` rozmyty brzeg, `neurony: 2` komórki rozsiane po jądrze, `w: [x, y]` miejsce kropki, `n: '…'` własny napis, `od: 1` albo `od: 0` nazwa od razu albo po dotknięciu, `gladkosc: 0` proste boki, `cienkie: 1` łatwiejszy dotyk wąskiego pola.
- **Warstwy** (`warstwy:` – wiersz na warstwę od góry: `identyfikator grubość tkanka [fala]`, wcięte pod `grupa:`) dają prosty klocek; gdy warstwy mają mieć komórki, lepszy jest rysunek własny jak w `plytki/siatkowka.js`.
- Wspólny rysunek dla dwóch i więcej schematów zapisz jako podkład: plik w `plytki/` z `podklad({ id: 'nazwa-pliku', nazwa, poziom, str, bezOdbicia: 1, pola })` i dopisz go do `malarz/propozycje.mjs`.

### Czego podkłady nie umieją

- Nie ruszają się: „przed i po”, „patrzę daleko – patrzę blisko” to dwa rysunki w `obok`.
- Zdjęć z wolumenu i brył 3D (`plytki/wolumen/`) nie zmienisz; możesz na nich malować i kłaść strefy.
- Drobnych jąder podwzgórza, warstw ciała kolankowatego i mięśni małżowiny na podkładach nie ma – dorysuj strefy.

**Malowanie** trwa 5–15 sekund na obraz i dzieje się samo przy `kontrola.mjs` i `zbuduj.mjs`. Obrazy leżą w `podklady/`: **commituj je razem ze schematem** (`git add s/s-….js podklady/`). Obejrzyj wynik i zapytaj: czy to mogłoby być zdjęcie preparatu? Jeśli wygląda jak kolorowanka, zwykle brakuje warstw pod spodem (tłuszczu, powięzi, włókien) albo barwa jest za czysta.

## 8. Kontrola

`BŁĄD` trzeba poprawić, `uwagę` przeczytać. Najczęstsze:

| komunikat | co zrobić |
|---|---|
| za dużo naraz na ekranie, zakończenie bez nazwy | drzewko: oznacz `glowna` tylko przy gałęziach, które mają stać w przeglądzie; przenieś drobne gałęzie pod gałąź, od której według książki odchodzą; daj nazwę albo usuń wiersz |
| brakuje struktur, które muszą tu być | dopisz wiersz albo pole; bez własnego miejsca → `grupy`; z ważnego powodu → `bez` |
| napis na napisie, napis na nici | skróć napis (`= …`), przenieś gałąź na drugą stronę (`^` `v`); w splotach i przekrojach daj nazwie `2`; w połączeniach przestaw węzły |
| napis nie mieści się w oknie | za dużo wierszy albo węzłów w rzędzie: połącz drobne w jedną nazwę zbiorczą |
| Malarz nie namalował, nie ma tkanki „…” | literówka w nazwie tkanki (lista w p. 7) |
| litery mniejsze niż … px | to samo: schemat jest za duży na telefon |
| napis inny niż nazwa w rejestrze | sprawdź, czy identyfikator jest właściwy |

Kontrola nie wie, czy rysunek jest **prawdziwy** – to sprawdzasz Ty, z tekstem Bochenka. Obejrzyj każdy arkusz.

## 9. Podsumowanie na koniec

Krótko, zwykłym polskim: stan paczki (`--po 0`), co zostało szkicem i dlaczego, różnice między rejestrem a Bochenkiem (identyfikator, strona), czego brakowało w krótkiej postaci, identyfikatory commitów.
