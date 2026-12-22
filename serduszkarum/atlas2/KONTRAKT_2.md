# KONTRAKT 2 – żyły i układ oddechowy (uzupełnia KONTRAKT.md; tamto obowiązuje dalej)
Działające próbki: `A/src/reka.zyly.py` (żyły na gotowej tablicy; Z6 ją przejmuje), `A/src/_wzor_odd.py` (obszary, linia, punkt).

## Pliki i polecenia
| układ | skrypt | wynik | przydział id |
|---|---|---|---|
| żyły na tablicy tętnic | `A/src/<t>.zyly.py` | `A/tablice/<t>.zyly.json` (podkład bez zmian – NIE maluj go) | `PZ` w `A/lib/spis.py` |
| nowa tablica żył (zatoki, nieparzyste, wrotna, zyly-kg, zyly-kd) | `A/src/<t>.py` | `<t>.tlo-*.webp` + `<t>.zyly.json` (`Tablica(…, uklad='z')`) | `PZ` |
| tablica oddechowa | `A/src/<t>.py` | `<t>.tlo-*.webp` + `<t>.odd.json` (`Tablica(…, uklad='o')`) | `PO` |

Limity: podkład 250 KB, JSON **każdego układu** 80 KB. `python3 A/lib/sprawdz.py reka.zyly` (nowe tablice: sama nazwa), `node A/lib/podglad.js reka.zyly [--id … --zoom … --na x,y] [--u w]` (`--u w` = tętnice i żyły naraz).
Co należy do Twojej tablicy: `python3 A/lib/spis.py` (liczby) i `A/tablice/spis.json` → `id`. Zmiana przydziału = wpis w `PZ`/`PO` + ponowne uruchomienie spis.py (tylko swoje id; zgłoś w raporcie).

## Żyły
```python
import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
Z = zyly('udo')                       # wczytuje A/src/udo.py bez malowania; rozmiar i ujęcia te same
K, U = Z.m.K, Z.m.F                   # Z.m = moduł tętnic: kształty podkładu, układ współrzędnych…
T = lambda i, w=None, n=0: Z.tet.os(i, w)[n]      # tętnica z tamtej tablicy (jej oś i grubość)
zu = Z.zyla('z-udowa', Z.wzdluz(T('t-udowa'), bok=-16), (9, 12), koniec='przeciety', pod=K['krawiecki'])   # najpierw pień…
Z.zyla('z-gleboka-uda', [(610, 700), (600, 520), (560, 330)], (4, 7), do=zu, g=1)                           # …potem dopływy
Z.towarzyszace('z-piszczelowe-tylne', T('t-piszczelowa-tylna'), (3, 4.5), do='z-podkolanowa', pod=K['plaszczkowaty'])
Z.splot('z-splot-pecherzowy', POLE, r=1.6, oczko=22, do='z-pecherzowe')
Z.podpis('z-udowa', 200, 300, 'p'); Z.przejscie('pachwina', 'z-udowa', 430, 20, 'g', 'Pachwina'); Z.zapisz()
```
- `zyla(id, pts, r, do=, zp=, koniec=, poczatek=, …)`: **pts od obwodu do ujścia**, `r=(na obwodzie, przy ujściu)`, `do` = żyła, do której uchodzi (narysowana wcześniej w tym samym ujęciu; ostatni punkt ≤ 14 jedn. od jej osi), `zp` = zespolenie na początku. Bez `do` ujście jest przecięte (`koniec`). Reszta jak w `naczynie()`: `z g p w pod zakryte kret seed klin tlo`. `T.punkt(żyła, .3)` liczy od obwodu.
- `wzdluz(tętnica, bok, a, b)` → punkty równoległe do osi tętnicy, od obwodu ku sercu (bok + w prawo / w dół, − w lewo / w górę; a, b = ułamki od serca). Odsunięcie = suma promieni + 1–2.
- `towarzyszace(id, tętnica albo lista części, r, do=, odst=, a=, b=, mostki=, ujscie=)` → para żył z poprzecznymi połączeniami. `splot(id, pole, r, oczko, do=, ujscie=)` → siatka jako jedna część (pole wielokąt albo `LineString(…).buffer(8)`), dotyka się w całym polu.
- `u='v'` (domyślnie) granat; żż. płucne `u='a'` (krew tętnicza). Tętnice w trybie Żyły pokazuje blado przeglądarka – nie powtarzaj ich. Na nowych tablicach tętnice dla orientacji: `Z.naczynie('t-…', …, tlo=True)`.
- Żyła jest grubsza od swojej tętnicy (ok. ×1,2–1,4), biegnie łagodniej, bez `kret` albo do .5. Powierzchowne: g=0, pod skórą, nieco wijące się.
- Napisy tła i nazwy ujęć przychodzą z tablicy tętnic; podpisy żył i przejścia ustawiasz od nowa. `Z.napis_tla` tylko dla nowych rzeczy.
- Id z `jak` w danych (np. prawa ramienno-głowowa) rysuj tylko tam, gdzie strona prawa naprawdę jest inna.

## Obszary, linie, punkty (oddechowy)
```python
T = Tablica('krtan-chrzastki', 'Chrząstki krtani', H, 'krtan', skad='…', uklad='o'); W = dict(w='przod')
T.obszar('o-chrzastka-tarczowata', K['tarczowata'], z=5, **W)            # TEN SAM kształt, który malował P.bryla(...)
T.obszar('o-rog-gorny', K['rog'], z=6, pod=K['blona'], **W)              # część: większe z; pod = co ją zasłania (odejmuje się)
T.linia('o-kresa-skosna', [(…), (…)], **W)                               # brzeg, kresa, granica
T.linia('o-dolna-linia-graniczna', [...], rys=('#2d6f7a', 3, 'kreski'))  # rysowana stale (ostra przy powiększeniu)
T.znak('o-guzek-tarczowy-gorny', x, y, r=7, **W)                         # kąt, guzek, mały otwór
T.zestaw('o-blona-wloknista-tchawicy', 'o-chrzastki-tchawicze', 'o-wiezadla-obraczkowe')   # bez własnego kształtu = suma innych
T.naczynie('o-op-gorne-prawe', [...], (9, 6), od=…, u='o')               # oskrzele jako rurka (u='o' chrząstkowa, 'v' granat, 'a' czerwień)
```
- Rysunek jest w podkładzie, obszar tylko się podświetla (złota obwódka + lekkie wypełnienie) i reaguje na dotyk. Dlatego podawaj **ten sam** kształt shapely (trzymaj go w `K`), a widoczny skrawek otrzymasz przez `pod=`. Bez współrzędnych „na oko”.
- Kolejność dotyku: punkt > linia > stos obszarów. Pierwsze dotknięcie bierze najgłębszy obszar o wielkości ≥ 70 px na ekranie, każde następne w tym samym miejscu schodzi poziom głębiej, potem wraca. Stos układa się sam: przodek w drzewie → potomek, potem `z`, potem wielkość. Całość pod częściami jest potrzebna (daj obszar i całości, i części).
- Rodzic bez własnego obszaru = suma narysowanych dzieci (nie wymaga wpisu). Opisowe `BEZ` w spis.py nie wymagają rysunku; dopisz tam tylko to, czego naprawdę nie da się narysować, i zgłoś.
- To samo id można dać w kilku ujęciach (`w=`), a na innych tablicach powtarzać do woli. Części parzyste: dwa razy to samo id.
- Obszar mniejszy niż ok. 12×12 jedn. poszerz (`r=3`) albo zamień na `znak()`; `p=3` = dopiero po przybliżeniu.
- Oskrzela i naczynia płuc: `naczynie()`; tt. płucne `u='v'` (krew żylna), żż. płucne `u='a'`, oskrzela `u='o'`.
- Podpisy: `T.podpis(id, x, y, k)`; cel sam trafia w obszar (`cel=` gdy chcesz wskazać miejsce). `odd-calosc` ma pola okolic jak `calosc`: po `zapisz()` dopisz do JSON klucz `pola` (wzór: koniec `A/src/calosc.py`).
- Przekroje, wnętrza i warstwy tak samo: maluj, potem podaj kształty. Żadnych twarzy: oczu nie rysuj; nos z zarysem profilu jest w porządku.

## JSON (dla silnika)
Jak w KONTRAKT.md plus: `uklad` ('z'|'o'); splot: `nacz[i].pl` = pola dotyku; `obsz:[{id,z,p?,w?,b:[x0,y0,x1,y1],a:pole,d:ścieżka ×10}]`, `lin:[{id,z,p?,w?,os,rys?}]`, `pkt:[{id,x,y,r,z,w?}]`, `zest:{id:[id…]}`.
Żyły zapisane są od ujścia ku obwodowi, więc `od` = [część, do której uchodzi; miejsce] – droga krwi liczy się tak samo jak w tętnicach, tylko w drugą stronę.
Silnik składa warstwy funkcją `Atlas2.zloz({t, z, o}, 't'|'z'|'o'|'w')`; `c.uk` = układ, `c.bl` = blada tętnica w trybie Żyły.
