# Ryciny do notatek „Brzuszek” – zasady dla rysujących

BRZ = /tmp/claude-0/-home-user-first-thing/28cfb462-898a-5a47-9987-4e8b1adeccaa/scratchpad/brz

„Brzuszek” to notatki-podręcznik z anatomii (układ pokarmowy i moczowo-płciowy) dla studentów I roku medycyny, pisane wyłącznie na podstawie Bochenka. Część osób uczy się z nich ZAMIAST z książki, a notatki prawie nie mają rycin. Rysujesz ryciny SVG, które mają pomóc zrozumieć i zapamiętać tekst.

## NAJWAŻNIEJSZE: jak będziesz oceniany
Twoja praca będzie OCENIANA przez niezależnych recenzentów – nie tylko pod względem merytoryki i merytorycznej poprawności rysunku (czy wszystko jest na swoim miejscu i zgadza się z notatką), ale także pod względem EFEKTU WIZUALNEGO: jakie wrażenie robi rycina, gdy się na nią spojrzy. Rycina poprawna, ale przeciętna wizualnie, dostaje słabą ocenę i wraca do poprawy.
Na efekt wizualny składają się: wyraźna kompozycja (jedna myśl przewodnia rysunku), proporcje i kształty przypominające prawdziwe narządy, głębia (delikatne cieniowanie, plany), hierarchia (to, co ważne – większe i mocniejsze), porządek opisów (równe marginesy, linie odnoszące nie krzyżują się), dużo oddechu, dopracowany detal. To może być rysunek anatomiczny, schemat, przekrój, wykres albo rysunek czynnościowy (strzałki, kadry „przed/po”) – wybierz formę, która najlepiej tłumaczy i najlepiej wygląda.

## Merytoryka (bezwzględnie)
- Źródłem jest WYŁĄCZNIE tekst notatki: BRZ/data/notatka/<rozdział>.md (napisany z Bochenka). Najpierw przeczytaj odpowiednią sekcję (i resztę rozdziału, jeśli trzeba).
- Na rycinie wolno pokazać i podpisać tylko to, co jest w notatce, i tak, jak to opisuje notatka (położenie, kolejność, strony, liczby). Nazwy polskie dokładnie jak w notatce. Niczego nie dodawaj z pamięci ani z atlasów; jeśli notatka czegoś nie mówi – nie rysuj tego albo narysuj bez podpisu jako neutralne tło.
- Nie kopiuj rycin z atlasów ani podręczników (Bochenek, Netter, Sobotta) – rysunek ma być własny.
- Pomijamy (notatki tego nie opisują): unerwienie, układ chłonny, histologię, rozwój, zmienności. Nerwów i węzłów chłonnych nie rysuj, chyba że notatka wymienia je jako sąsiedztwo.
- Widok od przodu: prawa strona ciała jest po LEWEJ stronie rysunku. Przy przekrojach zaznacz małym napisem, co to za przekrój i gdzie przód/tył, jeśli to pomaga.

## Kontrakt techniczny (łamanie = błąd)
1. Jeden plik: BRZ/data/notatka/fig/<id>.svg. Korzeń dokładnie: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 H">` (szerokość 380 stała, H dowolne – zwykle 300–640; bez width/height). W środku `<title>` z krótkim opisem.
2. Zakazane: `<script>`, `<style>`, `<foreignObject>`, `<a>`, `<image>`, atrybuty on…, odwołania zewnętrzne, zagnieżdżone `<svg>`. Style tylko w atrybutach `style="…"` albo atrybutach prezentacyjnych.
3. Każde `id` w pliku zaczyna się od `<id ryciny>-` (np. `nefron-strz`). Gradienty i markery są dozwolone (z takimi id).
4. Tekst: tylko po polsku, `font-size` ≥ 11.5 (zalecane 12–13; tytuły paneli do 14), bez `font-family`. Łaciny NIE wpisuj w rysunek – łacina idzie do podpisu ryciny.
5. Kolory wyłącznie ze zmiennych (z wartością zapasową) albo `currentColor` / `none`:
   | rola | zapis |
   |---|---|
   | linie, kontury, napisy | `currentColor` |
   | tętnice | `var(--fig-art,#b5443a)` |
   | żyły | `var(--fig-ven,#3f6c9c)` |
   | żyła wrotna, krew mieszana | `var(--fig-mix,#8a5a8c)` |
   | inne (oliwka) | `var(--fig-oth,#6f7f4f)` |
   | wypełnienia narządów | `var(--fig-soft,#f0e2d6)` beż, `var(--fig-soft2,#dfe9d2)` jasna zieleń, `var(--fig-soft3,#f6e3b4)` jasna żółć, `var(--fig-soft4,#e3dcef)` jasny fiolet |
   | mięśnie | `var(--fig-musc,#c9705f)` |
   | kość, chrząstka (wypełnienie) | `var(--fig-bone,#e9dfc8)` |
   | żółć, drogi żółciowe | `var(--fig-grn,#4e8f3a)` |
   | mocz, tłuszcz, nerwy (gdy trzeba) | `var(--fig-yel,#a87f0c)` |
   | otrzewna, błony surowicze | `var(--fig-teal,#1f8a86)` |
   | wyróżnienie (podświetlenie) | `var(--fig-hi,#f4d35e)` |
   | tło ramki (np. obwódka napisu, „przerwy”) | `var(--fig-bg,#fdfbf2)` |
   Odcienie rób przez `opacity` / `fill-opacity` albo cienką warstwę `currentColor` z małą przezroczystością. Tło ryciny przezroczyste (nie rysuj prostokąta tła).

## Wspólny styl (żeby wszystkie ryciny wyglądały jak jedna seria)
- Kontury narządów: `currentColor`, grubość 1.8–2.2, zaokrąglone łączenia i końce. Linie drugorzędne 1–1.4 (ew. `opacity:.55`). Krzywe Béziera, nie łamane.
- Wypełnienia: miękkie tinty z tabeli; głębia przez drugi, nieco ciemniejszy kształt (cień po jednej stronie), delikatne światło, ewentualnie gradient w obrębie tej samej zmiennej.
- Napisy: nazwy struktur `font-size:12.5px;font-weight:650`, dopiski `font-size:11.5px;font-weight:500;opacity:.8`. Dłuższe nazwy łam `<tspan>` na 2 wiersze. Napis na tle rysunku dostaje obwódkę: `style="paint-order:stroke;stroke:var(--fig-bg,#fdfbf2);stroke-width:3;stroke-linejoin:round"`.
- Linie odnoszące: `currentColor`, grubość 1–1.2, zakończone kropką (r 2) na strukturze; nie krzyżują się; napisy na marginesach w równych kolumnach. Przy bardzo wielu elementach (> 12) użyj numerów w kółkach na rysunku i legendy pod rysunkiem (wewnątrz SVG).
- Strzałki przepływu/ruchu: grubsze (2–3), z grotem (marker), w kolorze tego, co płynie.
- Rysunek wykorzystuje całą szerokość 380; marginesy ≥ 8. Na telefonie rycina ma ok. 350 px szerokości – wszystko musi być czytelne w tej wielkości (jest też powiększanie po dotknięciu, ale nie polegaj na nim).

## Jak pracować
1. Przeczytaj sekcję notatki. Wypisz sobie, co rycina ma pokazać (z planu) i jakie nazwy z notatki podpisać.
2. Narysuj: zapisz BRZ/data/notatka/fig/<id>.svg (pliki generuj, jak wolisz – ręcznie albo skryptem Pythona w BRZ/work/fig_src/).
3. Sprawdź: `cd BRZ && node work/figtool.js <id>` – wypisze błędy kontraktu, napisy nachodzące na siebie i wychodzące poza ramkę oraz zapisze zrzuty BRZ/work/figprev/<id>_phone.png i <id>_zoom.png. OBEJRZYJ oba zrzuty (narzędzie Read) i krytycznie oceń: czy ładne? czy czytelne na telefonie? czy zgodne z notatką? Popraw i powtórz (zwykle 2–4 rundy). Kończysz rycinę dopiero, gdy figtool nie zgłasza błędów ani kolizji, a zrzut naprawdę dobrze wygląda.
4. NIE zmieniaj plików .md ani niczego poza swoimi plikami SVG (i własnymi skryptami w work/fig_src/). Nie buduj strony do `site`, nie publikuj, nie commituj. Inni agenci rysują równolegle inne ryciny – nie ruszaj ich plików.
5. Dla każdej ryciny podaj: podpis (jedno zdanie po polsku; łacina w *gwiazdkach* tylko taka, jaka dosłownie występuje w notatce), plik rozdziału i DOKŁADNY tekst nagłówka (`##` lub `###`), pod którym rycina ma stanąć.
