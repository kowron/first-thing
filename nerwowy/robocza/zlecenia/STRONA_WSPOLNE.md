# Układ nerwowy – strona robocza: wspólne ustalenia dla wykonawców

## Tło
„Ciałko” to strona do nauki anatomii, którą student I roku medycyny zrobił dla siebie i swojego rocznika; uczą się z niej przed zaliczeniami ustnymi, najczęściej na tablecie. Każdy dział ma zakładki: Baza (pytania egzaminatora), Wymienianka (fiszki „wymień wszystkie…”), Atlas, Łacina, Notatki. Zbudowana strona z dotychczasowymi działami: `/home/user/first-thing/anatomium/out/` (np. `serduszkarum/index.html`, `brzuszek/index.html`).

Powstaje nowy dział **Układ nerwowy** (części: Ośrodkowy, Obwodowy, Narządy zmysłów). Ma własny wygląd, wybrany przez właściciela po kilku rundach: **„Ametyst i miód”, szkło** – jasna lawenda i biel, tekst w głębokim fiolecie, miodowy akcent, panele jak mleczne szkło, szklany mózg z miodowymi włóknami w nagłówku. Roboczą stronę w tym stylu (na razie sama Baza, w wersji podstawowej) zrobił poprzedni wykonawca: `/tmp/claude-0/s/560123589124/scratchpad/nerw/strona/` – źródła w `src/`, składanie `python3 zbuduj.py` (jeden samodzielny `index.html`), opis w `OPIS.md`. Właściciel ją obejrzał i zaakceptował kierunek („teraz już jakoś wygląda”); wszystkie zakładki mają być w tym samym stylu.

## Twarde ustalenia właściciela
- **Żadnych lat.** Nigdzie nie pokazujemy, w którym roku pytanie padło; liczy się tylko, że padło i ile razy.
- **Najważniejszy ekran: tablet** obsługiwany dotykiem, w obu orientacjach. Telefon i komputer mają działać poprawnie i wyglądać porządnie.
- To **strona robocza**: nie trafia na Ciałko. Niczego nie publikujesz i nic nie zapisujesz w `/home/user/first-thing`. Kod zostanie później przeniesiony na Ciałko, więc ma być czysty i zrozumiały: zwykły HTML, CSS i JS, bez frameworków, bez odwołań do sieci.
- Zakładki **Atlas i Notatki zostają puste**.
- **Treści merytorycznej nie piszemy**: żadnych odpowiedzi do bazy, notatek ani prawdziwych kart. Gdzie potrzebny przykład, bierze się go z istniejących danych Ciałka i wyraźnie oznacza jako przykład.
- Żadnych twarzy ani stworków na ilustracjach (zasada z `/home/user/first-thing/ZASADY.md`). Bez nazwisk i danych osobowych. Po polsku, prostym językiem. Grafiki własne.
- Kroje zostają: Ysabeau (tytuły, zakładki, liczby) i Atkinson Hyperlegible Next (tekst).

## Kto co robi (trzech wykonawców równolegle)
| Zakres | Katalog roboczy |
|---|---|
| Baza i wspólna rama (tło, mózg, nagłówek, zakładki) | `/tmp/claude-0/s/560123589124/scratchpad/nerw/strona/` |
| Wymienianka | `/tmp/claude-0/s/560123589124/scratchpad/nerw/strona_wym/` (kopia strony z dziś) |
| Łacina | `/tmp/claude-0/s/560123589124/scratchpad/nerw/strona_lac/` (kopia strony z dziś) |

Każdy pisze tylko we własnym katalogu. Cudze wolno najwyżej czytać.

## Zasady, dzięki którym da się to potem złożyć w jedną stronę
1. **Wymienianka i Łacina:** cały własny kod w NOWYCH plikach w `src/`: `wym.css`, `wym.js`, `wym_dane.js` (odpowiednio `lacina.css`, `lacina.js`, `lacina_dane.js`). W plikach wspólnych (`strona.html`, `skrypt.js`, `styl.css`, `zbuduj.py`) tylko minimalne wstawki oznaczone komentarzem `WYM` albo `LACINA`: własny panel zakładki (`<section id="p-wymienianka">` / `<section id="p-lacina">`), podpięcie plików i przełączanie zakładki. Wyglądu ramy i Bazy nie zmieniasz.
2. **Kolory, kroje, promienie, cienie** bierzesz wyłącznie ze zmiennych z początku `styl.css` i ze wspólnych klas (`.szklo`, `.tafla`); żadnych kolorów wpisanych na sztywno, bo wykonawca Bazy może zmienić wartości zmiennych. Nową zmienną definiujesz we własnym pliku z własnym przedrostkiem (`--wym-…`, `--lac-…`).
3. **Klasy CSS** z przedrostkiem `wym-` / `lac-`. **Zapis w przeglądarce** pod własnym kluczem (`nerwowy-wym…`, `nerwowy-lacina…`); klucza `nerwowy-umiem` nie ruszasz.
4. **Wykonawca Bazy** nie zmienia nazw istniejących zmiennych CSS, klas `.szklo` i `.tafla` ani identyfikatorów zakładek (`z-baza`, `z-wymienianka`, `z-atlas`, `z-lacina`, `z-notatki`); może zmieniać ich wartości i dodawać nowe. Wszystko, co zmienił we wspólnej ramie, zapisuje w `OPIS.md`.

## Jakość
- Zastosuj wytyczne projektowe z `/home/user/first-thing/.claude/skills/frontend-design/SKILL.md` (jeśli masz narzędzie Skill, wywołaj `frontend-design`): krótki plan, wykonanie, krytyka na własnych zrzutach ekranu.
- Cele dotykowe co najmniej 44 px, brak poziomego przewijania, dobry kontrast tekstu, widoczny fokus klawiatury, uszanowane `prefers-reduced-motion`.
- Płynność na tablecie: rozmycie tła tylko na pojedynczych, nieruchomych panelach, nie na wierszach długich list.
- Sprawdzanie w przeglądarce bez głowy (Playwright jest zainstalowany, `require('playwright')` działa z każdego katalogu): tablet poziomo 1280 × 800 i pionowo 800 × 1280 (z emulacją dotyku), telefon 390 × 844, komputer 1440 × 900. Sprawdź też, że w konsoli nie ma błędów.
- Polecenia do ok. minuty; dłuższe puszczaj w tle. Bez własnych podagentów. Zatrzymuj tylko procesy, które sam uruchomiłeś.
