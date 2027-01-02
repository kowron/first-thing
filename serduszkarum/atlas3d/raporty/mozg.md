# Raport: region „mozg” (34 id, 252 naczynia; prawa strona z lustra)
Uruchomienie: `python3 tetnice_src/mozg.py` (ok. 4 s; dołącza `mozg_mozdzek.py`, `mozg_oczodol.py`, `mozg_rdzen.py`, narzędzia w `mozg_narz.py`). Raz przed pierwszym uruchomieniem: `node tetnice_src/_mozg_cialo.mjs` i `python3 tetnice_src/_mozg_osie.py` (cache). Podgląd: `podglad/mozg_z1.png`, `mozg_z2.png` (ciało), `mozg_s1.png`, `mozg_s2.png` (silnik).

**Z bazy (oś siatki jako przebieg):** początkowe odcinki tt. przedniej, środkowej i tylnej mózgu, łącząca tylna, naczyniówkowa, podstawna, początek t. górnej móżdżku, gałąź naczyniówkowa tylna przyśrodkowa. **Własne:** cała reszta; gałęzie korowe są prowadzone bruzdami po wyświetlanej powierzchni zakrętów, z osiami bazy jako wskazówką celu.

**Gdzie baza przeczy Bochenkowi – narysowane od nowa**
- t. oczna: w bazie biegnie prosto NAD oczodołem; tu kanał wzrokowy pod nerwem → bocznie → nad nerwem pod m. prostym górnym → pod m. skośnym górnym do bloczka (s. 269–270). Wszystkie jej gałęzie własne.
- t. szyjna wewnętrzna: baza omija kanał w piramidzie i na szyi leży za bocznie; tu esowaty przebieg szyjny, kanał (dwa zakręty), zatoka jamista, zakręt przyśrodkowo od wyrostka pochyłego przedniego.
- t. kręgowa: w bazie zaczyna się dopiero na C5 (z ≈ 1398); tu od t. podobojczykowej przez otwory C6–C1, środki otworów odczytane z siatek kręgów.
- tt. rdzeniowe i gg. rdzeniowe: baza ma tylko 4 cm t. rdzeniowej przedniej; tu do stożka rdzenia (L1/L2).

**Kontrola:** 34/34 id, 0 pętli, 0 naczyń poza skórą czoła i nosa. `sprawdz mozg` zostawia 11 uwag o kościach, wszystkie ≤ 1,2 mm: most i rdzeń przedłużony bazy same wchodzą ok. 1 mm w stok (podstawna, gg. do mostu, dolna przednia móżdżku, korzeń rdzeniowej przedniej), a biegun skroniowy i zakręt zaśrodkowy w kość (2 gałęzie t. środkowej). T. szyjna wewnętrzna, kręgowa i oczna mają `w_kosci`, bo biegną kanałami.

**Decyzje własne (książka dopuszcza odmiany)**
- t. błędnika wprost z t. podstawnej (zmiana KONTROLA-1, zgodnie z drzewem; s. 307 dopuszcza też t. dolną przednią móżdżku); t. sitowa tylna wprost z t. ocznej (s. 272: często od nadoczodołowej); t. nadoczodołowa z łuku nad nerwem.
- tt. rzęskowe tylne: 2 pnie, 12 krótkich, 2 długie; gg. do mostu: 5 par; „wyspy” t. rdzeniowej przedniej: 7.
- Nazwy gałęzi korowych (t. V odsyła do t. VI) nie są w danych – to `cz` tętnic mózgu, opisane tylko w komentarzach skryptu.
- t. rdzeniowa przednia: pień pośrodkowy z korzeniem lewym (`S`), korzeń prawy osobno (`P`).

**Poprawki danych:** błędów nie znalazłem. Propozycja: t-lzowa, pole `i` – dopisać „oddaje gg. oponowe (przez szczelinę oczodołową górną lub własny kanalik) i jarzmowe” (s. 270–271), bo są narysowane jako cz 3 i 4.
**Do poprawy u innych:** rdzeń kręgowy w paczce `mozg` idzie przez trzony kręgów – gotowa łatka, patrz USTALENIA.
