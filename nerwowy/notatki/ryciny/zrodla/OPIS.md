# Źródła rycin w manierze Brzuszka

Zasady rysowania: `brzuszek/ryciny_zrodla/BRIEF_RYCINY.md`. Rycina = skrypt `<id>.py`, który zapisuje `../<id>.svg`:

```
python3 pecherzyki-mapa.py            gotowa rycina      (z dopiskiem „bez”: sama bryła, bez napisów)
node kontrola.mjs KATALOG <id> …      zrzuty 360 i 900 px w kroju strony, napisy poza ramką, kolizje, odnośniki przez napisy
```

| Plik | Co daje innym rycinom |
|---|---|
| `ryclib.py`, `szerokosci.json` | biblioteka Brzuszka; zmienione tylko miejsce zapisu i szerokości liter (krój tej strony) |
| `_wspolne.py` | pióro o zmiennej grubości (`pioro`), bryła zakrętów z jednej listy bruzd (`cien_bruzd`), listki móżdżku, numery z odnośnikami, pastylki z barwą, legenda, lżejszy zapis ścieżek |
| `_posrodkowy.py` | mózgowie na przekroju pośrodkowym: półkula z bruzdami, ciało modzelowate, sklepienie, międzymózgowie, pień, komora czwarta, robak, zarys komory bocznej |
| `_podstawa.py` | mózgowie od dołu: płaty, węchomózgowie, skrzyżowanie wzrokowe, guz, przysadka, odnogi, most, rdzeń przedłużony, móżdżek – w dowolnej skali |
| `_rdzen.py` | odcinek rdzenia kręgowego jako bryła z przekrojem, z przodu i z tyłu, nici korzeni, zwój |
| `_przekroje.py` | plastry: półkule czołowo, rdzeń przedłużony, móżdżek; włókno, komórka, synapsa, znaczek neuronu; `wzor`/`uzyj` – raz narysowane, użyte wiele razy |

Kształty są zapisane jako punkty w kadrze naszego atlasu (kadr podany na początku pliku), więc nową strukturę dopisuje się ze zdjęcia atlasu z siatką w tych samych współrzędnych.
