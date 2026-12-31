# Przekroje, Przekrój narządu, Droga, Mapa skóry – stan prac nad wyglądem

Wygląd i klocki gotowe: rysunek ma wyglądać jak preparat (WIZJA.md, p. 20). Instrukcja dla autora: `../BRIEF_SCHEMAT.md`, p. 5 i 7.

## Jak to działa

- `malarz/malarz.py` maluje obraz tkanki z kształtów i nazw tkanek; `malarz/warstwy.mjs` zamienia opis płytki na warstwy; `podklady.mjs` pilnuje, żeby obrazy w `podklady/` były aktualne (woła go `zbuduj.mjs`, `kontrola.mjs`, `plytki.mjs`). Zmiana wyglądu malarza: podnieś `WERSJA` w `podklady.mjs`.
- Podkład = plik w `plytki/` z polem `id`: `bryla` + `pola` (z tkanką – malowane i dotykane, bez tkanki – samo miejsce) + `tlo` i `wierzch` (tylko malowane); `orient` – co jest podpisane na piętrze drogi.
- **Nagłówek podkładu mówi prawdę o źródle**: „porównane z ryc. N” tylko wtedy, gdy ktoś tę rycinę obejrzał obok podkładu; reszta to „z wiedzy ogólnej”. Numery stron w `str` pochodzą z rejestru struktur.
- Trzy źródła obrazów bez malowania ręcznego, wszystkie zapisują pola do `plytki/wolumen/`: `z_wolumenu.py` i `posrodkowy.py` (Allen Human Reference Atlas – 3D, CC BY 4.0), `z_modelu.py` i `z_ciala.py` (BodyParts3D, CC BY 4.0; nerwy z `dane/nerwy/gotowe`). Nowe cięcie = jeden wiersz w tabeli na górze skryptu.
- W budowaniu obrazy trafiają do paczek `p-*.js`; schemat wczytuje tylko swoje.

## Zrobione

- podkłady (spis: `node podklady.mjs`), wzorce we wszystkich czterech rodzinach, szkice z gotowym podkładem (`zeszyt.mjs`), obraz przed i po: `_robocze/przekroje-przed-po.png`

## Do rozważenia

- Paczek z obrazami może być najwyżej 19 (umowa: 40 plików na schematy); przy ok. 200 schematach jedna paczka urośnie do ok. 0,5 MB. Lepiej podnieść limit plików (stała `NAJWIECEJ_OBRAZOW` w `zbuduj.mjs`).
- Bez podkładu są jeszcze: zęby i ściana jelita, małżowina ze szczegółami, błona bębenkowa, błędnik błoniasty, kubek smakowy, okolica węchowa, sutek, paznokieć, ciałka czuciowe – rysuje się je z tkanek.

## Masowa produkcja 198 schematów – przebieg po paczkach

### Paczka 1 – zrobiona (37 z 37)

„Drogi”, które są schematami połączeń (bez podkładu). Czas: ok. 25 min. Arkusz: `_robocze/arkusz-paczka-1.png`. Zbudowanych schematów po paczce: 191, pominiętych przy budowie: 0, `kontrola.mjs wszystko` i `kontrola_tekst.mjs` czyste. Jedyna zmiana wspólnego kodu: w `rodziny/polaczenia.js` kreska może kończyć się na węźle-podpisie.

Do sprawdzenia w podręczniku (z wiedzy ogólnej albo z opisu sceny, nie czytane): unerwienie jądra n. podjęzykowego narysowane tylko ze strony przeciwnej (`s-droga-korowo-jadrowa`); układ węzłów w `s-jadro-nerwu-bloczkowego`, `s-petla-gamma`, `s-luk-odruchowy`.

### Paczki 2 i 3 – zrobione

- **Paczka 2** („prawie gotowe”, 45 schematów: 26 „Przekrój”, 10 „Droga” przez przekroje, 9 „Przekrój narządu”). Czas: ok. 50 min. Arkusz: `_robocze/arkusz-paczka-2.png`.
- **Paczka 3** („trochę dorysować” i odłożone, 27 schematów: 16 „Przekrój”, 11 „Przekrój narządu”). Czas: ok. 1 godz. Arkusz: `_robocze/arkusz-paczka-3.png`. Nowe podkłady własne (w `plytki/`): kora na włókna (cztery słupy), ściana gałki, błędnik błoniasty, małżowina z rzeźbą, błona bębenkowa i ściana jamy bębenkowej, brodawki języka, trąbka słuchowa (wzdłuż, w poprzek w dwóch stanach, ujście), spojówka pod mikroskopem, oczodół z boku, szczyt oczodołu, ziarnistość pajęczynówki.
- Po paczkach: 235 schematów zbudowanych, pominiętych przy budowie 0, `kontrola_tekst.mjs` 0 do przepisania. Paczki obrazów do ok. 300 KB (`NAJWIECEJ_OBRAZOW` 44, razem 52 pliki; umowa: najwyżej 70).
- Wspólny kod: `ekran_przekroj.js` – `siatka` (ile części w rzędzie), `rodziny/przekroj.js` – `skala` podkładu.
- Odłożone: `s-plamka-w-przekroju` (potrzebny własny podkład dołka) – w paczce 4.

Do sprawdzenia przez kogoś, kto zna anatomię (z wiedzy ogólnej, nie z przeczytanej strony): położenia dodanych strzałek gruczołów powiek i skóry, przestrzenie narządu spiralnego, położenie splotu żylnego i błony Descemeta na kącie, jąder ślimakowych i ciała kolankowatego przyśrodkowego na przekrojach, drogi pokrywowo-rdzeniowej w moście i rdzeniu przedłużonym; układ kostny i naczyń w nowych podkładach jest schematyczny. Obszary skórne nerwów na małżowinie i błonie narysowane orientacyjnie (opis słowny, bez ryciny).

### Paczki 4 i 5 – zrobione, koniec produkcji u autora schematów

- **Paczka 4** („dużo dorysować” i Mapa skóry, 54 schematy). Czas: ok. 2 godz. Arkusz: `_robocze/arkusz-paczka-4.png`.
- **Paczka 5** (6 schematów z rodziny „Przekrój” bez podkładu). Czas: ok. 30 min. Arkusz: `_robocze/arkusz-paczka-5.png`.
- Z 198 wstrzymanych schematów zostało **29 „Przekrojów narządu”** (lista niżej) – decyzją koordynatora robi je autor wyglądu. Żadnego z nich nie zaczęto; nie ma ich też w `s/` jako szkiców.
- Nowe podkłady własne (w `plytki/`): móżdżek, podwzgórze i wzgórze, szyszynka, kora, oko (ciało rzęskowe, tęczówka, dołek, czopek i pręcik), soczewka, naskórek, łuk zębowy dolny, jama nosowa, ściana jelita, przysadka w przekroju strzałkowym, dolny kanał kręgowy, rdzeń wzdłuż i ściana kanału środkowego, połowa klatki piersiowej i inne. `skora.js` i `slimak-os.js` mają dodatkowo wariant (wycinek, przekrój położony na boku).

Do sprawdzenia przez kogoś, kto zna anatomię (z wiedzy ogólnej albo orientacyjnie): pola unaczynienia i przebiegi naczyń, punkty w torebce wewnętrznej, granice jąder i zbiorników; pola nerwów opony twardej, zębów, przepony, jamy nosowej i przebieg wszystkich nitek na nowych podkładach; linie napięcia skóry; miejsca gruczołów i bruzd na postaci; części płatów przysadki (tom V w dawnym wydaniu nie był czytany); proporcje na nowych podkładach są przybliżone. Nie zrobione stany dodatkowe: wklinowanie móżdżku, suwak tęczówki, przycisk „zimno” przy włosie; linie napięcia tylko u dorosłego (bez dziecka).

#### Dla autora wyglądu: 29 „Przekrojów narządu”

Opis sceny ma nazwy i strony; niżej: co ma być na rysunku · z czego to złożyć (tkanki malarza, gotowe płytki).

- `s-oko-i-powieki` – przekrój strzałkowy oczodołu z gałką i powiekami · płytki `galka-oczna`, `powieka`, `oczodol-bok`; kosc, tluszcz, miesien, sluz, gruczol.
- `s-opuszka-wechowa` – opuszka nad blaszką sitową: włókna od dołu, kłębuszki, komórki mitralne · kosc + jama (otworki), nerw, zwoj, m-komorka, m-splotowate.
- `s-kolankowate-warstwy` – przekrój czołowy ciała kolankowatego bocznego, sześć łukowatych warstw na przemian z obu oczu · zwoj / sz na przemian z wlokno.
- `s-tarcza-nerwu` – przekrój podłużny wyjścia nerwu wzrokowego: tarcza, sito, osłonki, trzy opony · siatkowka, naczyniowka, twardowka, wlokno, opona, plyn, krew.
- `s-rogowka` – wycinek rogówki w pięciu warstwach i rąbek z początkiem naczyń · m-nablonek, rogowka, szkliste (blaszki graniczne), krew, twardowka.
- `s-woreczek-lzowy` – drogi łzowe rozcięte wzdłuż: kanaliki, woreczek, więzadło, przewód nosowo-łzowy · sluz, jama, sciegno, kosc, skora.
- `s-gruczol-lzowy-polozenie` – górno-boczny róg oczodołu: dwie części gruczołu i ścięgno dźwigacza · gruczol, sciegno, kosc, tluszcz, sluz.
- `s-plamki-i-grzebienie` – dwie plamki z błoną i kamyczkami oraz grzebień z osklepkiem · m-walcowaty, m-wlokniste (włoski), szkliste/plyn (galareta), kosc (kamyczki), nerw.
- `s-chrzastka-malzowiny` – chrząstka małżowiny i przewodu z dwóch stron · płytki `malzowina-rzezba`, `malzowina`; chrzastka, powiez.
- `s-miesnie-malzowiny` – trzy mięśnie wokół ucha, sześć na małżowinie, trzy więzadła · płytka `malzowina-rzezba`; miesien (wl wzdłuż), sciegno.
- `s-blona-bebenkowa-warstwy` – błona z warstwami: skóra, blaszka właściwa (promienie i kręgi), śluzówka · skora, sciegno (pasma), sluz; obok widok błony z `ucho`.
- `s-trabka-dziecko-i-dorosly` – dwie trąbki w jednej skali · płytka `trabka-wzdluz` w dwóch kątach i długościach; chrzastka, kosc, sluz.
- `s-blona-bebenkowa-naczynia-i-nerwy` – błona w przekroju z dwoma układami naczyń i nerwów · skora, sciegno, sluz, krew, krewz, nerw.
- `s-blednik-na-powierzchni-piramidy` – piramida z trzech stron z otworami i wyniosłościami · kosc, jama; kształt z wolumenu (z_modelu.py, kość skroniowa) byłby najlepszy.
- `s-faldy-i-zachylki-jamy-bebenkowej` – fałdy śluzówki na kosteczkach i strunie, trzy zachyłki · sluz, kosc (kosteczki), nerw, jama.
- `s-dno-przewodu-sluchowego-wewnetrznego` – dno przewodu z grzebieniem poprzecznym i polami · kosc, jama (otworki), nerw.
- `s-slimak-rozwiniety` – błona podstawna jako prosta wstęga, coraz szersza ku szczytowi · sciegno (włókna poprzeczne), laczna, plyn.
- `s-wrzeciono-miesniowe` – wrzeciono w mięśniu i narząd ścięgnisty obok siebie · miesien, sciegno, laczna (torebka), nerw.
- `s-okolica-wechowa` – jeden słupek od śluzu po opuszkę · plyn (śluz), m-walcowaty, m-komorka, laczna + gruczol, kosc z otworkami, zwoj (kłębuszek).
- `s-zatoka-i-klebek-szyjny` – rozwidlenie tętnicy szyjnej, zatoka i kłębek z gałązką n. IX · tet (ściana w przekroju), krew, gruczol (kłębek), nerw.
- `s-cialka-czuciowe-z-bliska` – pięć ciałek we wspólnej skali: torebka, wnętrze, włókno · laczna (blaszki), twardowka, nerw, m-komorka.
- `s-czucie-glebokie` – staw w przekroju z mięśniem i ścięgnem, pięć miejsc z czuciem · kosc, gabczasta, chrzastka, plyn, powiez, sciegno, miesien, nerw.
- `s-kubek-smakowy` – jeden kubek w nabłonku · m-nablonek, m-walcowaty (komórki wrzecionowate), jama (otworek), nerw; obok `brodawki-przekroj`.
- `s-skora-dwa-typy` – słupek z włosami i słupek z listewkami i troczkami · `skora({ id, pole })` i nowy wariant z grubą warstwą rogową, sciegno (troczki).
- `s-sutek-przekroj` – przekrój strzałkowy sutka: płaty promieniście, przewody, zatoki, powięź, mięsień · skora, tluszcz, gruczol, przewod, powiez, miesien, gabczasta (żebro).
- `s-wlos-oslonki` – korzeń w poprzek: włos, pochewki, błona szklista, torebka · koncentrycznie wlos, rogowa, m-komorka, szkliste, laczna.
- `s-cykl-wlosa` – trzy stany mieszka obok siebie · wycinek `skora` albo mieszek, wlos, brodawka (laczna + krew).
- `s-paznokiec-przekroj` – palec wzdłuż (i w poprzek) z blaszką, zatoką, wałem · rogowa (blaszka), m-nablonek, skora, tluszcz, kosc.
- `s-paznokiec-z-gory` – blaszka z obłączkiem, wałem, obrąbkiem i dwoma łukami tętniczymi · skora, rogowa (półprzezroczysta), tet.

#### Najsłabsze wizualnie – do przejścia artystycznego

- `s-gruczoly-skory-miejsca`, `s-skora-bruzdy-szwy-kaletki`, `s-linie-napiecia` – same kropki, plamki i kreski na postaci, bez wycinków z rzeźbą.
- `s-przepona-oplucna-otrzewna` – nerwy wyglądają jak białe patyczki położone na przeponie, opłucna to dwa owale.
- `s-nos` – płaskie małżowiny, cienkie nitki, na telefonie bardzo drobne.
- `s-opona-twarda` – pola jako przezroczyste owale, czaszka mała.
- `s-przysadka-sasiedztwo`, `s-zatoka-jamista`, `s-przedmurze-i-torebki`, `s-torebka-somatotopia` – prostokątne wycinki z twardą krawędzią.
- `s-oczodol-przekroj-czolowy`, `s-trabka-sluchowa`, `s-trabka-sluchowa-miesnie` – gęste, schematyczne, trudno odczytać bryłę.
- `s-prazki-kory`, `s-kora-mozdzku-warstwy`, `s-warstwy-kory`, `s-czopki-i-preciki` – blade, płaskie pasy i bloki histologiczne.
- `s-odnoga-mozgu`, `s-skora-naczynia`, `s-soczewka` – płaskie barwne pola, zygzaki albo pierścienie zamiast tkanki.

Poprawione po przeglądzie arkuszy: groty nici w tonach pochodnych w barwie linii (`schematy.css`), ramki w `s-podzial-ukladu-nerwowego` bez nakładania, duże płytki ze spisem (opcja `numery: 1` rodziny „przekroj”) w `s-wstegi`, `s-skrzyzowania-pnia`, `s-drogi-rdzeniowe-krotsze`, `s-narzad-spiralny` bez kreski na brzegu. Źródło na karcie to samo „t. …, s. …” (`kontrola_tekst.mjs` pilnuje).
