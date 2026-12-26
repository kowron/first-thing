# ODD-KLATKA – dziennik (stan 23.12, 02:12 UTC)
**Stan: KOMPLET 210/210 pozycji regionu „klatka”.** `odd/klatka.json` (364 rury i linie, 121 brył, 1 punkt, ok. 270 KB) + `cialo/wyjscie/odd-klatka.json` (122,8 tys. trójkątów, ok. 508 KB). `python3 lib/odd.py sprawdz klatka` – 0 uwag; wszystkie bryły poza łatkami są szczelne (`node odd_src/_szczelne.mjs cialo/wyjscie/odd-klatka.json`).
## Przebudowa
`python3 odd_src/klatka.py` (ok. 1 min; `--od-nowa` liczy płuca od zera, `--bez-paczki` tylko odd/klatka.json; puszczać w tle z logiem logi/klatka_odd.log). Potem `python3 lib/odd.py sklej`.
Oglądanie: `python3 odd_src/_podglad.py wynik.png -w=az,el -o 'regex~barwa~krycie' -z opl,dod` (szybkie, bez silnika); w silniku `bash cache/odd_test.sh && node silnik/przeglad.js oddk --w 1440 --h 900 --q "o3=1&z3=1&u=o" x="pick('o-s6-l','L')"`, arkusz: `odd_src/_ark.py`.
## Z czego się składa
- `kl_rury.py` – tchawica, oskrzela główne/płatowe, 20 drzew segmentowych (osie z siatek bazy). Własne: lewe 7 (baza myli je z 8), zakończenia prawych 7 i 8 do podstawy płata.
- `kl_naczynia.py` – tt. i żż. płucne z tetnice/klatka.json i zyly/klatka.json rozpisane na nazwy segmentowe, naczynia oskrzelowe, naczynia i n. krtaniowy wsteczny przy tchawicy.
- `kl_tchawica.py` – 18 chrząstek podkowiastych, więzadła, ściana błoniasta, mięsień, śluzówka, warstwy, ostroga, chrząstki oskrzeli głównych (6 i 11), węzły chłonne.
- `kl_pole.py`, `kl_pluca.py` – woksele 2 mm; szczeliny (skośna: Th3 → VI żebro; pozioma: IV chrząstka), podział na 10 + 10 segmentów (`podzial`), wcięcie sercowe (`WCIECIE`).
- `kl_oplucna.py` – brzeg dolny płuc w wydechu (`KP`), dolna i przednie linie graniczne opłucnej (`KD`, `ZP/XPP/XPL`), łatki powierzchni, wyciski i bruzdy (z odległości od narządów), worek opłucnej, zachyłki.
- `klatka.py` – linie, granice na ścianie klatki, korzeń, krezka i więzadło płucne, śródpiersie, zraziki, powiększone grono, chłonne; sceny (`CIECIE` = zachyłki w przekroju).
## Co dalej (rano)
1. Węzeł „splot płucny” (`o-splot-plucny` pod `o-korzen-pluca`) trzeba dodać do mapa_odd.json – jest w wymieniance; rysunek jest już w klatka.py i włączy się sam.
2. Silnik: przy cięciu płaty górne i środkowy bez zamkniętego przekroju (siatki są szczelne) – zgłoszone w USTALENIACH 02:06.
3. Do dopieszczenia: brzegi łatek osklepka i opłucnej przeponowej lekko ząbkowane; początek oskrzela głównego na tle tchawicy widoczny jako ścięty lejek; płuca są wyraźnie większe niż w książce (na modelu lewe 1,4 l, prawe 1,6 l; Bochenek 740 i 870 cm³ – wypełniają całą klatkę z bazy), proporcja stron się zgadza.
4. Kopia wersji z 02:06 (płuca z wyższym brzegiem dolnym): cache/odd_src_kopia_0206 – można skasować.
