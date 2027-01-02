# Naczynia na schematach – stan na przerwę

Zlecenie: naczynia mają wyglądać jak prawdziwe (wzór: Serduszkarum), tętnice i żyły na jednym drzewku, potem dwie rzeczy układu. Zmiany tylko w `schematy/` i zdania w `../BRIEF_SCHEMAT.md`.

## Co jest zrobione

**1. Wygląd naczyń – zrobione** (commit `9c4927b`).
- `rdzen/rury.js` (rysowanie), `rdzen/rodziny/naczynia.js` (geometria), style `.sch-r*` w `rdzen/schematy.css`.
- Warstwy wielokątów: ciemny brzeg, barwa, odbite światło, jaśniejszy środek, połysk, cień; bez filtrów SVG. Grubość maleje z każdym podziałem, gałąź wyrasta z pnia, końce zwężają się w gałązki (zatoka tylko się zwęża). Barwy: tętnice czerwień, żyły błękit, zatoki fiolet z otoczką opony, chłonne zieleń z paciorkami.
- Rury udają `Nici`, więc dotyk, karta i kontrola działają bez zmian (`ekran.js`: `S.stan()` przenosi wybrane na wierzch).

**2. Tętnice i żyły razem, trzy szkice – zrobione.**
- Rodzaj: uwaga w wierszu `[tet|zyl|zat|chl]` (dziedziczona) → rejestr → domyślny schematu; 7. pole struktur z `dane.mjs`.
- Kilka wierszy `<` dotyczy pnia pod nimi (`tekst.js`: `przed`); rozchodzą się lustrzanym rozwidleniem i dostają własne miejsce w pionie.
- `s-splyw-zatok`, `s-naczynia-blednika`, `s-sutek-naczynia` – bez znacznika szkicu, sprawdzone z tekstem Bochenka.

**3a. Nazwy pni pośrednich przy pniach – zrobione.** Nazwa stoi w rozwidleniu albo nad swoim pniem; gdy się nie mieści (głównie telefon), idzie do kolumny z cienkim kropkowanym odnośnikiem. Tylko naczynia; nerwy bez zmian.

**3b. Zlewanie dwóch naczyń w jedno – NIE zaczęte** (łuki powiekowe, koło tętnicze, wieniec naczyniowy rdzenia, żyły wirowate do obu żył ocznych).

## Sprawdzone
- `node kontrola.mjs` na 25 gotowych schematach (13 naczyniowych, 12 pozostałych): bez błędów.
- 12 schematów nienaczyniowych: 156 zrzutów zgodnych z „przed” (różni się tylko wygładzanie krawędzi).
- Oglądane: tablet poziomo i pionowo, telefon. Noc wygląda jak dzień (kartka schematu zostaje jasna).

## Nie sprawdzone
- Czas otwarcia po punktach 2–3. Po punkcie 1 (profil procesora, 80 otwarć): `s-tetnice-ucha` +17% (ok. +2 ms na otwarcie), mózgowie i zatoki bez zmian; liczba elementów SVG większa o 25–50%. Czasy zegarowe skakały z powodu obciążenia maszyny.
- Na prawdziwym tablecie z Androidem nie.
- Karty po dotknięciu w trzech nowych schematach – tylko przez kontrolę, nie oglądałem ich.

## Anatomia – miejsca niepewne
- **Sutek:** dwa sploty chłonne narysowane jako wpadające do wspólnego pnia „drogi chłonki”, który dzieli się na cztery – wspólny pień to uproszczenie rysunku. Trzy źródła tętnicze to własne napisy na członach `galezie-sutkowe-gruczolu-sutkowego.1–3` (tych tętnic nie ma w rejestrze). Nerwy (w „podpisach” sceny) nie są rysowane: pole `bez` i wiersz karty gruczołu, do której dochodzi się tylko przez temat schematu (z postaci, wyszukiwarki). Splot żylny otoczki jako pojedyncza żyła (`[zyl]`, rejestr mówi „sieć naczyń”).
- **Błędnik:** zatoki skaliste jako pnie (ujścia typowe; żyła wodociągu i żyła kanalika uchodzą też do opuszki żyły szyjnej). Tętnica błędnika od dolnej przedniej móżdżku – najczęstsze, nie jedyne odejście.
- **Spływ zatok:** narysowana postać „pełna” (rzadka, ok. 10%); trzy częste odmiany ze sceny tylko zdaniem na karcie. Prawa/lewa zatoka poprzeczna: kolejność góra–dół umowna, prawa zwykle szersza (nie pokazane).

## Podejścia do wyglądu odrzucone
- Warstwy półprzezroczyste – widać szwy na łączeniach; kolory są kryjące.
- Połysk gasnący na końcu każdego kawałka pnia – „wcięcia” przy rozwidleniach; gaśnie tylko na prawdziwych końcach.
- Gałązki końcowe jak lotki strzały – zastąpione zwężanymi, esowatymi.
- Gałąź innego rodzaju rysowana na wierzchu pnia – ciemne plamy przy zatokach; teraz pod spodem.
- Kikut pnia za ostatnią gałęzią – pień skręca w ostatnią gałąź.
- Filtry rozmycia – wykluczone zleceniem (tablet).

## Serduszkarum
Oglądałem jego `schemat3d.js` uruchomiony na stronie próbnej (cztery drzewka tętnic). Wzięte: ciemny obrys, nasycony środek, wąska jasna kreska, miękki cień, przekrój (światło naczynia) na końcu, miękkie wyrastanie gałęzi, drobne gałązki na końcach. Dodane ponad to: grubość malejąca z podziałami, barwy żył, zatok i chłonnych.

## Następne kroki
1. **3b:** zapis drugiego dopływu, np. `+ id` w wierszu; geometria: druga rura od drugiego naczynia do końca pierwszego (pod spodem), karta „Łączy się z”; zacząć od łuków powiekowych (`s-naczynia-powiek`). Jeśli nie wyjdzie czysto – cofnąć i opisać.
2. Zmierzyć czas otwarcia: `node _robocze/naczynia/narz/czas.js <katalog zbudowany> <ile>` (przed: `_robocze/naczynia/czas-przed.txt`).
3. Obejrzeć karty nowych schematów (dotknięcie, noc).
4. Obraz „przed i po” dla właściciela (`…/zrzuty/naczynia-przed-po.png`): tętnice mózgowia, układ zatok, błędnik; tablet poziomo, dzień i noc.
5. Drobne: na telefonie nazwy „t. skroniowa powierzchowna” i „t. rylcowo-sutkowa” stoją ciasno przy kolumnie (kontrola przechodzi).
6. `../RODZINY.md` bez zmian – sprawdzić, czy nic w nim nie przestało być prawdą.

## Pliki pomocnicze
`_robocze/naczynia/` (poza repozytorium – `.gitignore`): `narz/` (zrzuty `zr.js`, `bz.sh`, `mont.py`, porównanie `por.py`, czasy `czas.js`, `prof.js`), `przed/` (zrzuty sprzed zmian), `serce/`, obraz stanu. Skrypty mają wpisane ścieżki `/tmp/...` – poprawić przed użyciem. Gdyby katalog zniknął: zrzuty „przed” odtworzy `node kontrola.mjs … --zrzuty` na stanie sprzed commitu `9c4927b` (rodzic `9d0feda`).
