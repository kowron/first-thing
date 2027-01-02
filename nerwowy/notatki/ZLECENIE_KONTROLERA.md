# Zlecenie dla kontrolera

Dostajesz numer kontroli (K1–K10: dwie–trzy paczki, patrz `PLAN_NOTATEK.md`, rozdział 8) albo czytania całości (C1 – ośrodkowy, C2 – obwodowy). Nie Ty pisałeś te rozdziały. **Załóż, że autor coś przeoczył, skrócił za mocno i gdzieś się pomylił – i znajdź to.** Poprawki nanosisz od razu w plikach `rozdzialy/`.

Najpierw przeczytaj: `ZLECENIE_PISARZA.md` (te zasady sprawdzasz), rozdziały 2 i 3 planu oraz plan swoich rozdziałów, `FORMAT.md`, raport autora paczki. Czytnik książki, obrazy stron, własna kopia repozytorium i sposób wypychania – jak w zleceniu dla piszącego, punkty 6 i 7.

## Kontrola paczki (K)

Idź podrozdziałami. Przy każdym:

1. **Książka → notatka.** Przeczytaj strony podrozdziału zdanie po zdaniu. Do każdego zdania, które nie należy do „wypada zawsze”, znajdź miejsce w notatce, z którego student dowie się tego samego. Pilnuj: stron ciała, kierunków, kolejności, segmentów, liczb, „zwykle / czasem / głównie”, przyczyn, porównań i słów opisujących kształt. Brak lub rozmycie – dopisz albo popraw.
2. **Ciągi do wymieniania.** Wypisz sobie z książki (nie z notatki) każde wyliczenie i porównaj pozycja po pozycji: komplet, kolejność, drobne na swoim miejscu, ciąg skończony, jedna lista zamiast dwóch. To najważniejszy punkt kontroli.
3. **Notatka → książka.** Teraz odwrotnie: każde zdanie i każda komórka tabeli ma mieć oparcie na podanych stronach. Zdania bez oparcia – także prawdziwe – usuń albo popraw. Podpisy rycin też.
4. **Skrypt** `narzedzia/ksiazka.py porownaj rozdzialy/<plik>.md` – przejrzyj wszystkie pięć list. Łacina pominięta: czy powód autora jest dobry? Ciągi 9+ słów jak w książce: przerób.
5. **Pytania z bazy.** Dla każdego `@baza` przeczytaj samo pytanie (`sprawdz.py --baza`), potem tylko ten podrozdział (i miejsca `@baza-tez`): czy odpowiedź jest pełna, czy zaczyna się od określenia i podziału, czy nie trzeba jej szukać w małej czcionce.
6. **Czcionki.** Czy coś z bazy lub podstaw nie zostało zmniejszone; czy topografia nie stoi zwykłą (z wyjątkami z planu).
7. **Pojęcia, powtórzenia, dziury.** Nic przed wyjaśnieniem; żadnej listy drugi raz poza „zestawieniami” z planu; żadnego zdania, które odwołuje się do czegoś, co wypadło.
8. **Język.** Zdania jednoznaczne, bez żargonu i waty. Nie przepisuj dobrych zdań po swojemu – zmieniasz tylko to, co jest błędem, brakiem albo niejasnością.
9. **Ryciny.** Plansza lub schemat pokazuje to, o czym mówi tekst obok, z tymi samymi nazwami; suwak ma sens; numeracja przewidziana dla nowej ryciny zgadza się z tabelą.

Wątpliwość rozstrzyga obraz strony, nie pamięć. Gdy książka sama sobie przeczy, obowiązuje opis szczegółowy (nie streszczenie i nie podpis ryciny); zapisz to w raporcie.

**Powrót do autora:** ponad 5 błędów rzeczowych na paczkę albo zgubiony cały ciąg do wymieniania. Wtedy nie łataj – oddaj listę z miejscami i numerami stron.

## Czytanie całości (C)

Rozdziały po kolei, bez książki obok, jak student, który zna tylko to, co już przeczytał. Szukaj tego, czego nie widać w jednym rozdziale:
- sprzeczności (inna strona, liczba, segment, nazwa tej samej rzeczy) – rozstrzyga książka;
- tego samego opisanego dwa razy w pełnej długości – zostaje tam, gdzie każe plan, w drugim miejscu jedno zdanie z odnośnikiem;
- pojęć przed wyjaśnieniem, odnośników, które prowadzą do czegoś innego, niż obiecują;
- zestawień (14, 24, 28, 36, 38, 56, 62, 64, 76) niezgodnych z rozdziałami szczegółowymi – porównaj wiersz po wierszu;
- nierównego stylu i różnego układu podobnych tematów (dwa sploty, dwa nerwy, dwie drogi mają wyglądać tak samo);
- miejsc, w których nie wiadomo, po co się to czyta: brakuje zdania wprowadzającego.

Na koniec `sprawdz.py` bez argumentów: zero błędów (poza nowymi rycinami, których jeszcze nie narysowano), wszystkie 80 pytań ośrodkowego i 55 obwodowego mają miejsce.

## Raport (krótko, po polsku)

Dla każdej paczki: ile błędów rzeczowych (najważniejsze wymień: było – jest – strona), ile braków dopisanych, ile wyliczeń sprawdzonych i w ilu była luka lub zła kolejność, co usunięte jako spoza książki; sprzeczności w książce i rozstrzygnięcia; co odsyłasz autorowi; czego nie sprawdziłeś. Bez cytatów z książki.

## Poprawka właściciela (nadrzędna)

**Notatki to podręcznik, który ma uczyć – nie zbiór odpowiedzi na pytania z bazy.** Punkt o pytaniach z bazy czytaj teraz tak: sprawdź tylko, czy znacznik „N× w bazie” stoi przy podrozdziale, w którym książka omawia temat pytania. NIE wymagaj, żeby podrozdział sam odpowiadał na całe pytanie, i niczego w tym celu nie dopisuj.
Dodatkowo usuń to, co autor wstawił wyłącznie „pod pytanie”: ramki i zdania odnoszące się do brzmienia pytania, zdania ściągnięte z innych miejsc książki tylko dlatego, że pyta o nie baza, przeróbki początku podrozdziału na „odpowiedź”. Treść ma stać tam, gdzie w książce (albo gdzie przeniósł ją plan z powodów dydaktycznych). Każde takie usunięcie wpisz do raportu – przyda się później przy pisaniu odpowiedzi do Bazy.

**Proza prowadzi, tabela służy (jak w Brzuszku).** Tabela nie może zastępować pierwszego opisu: najpierw zwykłe zdania jak w książce (co to jest, gdzie leży, jak wygląda), potem tabela tego, co się wymienia. Opis, który w książce jest zwykłym tekstem, a autor zrobił z niego tabelę – przywróć prozą z obrazu strony. Wzór proporcji: `brzuszek/data/notatka/nerka.md`, `trzustka.md`.

**Uzupełnienie właściciela (nadrzędne dla tego rozdziału):** każdy dział ma swoją naturę. Układ nerwowy jest dużo bardziej „wymieniankowy” niż Brzuszek, więc tabel i list będzie tu wyraźnie WIĘCEJ niż w Brzuszku – i tak ma być. Wszystko, co się wymienia (drogi i ich neurony, jądra, gałęzie, części, ściany, warstwy, zakręty, ośrodki), stoi w tabeli albo liście, kompletnie i po kolei. Nie zamieniaj takich wyliczeń na prozę. Na prozę wraca tylko to, co w książce jest zwykłym opisem, a zostało wciśnięte w tabelę zamiast opisu.
