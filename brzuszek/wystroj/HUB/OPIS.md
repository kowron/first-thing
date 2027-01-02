# Świąteczna strona wstępna „Ciałka” – opis

**Plik:** `index.html` (410 KB, jeden plik, bez zewnętrznych zasobów poza dotychczasowymi krojami Google). Stara wersja: `index_przed.html`. Zrzuty: `zrzuty/` (dzień i noc; pliki `*_ekran.png` zrobione po zakończeniu sceny wejścia, która trwa ok. 1,5 s).

## Pomysł
Wigilijny wieczór pod Tatrami. Świat jest zimny, a wszystko, co ciepłe, świeci: gwiazdka, lampki, okna chaty i pięć kart działów. Narządy na kartach nie są ozdobione, tylko same są czymś świątecznym. Pasmo gór obejmuje karty jak dolina, więc strona jest jednym obrazem, a nie kartami z ilustracją w stopce. Całość to gwasz z kropką jak w dawnych atlasach.

Jasny motyw to zmierzch z różową łuną na szczytach, ciemny – głęboka noc z zorzą. Pełnia nie jest ozdobą: 24 grudnia 2026 naprawdę wypada.

Według zasady właściciela z 22.12.2026 nie ma żadnych postaci, twarzy ani zwierząt: góry to zwykłe pasmo, nie ma kolędników, bałwana ani gila, czaszka jest bez szalika, a karp to usmażone dzwonko na półmisku.

## Co jest gdzie (źródła w `src/`)
| Miejsce | Plik |
|---|---|
| Karty: 5 ilustracji | `art_konczyny.py`, `art_tulow.py`, `art_czaszka.py`, `art_serce.py`, `art_brzuszek.py` → `eksport_art.py` |
| Napis z kością w „ł” | `napis.py` |
| Gwiazdy, pierwsza gwiazdka | `niebo.py`, `niebo.css` |
| Lampki, śnieg, zorza (rysuje je skrypt na szerokość ekranu) | `niebo.js`, `zorza.css` |
| Czapy śniegu na kartach, zatrzymywanie ruchu, powrót w to samo miejsce | `ruch.js` |
| Tatry (teren z sieci grani, potem warstwy tonów) | `gory.py` (raz, ok. 40 s) → `gory_wek.py` |
| Świerki, chata, sanki, gwiazda kolędnicza, pełnia, płot | `swierk.py`, `chata.py`, `rekwizyty.py` |
| Kompozycja sceny i jej układ na szerokościach | `scena.py` → `pejzaz.py`, `pejzaz.css` |
| Siedem niespodzianek i atlas nieba | `niespodzianki.js`, `niespodzianki.css` |
| Kolory obu motywów (nazwa, dzień, noc) | `kolory.txt` |
| Układ strony i kart, treść, opis dla wyszukiwarki | `styl.css`, `tresc.html`, `opis_meta.txt` |

**Składanie** (w `src/`): `./venv/bin/python scena.py && ./venv/bin/python pejzaz.py && ./venv/bin/python zloz.py`. Po zmianie ilustracji najpierw `eksport_art.py NAZWA`. Tablica działów, język nazw i trasy są przy składaniu przepisywane z `index_przed.html` co do znaku.

**Scena liczy się w jednostkach `--u`** od środka dolnej krawędzi, a `--fx` przesuwa kadr. Na telefonie środkiem jest chata z sankami, na komputerze cała dolina.

## Niespodzianki (stopka mówi, że jest ich siedem, i liczy znalezione)
1. **Gwiazdka** – otwiera atlas nieba: Femur Maius, Costa Borealis, Mandibula Australis, Cor Leonis, Ren Minor (po jednym z każdego działu).
2. **Lampki** – kolory, fala, „Rytm zatokowy, 60/min”.
3. **Pełnia** – zwęża się do sierpa: *os lunatum*, kość księżycowata.
4. **Komin** – dymek-kość i dymek-serce.
5. **Gwiazda kolędnicza** – obraca się jak przy kolędowaniu.
6. **Sanki z pięcioma tomami Bochenka** – zjeżdżają i wracają.
7. **Świerk** – otrząsa się ze śniegu.

Znalezione zapisują się pod nowym kluczem `cialko:niespodzianki`.

## Bez zmian
Kolejność, liczba i teksty kart, odnośniki, kolory przewodnie, otwieranie działu z paskiem powrotu, przełącznik nazw (`cialko:lang`), znaczniki `<meta>` (poza opisem w `claude:search`), „Wesołych Świąt”, układ kart na telefonie, tablecie i komputerze.

## Sprawdzone
- Szerokości 320, 390, 430, 600, 699, 820, 844 (telefon poziomo), 900, 1024, 1180, 1280, 1366, 1440, 1920, 2560: bez przewijania w bok.
- Silnik Chrome oraz WebKit 26.6, czyli silnik Safari (390, 820, 1180): wszystkie karty i powrót, język, siedem niespodzianek prawdziwym dotykiem. Na prawdziwym iPhonie strona nie była oglądana.
- Płynność: w bezczynności główny wątek pracuje 8–19 ms na 3 s; stara strona zajmowała ok. 2,8 s.
- Ograniczony ruch, wymuszony motyw, klawiatura, wejście prosto do działu.

## Do wiadomości
- W dziale **Czaszka** brakuje pliku `czaszka/fonts.css` (błąd 404). Tak samo jest na obecnej stronie; to sprawa składania działów (`build_hub.py`), nie strony wstępnej.
- Po świętach: ilustracje na kartach mogą zostać, a scenę, lampki i śnieg można wyłączyć, składając stronę bez `czesci/pejzaz.html` i `czesci/niebo.html`.

## Płynność (22.12.2026, po zgłoszeniu „BARDZO laguje strona wstępna”)
- Pejzaż, zorza, świerk i nieruchome części ilustracji to teraz obrazki `img/*.webp` (robi je `src/obrazy.js`, potem `src/obrazy.py`, ze wzoru `src/czesci_wzor.html` = dawna strona w SVG). Na telefonie wczytuje się tylko wąski wycinek pejzażu.
- Stały ruch: 3 grupy lampek, zimny ogień, lampki na żebrach, serce, dym (przedtem ok. 100 osobnych animacji). Śnieg pada tylko 14 s po wejściu. Gdy klatki się rwą, `ruch.js` dodaje klasę `lekko` i stały ruch się wyłącza.
- Sprawdzanie: `src/plynT.js KATALOG 390 844 3 light 1` (ile pracy przy bezczynności), `src/hubF.js KATALOG` (szerokości, niespodzianki, karty, motywy).
- Nie dodawać na stronie wstępnej wielu małych animacji ani czegoś, co rusza się bez przerwy na całym ekranie.
