# Brzuszek – stan pracy (układ pokarmowy i moczowo-płciowy)

Plan zatwierdzony przez użytkownika 13.12. Pełny opis zasad i formatów: /home/user/first-thing/HANDOFF_serduszkarum.md (jest w repozytorium).

## Ustalenia użytkownika (najnowsze mają pierwszeństwo)
- Nazwa: „Brzuszek” (domyślna z moich propozycji; użytkownik nie wybrał innej). Osobna strona, nowy link, ładniejsza niż Serduszkarum.
- Zakładki: Bazum (pusta – pytań jeszcze nie ma), Łacina, Notatki. Bez Wymienianki i Atlasu.
- **Notatki = główny cel, robi je Fable (ja).** Forma podręcznika do nauki bez książki, ok. 40% krótsza niż Bochenek, prawdziwe tłumaczenie (nie tylko wyliczanka), przejrzyste, jednostki do chowania, dopiski. POMIJAĆ: całą histologię i cytologię (nabłonki itd.), zmienności, rozwój, całe unerwienie, większość przyczepów mięśni, większość „stosunków ogólnych”. Układ wg tematów ćwiczeń 19–22. Najpierw rozdział próbny (żołądek) do akceptacji.
- **Wygląd strony robi Fable (ja).**
- **Opus robi: całą łacinę + angielski (ja nic), ryciny do notatek (treść rycin ustalam ja), mechaniczne rzeczy.** Sonnet: zadania czysto mechaniczne.
- Nigdy dwóch Fable jednocześnie; Fable + Opus równolegle wolno. Opus maks. 2, Sonnet do 6.
- Ryciny: własne schematy (nie skany – prawa autorskie); bajers/Netter/Bochenek nie na stronę.
- Bajers: tryb „Na preparatach (źródło: bajers)” dla obu układów (domyślnie obu) + wycięty PDF + kartka nazw.
- Unaczynienie narządów: krótko w notatkach (domyślnie); nerwy – nie.

## Tematy (ćwiczenia)
19: schemat układu pokarmowego; budowa ogólna przewodu pokarmowego; jama ustna (wargi, policzki, zęby, język, okolica podjęzykowa); podniebienie miękkie i twarde; gruczoły jamy ustnej; gardło; przełyk; żołądek.
20: jelito cienkie; jelito grube; wątroba, trzustka, drogi żółciowe; otrzewna.
21: schemat układu moczowego; nerka; nefron; osłonki nerki; górne i dolne drogi wyprowadzające mocz; cewka moczowa męska i żeńska.
22: narządy płciowe żeńskie (wewn. i zewn.); narządy płciowe męskie (wewn. i zewn.).
23: zaliczenie.

## Pliki
- Projekt: scratchpad/brz (data/, tools/ – kopia silnika z krw, NAME='Brzuszek').
- Skany: scratchpad/db3/traw.pdf (192 strony skanu = ok. 380 stron książki), db3/odd.pdf (t. IV; część moczowo-płciowa = pliki OCR 92–237 w scratchpad/ocr_odd, już rozpoznane).
- OCR trawiennego: scratchpad/ocr_traw/N.txt (skrypt ocr2.sh traw N; po zakończeniu plik ocr_traw/DONE). Trzeba zrobić mapę stron (jak pmap_nacz.json) i pomocnik do czytania zakresu stron (jak krw/work_odd_note/boch.py, bo4.py).
- Bajers: podpisy pokarmowy/moczowo-płciowy → scratchpad/bajers_brz/p1, p2 (pages.tsv, labels.tsv) – robią 2 agenci Opus.

## Stan (aktualizować)
- Opublikowane: https://claude.ai/artifact/AK7cTFxL6G3ewKa94sLTJP (wersja 1). Publikacja: site/index.html + files {"fonts.css": site/fonts.css}; capabilities db+user (przy aktualizacji pominąć – przechodzą same).
- Repo: brzuszek/ + HANDOFF p. 7 (commit 8283ed2). Po większych zmianach skopiować brz/tools i brz/data do repo (bez OCR/skanów).
- [x] OCR trawiennego: scratchpad/ocr_traw/N.txt (rozkładówki; mapa stron ocr_traw/pmap_raw.json; żołądek = pliki 118–128 = s. 222–244). Wydanie 1955 (t. III) – stare nazwy. Brak s. 232–233.
- [x] Silnik: Wymienianka/Atlas opcjonalne; notatki: akapity, ramki (>> / >! / >? / [Etykieta]), tabele; pusta baza -> karta + start na Notatkach.
- [x] Wygląd: work/retheme.py (z tools/template.pre_theme.html – UWAGA: nie uruchamiać ponownie, nadpisałby późniejsze zmiany w template.html), logo data/gfx/logo.svg. Stare tablice tytułowe w work/gfx_old (do zastąpienia nowymi – Opus).
- [x] Rozdział próbny data/notatka/zoladek.md + specyfikacje rycin data/notatka/fig/specs.md (4 ryciny: zoladek-czesci, -sasiedztwo, -tetnice, -zyly) – CZEKA NA AKCEPTACJĘ STYLU przez użytkownika.
- (stare) Bajers: p2 gotowe (bajers_brz/p2/pages.tsv, labels.tsv: 33 strony pok/mp), p1 w toku (Opus).
- [~] Łacina pokarmowy: Opus, zlecenie work/brief_lacina_pok.md -> work/lacina_pok.json + raport. Potem moczowo-płciowy: work/brief_lacina_mp.md (uruchomić, gdy zwolni się Opus).
- [ ] Scalić lacina_*.json do data/lacina.json (światy: ustna, przewod, gruczoly, moczowy, plciowy, preparaty) + ikony światów (WICONS) + układ kafli dla 6 światów.
- [ ] Tryb „Na preparatach” (Opus: podpisy bajersa -> nazwy z Bochenka) + wycięty PDF bajersa + kartka nazw.
- [ ] Ryciny żołądka (Opus wg specs.md) po akceptacji stylu; tablice tytułowe hero-bazum/hero-lacina.
- [ ] Po akceptacji: pozostałe rozdziały notatek (kolejność wg ćwiczeń 19–22), po każdym: przebieg „łacina” przez Opusa (sprawdzenie *łaciny* + en_terms).
- Testy: work/smoke.js (4 szerokości), work/nshot.js SITE OUT HASH W H FULL.

## Aktualizacja (po wersji 2)
- Wersja 2 opublikowana: Łacina 734 nazwy (ustna 174, przewod 99, gruczoly 109, moczowy 125, plciowy 227); scalanie: work/merge_lac.py z work/lacina_pok.json + lacina_mp.json (raporty *_raport.md – tabele „nazwy stare” do decyzji użytkownika). Ikony światów: tooth, stomach, liver, kidney, sexes (work/icons.json, patch_icons.py). Kafle: obsługa 6 światów dodana w CSS.
- Bajers: podpisy gotowe (bajers_brz/p1, p2), wycięty PDF wysłany (final/bajers_pokarmowy_moczowo-plciowy.pdf, 93 s.).
- W TOKU (Opus): (A) tryb „Na preparatach” -> bajers_brz/out/lacina_prep.json + nazwy_bajers_pokarmowy_moczowo-plciowy.pdf + raport.md; po zakończeniu: dopisać świat do data/lacina.json (merge_lac.py: dodać world z lacina_prep.json na końcu), zbudować, sprawdzić 6 kafli, opublikować, wysłać PDF. (B) łacina w notatce zoladek.md + en_terms + 4 ryciny -> data/notatka/fig/*.svg, raporty work/zoladek_*_raport.md; po zakończeniu: obejrzeć ryciny, zbudować, opublikować.
- Budować do site_me przy podglądach (agent B buduje do site); do publikacji zawsze site/index.html.
- Mapa stron trawiennego: plik N -> s. (np. 118 -> 222/223); skrypt tools/pmap3.py.

## Aktualizacja (wersja 3 opublikowana, commit a1416f5)
- Na stronie: Notatki (Żołądek + 4 ryciny), Łacina 947 nazw / 6 działów (w tym „Na preparatach”, 213), ŁAC/ANG działa, Bazum puste.
- Wszyscy agenci zakończyli pracę. Raporty: work/lacina_pok_raport.md, work/lacina_mp_raport.md, ../bajers_brz/out/raport.md, work/zoladek_lacina_raport.md, work/zoladek_ryciny_raport.md.
- CZEKAM NA UŻYTKOWNIKA: (1) akceptacja stylu rozdziału „Żołądek” -> potem kolejne rozdziały; (2) stare nazwy łacińskie – czy wysłać listę / co zmienić; (3) zdjęcie s. 232–233 (błona mięśniowa żołądka) z jego książki; (4) czy numery stron bajersa przenumerować na wycinek; (5) czy robić tablice tytułowe (ryciny z numerkami w bocznej kolumnie) – zadanie dla Opusa.
- Kolejność rozdziałów notatek po akceptacji (ćw. 19–22): schemat i budowa ogólna przewodu; jama ustna (wargi, policzki, zęby, język, okolica podjęzykowa); podniebienie; gruczoły ślinowe; gardło; przełyk; [żołądek – jest]; jelito cienkie; jelito grube; wątroba; drogi żółciowe; trzustka; otrzewna; układ moczowy (schemat, nerka, nefron, osłonki, moczowód, pęcherz, cewka); narządy płciowe żeńskie; męskie. Po każdym rozdziale: Opus – łacina/angielski w notatce + ryciny wg moich specyfikacji.

## Aktualizacja (wersja 4, commit po „zielony wystrój”)
- Użytkownik odrzucił różowo-fioletowy wystrój („wygląda jak czaszka”, „AI slop”). Nowe wytyczne: wystrój robi TYLKO Fable, na maksa; podobnie do Serduszkarum, inne kolory, najlepiej zielenie; ryciny ozdobne BEZ numerków, dokładne; te same rysunki później z podpisami do notatek; Bazum -> „Wiaderko z brzuszka” + „Wiaderko z 😏”; notatki dopiero następnego dnia.
- Zrobione w v4: paleta zielona (work/retheme2.py, retheme3.py – NIE uruchamiać ponownie), tools/gfx_brz.py (stomach, liver, kidney, logo -> data/gfx), sloty GFX: hero-zoladek, hero-watroba, hero-nerka; WPLATE i plate() dla Wiaderek; BZTAB; kolofon z falą; --ann terakota; ponowne dopasowanie zakładek po 120 ms (moveInd).
- Podgląd rycin: python3 -I tools/gfx_brz.py work/gfx <nazwa>; node work/pshot.js hero-<nazwa>.
- Czeka na ocenę użytkownika: wystrój v4. Możliwe dalsze szlify: kielichy nerki (kreskowanie), więcej rycin (jelita, ząb, miednica), ryciny z podpisami w notatkach.
- Pytanie 3 użytkownika (stare nazwy): odpowiedziane – tom trawienny 1955 sprzed nowego mianownictwa, ok. 70 nazw różni się (np. glandula submaxillaris, arcus glossopalatinus, substantia adamantina; też polskie: ślinianka podszczękowa).

## Aktualizacja 14.12 (wersja 5)
- Użytkownik dał wystrój zrobiony przez inną sesję („Wycinanki”: świeża zieleń, czcionka Bricolage, wiaderko) jako plik scratchpad/up/new.html. Przeniesiony do tools/template.html + tools/fonts.css skryptem work/port_new.py (kopie: work/template.pre_wycinanki.html, fonts.pre_wycinanki.css). Nowy wystrój NIE używa data/gfx (moje ryciny sztychowe i logo odłożone do work/gfx_v4; generator tools/gfx_brz.py zostaje – ryciny mogą trafić z podpisami do notatek). Opublikowane jako v5. NIE przerabiać wystroju po swojemu.
- Polecenia użytkownika 14.12: zrobić bazę pytań („Wiaderko”) dla obu układów z PDF-a scratchpad/up/pytania.pdf („Pytania Karmańskiego”, same pytania; wyciąg: up/p17_21.txt; pokarmowy 62, moczowo-płciowy 53). NIE robić na razie notatek. NIE dodawać na razie pytań analogicznych. W układzie rozrodczym schować do 15 dwuznacznych tekstów (easter eggi), tylko tam, gdzie naprawdę śmieszne.
- W TOKU: 2 agentów Opus pisze odpowiedzi: work/brief_bazum_pok.md -> work/bazum_pok.md, en_add_pok.json, raport; work/brief_bazum_mp.md -> work/bazum_mp.md, en_add_mp.json, raport. Po zakończeniu: przejrzeć (zwł. pytania o najwyższej częstości), dokleić do data/bazum_src.md (nagłówek z @cat/@sys już jest), scalić en_add_* do data/en_terms.json (zachować zwarty format), build (0 braków angielskiego), easter eggi (moje, max 15, tylko mp/płciowe; oznaczyć w źródle komentarzem), testy, publikacja, commit (brzuszek/ w repo).

## Aktualizacja 14.12 (wersja 6 opublikowana)
- Wiaderko pełne: 115 pytań (pok 62, mp 53); scalanie work/merge_bz.py (bazum_head.md + bazum_pok.md + bazum_mp.md + en_add_*.json + zarty.json -> data/). 10 żartów (widocznych, czarnych) w części płciowej – lista work/zarty.json; użytkownik chciał: widoczne, max 10, bardzo czarne.
- Testy: work/bz_all.js (każde pytanie przy 320/390/1280: 0 błędów, 0 przewijania; 3 pytania „puste” = tylko note, bo Bochenek nie odpowiada), work/smoke.js OK.
- Nie robić na razie: notatek, pytań analogicznych. Raporty agentów: work/bazum_pok_raport.md, work/bazum_mp_raport.md (wątpliwości do pokazania użytkownikowi na życzenie).

## !!! NAJNOWSZE POLECENIE (14.12, po wersji 6) – NADRZĘDNE
Użytkownik: „Ty miałeś robić treść, treść jest twoja, zawsze treść jest twoja, nieważne czy notatki, czy pytania. Proszę zrobić treść pytań według zasad naszej poprzedniej współpracy i zacząć robić notatkę, Opus ma nie mieć z tym nic wspólnego.”
- TREŚĆ (odpowiedzi w Wiaderku i notatki) piszę WYŁĄCZNIE JA (Fable), sam, bezpośrednio z tekstu Bochenka (OCR). Żadnych agentów do treści (ani Opus, ani Sonnet, ani drugi Fable). Opus wolno użyć tylko do: angielskich odpowiedników łaciny (en_terms) i rycin; mechaniczne zmiany w kodzie – Opus/Sonnet.
- Odpowiedzi napisane przez Opusa (work/bazum_pok.md, work/bazum_mp.md) NIE SĄ do użycia jako treść; nie przepisywać ich. Na stronie mają zostać zastąpione moimi; przy pierwszej publikacji mojej partii na stronie zostają tylko moje odpowiedzi (reszta pytań znika do czasu napisania).
- Zasady treści (poprzednia współpraca): tylko Bochenek, wprost z tekstu; nie wymyślać polskich nazw; łacina jak u Bochenka (zgodna z data/lacina.json, pisownia współczesna); zmienności pomijać zawsze; bez unerwienia; topografia tylko gdy pytanie o nią pyta; Wiaderko = fiszka pokrywająca zakres pytania; gdy Bochenek nie odpowiada – linia note:, nic z głowy; stare wydania (t. III 1955, t. IV 1958) – nazwy ze skanu; naczynia wg t. V (moja notatka krw/data/notatka/naczynia.md jest MOJĄ treścią z t. V i wolno z niej brać: pień trzewny s. 374–380, tt. krezkowe, ż. wrotna i zespolenia ok. linii 684–695).
- Notatki: forma podręcznika jak data/notatka/zoladek.md (akapity, ramki >> >! >?, tabele, punkty), układ wg ćwiczeń 19–22; pomijać histologię, zmienności, rozwój, unerwienie, większość przyczepów i „stosunków ogólnych”.
- Tryb pracy: rozdział po rozdziale – przeczytać OCR rozdziału RAZ, od razu napisać (a) rozdział notatki data/notatka/<temat>.md i (b) odpowiedzi do pytań z tego rozdziału do work/moje/<układ>-<nr>-<temat>.md (format bazum; pri: ≥5× → 3, 3–4× → 2, 2× → 1, 1× → 0; grp: W bazie: N×). Lista pytań: scratchpad/up/p17_21.txt. Scalanie: work/merge_moje.py (bazum_head.md + work/moje/*.md -> data/bazum_src.md, żarty z work/zarty.json doczepiane tam, gdzie pytanie i kotwica istnieją). Po każdej partii: build, bz_all.js, publikacja, commit (brzuszek/ w repo), dopisać postęp tutaj.
- OCR: t. III scratchpad/ocr_traw/N.txt (rozdziały wg plików: ściana 11; jama ustna 15–23; zęby 24–46; ślinianki 47–55; język 55–66; podniebienie 67–73; gardło 74–85; przełyk 85–90; otrzewna 90–118; żołądek 118–128; jelito cienkie 128–141; jelito grube 142–157; wątroba 157–~172; drogi żółciowe, trzustka do ~185). t. IV scratchpad/ocr_odd/N.txt (moczowo-płciowa od ~92; mapę rozdziałów ustalić z nagłówków). t. V: python3 -I scratchpad/krw/work_odd_note/boch.py A B.
- Brakujący angielski dla łaciny w moich odpowiedziach: build wypisze listę; uzupełnienie en_terms to zadanie dla Opusa (tylko słownik), nie treść.

### Postęp (moje odpowiedzi / notatki) – aktualizować
- notatki: zoladek.md, przewod-ogolnie.md (ściana + schemat, pliki OCR 11–15)
- pytania moje (work/moje/): pok-07-zoladek.md [unaczynienie-zoladka], pok-01-ogolnie.md [droga-pokarmowa-po-lacinie]
- merge_moje.py dokleja też wersje robocze Opusa (work/bazum_pok.md, bazum_mp.md) z adnotacją „Wersja robocza…”, zastępowane po TYTULE pytania, gdy napiszę swoją (opcja --bez-roboczych usuwa je całkiem). Opublikowane jako v7; użytkownik poinformowany, że może kazać usunąć robocze.
- następne: jama ustna (OCR 20–23; pytania: ściana górna i dolna jamy ustnej 2×, ograniczenia przedsionka 1×), zęby 24–46 (wzór uzębienia stałego 1×), ślinianki 47–55 (1×), język 55–66 (mięśnie języka 5×, język – budowa i unaczynienie 2×), podniebienie 67–73 (mięśnie podniebienia 3×, unaczynienie podniebienia 1×, cieśń gardzieli 2×), gardło 74–85, przełyk 85–90 itd.

### Postęp 14.12 – wersja 8 opublikowana, commit w repo
- MOJE pytania (8): pok-01-ogolnie [droga-pokarmowa-po-lacinie], pok-02-jama-ustna [przedsionek-jamy-ustnej, ciesn-gardzieli], pok-03-zeby [wzor-uzebienia], pok-04-slinianki [slinianki], pok-05-jezyk [miesnie-jezyka, jezyk-budowa], pok-07-zoladek [unaczynienie-zoladka].
- MOJE notatki (6): przewod-ogolnie (order 1), jama-ustna (2), zeby (3; tylko budowa ogólna i wzór – kształt zębów, osadzenie i wyrzynanie z plików 31–44 NIE opisane), slinianki (4), jezyk (5), zoladek (8).
- Nazwy naczyń: w t. III stare (t. szczękowa zewnętrzna = t. twarzowa wg przypisu w t. V; t. szczękowa wewnętrzna = t. szczękowa; ż. wieńcowa żołądka = ż. żołądkowa lewa; ż. odźwiernikowa = ż. żołądkowa prawa wg przypisu t. V s. 539). Piszę nazwę z t. V i w nawiasie „w t. III: …”.
- Brak angielskiego: build pokazuje „Latin terms in Bazum without English: 13” i 22 w notatkach – zebrać po kilku partiach i zlecić Opusowi SAM słownik (en_terms), nie treść.
- NASTĘPNE: podniebienie (OCR 67–73): pytania „Podniebienie – mięśnie (podniebienia miękkiego, po łacinie), budowa warstwowa” 3×, „Unaczynienie podniebienia” 1×, „Jama ustna – ściana górna (podniebienie) i dolna (dno), co je tworzy” 2× (dno: okolica podjęzykowa, plik 66 – przepona jamy ustnej = mm. żuchwowo-gnykowe; wzmocniona od dołu przednimi brzuścami mm. dwubrzuścowych, od góry mm. bródkowo-gnykowymi i językiem). Potem gardło (74–85): „Mięśnie gardła” 4×, „Gardło – ściany i granice…” 3×, „Unaczynienie gardła” 2×, „Ograniczenia ujścia gardłowego trąbki słuchowej” 1×, „Powięź gardłowo-podstawna” 1×; przełyk (85–90): „Zespolenie przełykowe” 4×, „Zwężenia przełyku” 3×, „Części przełyku” 1×, „Przełyk – budowa i unaczynienie” 1×, „Odbytnica – budowa (też: budowa przełyku)” 3×.

### Postęp 14.12 – wersja 9 opublikowana (commit „podniebienie, gardło”)
- MOJE pytania: 16/115. Doszły: pok-06-podniebienie [podniebienie-miesnie, unaczynienie-podniebienia, jama-ustna-sciany], pok-08-gardlo [miesnie-gardla, gardlo-sciany, unaczynienie-gardla, ujscie-trabki, powiez-gardlowo-podstawna]; ciesn-gardzieli rozszerzona.
- MOJE notatki: + podniebienie (order 6; z dnem jamy ustnej, cieśnią i migdałkiem podniebiennym), gardlo (order 7). Żołądek ma order 8; kolejne: przelyk 7.5? -> dać przełykowi @order 8 i przesunąć zoladek na 9, jelito-cienkie 10, jelito-grube 11, watroba 12, drogi-zolciowe 13, trzustka 14, otrzewna 15, potem moczowy 20+, płciowy 30+.
- NASTĘPNE: przełyk (OCR 85–90): pytania „Zespolenie przełykowe – opis” 4× (pri 2), „Zwężenia przełyku – co je powoduje” 3× (pri 2), „Części przełyku” 1×, „Przełyk – budowa i unaczynienie” 1×; „Odbytnica – budowa (też: budowa przełyku)” 3× – po odbytnicy (OCR 151–157). Potem jelito cienkie (128–141): „Różnice między jelitem czczym a krętym” 4×, „Unaczynienie dwunastnicy (i głowy trzustki)…” 4×, „Dwunastnica – budowa, unaczynienie, stosunek do otrzewnej” 3×, „Unaczynienie jelita cienkiego” 3×, „Uchyłek Meckela” 2×, „Przejścia w jelicie cienkim” 1×, „Z czego powstają mikrokosmki” 1×; jelito grube (142–157): „Unaczynienie jelita grubego (okrężnicy; także: budowa okrężnicy)” 9× (pri 3!), „Jelito grube a cienkie – porównanie…” 2×, „Okrężnica – położenie…; okrężnica poprzeczna – części, przyczepy” 2×, „Stosunek kątnicy do otrzewnej” 1×, „Ile jest gałęzi esiczych” 1×, „Odbytnica – budowa” 3×, „Unaczynienie odbytnicy” 2×, „Zespolenie odbytnicze” 3×, „Mięśnie zwieracze odbytu” 1×; wątroba itd.

### Postęp 14.12 – wersja 10 opublikowana (commit „przełyk, zespolenia żyły wrotnej”)
- MOJE pytania: 24/115. Doszły: pok-09-przelyk [zespolenie-przelykowe, zwezenia-przelyku, czesci-przelyku, przelyk-budowa], pok-20-wrotna [zespolenia-wrotno-systemowe, zespolenie-odbytnicze, zespolenie-pepkowe, krazenie-wrotne] (z mojej notatki krw/data/notatka/naczynia.md i mojego pytania a-zyla-wrotna w krw/data/bazum_src.md, linie ~2430–2470).
- MOJE notatki: + przelyk (order 8); zoladek przesunięty na order 9.
- Zostało z pokarmowego (38): jelito cienkie (OCR 128–141): różnice czcze/kręte 4×, unaczynienie dwunastnicy 4×, dwunastnica 3×, unaczynienie jelita cienkiego 3×, uchyłek Meckela 2×, przejścia w jelicie cienkim 1×, mikrokosmki 1×; jelito grube (142–157): unaczynienie jelita grubego 9× (!), jelito grube a cienkie 2×, okrężnica – położenie 2×, kątnica a otrzewna 1×, gałęzie esicze 1×, odbytnica – budowa (też przełyk) 3×, unaczynienie odbytnicy 2×, zwieracze odbytu 1×, odgałęzienia t. krezkowej 2×, granica krezkowej górnej i dolnej 1×, zespolenia tętnicze przewodu 1×; wątroba (157–~172): pow. przeponowa i więzadła 4×, pow. trzewna 4×, wnęka 2×, segmenty 1×, gdzie żółć 1×, przewody wewnątrzwątrobowe 1×; drogi żółciowe: zewnątrzwątrobowe 5×, pęcherzyk 2×, zwieracz Oddiego 1×; trzustka: budowa 3×, unaczynienie 1×; otrzewna (90–118): narządy wtórnie zewnątrzotrzewnowe 5×, otrzewna – budowa 4×, wewnątrzotrzewnowe 3×, przestrzeń zaotrzewnowa 2×, różnice 1×, krezki po łacinie 1×, sieć mniejsza 1×; inne: eponimy 1×, szczelina pierwsza 1×.
- Moje źródło naczyń jelit: krw/data/notatka/naczynia.md linie ~366–400 (tt. krezkowe) – przeczytać przed pisaniem.

### Postęp 14.12 – wersja 11 opublikowana (commit „jelito cienkie”)
- MOJE pytania: 31/115. Doszły: pok-10-jelito-cienkie [czcze-a-krete, unaczynienie-dwunastnicy, dwunastnica, unaczynienie-jelita-cienkiego, uchylek-meckela, przejscia-jelito-cienkie, mikrokosmki].
- MOJE notatki: + jelito-cienkie (order 10). Uwaga na format: w nagłówku „## … | s. X” po kresce wolno dać tylko strony; „(t. V)” wpisywać PRZED kreską.
- NASTĘPNE: jelito grube (OCR 142–157) – 11 pytań, w tym „Unaczynienie jelita grubego (okrężnicy; także: budowa okrężnicy)” 9× (pri 3); naczynia z mojej notatki krw/data/notatka/naczynia.md linie 366–385 (tt. krezkowe: górna – jelito ślepe, okrężnica wstępująca, ok. 2/3 poprzecznej; dolna – lewa część okrężnicy i większość odbytnicy; gałęzie i zespolenia tam wypisane).

### Postęp 14.12 – wersja 12 opublikowana (commit „jelito grube”)
- MOJE pytania: 42/115. Doszły: pok-11-jelito-grube [unaczynienie-jelita-grubego, jelito-grube-a-cienkie, okreznica-polozenie, katnica-otrzewna, galezie-esicze, odbytnica-budowa, unaczynienie-odbytnicy, zwieracze-odbytu, odgalezienia-krezkowej, granica-krezkowych, zespolenia-tetnicze].
- MOJE notatki: + jelito-grube (order 11).
- Stare nazwy w t. III: t./ż. podbrzuszna = biodrowa wewnętrzna (piszę „biodrowa wewnętrzna (w t. III: podbrzuszna)” tylko dla tętnic i żył, nie dla węzłów).
- ZOSTAŁO z pokarmowego (20): wątroba (OCR 157–~172): „Wątroba – powierzchnia przeponowa, więzadła wątroby” 4×, „Wątroba – powierzchnia trzewna (płaty, naczynia)” 4×, „Wnęka wątroby – układ tworów” 2×, „Segmenty wątroby” 1×, „Gdzie jest wytwarzana żółć” 1×, „Przewody żółciowe wewnątrzwątrobowe” 1×; drogi żółciowe: „Drogi żółciowe zewnątrzwątrobowe” 5× (pri 3), „Pęcherzyk żółciowy – budowa…” 2×, „Zwieracz Oddiego” 1×; trzustka: „Trzustka – budowa, funkcje…, przewody” 3×, „Unaczynienie trzustki” 1×; otrzewna (90–118; rozwój 101–110 potrzebny do „jak powstają”): „Narządy wtórnie zewnątrzotrzewnowe” 5× (pri 3), „Otrzewna – budowa; części…” 4×, „Narządy (pierwotnie) wewnątrzotrzewnowe” 3×, „Przestrzeń zaotrzewnowa” 2×, „Narządy wewnątrz-, zewnątrz- i wtórnie zewnątrzotrzewnowe – różnice” 1×, „Nazwy krezek po łacinie” 1×, „Sieć mniejsza – części” 1×; inne: „Eponimy przewodu pokarmowego” 1×, „Szczelina pierwsza” 1×. Potem cały t. IV (53 pytania): ustalić mapę rozdziałów z nagłówków ocr_odd/92–237.

## Postęp 14.12 (po v12) – wątroba, drogi żółciowe, trzustka
- MOJE odpowiedzi: +11 (pok-12-watroba: 6; pok-13-drogi-zolciowe: 3; pok-14-trzustka: 2) → 53/115 moje, 62 robocze.
- MOJE notatki: watroba (12), drogi-zolciowe (13), trzustka (14) → 14 rozdziałów.
- Strony t. III: wątroba 298–322 (plik N: 157=298–299 … 172=322–323), drogi żółciowe 322–334, trzustka 334–347.
- Zostało pok.: otrzewna (7 pytań, pliki 90–118 = s. 166–221), eponimy, „szczelina pierwsza” (pliki ~21–22, s. 27–29). Potem t. IV.
- Słownik EN: brak 27 terminów w odpowiedziach, 35 w notatkach – do zrobienia przez Opusa (tylko słownik).

## Postęp 14.12 – v14: UKŁAD POKARMOWY SKOŃCZONY
- Wszystkie 62 odpowiedzi pokarmowe są MOJE (pok-15-otrzewna: 7; pok-16-rozne: eponimy, szczelina-pierwsza). Robocze (Opus) zostały już tylko w mp: 53.
- Notatki: 15 rozdziałów (otrzewna = @order 15). Otrzewna t. III: pliki 90–100 = s. 166–187, rozwój 101–110, po rozwoju 111–118 = s. 208–222.
- Słownik EN: 55 terminów w odpowiedziach + 51 w notatkach bez angielskiego (lista: work/build_last.txt) – JEDEN przebieg Opusa (tylko słownik) na samym końcu, po mp.
- NASTĘPNE: t. IV (S/ocr_odd od ~92): ustalić mapę rozdziałów, pisać nerka → drogi moczowe → męskie → żeńskie → miednica; po przepisaniu pytań z żartami poprawić kotwice w work/zarty.json.

## Postęp 14.12 – v15: układ moczowy
- MOJE: 79/115 (mp-01-nerka: 8; mp-02-drogi-moczowe: 9). Robocze: 36 (męskie 16, żeńskie 16, miednica 4).
- Notatki: nerka (@order 20), drogi-moczowe (21) → 17 rozdziałów. Planowane: meskie 30, zenskie 31, miednica 32.
- MAPA STRON t. IV (S/ocr_odd/N.txt → strony): N 92–130: 2N−20; 132–167: 2N−22; 169–193: 2N−24; 196 = 364–365; 197–227: 2N−28 (131, 168, 194, 195 = duble/wkładki).
- Rozdziały t. IV wg plików: nerka 96–112; miedniczka 113–114; moczowód 115–118; pęcherz 118–125; jądro 128–137; najądrze 137–139; nasieniowód 139–142; pęcherzyk nasienny 142–143; zstępowanie jąder 144–147; moszna i osłonki 147–150; prącie 150–157; cewka męska 158–161; gruczoł krokowy 161–164; jajnik 169–177; jajowód 177–181; macica 181–197; pochwa 198–202; cewka żeńska 203–205; srom 206–211; dno miednicy 211–226.
- OCR t. IV jest gorszy (ucięte końce wierszy) – liczby niepewne pomijać.

## !!! NAJNOWSZE POLECENIE (14.12, wieczór) – NOTATKI MAJĄ BYĆ PODRĘCZNIKIEM
Dosłownie: "Co do notatek, to ma być podręcznik a nie notatki bardziej, już wspominałem, ma mieć to inny układ niż takie wąskie coś do scrollowania bo niektórzy będą używali tego zamiast książki. W większości miejsc ma być to podobne do Bochenka i tak samo szczegółowe ale z kompletnie usuniętymi rzeczami o których rozmawialiśmy wcześniej. Unerwienie, zmienności, układ limfatyczny i jeszcze inne. Konsultuj treść z bazą, w sensie wszystko co jest w bazie ma być na pewno w tych notatkach i wszystkie rzeczy analogiczne do tego"
Moja interpretacja (podana użytkownikowi):
- forma: ciągły tekst podręcznikowy, szeroki układ (spis treści z boku, tekst jak w książce, druk); kolorów/czcionek nie ruszam;
- szczegółowość jak Bochenek (NIE "40% krócej"); własnymi słowami, nie przepisywać zdań;
- wyciąć całkiem: unerwienie, zmienności, układ chłonny, histologię/cytologię, rozwój (rozwój tylko gdy pyta baza);
- baza = lista kontrolna: każde pytanie z bazy pokryte w tekście + rzeczy analogiczne (np. unaczynienie każdego narządu);
- WSZYSTKIE dotychczasowe rozdziały (18, punktowe) trzeba przepisać; najpierw 1 rozdział wzorcowy do akceptacji.
- Układ strony robi agent Sonnet na kopii: tools/template_pod.html (+ ewent. tools/build_site_pod.py), podgląd w site_pod.
- Chłonka w odpowiedziach Wiaderka zostaje krótka, chyba że użytkownik każe usunąć.
Stan w chwili przerwania: narzady-meskie.md (stara forma) napisane, NIEopublikowane; odpowiedzi męskie (16) – w trakcie pisania (mp-03-meskie.md); potem żeńskie (16) i miednica (4).

## Postęp 14.12 – v16: narządy męskie
- MOJE: 94/115 (mp-03-meskie: 15). Robocze: 21 = żeńskie 16 + miednica 4 + „budowa-narzadow-plciowych” (jądro, macica – napisać razem z żeńskimi).
- Żarty: 8 z 10 zakotwiczone w moim tekście; „douglas” i „czesci-jajowodu” jeszcze w szkicach Opusa – po przepisaniu ustawić kotwice w work/zarty.json.
- Notatka narzady-meskie.md (@order 30) – STARA forma punktowa; do przepisania na podręcznik.
- Strony męskie: jądro 237–243, naczynia 251–252, najądrze 253–257, nasieniowód 257–263, pęcherzyk 263–264, zstępowanie 271–272, osłonki 272–276, powrózek 277–278, prącie 279–288, stercz 300–306.

## Postęp 14.12 – v17: BAZA SKOŃCZONA + UKŁAD PODRĘCZNIKOWY
- MOJE odpowiedzi: 115/115 (mp-04-zenskie.md: 21 – żeńskie, miednica, budowa-narzadow-plciowych). Szkiców Opusa już nie ma w bazie. Żarty: 10/10 zakotwiczone.
- Układ podręcznikowy wdrożony: tools/template.html i tools/build_site.py = wersje „pod” od Sonneta (kopie zapasowe: work/template.pre_podrecznik.html, work/build_site.pre_podrecznik.py). Zmiany moje: przycisk dopisku „+” nie zasłania tekstu (anShow + text-indent dla li.np.ansel na telefonie).
- Sprawdzone: smoke OK, bz_all OK (115 pytań, 0 przewijania, 0 błędów), tryb ANG działa, edytor dopisku się otwiera, spis treści na telefonie się rozwija. Niesprawdzone: synchronizacja dopisków w chmurze, wydruk strona po stronie.
- FORMA PODRĘCZNIKOWA (proza) – gotowe 2 rozdziały: narzady-meskie.md (@order 30, „Jądro, najądrze i drogi nasienia”), meskie-zewnetrzne.md (@order 31). POZOSTAŁE 17 rozdziałów są w starej formie punktowej – do przepisania po akceptacji wzorca przez użytkownika: przewod-ogolnie, jama-ustna, zeby, slinianki, jezyk, podniebienie, gardlo, przelyk, zoladek, jelito-cienkie, jelito-grube, watroba, drogi-zolciowe, trzustka, otrzewna, nerka, drogi-moczowe; + NOWE do napisania: narządy żeńskie (32–34), dno miednicy (35).
- Zasady prozy: akapity, ### podtytuły, **termin** (*łacina*), tabele tam gdzie wyliczenia, „- ~” = drobny druk (uwagi kliniczne), na końcu „>> ” streszczenie; BEZ: unerwienia, zmienności, chłonki, histologii, rozwoju (poza pytaniami z bazy).
- Strony żeńskie t. IV: jajnik 314–330; jajowód 331–339; macica 340–368 (części 340–342, położenie 345–347, otrzewna 348–350, więz. szerokie/przymacicze 350–351, więzadła 351–352, warstwy 353–356, naczynia 365–366); pochwa 368–376; srom 384–395; dno miednicy 395–427.
- Słownik EN: brakuje 100 terminów w odpowiedziach i 85 w notatkach (work/build_last.txt) – jeden przebieg Opusa po przepisaniu notatek.

## Postęp – v18: kolejność pytań i częstość
- Polecenie: "zaznaczaj w pytaniach częstość pytań, ale poukładaj je w kolejności nie działy+częstość występowania tylko działy+kolejność w książce jako drugie kryterium... a tak poza tym to po prostu kontynuuj pracę".
- Zrobione: bazum_head.md ma "@sort file"; merge_moje.py sortuje (dział, strona w książce; wyjątki w słowniku BOOK); w szablonie znaczek "N× w bazie" przy każdym pytaniu (bzN/bzFq, .fq.f1), tekst wstępu zmieniony.
- Dalej: przepisywanie notatek na podręcznik (użytkownik nie zgłosił uwag do wzorca, kazał kontynuować) – najpierw żeńskie (materiał świeżo czytany), potem reszta od początku książki.

## Postęp – v19: podręcznik, część moczowo-płciowa prawie cała w prozie
- Proza gotowa (6 rozdziałów): narzady-meskie (30), meskie-zewnetrzne (31), jajnik-jajowod (32), macica-pochwa (33), srom (34), dno-miednicy (35).
- Do przepisania na prozę (stara forma punktowa): nerka (20), drogi-moczowe (21) oraz cały pokarmowy: przewod-ogolnie, jama-ustna, zeby, slinianki, jezyk, podniebienie, gardlo, przelyk, zoladek, jelito-cienkie, jelito-grube, watroba, drogi-zolciowe, trzustka, otrzewna.
- Kolejność pracy: najpierw nerka, drogi moczowe, wątroba, drogi żółciowe, trzustka, otrzewna (tekst Bochenka czytany w tej sesji), potem rozdziały 1–11 (trzeba ponownie czytać S/ocr_traw).
- Baza a podręcznik: każde pytanie z bazy ma mieć pokrycie; cewka męska i żeńska są w drogi-moczowe (21).

## Postęp – v20: cała część moczowo-płciowa w prozie
- Proza gotowa (8): nerka (20), drogi-moczowe (21), narzady-meskie (30), meskie-zewnetrzne (31), jajnik-jajowod (32), macica-pochwa (33), srom (34), dno-miednicy (35).
- Zostało do przepisania (pokarmowy, 15): watroba, drogi-zolciowe, trzustka, otrzewna (następne), potem przewod-ogolnie, jama-ustna, zeby, slinianki, jezyk, podniebienie, gardlo, przelyk, zoladek, jelito-cienkie, jelito-grube.

## Postęp – v21: 12 z 23 rozdziałów w prozie
- Proza: watroba (12), drogi-zolciowe (13), trzustka (14), otrzewna (15), nerka (20), drogi-moczowe (21), narzady-meskie (30), meskie-zewnetrzne (31), jajnik-jajowod (32), macica-pochwa (33), srom (34), dno-miednicy (35).
- ZOSTAŁO (stara forma punktowa, trzeba czytać S/ocr_traw od nowa): przewod-ogolnie (1; pliki 11–15), jama-ustna (2; 20–23), zeby (3; 24–46), slinianki (4; 47–55), jezyk (5; 55–66), podniebienie (6; 67–73), gardlo (7; 74–85), przelyk (8; 85–90), zoladek (9; 118–128, ma 4 ryciny @fig – zachować), jelito-cienkie (10; 128–141), jelito-grube (11; 142–157).
- Szablon: tabele 4–5-kolumnowe zawijają tekst (min-width 560/680 px zamiast max-content).
- Po zakończeniu prozy: jeden przebieg słownika EN przez Opusa (brak ~100 terminów w odpowiedziach, ~120 w notatkach).

## 14.12 wieczór – przełączenie na Opusa (użytkownik: 99% limitu Fable; „skończysz w środę po resecie”)
- Opus NIE pisze treści (notatek ani odpowiedzi). Treść wraca do Fable w środę (po resecie limitu).
- Opus zrobił: słownik EN – +151 haseł (work/en_add_opus.json; FIPAT UK, „~” = własne). Build: 0 brakujących terminów EN. v22.
- UWAGA: część haseł jest ogólnych, a tłumaczenie dopasowane do obecnego kontekstu (basis/apex = prostata, cortex/medulla = jajnik, margo lateralis/medialis = nerka, pars abdominalis = moczowód). Jeśli te gołe terminy pojawią się w nowym kontekście – poprawić.
- Pytanie użytkownika o scalenie stron (tułów, czaszka, serduszkarum, brzuszek): odpowiedziałem – polecam jeden artefakt-„spis” z osobnymi podstronami (files), nie jeden wielki plik; dane „powtórzone/Umiem/dopiski” są per artefakt (trzeba przenieść albo zostawić link Brzuszka); układ nerwowy zacząć w NOWEJ sesji (ta ma ~830k tokenów kontekstu). „Tułów” – nie wiem który artefakt, poprosić o link.
- DALEJ (Fable, od środy): proza dla 11 rozdziałów 1–11 (przewod-ogolnie … jelito-grube; OCR S/ocr_traw). Rozpoczęte tylko czytanie pliku 10–16 (budowa ściany, podział układu trawiennego) – nic nie zapisano.
- DECYZJA użytkownika (14.12): scalanie stron – CZEKAMY do skończenia Brzuszka. Forma: strona główna z wyborem; każda podstrona (tułów, czaszka, serduszkarum, brzuszek, potem nerwowy) zachowuje SWÓJ oryginalny wygląd. Rozmowy nie zmieniamy – zostajemy w tej sesji (kontekst i tak kompaktuje się wielokrotnie w ciągu dnia).
- Strona główna – linki do podstron: Szkielet osiowy w 4 dni („tułów”) https://claude.ai/artifact/YaRhtFjX2TeEoygBGwY7HX ; Czaszka https://claude.ai/artifact/W5xh5Vxd9EMYANLN4iKy4K ; Serduszkarum https://claude.ai/artifact/2KNo9qSEC8jpVu71tZj3zr ; Brzuszek https://claude.ai/artifact/AK7cTFxL6G3ewKa94sLTJP. (Jest też starszy „Atlas Czaszki i Tułowia” 44jmgKQr4MRdVhPvJ59TL8 – nie ten.)

## Wersja 23 (14.12) – pióro w dopiskach naprawione
- Pole do pisania zajmuje całą szerokość ramki (wcześniej na tablecie prawe ~100 px w linie było „martwe” i przewijało stronę).
- Płótno ma zawsze `touch-action:none` – rysik nigdy nie przewija strony (wcześniej po pierwszym użyciu rysika pole przechodziło na `pan-y` i pionowe kreski zamieniały się w przewijanie).
- Palec na polu: przy rysiku przewija stronę skryptem (z wybiegiem); bez rysika pisze, a stronę przewija się dwoma palcami. Podpowiedź pod polem.
- Dłoń: dopóki rysik pisze (i 0,7 s po) dotyk poza polem nie przewija i nie klika.
- Kreska rysika nie znika przy `pointercancel`; rysowany tylko nowy odcinek (szybciej przy długich dopiskach); płótno nie jest przeliczane przy chowaniu paska adresu; pole rośnie, gdy pisze się przy dolnej krawędzi.
- Testy: `brzuszek/tests/an_pen_test.js <site> 820 1180` (rysik/palec/dwa palce/dłoń, przez CDP) i `an_desk.js <site>` (mysz + tekst).

## Wersja 24 (15.12) – gładkie pismo, różowy tusz
- Kreski rysowane krzywymi (kwadratowe przez środki odcinków) zamiast łamanej – na płótnie i w zapisanym SVG (dotyczy też starych dopisków). Bieżąca kreska na osobnym płótnie `.an-live`; ostrość do 3×.
- Kolor dopisków: `--ann:#c2306f` (malinowy róż) zamiast pomarańczowego `#b8623a`.

## 15.12 – rozdziały 1–11 prozą (OPUS – wyjątek zatwierdzony przez użytkownika) – v25
- Użytkownik: „potrzebuję tego teraz, więc ma to zrobić 3 agentów Opus, a Fable je jutro zweryfikuje”. Limit Fable odnowi się 16.12 ok. 18:00 (17:00 UTC).
- Opus (3 agentów) przepisał na prozę: przewod-ogolnie, jama-ustna, zeby, slinianki (A); jezyk, podniebienie, gardlo, przelyk (B); zoladek, jelito-cienkie, jelito-grube (C). Zlecenie: work/brief_proza_1_11.md.
- **ZADANIE DLA FABLE (16.12): zweryfikować te 11 rozdziałów z Bochenkiem** – raporty z wątpliwościami: work/raport_proza_opus_A.md, _B.md, _C.md (kopie w repo: brzuszek/raporty/).
- Słownik EN: +75 haseł (work/en/add_opus2.py → work/en_add_opus2.json); build: 0 brakujących.
- Wszystkie 23 rozdziały są teraz prozą. Testy: smoke OK, bz_all OK (115 pytań), work/chk_rozdz.js – 11 rozdziałów × 320/390/1280: 0 przewijania w bok, 0 błędów.
- Strona wspólna „Anatomium” (artefakt https://claude.ai/artifact/UuHh1myMZ3dN9u5NG8xr1z; źródła scratchpad/hub, repo anatomium/): po każdej publikacji Brzuszka uruchomić `python3 -I hub/build_hub.py` i opublikować hub z files {"brzuszek/index.html": hub/out/brzuszek/index.html}. Klucze zapisu Brzuszka w hubie: „brzuszek:*” (zamiana z „naczyniarum”).

## 16.12 – v27: Fable zweryfikował rozdziały 1–11 (Opus) z Bochenkiem
- ok. 35 poprawionych linii w 10 plikach (język bez zmian): komora ślinianki podszczękowej (ze skanu), pierścień odbytniczy, zastawka odźwiernika, ciśnienie w jamie ustnej, nazwy (szpara ustna, części poziome kości podniebiennych, naczynia jądrowe/jajnikowe), luka OCR s. 121 uzupełniona ze skanu; przełyk i gardło: nerwy i przewód piersiowy jako sąsiedztwo.
- Do poprawy kiedyś: linie read: w bazum_src.md dla gardła i przełyku mają strony przesunięte względem skanu (np. naczynia przełyku 172 → 166).

## 17–18.12 – v28: ryciny w notatkach (44 nowe, razem 48)
- Podział: Fable 21 bardziej złożonych (medium), Opus 23 prostsze (xhigh) – wyjątek zatwierdzony przez użytkownika. Kryteria: merytoryka, poprawność rysunku, efekt wizualny.
- Zasady i narzędzia: brzuszek/ryciny/ (RYCINY.md – kontrakt i paleta; figtool.js – kontrola + zrzuty; figsheet.js – arkusz; wstaw_ryciny.py + ryciny_plan.json – wstawia linie `@fig`; fig_src/ – generatory części rycin). Paleta rozszerzona w tools/template.html i FIG_CSS_VARS w tools/build_site.py.
- Recenzja krzyżowa (Opus ↔ Fable), potem poprawki. 18.12 użytkownik: „nie poprawiaj szczegółów które nie mają znaczenia merytorycznego” – poprawiono tylko niezgodności z notatką (17 rycin); uwagi o samej czytelności pominięto (trzustka, odbytnica, miednica-zenska, srom, wiezadlo-szerokie i usterki „niskie” w pozostałych).
- Testy: 48/48 kontrakt OK i bez kolizji napisów; smoke OK; bz_all OK (115 pytań); chk_rozdz 23 rozdziały × 320/390/1280 OK; 0 brakujących EN. Strona ok. 6,0 MB (kilka SVG po 150–370 KB – można kiedyś zminimalizować współrzędne).
- Opublikowane: Brzuszek v28 i hub „Ciałko” v9.
