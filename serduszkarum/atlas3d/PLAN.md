# Atlas tętnic 3D („Duży człowiek”) – plan i kontrakt
T3 = /tmp/claude-0/s/560123589124/scratchpad/t3d · A = …/scratchpad/atlas56 (gotowy atlas 2D: tablice, app.js, styl) · R = /home/user/first-thing/serduszkarum (dane; tylko do czytania) · S = …/scratchpad

## Czego chce użytkownik (student 1. roku medycyny, telefon i komputer) – jego słowa
„dupy ten projekt nie urywa, przynajmniej jest przejrzyste, zrób to lepsze, dużo lepsze … masz przynajmniej narysowanego już dużego kolegę … chciałbym, żeby była ta zajebista funkcja, że jak dużego chłopka przybliżam, to płynnie mi się pokazują nowe tętnice, najlepiej gdybym mógł go jeszcze obracać, a po kliknięciu w tętnicę pokazywał się schemat jej odgałęzień oraz schemat odgałęzień tętnicy, od której odchodzi … to ma być odjechany projekt marszałków i generałów … używaj trochę tego, co już jest zrobione”. „Tam, gdzie tętnic nie ma [w bazie 3D], a są w Bochenku, to twoje zadanie jest je interaktywnie dorysować.”
Czyli: JEDEN duży człowiek w 3D na cały ekran. Obracasz, przybliżasz, a im bliżej, tym więcej tętnic płynnie wyrasta z pni. Klik w tętnicę = lot kamery, podświetlenie, droga krwi od serca i DWA schematy naraz (jej gałęzie; gałęzie naczynia, od którego odchodzi, z nią zaznaczoną). Przejrzystość zostaje zaletą nr 1. Poziom: najlepsze płatne atlasy 3D, ale ładniejsze i lżejsze.

## Zasady
- Treść (nazwy, przebiegi, gałęzie, opisy, strony) 100% według Bochenka: dane R/data/mapa_tetnic.json, tekst książki S/brz56/zrodla/tekst/t5_sNNN.txt (NNN = strona, 160–545). Ciało i część tętnic: baza BodyParts3D (CC BY 4.0; na stronie podpis: „BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International” z odsyłaczem do licencji). Tam, gdzie baza przeczy Bochenkowi, wygrywa Bochenek.
- Nie kopiować tekstu książki do plików. Żadnych stworków i twarzy z przedmiotów (zwykły człowiek/czaszka to normalna anatomia).
- Tylko swoje pliki w T3. Bez gita, publikacji, wysyłania czegokolwiek na zewnątrz, bez uruchamiania innych agentów. Kod czytelny, bez zewnętrznych usług. Dziennik T3/dziennik/<ZLECENIE>.md po każdym kroku (limit może przerwać pracę; jeśli dziennik już istnieje – przejmij pracę).
- Maszyna: 4 rdzenie, do 5 osób naraz. Jedno ciężkie polecenie naraz, polecenia ≤ ok. 1 min (dziel). Renderowanie jest programowe (SwiftShader): do oglądania używaj lekkich siatek i jednego zrzutu z kilkoma widokami.
- Zakres teraz: TYLKO TĘTNICE. Żyły i układ oddechowy zostają w atlasie 2D (przełącznik układu otwiera tamten).

## Układ współrzędnych i narzędzia
mm; **x+ = LEWA strona ciała**, y− = PRZÓD, z = góra (stopy −78, czubek głowy 1641). Kończyny w bazie są dokładnie lustrzane (x→−x), narządy nie.
- `lib/baza.py`: `szukaj('regex')`, `siatka(nazwa|pojęcie|'re:…')`, `Pow([...]).najblizej/promien/odleglosc`, `krzywa`, `rowno`, `rura`. Nazwy angielskie; 2234 siatki: wszystkie kości, chrząstki, mięśnie, narządy, mózgowie z zakrętami, oko, skóra, żyły, 639 siatek tętnic. Bez narządów żeńskich.
- `lib/tetnice.py`: `os_z_siatki` (oś + promienie z siatki rury), klasa `Region` (dodaj / z_bazy / zapisz), `po_powierzchni`, `sklej` (lustro, dociąganie początków do osi rodzica), `sprawdz`. Drzewo danych: słownik `TT[id]` (n, la, od, u, i, s, zesp…).
- `lib/pokaz.py`: podgląd PNG kilku widoków (`python3 lib/pokaz.py -h`, przykład w nagłówku).
- `przydzial.json`: region → id, które region musi narysować.

## Dane tętnic (robią regiony; czyta silnik)
`tetnice/<region>.json` (pisze klasa Region) → `python3 lib/tetnice.py sklej` → **`dane3d.json`** = `{v:1, e:[{i:id, s:'L'|'P'|'S', cz?, od?:[nr egzemplarza rodzica, ułamek 0–1 jego długości], dl:mm, os:[int… = mm·20], r:[int… = mm·50], …dodatki}]}`. Pierwszy punkt osi leży na osi rodzica. Kilka naczyń jednego id (np. tt. międzyżebrowe tylne) = kilka egzemplarzy z `cz`. Dodatki dopuszczalne: `w_kosci:true` (biegnie w kanale kostnym), `plec:'k'|'m'` (tylko u kobiety / tylko u mężczyzny), `p:1–4` (ważność: 1 widać od razu na całym człowieku … 4 dopiero z bliska; domyślnie liczy silnik z promienia i głębokości w drzewie), `widok:[azymut,wysokość]` (najlepszy kierunek patrzenia; azymut 0 = od przodu, 90 = od lewej strony ciała, 180 = od tyłu).

## Ciało (robi CIAŁO; czyta silnik)
`cialo/wyjscie/<paczka>.json` + dekoder `cialo/dekoder.js` (moduł ES, bez zależności): `await rozpakuj(json)` → `{n, poz:Float32Array(3n, mm), nor:Int8Array|Float32Array(3n), ao:Uint8Array(n), idx:Uint32Array, obiekty:[{id, n:'kość udowa', la, g:'kosc'|'chrzastka'|'miesien'|'sciegno'|'narzad'|'mozg'|'oko'|'skora'|'zyla'|'zenskie', mat:'…', str:'L'|'P'|'S', t:[pierwszy indeks, liczba indeksów], w:[pierwszy wierzchołek, liczba], b:[x,y,z,promień], gleb:0–3 (głębokość warstwy: 0 najpłycej)}]}`. W pliku: JSON z polem base64(gzip(binaria)); w przeglądarce `DecompressionStream('gzip')`. **Żadnych plików .bin/.glb/.wasm** (hosting może ich nie przepuścić) – tylko .json/.js/.webp. Paczki: `podstawa` (szkielet, skóra-duch, serce i główne narządy; ≤ 1,6 MB, wczytuje się pierwsza), potem doczytywane: `miesnie-kg`, `miesnie-kd`, `miesnie-tulow`, `miesnie-glowa`, `narzady`, `mozg` (z okiem), `zenskie`. Razem ≤ 9 MB, ≤ ok. 700 tys. trójkątów łącznie, podstawa ≤ 260 tys. Lista paczek: `cialo/wyjscie/spis.json`.

## Silnik (robi SILNIK) – `silnik/atlas3d.js` (moduł ES, three.js spakowany przez esbuild do `silnik/wyjscie/atlas3d.js`, format iife, globalnie `Atlas3D`)
```
const a = await Atlas3D.otworz(el, {dane, cialo:'ścieżka/', drzewo /*TT-podobne*/, nazwa:(id,str)=>tekst podpisu, motyw:'noc'|'dzien', na:{wybor(id,str,skad), najazd(id,str), kamera(stan), widoczne(lista), gotowe(paczka), blad(e)}})
a.wybierz(id|null,{str,lot=true})   a.leć(ids|region|'calosc',{czas})   a.widok('przod'|'tyl'|'lewy'|'prawy'|'gora'|'dol')   a.obroc(dAz,dEl)   a.przybliz(k)
a.warstwy({skora,miesnie,kosci,narzady: 0–1})   a.glebokosc(0–1) /* zdejmowanie warstw od skóry w głąb */   a.podswietl([ids]|null)   a.podpisy(true|false|'numerki')
a.zakryj(fn|null) /* sprawdzian: fn(id)→true = nazwa „?” */   a.rozwin(true|false) /* wszystkie naczynia bez względu na przybliżenie */   a.plec('m'|'k')   a.motyw(m)   a.margines({prawy,dol,lewy,gora}) /* panel zasłania część ekranu – kadruj w reszcie */
a.widoczne() → [{id,str,x,y}]   a.stan() / a.ustaw(stan)   a.rozklad(id|null) /* „rozłóż na schemat”: wybrana tętnica i jej gałęzie płynnie prostują się w płaski schemat przed przyciemnionym ciałem i wracają */   a.rozmiar()   a.zamknij()
```
Egzemplarz = para (id, str). Prawa strona ma te same id co lewa (`str:'P'`), wyjątki: t-podobojczykowa-prawa, t-szyjna-wspolna-prawa, pien-ramienno-glowowy. Droga krwi prawej strony idzie przez nie.

## Panel i schematy (robi PANEL) – `silnik/app3d.js`, `silnik/app3d.css`
Cały interfejs wokół silnika; do czasu gotowego silnika pracuje na atrapie o tym samym API (`silnik/atrapa.js`). Rejestracja i dane tak jak w A/silnik/app.js + osadzenie.js + zloz_atlas.py (nazwy, łacina, angielski FIPAT z oznaczeniem własnych, opisy, zespolenia, strony, wyszukiwarka, sprawdzian, numerki, stan `naczyniarum:mapa-tetnic:*`, przełącznik Tętnice/Żyły/Oddechowy/Wszystko – trzy ostatnie otwierają istniejący atlas 2D; przycisk „Rycina” przy tętnicy otwiera jej tablicę 2D).

## Wygląd
Dwa motywy: „noc” (domyślny w atlasie: ciepła, głęboka ciemność – nie granat z neonem; ciało jak rzeźba w dobrym świetle, tętnice żywe, krwiste, z połyskiem) i „dzień” (kremowe tło Serduszkarum, kolory z A/silnik/atlas.css). Kości: kość słoniowa z cieniem w zagłębieniach; mięśnie: przygaszone wino z delikatnym włóknem; skóra: szklista otoczka (blask na krawędziach), która znika przy zbliżaniu. Napisy: te same kroje co w A/silnik (Plus Jakarta Sans / Fraunces ze strony). Ruch: miękki, z bezwładnością, 60 kl./s na komputerze, płynnie na telefonie; **bez pracy w bezczynności** (rysowanie tylko, gdy coś się zmienia; impuls krwi trwa kilka sekund po wyborze i gaśnie). `prefers-reduced-motion` = bez lotów i pulsu.

## Plansze (życzenie użytkownika, 22:20: „dla ułatwienia oglądania plansze też mają być, natomiast zamiast 28 np. 8 różnych”)
Obok dużego człowieka jest przycisk **„Plansze”** – 8 gotowych, pięknie skomponowanych widoków do spokojnego oglądania i powtórki. Zastępują w układzie Tętnice dawne 28 tablic 2D (te zostają tylko jako wyjście awaryjne bez WebGL i w układach Żyły/Oddechowy/Wszystko; przycisk „Rycina” przy tętnicy zmienia się w „Plansza” i otwiera właściwą z ośmiu z tą tętnicą zaznaczoną).
1 Głowa i szyja (t. szyjna zewnętrzna, szczękowa) · 2 Mózgowie i oko (szyjna wewnętrzna, oczna, koło tętnicze, kręgowa) · 3 Serce i klatka piersiowa · 4 Brzuch (pień trzewny, krezkowe, nerkowe) · 5 Miednica i krocze (♀/♂) · 6 Kończyna górna · 7 Kończyna dolna · 8 Ręka i stopa.
Plansza = ujęcie główne + 1–3 mniejsze ujęcia obok (np. od przodu, od tyłu, zbliżenie, narząd odsłonięty), z dobranym kierunkiem, warstwami (co widać z mięśni, kości, narządów), pełnym kompletem podpisów i tytułem; wszystko z tego samego modelu 3D i w tym samym stylu. Każda tętnica i podpis klikalne: wybór zaznacza ją we wszystkich ujęciach i daje „Pokaż na człowieku” (płynny powrót do 3D) oraz oba schematy. Działają Numerki, Sprawdź się, ŁAC/ANG, noc/dzień, telefon (ujęcia jedno pod drugim lub przesuwane w bok). Wejście: ekran z ośmioma miniaturami.
Kod: osobny moduł `silnik/plansze3d.js` + `plansze3d.css` (zlecenie PLANSZE); SKŁADANIE podpina go w panelu.

## ZASADA UŻYTKOWNIKA (22:26): każda tętnica wymieniona w wymieniance MUSI być narysowana
Sprawdzian: `python3 spr_wym.py` (karty wymienianki ↔ drzewo ↔ narysowane). Przed publikacją ma nie być ani jednej brakującej. Stan z 22:27: 173 narysowane, 13 czeka na region miednica, a tych nie ma jeszcze ani w danych, ani na rysunku – trzeba dodać węzły (nazwa i łacina jak na karcie, opis i strony z Bochenka) i narysować:
| karta | do dodania (proponowane id) | kto |
|---|---|---|
| Pień płucny (s. 238–239) | pien-plucny, t-plucna-prawa, t-plucna-lewa (osobny korzeń: z komory prawej; krew odtlenowana – kolor niebieski, nie czerwony) | KONTROLA-2 |
| T. ramienna | t-ramienna--gg-miesniowe | KONTROLA-2 |
| T. tarczowa górna (s. 286–287) | t-tarczowa-gorna--gg-gruczolowe (przednia, tylna, boczna; dziś narysowane jako dodatkowe cz samej tętnicy – przepisać na to id) | KONTROLA-1 |
| T. nerkowa (s. 369–370) | t-nerkowa--gg-moczowodowe, t-nerkowa--gg-torebki-tluszczowej | KONTROLA-3 |
| T. krzyżowa pośrodkowa (s. 390) | t-krzyzowa-posrodkowa--gg-krzyzowe | miednica |
| T. podkolanowa (s. 432–436) | t-podkolanowa--gg-miesniowe-gorne | KONTROLA-3 |
| Łuk podeszwowy (s. 449–453) | luk-podeszwowy--gg-tylne | KONTROLA-3 |

## Układy (życzenie użytkownika, 22:43)
„Układy na człowieku muszą się dawać włączać osobno, a nie wszystkie na raz, bo wszystkie to nieważne co, będzie rozpiździel.” Przełącznik na człowieku: **Tętnice / Żyły / Oddechowy – zawsze jeden naraz**, bez „Wszystko”. Zmiana układu zostawia kamerę, a poprzedni układ chowa się płynnie. Dziś (do ok. 0:45) publikujemy tętnice, potem żyły na tym samym człowieku, potem układ oddechowy. Silnik i panel mają więc być przygotowane na kilka układów: osobne pliki danych (`dane3d.json` tętnice, `dane3d_zyly.json`, `dane3d_odd.json`) i drzewa, wczytywane dopiero po włączeniu układu; dopóki układu nie ma w 3D, jego przycisk otwiera atlas 2D tego układu. Tryb „Wszystko” znika z przełącznika w 3D.
Nowe węzły tętnic są już w R/data/mapa_tetnic.json i w przydzial.json (9 z listy braków wymienianki + pień płucny; tętnice płucne: krew odtlenowana, kolor niebieskofioletowy).
