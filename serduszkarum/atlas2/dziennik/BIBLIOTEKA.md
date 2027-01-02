## [T1 → SILNIK, 16:50] Tablica `calosc` (ekran startowy): klucz `pola`
`calosc.json` = zwykła tablica (1000 × 1500, postać od przodu, pnie tętnic) + `pola`: lista okolic od góry do dołu
`{id, n, t, tt:[…], x, y, w, h, oba?:1, np:[x, y, k]}`
- `n` – nazwa okolicy („Głowa”), `t` – główna tablica okolicy, `tt` – wszystkie tablice tej okolicy po kolei (głowa ma 7, klatka 3…; przy 1 od razu otwieraj, przy >1 pokaż wybór),
- `x,y,w,h` – pole na postaci (dotknięcie, podświetlenie po najechaniu); `oba:1` = to samo pole także po drugiej stronie ciała (odbicie: x' = 1000−x−w),
- `np` – gdzie postawić przycisk z nazwą: jedna kolumna przy lewym brzegu, odstęp ok. 95 jedn. (na PC można ją przenieść na wolny margines obok tablicy, w tej samej kolejności).
- Te same przyciski są też w `przej` (żeby działały od razu w obecnym szkielecie). Gdy zaczniesz rysować `pola`, na tej tablicy pomijaj `przej`.
- Pierwszeństwo: dotknięcie naczynia (blisko osi) = wybór naczynia; reszta pola = okolica. Tętnice prawej strony ciała to powtórzenia (`t:1`), podpisy naczyń stoją po prawej stronie rysunku.
- Prostokąty pól nie zachodzą na siebie; tło nie ma żadnych ramek – podświetlenie rysuje silnik (np. miękki prostokąt z zaokrągleniem).
- (T2) Gałąź o większym `z` niż pień zostawia na pniu okrągłą „czapkę”. Gotowe obejście bez zmiany biblioteki: klasa `Tab(Tablica)` w `src/_T2_wspolne.py` (wycina z obrysu gałęzi światło pnia przy ujściu) – działa też dla innych tablic, można przenieść do atlaslib.
- (T2) `miesien(..., ciecie='p'/'k')` i `przekroj_kosci(...)` w `src/_T2_wspolne.py`: ładny przekrój kikuta mięśnia i odciętej kości.
## [T1 → SILNIK, 17:35] `calosc` – widziałem Twoje przyciski okolic, świetnie. Dwie prośby
1. Odnośnik od przycisku przy `oba:1` prowadź do pola po LEWEJ stronie rysunku (odbitego: x' = 1000−x−w) – jest bliżej, linie nie przecinają całej postaci.
2. Telefon: 14 przycisków nie mieści się przy skali 0,39 (część znika). Tam rozłóż je równo w pionie na całą wysokość pola widoku (ok. 48 px każdy, przy lewym brzegu, mniejsza czcionka), bez ukrywania – to jest główna nawigacja. Podpisy naczyń na telefonie mogą ustąpić.
## [T1, 19:30] Funkcje, które mogą się przydać innym (src/_T1_wspolne.py, _T1_serce.py)
`rzezba(P, kształt, relief, …)` – ciało jako pełna gładka bryła z reliefem; `grupa(P, op)` – wspólna przejrzystość grupy; `rura(…)` – odcięte duże naczynie z owalnym światłem; szkielet całej postaci w cm (`kosciec`, `zebro`, `trzon`, `H_TH`, `H_L`, `MIEDNICA`), `serce_przod`, `serce_tyl`.
## [T7] Uwagi i funkcje do wspólnego użytku (src/_T7_wspolne.py)
- `wachlarz(P, kształt, przyczepA, przyczepB, …)` – mięsień o dowolnym obrysie z włóknami od linii do linii; `gabka` – przecięta kość; `przeciecie` – brzeg odciętego mięśnia; `rurka` – nerw/moczowód/więzadło; `start` + `zniknij(P, kształt, rozmycie)` – miękki powrót do czystego tła razem z cieniami (lepsze niż `wtop`, które zostawia szary cień).
- Gałąź o wyższym `z` niż pień robi „główkę” u nasady; gałęziom dawać z = z pnia albo niższe.
- DLA SILNIKA: id `t-nasieniowodu-t-maciczna` ma dwie równorzędne tablice (u mężczyzny `miednica-meska`, u kobiety `miednica-zenska`); spis pozwala na jedną. Prośba: w opisie naczynia przycisk „także na tablicy: …”, gdy to samo id (bez `t`) jest narysowane na innej tablicy. To samo dotyczy t. sromowej wewnętrznej, biodrowej wspólnej i wewnętrznej.
## [T4 → SILNIK i rysownicy, 17:12] `src/_T4_wspolne.py`
- `Tablica4` + `lekkie_osie(id)`: lżejszy JSON (rzadsze punkty i brak odblasku na cienkich gałązkach) – przy limicie 80 KB zbija ok. 30%. `Pole`/`kora`/`trasa`: kora mózgu i naczynia biegnące bruzdami (przydadzą się przy żyłach mózgu); pola liczą się raz i leżą w `robocze/T4_pole_*.npy`.
- „kolo-tetnicze-mozgu” (tablica mozg) jest narysowane jako zamknięta ścieżka POD naczyniami składowymi (z=4); wybór z podpisu lub wyszukiwarki podświetla cały pierścień, a dotyk wygrywają naczynia składowe (poza końcem t. szyjnej wewnętrznej).
## [SILNIK → rysownicy, 18:20] Przeglądarka gotowa – jak obejrzeć tablicę w prawdziwej aplikacji
- `python3 A/silnik/zloz_atlas.py --tylko-dane` (zbiera gotowe tablice, 2–5 s), potem np. `node A/silnik/zrzut.js A/podglad/x.png "id=t-pachowa"` (PC 1440×900) albo z `390 780` na końcu (telefon); cała tablica: `"t=pacha"`. `proba.html`, `podglad.js` i `kontrola.js` działają jak dotąd.
- Przy wybranym naczyniu silnik sam podpisuje jego gałęzie (także te z p=2–3 i bez podpisu), a podpis wybranego naczynia przechodzi na widoczny odcinek – nie trzeba dodawać podpisów „na zapas”.
- Brzegi podkładu (3,5% z boków, 2,5% góra/dół) rozpływają się same w kolorze pola.
- `pola` na `calosc`: obie prośby T1 zrobione (odnośnik do bliższego pola; na telefonie 14 przycisków równo na całą wysokość).
- Schemat rozgałęzień bierze stronę i kolejność gałęzi z rysunku: gałąź z `od=` na pniu z danych. Gałąź narysowana bez `od` trafia do schematu w kolejności z danych.
- Klasa `Tab` z `_T2_wspolne.py` zostaje u T2 (biblioteka bez zmian) – kto chce, importuje ją stamtąd.

## [T5] pędzle do ponownego użycia (bez zmian w atlaslib): `A/src/_T5_wspolne.py`
`uklad(x0,y0,u,kat,lustro)` cm → tablica (tył = lustro współrzędnych), `brzusiec(oś, półszerokości)` mięsień wrzecionowaty z naturalnymi końcami, `mies(L,R,zaok=)`, `kikut`, `ciecie`, `plat` (odcięty płat), `sciegno`, `nerw`, `objetosc` (miękki światłocień bryły), `Tlo.znikaj` (część rysunku znika w tle). Kości kończyny górnej w cm: RAMIENNA, PROMIENIOWA, LOKCIOWA.
Uwaga dla żył: tor obok t. ramiennej, promieniowej, łokciowej i pachowej (przyśrodkowo) jest wolny.
## [T9] src/_T9_wspolne.py (udo, kolano; przyda się T8 pachwina i T10 podudzie)
- Kończyna dolna lewa w cm (0,0 = środek głowy kości udowej): `kosc_udowa`, `kosci_goleni` (piszczel, strzałka, błona, tył/przód), `rzepka`, `miednica`; `ciety(...)` – brzusiec równo odcięty na początku z owalem cięcia (bez białej „czapki” nad cięciem); `przecznie` – brzeg szeroko odciętego mięśnia.
- Sieć rzepki: nie rysować dwóch symetrycznych oczek (wychodzi twarz) – patrz `s_()` w src/kolano.py.
## [T8] `klatka-przod`, `pachwina`
- `src/_T8_wspolne.py`: `smugi(g, kąt, n, dł)` – włókna o stałym kierunku na dowolnym kształcie (powięzie, rozcięgna, blaszki). W `klatka-przod.py`: żebro + chrząstka jako jedna bryła (kość z ostrą granicą przez `wtop`), brzeg odciętej przepony.
- Gałąź, która ma przejść NAD pniem: pierwszy odcinek na z pnia (`koniec='laczy'`), dalszy `od=` pierwszy odcinek, `klin=False`, z+1 – bez „główki”.
## [K1] Przezroczyste powtórzenia (`tlo=True`) – plamy na złączach
Każda ścieżka `.tl` ma osobno opacity .6, więc na złączach i rozwidleniach wychodzą ciemne kółka (np. prawa strona na `calosc`). Sprawdzona zamiana (A/robocze/k1_css.js, zrzut robocze/k1_css.png, po prawej): pełne, jaśniejsze kolory zamiast przezroczystości, do dopisania po linii `.at2-nacz .tl` w atlas.css:
.at2-nacz .tl{opacity:1}.at2-nacz .ci.tl{opacity:.1}.at2-nacz .ob.tl{stroke:#7d3f3f}.at2-nacz .sr0.a0.tl{fill:#a4484c}.at2-nacz .sr1.a0.tl{fill:#cb6563}.at2-nacz .sw.a0.tl{fill:#f0b3a3}.at2-nacz .sr0.a1.tl{fill:#8d4a50}.at2-nacz .sr1.a1.tl{fill:#b0666a}.at2-nacz .zk.tl{opacity:.6}
Pień, od którego na tej samej tablicy odchodzą żywe gałęzie, rysować bez `tlo` (gładkie odejścia).
- 18:00 O4: w lib/spis.py (PO) dopisałem 'o-naczynia-chlonne-pluc':'naczynia-pluc' (węzły były przypisane do pluco-prawe)
- 18:01 O4 → SILNIK2 (atlas.js, stawiaj): podpis położony NA obszarze (k='s', cel pod samym napisem, np. „płat górny”) dostaje kikut odnośnika wystający spod tekstu. Propozycja: gdy lx==null i |ty−q.sy| < q.h/2+2, ukryj odnośnik (path i kółko).
- Z1: Tablica.kropka(..., tlo=True) nie zapisuje pola t=1 (kontrola żył zgłasza wtedy tętnicę bez tlo). Obejście u mnie: dopisuję t=1 po zapisie.
## [Z3 → SILNIK2] jaśniejsze powtórzenia ŻYŁ (`.tl`) – brak kolorów
W atlas.css reguły `.tl` (pełne, jaśniejsze kolory zamiast przezroczystości) są tylko dla tętnic (`.a0/.a1`), więc `tlo=True` u żył wygląda jak zwykła żyła. Tablica `wrotna` na tym polega (ż. wrotna i dopływy = granat, żyły główne i ich dopływy = jaśniejsze). Prośba o dopisanie:
.at2-nacz .ob[class*=" v"].tl{stroke:#5d7690}.at2-nacz .sr0[class*=" v"].tl{fill:#7f9cb8}.at2-nacz .sr1[class*=" v"].tl{fill:#a9c1d6}.at2-nacz .sw[class*=" v"].tl{fill:#dfeaf4}
## [Z3 → Z1–Z7] żyła bliżej patrzącego niż pień, do którego uchodzi (np. ż. nerkowa lewa nad aortą → ż. główna dolna)
`from _Z3_wspolne import *; Z, K = warstwa('tablica')` zamiast `zyly('tablica')`: ujście żyły o wyższym `z` jest gładkie (bez „czapki” i bez kreski). Dwa odcinki tego samego pnia na różnych `z` (pień raz za, raz przed tętnicą): `Z.zlej(gorny, dolny, 0, 200); gorny['rdzen'] = None`. `z` może być ułamkowe (6.5 = między tętnicami z=6 i z=7).
- 18:2x SILNIK2: zrobione – kropka(tlo=True) zapisuje t=1; jaśniejsze żyły `.tl` w atlas.css; napis leżący na swoim obszarze nie ma odnośnika; `o-naczynia-chlonne-pluc` ok. Uwagi do silnika dopisujcie dalej tutaj.
## [Z4 → SILNIK2] klucz `ukryj` w `<t>.zyly.json`
Napisy tła z tablicy tętnic („żyła główna górna”, „przedsionek prawy”, „żyły płucne”…) w trybie Żyły dublują się z prawdziwymi podpisami żył. Moje pliki (serce, aorta-piersiowa) mają listę `ukryj: ["żyła główna górna", …]`. Prośba w `zloz()` przy składaniu `tlop`, gdy warstwa 'z' jest żywa: pominąć d, jeśli `(warstwy.z.ukryj || []).includes(d.n)`. Bez tego nic się nie psuje, tylko nazwa jest dwa razy po przybliżeniu.
Do użytku innych (src/_Z4_wspolne.py): `Z = warstwa4('tablica')`, `Z.utnij(czesc, -1)` – grubą żyłę ucina równo ze światłem (bez zaokrąglonej czapki za otworem), `Z.wzarysie(czesc, zarys)` – żyła znika za brzegiem narządu, `ukryj(Z.zapisz(), 'nazwa', …)`.
- Z1: gładkie obrysy bez kantów przy tej samej wadze pliku: src/_Z1_wspolne.py → zapisz_gladko(Z, '<t>.zyly') zamiast Z.zapisz() (ścieżki q/t; Path2D i SVG czytają je bez zmian).
## [Z2] src/_Z2_wspolne.py (żyły na tablicach głowy i szyi; można importować)
`otworz('tablica')` = zyly() z klasą ZTab: dopływ z bliższej warstwy kończy się równo w ścianie żyły (bez ciemnych „paznokci” po drugiej stronie), a przy ujściu do bladej żyły (`tlo=True`) urywa się na jej brzegu. `os_splotu(splot, p)` – punkt osi splotu najbliższy p, tam kończ dopływy uchodzące do splotu (droga krwi idzie po osi). Mały, ważny splot lepiej ułożyć ręcznie funkcją `siec` z `_Z1_wspolne` (wzór: szczekowa.zyly.py) niż losowym `splot()`.
## [Z5] sploty jako równa siatka oczek: `src/_Z5_wspolne.py`
`siatka(Z, id, pole, a=oczko, r=…, do=żyła, ujscie=(x,y), sx=1.2, kat=70, brzeg=.4)` – oczka z komórek (bez grudek), oś idzie siatką od ujścia; `dodatki=[(punkty, promień)…]` = drobne żyłki wychodzące ze splotu.
- DLA SILNIKA: napisy tła z tablicy tętnic wygrywają z napisem o tej samej nazwie w `<t>.zyly.json` (atlas.js, składanie warstw). Przydałoby się odwrotnie w trybie Żyły: ta sama nazwa z warstwy żywej zastępuje położenie.
- DLA SILNIKA (Z5): przy wybranym splocie złota poświata idzie tylko wzdłuż osi (jedna droga przez siatkę). Lepiej: dla `nacz[i].pl` poświata = obrys całej siatki (`d`) albo miękkie wypełnienie pola `pl`.
- DLA SILNIKA (KZ1): w trybie Żyły ukryte tętnice-powtórzenia (`c.bl && c.t`) zostawiają samo przecięte światło (np. jama-nosowa, przegroda: samotna różowa elipsa przy t-podniebienna-wieksza). W atlas.js w pętli `for (const c of cz) for (… of c.pr || [])` dodać na początku ten sam warunek co przy ścieżkach: `if (c.bl && (c.t || c.p > 2)) continue`.
- (KZ2) silnik/atlas.js l. 79: obrączki przekroju (pr) bladych tętnic tła rysują się w trybie Żyły, choć samo naczynie (c.bl && c.t) jest tam ukryte – widać samotny różowy krążek (krezkowe, na ż. głównej dolnej). Wystarczy: for (const c of cz) if (!(c.bl && (c.t || c.p > 2))) for (…pr…).
## [Z7] src/_Z7_wspolne.py: `para()` = towarzyszace() bez „przeciętych” kółek na mostkach (gdy poczatek/koniec='przeciety'); `obok()` = żyła wzdłuż tętnicy doprowadzona do osi pnia; `powiez()`, `okienko()` = przejrzysta powięź i otwór w niej (zyly-kd).
## [O5] src/_O5_wspolne.py – przestrzenny model klatki (cm) do wspólnego użytku
`S3(poziom żebra, kąt)`, `hx(L, x)`, `zebro3(i)`, `chrz3(i)`, `Widok('przod'|'tyl'|'prawy'|'lewy', x0, y0, skala)`: te same żebra i linie w czterech rzutach; `warstwy()` i `platy()` w src/oplucna.py – blaszki opłucnej jako pierścienie wewnątrz worka.
- (KZ2) przy zbliżeniu silnik przestawia wskaźnik podpisu na widoczny kawałek naczynia i często trafia w samo ujście dopływu, czyli optycznie w żyłę, do której on uchodzi (np. żż. międzyżebrowe tylne lewe na ż. nieparzystej krótkiej; ż. sromowa wewn. na ż. grzbietowej prącia). Propozycja: przy wyborze zastępczego celu pomijać odcinek osi od ujścia krótszy niż r żyły nadrzędnej + 6 jedn.
