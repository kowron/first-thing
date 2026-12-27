# Ryciny do notatek „Brzuszka” – zasady dla rysujących i recenzentów

W = /tmp/claude-0/s/560123589124/scratchpad/brz56

„Brzuszek” to podręcznik-notatki z anatomii (układ pokarmowy i moczowo-płciowy) dla studentów I roku medycyny, pisany wyłącznie według Bochenka. Wiele osób uczy się z niego ZAMIAST z książki, na telefonie. Rycina ma sprawić, że student *zobaczy* to, co przeczytał, zapamięta i odtworzy na egzaminie. Właściciel strony chce rycin na poziomie dobrego atlasu: **poprawnych co do szczegółu i pięknych**. Poprawna, ale przeciętna wizualnie rycina wraca do poprawy; ładna, ale z błędem – tym bardziej.

## Merytoryka
- **Źródła:** rozdział notatek `W/data/notatka/<rozdział>.md` (nazwy polskie bierz dokładnie stamtąd) oraz strony Bochenka jako obrazy `W/zrodla/strony/t3_s222.png` (t3 – trawienny, t4 – moczowo-płciowy, t5 – naczynia; numer = strona książki; czytaj narzędziem Read). Strony sprawdzaj obowiązkowo: tekst, podpisy i ryciny książki rozstrzygają o położeniu, kolejności, proporcjach i kształcie.
- Rysunek ma być **własny**: nie odrysowuj i nie naśladuj kompozycji rycin Bochenka ani żadnego atlasu (prawa autorskie). Z książki bierzesz fakty, nie obrazek.
- Pokazuj i podpisuj tylko to, co opisuje notatka/Bochenek. Nic z pamięci. Tła, którego notatka nie opisuje, nie podpisuj.
- Pomijamy: unerwienie, układ chłonny, histologię, rozwój, zmienności (chyba że dotyczy tego sama notatka).
- Widok od przodu: prawa strona ciała po LEWEJ stronie rysunku. Przy każdym przekroju mały napis: jaki przekrój i skąd patrzymy; gdy to nieoczywiste, zaznacz przód/tył, górę/dół, stronę prawą/lewą.

## Kontrakt techniczny (łamanie = błąd)
1. Jeden plik `W/data/notatka/fig/<id>.svg`; korzeń dokładnie `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 H">` (szerokość 380 stała, H zwykle 300–640, bez width/height), w środku `<title>` z krótkim opisem.
2. Zakazane: `<script>`, `<style>`, `<foreignObject>`, `<a>`, `<image>` (jedyny wyjątek: „Rycina z renderem” niżej), `<filter>`, atrybuty on…, odwołania zewnętrzne, zagnieżdżone `<svg>`. Style tylko w atrybutach. Gradienty, `clipPath`, `marker` dozwolone.
3. Każde `id` zaczyna się od `<id ryciny>-`.
4. Tekst po polsku, `font-size` ≥ 11.5 (nazwy 12.5 / waga 650, dopiski 11.5 / 500 / opacity .8, tytuły paneli 14 / 700), bez `font-family`. **Łaciny w rysunku nie ma** – idzie do podpisu ryciny.
5. Kolory tylko ze zmiennych z wartością zapasową albo `currentColor`/`none`: tętnice `var(--fig-art,#b5443a)`, żyły `var(--fig-ven,#3f6c9c)`, żyła wrotna/krew mieszana `var(--fig-mix,#8a5a8c)`, inne `var(--fig-oth,#6f7f4f)`, wypełnienia narządów `--fig-soft,#f0e2d6` (beż) `--fig-soft2,#dfe9d2` (zieleń) `--fig-soft3,#f6e3b4` (żółć) `--fig-soft4,#e3dcef` (fiolet), mięśnie `--fig-musc,#c9705f`, kość/chrząstka `--fig-bone,#e9dfc8`, żółć `--fig-grn,#4e8f3a`, mocz/tłuszcz/nerw `--fig-yel,#a87f0c`, otrzewna `--fig-teal,#1f8a86`, wyróżnienie `--fig-hi,#f4d35e`, tło/obwódki `--fig-bg,#fdfbf2`. Odcienie przez przezroczystość i gradienty w obrębie tych zmiennych. Tła ryciny nie rysuj.
6. Waga pliku: celuj w < 90 KB (współrzędne z 1 miejscem po przecinku, tekstury oszczędnie).

## Rycina z renderem (obraz 3D pod napisami)
Tylko wtedy, gdy bryły nie da się dobrze pokazać rysunkiem. Rycina nadal jest plikiem SVG, a obraz osobnym plikiem obok; strona pobiera go dopiero, gdy czytelnik dojeżdża do ryciny. Wzór: `przyusznica-3d` (skrypty w `src/przyusznica-3d/`).
1. Dwa pliki: `fig/<id>.svg` i `fig/<id>.webp`. W SVG najwyżej jeden `<image id="<id>-obraz" href="<id>.webp" x="…" y="…" width="…" height="…"/>`, bez innych atrybutów. Nigdy base64 ani inny adres. Kilka ujęć: jeden arkusz, jedno pod drugim, w `<defs>`; potem `<use href="#<id>-obraz"/>` przycięte przez `clipPath`.
2. Granice (pilnuje ich budowanie strony, przekroczenie = błąd): WebP nieruchomy, **najwyżej 300 KB**, szerokość **1000–1600 px** (najlepiej 1520 = 4 px na jednostkę ryciny), razem najwyżej 6 mln pikseli, proporcje takie jak `width`/`height` w SVG.
3. Napisy, linie, numery i legenda zawsze jako SVG, nigdy w obrazie: są od razu, są ostre przy powiększaniu i zostają, gdy obraz się nie wczyta.
4. Tło renderu przezroczyste. Miękkie brzegi: przezroczystość wygładzić i zapisać z `alpha_quality=100` (funkcja `lekka` w `podpisy.py`); przy niższej robią się pasy.
5. Cała rycina ma się czytać także na wydruku, gdzie wysoka jest pomniejszana do jednej strony.

## Styl serii (ryciny mają wyglądać jak jedna książka)
- Najlepsze dotychczasowe – to jest punkt wyjścia, masz go **przewyższyć**: `drogi-zolciowe`, `dwunastnica`, `katnica-zastawka`, `czcze-krete`, `zab-budowa`, `sciana-warstwy`, `odbytnica`. Obejrzyj je (zrzuty przez figtool) przed rozpoczęciem.
- **Bryła, nie plama:** kształty naturalne i miękkie (krzywe Béziera, prawdziwe proporcje narządu, a nie „wazon” czy „kiełbaska”), światło z lewej-góry, cień własny po prawej-dole, cienki cień rzucony na to, co leży pod spodem, delikatny błysk. Przekrój ma grubość ściany i inny ton niż powierzchnia.
- **Faktura mówi, co to jest:** prążki zgodne z przebiegiem włókien mięśnia, zraziki gruczołu, fałdy błony śluzowej, kropkowanie kory, płatki tłuszczu. Oszczędnie i cicho.
- **Linia:** kontur główny `currentColor` 1.8–2.2, wewnętrzny 1–1.4 (też z `opacity`), zaokrąglone końce. Naczynia jako rurki z obrysem i paskiem światła, zwężające się ku obwodowi, z naturalnymi rozwidleniami.
- **Kompozycja:** jedna myśl przewodnia; główny rysunek zajmuje co najmniej 60% powierzchni, reszta to legenda albo jedno powiększenie w ramce. Dużo oddechu. To, o co pyta egzaminator, jest największe i najmocniejsze.
- **Podpisy:** równe kolumny przy krawędziach, odnośniki bez krzyżowania i bez przechodzenia przez inne napisy, zakończone kropką dokładnie na strukturze. Do ok. 14 podpisów wprost; gdy więcej – numery w kółkach i legenda pod rysunkiem. Kolejność w legendzie = kolejność, w jakiej się to mówi.
- Strzałki przepływu/ruchu grubsze (2–3), w kolorze tego, co płynie.
- Rycina czytana jest na telefonie przy szerokości ok. 350 px – wszystko musi być czytelne w tym rozmiarze.

## Narzędzia
- `W/ryc/ryclib.py` – biblioteka Pythona: klasa `Svg` (path, circle, ellipse, rect, text, label, leader, num, marker, lingrad, radgrad, clip), krzywe (`smooth`, `cr_pts`, `tube`, `vtube`, `offset_poly`, `geom_d`, shapely), bryły i faktury (`organ`, `naczynie`, `przekroj_naczynia`, `kreski`, `zraziki`, `kropki`), napisy w prawdziwej szerokości czcionki (`szer`, `lamana`), automatyczna kolumna podpisów z odnośnikami (`kolumna`), `legenda`, `zapisz`. Przeczytaj ją przed rysowaniem; swobodnie dopisuj własne funkcje w swoim skrypcie (samej biblioteki nie zmieniaj – używają jej inni równolegle).
- Skrypt ryciny zapisz w `W/ryc/src/<id>.py` (`sys.path.insert(0, '…/ryc')`, `from ryclib import *`).
- Kontrola i zrzuty: `cd W && node tools/figtool.js <id>` → kontrakt, napisy poza ramką, kolizje, linie przez napisy (w prawdziwej czcionce strony) oraz `W/ryc/podglad/<id>_tel.png` i `<id>_duzy.png`. **Oglądaj oba zrzuty narzędziem Read** po każdej rundzie. Dawne ryciny sprawdzano w złej czcionce, dlatego stary `figtool` w repozytorium jest nieaktualny.

## Jak pracować
1. Przeczytaj sekcję notatki i strony książki. Zapisz sobie: jedna myśl ryciny, lista struktur, ich wzajemne położenie (co przed czym, co wyżej, co bardziej przyśrodkowo), proporcje.
2. Najpierw szkic samej bryły bez podpisów i zrzut. Czy student rozpozna narząd w sekundę? Czy proporcje są jak w naturze? Dopiero gdy bryła jest dobra – detale, potem podpisy.
3. Rundy poprawek ze zrzutami (zwykle 4–8). Pytaj siebie: co tu wygląda jak z generatora? co jest krzywe, przypadkowe, puste, zatłoczone? Czy zgadza się z tekstem słowo po słowie?
4. Kończysz, gdy figtool nie zgłasza błędów, a rysunek naprawdę chciałoby się mieć w książce.

## Uzupełnienie: seria 2 – 40 starych rycin od nowa (te punkty mają pierwszeństwo)
1. **Najpierw tekst, potem obraz.** Te same strony Bochenka są jako bardzo dobry tekst: `W/zrodla/tekst/t3_s222.txt` (jedna strona = jeden plik; czytaj kilka naraz przez `cat`). Obraz strony otwieraj wtedy, gdy musisz zobaczyć rycinę książki, żeby zrozumieć kształt lub położenie, albo gdy tekst jest niejasny – zwykle 1–3 obrazy na rycinę. Obrazy są kilka razy droższe od tekstu.
2. **Notatka mogła się zmienić** po spisaniu specyfikacji. Rozstrzyga Bochenek i obecny tekst notatki; gdy specyfikacja mówi co innego, idź za książką i napisz o tym w raporcie. Specyfikacja jest punktem wyjścia, a nie kajdanami: kompozycję możesz poprawić, jeśli dzięki temu rycina jest czytelniejsza i piękniejsza – byle zostały wszystkie wymagane struktury i zniknęły wypisane błędy.
3. **Bryła ma być żywa.** Najczęstszy zarzut do starych rycin: „płaski wazon”, „pole z linijki”, „wygląda jak z generatora”. Najpierw zrób samą bryłę (bez jednego podpisu) i obejrzyj; dopiero gdy narząd poznaje się w sekundę, dodawaj naczynia, faktury i napisy.
4. **Rundy.** Zwykle 4–6 rund zrzutów na rycinę, w każdej popraw naraz wszystko, co widzisz. W trakcie oglądaj `_duzy.png`, `_tel.png` na końcu. Nie szlifuj w nieskończoność rzeczy, których student nie zauważy.
5. **Po kolei.** Kończ jedną rycinę, zapisz ją do `W/data/notatka/fig/<id>.svg`, potem następna. Kształty wspólne (ta sama sylwetka żołądka, miednicy, macicy) trzymaj w jednym pomocniku `W/ryc/src/_<zlecenie>_wspolne.py` i używaj ich w każdej rycinie zlecenia, żeby seria była spójna.
6. **Zmieniasz wyłącznie** pliki swoich rycin w `W/data/notatka/fig/`, swoje skrypty w `W/ryc/src/` i zrzuty w `W/ryc/podglad/`. Notatek, biblioteki, narzędzi i cudzych rycin nie ruszasz. Nie uruchamiasz innych agentów, gita ani publikacji.
7. **Podpis ryciny** (linia `@fig` w notatce) oddajesz w raporcie: jedno zdanie po polsku, najwyżej ok. 150 znaków, mówi co widać i z której strony; łacina tylko w *gwiazdkach* i tylko taka, która już występuje w tym rozdziale. Bez numerów stron.
8. Legenda i napisy na rysunku mają nie powtarzać całych zdań z notatki: nazwa plus co najwyżej kilka słów dopisku.
9. **Zasada właściciela (22.12.2026):** żadna rycina nie jest robiona w człowieka ani w zwierzę – żadnych twarzy, oczu, min, „stworków” z narządów, także przypadkowych (dwa owalne kształty i łuk pod nimi czyta się jak twarz; wtedy zmień układ albo cieniowanie). Zwykłe rysunki anatomiczne głowy, miednicy czy tułowia w przekroju są oczywiście w porządku.

Doprecyzowanie właściciela (22.12): chodzi o to, żeby nie robić ludzi ani zwierząt Z PRZEDMIOTÓW, ROŚLIN I NARZĄDÓW (wiadra, liści, nerek…). Zwykły rysunek człowieka, np. sylwetka albo głowa z profilu na schemacie, jest w porządku.
