# Dodatek N – Notatki

## Co jest
- **Spis treści:** 23 miniatury na papierowych serwetkach. 24 płatki serwetki nacinają się z procentem rozdziału; rozdział powtórzony w całości ma limonkowy papier, dwie wstążki i ptaszek pod „100%”. Pod nazwą części koronka zamiast gołej kreski.
- **Nagłówki 23 rozdziałów:** każdy z własnym narządem i układem, m.in. bukiet zębów w przekroju, kiście ślinianek zwisające zza paska, brama podniebienia z paprociami jak drzewkami, jelito grube jako rama gwiozdy, pisanka-jajnik w gnieździe z liści. Najpierw największą skalę dostaje narząd, potem liście biorą tyle miejsca, ile zostało obok tekstu.
- **Wnętrze:** ścieg z winietą między podrozdziałami (rozkwita po „powtórzone”), koronkowa lamówka ramek, koronkowa podkładka rycin i „W skrócie”, ząbki pod nagłówkiem tabel. „Powiększ” siedzi na górnym brzegu ramy, w wolnym marginesie, i niczego nie zasłania.
- **Koniec rozdziału:** gwiozda z narządem (jeden wycinek = jeden podrozdział) i licznik, niżej poprzedni i następny rozdział z miniaturami, teraz także na komputerze. Zaznaczenie podrozdziału od razu nacina gwiozdę w nagłówku i na końcu; ostatni podrozdział daje krótką nagrodę ze wstęgą „rozdział powtórzony”.

## Gdzie
| Plik | Rola |
|---|---|
| `kod.js`, `wnetrze.css` | wynik budowania – nie edytować ręcznie |
| `styl.css` | drobne reguły spisu, zatrzymanie kołysania poza ekranem |
| `latki.py` | wpięcie w `notes()` i `ntPaint()`, `wnetrze.css` na koniec arkusza, usunięcie z szablonu danych motywów, które są już w `kod.js` |
| `motywy.json` | poprawione motywy dla pozostałych dodatków (surowy zapis) |
| `robocze/n_motywy.py`, `n_motywy2.py`, `n_motywy3.py` | rysunki; późniejszy plik nadpisuje wcześniejszy |
| `robocze/kod_a.js` | kompozycje nagłówków `WY.S['r-<id>']`, `t` telefon, `k` od 700 px |
| `robocze/kod_b.js` | miniatury `WY.M['<id>']` |
| `robocze/kod_c.js` | koniec rozdziału, miniatury sąsiadów, nagroda |
| `robocze/wnetrze.src.css`, `styl.py` | wnętrze rozdziału; `styl.py` rysuje koronki, ścieg i winietę |

Budowanie: `robocze/b.sh` (sam N) albo `robocze/b.sh N L W`.

## Jak dodać rozdział
1. Motyw: funkcja w `n_motywy3.py`, wpis do `ALL` i nazwa w `pakuj_lista.txt`. Podgląd: `rysuj.py nazwa`, potem `p.sh`.
2. Kompozycja w `kod_a.js`, miniatura w `kod_b.js`. Bez nich rozdział też działa, tylko z samą gwiozdą zamiast narządu.
3. Obejrzeć w 62 px i po zmrużeniu oczu. Odrzucone, bo wyglądały jak zwierzę albo twarz: gruczoł krokowy z pęcherzykami nasiennymi od tyłu, cztery liście w narożach rombu, dwa jasne migdałki, para liści przy języku na tej samej wysokości.

## Sprawdzanie
`uklad.js` (tekst kontra prototyp), `nagl.js` (wszystkie nagłówki), `mini.js` (miniatury), `wn.js` (wnętrze), `zaznacz.js` (postęp i nagroda), `funkcje.js` (dopiski, ryciny, spis, ANG), `druk.js`, `czas.js`. WebKit: `ENG=webkit …/wystroj/C/pw/wk.sh skrypt.js …`.

## Uwagi
- Klasa `.rd` znaczy w notatkach „podrozdział powtórzony”, a na stronie pytania – kartę „Przeczytaj w Bochenku”. Początek `wnetrze.src.css` odcina notatki od jej koronki.
- Świadomie bez zmian: tło, kolory, krój i odstępy tekstu notatek, śródtytuły części, dopiski, wydruk.
