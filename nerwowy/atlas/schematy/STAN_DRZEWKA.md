# Drzewka nerwów: stan pracy

## Część 1: duże drzewka (wspólny kod), zrobione
- `rdzen/rodziny/rozwijanie.js`: co z drzewa stoi na ekranie (limit zakończeń: 13 tablet poziomo, 15 pion, 12 telefon), plakietki „+ n gałęzi” i „+ n dalsze”, porcje długich list, co odsłania schowaną strukturę.
- `rdzen/peczki.js`: nici w kremowej osłonce; w pniu najwyżej 10 miejsc (kilka włókien dzieli jedno), każdy rodzaj włókien zachowuje swoją barwę.
- `rdzen/rodziny/drzewko.js`, `rdzen/ekran.js`: dotknięcie zwiniętej gałęzi rozwija ją, drugie dotknięcie albo „zwiń” zwija; szukana struktura sama się odsłania; zamknięcie karty nie zwija.
- Uwagi w wierszu: `glowna` (gałąź główna), `otwarta` (rozwinięta od razu). Opis w `../BRIEF_SCHEMAT.md`, rozdział 3.
- `kontrola.mjs`: w każdym widoku po rozwinięciu sprawdza „za dużo naraz na ekranie”, „zakończenie bez nazwy” i zderzenia napisów.
- Obraz przed i po (błędny, żuchwowy, oczny): `_robocze/drzewka-przed-po.png`.
- Pozostałe rodziny (naczynia, sploty, drogi, przekroje, połączenia) rysują się piksel w piksel jak przed zmianą.

## Część 2: paczka `p-dwa-neurony` (39 schematów)
Gotowe (39 z 39): `s-nerw-bledny`, `s-nerw-podjezykowy`, `s-nerw-dodatkowy`, `s-nerw-jezykowo-gardlowy`, `s-nerw-przedsionkowo-slimakowy`, `s-nerwy-galki-ocznej`, `s-nerw-pachowy`, `s-nerw-miesniowo-skorny`, `s-nerw-posrodkowy`, `s-nerw-lokciowy`, `s-nerw-promieniowy`, `s-nerw-zaslonowy`, `s-nerw-kulszowy`, `s-nerw-piszczelowy`, `s-nerw-strzalkowy`. Dalej: `s-nerw-sromowy`, `s-nerw-przeponowy`, `s-nerwy-krotkie-ramienne`, `s-petla-szyjna` (jako schemat połączeń – dwa ramiona łączą się w pętlę, czego drzewko nie umie; w kolejce scen forma „drzewko”).
Dopisane we wspólnym kodzie przy okazji: wiersz wcięty pod linią `<` (otwór na drodze jednego początku), nazwa rozwidlenia przy rozwidleniu także na szerokim ekranie (tylko drzewka nerwów), kilka pni na jednym schemacie: każdy początek zasila pień, pod którym stoi w tekście.
Brak we wspólnym kodzie: przełącznik ustawienia gałki (porażenia III, IV, VI) i zbaczania języka (XII); porażenia opisane w kartach.

### Lista „do sprawdzenia” (anatomia)
1. Błędny: gałąź sercowa narysowana jako dziecko nerwu krtaniowego górnego (w książce odchodzi od gałęzi zewnętrznej, od pnia tego nerwu albo od błędnego).
2. Błędny: granica unerwienia na okrężnicy narysowana na końcu gałęzi trzewnych (w książce: błędny zaopatruje okrężnicę do granicy ostatniej 1/3 poprzecznicy).
3. Podjęzykowy: zespolenia ze zwojem szyjnym i nerwem językowym narysowane jak gałęzie boczne, choć doprowadzają włókna; przydział włókien C1–C2 do gałęzi pętli i tarczowo-gnykowej jest przybliżony.
4. Dodatkowy: korzenie czaszkowe -> gałąź wewnętrzna, rdzeniowe -> zewnętrzna (w książce gałąź wewnętrzna „głównie” z części czaszkowej); część rdzeniowa podświetla się z korzeniami rdzeniowymi.
5. Sromowy i przeponowy: przełącznik męskie/żeńskie i osobny przebieg prawego i lewego nerwu przeponowego nie są narysowane (pokazane obie pary liści i karta).

Dalej gotowe: `s-nerw-oczny`, `s-nerw-szczekowy`, `s-nerw-zuchwowy` (dalsze gałęzie V3 rozwijane), cztery zwoje osobno: `s-zwoj-rzeskowy`, `s-zwoj-skrzydlowo-podniebienny`, `s-zwoj-podzuchwowy`, `s-zwoj-uszny` – jeden wzór: trzy początki (korzenie) wchodzą w pień ze zwojem, barwa wynika z flag początku ([p1], [w1], [c1], [r1]).

### Następny krok
Paczka skończona. Zostało: przegląd listy „do sprawdzenia” przez kontrolera i ewentualne braki wspólnego kodu (niżej).

Gotowe w ostatnich turach: `s-nerw-trojdzielny` (przegląd bez otworów – są w kartach i na schematach V1–V3), `s-cztery-zwoje` (połączenia: tylko włókna przywspółczulne, pozostałe korzenie w kartach), `s-gardlo-i-podniebienie` (połączenia), `s-nerwy-krtani`, `s-nerw-wzrokowy`, `s-nerwy-wechowe` (bez wstawki z przekrojem i pochewkami), `s-splot-bebenkowy`, `s-dwa-neurony` (zwój przedkręgowy i pośredni w jednej gałęzi), `s-czesc-przywspolczulna` (krótkie nazwy „n. III, VII, IX”, żeby mieściły się na telefonie), `s-sploty-na-aorcie` (schemat połączeń – pionowy ciąg z dopływami), `s-wspolczulny-szyja-i-glowa` (schemat połączeń: słup zwojów, włókna w górę), `s-pien-wspolczulny` (schemat połączeń: słup zwojów i nerwy; części pnia w kartach zwojów, nie jako osobne napisy), `s-autonomiczny-przeglad` (schemat połączeń: współczulna po lewej, narządy pośrodku, przywspółczulna po prawej).

Wspólny kod dopisany w części 2: kreskowanie włókien za zwojem w drzewku (znak `~`), róg rdzenia rysowany jako początek-kulka, `grupy` schematu dodają się do grup z rejestru (nie są przez nie przesłaniane).
