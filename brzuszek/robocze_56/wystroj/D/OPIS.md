# Prototyp D – Wielkie wycinanki

**Pomysł.** Narządy jako ogromne, płaskie formy cięte jednym ruchem nożyczek. Każda wychodzi poza kadr i przechodzi przez granicę „na zewnątrz / w środku”: nad krawędzią wiaderka albo z lewej strony cięcia widać powierzchnię narządu, pod nią (w negatywie, drugim kolorem) jego wnętrze – fałdy żołądka, fałdy okrężne jelita, piramidy nerki.
- „Z brzuszka”: żołądek wsuwa się do wiaderka i pod krawędzią pokazuje fałdy; pętla jelita wychodzi bokiem; za nimi wątroba z pęcherzykiem.
- „Z 😏” (nowy, 22.12): **bukiet**. „Moczowo-” to jedna wielka nerka zanurzona w wiaderku – pod krawędzią świecą na różowo piramidy, miedniczka i moczowód. „Płciowy” to jajowód, który wyrasta obok jak kwiat: łodyga z fałdami śluzówki, lejek i strzępki. Najpierw widać kwiaty w wiaderku, a dopiero potem dociera, co to za kwiaty.
- Nerka, Żołądek: narząd przecięty krawędzią plakatu. Spis treści: miniatury dodatnio-ujemne. Nagroda „Umiem”: animacja wycinanki.

**Poprawki z 22.12 (zasada: żadnych twarzy, ludzi i zwierząt z narządów, roślin i przedmiotów).**
1. Stworek z nerek i pęcherza usunięty razem z kodem oczu, powiek, brwi, mrugania i śledzenia kursora.
2. Nowy plakat „z 😏” w trzech kadrach: telefon, komputer i tablet w pionie (nerka na całą wysokość, z wnęką i moczowodem). Wejście: wjeżdża puste wiaderko, wpada nerka, z krawędzi wyrasta łodyga i rozkwitają strzępki.
3. Miniatura „Jama ustna”: górny łuk zębowy od strony żucia (siekacze, kieł, przedtrzonowce, trzonowce) i podniebienie z fałdami i szwem.
4. Łacina „nerka i drogi moczowe” i strony pytań z tego działu: plakat **ze starej strony** układał się w misia (dwie nerki = uszy, żółte koło = głowa, pęcherz = nos). W szablonie D jest teraz jedna nerka z moczowodem i pęcherzem. **Na opublikowanej stronie miś nadal jest** – łatka w `szkic/zloz.py` („dwie nerki nad żółtym kołem…”).

**Gdzie.** `szkic/buduj.sh` składa wszystko: `geo.js` (narzędzia), `dane.js` (kształty) → `mini.js` (miniatury) → `zloz.py`, `zloz_dod.py` (łatki szablonu) + `wielkie.js` (sceny), `wielkie.css`, `nagroda.js`. Zrzuty: `zrzuty/`.
- Nowe kształty w `dane.js`: `jajw` (jajowód), `nerb` (nerka w wielkiej skali), `moci` (moczowód), `kubm` (niższe wiaderko na telefon). Łodyga i moczowód są rysowane w polu sceny, więc stałe `Bn`, `Bk` muszą się zgadzać z położeniem warstw w scenie `mp`.
- Nowe możliwości scen: `p` (osobny kadr dla wysokiego plakatu), `n` (warstwy kołyszą się razem), `di` (inne ścieżki po stronie „od środka”), klasy `ros` (wyrasta z krawędzi) i `roz` (rozkwita).

**Jak pilnować, żeby nic nie patrzyło.** `python3 szkic/mruz.py WYJŚCIE.png zrzuty…` pomniejsza ekrany do 120 px i rozmywa; wynik dla obecnych zrzutów: `szkic/proba_tel.png`, `szkic/proba_kom.png`. Co odpadło po drodze i dlaczego: macica z dwoma jajowodami w górze (postać z podniesionymi rękami), jajowód z kilkoma strzępkami (dłoń), długa wygięta łodyga przy nerce (struś), dwa jasne promienie w piramidzie (oczy – dlatego zawsze trzy), nacięcia na jajniku (maska).

**Sprawdzone.** `uklad.js` i `uklad_s.js`: prostokąty wszystkich napisów i przycisków jak na obecnej stronie (320, 390, 820, 1280, 1440). Jedyna różnica jest starsza niż te poprawki: na ekranach do 360 px nagłówek spisu treści jest niższy o 16–64 px, bo dawne liście spychały tam tekst, a wycinanki nie muszą. `spokoj.js`: konsola czysta, przy `prefers-reduced-motion` zero animacji, poza tym animowane tylko transform, rotate, scale i opacity. `skala.js`: czy wycinanki nie dotykają liter. `ruch.js`, `przew.js`: klatki wejścia i przewijania. Tylko Chromium – na prawdziwym iPhonie ani iPadzie nie sprawdzano.

**Do zrobienia, gdyby wygrał.** Reszta miniatur (18), 6 światów Łaciny, fiszki, nagłówki pozostałych rozdziałów, ramki i tabele, usterki z briefu. Do decyzji właściciela: kropka w logo to pępek, ale w małej skali można ją wziąć za oko.
