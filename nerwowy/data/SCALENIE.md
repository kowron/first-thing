# Scalenie nazw łacińskich – Układ nerwowy

**Wynik: 2337 nazw, 69 saszetek, 14 światów** (z 2584 nazw i 71 saszetek; 261 powtórek usunięto, 14 nazw dodano).

| świat | część | saszetki | nazwy |
|---|---|---|---|
| rdzen | ośrodkowy | 4 | 115 |
| pien | ośrodkowy | 6 | 176 |
| mozdzek | ośrodkowy | 3 | 99 |
| miedzymozgowie | ośrodkowy | 4 | 126 |
| kresomozgowie | ośrodkowy | 9 | 285 |
| drogi-opony | ośrodkowy | 5 | 188 |
| rdzeniowe | obwodowy | 5 | 145 |
| ledzwiowo-krzyzowy | obwodowy | 3 | 89 |
| czaszkowe | obwodowy | 7 | 256 |
| autonomiczny | obwodowy | 4 | 129 |
| skora | zmysły | 3 | 108 |
| smak-wech | zmysły | 1 | 21 |
| ucho | zmysły | 9 | 387 |
| oko | zmysły | 6 | 213 |

Ośrodkowy 989 (31 saszetek), obwodowy 619 (19), zmysły 729 (19).

## Decyzje
- Dwie saszetki „Mózgowie ogólnie” znikły (całość jest w rozdziałach szczegółowych; „pień mózgu” i „płaszcz” przeszły do pojęć ogólnych).
- Podział układu nerwowego i podział rozwojowy mózgowia (przodomózgowie … rdzeniomózgowie) stoją razem w `rdzen-pojecia-ogolne`, więc „śródmózgowie”, „międzymózgowie” i „kresomózgowie” nie powtarzają się w swoich światach.
- Komplet 12 nerwów czaszkowych jest w `czaszkowe`, także I, II i VIII; nerw VIII z gałęziami i zwojami przeszedł tam z ucha. Jądra nerwów czaszkowych są w `pien` (wyjątki: jądra ślimakowe i jądro pasma samotnego w `drogi-opony-drogi`; jądro przywspółczulne nerwu V w `czaszkowe`).
- Składniki drogi wzrokowej i słuchowej (skrzyżowanie, pasmo, promienistości, ciało czworoboczne, wstęga boczna) są w `drogi-opony-drogi`.
- `smak-wech` ma 21 nazw – wyjątek. Bochenek nie daje tu więcej łaciny, a dołączenie do skóry lub ucha mieszałoby tematy. Dodano tu z t. IV narząd i nerw lemieszowo-nosowy.
- Nazwy, których krótka forma jest niejednoznaczna, mają pełną formę w `la`, a krótką z książki w `sla` (ok. 240 miejsc). Dopełniacze dodane przy scalaniu nie są drukiem Bochenka.
- Nazwy własne w synonimach pisane wielką literą, jak w dziale Brzuszek (np. ganglion Gasseri).
- Pełna lista usuniętych powtórek: `rob_scal/usuniete.json`.

## Uzupełnienia
- 14 nazw zatok opony twardej (z „spływem zatok” i splotem podstawnym) z danych Ciałka, `serduszkarum/data/wym_src.txt`, karta „Zatoki opony twardej” (Bochenek, t. III, s. 468–473). W pliku pełnym mają `tom: "t3"`; nie sprawdzano ich z drukiem, bo t. III nie ma w źródłach tego zadania.
- Pozostałe wskazane braki były już w innych zakresach: jądro dodatkowe n. III, grzbietowe n. X, ślinowe dolne, pasma samotnego, rogi komory bocznej, tractus corticonuclearis, drogi rdzeniowe, skrzyżowanie i pasmo wzrokowe.
- Dodane synonimy z przypisu na s. 430 (t. IV): arteria rolandica, arteria prerolandica.

## Czego Bochenek (t. IV–V, tekst główny) nie podaje po łacinie – nie dopisano
- część powierzchowna i głęboka splotu sercowego (t. V, s. 281); są tylko plexus cardiacus i ganglia cardiaca;
- cztery odcinki nerwu wzrokowego (t. V, s. 168 i 538);
- więzadło osiowe młoteczka (s. 419) i stożek świetlny (s. 402);
- warstwy pajęczynówki, zrąb spojówki, układ wrotny przysadki, pola Heada;
- otwory czaszki, przez które wychodzą nerwy (okrągły i owalny tylko w podpisach rycin, bez pozostałych).

## Kontrola
- Skrypt `rob_scal/kontrola.py` (strona `s` ±1): z 2323 nazw z t. IV–V przeszło od razu 2210. Pozostałe 113 porównano z najbliższym fragmentem tekstu (`rob_scal/bl.txt`): to błędy rozpoznania pisma, skróty (ant., n.) i nazwy wyjęte ze wspólnych nawiasów (superior et inferior). Żadna nie okazała się błędna; część z nich obejrzano na obrazie.
- Próbka losowa: 70 pozycji (po 14 z każdego zakresu) na wycinkach obrazów stron; **0 błędów w każdym zakresie**. W 3 przypadkach wycinek trafił obok tekstu głównego (nucleus cuneatus, nervi digitales palmares proprii, musculus stapedius); z obrazu nie są więc potwierdzone wprost. Druga próbka nie była potrzebna.
- Osobno wycinki 47 miejsc niepewnych lub poprawionych względem druku (kilka pokryło się z próbką). Potwierdzone literówki druku, w `la` forma poprawna: intestitialis, interhalamica, cutanes, auriculare, olivarae (s. 410; na s. 163 poprawnie olivae).
- Poprawione przy przeglądzie: kolby końcowe = clavae terminales (było „ciałka opuszkowate”); korzeń okoruchowy zwoju rzęskowego = radix oculomotoria (było „przywspółczulny”); sieć podnaskórkowa naczyń *limfatycznych* (książka pomija to słowo, forma z druku w `spl`); „tętnica środkowa” dookreślona jako tętnica bruzdy środkowej.
- Brak powtórek `pl` i `la`; identyfikatory saszetek niepowtarzalne; poza `smak-wech` każda saszetka ma 25–61 nazw.

## Pytania bazy (184)
Struktura do nazwania jest na liście dla 180 pytań. Cztery pytania nie dotyczą nazwy anatomicznej z książki: 08 nr 64 (pola mieloarchitektoniczne), 08 nr 73 (typy neuronów), 09 nr 41 (pola Heada), 09 nr 42 (porażenie nerwu VII).
Pokryte częściowo, bo brak łaciny w książce: 08 nr 31 (układ wrotny), 08 nr 74 (warstwy pajęczynówki), 09 nr 10 (części splotu sercowego), 10 nr 1 (zrąb spojówki), 10 nr 22 (więzadło osiowe), 10 nr 39 (odcinki nerwu II).

## Miejsca niepewne
- nervus sphenoidalis internus (t. V, s. 206): w druku „n. sphenoidalis int.”, rozwinięcie skrótu, nazwa rzadka.
- corpuscula bulboidea: Bochenek używa tej nazwy dla dwóch różnych ciałek (s. 366 i 367); przy kolbach końcowych jest tylko w `sla`.
- sulcus rhinalis i sulcus olfactorius książka nazywa po polsku tak samo („bruzda węchowa”); pierwszą nazwano „część przednia bruzdy pobocznej”.
- arteriae paramedianae: jedna pozycja dla rdzenia przedłużonego i mostu łącznie, jak w książce.
