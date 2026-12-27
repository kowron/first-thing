# Ciałko – zasady pracy i uwagi anatomiczne

Jedyny plik pamięci. Stare, pełne pliki (RESUME, HANDOFF, briefy, wystrój) są w historii gita: commit `34de75b`.

## Strony (artefakty użytkownika)
- Ciałko (strona wspólna): https://claude.ai/artifact/UuHh1myMZ3dN9u5NG8xr1z
- Brzuszek: https://claude.ai/artifact/AK7cTFxL6G3ewKa94sLTJP
- Serduszkarum: https://claude.ai/artifact/2KNo9qSEC8jpVu71tZj3zr
- Czaszka: https://claude.ai/artifact/W5xh5Vxd9EMYANLN4iKy4K
- Tułów („Szkielet osiowy w 4 dni”): https://claude.ai/artifact/YaRhtFjX2TeEoygBGwY7HX – niczego nie zmieniać.

## Zasady treści
- Odpowiedzi w czacie krótkie, po polsku. Użytkownik: student 1. roku medycyny, telefon/tablet.
- **Tylko Bochenek**, wprost z tekstu książki. Nic z zewnątrz, nic z głowy. Błędów Bochenka nie poprawiać, chyba że prowadzący wskazał błąd.
- Polskich nazw nie wymyślać. Łacina tak, jak podaje Bochenek (pisownia współczesna). Angielski tylko z FIPAT (pisownia brytyjska); własne tłumaczenie oznaczyć `~`.
- Gdy Bochenek nie odpowiada na pytanie: linia `note:`, bez dopisywania.
- **Zmienności pomijać zawsze.** Bez unerwienia, układu chłonnego, histologii i cytologii, rozwoju (rozwój tylko, gdy pyta o niego baza). Topografia tylko, gdy pytanie o nią pyta. Śródpiersie pominąć.
- Mięśnie krtani: bez przyczepów, za to dokładna czynność.
- Pytania (Bazum, Wiaderko) = fiszka pokrywająca cały zakres pytania. Pytania analogiczne (ok. 20%, dodane 21.12.2026 na prośbę użytkownika) mają `pri: 0` i `grp: Analogiczne do: „…” (N×)`; na stronie dostają znaczek „analogiczne”.
- Notatki Brzuszka = podręcznik prozą, szczegółowość jak Bochenek, własnymi słowami. Każde pytanie z bazy musi mieć pokrycie w tekście.
- Treść (notatki, odpowiedzi) pisze i sprawdza Opus 5.6 (redaktor + osobny recenzent), zawsze ze stron Bochenka czytanych jako obrazy, nie z tekstu OCR (OCR t. IV ma ucięte końce wierszy).
- Odpowiedzi z bazy przygotowanej przez inne narzędzie (`baza.txt`, PDF-y bazy) – nie czytać.
- Ryciny: wyłącznie własne rysunki; nic z Bochenka, Nettera ani bajersa. Źródłem ryciny jest tekst notatki.
- Repozytorium jest publiczne: nie zapisywać skanów, tekstu OCR, bajersa, zdjęć preparatów ani danych osobowych. Gałąź `ccr-79d058ec-io05az`, bez PR.

## Podręcznik (notatki) (zasady użytkownika, stan 25.12.2026)
- Ma być napisany **lepiej niż Bochenek**, a nie zdanie w zdanie: prosto, po kolei, jedna rzecz raz. Cała ważna anatomia zostaje; określenia kształtu, barwy, porównania i liczby takie jak w książce (prowadzący o nie pyta: „nerkowaty”, a nie „owalny”).
- Pomijamy: streszczenia, unerwienie, chłonkę, zmienności, wady, choroby, praktykę lekarską, rozwój, cytologię i histologię. **Baza pytań tego nie zmienia:** przy pisaniu na nią nie patrzymy.
- Temat, o który było pytanie w bazie, ma przy nagłówku plakietkę **„4× w bazie”** w fiolecie dawnej kropki (`--baza`, #c42a6c; liczba = ile razy padły pytania o ten temat; stuknięcie mówi, o które chodzi; podrozdział zbiera pytania ze swoich części; ta sama plakietka jest w spisach). Zmiana na prośbę właściciela z 27.12.2026, wcześniej była tu malutka kropka. Jeśli takiego tematu w notatce nie ma, zostaje mały dopisek poza notatką: „W bazie było takie pytanie, możesz to doczytać”.
- Na tabletach i telefonach ryciny nie mają trybu powiększania: powiększa się je dwoma palcami, jak resztę strony; tryb z ✕ jest tylko na komputerze (właściciel, 27.12.2026).
- Rycina z obrazem 3D: napisy są zwykłym tekstem ryciny, a obraz to osobny, lekki plik (najwyżej 300 KB), który wczytuje się dopiero, gdy czytelnik do niego dojeżdża; dzięki temu kolejne takie ryciny nie spowalniają strony. Jak ją zrobić: `brzuszek/ryciny_zrodla/BRIEF_RYCINY.md`.
- Podrozdział oznaczony „powtórzone” zwija się do tytułu (właściciel, 27.12.2026); stuknięcie w tytuł rozwija go i zwija. Każda nowa droga do środka podrozdziału (odnośnik, szukanie) musi go najpierw rozwinąć: `ntRozw`. Test: `brzuszek/tests/zwij_test.js`.
- **Pokarmowy:** stare akapity (sprzed 24.12) zostają słowo w słowo, bo studenci mają do nich przypięte notatki; do tego dopisana brakująca anatomia, umiarkowanie.
- Nie liczyć „procentu po wycięciu”. Jeśli już liczba, to ile mamy z całego Bochenka.
- Do takich prac najwyżej **pułkownicy i chorążowie**, mało agentów, bez wielokrotnych kontroli: użytkownik liczy kredyty. Bez nowych rycin, dopóki sam nie poprosi.

## Źródła i stare nazwy
- t. III (trawienny) – wydanie 1955; t. IV – 1958; naczynia wg t. V. W skanie t. III brak s. 232–233 (błona mięśniowa żołądka).
- Skany to stare wydania. Gdy użytkownik cytuje nowe wydanie, przyjąć jego nazwę i starą dać w nawiasie (np. fałd kieszonki krtaniowej = fałd przedsionkowy).
- Naczynia: pisać nazwę z t. V, a w nawiasie „w t. III: …”:
  - t. szczękowa zewnętrzna = t. twarzowa; t. szczękowa wewnętrzna = t. szczękowa
  - ż. wieńcowa żołądka = ż. żołądkowa lewa; ż. odźwiernikowa = ż. żołądkowa prawa (przypis t. V s. 539)
  - t./ż. podbrzuszna = biodrowa wewnętrzna (tylko naczynia, nie węzły)
  - t. trzewna – nazwa stara (z t. III)
- W t. III ok. 70 nazw łacińskich sprzed nowego mianownictwa (np. *glandula submaxillaris*, *arcus glossopalatinus*, *substantia adamantina*).
- OCR t. IV ma ucięte końce wierszy – liczby niepewne pomijać.
- Ogólne hasła słownika angielskiego dopasowane do kontekstu (basis/apex = prostata, cortex/medulla = jajnik, margo lateralis/medialis = nerka, pars abdominalis = moczowód) – w nowym kontekście sprawdzić.

## Mapa stron (pliki OCR → strony książki)
- t. III `ocr_traw/N.txt`: ściana 11; jama ustna 15–23; zęby 24–46; ślinianki 47–55; język 55–66; podniebienie 67–73; gardło 74–85; przełyk 85–90; otrzewna 90–118 (s. 166–222; rozwój 101–110); żołądek 118–128 (s. 222–244); jelito cienkie 128–141; jelito grube 142–157; wątroba 157–172 (s. 298–322); drogi żółciowe s. 322–334; trzustka s. 334–347.
- t. IV `ocr_odd/N.txt`, strona = 2N−20 (N 92–130), 2N−22 (132–167), 2N−24 (169–193), 2N−28 (197–227); 196 = s. 364–365. Rozdziały wg plików: nerka 96–112; miedniczka 113–114; moczowód 115–118; pęcherz 118–125; jądro 128–137; najądrze 137–139; nasieniowód 139–142; pęcherzyk nasienny 142–143; zstępowanie jąder 144–147; moszna i osłonki 147–150; prącie 150–157; cewka męska 158–161; gruczoł krokowy 161–164; jajnik 169–177; jajowód 177–181; macica 181–197; pochwa 198–202; cewka żeńska 203–205; srom 206–211; dno miednicy 211–226.
- t. V: `python3 -I zrodla_prywatne/krw/work_odd_note/boch.py A B [słowo]` (strony A–B).
- Tekst OCR, mapy stron i lista pytań są tylko w paczce zip (`zrodla_prywatne/`), nie w repozytorium. Skany PDF, bajers i zdjęcia preparatów ma użytkownik (Dropbox).

## Uwagi anatomiczne użytkownika
- **Chrząstka nagłośniowa** (pytanie usunięte z Serduszkarum; gdyby wróciło): najpierw podział na część nadgnykową i podgnykową. Fałdy (nalewkowo-, gardłowo-, językowo-nagłośniowe) i dołki to fałdy błony śluzowej, nie części chrząstki – opisać osobno. Fałdy gardła i języka nie należą do zaliczenia z oddechowego; zostaje fałd nalewkowo-nagłośniowy jako brzeg wejścia do krtani.
- **Lejek sitowy i rozwór półksiężycowaty**: opis ma być jednoznaczny (kto do czego uchodzi), bez sprzecznych zdań.
- **Dno jamy ustnej**: przepona jamy ustnej = mm. żuchwowo-gnykowe; od dołu wzmacniają ją przednie brzuśce mm. dwubrzuścowych, od góry mm. bródkowo-gnykowe i język.
- **Tętnice krezkowe**: górna – jelito ślepe, okrężnica wstępująca, prawe 2/3 poprzecznej; dolna – lewa 1/3 poprzecznej, reszta okrężnicy i większość odbytnicy.
- **Zęby**: w notatce tylko budowa ogólna i wzór uzębienia (kształt zębów, osadzenie i wyrzynanie – nieopisane).
- Cewka moczowa męska i żeńska są w rozdziale „drogi moczowe”.
- Preparaty (szpilki): nie podpisywać dużych, ogólnych części („część skalista”), tylko konkretne małe struktury; tylko to, co widać na zdjęciu. Kość skroniowa, powierzchnia tylna: wymagane do otworu słuchowego wewnętrznego włącznie (otwór, dół podłukowy, otwór zewnętrzny wodociągu przedsionka); dno przewodu – nie.

## Ryciny Brzuszka – poprawione niezgodności (nie cofać)
- Odbytnica zaczyna się na górnym brzegu S3; zagłębienie odbytniczo-maciczne sięga górnej części tylnej ściany pochwy.
- Wnęka wątroby od przodu ku tyłowi: przewód wątrobowy, tętnica wątrobowa właściwa, żyła wrotna. Gałąź lewa żyły wrotnej cieńsza i dłuższa. Żyły przypępkowe wchodzą do miąższu osobno.
- Część trzustkowa przewodu żółciowego wspólnego biegnie przy części zstępującej dwunastnicy.
- Ujście przewodu przyusznicy – w przedsionku jamy ustnej. Ślinianka podszczękowa zagina się wokół tylnego brzegu m. żuchwowo-gnykowego.
- Wnęka nerki od przodu ku tyłowi: żyła, tętnica, miedniczka. Omacicze w przekroju czołowym tylko na dnie; na brzegach macicy otrzewna przechodzi w więzadło szerokie.
- Kostniwo = osobna cienka warstwa na szyjce i korzeniu. Mięśnie łuków podniebiennych opuszczają podniebienie.
- Pominięte uwagi o samej czytelności: trzustka, odbytnica, miednica żeńska, srom, więzadło szerokie.

## Otwarte sprawy merytoryczne
- Wiaderko: strony w liniach `read:` dla gardła i przełyku są przesunięte względem skanu (np. naczynia przełyku 172 → 166).
- Serduszkarum: nazwy z nowego wydania w notatce oddechowej.
- 11 pytań Wiaderka ma `note:` (Bochenek nie odpowiada w całości).

## Minimum techniczne
- Budowa: `cd brzuszek && python3 -I tools/build_site.py --out site` (Serduszkarum: `--data data --out site`). Ma być 0 brakujących terminów angielskich.
- Ciałko: najpierw zbudować `brzuszek/site` i `serduszkarum/site`, potem `python3 -I anatomium/build_hub.py` (źródła tułowia i czaszki: `anatomium/src/`, tylko w paczce zip), potem publikacja `index.html` z `files` tylko dla zmienionego działu. Przy publikacji podać `url`, nie podawać `capabilities`.
- Angielski z FIPAT: `fipat/ta2_rows.json` (w paczce zip).
- Ryciny: `brzuszek/ryciny/` (`figtool.js` sprawdza kontrakt, `wstaw_ryciny.py` wstawia linie `@fig`).

## Agenci – nazwy, stopnie i limity (zasada użytkownika, 21.12.2026, wieczór – zastępuje poprzednią)
- Wszystko na modelach 5.6. **Fable nie używać wcale.** Diamentowy = Opus 5.6, złoty = Sonnet 5.6.
- Stopień (effort): marszałek = max, generał = xhigh, pułkownik = high, chorąży = medium, szeregowy = low.
- Opus: merytoryka, ryciny, wygląd, weryfikacja. Sonnet: zadania mechaniczne (wstawianie, słownik z FIPAT, testy, zrzuty).
- Nie przerywać pracy uruchomionych agentów (przerwanie marnuje kredyty).
- Pilnować limitu **5-godzinnego** (tygodniowy jest mniej ważny). Pracować seriami: puścić serię, poczekać aż wszyscy skończą, nie dokładać nowych po drodze; druga seria mniejsza od pierwszej.
- Konkurs wystrojów = kilka NIEDOKOŃCZONYCH prototypów (razem najwyżej ok. 30% kredytów na wygląd), potem dopracowanie tylko na bazie zwycięzcy.
- **NAJNOWSZE (22.12.2026, po południu):** Ciałko znów ma pierwszeństwo, ale **najwyżej 4 Opusy naraz**; jeśli 6 agentów, to 3 Opusy + 3 Sonnety. Seria 3 skończona (T01–T16, 48 rycin).
- **Wystrój Brzuszka uspokojony** (dodatek `BF/dod/M`, składanie `python3 dod/M/zloz_m.py N L W M`) i opublikowany 22.12.2026.
- **Publikacja 2 wyszła 22.12.2026** (treść, 50 rycin, wystrój B, świąteczna strona). **Publikacja 3 wyszła 22.12.2026** (48 nowych rycin serii 3, razem 98; drobne uzupełnienia notatek). **27.12.2026** doszło 14 nowych rycin w notatkach (zamówienie właściciela) i jedna z obrazem 3D (przyusznica z trzech stron), razem 113. Źródła rycin i wystroju: `brzuszek/ryciny_zrodla`, `brzuszek/wystroj`.
- **NAJNOWSZE (22.12.2026, ok. 13:00):** histologia skończona, pierwszeństwo ma Ciałko. Agentów liczymy w punktach: Opus = 2 pkt, Sonnet = 1 pkt. Budżet naraz: 8 pkt (dawne 3 Opusy + 2 Sonnety) + 4 dodatkowe = 12 pkt, chyba że użytkownik powie inaczej.
- **Kolejka od 22.12.2026 (prośba użytkownika po tym, jak limit przerwał 19 agentów):** mniej agentów naraz. Najpierw kończą ci, których przerwał limit; po nich 2 od najtrudniejszych rycin (P4, P5); potem po JEDNYM agencie; zaraz po resecie 5-godzinnego limitu 5 naraz, a gdy ta piątka skończy, znowu po jednym, aż do kolejnego znaku użytkownika. **Zmiana 22.12 ok. 9:20: „dokończ wszystko na 6 agentów, żeby szybko szło” – 6 agentów naraz do końca serii 2.** (22.12 rano, gdy limitu było dużo, użytkownik kazał dać resztę starych rycin od razu na 8 agentów: zlecenia K1–K8.) Kolejność następnych: paczki treści C01, C02, C03, C06, C09, C11, C14, C15, C17. Seria 3 (50 nowych rycin) dopiero na osobny znak.
- Pełny (ręczny) reset limitu zaczyna nowe 5 godzin od chwili użycia, a nie od starej godziny. Godzinę następnego resetu odczytać z `get_session` (`rate_limit_info.resetsAt`) i ustawić sobie budzik (`send_later`) kilka minut po niej. Na przycisk „kontynuuj automatycznie” w aplikacji nie liczyć (w nocy 21/22.12 nie zadziałał).
- Każdy agent prowadzi krótki dziennik postępu, żeby po przerwie następny przejął pracę bez zaczynania od nowa (przerwanego agenta taniej zastąpić nowym z dziennikiem niż budzić z całym kontekstem).
- Oszczędność: strony Bochenka czytać z dobrego tekstu (nowe rozpoznanie z oczyszczonych skanów), obrazy tylko w miejscach wątpliwych i do rycin – obrazy są kilka razy droższe.

## Żadnych twarzy ani stworków (zasada użytkownika, 22.12.2026)
Żadna ilustracja na stronie (rycina, plakat, miniatura, ikona, strona świąteczna) nie może być zrobiona w człowieka ani w zwierzę: bez oczu, min, uśmiechów, postaci i „ludzików” z narządów, przedmiotów czy krajobrazu, także przypadkowych (dwie nerki i łuk pod nimi czyta się jak twarz). Użytkownik uznał plakat ze „stworkiem z oczami” za okropny. Charakter budować kolorem, skalą, kadrem i światłem. **Doprecyzowanie użytkownika:** chodzi o to, żeby nie robić ludzi ani zwierząt z wiader, liści czy narządów; zwykły rysunek człowieka (sylwetka, głowa z profilu na schemacie, czaszka, miednica) jest w porządku.

## Plan publikacji Brzuszka i Ciałka (ustalenia użytkownika, 21.12.2026, wieczór)
Z działów korzystają już inni, więc nowy wygląd ma się pojawić dopiero razem z rycinami, bez zapowiedzi. Publikować po dużych porcjach pracy (umownie co 8 skończonych agentów), nie po każdej zmianie.
1. ✅ zrobione 22.12.2026 rano. **Po serii 1 (19 agentów):** sama poprawiona merytoryka, nowe pytania „analogiczne” i poprawki techniczne. Bez nowego wystroju Brzuszka, bez nowej świątecznej strony wstępnej i bez nowych rycin, nawet jeśli są już gotowe.
2. **Po serii 2:** 40 starych rycin narysowanych od nowa + nowy wystrój Brzuszka (zwycięzca konkursu) + nowa strona wstępna Ciałka.
3. **Seria 3:** 50 nowych rycin (liczba agentów według najnowszej zasady limitu). Zgoda użytkownika z 22.12: ruszają po resecie limitu o 12:40, ale dopiero gdy druga aktualizacja jest opublikowana. Potem trzecia publikacja. ✅ zrobione 22.12.2026 (48 rycin).
- **Wybór użytkownika (22.12.2026): wystrój B „Wycinanka ludowa”.** Dokańczanie i łączenie: `wystroj/BF` (teraz `brzuszek/wystroj/BF`; dodatki N, L, W, M).
- Prywatny podgląd czterech wersji wystroju (A, B, C, D) i strony świątecznej: https://claude.ai/artifact/NdqUw9qFsfGtDiwNEBEamo (osobna strona, tylko dla użytkownika; nie udostępniać).
- Podglądy nowego wyglądu pokazywać tylko użytkownikowi, prywatnie; do publicznego Ciałka nie trafiają przed serią 2.
- `brzuszek/data` w repozytorium = ostatnia opublikowana wersja. Przy każdej publikacji zrobić mapę przeniesienia dopisków: `tools/dopiski_mapa.py brzuszek/data/notatka NOWE_NOTATKI nowa_mapa.json brzuszek/data/dopiski_mapa.json`. Zaraz potem `tools/dopiski_uzup.py nowa_mapa.json STARE NOWE` (żaden stary akapit nie zostaje bez miejsca).

## Saszetki łacińskie (zasada użytkownika, 21.12.2026)

Każda saszetka (sekcja w `lacina.json`) ma 25–65 nazw. Mniejsze scala się z sąsiednią w tym samym świecie.
W Brzuszku i Serduszkarum (działy w użyciu) scalone zostały tylko saszetki poniżej 20 nazw; tam dolna granica to 20.

## Każda następna strona jest nowa (zasada użytkownika, 21.12.2026)

Każdy następny dział ma być zupełnie inny od wszystkich poprzednich: inny układ strony, inne kolory, inny styl, inny wystrój. Wspólne zostają tylko tryby (Bazum, Łacina, fiszki itd.).
Brzuszek jest kompletnie inny od Serduszkarum; układ nerwowy ma się różnić jeszcze bardziej, bo zmienia się także układ strony, nie tylko wystrój.
Kończyny to wyjątek: to „stara" strona, dorobiona później w stylu Czaszki i Tułowia, i nie jest wzorem dla następnych działów.

## Jak pisać do użytkownika (zasada użytkownika, 21.12.2026)

Użytkownik nie jest informatykiem („totalny vibe coder"). Nie zna słów takich jak repozytorium, GitHub, commit, branch, folder skilla, terminal.
- Pisać zwykłym językiem, bez żargonu. Jeśli techniczne słowo jest konieczne, wyjaśnić je w tym samym zdaniu.
- Instrukcje podawać krok po kroku: gdzie dokładnie kliknąć, z pełnym linkiem do kliknięcia, bez skrótów typu „wejdź do repo".
- Jeśli coś da się zrobić za użytkownika, zrobić to samemu zamiast tłumaczyć, jak to zrobić.

## Skill do wyglądu stron

W `.claude/skills/frontend-design/` leży oficjalna „ściąga" Anthropic o projektowaniu stron (dodana 21.12.2026). Używać jej przy projektowaniu każdego nowego działu, zaczynając od układu nerwowego.

## Wymienianka naczyń – zakres (zasada użytkownika, 21.12.2026)

- Głębokość zależy od bazy: jeśli w bazie jest pytanie o gałęzie którejś gałęzi dużej tętnicy, robimy gałęzie wszystkich jej gałęzi (bez najdrobniejszych, wyliczanych u Bochenka literami). Jeśli w bazie są tylko gałęzie samej dużej tętnicy, jest jedna fiszka i nic głębiej.
- Części tętnicy i grupy gałęzi nigdy nie są osobną fiszką; nazwa części stoi jako dopisek przy gałęzi.
- Duże naczynie, o które nigdy nie pytano, a Bochenek opisuje je szeroko, dostaje przynajmniej jedną fiszkę z głównymi gałęziami.
- 5–10% fiszek to ważne fakty (np. dwie kręgowe łączą się w podstawną). Żadnych przebiegów.
- Fiszki z bazy mają znacznik „w bazie". Całość (tętnice i żyły) ma być do przerobienia w ok. 4 dni.
- Podział i kod: Opus 5.6.
- **Kolejność (22.12.2026):** gałęzie tętnic i dopływy żył stoją w kolejności odchodzenia od początku większego naczynia (w obrębie grup, jeśli Bochenek dzieli na grupy). Takie karty mają znacznik „kolej” w `wym_src.txt` i na stronie bardzo mały dopisek „kolejność od początku”; gdy książka nie rozstrzyga – bez dopisku.
- **Pełne listy (26.12.2026):** lista na karcie jest zawsze pełna – wszystko, co wymienia Bochenek, bez pomijania drobnych. Odpowiedź w bazie ma te same naczynia co karta.
- **Dobór kart (26.12.2026):** naczynia z bazy i analogiczne do nich, „wszystko albo nic” na danym poziomie i w danej okolicy (jest pytanie o gałęzie albo dopływy pierwszego rzędu – karty dostają wszystkie naczynia pierwszego rzędu; tak samo drugi rząd). Małe naczynie z własnymi drobnymi dopływami karty nie dostaje, ale stoi jako pozycja na karcie naczynia nadrzędnego.
- **Niestałe (26.12.2026):** pozycje niestałe stoją zawsze na samym końcu karty, z dopiskiem „niestała” (gdy zmienne jest tylko ujście żyły: „często / czasem / rzadko tutaj”, słowem z Bochenka), nawet gdy karta ma znacznik „kolej”.
- „Zmienności pomijać zawsze” dotyczy odmian przebiegu, a nie niestałych naczyń z wyliczeń Bochenka.

## Płynność stron (zgłoszenie użytkownika, 22.12.2026)
Strona wstępna „BARDZO lagowała”. Każdy nowy wystrój: najwyżej kilkanaście stałych animacji, nic pełnoekranowego w ciągłym ruchu, ciężkie tła jako obrazki WebP. Przed publikacją zmierzyć pracę przy bezczynności (`brzuszek/wystroj/HUB/src/plynT.js`, działy: `spokoj.js`). W działach ozdoby zastygają po 6 s, tło po 2 s (wstawka `CISZA` w `anatomium/build_hub.py`).

## Atlas w Serduszkarum od nowa (polecenie użytkownika, 22.12.2026)
- Obecny atlas (robiony przez Fable 5.2 i Opusa 5.5) użytkownik uważa za bardzo zły: brzydkie ryciny, trudno chodzić po naczyniach, na telefonie nie do użycia. Robi go od nowa **Opus 5.6**. Plan: `serduszkarum/atlas2/PLAN.md`.
- Te same funkcje co dotąd, 100% według Bochenka, ładniejsza grafika i wygodne chodzenie po tętnicach i żyłach (to najważniejsze; telefon na drugim miejscu).
- **Najpierw tylko tętnice**; żyły i układ oddechowy dopiero po ich skończeniu.
- Agenci do tego zadania: 2–6 naraz, same Opusy (inny model tylko do rzeczy niegraficznych), **żadnego marszałka**; trudne prace – generałowie, prostsze – pułkownicy i chorążowie. Całość na 1–2 limity po 5 godzin. Start większości: 22.12 o 17:43.

## Atlas tętnic 3D „Duży człowiek” (polecenie użytkownika, 22.12.2026 ok. 20:20)
- Atlas 2D „dupy nie urywa, przynajmniej jest przejrzyste”. Ma być dużo lepszy: jeden duży człowiek, przy przybliżaniu **płynnie pojawiają się nowe tętnice**, można go **obracać**, a po kliknięciu w tętnicę pokazują się **dwa schematy: jej odgałęzień i odgałęzień tętnicy, od której odchodzi**.
- Do 1:00 (22/23.12) praca **tylko nad tętnicami**. Agenci: 2–5 naraz, wszyscy diamentowi, marszałkowie i generałowie. Używać tego, co już zrobione.
- **Wyjątek od zasady „wyłącznie własne rysunki”** (tylko ten atlas): ciało 3D i część tętnic z bazy BodyParts3D (CC BY 4.0, na stronie musi być podpis źródła). „Tylko tam, gdzie tętnic nie ma, a są w Bochenku, to twoje zadanie jest je interaktywnie dorysować.” Przebiegi, nazwy i opisy dalej według Bochenka.
- **Plansze też mają być, ale zamiast 28 ok. 8** (22:20): głowa i szyja, mózgowie i oko, serce i klatka, brzuch, miednica, kończyna górna, kończyna dolna, ręka i stopa – z tego samego modelu 3D.
- **Każda tętnica wymieniona w wymieniance musi być narysowana w atlasie** (22:26). Sprawdzian: `serduszkarum/atlas3d/spr_wym.py` – przed publikacją zero braków. Ta sama zasada dotyczy żył (26.12.2026): każda żyła z wymienianki musi być narysowana w atlasie.
- **Noc 22/23.12 (polecenie z 22:43):** praca bez przerwy do 3:40, potem stop (3:40–8:40 należy do innego czatu; użytkownik sam wznowi o 8:40). Kolejność: tętnice → publikacja → żyły → publikacja → układ oddechowy → publikacja. Przy tętnicach 3–5 agentów naraz, przy żyłach i oddechowym 2–3.
- **Układy na człowieku włącza się osobno, nigdy wszystkie naraz** (bez „Wszystko”).
- **Tętnice 3D opublikowane 23.12.2026 o 0:09.** Stan i dalsze kroki: `serduszkarum/atlas3d/STAN.md`. Hosting: najwyżej 512 plików w jednej wersji strony.
- Plan i kontrakt: `serduszkarum/atlas3d/PLAN.md`. Plików .bin/.glb/.wasm nie publikować (hosting może przez nie zablokować całą stronę dla innych) – dane 3D w .json.

## Angielski (22.12.2026)
Wszystkie działy mają tryb angielski w każdej zakładce (przełącznik ŁAC/ANG w nagłówku, wspólny `cialko:lang`). Szpilki w Czaszce: pola `en`, `en_alt`, `en_own` (własne tłumaczenie) w `anatomium/src/czaszka/data.json`; 6 niejednoznacznych etykiet bez angielskiego. `build_hub.py` kopiuje już także `czaszka/data.json` i skrypty Tułowia.
- **Tętnice opublikowane 22.12.2026 wieczorem**: 28 tablic, sprawdzone z Bochenkiem, 666 poprawek opisów i stron w `mapa_tetnic.json`. Składanie: `serduszkarum/atlas2/silnik/osadz.md`; łatki w `build_site.py`, `template.html`, `build_hub.py` już nałożone. Żyły, Oddechowy i Wszystko otwierają na razie stary atlas. Do decyzji: 7 tętnic, które Bochenek opisuje, a nie ma ich w danych (m.in. t. pośrodkowa, t. nadnerczowa dolna, t. lędźwiowa najniższa).
- **Żyły i układ oddechowy opublikowane 22.12.2026 wieczorem**: razem 50 tablic (tętnice 28, żyły 33 warstwy, oddechowy 17), sprawdzone z Bochenkiem; stary atlas usunięty z repozytorium (jest w historii gita). Po zmianie danych lub tablic wystarczy `atlas2/silnik/wstaw_do_R.sh`, potem `anatomium/build_hub.py`. Pięć mięśni nosa na tablicy „nos” jest poglądowych (Bochenek t. IV odsyła do t. II, którego nie mamy) i jest to napisane w ich opisie.

- **Atlas 3D: mało napisów** (użytkownik, 23.12): na telefonie najwyżej 6–8 podpisów naraz, tablet 12, komputer 16, drobne litery; na całym człowieku tylko główne naczynia, reszta dopiero po przybliżeniu. Każdą zmianę oglądać na telefonie, tablecie i komputerze.
- **Atlas 3D: sterowanie** (użytkownik, 23.12): jeden palec obraca w każdą stronę, także od góry (nigdy nie przesuwa); dwa palce przybliżają i przesuwają. Kliknięcie naczynia nigdy nie oddala: kadr zostaje albo idealnie ustawia się na to naczynie.
- **Atlas 3D układu pokarmowego** (użytkownik, 23.12): taki sam jak w Serduszkarum, jako zakładka w Brzuszku, razem z unaczynieniem narządów z właściwych tomów Bochenka (t. III i V). Do 13:40 pracuje 2–3 agentów, od 13:40 może więcej. Model ciała BodyParts3D wolno używać także w tym atlasie.
- **Wszystko według Bochenka** (użytkownik, 23.12): każda struktura opisana u Bochenka ma być na modelu. Żadnych gwiazdek ani dopisków, że czegoś nie ma w innych atlasach; Nettera ani innych atlasów nie używać.

## Cel końcowy: spacer po przewodzie pokarmowym (użytkownik, 23.12 – wolno zacząć równolegle, gdy atlas pokarmowy będzie w 75%)
Ludzik jak w Google Maps zrzucany na układ pokarmowy („Połącz anatomię z histologią”), potem chodzenie słodką, własną maskotką (niezwiązaną z anatomią) w widoku z trzeciej osoby po wnętrzu przewodu pokarmowego i gruczołów: WASD, a na tablecie przyciski; bez zadań. Histologia według Junqueiry, przy każdym opisie znacznik „Bochenek” albo „Junqueira”. Otoczenie to prawdziwe wnętrze przewodu pokarmowego, żadnego świata fantasy; bajkowa jest tylko maskotka. Buduje Opus razem z Sonnetem. Szczegóły: `serduszkarum/atlas3d/GRA.md`. Książek ani ich tekstu nie zapisywać w repozytorium.
- **Granica: atlas z zewnątrz = tylko Bochenek i tylko anatomia.** Histologia (Junqueira własnymi słowami + zdjęcia preparatów z „Przewodnika do ćwiczeń z histologii, semestr I”, SUM 2023, licencja CC BY 4.0, zawsze z podpisem autorów) wyłącznie w grze, w środku przewodu.
- **Zakres atlasu pokarmowego = zakres notatek:** bez histologii, cytologii, chłonki, unerwienia, rozwoju i zmienności. W grze te tematy są, ale tylko z Junqueiry (to, co jest wyłącznie w Bochenku, pomijamy). Gra powstaje w dwóch wersjach: najpierw rozdział „Przewód pokarmowy”, potem „Narządy związane z przewodem pokarmowym”, w pełni scalone; przy każdym opisie od razu widać, czy to Bochenek, czy Junqueira.
- **Oszczędzanie Opusa: Sonnet flaguje, Opus poprawia** (użytkownik, 23.12): zbieranie danych z książki, kontrole, galerie zrzutów i testy robi Sonnet 5.6 i oznacza wszystko, co podejrzane; Opus 5.6 sprawdza i poprawia tylko to, co oflagowane, oraz rysuje i pisze silnik.
- **Od 23.12 bez marszałków** (użytkownik): nowe zlecenia najwyżej generał (xhigh), często pułkownik (high). W grze także bez chorążych i szeregowych.

## Gra „Spacer po przewodzie pokarmowym” i publikacja (użytkownik, 23.12)
- W grze zawsze jesteśmy otoczeni narządem z każdej strony; żadnych przekrojów. Da się przegrać i wraca się do punktu zapisu; każde zagrożenie wynika z Junqueiry. W ustawieniach „Spokojny spacer” bez przegrywania.
- Najdłuższe roboty dla jednego agenta zaczynać najwcześniej; krótkie i podzielne wciskać w wolne miejsca.
- Usuwanie plików z serwera: lista wyłącznie z automatycznego porównania (co jest na serwerze, a nie ma w nowej wersji), nigdy wypisywana z pamięci; po publikacji sprawdzić liczbę plików.
- **Podpisy w atlasach 3D (użytkownik, 23.12):** na początku spokojnie, tylko główne nazwy; kolejne wyrastają przy przybliżaniu, bez klikania, w każdym układzie tak jak w tętnicach („na tętnicach jest to doskonale”). Test przed publikacją: czy samym przybliżaniem i obracaniem da się trafić na większość nazw.
- **Gra – zasady po próbach na tablecie (użytkownik, 23.12):** każda kuleczka pokazuje od razu swoją kartę; kuleczek ma być o 30–40% mniej, za to z bogatszą treścią i bez powtórzeń; zebranie wszystkich zalicza temat; leżą tylko w spokojnych miejscach. Co widać jako otwarte, ma być do przejścia, a przez to, co widać jako ścianę, nie da się przeniknąć. Wszędzie można patrzeć w górę i w dół. Struktury podpisane według Bochenka. Gra idzie na stronę dopiero po wyraźnej zgodzie użytkownika.
- **Gra ma nauczyć rozdziałów 15 i 16 Junqueiry (użytkownik, 23.12, 22:12):** kuleczki i pytania wyłącznie z tych dwóch rozdziałów, 0 informacji spoza nich; pokryta cała treść; pełny tekst widać od razu po zebraniu; więcej uczenia się (pytania, powtórki, wskazywanie w świecie), mniej pustego chodzenia; dalej bez questów i punktów.
- **Granica trudności treści w grze (użytkownik, 23.12, 23:18):** karty i pytania tylko z tego, co jest na samym końcu rozszerzenia licealnego z biologii albo poza nim; wiedza z podstawówki i zwykłego liceum wypada (najwyżej pół zdania wprowadzenia). Z każdego narządu wypada 20–30% materiału: połowa to wiedza z liceum, połowa to najmniej ważne tematy; reszta opisana bardzo szczegółowo. Źródło: wyłącznie Junqueira, rozdziały 15 i 16. Pytania w stylu kolokwium A–F.
- **Agenci przy grze:** naraz najwyżej 8 punktów (Opus 2, Sonnet 1), bez marszałków; zwykłe mechaniki bez udziwnień; długie sprawdzanie tylko treści.
