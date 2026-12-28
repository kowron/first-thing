# Jak zbudować okolicę atlasu

Instrukcja dla autora jednej okolicy (np. „Oczodół”, „Miednica i krocze”). Prowadzi od zera do oddania. Wygląd opisuje `WIZJA.md`, silnik – `OPIS_TECHNICZNY.md`; do pracy nad okolicą ten plik wystarczy.

Okolica to jeden plik `dane/nerwy/<okolica>.py`. Opisujesz w nim, którędy biegną nerwy: przez jakie punkty, od czego odchodzą, jak są grube. Całą resztę – gładkie rurki, rozgałęzienia, prawą stronę ciała, podpisy, wybór palcem, przygaszanie – robi silnik.

## 1. Co wolno zmieniać

| Twoje | Wspólne – tylko czytaj |
|---|---|
| `dane/nerwy/<okolica>.py` | cudze pliki okolic, `_wspolne.py` |
| `dane/nerwy/gotowe/<okolica>.json` i `.npz` (powstają same) | `narzedzia/`, `silnik/` (także `silnik/paczki/` – składa je koordynator) |
| jeden wiersz w `dane/nerwy/kolejnosc.txt`, jeśli plik jest nowy | `dane/rejestr_*.json`, `dane/sceny_*.json`, `WIZJA.md` |
| własny katalog podglądu poza repozytorium | |

Brakuje Ci czegoś w cudzej okolicy albo w narzędziach? Zapisz to w sprawozdaniu, nie poprawiaj sam.

Nazwa pliku = identyfikator okolicy z `dane/sceny_*.json` bez „o-”, z podkreśleniami: `o-miednica-i-krocze` → `miednica_i_krocze.py`. Większość okolic ma już plik z pierwszą wersją głównych nerwów. Uzupełniasz go i poprawiasz, nie zaczynasz od nowa.

## 2. Zanim zaczniesz

```bash
cd nerwowy/atlas
python3 narzedzia/kontrola.py oczodol              # co jest, co jest źle i czego z rejestru jeszcze brakuje
python3 narzedzia/arkusz.py oczodol -o /tmp/o.png  # cała okolica z czterech stron ze spisem
```

1. Lista struktur: `dane/rejestr_*.json` (pola `okolica`, `rodzic`, `strona`, `poziom`, `model`). Scena w `dane/sceny_*.json`: `struktury`, `podpisy`, `ryciny`, `tlo`.
2. Przebieg każdego nerwu przeczytaj w tekście Bochenka na podanych stronach. Bochenek jest źródłem, model tylko pokazuje, gdzie co leży w tym ciele.
3. Obejrzyj plik, który już działa i jest podobny do Twojego: `udo.py` (nerwy kończyny), `splot_ramienny.py` (splot), `jama_brzuszna.py` (sploty na naczyniach, osobna prawa strona), `reka.py` (serie palców).

## 3. Układ współrzędnych

Milimetry. **x+ = lewa strona ciała**, **y− = przód**, **z = góra** (stopy −78, czubek głowy 1641). Rysujesz tylko lewą stronę; prawa powstaje z odbicia.

Kierunki w funkcjach mają nazwy: `przod`, `tyl`, `bok` (od środka ciała), `przysr` (ku środkowi), `gora`, `dol`.

## 4. Pierwszy nerw

```python
"""Splot ramienny, jama pachowa i bark (t. V, s. 36–47)."""
from _wspolne import *
from nerwy import *
O = Okolica('splot_ramienny', 'Splot ramienny, jama pachowa i bark', widok=dict(cel=(92, -88, 1326), szer=230, wys=190, az=8, el=6))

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

Uruchomienie: `python3 dane/nerwy/splot_ramienny.py` (1–3 s). Skrypt wypisze liczbę struktur i uwagi, np. „brak rodzica”.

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
| `miesnie`, `skora` | co unerwia: bryły mięśni i nazwy pól skóry |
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
O.bryla('jądro ogoniaste', v, t, mat='mozg', strona='L+P', poziom=2)                                                 # własna siatka: wierzchołki i trójkąty
O.gotowa('most', ['most'], strona='S', poziom=2)                                                                     # nazwa dla bryły, która już jest w modelu ciała
O.prawa(q, [(-25, -104, 1350), …], od=('nerw błędny', None))                                                          # inny przebieg po prawej (punkty z x ujemnym)
O.z_modelu('nerw twarzowy', ['Facial nerve (VII).l'], zr='za', start=(11, -74, 1503), r=(1.45, 1.3))                 # oś wzięta z otwartego modelu
```

- **Pole skóry** nerw wskazuje przez `skora=['udo-boczne']`. Sąsiednie pola same wyznaczają sobie granicę, gdy wymienisz je w `obok`.
- **Bryła** musi być zamknięta, z trójkątami zwróconymi na zewnątrz (sprawdza to kontrola). Materiały: `mozg`, `rdzen`, `oko`, `narzad`, `kosc`, `chrzastka`, `miesien`, `naczynie`, `zyla`. Dużą siatkę uprości `blad=.2` (mm). Własne bryły poziomu 2–4 widać tylko w Twojej okolicy, zawsze pełne, nawet gdy ich warstwa jest ze szkła.
- **Gotowa bryła** (`O.gotowa`) dostaje podpis i można ją wybrać; to, czy ją widać, zależy od `tlo`. Identyfikator znajdziesz przez `punkt.py szukaj`.
- **Oś z modelu**: `bp43` (BodyParts3D 4.3), `za` (Z-Anatomy), `o3d` (Open3DModel). Spis nazw siatek: `python3 -c "import sys; sys.path.insert(0,'narzedzia'); import modele_obce as M; print(M.nazwy('za','facial'))"`. Nerw trafia wtedy do osobnego pliku z podpisem i licencją źródła. Zasady: jeden nerw = jedno źródło (zbiory różnią się położeniem o 8–12 mm); z Z-Anatomy nie bierzemy ucha ani nerki; model nie zastępuje opisu – sprawdź przebieg z tekstem i na przekrojach. Dwie pułapki w Z-Anatomy: siatki nazwane „korzenie nerwu trójdzielnego” to w rzeczywistości jego jądra, a jądra przedsionkowe leżą w złym miejscu.

## 7. Podgląd

Szybki, bez przeglądarki (3 s):

```bash
python3 narzedzia/podglad.py oczodol --az 0,60,90,180 --bryly 'kosc,~miesien' -o /tmp/a.png
python3 narzedzia/podglad.py oczodol --kadr 30,-135,1530,90 --az 50 --el 25 --id 'nerw-(czolowy|lzowy)' -o /tmp/b.png
```

`--bryly`: grupy (`kosc`, `miesien`, `narzad`, `mozg`, `oko`, `skora`) albo fragmenty nazw; `~` = półprzezroczyste. `--strony LP` pokazuje obie strony ciała.

Prawdziwy atlas, we własnym katalogu (5 s; nie rusza niczego wspólnego):

```bash
K=/tmp/moja-okolica
python3 narzedzia/zbuduj.py proba $K                                        # $K/index.html można otworzyć z dysku
node narzedzia/zrzuty.mjs $K.png --strona $K --ekran tablet --kol 2 "a.lec('o-oczodol')" "await a.wybierz('nerw-czolowy',{str:'L'})"
```

Ekrany: `tablet` (1280 × 800), `pion` (800 × 1280), `telefon`, `komputer`; motyw `--motyw noc`. W cudzysłowach są polecenia silnika, w których `a` to atlas (lista w `OPIS_TECHNICZNY.md`).

**Kadr okolicy** ustawiasz w `widok`: `cel` – środek, `szer` i `wys` – ile milimetrów ma się zmieścić, `az`, `el` – kierunek, `poziom=3` – gdy od razu mają być widoczne także struktury poziomu 3 (ręka, stopa). `tlo` zmienia tło tylko w tej okolicy: warstwy `kosc`, `czaszka`, `kregoslup`, `klatka`, `miesien`, `narzad`, `naczynie`, `mozg`, `oko`, `skora`; wartości `pelny`, `duch` (szkło), `brak`. Zamiast warstwy można podać jedną bryłę, np. `tlo={'zuchwa': 'duch', 'kosc-gnykowa': 'pelny'}`.

Podpisy i ich kolejność pochodzą z rejestru (`podpisy` w scenie). Jeśli podpis nie pojawia się, jego miejsce jest zasłonięte: zmień ujęcie albo tło.

## 8. Kontrola

```bash
python3 narzedzia/kontrola.py oczodol
python3 narzedzia/kontrola.py oczodol --miesnie      # dodatkowo: przez które mięśnie i narządy biegnie każdy nerw
```

- **BŁĄD** trzeba usunąć: nerw w kości, poza skórą, nieistniejący rodzic, zła nazwa mięśnia. W kanale kostnym wpisz `w_kosci`.
- **UWAGA**: obejrzyj miejsce na podglądzie. Popraw albo wyjaśnij w `uw=`.
- Na końcu jest lista struktur z rejestru, których jeszcze brakuje, z poziomami. „Miejsce” robisz przez `O.miejsce`. Lista działa także dla okolicy, która nie ma jeszcze pliku: `kontrola.py pien_mozgu`.

Gdy ktoś zmieni nerw, od którego odchodzi Twój, kontrola zgłosi odległość od rodzica. Wystarczy uruchomić swój plik jeszcze raz.

## 9. Zanim oddasz

- [ ] `kontrola.py` bez błędów; uwagi obejrzane.
- [ ] Każdy nerw obejrzany z co najmniej dwóch stron i porównany z tekstem na podanej stronie.
- [ ] Przebieg, którego nie dało się potwierdzić, ma `pewnosc` i `uw`.
- [ ] Prawdziwy atlas obejrzany na ekranach tablet, pion, telefon, komputer oraz w motywie ciemnym. Zrzuty otwarte i przejrzane, nie tylko wygenerowane.
- [ ] Wybranie każdego głównego nerwu: widać całą drogę od korzeni do końca, właściwe mięśnie i pole skóry.
- [ ] Punkty z `WIZJA.md`, rozdział 19.
- [ ] Zapis w repozytorium: tylko własne pliki, np. `git commit -m "…" -- nerwowy/atlas/dane/nerwy/oczodol.py nerwowy/atlas/dane/nerwy/gotowe/oczodol.json`.

W sprawozdaniu: co zrobione, czego z rejestru brakuje i dlaczego, które przebiegi są niepewne, czego potrzebujesz od innych okolic.

## 10. Czego się wystrzegać

- **Nazwa nie taka jak w rejestrze** – powstaje druga, osobna struktura. Kontrola to pokaże.
- **Numer w `od`** przy seriach: `('gałąź brzuszna nerwu rdzeniowego', 1., NR['C5'])`. Bez numeru silnik weźmie pierwszy element serii.
- **Za dużo punktów** – linia faluje. Usuń co drugi.
- **Gałąź odchodząca pod kątem prostym** od grubego pnia wygląda jak kołek. Daj pierwszy punkt nieco dalej wzdłuż rodzica.
- **Kilku rodziców** (zlanie korzeni): ich ostatnie punkty i pierwszy punkt pnia mają leżeć w tym samym miejscu. Resztę – gładki pień i boczne wejścia – robi budowanie.
- **Kolejność okolic**: rodzic musi być zbudowany wcześniej. Nowy plik dopisz w `kolejnosc.txt` po okolicach, z których korzysta.
