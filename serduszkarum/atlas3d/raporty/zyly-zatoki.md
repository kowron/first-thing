# Raport: żyły, region „zatoki” (50/50 id, 910 naczyń; prawa strona z lustra, gdzie wolno)
Uruchomienie: `python3 zyly_src/zatoki.py` (ok. 30 s) → `zyly/zatoki.json`. Skrypt dołącza `zatoki_czaszka.py` (zatoki, żyły mózgu, wypustowe, śródkościa, sploty otworów), `zatoki_oczodol.py`, `zatoki_kregoslup.py`; narzędzia w `zatoki_nar.py`. Przed nim powinny istnieć `zyly/klatka.json`, `zyly/brzuch.json`, `zyly/glowa.json` (punkty styku).
Kontrola: `_zatoki_kontrola.py [mm]` (czy `sklej` nie przesuwa początków), `_zatoki_kol.py [mm]` (zderzenia z tętnicami), `_zatoki_przekroj.py`, `_zatoki_pod.py` (podgląd z przeciętą czaszką).

**Baza** nie ma ani jednej żyły tego regionu: wszystkie osie są własne, z promieni do ścian kości, mózgu, mięśni oka i z gotowych tętnic. Mapa: `zatoki` → kości; górne i środkowa powierzchowna żyła mózgu → bruzdami wyświetlanej kory.

**Decyzje (książka dopuszcza odmiany)**
- Zatoki poprzeczna i esowata prawe grubsze niż lewe (r 4,5–5 : 3,6–4,2; s. 470). Spływ zatok w typie klasycznym (ryc. 233 a); droga krwi zatoki strzałkowej górnej biegnie w danych przez LEWĄ zatokę poprzeczną (`sklej` dla naczyń 'S' bierze lewego rodzica).
- Zatoka jamista = pień + trzy pasma i mostki wokół t. szyjnej wewnętrznej („gąbczasta”); zatoka potyliczna: pień pośrodkowy z lewą odnogą (`L`), prawa zatoka brzeżna osobno (`P`).
- Ż. wielka mózgu ma dorysowane żyły wewnętrzne mózgu i podstawne (cz 1–4 i 51–54): w danych nie mają osobnych id („zbiera żyły głębokie mózgu”).
- Ż. kręgowa: pojedynczy pień do C7 (uchodzi do niego ż. szyjna głęboka z regionu glowa), od C6 podwójna z mostkami. Siatka C7 nie ma otworu w wyrostku poprzecznym – żyła przechodzi przez wyrostek w jego miejscu (`w_kosci`).
- Sploty kręgowe wewnętrzne i zewnętrzne, żż. trzonów i rdzeniowe mają stronę 'S' i jeden korzeń (ż. międzykręgowa C1/2, C2/3), a segmentalne żż. międzykręgowe dochodzą do pasm przy każdym otworze. Tak silnik podświetla cały splot; gdyby każdy odcinek miał własnego rodzica, po wyborze byłby niewidoczny.
- Gg. rdzeniowe lędźwiowe rysuje region brzuch (`z-ledzwiowe` cz 31–34); tu żż. międzykręgowe L1–L4 wpadają do nich. L5/S1 uchodzi do ż. lędźwiowej wstępującej.

**`sprawdz`:** 0 braków; reszta uwag uzasadniona: „grubsza niż rodzic” to oczka splotów i spływ zatok; żyły kory mózgu ≤ 1,7 mm „w kości” (kora bazy sama tam wchodzi); końce gg. mięśniowych ż. kręgowej (cz 12–15) ≤ 2 mm w wyrostkach poprzecznych – jedyne, co można jeszcze wygładzić; „brak rodzica z-krzyzowe-boczne” zniknie po regionie miednica.
**Zderzenia ≥ 1,3 mm z tętnicami (świadome):** splot podstawny z t. podstawną i kręgową (między nimi a stokiem nie ma miejsca w bazie), splot zewnętrzny przedni i żż. trzonów z aortą przylegającą do kręgów (do 2 mm), zatoki z tt. oponowymi w tej samej bruździe, początek ż. kręgowej przy kącie żylnym.

**Do zrobienia przez innych**
- miednica-kd: `z-gg-rdzeniowe` cz 21–24 czekają na `z-krzyzowe-boczne`; początki: (±19, −39.4, 879.8), (±19.2, −26.4, 865.6), (±18.6, −19.4, 854.4), (±17.8, −14.6, 837.6).
- UKŁADY: jednowierszowa zmiana w `main.js` (USTALENIA, 00:02) – bez niej żż. międzykręgowe i gg. rdzeniowe pokazują po wyborze tylko jeden odcinek.
Poprawki danych: brak.
