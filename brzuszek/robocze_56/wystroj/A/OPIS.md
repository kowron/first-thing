# Wystrój A – „Zielnik narządów” (prototyp)

**Pomysł.** Narządy rosną jak rośliny z jednego ogrodu. W pierwszej sekundzie to po prostu żołądek, wątroba, nerka. Dopiero potem widać, że wątroba ma unerwienie liścia, moczowód jest łodygą, a jądra wiszą jak wiśnie. Wszystko jest wycinanką z papieru: osobne arkusze, prawdziwe otwory, światło z lewej u góry. **Postęp nauki = wzrost:** wiaderko się napełnia, pąki rozkwitają, za okazem w spisie wschodzi słońce.

## Co jest gotowe
| Ekran | Co widać | Gdzie w źródłach |
|---|---|---|
| Wiaderko z brzuszka | z wiaderka wyrasta brzuch: okrężnica z jelitem cienkim, żołądek, wątroba z pęcherzykiem; telefon i komputer mają osobne kompozycje | `src/sceny.js` → `SCENY.b` |
| Wiaderko z 😏 | jedna wielka nerka na różowym moczowodzie; para „wiśni” (jądra, lewe niżej), z których nasiona lecą do stokrotki – komórki jajowej przy jajowodzie | `SCENY.bw` |
| Rozdziały Nerka i Żołądek | narząd rozdziału na słońcu; na telefonie pasek zakładek jest „przeponą”, zza której wychodzi żołądek | `SCENY['r-nerka']`, `SCENY['r-zoladek']` |
| Spis treści | grządka okazów w nagłówku; miniatury przy 16 z 23 rozdziałów, pozostałe mają pąk; słońce rośnie z postępem, przy 100% kwiat | `SCENY.spis`, `src/mini.js`, `src/mini.css` |
| Przerobione → Umiem | zza paska wschodzi słońce, a narząd działu składa się na łodydze arkusz po arkuszu; 2,5 s, dotknięcie czegokolwiek od razu chowa | `src/nagroda.js`, `src/nagroda.css` |

Nagłówki pozostałych rozdziałów, pytań i światów Łaciny dostają okaz automatycznie (`zProsta`).

## Zasada „bez twarzy i stworków”
Zastosowana także do rysunków z pierwszej części pracy. Usunięte: pszczoła i wiaderko z uśmieszkiem (były w trakcie rysowania), para nerek nad pęcherzem, limonkowe nity wiaderka, „źrenice” pęcherzyków jajnika. Jama ustna to teraz łuk zębowy z podniebieniem-liściem. Czekają na przerysowanie i **nie trafiają na stronę**: `jama-ustna`, `podniebienie`, `gardlo`, `jezyk` (lista `CZEKA` na końcu `rys/okazy.py`).

## Jak to działa
- `python3 zbuduj.py` rysuje okazy (`rys/okazy.py` → `okazy.json`), składa `template.html` z `src/baza.html` i łatek (`src/latki.py`), buduje `site/`. Argument `bez-rysunku` pomija rysowanie.
- **Nowy okaz:** funkcja z `@okaz` w `rys/okazy.py`, nazwana jak id rozdziału (myślniki = podkreślenia). Sam trafi do spisu, nagłówka rozdziału i scen.
- **Nowa scena:** wpis w `SCENY`: `[okaz, x, y, skala, obrót, wychył, okres, {opcje}]`; `u: 0.5` = pokaż od połowy postępu. Plakat sam pilnuje, żeby nic nie weszło pod tekst.

## Rozwinięcie na resztę strony
1. Przerysować 4 okazy z listy `CZEKA`, dorysować 4 brakujące (macica i pochwa, narządy zewnętrzne męskie, srom, dno miednicy).
2. Łacina: scena dla każdego z 6 światów; karta postępu jako roślina, która dostaje liście; ekran wyniku jako bukiet opanowanych działów.
3. Strona rozdziału: ramki jako przyklejone karteczki z paskiem papieru, koniec rozdziału z pąkiem następnego.
4. Fiszki: listek na rogu, który rozwija się po dobrej odpowiedzi.

## Ograniczenia
- Sprawdzone tylko w Chromium. **Safari na iPhonie i iPadzie trzeba obejrzeć na prawdziwym urządzeniu** (cienie i ziarno papieru).
- Przy 320 px plakat „z brzuszka” zmniejsza się do 76%.
- Raz na kilkanaście przebiegów pasek zakładek na komputerze pokazał „Wiaderko” zamiast dwóch wiaderek. Dopasowuje go kod bazy (`bzFit`), którego nie zmieniałem; w powtórkach, także na spowolnionym procesorze, już się to nie zdarzyło.
- Szablon: +216 KB względem bazy (limit ok. 350 KB).

Narzędzia do kontroli w `narz/`: `klik.js` (przejście po wszystkich widokach), `uklad.js` (porównanie układu z bazą), `kk.js` (szerokości), `nag.js` (klatki nagrody), `fps.js` (płynność), `druk.js` (wydruk).
