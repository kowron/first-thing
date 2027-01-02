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
Dalej gotowe: `s-nerw-oczny`, `s-nerw-szczekowy`, `s-nerw-zuchwowy` (dalsze gałęzie V3 rozwijane), cztery zwoje osobno: `s-zwoj-rzeskowy`, `s-zwoj-skrzydlowo-podniebienny`, `s-zwoj-podzuchwowy`, `s-zwoj-uszny` – jeden wzór: trzy początki (korzenie) wchodzą w pień ze zwojem, barwa wynika z flag początku ([p1], [w1], [c1], [r1]).

Gotowe w ostatnich turach: `s-nerw-trojdzielny` (przegląd bez otworów – są w kartach i na schematach V1–V3), `s-cztery-zwoje` (połączenia: tylko włókna przywspółczulne, pozostałe korzenie w kartach), `s-gardlo-i-podniebienie` (połączenia), `s-nerwy-krtani`, `s-nerw-wzrokowy`, `s-nerwy-wechowe` (bez wstawki z przekrojem i pochewkami), `s-splot-bebenkowy`, `s-dwa-neurony` (zwój przedkręgowy i pośredni w jednej gałęzi), `s-czesc-przywspolczulna` (krótkie nazwy „n. III, VII, IX”, żeby mieściły się na telefonie), `s-sploty-na-aorcie` (połączenia – pionowy ciąg z dopływami), `s-wspolczulny-szyja-i-glowa` (połączenia: słup zwojów, włókna w górę), `s-pien-wspolczulny` (połączenia: słup zwojów i nerwy; części pnia w kartach zwojów, nie jako osobne napisy), `s-autonomiczny-przeglad` (połączenia: współczulna po lewej, narządy pośrodku, przywspółczulna po prawej).

Wspólny kod dopisany w części 2: kreskowanie włókien za zwojem w drzewku (znak `~`), róg rdzenia rysowany jako początek-kulka, `grupy` schematu dodają się do grup z rejestru (nie są przez nie przesłaniane).

**Następny krok:** paczka skończona. Zostało: przejście listy „do sprawdzenia” przez kontrolera i braki wspólnego kodu (niżej).

## Braki wspólnego kodu i instrukcji (na później)
- Brak przełączników: ustawienie gałki (porażenia III, IV, VI), zbaczanie języka (XII), męskie/żeńskie, prawa/lewa strona.
- Drzewko nie łączy gałęzi i nie zamyka pętli (pętla szyjna, łuk odruchowy) – takie schematy są w rodzinie `polaczenia()`.
- Brak wstawek (przekrój nerwu wzrokowego, pochewki węchowe).
- Trzy gałęzie obok siebie na krótkim pniu: na telefonie nazwa środkowej bywa przy sąsiedniej (dlatego w „dwóch neuronach” są dwie).
- `polaczenia()` na telefonie: gdy trzy węzły w rzędzie się nie mieszczą, rząd rozsuwa się w górę i w dół, a krótkie skosy kończą się tuż przed węzłem.
- Kolejka scen ma dla kilku schematów formę „drzewko”, a są schematem połączeń (pętla szyjna, cztery zwoje, gardło, pień i jego części, sploty, przegląd) – kontrola daje tylko uwagę.

### Lista „do sprawdzenia” (anatomia)
1. Błędny: gałąź sercowa narysowana jako dziecko nerwu krtaniowego górnego (w książce odchodzi od gałęzi zewnętrznej, od pnia tego nerwu albo od błędnego).
2. Błędny: granica unerwienia na okrężnicy narysowana na końcu gałęzi trzewnych (w książce: do granicy ostatniej 1/3 poprzecznicy).
3. Podjęzykowy: zespolenia ze zwojem szyjnym i nerwem językowym narysowane jak gałęzie boczne, choć doprowadzają włókna; przydział C1–C2 do gałęzi pętli i tarczowo-gnykowej przybliżony.
4. Dodatkowy: korzenie czaszkowe → gałąź wewnętrzna, rdzeniowe → zewnętrzna (w książce wewnętrzna „głównie” z części czaszkowej).
5. Przeponowy: prawy i lewy pokazane jako jeden (różnica tylko w karcie).
6. Sromowy: męskie i żeńskie jako równoległe liście; gałęzie do dźwigacza odbytu przed otworem.
7. Promieniowy: n. skórny boczny dolny ramienia jest niestały.
8. N. łydkowy narysowany po gałęzi łączącej.
9. Gałęzie pośrodkowego do mm. glistowatych od wspólnej grupy nerwów dłoniowych palcowych.
10. Żuchwowy: struna bębenkowa (doprowadza włókna do językowego) narysowana jak gałąź; kierunek tylko w napisie i karcie.
11. Nerwy rzęskowe długie: wpisane tylko czucie (bez współczulnych).
12. Splot bębenkowy: rodzaj włókien gałązki do twarzowego przyjęty jako przywspółczulny; w książce łączy się z n. skalistym mniejszym, w scenie – ze splotem.
13. Zwój podżuchwowy: ślinianka podjęzykowa przez gałąź podjęzykową (przydział z tekstu).
14. Gardło: napinacz podniebienia od V3 (część autorów: splot gardłowy) – zaznaczone w karcie.
15. Zwój skrzydłowo-podniebienny: droga do gruczołu łzowego podpisana „przez n. szczękowy”.
16. Część przywspółczulna: nerwy nosowe i podniebienne schowane w jednym liściu „gruczoł łzowy, nos, podniebienie”.
17. Dwa neurony: włókno czuciowe trzewne zaczyna się w „rogu tylnym” (książka w tym miejscu mówi tylko o zwoju rdzeniowym).
18. Pień, część szyjna: zwój kręgowy w przeglądzie całego pnia świeci razem ze środkowym, dolny razem z gwiaździstym.
19. Pień: nerw trzewny najniższy i gałąź nerkowa świecą razem z nerwem trzewnym mniejszym.
20. Przegląd autonomiczny: serce i oko od pnia wprost (bez osobnego zwoju), żołądek i miednica przez zwoje przedkręgowe; pudełka narządów mają identyfikatory splotów i gałki ocznej.
21. Sploty na aorcie: nerwy trzewne lędźwiowe narysowane tylko do splotu międzykrezkowego (w książce także do trzewnego i podbrzusznego górnego).
