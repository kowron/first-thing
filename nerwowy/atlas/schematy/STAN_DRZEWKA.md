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
(uzupełniane na bieżąco)

### Lista „do sprawdzenia” (anatomia)
(uzupełniane na bieżąco)

### Następny krok
Zacząć schematy paczki po kolei (`node zeszyt.mjs p-dwa-neurony`).
