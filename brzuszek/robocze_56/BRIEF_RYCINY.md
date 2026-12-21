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
2. Zakazane: `<script>`, `<style>`, `<foreignObject>`, `<a>`, `<image>`, `<filter>`, atrybuty on…, odwołania zewnętrzne, zagnieżdżone `<svg>`. Style tylko w atrybutach. Gradienty, `clipPath`, `marker` dozwolone.
3. Każde `id` zaczyna się od `<id ryciny>-`.
4. Tekst po polsku, `font-size` ≥ 11.5 (nazwy 12.5 / waga 650, dopiski 11.5 / 500 / opacity .8, tytuły paneli 14 / 700), bez `font-family`. **Łaciny w rysunku nie ma** – idzie do podpisu ryciny.
5. Kolory tylko ze zmiennych z wartością zapasową albo `currentColor`/`none`: tętnice `var(--fig-art,#b5443a)`, żyły `var(--fig-ven,#3f6c9c)`, żyła wrotna/krew mieszana `var(--fig-mix,#8a5a8c)`, inne `var(--fig-oth,#6f7f4f)`, wypełnienia narządów `--fig-soft,#f0e2d6` (beż) `--fig-soft2,#dfe9d2` (zieleń) `--fig-soft3,#f6e3b4` (żółć) `--fig-soft4,#e3dcef` (fiolet), mięśnie `--fig-musc,#c9705f`, kość/chrząstka `--fig-bone,#e9dfc8`, żółć `--fig-grn,#4e8f3a`, mocz/tłuszcz/nerw `--fig-yel,#a87f0c`, otrzewna `--fig-teal,#1f8a86`, wyróżnienie `--fig-hi,#f4d35e`, tło/obwódki `--fig-bg,#fdfbf2`. Odcienie przez przezroczystość i gradienty w obrębie tych zmiennych. Tła ryciny nie rysuj.
6. Waga pliku: celuj w < 90 KB (współrzędne z 1 miejscem po przecinku, tekstury oszczędnie).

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
