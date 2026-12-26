# żyły: klatka – 47/47 id, 420 naczyń (lewe i prawe osobno tam, gdzie strony się różnią)
Skrypty w `zyly_src/`: `klatka.py` (pnie i układ nieparzysty) + moduły `klatka_sciana.py` (ściana klatki), `klatka_plucne.py`, `klatka_serce.py`, `klatka_drobne.py` (dopływy śródpiersiowe); pomoce `klatka_nar_z.py` (`uloz` – odsuwanie osi od tętnic i kości, `zy` – ujście dokładnie w wierzchołku osi żyły-rodzica, `odpetlij` – wycinanie pętelek), osie bazy `klatka_osie.py`, `klatka_plucne_osie.py`. Całość z kontrolą: `zyly_src/_klatka.sh` (ok. 2,5 min, w tle; wynik `logi/zkl.log`). Prawdziwe zderzenia po sklejeniu: `_kkol.py [próg] [region]`; podgląd: `_kpod.py`.
## Z bazy (sprawdzone z książką)
ż. główna górna, ramienno-głowowe, nieparzysta, żyły serca (zatoka, wielka, średnia, tylna komory lewej, brzeżna lewa, główna z przednich), żż. płucne z dopływami segmentowymi (`kol:1`).
## Baza poprawiona według książki
- ż. główna górna: ujście obniżone do górnego brzegu 3. chrząstki (z≈1261), połączenie za I chrząstką prawą (z≈1307) – s. 501
- ż. nieparzysta: baza wchodziła w trzony; teraz przed tt. międzyżebrowymi prawymi, za przełykiem, łuk nad oskrzelem prawym na Th4–5 – s. 506
- ż. nieparzysta krótka: przejście w prawo za aortą między Th9 a Th10 (tam jest miejsce między aortą a kręgosłupem) – s. 507: „do trzonu 10–7”
- ż. nieparzysta krótka dodatkowa: baza prowadziła ją osobno do nieparzystej i aż do ramienno-głowowej; teraz z góry na dół do krótkiej (jak w drzewie danych); górny koniec dotyka ż. międzyżebrowej górnej lewej (zespolenie) – s. 508–509
- ż. międzyżebrowa górna lewa: przed łukiem aorty, t. podobojczykową i szyjną wspólną lewą do ż. ramienno-głowowej lewej – s. 504
- ż. piersiowa wewnętrzna: do 3. przestrzeni jedna, przyśrodkowo od tętnicy; niżej podwójna z mostkami – s. 503–504
- ż. mała serca: baza łączy ją z żż. przednimi (odmiana rzadka); rozdzielone – s. 178–179
- ż. lędźwiowa wstępująca: baza biegnie z przodu trzonów; teraz przed wyrostkami żebrowymi – s. 506
## Własne
żż. międzyżebrowe tylne (IV–XI, najwyżej w bruździe, nad tętnicą) i podżebrowe, przestrzenie I–III do żż. międzyżebrowych górnych, gg. grzbietowe, międzyżebrowe przednie 10, przeszywające, mostkowe, nabrzuszne górne i mięśniowo-przeponowe parzyste z mostkami, osierdziowo-przeponowe podwójne, wszystkie drobne żyły śródpiersia, skośna przedsionka lewego, żż. przednie serca (4, wprost do przedsionka prawego, przed t. wieńcową prawą), najmniejsze (16, najwięcej – 7 – do przedsionka prawego).
## Wątpliwości / do decyzji
1. Ż. główna górna ma w modelu 4,6 cm (książka 6–8), a ż. ramienno-głowowa prawa 4,3 cm (książka ok. 2): połączenie leży zgodnie z książką za I chrząstką żebrową, ale w bazie chrząstka ta jest nisko, przedsionek prawy sięga wysoko (z 1280), a kąt żylny musi być za stawem mostkowo-obojczykowym. Lewa: 6,1 cm (książka ok. 6).
2. Ż. ramienno-głowowa lewa jest między rękojeścią a pniem ramienno-głowowym spłaszczona (r 5,6 zamiast 6,5) – brak miejsca w bazie.
3. Żż. międzyżebrowe tylne lewe: IV–VIII mają `od` = nieparzysta krótka dodatkowa, IX–XI = krótka (s. 508: „kilka dolnych”); w drzewie wszystkie wiszą na krótkiej – opis `i` to wyjaśnia, zmiana drzewa niepotrzebna.
4. Gg. grzbietowe są też po lewej i przy przestrzeniach II–III oraz pod XII żebrem (to samo id, `od` = właściwa żyła) – s. 507: „zarówno prawych, jak i lewych”.
5. Ż. przeponowa górna (dopływ nieparzystej, s. 507) i gg. rdzeniowe nie mają własnych id – nierysowane.
6. Drobne gałązki tętnic na przedsionku lewym (g. okalająca cz 5–6) i dwie gg. przełykowe przechodzą przez pnie żż. płucnych – w układzie Żyły tętnice są ukryte, więc tego nie widać; do ewentualnej poprawki po stronie tętnic.
## Poprawki danych: brak
## Kontrola końcowa (23:43)
`sprawdz klatka`: 4 uwagi, wszystkie drobne – z-grasicze P (1,4 mm w tylnej krawędzi rękojeści), dwie gałązki z-rg--przelykowe (0,6–1,4 mm w trzonach, za przełykiem jest tylko tyle miejsca), z-osierdziowe cz 11 (fałszywe trafienie: 22,8 mm, brak tam kości). `_kkol.py`: poza pkt 6 zostają styki 1–2,3 mm z tętniczkami r 0,4–1,6 (m.in. ż. nieparzysta z t. przeponową górną i dolną, ż. piersiowa wewnętrzna z gg. mostkowymi).
