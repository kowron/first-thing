# Przegląd arkuszy – usterki dla autorów

Obejrzane na arkuszach z `narzedzia/testy/arkusze.mjs`: tablet poziomo w nocy (wszystko) i komputer 1440×900 w dzień (okolice 3D, oko, ucho, co dziesiąty schemat). Stan: commit `6c288fd` i schematy z `79952c9`; okolice mózgowia obejrzane drugi raz (noc, tablet) na `0a18044`. Rysowanie bez karty graficznej – o płynności i ostrości te arkusze nic nie mówią. Numer po usterce to arkusz (`noc` = `tablet-noc`, `noc2` = `tablet-noc-nowe`, `komp` = `komputer-dzien`).

## Mózgowie (`dane/nerwy/`, `silnik/src/`)

1. `o-polkule-z-zewnatrz` · płat czołowy, ciemieniowy, skroniowy, potyliczny: reszta półkuli (odsłonięta istota biała) to jaskrawe, poszarpane bryły – w nocy najjaśniejsza rzecz na ekranie, odciągają od oglądanego płata (noc2 okolice-10).
2. `o-polkule-z-zewnatrz` · płat ciemieniowy, komputer: nazwa „szczelina podłużna” wskazuje puste miejsce nad modelem (komp; widziane na `6c288fd`).
3. `o-podstawa-mozgowia` · hak: poszarpane białe powierzchnie w lewym górnym rogu (noc2 okolice-11).
4. `o-jadra-podstawne` · warstwy i przekrój poziomy: model mały w kadrze, większość ekranu pusta (noc2 okolice-11, -12).
5. `o-komora-boczna` · otwarta od góry, dno komory: mózg ucięty górną i dolną krawędzią (noc2 okolice-12).
6. `o-wzgorze` · przekrój przedni i tylny: nazwy stoją słupkiem na środku przekroju, na tkance, zamiast w kolumnach obok (noc2 okolice-13).
7. `o-wyspa` · z tętnicą środkową: tętnica to kilka rozłącznych ciemnobordowych prętów (noc2 okolice-11).
8. `o-miedzymozgowie` · całość, od dołu, od góry: nerw i pasmo wzrokowe jako fioletowe wrzecionowate bryły z ostrymi końcami, obok żółtych nerwów; dzień i noc (noc2 okolice-13).
9. `o-osrodki-korowe` · wzrok: kadr ucina półkulę; na komputerze długie odsyłacze przez płat potyliczny (noc2 okolice-11, komp).

Załatwione w międzyczasie: na `6c288fd` `scal` kończył się dwoma błędami kontroli (`tasma-naczyniowkowa` w dwóch okolicach); na `0a18044` – 0 błędów.

## Schematy (`schematy/`)

1. `s-droga-smakowa`: czarne groty strzałek na niebieskich liniach.
2. `s-podzial-ukladu-nerwowego`: ramki grup nachodzą na siebie.
3. `s-drogi-rdzeniowe-krotsze`, `s-wstegi`, `s-skrzyzowania-pnia`: rysunek bardzo mały, nazwy drobne, dużo pustego.
4. `s-narzad-spiralny`: na górnej krawędzi ryciny ciemna przerywana kreska, jak po ucięciu.

(wszystkie: noc, arkusze `schematy-01…13`)

## Oko (`oko/`)

1. gałka · warstwy · karta: wygaszone warstwy to duże jasne półprzezroczyste krążki wychodzące poza ekran – w nocy rażą (noc oko-01).
2. Drobne, komputer: przy otwartej karcie (naczynia, nerwy) lewa kolumna nazw jest wąska i łamie je na 3–4 wiersze (komp oko-01).

## Ucho (`spacer/`)

1. jama bębenkowa (i karta młoteczka): maskotka zasłania nazwy – „nerw bębenkowy”, „komórki bębenkowe”, przy karcie „rękojeść młoteczka” i „struna bębenkowa” (noc i komp, ucho-01).
2. kanały, ślimak: jasne nazwy z obwódką na kremowym modelu słabo czytelne (noc ucho-01).

## Obwodowy

1. `o-podstawa-czaszki` · widok: mózgowie w beżowo-fioletowych łatach (dwie przenikające się powierzchnie); dzień i noc.
2. `o-nos-i-podniebienie`, `o-kosc-skroniowa` · widok: kości, nos i jama bębenkowa prawie niewidoczne – sam nerw na niemal pustym tle.

## Do decyzji (zrobione tak celowo, nie błędy autorów)

- Schematy, spis schematów, karty, wyszukiwarka i wynik pomiaru są w nocy jasne (umowa schematów: kartka jasna w obu trybach) – w ciemnym pokoju przejście na schemat to biały ekran.
- Wnętrze ucha w nocy wygląda jak w dzień, z dziennymi przyciskami (`spacer.css`: w środku ucha jest jasno).
- Karty i część tekstów na schematach pokazują źródło z nazwiskiem autora podręcznika – do sprawdzenia z regułą „na stronie żadnych nazwisk”.

## Naprawione w powłoce (`9c8ebc0`)

W nocy nad jasną tkanką ginęły nazwy, pasek widoków i przyciski w rogach – dostały ciemniejszą obwódkę i podkład (`silnik/powloka/powloka.css`).

## Nieobejrzane

Tablet pionowo i telefon; tablet w dzień; komputer w nocy; na komputerze schematy poza co dziesiątym i mózgowie po `6c288fd`. W każdej okolicy tylko jedna karta (pierwsza z listy), bez obracania modelu i bez przesuwania warstw w głąb. Schematy zmienione po `79952c9`.
