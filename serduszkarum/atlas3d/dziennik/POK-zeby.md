# Dziennik POK – zlecenie DANE-zeby (region zeby: drzewo z opisami)

- 12:23 UTC: start; przeczytany BRIEF_POK i USTALENIA (POKARMOWY). Dziennika wcześniej nie było. Czytam notatki i t. III s. 38–99.
- 12:27 UTC: przeczytane notatki (zeby.md, slinianki.md) i t. III s. 38–99 (rozwój, filogeneza, mikroskop, nerwy, chłonka – pominięte zgodnie z briefem). Piszę generator pok_src/zeby_drzewo.py → pok_dane/zeby.json. Ważne: w bazie brak ślinianek przyusznych, mięśnia policzkowego i żwacza oraz trzecich trzonowych – do narysowania.
- 12:28 UTC: GOTOWE. pok_dane/zeby.json (generator: pok_src/zeby_drzewo.py – poprawki wprowadzać w nim i uruchomić), 137 pozycji (p-zeby, p-slinianki i dzieci), 43 z polem nacz; sprawdz zeby: uwag 0, Łacina 110/110 w drzewie. Do naczynia_braki.json dopisane 4: gg. gruczołowe t. twarzowej, gg. zębowe (3). Geometrii (pok_src/zeby.py) jeszcze nie ma – nie należy do tego zlecenia.
  Do narysowania od zera (brak w bazie): ślinianki przyuszne z przewodem, żwacz i m. policzkowy jako tło, trzecie trzonowce, 20 zębów mlecznych, ząb w przekroju, przewody, powięzie. Współrzędne w polach "gdzie" są z ramek bazy (przewody i przyusznica – szacunek, sprawdzić na modelu).
  Sprawdzian „poza zakresem” fałszywie łapie zęby mleczne (wzorzec „mlecz”) – NIE usuwać.

# Dziennik POK – zlecenie POK-zeby (GEOMETRIA; generał)
- 12:30 UTC: start; brief, ustalenia przeczytane. Teraz: drzewo zeby.json (pole gdzie), narzędzia nar_p/nar_g, baza.
- 12:32 UTC: plan geometrii: pok_src/zb_zeby.py (pola wokselowe 16 zębów stałych z bazy + guzki/bruzdy własne, M3 i mleczne z przekształceń), zb_przekroj.py (model w przekroju, siekacze), zb_kosc.py (wyrostki z zębodołami), zb_slin.py (ślinianki, przewody, powięzie), zeby.py (złożenie). Punkty ujść z pok/usta.json.
- 12:43 UTC: DZIAŁA pok_src/zb_zeby.py (6 s) → cache/pok_zb_zeby.pkl, cache/pok_zb_pola.pkl: 16 zębów stałych (z guzkami, bruzdami, M3) + 10 mlecznych, każdy: korona i korzeń; podgląd: python3 pok_src/zb_podglad.py z1.png -l 1 -w=0,5,-1,-155,1457,75. Teraz zb_kosc.py (wyrostki z zębodołami) i zb_przekroj.py (model przekrojowy).
- 12:46 UTC: DZIAŁA pok_src/zb_kosc.py (1 min) → cache/pok_zb_kosc.pkl (kości z prawdziwymi zębodołami), cache/pok_zb_przekroj.pkl (model M1 dolnego z sąsiadami w 8 warstwach, siekacze rozcięte). Wygląda świetnie (podglad/pzb/m2.png). Teraz zb_slin.py (ślinianki), potem zeby.py (złożenie).
