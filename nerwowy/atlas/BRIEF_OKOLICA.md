# Jak zbudować okolicę atlasu

Instrukcja dla autora jednej okolicy (np. „Oczodół”, „Wzgórze”). Prowadzi od zera do oddania. Masz przed sobą gotowe wzory; Twoje zadanie to zrobić swoją okolicę **tak samo**, a nie wymyślać nowy sposób. Do pracy wystarczy ten plik; wygląd opisuje `WIZJA.md`, silnik – `OPIS_TECHNICZNY.md`.

Okolica to jeden plik `dane/nerwy/<okolica>.py`. Opisujesz w nim, którędy biegną nerwy (punkty, od czego odchodzą, grubość), jakie są bryły, jak ustawić kamerę i co ma być szkłem. Resztę – gładkie rurki, rozgałęzienia, prawą stronę ciała, podpisy, wybór palcem, przygaszanie, kartę – robi silnik.

**Wzory do naśladowania** (otwórz najbliższy swojej okolicy, zanim napiszesz pierwszą linię):

| Twoja okolica | Wzór |
|---|---|
| nerwy, sploty | **`splot_ramienny.py`** – wzorcowa: kadr, tło, karty, napisy |
| nerwy kończyny | `udo.py`, `ramie_i_przedramie.py` |
| drobne gałęzie w szklanej głowie | `oczodol.py`, `twarz_gleboka.py` |
| sploty na naczyniach, inna prawa strona | `jama_brzuszna.py` |
| serie (palce, żebra, kręgi) | `reka.py`, `rdzeniowe.py` |
| mózgowie, pień, móżdżek, rdzeń, narządy zmysłów – okolica z brył | **`jadra_podstawne.py`** i rozdział 7 (bryła obrotowa i błona kulista: `narzedzia/przyklad_bryly.py`) |

## 1. Zasada pracy: każdy u siebie

Równolegle pracuje wiele osób. Dlatego:

- budujesz **tylko swoją okolicę**, w osobnym katalogu poza repozytorium. Resztę ciała bierze się z ostatnich wspólnych wyników. Cudzy, właśnie pisany i chwilowo błędny plik niczego Ci nie zepsuje;
- wypychasz **wyłącznie swoje źródła**;
- wspólne wyniki (`silnik/paczki/`, `dane/nerwy/gotowe/`) przebudowuje jedna osoba: ta, która scala partię.

| Twoje – to wypychasz | Tylko czytaj |
|---|---|
| `dane/nerwy/<okolica>.py` | cudze pliki okolic, `_wspolne.py`, `dane/nerwy/gotowe/` |
| `dane/nerwy/bryly/<okolica>.npz` – tylko gdy masz własne bryły z zewnątrz (rozdz. 7) | `silnik/`, `narzedzia/`, `schematy/` |
| jeden wiersz w `dane/nerwy/kolejnosc.txt`, gdy plik jest nowy | `dane/rejestr_*.json`, `dane/sceny_*.json`, `WIZJA.md` |

Brakuje Ci czegoś w cudzej okolicy albo w narzędziach? Napisz to w sprawozdaniu, nie poprawiaj sam.

Nazwa pliku = identyfikator okolicy z `dane/sceny_*.json` bez „o-”, z podkreśleniami: `o-miednica-i-krocze` → `miednica_i_krocze.py`. Jeśli plik już jest, uzupełniasz go i poprawiasz, nie zaczynasz od nowa.

## 2. Polecenia

Wszystko z katalogu `nerwowy/atlas`. Tych czterech używasz cały czas:

```bash
python3 narzedzia/kontrola.py oczodol                       # co jest, co jest źle i czego z rejestru jeszcze brakuje
python3 narzedzia/podglad.py oczodol -o /tmp/a.png          # szybki obraz bez przeglądarki (3 s)
python3 narzedzia/zbuduj.py okolica oczodol                 # Twój plik + kontrola + prawdziwy atlas z Twoją okolicą (ok. 10 s)
node narzedzia/zrzuty.mjs --okolica oczodol                 # komplet zrzutów do obejrzenia i oddania (ok. minuty – puść w tle)
```

- Wyniki leżą w `S/nerw/atlas/okolice/oczodol/`; `S` to katalog roboczy sesji (zmienna `ATLAS_SCRATCH`; domyślny jest w `narzedzia/cialo.py`). Stronę `index.html?okolica=o-oczodol` można otworzyć z dysku.
- Potrzebujesz niescalonej jeszcze okolicy sąsiada, bo Twój nerw od niej odchodzi: `zbuduj.py okolica oczodol --z twarz_gleboka`.
- Własne nerwy na zrzutach: `zrzuty.mjs --okolica oczodol --wybierz nerw-czolowy,nerw-lzowy`.
- Dowolny kadr: `node narzedzia/zrzuty.mjs /tmp/x.png --strona S/nerw/atlas/okolice/oczodol "a.lec('o-oczodol')" "await a.wybierz('nerw-czolowy',{str:'L'})"`; `a` to atlas, lista poleceń jest w `OPIS_TECHNICZNY.md`.

**Zanim zaczniesz:**

1. Weź listę struktur: `dane/rejestr_*.json` (pola `okolica`, `rodzic`, `strona`, `poziom`, `model`) i scenę okolicy w `dane/sceny_*.json` (`struktury`, `podpisy`, `ryciny`, `tlo`).
2. Przeczytaj w tekście Bochenka przebieg każdej struktury na podanych stronach. **Bochenek jest jedynym źródłem**; model tylko pokazuje, gdzie co leży w tym ciele. Czego w Bochenku nie ma, tego nie dopisujesz.
3. Obejrzyj wzór z tabeli wyżej: plik i jego okolicę w atlasie.

## 3. Układ współrzędnych

Milimetry. **x+ = lewa strona ciała**, **y− = przód**, **z = góra** (stopy −78, czubek głowy 1641). Rysujesz tylko lewą stronę; prawa powstaje z odbicia.

Kierunki w funkcjach mają nazwy: `przod`, `tyl`, `bok` (od środka ciała), `przysr` (ku środkowi), `gora`, `dol`.

## 4. Pierwszy nerw

```python
"""Splot ramienny, jama pachowa i bark (t. V, s. 36–47)."""
from _wspolne import *
from nerwy import *
O = Okolica('splot_ramienny', 'Splot ramienny, jama pachowa i bark', widok=dict(cel=(104, -88, 1338), szer=330, wys=330, az=10, el=4, strona=1),
            tlo=dict(obojczyk=.42, mozg=.16, twarz=.13))

q = O.nerw('nerw nadłopatkowy',                                            # polska nazwa dokładnie jak w rejestrze
           [(59, -91, 1360), (72, -84, 1351), pkt('wciecie-lopatki', gora=1), na('nadgrzebieniowy', (121, -50, 1320), 1.5), (124, -34, 1289)],
           od=('pień górny splotu ramiennego', .55),                       # od czego odchodzi i w jakim ułamku jego długości
           r=(1.4, .6),                                                    # promień w mm na początku i na końcu
           poziom=3, seg='C5–C6', wlokna='rc', s_='43–44',
           miesnie=['nadgrzebieniowy', 'podgrzebieniowy'],                 # identyfikatory brył mięśni, które unerwia
           widok=[165, 25])                                                # najlepsze ujęcie: obrót (0 przód, 90 lewy bok, 180 tył) i pochylenie
O.odnoga(q, [(116, -47, 1323), (98, -34, 1326)], od=.6, r=(.7, .4))        # dodatkowa gałązka tej samej struktury
if __name__ == '__main__': O.zapisz()
```

Uruchamiasz całość poleceniem z rozdziału 2. Sam plik (`python3 dane/nerwy/splot_ramienny.py`, 1–3 s) wypisze liczbę struktur i uwagi, np. „brak rodzica”; jego wynik też trafia do Twojego katalogu, nie do repozytorium.

**Punkty.** Podaj 4–12 miejsc, przez które nerw przechodzi; między nimi idzie gładka krzywa. Nie zagęszczaj – im mniej punktów, tym spokojniejsza linia. Nerw sam omija kości i chowa się pod skórę.

**Pola struktury**

| Pole | Znaczenie |
|---|---|
| `od`, `do` | rodzic i cel: `'nazwa'`, `('nazwa', ułamek)` albo `('nazwa', ułamek, numer)`. Lista w `od` = zlanie kilku korzeni w jeden pień; wtedy pierwszy punkt to miejsce zlania. |
| `r` | promień: liczba, `(początek, koniec)` albo lista. Maleje ku obwodowi i nie przekracza rodzica. Wzór: n. kulszowy 3,9; pośrodkowy 2,3; średni nerw 1–1,5; gałąź skórna 0,6; najdrobniejsza 0,3. |
| `poziom` | 1 cała postać, 2 wejście w okolicę, 3 zbliżenie, 4 największe zbliżenie. **Obowiązuje poziom z rejestru**; Twój działa tylko dla struktur spoza rejestru. |
| `wlokna` | litery: `r` ruchowe, `c` czuciowe, `w` współczulne, `p` przywspółczulne, `s` smakowe |
| `seg` | odcinki rdzenia, np. `'C5–Th1'`. Decyduje, które korzenie świecą po wybraniu. |
| `s_` | strona w tomie o obwodowym układzie nerwowym, np. `'43–44'`; z innego tomu: `'t. IV, s. 59'` |
| `cz`, `ozn` | numer i oznaczenie w serii (np. nerwy międzyżebrowe: `cz=4, ozn='IV'`) |
| `nazwa`, `skr` | pełna nazwa elementu serii i krótki podpis na scenę |
| `miesnie`, `skora` | co unerwia: bryły mięśni i nazwy pól skóry. Mięsień zapala się po wybraniu nerwu, pole maluje się na skórze. |
| `widok` | `[obrót, pochylenie]` – z której strony najlepiej go widać; używane przy szukaniu i odsyłaczach z karty |
| `w_kosci` | odcinki w kanałach kostnych jako ułamki długości, np. `[(.2, .6)]` |
| `strona` | `'L+P'` (domyślnie), `'S'` nieparzysta, `'L'` albo `'P'` tylko jedna |
| `pewnosc`, `uw` | `'dobra'`, `'średnia'`, `'słaba'` i jedno zdanie, czego nie udało się potwierdzić. Pisz szczerze – z tego korzysta kontrola. |
| `omin=False` | wyłącza odsuwanie od kości (gdy nerw ma dotykać kości albo iść przez staw) |

**Nazwy.** Polska nazwa dokładnie jak w rejestrze. Łacina dobiera się sama z `lacina.json`. Gdy jej tam nie ma, podaj własne tłumaczenie z falką: `la='~ramus ad …'`.

## 5. Skąd brać punkty

Każde polecenie trwa 1–3 s.

```bash
python3 narzedzia/punkt.py szukaj podlopat             # jak się nazywa bryła i jaki ma zakres
python3 narzedzia/punkt.py lista kolec                 # gotowe punkty: kolce, guzki, otwory, głowy żeber
python3 narzedzia/punkt.py najblizej 141,-95,1298      # co leży w tym miejscu: bryły, naczynia, nerwy
python3 narzedzia/punkt.py profil dwuglowy-ramienia-dluga
python3 narzedzia/punkt.py naczynie t-ramienna         # oś tętnicy – najlepsza prowadnica, bo nerwy biegną obok naczyń
python3 narzedzia/punkt.py nerw nerw-posrodkowy
python3 narzedzia/punkt.py szczelina ledzwiowy-wiekszy biodrowy 80,-100,880
```

W pliku okolicy te same rzeczy są funkcjami:

| Funkcja | Co zwraca |
|---|---|
| `pkt('kolec-kulszowy', tyl=2)` | punkt orientacyjny z przesunięciem w mm |
| `naczynie('t-ramienna', .5, bok=3)` | punkt na osi naczynia w połowie długości, 3 mm w bok |
| `*wzdluz('t-udowa', .1, .9, 6, bok=3)` | sześć punktów wzdłuż naczynia; przesunięcie może się zmieniać: `bok=(3, 1)` |
| `na('skora', p, -3)` | najbliższy punkt powierzchni bryły; ujemny odstęp = pod powierzchnią |
| `miedzy('przywodziciel-dlugi', 'przywodziciel-krotki', p)` | szczelina między dwoma mięśniami |
| `O.przy('nerw kulszowy', .4, przysr=4)` | punkt obok innego nerwu |
| `O.u('nerw kulszowy', z=600)` | ułamek długości, w którym nerw przechodzi przez daną wysokość – do `od=(…, O.u(…))` |
| `przesun(p, przod=4)`, `sr(p1, p2)` | przesunięcie, środek |

Uwaga na `na('skora', …)` na tułowiu: ręka wisi tuż obok i najbliższa skóra bywa skórą ramienia. Sprawdź na podglądzie.

**Przekroje** są najlepszym sposobem, żeby zobaczyć, między czym biegnie nerw – działają jak warstwa tomografii z podpisanymi mięśniami, naczyniami i nerwami:

```bash
python3 narzedzia/podglad.py udo --przekroj z=700 --przekroj z=600 --kadr 75,-80,650,140 -o /tmp/p.png
python3 narzedzia/podglad.py --nerw nerw-kulszowy --wzdluz 6 -o /tmp/w.png      # sześć przekrojów prostopadłych do nerwu
```

## 6. Pozostałe rodzaje struktur

```python
O.zwoj('zwój szyjny górny', 'pień współczulny', O.u('pień współczulny', z=1472), dl=27, r=2.6, poziom=2, s_='267')   # zgrubienie na gotowym nerwie
O.miejsce('kanał nadgarstka', pkt('kanal-nadgarstka'), prom=8, poziom=2, od='nerw pośrodkowy')                      # otwór, kanał, trójkąt: sam podpis
O.pole('udo-boczne', [((156,-92,812), (152,-92,620), 44)], obok=['udo-przednie', 'udo-tylne'], s_='103')              # pole skóry: „pociągnięcia pędzla” (początek, koniec, promień)
O.gotowa('most', ['most'], strona='S', poziom=2)                                                                     # nazwa dla bryły, która już jest w modelu ciała
O.prawa(q, [(-25, -104, 1350), …], od=('nerw błędny', None))                                                          # inny przebieg po prawej (punkty z x ujemnym)
O.z_modelu('nerw twarzowy', ['Facial nerve (VII).l'], zr='za', start=(11, -74, 1503), r=(1.45, 1.3))                 # oś wzięta z otwartego modelu
```

- **Pole skóry** nerw wskazuje przez `skora=['udo-boczne']`. Sąsiednie pola same wyznaczają sobie granicę, gdy wymienisz je w `obok`. Na razie pola są tylko na kończynach.
- **Gotowa bryła** (`O.gotowa`) dostaje podpis i można ją wybrać; to, czy ją widać, zależy od `tlo`. Identyfikator znajdziesz przez `punkt.py szukaj`.
- **Oś z modelu**: `bp43` (BodyParts3D 4.3), `za` (Z-Anatomy), `o3d` (Open3DModel). Spis nazw siatek: `python3 -c "import sys; sys.path.insert(0,'narzedzia'); import modele_obce as M; print(M.nazwy('za','facial'))"`. Nerw trafia wtedy do osobnego pliku z podpisem i licencją źródła. Zasady: jeden nerw = jedno źródło (zbiory różnią się położeniem o 8–12 mm); z Z-Anatomy nie bierzemy ucha ani nerki; model nie zastępuje opisu – sprawdź przebieg z tekstem i na przekrojach. Dwie pułapki w Z-Anatomy: siatki nazwane „korzenie nerwu trójdzielnego” to w rzeczywistości jego jądra, a jądra przedsionkowe leżą w złym miejscu.

### Karta struktury

Łacina, segmenty, rodzaj włókien, pełna lista mięśni, gałęzie, rodzic i strona w Bochenku wchodzą na kartę same – z rejestru i scen. Dopisujesz tylko to, czego tam nie ma, dla głównych struktur okolicy:

```python
O.karta('nerw pachowy', skad='pęczek tylny splotu ramiennego', porusza='m. naramienny, m. obły mniejszy', czuje='skóra nad m. naramiennym',
        droga=['przed m. podłopatkowym', 'razem z tętnicą okalającą ramię tylną mija otwór czworoboczny', 'okrąża kość ramienną na szyjce chirurgicznej'],
        uszkodzenie='prawie nie da się odwieść ramienia', strony='45–46')
```

| Pole | Co wpisać | Najwięcej znaków |
|---|---|---|
| `skad` | skąd się zaczyna, gdy sam rodzic nie wystarcza | 70 |
| `porusza`, `czuje` | jedno krótkie zdanie zbiorcze; lista mięśni rozwija się pod nim | 60 |
| `pobudza` | przy nerwach autonomicznych | 90 |
| `droga` | 3–6 punktów orientacyjnych po kolei | 90 każdy |
| `uszkodzenie` | co widać po uszkodzeniu – tylko jeśli Bochenek to opisuje | 90 |
| `opis`, `uwaga` | jedno zdanie dla jąder, dróg i miejsc; rzecz, o którą łatwo się pomylić | 140 |
| `strony` | strony opisu, gdy rejestr podaje tylko początek | 30 |

Pustych pól karta nie pokazuje. Pisz krótko, małą literą, bez kropki na końcu; skróty `n.`, `m.`, `t.` są w porządku.

## 7. Okolica z brył: mózgowie, pień, móżdżek, rdzeń, narządy zmysłów

**Szkielet: `dane/nerwy/jadra_podstawne.py`.** Skopiuj go pod nazwą swojej okolicy, zostaw układ (kadr i nić → bryły → drogi → miejsca → widoki) i podstaw swoje struktury. Część 2a pomiń – to kształty potrzebne tylko tam. Zwykła okolica to 60–120 krótkich linii.

**0. Tkanka, nie szkło** (`WIZJA.md`, p. 20 – przeczytaj, zanim zaczniesz). Struktury mają wyglądać jak prawdziwe: naturalna barwa, mat, wilgotny połysk. Szkłem jest tylko zarys półkul, przez który patrzymy na jądra. W każdej nowej okolicy mózgowia, pnia i móżdżku:

```python
O = Okolica('…', '…', widok=dict(podstawa=True, tkanka=True, …))      # tkanka=True: wszystkie bryły dostają naturalne barwy i materiał tkanki, we wszystkich widokach
O.bryla('…', v, t, mat='tkanka', …)                                     # pojedyncza bryła z tkanki w okolicy, która nie ma tkanka=True
O.dodaj_widok('…', '…', tkanka=False, …)                                # wyjątek: jeden widok bez tkanki
```

- `barwa=` przy bryle albo polu to teraz **akcent**: pełny dopiero po wybraniu struktury, wcześniej tylko domieszka (28% w jądrach, 12% we włóknach). Naturalną barwę dobiera się sama po nazwie; gdy nie pasuje, dopisz wiersz w `TKANKI` (`narzedzia/mozgowie_tkanka.py`) – nie w swoim pliku.
- `o-jadra-podstawne` jest wzorem **przekrojów i układu pliku**. Jej pozostałe widoki są sprzed tej zasady (fiolet, złoto) – z nich barw nie kopiuj.
- Dwa sąsiednie jądra się zlewają? Najpierw jasność w `TKANKI` (3–6%), potem inny akcent. Nigdy odwrotnie.

**1. Podstawa jest wspólna.** `widok=dict(podstawa=True, …)` daje szklane mózgowie ustawione w głowie postaci i chowa resztę ciała. W `tlo` używasz grup `kora`, `istota-biala`, `mozdzek`, `pien`, `komory` i pojedynczych brył (`wzgorze`, `hipokamp`, `cialo-modzelowate`, `k-zakret-katowy`…; spis: `dane/nerwy/mozgowie_podstawa.py`). Mają już nazwy i karty – nie buduj ich drugi raz. Płaty składają się same z zakrętów. Inną nazwę na gotowych bryłach nadajesz przez `O.z_podstawy('wieczko czołowe', 'k-wieczko-czolowe')`. Rdzeń i narządy zmysłów robi się tak samo, tylko bez `podstawa=True`.

**2. Brakującą bryłę bierzesz z wolumenu** – mózgowia podzielonego na 158 etykiet, dopasowanego do naszej głowy:

```bash
python3 narzedzia/mozgowie.py szukaj wzgórz                       # etykiety, objętość, środek (mm od spoidła przedniego: w lewo, do przodu, w górę)
python3 narzedzia/mozgowie.py przekroj czolowy=-9 -o /tmp/x.png   # podpisany przekrój: co gdzie leży; też poziomy=6 pochyl=-13, strzalkowy=5
```
```python
O.z_mozgowia('jądro czerwienne', 'red nucleus', trojkaty=1400)                    # nazwa z rejestru, etykiety; akcent jest wspólny dla całego atlasu (M.POLA), inny podajesz w barwa=
O.czesci_z_mozgowia({'jądra poduszki': ['pulvinar of thalamus'], …}, trojkaty=5000, barwa={…})      # jedna gładka powierzchnia, nazwane części
```

Strukturę buduje się raz, w jednym pliku: jeśli jest już u sąsiada (kontrola napisze „ta sama struktura jest też w…”), weź ją stamtąd – pokaże się u Ciebie sama. Bryły z cudzych plików i z podstawy, których scena nie ma wśród własnych ani w podpisach, są cieniem w tle; mocniej albo wcale pokazujesz je wpisem w `tlo`. Jądra mają zwykle w rejestrze poziom 3–4, więc żeby było je widać od razu, daj w `widok` (albo w widoku) `poziom=3` lub `poziom=4`.

Jądro 1–3 tys. trójkątów, duża bryła do 6 tys. `gladko`: 1,6 jądra, .8 cienkie blaszki. Własne bryły okolicy razem do 60 tys.

**3. Czego nie ma w wolumenie**, szukasz po kolei:

- gotowa siatka ze zbioru `lekkie` (S/nerw/atlas/zrodla_modeli/lekkie; spis polskich nazw i kluczy: `spis.json`), głównie drobne jądra pnia: `O.z_lekkiej('jądro grzbietowe szwu', 'dr', strona='S', barwa='#…')`. Sama wskakuje na właściwe miejsce i do paczki z licencją;
- budujesz sam: rurka przez podane punkty `M.rury([M.do_ciala([...])], r)`, cienka warstwa na powierzchni sąsiada `M.blaszka('skorupa', od=('claustrum',))`, bryła obrotowa i błona kulista – gotowe w `narzedzia/przyklad_bryly.py` (soczewka, błony oka);
- droga to `O.droga('droga …', [[(34, -12, 55), M.srodek('odnoga tylna torebki wewnętrznej', z=9), …], …])` – jedno pasmo na listę punktów. W `tlo` ustaw ją na `'brak'`: pokaże się po wybraniu;
- struktura bez kształtu (w rejestrze `gdzie: 3D`, a bryły nie ma skąd wziąć – takich są 52): wystarczy podpis we właściwym miejscu, `O.miejsce('istota dziurkowana przednia', M.srodek('…'), prom=5)`.

**4. Nić głębokości**: 3–4 własne węzły w `glebokosc=[…]`, od powierzchni w głąb, jeden ze `start=True`. Węzeł ma `tlo` i własne `podpisy`; `'*': 'brak'` chowa wszystko, czego nie wymienisz obok.

**5. Widoki robi autor okolicy.** Wszystkie pozycje z listy `widoki` w `dane/sceny_*.json`, które mają Twoją okolicę w polu `okolica`, są częścią zadania – brakujące wypisuje kontrola. To dawne duże plansze powierzchni i przekrojów; osobno się ich nie rysuje. Podpisy i struktury widoku biorą się ze sceny, Ty podajesz kadr i co odsłonić:

```python
O.dodaj_widok('s-cialo-prazkowane', 'ciało prążkowane', az=84, el=7, cel=(18, -86, 1553), szer=112, wys=92, tlo={'komory': 'brak', 'kora': .10})
O.przekroj('przekroj-czolowy', 'przekrój czołowy', czolowy=-10.5, strona=1, podpisy=['skorupa', 'gałka blada', …])      # czolowy / poziomy / strzalkowy: mm od spoidła przedniego; pochyl= stopnie
```

- Pierwszy na przełączniku jest zawsze zwykły widok okolicy (`nazwa='całość'` w `widok`); razem najwyżej 6–7, nazwy do 24 znaków. Pole, którego nie podasz, jest takie jak w okolicy. Własny kadr na telefon i pion: `tel=`, `pion=`.
- Pole `styl` w scenie: „powierzchnia” i „pola” same robią pełną korę, móżdżek i pień, więc zwykle wystarczy podać `az` i `el`. Do „pól” dodaj barwy tylko tego widoku: `barwy={'zakret-przedsrodkowy': '#8C8CEC', 'zakret-zasrodkowy': '#D891B6'}`.
- **Przekrój wygląda jak plaster prawdziwego mózgu i robi się sam**: budowanie liczy jego zdjęcie z wolumenu (kora, jądra, włókna, naczynia, komory ze splotem, bruzdy), a pola tylko mówią, co się dotyka i podpisuje. Dokładniejszy podział: `pola={'jądra poduszki': (['pulvinar of thalamus'], '#7C7CE0')}` (barwa = akcent po wybraniu); niepotrzebne pole: `bez=('wieniec promienisty',)`. Poziom i pochylenie dobierz tak, żeby obraz odpowiadał rycinie z Bochenka podanej w scenie; `y` z pola `ciecia` to układ ciała, na milimetry od spoidła przelicza `M.do_mozgowia`.
- Samo zdjęcie, bez atlasu (20 s): `python3 narzedzia/mozgowie_tkanka.py czolowy=-10.5 -o /tmp/a.png`. Nowe etykiety z własnego podziału wolumenu są białe, gdy nazwa mówi o włóknach (blaszka, torebka, pęczek, droga, pole Forela…), inaczej szare. Nie nakładaj na przekrój barw przez `barwy=`.
- Własny widok spoza listy scen dostaje identyfikator bez „s-” i `podpisy=`. Wymień go w sprawozdaniu.

**6. Napisy** idą z początku listy `podpisy` (telefon 4, tablet 7, komputer 10): najpierw to, po co się tu wchodzi. Całość przed częściami – po zbliżeniu części zastąpią ją same. Brakuje nazwy? Struktura jest zasłonięta albo ma szkło poniżej .3.

**7. Sprawdzenie:**

```bash
python3 narzedzia/zbuduj.py okolica jadra_podstawne                                             # 0 błędów, nic nie brakuje z rejestru ani z listy widoków
node narzedzia/testy/widoki.mjs o-jadra-podstawne tablet dzien S/nerw/atlas/okolice/jadra_podstawne --szukaj przedmurze      # przechodzi dotknięciami wszystkie węzły i widoki; też pion, telefon, komputer, noc
```

Oba arkusze obejrzyj sam: kształt i położenie porównaj z ryciną, a na małym obrazie sprawdź, czy para jąder nie układa się w twarz (pomaga skos i `prawa=.10`: prawa strona tylko w zarysie). Cel na tablecie: do 350 tys. trójkątów i 45 poleceń. Rejestrów i scen nie zmieniasz; gdy ktoś je poprawi, `python3 narzedzia/kontrola_rejestrow.py` musi dać 0 błędów.

### Szczegóły brył

- **Materiały**: `tkanka` – domyślny wybór w nowych okolicach (sam `tkanka=True` w `widok` zamienia na nią wszystkie niżej wymienione materiały mózgowia; włókna zachowują prążki). Starsze, sprzed zasady 40% szkła: `jadro` (emalia, w kolorze `barwa`), `wlokna` (złoto z delikatnym prążkiem; włókna biegną góra–dół i w bok, a z `prazki='przod-tyl'` – z przodu do tyłu), `pasmo` (włókna w odcieniu z `barwa=`), `biala` (istota biała półkul), `plyn` (woda), `opona` (porcelana), dalej `mozg`, `rdzen`, `oko`, `narzad`, `kosc`, `chrzastka`, `miesien`, `naczynie`, `zyla`. Sąsiednie jądra mają mieć różne akcenty z palety `WIZJA.md`, p. 2 (nie czerwień, nie błękit czucia i nie złoto).
- **Krycie**: `'pelny'`, `'brak'` albo liczba 0–1 (szkło). Działa dla warstwy (`mozg`), grupy (`kora`), bryły, struktury i wzoru (`'jadro-*'`); pierwszeństwo ma węzeł nici, potem widok, potem okolica. Twoje własne bryły są w Twojej okolicy zawsze pełne, dopóki nie wymienisz ich wprost – ustawienie warstwy (`mozg='brak'`) ich nie chowa. Dobre wartości: kora wokół jąder .10–.16, bryły w tle .2, sąsiad ważny dla tematu .3–.4. Osobnych szkieł może być naraz 14; kora, móżdżek, pień, prawa strona i części jednej powierzchni liczą się po jednym.
- **Rozsuwanie**: `rozsun={'skorupa': (64, 0, 0), …}` w `widok` – o ile mm odjeżdża bryła na końcu suwaka; `rozsunNazwy=['złożone', 'rozłożone']`. Gdy okolica ma widoki, suwak pojawia się tylko w tym, który ma `rozsun=1` albo `0`. Rurek suwak nie przesuwa.
- **Własna siatka** musi być zamknięta i bez śmieci (sprawdza kontrola). Policz ją raz, osobnym skryptem, i zapisz: `zapisz_bryly('siatkowka', {'plamka': (v, t), …})` → `dane/nerwy/bryly/siatkowka.npz` (do ok. 1,5 MB); w okolicy: `B = wczytaj_bryly('siatkowka')`, `O.bryla('plamka żółta', *B['plamka'], mat='jadro', strona='L+P', poziom=2, s_='t. IV, s. …')`. Siatka z otwartego modelu: dodaj `zr='za'` (albo `'bp43'`, `'o3d'`, `'allen'`) – trafi do osobnej paczki z licencją.
- Bryłę, która jest w modelu ciała poza mózgowiem, podpisujesz przez `O.gotowa`. Drugi obraz tej samej struktury, potrzebny w jednym widoku: `O.dolacz`.
- Własne bryły widać tylko w okolicach, które mają je na swojej liście struktur. Po wybraniu jednej pozostałe robią się szklane, a kamera pokazuje ją z otoczeniem; na przekroju obraz stoi w miejscu.

## 8. Kadr, tło i napisy

Wejście w okolicę ma wyglądać jak rycina: temat duży, spokojne tło, obok niego miejsce na nazwy.

| Pole `widok` | Znaczenie |
|---|---|
| `cel`, `szer`, `wys` | środek kadru i ile milimetrów ma się zmieścić |
| `az`, `el` | kierunek: 0 przód, 90 lewa strona ciała, 180 tył; `el` dodatnie – z góry |
| `strona` | gdzie stoją napisy: `1` po prawej, `-1` po lewej, bez pola – po obu |
| `tel`, `pion` | inny kadr na telefon i na ekran pionowy, np. `tel=dict(cel=(108,-88,1338), szer=250, wys=330)` |
| `kr` | krótki tytuł, gdy pełny ma ponad 24 znaki |
| `poziom=3` | od razu widać też struktury poziomu 3 (ręka, stopa, małe okolice) |
| `bok='L'` | pokazuje tylko lewą połowę głowy – gdy prawa wchodzi w obraz |
| `glebokosc`, `rozsun`, `rozsunNazwy`, `rozsunStart` | rozdział 7 |

`tlo` zmienia otoczenie tylko w tej okolicy. Warstwy: `czaszka`, `twarz`, `kregoslup`, `klatka`, `lopatka`, `obojczyk`, `kosci_reki`, `kosci_nogi`, `kosc` (reszta kości), `miesien`, `narzad`, `naczynie`, `mozg`, `oko`, `skora`; można też podać jedną bryłę. Zasady, które się sprawdziły:

- kość, na której leży temat, jest pełna; kość, która go zasłania – szkłem .12–.35 albo jej nie ma;
- w okolicach głowy: `mozg=.08–.16`, `czaszka=.12–.2`, `twarz=.12–.3`;
- nerwy, które tylko tędy przechodzą, są w scenie w polu `przechodzace` – silnik sam robi z nich porcelanowe nici;
- temat zajmuje 55–75% wysokości ekranu. Po stronie napisów zostaje co najmniej jedna trzecia szerokości.

**Napisy** ustawia silnik: 4–5 na telefonie, 7–8 na tablecie, 10–14 na komputerze, brane z początku listy `podpisy` w scenie. Gdy ważnego podpisu nie ma, jego miejsce jest zasłonięte: zmień ujęcie albo tło. Gdy kolejność w scenie jest zła, napisz o tym w sprawozdaniu.

## 9. Podgląd i przekroje

```bash
python3 narzedzia/podglad.py oczodol --az 0,60,90,180 --bryly 'kosc,~miesien' -o /tmp/a.png
python3 narzedzia/podglad.py oczodol --kadr 30,-135,1530,90 --az 50 --el 25 --id 'nerw-(czolowy|lzowy)' -o /tmp/b.png
python3 narzedzia/arkusz.py oczodol -o /tmp/o.png           # cała okolica z czterech stron ze spisem
```

`--bryly`: grupy (`kosc`, `miesien`, `narzad`, `mozg`, `oko`, `skora`) albo fragmenty nazw; `~` = półprzezroczyste. `--strony LP` pokazuje obie strony ciała. `podglad.py` i `arkusz.py` pokazują Twoje niescalone wyniki, gdy podasz nazwę okolicy; `punkt.py` – z dopiskiem `--okolica oczodol`.

## 10. Kontrola

`zbuduj.py okolica` uruchamia ją sama; osobno: `python3 narzedzia/kontrola.py oczodol` (z `--miesnie` dodatkowo wypisze, przez które mięśnie i narządy biegnie każdy nerw).

- **BŁĄD** trzeba usunąć: nerw w kości, poza skórą, nieistniejący rodzic, zła nazwa mięśnia, nieznane pole w `widok` albo `karta`. W kanale kostnym wpisz `w_kosci`.
- **UWAGA**: obejrzyj miejsce na podglądzie. Popraw albo wyjaśnij w `uw=`.
- Na końcu jest lista struktur z rejestru, których jeszcze brakuje, z poziomami. Działa także dla okolicy, która nie ma jeszcze pliku.

Gdy ktoś zmieni nerw, od którego odchodzi Twój, kontrola zgłosi odległość od rodzica. Wystarczy zbudować swoją okolicę jeszcze raz.

## 11. Zanim oddasz

- [ ] `kontrola.py` bez błędów; uwagi obejrzane.
- [ ] Każda struktura obejrzana z co najmniej dwóch stron i porównana z tekstem na podanej stronie. Przebieg, którego nie dało się potwierdzić, ma `pewnosc` i `uw`.
- [ ] **Zrzuty** z `zrzuty.mjs --okolica …` – pięć arkuszy: `tablet`, `pion`, `telefon`, `komputer`, `tablet-noc`. Otwórz je i obejrzyj, nie tylko wygeneruj. Sprawdź na każdym:
  - czy od razu wiadomo, co jest tematem, i czy nic go nie zasłania;
  - czy napisy leżą obok tematu, nie na nim, i czy żaden nie wskazuje pustego miejsca;
  - czy po wybraniu nerwu widać całą jego drogę, właściwe mięśnie i pole skóry;
  - czy karta nie jest pusta i nie powtarza tytułu;
  - czy nic nie wisi w powietrzu, nie jest ucięte i nie przypomina twarzy.
- [ ] Ostatnia linia `zrzuty.mjs`: „przeglądarka: bez błędów i ostrzeżeń”.
- [ ] Trójkąty i polecenia rysowania (wypisane przy zrzutach): na tablecie do ok. 450 tys. i 90. Więcej – uprość bryły (`blad=`) albo zamień coś w tle na `brak`.
- [ ] Punkty z `WIZJA.md`, rozdział 19.
- [ ] Zapis: tylko własne pliki, z nazwy, np. `git commit -m "Atlas nerwowy: oczodół – gałęzie nerwu ocznego" -- nerwowy/atlas/dane/nerwy/oczodol.py`. Nie dodawaj `gotowe/` ani `paczki/`. Gdy push jest odrzucony: `git pull --rebase --autostash` i jeszcze raz.

W sprawozdaniu: co zrobione, czego z rejestru brakuje i dlaczego, które przebiegi są niepewne, ścieżka do zrzutów, liczba trójkątów i poleceń, czego potrzebujesz od innych okolic.

**Scalający** (jedna osoba na partię) uruchamia w tle `python3 narzedzia/zbuduj.py scal > dziennik 2>&1` – buduje wszystko do wspólnych katalogów, sprawdza każdą okolicę i wypisuje tabelę z wagą, trójkątami i poleceniami. Potem zapisuje `dane/nerwy/gotowe/` i `silnik/paczki/`.

## 12. Typowe błędy

| Co widać | Przyczyna i poprawka |
|---|---|
| Struktura jest dwa razy albo nie ma podpisu i karty | Nazwa inna niż w rejestrze. Kontrola to pokaże. |
| Gałąź wychodzi z niewłaściwego żebra albo palca | Brak numeru w `od` przy serii: `('gałąź brzuszna nerwu rdzeniowego', 1., NR['C5'])`. Bez numeru silnik bierze pierwszy element. |
| Linia faluje | Za dużo punktów. Usuń co drugi. |
| Gałąź sterczy z grubego pnia jak kołek | Pierwszy punkt jest zbyt blisko i w bok. Przesuń go dalej wzdłuż rodzica. |
| Dziura albo guz przy zlaniu korzeni | Ostatnie punkty korzeni i pierwszy punkt pnia muszą leżeć w tym samym miejscu. |
| Nerw skórny wskoczył na ramię | `na('skora', …)` na tułowiu trafia w wiszącą obok rękę. Podaj punkt bliżej właściwej powierzchni. |
| „brak rodzica” | Rodzic jest w cudzej, niescalonej okolicy: `--z sasiad`. Nowy plik dopisz w `kolejnosc.txt` po okolicach, z których korzysta. |
| Struktura wygląda jak plastik albo szkło | Brak `tkanka=True` w `widok`, krycie mniejsze niż `'pelny'` albo barwa nadana przez `barwy=`. |
| Przekrój jest płaski i kolorowy | Paczka bez zdjęcia: przebuduj okolicę (`zbuduj.py okolica …`), a po zmianach w silniku najpierw `node silnik/zbuduj.mjs`. |
| Jądra nie widać, choć ma krycie | W tym samym miejscu jest ponad 14 osobnych szkieł, bryła ma `poziom` 3–4 i nie wyszła jeszcze na tym powiększeniu, albo chowa ją `tlo` węzła nici lub widoku (`'*': 'brak'`). |
| Bryła jest częściowo dziurawa albo ma ciemne plamy | Część trójkątów jest odwrócona albo siatka nie jest zamknięta. Kontrola pokaże, ile krawędzi jest wolnych. |
| Obraz pełen drutów | Nerwy przechodzące trafiły do tematu. Powinny być w `przechodzace` w scenie – napisz o tym; na szybko ukryjesz je zmianą kadru. |
| Napisy uciekają na drugi bok albo znikają | Temat zajmuje całą szerokość. Przesuń `cel` tak, żeby po stronie napisów było wolne miejsce. |
| Na telefonie temat jest malutki | Brak pola `tel=`. Podaj węższy kadr, a `cel` przesuń wyżej – dół ekranu zajmie karta. |
