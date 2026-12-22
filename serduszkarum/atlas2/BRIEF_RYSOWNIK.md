# BRIEF RYSOWNIKA – jak zrobić tablicę, żeby wyglądała jak `reka`
Najpierw obejrzyj `A/podglad/reka_pc.png` i `reka_tel.png` (to jest wymagany poziom), przeczytaj `A/KONTRAKT.md` i przejrzyj `A/src/reka.py`. Pracuj w swoich plikach; dziennik `A/dziennik/<zlecenie>.md` po każdym kroku.

## Kroki
1. **Fakty.** Lista id swojej tablicy: `python3 -c "import json;print([i for i,t in json.load(open('A/tablice/spis.json'))['id'].items() if t=='<tablica>'])"`. Przeczytaj strony Bochenka t. V: skąd odchodzi, przed/za czym biegnie, gdzie się kończy, z czym się zespala. Tekst: `brz56/zrodla/tekst/t5_sNNN.txt` (NNN = strona książki; są już wszystkie strony 160–545; numer potwierdź w nagłówku, plik może być przesunięty o 1), wątpliwe miejsca sprawdzaj na obrazie `brz56/zrodla/strony/t5_sNNN.png`. Rycinę z książki oglądaj, by zrozumieć położenie; nie kopiuj kompozycji.
2. **Układ współrzędnych i proporcje.** Policz skalę z prawdziwych wymiarów w cm, wypisz punkty stawów/przyczepów/brzegów narządów. Ujęcia tej samej okolicy (przód/tył) rób z jednej geometrii przez funkcję przekształcającą (jak `D()` i `G()` w reka.py).
3. **Sam podkład** (`P = Plotno(H, 1.2)` na próby, 2.4 na gotowo; ok. 5–20 s). Od najgłębszego: skóra/sylwetka → głębokie mięśnie → kości → powierzchowne mięśnie i ścięgna → przejrzyste więzadła. Obejrzyj bez naczyń: czy okolicę poznaje się w sekundę?
4. **Naczynia**: `python3 A/src/<t>.py --naczynia` przelicza same naczynia (1 s; `Plotno(..., sucho=True)` liczy tylko kształty do `pod=`). Potem gałązki, podpisy, przejścia.
5. **Kontrola i zrzuty**: `python3 A/lib/sprawdz.py <t>` → 0 błędów. `node A/lib/podglad.js <t>`; zbliżenie: `--tylko pc --zoom 2.6 --na x,y`; wybrane naczynie: `--id <id>`. 3–6 rund; w każdej popraw naraz wszystko, co widać. Oszczędniej: sklej kilka zrzutów w jeden obraz (PIL) i oglądaj raz.

## Narzędzia malarza (Plotno)
`bryla(kształt, paleta, r=…)` – r ≈ połowa grubości (wałek), małe r = płaska płytka; palety: kosc, chrzastka, miesien, sciegno, skora, narzad, blona, mozg, nerw, gruczol, tluszcz albo własna czwórka (cień, środek, światło, kreska). `miesien(L, P, …)` – dwie krawędzie od przyczepu do przyczepu; włókna układają się same, `sciegna=(początek, koniec)`; **zwraca kształt** – zapamiętaj w słowniku i podaj w `pod=`. `kosc_dluga(a, b, podstawa, trzon, głowa)`, `ksztalt(punkty)`, `szereg(oś, promienie)` (palce, kończyny, jelita, przełyk), `gladko`, `cien`, `dolek` (zagłębienie, otwór), `kreska` (szew, bruzda), `plama`, `wygas`, `svg(tekst)` – wkleja gotowy narząd z `brz56/ryc/src` (podstaw kolory za zmienne CSS strony).

## Co wyszło, a co nie (z prób)
- Faktura kości: `faktura≈.34, ziarno≈9`. Większa robi „skałę”, drobniejsza szum.
- Mięsień: `w_moc=.9`, ścięgna krótkie (.03–.07); długie dają bladą, mdłą plamę.
- Przejrzyste ścięgna (`op≈.27`) i troczki (`op≈.3`) nad głębokimi naczyniami tłumaczą położenie, a niczego nie zasłaniają. Mięśnie zasłaniające głęboką warstwę odetnij (kikut przy przyczepie) zamiast malować półprzezroczyście.
- Głębokość czyta się z trzech rzeczy naraz: `z` (krzyżowanie), `g` (ton) i `pod` (zakryty odcinek). Zakrywaj prawdziwym kształtem z podkładu, wtedy naczynie naprawdę wchodzi pod krawędź mięśnia.
- Zgrubienie na początku głębokiego naczynia przy innym `z` niż pień: zakryj koniec pnia (`zakryte=[(…, 1.)]`).
- Koniec w opuszce, na narządzie itp. prowadź łagodną pętlą przez środek, a drugie naczynie dołącz `do=`; dwa końce w jednym punkcie dają literę V.
- `kret` ponad 1,6 wygląda jak robak. Gałązki: długość 13–26, 2–4 na naczynie.
- Podpisy: wolne pola planuj od początku – pas ok. 180 jedn. po obu stronach rysunku albo między ujęciami. Na PC napisy z brzegów wychodzą na margines poza tablicę, dlatego zaczepiaj je końcem przy rysunku. Najwyżej 12–15 podpisów p=1, reszta p=2–3. Dwa napisy jeden pod drugim: odstęp ≥ 75 jedn. (dwa wiersze), przy wysokiej tablicy ≥ 85.
- Tło tablicy ma przy brzegach kolor pola przeglądarki – nie rysuj ramek ani innego tła.

## Typowe błędy
Punkt `od` dalej niż 14 jedn. od pnia; naczynie poza kadrem bez przecięcia; naczynie z danych bez rysunku; `od='id'` z innego ujęcia (podaj `w=`); podpis p=1 na zatłoczonym środku; lustrzana pomyłka stron; dwa okrągłe kształty z łukiem pod spodem (wygląda jak twarz – zmień układ).

## Wzór skryptu
```python
import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
H = 1100; K = {}
def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv)
    P.bryla(SYLWETKA, 'skora', r=40, wyp=.42, plamy=.6, cien=(9, 14, 16, .22))
    P.bryla(kosc_dluga(a, b, 34, 18, 30), 'kosc', r=20, faktura=.34, ziarno=9, plamy=1.3, cien=(3, 5, 5, .34))
    K['m1'] = P.miesien(L, R, sciegna=(.03, .06), w_moc=.9)
    P.wygas(gora=60); P.zapisz('udo')
def naczynia():
    T = Tablica('udo', 'Udo', H, 'kd', 'femur', 'udo lewe')
    T.widok('przod', 'Od przodu', 0, 0, 520, H, 'udo lewe', (30, 1060, 'l'))
    u = T.naczynie('t-udowa', [...], (10, 8), poczatek='przeciety', z=5, pod=K['m1'], w='przod')
    T.naczynie('t-gleboka-uda', [...], (7, 4), od=u, z=5, g=1, w='przod')
    T.podpis('t-udowa', 150, 200, 'p', cel=(260, 230), w='przod'); T.przejscie('pachwina', 't-udowa', 260, 18, 'g', 'Pachwina')
    return T
podklad(); naczynia().zapisz()
```
## Raport
Tablice, wynik kontroli, wątpliwości co do zgodności z Bochenkiem (id, strona, co mówi książka, co dane), zmiany w `spis.py`.

## Ustalenia po wzorcu (mają pierwszeństwo)
1. **Strona ciała: LEWA.** Naczynia parzyste pokazujemy po lewej stronie ciała (jak w starym atlasie; droga krwi w drzewie idzie przez t. podobojczykową lewą i szyjną wspólną lewą). Od przodu lewa strona ciała jest po PRAWEJ stronie rysunku (kciuk lewej dłoni od przodu – po prawej, palec mały po lewej, bliżej tułowia). Głowa, szyja, język z boku: widok od strony lewej, nos po LEWEJ stronie rysunku. Połowa miednicy/tułowia od strony przyśrodkowej: połowa lewa, przód po PRAWEJ stronie rysunku. Po prawej stronie ciała tylko to, co naprawdę jest inne (pień ramienno-głowowy, podobojczykowa i szyjna wspólna prawa, nerkowa prawa itp.). W napisie ujęcia zawsze: strona i skąd patrzymy.
2. **Wysokość 1000–1200.** Wyższa tylko, gdy naprawdę trzeba.
3. Światło zawsze z lewej-góry (nie odbijaj gotowego obrazu lustrzanie – odbij współrzędne i namaluj od nowa).
4. Tablica ma być jednym, dużym, mocnym rysunkiem: główne ujęcie ≥ 60% powierzchni. Drugie ujęcie albo przekrój tylko wtedy, gdy bez niego nie widać naczyń z danych.
5. Zostaw miejsce na żyły (dojdą na tym samym podkładzie obok tętnic) – nie zastawiaj ich toru podpisami tła.
6. `atlaslib.py` zmienia tylko SILNIK (zgodnie wstecz). Ty dopisujesz własne funkcje w swoich plikach, a uwagi zostawiasz w `A/dziennik/BIBLIOTEKA.md`.
7. Opisy w danych (`mapa_tetnic.json`) sprawdzasz przy okazji ze stronami; znalezione błędy i braki wpisujesz do `A/raporty/<zlecenie>_dane.json` jako listę `{"id","pole","jest","ma_byc","strona"}` – samych danych NIE zmieniasz (wstawi je osoba składająca).
8. Oszczędność: czytaj tekst, nie obrazy; na tablicę zwykle 1–3 obrazy stron i 4–6 rund zrzutów (sklejonych).
