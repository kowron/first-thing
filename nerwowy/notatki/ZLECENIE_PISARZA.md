# Zlecenie dla piszącego – jedna paczka notatek

Dostajesz numer paczki (T01–T20). Wynik: gotowe pliki rozdziałów `nerwowy/notatki/rozdzialy/<plik>.md` z Twojej paczki, sprawdzone z książką. Pracujesz sam, nikogo nie pytasz: wszystko, co potrzebne, jest tutaj, w `PLAN_NOTATEK.md` (Twoje rozdziały, tabela pojęć, zasady układu) i w `FORMAT.md` (zapis). Przeczytaj też wzór `wzor/12-rdzen-wzor.md` – tak ma wyglądać i brzmieć każdy podrozdział.

## 1. Dla kogo i po co

Student pierwszego roku medycyny i jego rocznik uczą się z tych notatek **zamiast** z podręcznika, a na zaliczeniu obowiązuje ich treść podręcznika. Muszą umieć wymieniać rzeczy po kolei i opowiedzieć temat na głos. Jeden fałszywy albo zgubiony szczegół kosztuje ich punkty. Właściciel przeczyta całość dopiero za kilka tygodni i nie będzie zatwierdzał próbek – ma być dobrze od razu.

## 2. Jak pisać

1. **Prawie zdanie w zdanie z książką, ale własnymi słowami.** Ta sama treść, ta sama kolejność, ten sam stopień szczegółowości; inne słowa i składnia, prościej i przyjemniej. Jedno zdanie książki = zwykle jedno Twoje, czasem dwa krótsze, czasem dwa książkowe w jednym.
2. **Zero informacji spoza książki.** Nic z pamięci, z atlasów, z internetu, także gdy książka się myli albo jest przestarzała. Nie wiesz – nie piszesz.
3. **Słowa rozstrzygające zostają książkowe:** kształt („wrzecionowaty” to nie „owalny”), barwa, porównanie, strona, kierunek, „zwykle / czasem / głównie / prawdopodobnie”. Nazwy polskie dokładnie z książki; łacina w pisowni książki, zgodna z `nerwowy/data/lacina.json`.
4. **Luz redakcyjny 10–15%.** Zmiana kolejności zdań lub podrozdziałów tylko tam, gdzie książka jest naprawdę źle ułożona – bardzo rzadko; przestawienia zaplanowane są w `PLAN_NOTATEK.md`, rozdział 2. Każde inne wpisz do raportu z jednym zdaniem dlaczego.
5. **Dlaczego zostaje.** Gdy książka podaje przyczynę albo sens („bo”, „dzięki temu”), nie wyrzucaj jej – to ona daje zrozumienie. Jedno–trzy na podrozdział mogą iść w ramkę `>?`.
6. **Nic przed wyjaśnieniem.** Sprawdź w tabeli pojęć (plan, rozdział 3), gdzie pojęcie ma definicję. Jeśli w Twoim rozdziale – znacznik `@pojecie` i jedno jasne zdanie w tym miejscu. Jeśli wcześniej – używaj swobodnie. Jeśli później – odnośnik albo omówienie bez tej nazwy.
7. **Styl:** krótkie, pełne zdania, akapit 2–6 zdań, jedna myśl. Zawsze wiadomo: co, względem czego, po której stronie, skąd i dokąd. Żadnych skrótów myślowych, haseł bez czasownika poza tabelami, zwrotów „należy pamiętać”, „warto zauważyć”, „jak wspomniano”. Skróty „n.”, „m.”, „t.” tylko w tabelach i w łacinie.

## 3. Co się wymienia

To najważniejsza część. Wszystko, co da się wymienić (gałęzie, jądra, części, ściany, drogi, warstwy, zakręty), stoi **w jednej** tabeli albo liście:
- w kolejności książki, a gdy książka nie ustala kolejności – w takiej, która ma sens przestrzenny (od przodu ku tyłowi, od góry do dołu, od środka na boki), i nazwij ją w tytule tabeli;
- **kompletnie**: każda pozycja, którą wymienia książka, także drobna – drobna bez opisu, ze znakiem `~`, ale na swoim miejscu w ciągu; ciąg doprowadzony do końca;
- pozycja niestała na samym końcu, z dopiskiem „niestała”;
- ważne pozycje z opisem: krótkim w tabeli, dłuższym zaraz pod nią w tej samej kolejności.

Nie wolno: osobnych ramek „do wymienienia”, list „najważniejsze”, przerywania ciągu opisem innej rzeczy, drugiej takiej samej listy gdzie indziej (daj odnośnik). Podrozdziały-powtórki są tylko te, które plan nazywa „zestawienie”.

Układ tabeli dobierz do treści: nerw – gałąź, dokąd idzie, co unerwia; droga – neuron, gdzie leży, dokąd biegnie; ściana – z czego zbudowana, co na niej widać. 2–5 kolumn; jeśli komórka miałaby mieć trzy zdania, to znaczy, że to opis i idzie pod tabelę.

## 4. Czego nie ma i co jest małe

Wypada: chłonka, odmiany i zmienność, choroby, porażenia, badanie i zabiegi, **wymiary** (długości, grubości, pola, masy, średnice), rozwój, budowa mikroskopowa, historia i metody badań, nazwiska badaczy (nazwy odimienne struktur wolno), streszczenia książki, lata. Zostają poziomy kręgów i segmentów, liczby par, gałęzi, zwojów i neuronów, odsetki włókien.
Uwaga: w akapicie, który wypada, bywa jedno zdanie zwykłej anatomii – uratuj je.
(Dawny wyjątek „bo pyta o to baza” nie obowiązuje – patrz „Poprawka właściciela” na końcu.)

Zwykła czcionka: rzeczy z bazy, analogiczne do nich i podstawy zagadnienia. **Mała:** topografia (położenie, sąsiedztwo) i rzeczy warte przeczytania, lecz spoza tych trzech grup. Wskazówki dla Twojego rozdziału są w planie („Mała czcionka i co wypada”). W razie wątpliwości: czy ktoś mógłby o to zapytać tak samo, jak pyta o inne rzeczy w bazie? Tak – zwykła; nie – mała.

## 5. Baza i ryciny

- `@baza` i `@baza-tez` wpisz tam, gdzie każe plan: to tylko znacznik „N× w bazie” przy podrozdziale, w którym książka omawia temat pytania. Podrozdziału NIE układa się pod pytanie – patrz „Poprawka właściciela” na końcu.
- Ryciny: wszystkie z tabeli planu, które nie są zapasem. Linię `@rycina` stawiasz po akapicie, który ilustruje; `nalezy` – podrozdziały z planu (możesz dodać id swoich części `###`). Każde `##` ma mieć rycinę własną albo z listy `nalezy`. Zapasowe plansze dołóż, gdy tekst wyszedł dłuższy i wskaźnik spada poniżej 1,45 albo podrozdział zostałby z ryciną, która do niego nie pasuje.
- Zanim wpiszesz planszę, sprawdź `sprawdz.py --okolice <słowo>`, czy jej nazwy zgadzają się z tekstem; potrzebne 6–9 nazw podaj w polu `nazwy` (identyfikatory: `--struktury`).
- **Nowa rycina** jeszcze nie istnieje: wpisujesz ją z podpisem i `rodzaj: obraz`, a pod nią, w komentarzu raportu, zostawiasz listę numerów z nazwami (kolejność jak w Twojej tabeli). Zgłoszenie „nie ma pliku ryciny” jest wtedy w porządku.
- Podpis ryciny: co widać i skąd się patrzy, łacina głównej struktury, najwyżej dwa zdania.

## 6. Książka

Tekst książki jest tylko na dysku roboczym. **Nigdy nie trafia do repozytorium** – ani zdania, ani skany, ani notatki z cytatami.

```
python3 nerwowy/notatki/narzedzia/ksiazka.py czytaj osr 58 67        strony po kolei (osr = ośrodkowy, obw = obwodowy, nacz = zatoki, przysadka, szyszynka, odd = opłucna)
python3 nerwowy/notatki/narzedzia/ksiazka.py szukaj osr "pęczek klinowaty"
python3 nerwowy/notatki/narzedzia/ksiazka.py porownaj nerwowy/notatki/rozdzialy/12-rdzen.md '#zewnatrz'
```

Tekst pochodzi z rozpoznania pisma: bywa urwany na brzegu, ma przekręconą łacinę i śmieci z podpisów rycin. Gdy zdanie jest bez sensu albo nazwa wygląda źle, otwórz obraz strony: `/tmp/claude-0/s/560123589124/scratchpad/nerw/zrodla/strony/osr_s064.png` (`obw_s…`), a dla `nacz` i `odd`: `/tmp/claude-0/s/560123589124/scratchpad/brz56/zrodla/strony/t5_s468.png`, `t4_s156.png`. Obrazy są kilka razy droższe od tekstu – tylko w miejscach wątpliwych i przy tabelach. Petitem książka pisze klinikę, odmiany i szczegóły; na zwykły albo mały druk w notatkach to się nie przekłada wprost.

W nagłówkach tomy zapisujesz: w ośrodkowym `(s. 59–66)` bez tomu, obwodowy `(t. V, s. …)`, naczyniowy `(t. III, s. …)`; w rozdziałach obwodowych odwrotnie – bez tomu jest V.

## 7. Praca krok po kroku

1. Przeczytaj swoją część planu, rozdziały 2 i 3 planu, `FORMAT.md`, wzór.
2. Własna kopia repozytorium: `git -C /home/user/first-thing fetch -q origin claude/zen-hawking-d99r94 && git -C /home/user/first-thing worktree add --detach <Twój katalog>/repo origin/claude/zen-hawking-d99r94`. W `/home/user/first-thing` nic nie zmieniasz.
3. Po jednym podrozdziale: czytasz jego strony w całości → piszesz → od razu `porownaj … '#id'` → poprawiasz. Nie czytaj całej paczki naprzód; pisz, gdy strony są świeże.
4. Co z listy „łacina książki, której nie ma” jest zgubione – dopisz; co świadomie pominięte – zanotuj powód (jednym słowem: mikroskop, klinika, odmiana, rozwój, chłonka).
5. Po rozdziale `python3 nerwowy/notatki/sprawdz.py rozdzialy/<plik>.md`: zero błędów poza: brakiem pliku nowej ryciny, odnośnikiem do rozdziału innej paczki (identyfikator musi być w `plan.json`) i pytaniem, którego główne miejsce jest w innej paczce.
6. Przeczytaj rozdział od początku do końca jak ktoś, kto nie zna książki.
7. Wypchnij po każdym skończonym rozdziale: `git add` swoich plików, zapis bez nazwisk i lat w opisie, potem `git pull -q --rebase origin claude/zen-hawking-d99r94 && git push -q origin HEAD:claude/zen-hawking-d99r94`. Bez `stash`, bez wymuszania, bez zakładania próśb o scalenie. Na końcu usuń swoją kopię (`git worktree remove --force`).

Zmieniasz tylko pliki rozdziałów swojej paczki. Plan, format, skrypty, cudze rozdziały, atlas, baza – nie. Błąd w planie opisz w raporcie. Niczego nie publikujesz na żadnej stronie.

## 8. Lista kontrolna przed oddaniem

- [ ] Każdy podrozdział z planu istnieje, z tym samym id i stronami; objętość w granicach 20% planu albo wyjaśniona.
- [ ] Każda lista: pełna, po kolei, tylko w jednym miejscu, doprowadzona do końca.
- [ ] Sprawdzone z książką po napisaniu: strony ciała, kierunki, liczby, segmenty, „skąd–dokąd”.
- [ ] `porownaj`: brak łaciny spoza stron bez wyjaśnienia, brak ciągów 9+ słów jak w książce, brak wymiarów, lat, kliniki.
- [ ] Żadne pojęcie nie pada przed wyjaśnieniem ani bez odnośnika.
- [ ] Topografia i dodatki małą czcionką; to, o co pyta baza – zwykłą.
- [ ] Znaczniki bazy stoją przy właściwych podrozdziałach; niczego nie dopisano ani nie przeniesiono tylko dlatego, że pyta o to baza.
- [ ] Ryciny przypisane, wskaźnik co najmniej 1,45 na 1000 słów, podpisy z łaciną.
- [ ] Żadnych nazwisk, lat, wzmianek o sposobie odpytywania ani o tym, skąd wiadomo, co ważne.

## 9. Raport (krótko, po polsku)

Rozdziały i liczba słów; łacina pominięta świadomie, pogrupowana powodami; przestawienia spoza planu; miejsca, gdzie książka jest sprzeczna lub niejasna i co wybrałeś; numeracja dla nowych rycin; błędy w planie; czego nie zdążyłeś.

## 9. Wnioski z pierwszej kontroli (K1) – obowiązują każdą następną paczkę

1. **Zastrzeżenia książki są treścią.** „Prawdopodobnie”, „mają”, „przynajmniej u niektórych zwierząt”, „głównie” giną najczęściej – zwłaszcza w komórkach tabel. Po napisaniu tabeli sprawdź każdą komórkę pod tym kątem.
2. **Puste pole jest lepsze niż domysł.** Gdy książka podaje zasięg, czynność albo skrzyżowanie tylko dla całej grupy, nie przepisuj go do wierszy pojedynczych jąder czy dróg.
3. **Przykład to nie nazwa grupy.** Jeśli książka dzieli na A i B, a potem opisuje najlepiej znany przykład B, nagłówek ma nosić nazwę B.
4. **Uważaj na słowa dwuznaczne:** „w środku” (wewnątrz czy w części środkowej), „wyżej”, „niżej”, „nad”, „te, które”. Przy warstwach i blaszkach napisz wprost, co kogo odsuwa i w którą stronę.
5. **Nie dodawaj przymiotników dla porządku** („zwykły”, „wolne”, „głęboki”). Jedno takie słowo tworzy podział, którego w książce nie ma.
6. **Każda droga i każdy nerw: ta sama siatka pytań w tabeli** – ile neuronów, gdzie początek, gdzie skrzyżowanie, koniec. Baza pyta o liczbę neuronów prawie zawsze, a łatwo ją zostawić tylko w opisie jednej z dwóch dróg.
7. **To, co jest tylko w komórce tabeli, sprawdź z opisem.** Przy porównaniu dwóch dróg jedna dostaje zwykle pełny opis, a druga urywa się w połowie przebiegu.
8. **Przypisy i petit czytaj do końca.** Właśnie tam były prawie wszystkie zgubione fakty: druga nazwa, wyjątek, część włókien idąca inną drogą.
9. **Podpis ryciny pisz po obejrzeniu planszy.** Część „schematów” to pola połączone strzałkami, a nie przekroje; przy przekroju podaj, gdzie jest przód.
10. **Jedna rzecz, jedna nazwa.** Gdy książka używa dwóch (kanał centralny i środkowy, wrzeciono i wrzecionko), połącz je jednym zdaniem przy pierwszym użyciu.

Dodatkowo (koordynator): **otwieraj obraz strony** dla każdej liczby, segmentu, odsetka, strony ciała i każdego miejsca, gdzie rozpoznany tekst jest urwany – nie odczytuj „z sensu”. Przed oddaniem przeczytaj gotowy rozdział raz ciągiem. Podpis planszy atlasu pisz po obejrzeniu planszy lub jej opisu.

## 10. Poprawka właściciela (nadrzędna wobec wszystkiego wyżej i wobec planu)

**To jest podręcznik, który ma uczyć – nie zbiór odpowiedzi na pytania z bazy.** Odpowiedzi na pytania powstaną osobno, w zakładce Baza. Dlatego:
1. Rozdział i podrozdział układa się tak, jak prowadzi książka i jak wymaga zrozumienia tematu. Nie przerabia się go tak, żeby „od pierwszego zdania odpowiadał na pytanie”.
2. Nie dopisuje się ramek, zdań ani akapitów, które istnieją tylko po to, żeby odnieść się do brzmienia pytania (np. wyjaśnień, że pytanie używa podziału, którego książka w tym miejscu nie zna). Takie rzeczy trafią do odpowiedzi w Bazie.
3. Nie ściąga się zdań z innych miejsc książki tylko dlatego, że pytanie o nie pyta. Treść stoi tam, gdzie stoi w książce (albo gdzie przeniósł ją plan z powodów dydaktycznych).
4. Baza i wiedza o tym, co bywa pytane, służą tylko do dwóch rzeczy: znacznik „N× w bazie” przy podrozdziale, w którym książka omawia temat pytania (jak w Brzuszku), oraz wybór czcionki (zwykła / mała). Nic więcej.
5. Kategorie, które wypadają (wymiary, klinika, zmienność, chłonka itd.), wypadają także wtedy, gdy pytanie o nie zahacza.
W raporcie wypisz miejsca, gdzie plan kazał zrobić coś sprzecznego z tą poprawką, i co zrobiłeś zamiast tego.

## 11. Proza prowadzi, tabela służy (jak w Brzuszku)

Notatki Brzuszka prowadzi tekst ciągły; tabele są tam rzadsze. Tu wymieniania jest więcej, więc tabel będzie więcej – ale:
- **Tabela nigdy nie zastępuje pierwszego opisu.** Najpierw zwykłymi zdaniami, tak jak w książce: co to jest, gdzie leży, jak wygląda, po co. Dopiero potem tabela albo lista tego, co się wymienia.
- Tabela jest tam, gdzie książka coś wylicza albo zestawia (gałęzie, jądra, części, ściany, drogi). Nie robi się tabeli z opisu, który w książce jest zwykłym tekstem (kształt, powierzchnie, brzegi, przebieg).
- Jeśli po tabeli książka opisuje pozycje po kolei – opis zostaje prozą, w tej samej kolejności.
Sprawdź się na wzorze: otwórz `brzuszek/data/notatka/nerka.md` albo `trzustka.md` i porównaj, ile tekstu stoi przed pierwszą tabelą i między tabelami.

**Uzupełnienie właściciela (nadrzędne dla tego rozdziału):** każdy dział ma swoją naturę. Układ nerwowy jest dużo bardziej „wymieniankowy” niż Brzuszek, więc tabel i list będzie tu wyraźnie WIĘCEJ niż w Brzuszku – i tak ma być. Wszystko, co się wymienia (drogi i ich neurony, jądra, gałęzie, części, ściany, warstwy, zakręty, ośrodki), stoi w tabeli albo liście, kompletnie i po kolei. Nie zamieniaj takich wyliczeń na prozę. Na prozę wraca tylko to, co w książce jest zwykłym opisem, a zostało wciśnięte w tabelę zamiast opisu.
