# POK-grube – raport (23.12, 12:25 UTC)
**116/116 pozycji z miejscem na modelu, 74,9 tys. trójkątów (na całej postaci ≤ 12 tys.), paczki 82 + ok. 270 KB, dane 131 KB.** Łacina Brzuszka (jelito ślepe i okrężnica, odbytnica, preparat „Jelito grube”): 63 z 68; brakujące 5 wpisów to 4 twory otrzewnej, które rysuje region otrzewna.
## Pliki
- Drzewo `pok_dane/grube.json` ← `python3 pok_src/grube_drzewo.py` (sprawdza id naczyń, Łacinę, angielski z FIPAT).
- Geometria `pok/grube.json`, `cialo/wyjscie/pok-grube.json` (całe części, taśmy, przyczepki), `pok-grube-2.json` (reszta), `pok/tor_grube.json` ← `python3 pok_src/grube.py` (ok. 8 s). Moduły: gr_os (oś; `--od-nowa` liczy ją od zera z `cache/pok_gr_os.npz` i `cache/pok_zol_petle.npz`), gr_cewa (powierzchnia: taśmy, wypuklenia, fałdy), gr_wnetrza, gr_odbyt, gr_reszta (łatki, krezki, położenia wyrostka, wycinki, sceny).
- Oglądanie: `bash cache/gr_gal.sh KAT pc noc [id…]`, `python3 cache/gr_ark.py KAT wynik.jpg kolumny szerokość [id bez p-…]`; styk naczyń ze ścianą: `python3 cache/gr_spr.py`.
## Lista kontrolna (struktura – strona – jest)
- **Jelito ślepe** 269–273: całe, dno, wnętrze (ryc. 179), zastawka okrężnicy z wargą górną i dolną, wędzidełkiem przednim i tylnym, ujściem i zwieraczem (przekrój jak w dolnej części ryc. 179), krezka jelita ślepego – jest.
- **Wyrostek** 273–275: cały, ujście, zastawka, krezeczka, tętnica, punkty McBurneya i Lanza, pięć położeń, przekrój (ryc. 182) z pięcioma warstwami i migdałkiem jelitowym – jest.
- **Okrężnica** 277–286: trzy taśmy, wypuklenia, wcięcia i fałdy półksiężycowate, przyczepki sieciowe (jeden rząd na poprzecznej, dwa na pozostałych), wnętrze (ryc. 184), ściana (ryc. 185), część wstępująca, zgięcia prawe i lewe, poprzeczna z częścią ustaloną i ruchomą, krezką i jej nasadą, granicą unaczynienia 2/3–1/3, zstępująca, esowata z ramionami, odcinkiem bez krezki, krezką i zygzakowatą nasadą – jest.
- **Odbytnica** 287–298: część miedniczna, bańka, zgięcie krzyżowe, wygięcia boczne, trzy fałdy poprzeczne (Kohlrauscha po prawej), zwieracz trzeci; część kroczowa, zgięcie kroczowe, pas fałdów, słupy, zatoki, fałdziki, kieszonki Morgagniego, linia zazębiona, pas pośredni, pierścień, pas skórny, gruczoły i fałdy kołoodbytowe, odbyt, karb; warstwa podłużna z dwoma pasmami, okrężna, zwieracz wewnętrzny i zewnętrzny (trzy części, t. IV 403), mm. odbytniczo-guziczny, -pęcherzowy, -cewkowy, dźwigacz odbytu; sploty żylne z kłębkami; granica otrzewnej, przegrody, powięź śródmiedniczna, trójkąt odbytniczo-pęcherzowy, dół kulszowo-odbytniczy – jest.
- **Otrzewna** (inny region, id w USTALENIA.md): więzadła przeponowo-okrężnicze i wątrobno-okrężnicze, zachyłki przy jelicie ślepym, międzyesowaty i przyodbytnicze, zagłębienia odbytniczo-pęcherzowe i -maciczne.
- **Celowo pominięte (zakres, pkt 4 briefu):** nabłonki, gruczoły Lieberkühna, grudki okrężnicy, węzły chłonne, nerwy i sploty nerwowe, rozwój (ryc. 190), wady, odmiany kształtu jelita ślepego (ryc. 180), przebiegu okrężnicy poprzecznej (V, W, pętla małpiatek) i esicy (ryc. 187), krezki okrężnicy wstępującej i zstępującej, szóste położenie wyrostka (tego nie ma w notatkach).
## Różnice modelu względem Bochenka
- Jelito grube ma w osi ok. 86 cm (książka 120–150): okrężnica poprzeczna 24 cm (50–60), esica 23 cm (40), wstępująca 11,5 cm (15–20), odbytnica 11 cm (15–18) – tyle mieści się w jamie brzusznej modelu przy naturalnej grubości i obok pętli jelita cienkiego. Średnica ok. 3,5–4,5 cm (książka 5–8 w rozkurczu).
- Fałdy odbytnicy leżą na wysokościach z książki pomniejszonych w proporcji długości modelu.
- Najniższy punkt okrężnicy poprzecznej leży ok. 4 cm nad pępkiem (książka: w okolicy pępka) – niżej są pętle jelita czczego i końce naczyń atlasu.
- Model otwarty odbytnicy ma szerszy kanał odbytowy niż bryła zamknięta, żeby było widać słupy i zatoki; oba wycinki ściany powiększone ok. 5×.
- Punkt Lanza: Bochenek (s. 273) odsyła do t. II s. 90, którego nie ma w źródłach. Położenie (1/3 linii między kolcami od prawej) jest z ogólnej wiedzy – do sprawdzenia albo usunięcia (`p-punkt-lanza`).
- Końcówki tt./żż. okrężnicy esowatej kończą się zwykle 3–8 mm przed nową esicą, a 9 z 24 gałązek t. okrężniczej lewej i 12 z 24 gałązek ż. okrężniczej lewej więcej niż 3 mm przed ścianą okrężnicy – do dociągnięcia w zleceniu NACZYNIA.
- Dolny koniec śledziony z bazy zachodzi na zgięcie lewe do ok. 1 cm.
## Dobre sceny do plansz
`p-jelito-grube`, `p-okreznica-cechy`, `p-slepe-wnetrze`, `p-zastawka-okreznicy`, `p-zwieracz-zastawki-okreznicy`, `p-wyrostek-polozenia`, `p-krezka-okreznicy-esowatej`, `p-odb-wnetrze`, `p-slupy-odbytnicze`, `p-zwieracz-odbytu-zewnetrzny`, `p-odb-otoczenie`, `p-splot-odbytniczy-zewnetrzny`.

# POPRAWKI po kontroli (23.12, ok. 14:35 UTC) – 45 flag i 9 braków
**Stan: 130/130 pozycji z miejscem, 74,1 tys. trójkątów, `sprawdz grube` 0 uwag.** Wyżej nieaktualne: 116 pozycji, punkt Lanza, przebieg wyrostka, stary zwieracz, dźwigacz i sploty.
## Flagi – jak rozstrzygnięte
- **Lanz:** słuszna; pozycja i linia usunięte, nazwa zostaje w opisie ujścia wyrostka (książka nie podaje położenia).
- **McBurney:** słuszna; ujście przeniesione na ścianę tylno-przyśrodkową, ok. 2,5 cm poniżej zastawki (z 877 na 900 mm). Do punktu (z = 920) brakuje ok. 2 cm i karta o tym mówi: wyżej się nie da, bo jelito ślepe na modelu leży nisko, a zastawka na 924 mm.
- **Unaczynienie:** okrężnica bez naczyń odbytniczych; wyrostek, jelito ślepe, okrężnica wstępująca, poprzeczna, jej krezka i zgięcie prawe świecą tylko własnymi gałązkami (`_TYLKO` w `nacz_opisy.py`); zwieracz zewnętrzny + t. kroczowa; zgięcie prawe ma t. i ż. okrężniczą środkową. T. i ż. wyrostka mają nowy przebieg (za końcem jelita krętego, brzegiem krezeczki, na końcu wzdłuż wyrostka).
- **Zastawka okrężnicy:** dwie wargi wokół jednej poprzecznej szczeliny, wędzidełka na jej końcach; ujście to wnętrze szczeliny, nie pierścień.
- **Wyrostek typowy:** 8–9 cm, zwisa nad brzegiem miednicy i krzyżuje od przodu prawą t. biodrową (widać ją w scenie). Na modelu tuż poniżej podziału t. biodrowej wspólnej, więc krzyżuje t. zewnętrzną; w opisie zostaje książkowe „naczynia biodrowe wspólne”.
- **Zgięcie kroczowe:** ok. 63° (było 35°), książka 60°.
- **Odbytnica otwarta:** warstwy zdjęte schodkami (błona zewnętrzna, podłużna, okrężna, podśluzowa, śluzowa), każda świeci po wyborze; fałdy poprzeczne na ok. 2/3 obwodu; zwieracz trzeci to zgrubienie warstwy okrężnej; pierścień, fałdziki i pas skórny z gładkich łatek.
- **Zwieracz zewnętrzny:** trzy części bez przerw; środkowa z dwóch połówek od kości guzicznej do środka ścięgnistego; włókna podskórnej skrzyżowane. **Dźwigacz:** lejek z wrotami z przodu. **Karb i odbyt:** widać pośladki, a odbyt na dnie szczeliny.
- **Sploty:** sieć na mięśniówce z odpływem do żył odbytniczych górnej, środkowych i dolnych; kłębki to rozdęcia żył splotu wewnętrznego.
- **Podpisy w pustce:** każda scena chowa pozycje, których w niej nie widać (`porzadek` w `gr_popr.py`, lista `WOLNE` w `gr_reszta.py`); sceny męskie i żeńskie rozdzielone.
- **Łatki zgięć, dna, wypukleń, wcięć, fałdów, taśm:** od nowa, gładkie; taśmy bez przerw, zbiegają się u nasady wyrostka. Warstwy ściany okrężnicy i wyrostka świecą po wyborze.
- **Opisy:** moczowód prawy, sąsiedztwo okrężnicy wstępującej i części kroczowej, więzadło wątrobno-okrężnicze, martwica po podwiązaniu t. odbytniczej górnej, „położenie typowe i cztery inne”, wymiary modelu; usunięte: noworodek, 2–3% bez światła, zdanie o przyczynie bańki.
- **Telefon, podpisy pod przyciskami:** na zrzutach panelu 390×780 (6 pozycji) nie wchodzą pod przyciski; nic nie zmieniałem.
## Braki – dodane pozycje
Mięśnie: marszczący skórę odbytu, odbytniczo-maciczny, odbytniczo-pochwowy. Więzadła: odbytowo-guziczne, krzyżowo-guziczne przednie, środek ścięgnisty krocza. Warstwy: błona zewnętrzna, podśluzowa i śluzowa odbytnicy, śluzowa wyrostka. Sąsiedzi (`p-odb-s-…`): pęcherz, gruczoł krokowy z pęcherzykami i nasieniowodami, cewka z opuszką, macica i pochwa, mięsień guziczny.
## Zostaje
- Jelito grube na modelu ma ok. 86 cm (książka 120–150) i 3,5–4,5 cm średnicy; tyle mieści się obok pętli jelita cienkiego. Karta to podaje.
- Więzadło krzyżowo-guziczne przednie, cewka, nasieniowody i lejek dźwigacza są narysowane według opisu, nie z bazy.
- Angielski „Uterosacral muscle” jest z Łaciny Brzuszka, w plikach FIPAT go nie ma.
