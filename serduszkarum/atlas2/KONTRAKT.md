# KONTRAKT tablic – Atlas 2 (wersja 1)
A = /tmp/claude-0/s/560123589124/scratchpad/atlas56. Wzór działającej tablicy: `A/src/reka.py`. Jak rysować: `A/BRIEF_RYSOWNIK.md`.

## Pliki
| plik | co to |
|---|---|
| `A/src/<tablica>.py` | skrypt rysownika (jedyne źródło); wspólne kształty zlecenia: `A/src/_<zlecenie>_wspolne.py` |
| `A/tablice/<tablica>.tlo-2000.webp`, `.tlo-1000.webp` | nieruchomy podkład (2000 px < 250 KB, 1000 px < 115 KB) |
| `A/tablice/<tablica>.json` | naczynia, podpisy, przejścia (< 80 KB) |
| `A/tablice/<tablica>.bledy.json` | błędy zgłoszone przy zapisie (czyta je kontrola) |
| `A/tablice/spis.json` | 28 tablic + przydział każdego id do tablicy; powstaje z `A/lib/spis.py` (zmiana przydziału = wpis w `P` i ponowne uruchomienie; zgłoś w raporcie) |
| `A/lib/atlaslib.py` | biblioteka (Plotno, Tablica, krzywe). **Nie zmieniaj** – własne funkcje dopisuj w swoim skrypcie; błąd biblioteki zgłoś w dzienniku |
| `A/lib/sprawdz.py <t>` | kontrola (ma być 0 błędów); `A/lib/podglad.js <t>` zrzuty PC/telefon do `A/podglad/` |
| `A/silnik/` | przeglądarka: `atlas.js`, `atlas.css`, `proba.html` (właściciel: SILNIK) |

## Układ
- Szerokość **zawsze 1000** jednostek, wysokość 700–1500, **najlepiej 1000–1200** (na PC liczy się wysokość okna: im niższa tablica, tym większy rysunek). y w dół.
- Widok od przodu: prawa strona ciała po LEWEJ stronie rysunku. Każde ujęcie zgłoś przez `T.widok(id, nazwa, x, y, w, h, opis, napis=(x,y,k))` – napis mówi, skąd patrzymy; prostokąt służy przyciskom ujęć, a na telefonie tablica z kilkoma ujęciami otwiera się na pierwszym.
- Naczynia i podpisy leżą w jednostkach tablicy; tekst ma na ekranie stałą wielkość (PC 13 px, telefon 11,5 px).

## Naczynie: `T.naczynie(id, pts, r, …)` → część (słownik), którą podajesz dalej jako `od=` / `do=`
| pole | znaczenie |
|---|---|
| `id` | id z mapa_tetnic.json (bez zmian). To samo id można rysować wiele razy: naczynia mnogie (tt. palców), dwa ujęcia, odnogi |
| `pts` | punkty osi od serca ku obwodowi; krzywa robi się gładka sama |
| `r` | (promień na początku, na końcu) albo lista promieni w punktach. Skala: aorta 22–30, pnie 9–14, średnie 5–8, małe 2.5–4, drobne 1.2–2 |
| `od` | pień (id albo część): początek trafia **dokładnie na oś pnia** i sam się łagodnie rozszerza. Błąd, gdy podany punkt jest dalej niż 14 jedn. |
| `do` | naczynie, z którym się łączy na końcu (zespolenie, zamknięcie łuku) |
| `z` | kolejność w głąb: większe = bliżej patrzącego. Pień i jego gałęzie **to samo z** (gładkie rozwidlenie), krzyżujące się – różne |
| `g` | wygląd głębokości: 0 powierzchownie (żywa czerwień, cień), 1 głębiej (ciemniej, bez cienia), 2 bardzo głęboko |
| `pod` | kształt albo lista kształtów z podkładu, POD którymi naczynie przechodzi → część zakryta (blada, przerywana) liczy się sama |
| `zakryte` | to samo ręcznie: pary ułamków długości albo punktów |
| `koniec`, `poczatek` | `'przeciety'` = owalne światło przeciętego naczynia; `'cienki'`; `'laczy'` |
| `p` | 1–2 widać zawsze; 3 = drobiazg, dopiero od przybliżenia 1,6× |
| `kret` | naturalna falistość 0.7–1.6 |
| `tlo=True` | powtórzenie z innej tablicy dla orientacji (blade; nie musi mieć podpisu) |
| `u` | `'a'` tętnica, `'v'` żyła – żyły dojdą później na tym samym podkładzie |
| `w` | id ujęcia; `od='id'` szuka pnia tylko w tym samym ujęciu |

`T.galazki(część, n, długość)` – drobne bezimienne gałązki; `T.kropka(id, x, y, r)` – naczynie w przekroju; `T.punkt(część, 0.3)` – punkt na osi.

## Podpisy
- `T.podpis(id, x, y, k, cel, p)` – **(x, y) to koniec napisu bliższy rysunkowi**: po lewej stronie `k='p'` (tekst rośnie w lewo), po prawej `k='l'`. `cel` = punkt na naczyniu. `p`: 1 od razu, 2 od 1,6×, 3 od 2,9×. Kolejność wpisów = ważność (pierwszy wygrywa miejsce). Nazwa bierze się z danych.
- `T.napis_tla(nazwa, x, y, k, cel, la, p)` – kości, mięśnie, narządy: kursywa, szaro, zwykle p=2.
- Po przybliżeniu przeglądarka sama przysuwa napisy do naczyń, chowa nachodzące i te, których naczynie jest poza ekranem.

## Przejścia
`T.przejscie(tablica, id, x, y, kier, 'Nazwa')` przy końcu wychodzącym za kadr. Rysunek uciętej okolicy wygaś: `P.wygas(gora=60)`; naczynie zacznij ok. 40 jedn. od brzegu z `'przeciety'`.

## JSON (dla SILNIKA)
`{v, id, n, la, okolica, w:1000, h, skad, tlo:[mały, duży], widoki:[{id,n,o,x,y,w,h,np}], nacz:[…], podp:[{id,x,y,k,p,c:[x,y],n?,w?}], tlop:[{n,la?,x,y,k,p,c?}], przej:[{t,id,x,y,k,n}]}`
`nacz[i]`: `id, z, g?, p?, w?, u?('v'), t?(1 = powtórzenie z innej tablicy)`, `os` = oś [x,y,x,y…] (do trafień i drogi krwi), `r` = [promień w środku, na końcu], `L` = długość, `od`/`do` = [indeks części, odległość wzdłuż jej osi], `pr` = przecięte końce [x, y, r, kąt, 1 gdy kółko], ścieżki SVG **w jednostkach 0,1** (rysować w `scale(.1)`): `d` obrys, `m` jaśniejsza ściana, `l` światło, `c` część zakryta. Kolejność w obrębie jednego z: zakryte → cienie → obrysy → d → m → l wszystkich naczyń naraz (dzięki temu rozwidlenia są bez szwów).

## Dla SILNIKA
- Gotowe w `A/silnik/atlas.js` (`Atlas2(el, {drzewo, spis, tablica, obraz, start})`): kamera (mysz, kółko, szczypanie, bezwładność, przelot), ostrość po zatrzymaniu (will-change tylko w ruchu), trafianie, wybór z drogą krwi do miejsca odejścia, przygaszenie, opis, okruszki, sąsiednie gałęzie, strzałki, przyciski ujęć, przejścia, dobór napisów. Zdarzenia: `naWybor, naTablice, naPrzejscie, brakTablicy`. Testy: `at._t`.
- Wybór rysuje się jako kopia w drugim svg (`.at2-wyb`) nad całą przygaszoną warstwą – nie zmieniaj na klasy pojedynczych ścieżek (na skrzyżowaniach wychodzą plamy).
- Do zrobienia: funkcje z `A/FUNKCJE.md`; ekran „Całość” jako tablica `calosc` z polami okolic; tablice ładowane na żądanie; ładowanie sąsiednich z wyprzedzeniem; język łacina/angielski (dziś w opisie jest tylko `la`); id bez własnej tablicy (`calosc` ma tylko powtórzenia); grupy (`spis.grupy`) nie mają rysunku – klik prowadzi do rodzica lub pierwszej gałęzi; wspólny podkład dla żył: druga lista `nacz` z `u:'v'` z osobnego pliku `<tablica>.zyly.json`; dolny pasek opisu przeciągany palcem; stary atlas w trybach Żyły/Oddechowy.
- Klawiatura: w starym atlasie strzałki przesuwały rycinę, plan każe chodzić nimi po drzewie (tak jest w szkielecie) – Shift+strzałki mogą przesuwać.
