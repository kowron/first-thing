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
- Z 198 wstrzymanych schematów zostało **29 „Przekrojów narządu”** – zrobił je autor wyglądu (niżej).
- Nowe podkłady własne (w `plytki/`): móżdżek, podwzgórze i wzgórze, szyszynka, kora, oko (ciało rzęskowe, tęczówka, dołek, czopek i pręcik), soczewka, naskórek, łuk zębowy dolny, jama nosowa, ściana jelita, przysadka w przekroju strzałkowym, dolny kanał kręgowy, rdzeń wzdłuż i ściana kanału środkowego, połowa klatki piersiowej i inne. `skora.js` i `slimak-os.js` mają dodatkowo wariant (wycinek, przekrój położony na boku).

Do sprawdzenia przez kogoś, kto zna anatomię (z wiedzy ogólnej albo orientacyjnie): pola unaczynienia i przebiegi naczyń, punkty w torebce wewnętrznej, granice jąder i zbiorników; pola nerwów opony twardej, zębów, przepony, jamy nosowej i przebieg wszystkich nitek na nowych podkładach; linie napięcia skóry; miejsca gruczołów i bruzd na postaci; części płatów przysadki (tom V w dawnym wydaniu nie był czytany); proporcje na nowych podkładach są przybliżone. Nie zrobione stany dodatkowe: wklinowanie móżdżku, suwak tęczówki, przycisk „zimno” przy włosie; linie napięcia tylko u dorosłego (bez dziecka).

### 29 „Przekrojów narządu” – zrobione (29 z 29)

Rysunki tkanek od zera: oko i powieki, drogi łzowe, ucho, węch, smak, skóra z wytworami, sutek, czucie głębokie, zatoka szyjna. Arkusze: `_robocze/arkusz-tkanki-1.png`, `-2.png`, `-noc.png`. Co z podręcznikiem sprawdzone, a co nie, mówi nagłówek każdego podkładu w `plytki/`.

- **Pakowanie.** Obrazy schematu leżą razem w jednej paczce do ok. 300 KB (`LIMIT_OBRAZOW`), nowa grupa trafia do najlepiej pasującej z sześciu ostatnich paczek, a paczek jest najwyżej 70 (`NAJWIECEJ_OBRAZOW` w `zbuduj.mjs`). Paczkę wczytuje dopiero otwarcie schematu. Całość po Części 1: 324 schematy, 84 pliki (najwyżej 90), ok. 20 MB, po spakowaniu ok. 14 MB.
- **Nowe klocki.** `rdzen/komorki.js` (rzędy komórek, nabłonek, jądra, wypustki; `losuj` daje zawsze ten sam rysunek), tkanki `m-cialo` i `m-jadro`, `zbior: 1` (wiele kształtów w jednej warstwie – setki osobnych warstw malują się minutami), `pasma` z listą linii (cienkie włókna). Na podkładzie: `znaki: [[x, y, 'napis']]`, `ramka: [x0, y0, x1, y1]` (wycinek pokazany obok w powiększeniu).
- **Kilka obrazów obok siebie:** rząd ma wysokość najwyższego, podpis stoi tuż nad swoim obrazem, nazwy lewego idą w lewo, prawego w prawo, niepełny rząd stoi pośrodku.
- **Gęste cienkie pasma (troczki):** każde wąskie pole ma palec szerokości, więc gdy stoją co kilkanaście jednostek, zasłaniają tkankę pod spodem. Dotykane zostawia się dwa–trzy, resztę daje jako samo malowanie.

Nie zrobione z opisów scen: suwaki i odsłanianie palcem (wypełnianie zachyłków, zdejmowanie blaszki paznokcia, cykl włosa krok po kroku) – zamiast nich drugi rysunek obok.

Do sprawdzenia przez kogoś, kto zna anatomię (z wiedzy ogólnej): kształt ciała kolankowatego bocznego, względna grubość warstw opuszki węchowej, kości na przekroju powiek, kształty kosteczek słuchowych, dokładne miejsce rzutu błędnika na piramidę, budowa kłębka szyjnego i sąsiednie nerwy, naczynia w błonie węchowej, łuki tętnicze paznokcia, warstwy ściany oskrzela, wielkość ciałek buławkowatych i kolb, przebieg nerwów oczodołu sprowadzony do jednej płaszczyzny. **Sprzeczność w podręczniku:** stosunek części kostnej do chrzęstnej trąbki u dziecka (t. V, s. 499 a s. 431); narysowane według s. 499, podpis „noworodek”.

#### Najsłabsze wizualnie – stan po dwóch przejściach

Z dwudziestu z pierwszego przeglądu piętnaście przemalowano wcześniej na poziom tkanek; w ostatnim przejściu doszły cztery:

- `s-nos` – ściana boczna i przegroda z brył naszej postaci (`malarz/wnetrze.py`: `nos-boczna`, `nos-przegroda`); nerwy złote, poprowadzone od nowa. Tory nerwów i położenie zwoju – z wiedzy ogólnej na tle prawdziwych kości i małżowin.
- `s-czopki-i-preciki` – własny rysunek (`malarz/pojecia.py`: `fotoreceptory`); te same części i miejsca co przedtem.
- `s-odnoga-mozgu` – pęczki przecięte w poprzek i istota czarna z komórkami (`odnoga-tkanka`); szerokości pasm bez zmian.
- `s-gruczoly-skory-miejsca` – obok postaci przekrój powieki (gruczoły tarczkowe i rzęskowe) i sutek (gruczoły otoczki).

Dwa ostatnie słabe narysowane od nowa:

- `s-skora-bruzdy-szwy-kaletki` – trzy rysunki zamiast plamek na postaci: twarz z profilu i dłoń z prawdziwej skóry naszej postaci z wymodelowanymi bruzdami (`malarz/wnetrze.py`: `twarz-profil`, `dlon-bruzdy`; opcja `bruzdy` w `z_modelu.py`) i przekrój okolicy krzyżowej (`plytki/okolica-krzyzowa.js`). Sprawdzone z opisem, t. V, s. 309–310: kaletki, dołek z więzadłem od ostatniego kręgu guzicznego, gładzizna bez włosów, szew. Z wiedzy ogólnej: przebieg bruzd dłoni, odbytnica, zwieracz, grubość tkanki podskórnej.
- `s-opona-twarda` – podstawa czaszki z polami nerwów zgodnymi z dołami czaszki, po lewej z namiotem móżdżku, po prawej bez (`malarz/opona.py`). Sprawdzone z opisem, t. IV, s. 460; t. V, s. 186, 190, 229, 240: który nerw zaopatruje który dół i namiot. Z wiedzy ogólnej: dokładne granice pól, przebieg gałązek, zatok i tętnicy.

Układ kilku rysunków (`obok`): na wąskim ekranie `ekran_przekroj.js` sam dobiera liczbę w rzędzie i miejsce nazw (`najwiekszy`), na szerokim zmienia `siatka` tylko wtedy, gdy rysunki urosną o co najmniej 20%. Znak „|” w `napis` łamie podpis planszy.

Poprawione po przeglądzie arkuszy: groty nici w tonach pochodnych w barwie linii (`schematy.css`), ramki w `s-podzial-ukladu-nerwowego` bez nakładania, duże płytki ze spisem (opcja `numery: 1` rodziny „przekroj”) w `s-wstegi`, `s-skrzyzowania-pnia`, `s-drogi-rdzeniowe-krotsze`, `s-narzad-spiralny` bez kreski na brzegu. Źródło na karcie to samo „t. …, s. …” (`kontrola_tekst.mjs` pilnuje).
