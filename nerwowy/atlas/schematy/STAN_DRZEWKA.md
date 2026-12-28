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
Gotowe (4): `s-nerw-bledny`, `s-nerw-podjezykowy`, `s-nerw-dodatkowy`, `s-nerw-jezykowo-gardlowy`.
Dopisane we wspólnym kodzie przy okazji: wiersz wcięty pod linią `<` (otwór na drodze jednego początku), nazwa rozwidlenia przy rozwidleniu także na szerokim ekranie (dotyczy tylko drzewek nerwów).

### Lista „do sprawdzenia” (anatomia)
1. Błędny: gałąź sercowa narysowana jako dziecko nerwu krtaniowego górnego (w książce odchodzi od gałęzi zewnętrznej, od pnia tego nerwu albo od błędnego).
2. Błędny: granica unerwienia na okrężnicy narysowana na końcu gałęzi trzewnych (w książce: błędny zaopatruje okrężnicę do granicy ostatniej 1/3 poprzecznicy).
3. Podjęzykowy: zespolenia ze zwojem szyjnym i nerwem językowym narysowane jak gałęzie boczne, choć doprowadzają włókna; przydział włókien C1–C2 do gałęzi pętli i tarczowo-gnykowej jest przybliżony.
4. Dodatkowy: korzenie czaszkowe -> gałąź wewnętrzna, rdzeniowe -> zewnętrzna (w książce gałąź wewnętrzna „głównie” z części czaszkowej); część rdzeniowa podświetla się z korzeniami rdzeniowymi.

### Następny krok
Kolejny schemat według `node zeszyt.mjs p-dwa-neurony`: `s-nerw-przedsionkowo-slimakowy` (przeczytane: t. V, s. 170–172).
