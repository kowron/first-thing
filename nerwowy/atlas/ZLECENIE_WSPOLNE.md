# Atlas układu nerwowego i zmysłów – zlecenie wspólne

Czyta to każdy, kto pracuje nad atlasem. Twoje własne zadanie dostajesz osobno; tu jest to, co wspólne.

## Co budujemy i dla kogo

Stronę do nauki anatomii („Ciałko”) używa właściciel – student I roku medycyny – i jego koledzy z roku. Uczą się z Bochenka do ustnych zaliczeń. Dział „Układ nerwowy” ma już Bazę, Wymieniankę i Łacinę (`nerwowy/robocza/final/`). Teraz powstaje jego **atlas**: największy projekt całej strony, na który właściciel przeznaczył najwięcej pracy ze wszystkich dotychczasowych działów.

Urządzenia: **tablet z Androidem jest najważniejszym ekranem**, potem telefon (Samsung), potem komputer.

## Czego chce właściciel (jego słowa)

- „najważniejsze to nie jest merytoryka tego atlasu, tylko właśnie artystyczna wizja (…) żeby jednocześnie było tam wszystko, a jednocześnie nie było to przeładowane, było to jeszcze mniej przeładowane niż jest teraz na tamtych, na tabletach; na komputerze może być tak samo, jak jest tam (…) i było to przepiękne”.
- „schematy są najważniejsze”.
- „wszystko, czego dusza by chciała (…) Wszystko tam ma być zrobione idealnie.”
- Nerwy mają być „tak realne i tak ładne”, a narządy umieszczone tak, „żeby jednocześnie one w ogóle nie przeszkadzały, żeby to było tak przejrzyste, żeby było znacznie lepsze od zewnętrznych atlasów 3D”.
- Ma być „jeszcze lepszy, jeszcze bardziej przejrzysty niż Brzuszek i niż Serduszkarum”.
- Dwa osobne tryby: **Układ nerwowy** (ośrodkowy i obwodowy razem) oraz **Zmysły** – „żeby nie było wszystkiego po prostu naraz”.

Wzorzec, który trzeba przebić, to nasze własne atlasy 3D (tętnice, żyły, oddechowy w Serduszkarum; pokarmowy w Brzuszku) – ich kod i historia decyzji są w `serduszkarum/atlas3d/`.

## Zakres: co ma być w atlasie

Zasada właściciela:
- Atlas jest **szerszy niż to, co trzeba umieć**, ale **nie zawiera wszystkiego z Bochenka**. Orientacyjnie: ośrodkowy układ nerwowy co najmniej ok. 85% nazwanych struktur, obwodowy i zmysły co najmniej ok. 75%. To układ nerwowy, nie żyły – ucinać trzeba mniej.
- Każda struktura z tematów podstawowych jest w atlasie, z niewielkim zapasem dookoła.
- Wszystko, co jest do nich **analogiczne**, też: jeśli jest jedna gałąź nerwu – wszystkie gałęzie tego nerwu; jeśli jeden nerw splotu – pozostałe; jeśli coś w kończynie górnej – odpowiednik w dolnej; jedno jądro, jedna droga, jedna ściana – ich rodzeństwo.
- Nad resztą trzeba się zastanowić, struktura po strukturze.

Decyzje zapisuje **rejestr struktur** (`nerwowy/atlas/dane/rejestr_*.json`, gdy powstanie). Kto buduje, bierze listę z rejestru; czego w rejestrze nie ma, a wydaje się potrzebne – zgłasza w raporcie, zamiast dodawać po cichu.

## Zasady stałe

- Źródłem anatomii jest **tylko Bochenek** (tekst w katalogu roboczym, niżej). Przy danych podawaj stronę. Nie poprawiaj Bochenka z głowy.
- Nazwy: polska i łacińska z `nerwowy/data/lacina.json` (pełna lista: `lacina_pelna.json`). Angielskie tylko oficjalne (FIPAT); własne tłumaczenie oznacza się znakiem `~`.
- **Żadnych twarzy ani stworków**: nic, co wygląda jak postać, zwierzę albo buzia ułożona z narządów czy przedmiotów, także przypadkiem. Zwykły rysunek anatomiczny jest w porządku.
- Żadnych nazwisk osób (eponimy anatomiczne z Bochenka są w porządku). Żadnych lat ani dat.
- Repozytorium jest **publiczne**: nie trafiają do niego skany, tekst książki, obrazy z książki, zrzuty stron książki ani dane osobowe. Trafiają: własny kod, własne dane, własne rysunki, modele na otwartej licencji (z zapisaną licencją i źródłem).
- Istniejące atlasy są na żywej stronie. **Nie zmieniaj** ich plików (`serduszkarum/`, `brzuszek/`, `anatomium/`) – wolno z nich czytać i kopiować. Nowy atlas żyje w `nerwowy/atlas/`.
- Nic nie publikujesz i nie wysyłasz na zewnątrz, chyba że Twoje zadanie mówi inaczej.
- Pojedyncze polecenie najwyżej ok. minuty (dłuższe rzeczy w tle, z plikiem dziennika). Zatrzymujesz tylko własne procesy.
- Dysk jest ciasny (ok. 12 GB wolnego dla wszystkich). Katalog roboczy jednej osoby do ok. 1,5 GB; pliki pośrednie kasuj po sobie.
- Zapis: często `git add` własnych plików, commit, `git push -u origin claude/zen-hawking-d99r94` (maszyna jest tymczasowa – co nie jest wypchnięte, może zniknąć). Nie robisz pull requestów. W commitach nie wpisujesz nazw modeli poza stopką wymaganą przez Twoją sesję.

## Gdzie co jest

- `R = /home/user/first-thing` (repozytorium), `S = /tmp/claude-0/s/560123589124/scratchpad` (katalog roboczy, tymczasowy).
- Nowy atlas: `R/nerwowy/atlas/` (kod, dane, narzędzia). Ciężkie pliki pośrednie: `S/nerw/atlas/<twoja-nazwa>/`.
- Dziennik wspólny: `R/nerwowy/atlas/STAN.md` – dopisz jeden wiersz, gdy zaczynasz, i jeden, gdy kończysz (co zrobione, gdzie).
- Bochenek, tekst strona po stronie: `S/nerw/zrodla/tekst/osr_sNNN.txt` (ośrodkowy) i `obw_sNNN.txt` (obwodowy i zmysły); czytnik: `python3 S/nerw/czyt.py osr 55 60`. Obrazy stron `S/nerw/zrodla/strony/` oglądaj tylko wtedy, gdy trzeba zobaczyć rycinę.
- Nazwy działu: `R/nerwowy/data/lacina.json` (14 „światów”, 69 zestawów, 2337 nazw ze stronami).
- Dotychczasowe atlasy 3D: `R/serduszkarum/atlas3d/` (opis `PLAN.md`, dziennik `STAN.md`, decyzje `USTALENIA.md`, zlecenia `BRIEF_*.md`); działający silnik i dane: `S/t3d/` (`silnik/`, `cialo/`, `baza/` – tylko do czytania i kopiowania).
- Skrót decyzji właściciela o atlasach: `R/nerwowy/atlas/USTALENIA_SKROT.md` (gdy powstanie).
- Wizja i wzorzec wyglądu: `R/nerwowy/atlas/WIZJA.md` (gdy powstanie) – obowiązuje wszystkich.
- Narzędzia: Chromium z Playwright (`require('playwright')`), Blender jako moduł Pythona w `S/nerw/strona_final_rob/pip/venv/bin/python` (`import bpy`).

## Jak sprawdzasz własną pracę

- **Patrzysz na to, co zrobiłeś.** Zrzuty ekranu: tablet poziomo 1280×800 i pionowo 800×1280, telefon 390×844, komputer 1440×900. Oglądasz je (narzędzie Read) i poprawiasz, aż będą dobre – nie raz, tylko do skutku.
- Anatomię porównujesz z tekstem Bochenka, strona po stronie, i zapisujesz, czego nie dało się potwierdzić.
- Na tablecie i telefonie sprawdzasz też płynność i dotyk (obrót, zbliżenie dwoma palcami, wybór).
- Piszesz wprost, czego nie sprawdziłeś (prawdziwych urządzeń stąd sprawdzić się nie da).

## Raport na koniec

Krótko, zwykłym polskim, bez żargonu: co zobaczy użytkownik; co sprawdzone i jak; czego nie sprawdzono; co poszło inaczej niż w zleceniu; gdzie leżą pliki; identyfikatory commitów. Najważniejsze na początku.
