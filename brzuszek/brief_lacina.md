# Zlecenie: słownictwo „Łacina” do strony Brzuszek (część: {CZESC})

Pracujesz dla studenta medycyny (Polska), który uczy się anatomii z podręcznika Bochenka. Budujesz listę nazw anatomicznych do zakładki „Łacina” (ćwiczenie: polska nazwa → łacińska, opcjonalnie angielska). Odpowiadasz za CAŁĄ łacinę i angielski; nikt po Tobie tego nie poprawi, więc dokładność jest ważniejsza niż szybkość.

Katalogi (S = `/tmp/claude-0/-home-user-first-thing/28cfb462-898a-5a47-9987-4e8b1adeccaa/scratchpad`):
- Źródło tekstu: {ZRODLO}
- FIPAT (jedyne źródło angielskiego): `S/fipat/work/ta2_rows.json` (pola `la`, `uk`).
- Wzór formatu i konwencji: `S/krw/data/lacina.json` (poprzednia strona; zobacz, jak wyglądają `worlds → sections → items {pl, la, en, spl?, sla?, sen?}`, pole `src`, długość sekcji) oraz `/home/user/first-thing/HANDOFF_serduszkarum.md` (rozdz. 3 i 4).
- Wynik zapisz do `S/brz/work/lacina_{ID}.json` (NIE do `S/brz/data/lacina.json` – scalę to sam) w formacie: `{"worlds":[{"id","name","sections":[{"id","name","src":"Bochenek, t. …, s. X–Y","items":[{"pl","la","en"}]}]}]}`.
- Raport: `S/brz/work/lacina_{ID}_raport.md`.

## Zasady (twarde)
1. **Tylko Bochenek.** Każda para (nazwa polska, nazwa łacińska) musi stać w tekście źródłowym – obie formy. Nie wymyślaj polskich nazw i nie tłumacz łaciny na polski samodzielnie. Jeśli Bochenek podaje tylko łacinę albo tylko polską nazwę, pozycji nie ma (wypisz takie w raporcie w osobnej liście „bez pary”).
2. **Łacina tak, jak podaje Bochenek, w pisowni współczesnej.** Skan to stare wydanie (t. III z 1955 r.) i OCR robi błędy w łacinie (np. „peritonaeum parielale”, „hepało-duodenale”, „Pyłorus”). Każdą nazwę łacińską sprawdź: (a) popraw oczywiste błędy OCR, w razie wątpliwości obejrzyj skan strony (PDF: {PDF}; renderuj stronę `pdftoppm -r 150 -f N -l N -png`), (b) uwspółcześnij samą pisownię (np. peritonaeum → peritoneum; rozwinięcie skrótów „lig.”, „m.”, „a.”, „v.” do pełnych słów tak jak w `S/krw/data/lacina.json`), (c) nie zamieniaj terminu Bochenka na inny termin z nowszego mianownictwa – jeżeli stara nazwa różni się od dzisiejszej czymś więcej niż pisownią (np. „lymphonodi gastrici superiores”, „a. coeliaca”, „v. coronaria ventriculi”, „lien”), zostaw nazwę Bochenka i wypisz ją w raporcie w tabeli „nazwy stare” razem z dzisiejszym odpowiednikiem z FIPAT – decyzję podejmie użytkownik.
3. **Angielski wyłącznie z FIPAT** (`uk`, dopasowanie po `la`; przy braku dokładnego trafienia dopuszczalne dopasowanie po terminie współczesnym tej samej struktury). Gdy FIPAT nie ma terminu: własne tłumaczenie poprzedzone `~`. Nigdy nie zostawiaj pustego `en`.
4. **Pomiń**: zmienności i odmiany, nerwy i sploty nerwowe, histologię i cytologię (nabłonki, komórki, warstwy drobnowidowe), rozwój/embriologię, nazwy czysto kliniczne i eponimy, struktury innych układów wymieniane tylko jako sąsiedztwo. Naczynia danego narządu – tak (krótko: główne tętnice, żyły, węzły chłonne, jeśli mają parę nazw).
5. Każda para `pl|la` tylko raz w całym pliku (klucz postępu). Ta sama struktura nie może wystąpić pod dwiema różnymi polskimi nazwami; synonimy Bochenka („dno albo sklepienie żołądka”, „fundus s. fornix”) – wybierz pierwszą formę, drugą dopisz w polach `spl` / `sla` tak, jak to robi wzór.
6. Mała litera na początku nazw (jak we wzorze), bez kropek, bez nawiasów z komentarzami.

## Podział na światy i sekcje
{PODZIAL}
Sekcje po 8–25 nazw; dłuższy temat podziel na kilka sekcji o jasnych nazwach (np. „Żołądek – części”, „Żołądek – ściana i więzadła”). Kolejność sekcji i pozycji jak w podręczniku.

## Kontrola przed oddaniem
- Skrypt sprawdzający (napisz i uruchom): JSON poprawny; brak duplikatów `pl|la`; brak pustych pól; każda nazwa łacińska i polska występuje w tekście źródłowym (porównanie po normalizacji – małe litery, bez łamania wierszy i dywizów przeniesienia; wypisz i ręcznie wyjaśnij każdy przypadek, którego skrypt nie znalazł); każde `en` bez `~` występuje w FIPAT.
- Drugi, niezależny przegląd całej listy: przeczytaj każdą pozycję jeszcze raz obok zdania z Bochenka, z którego pochodzi.
- Raport: liczba światów/sekcji/pozycji, tabela „nazwy stare”, lista „bez pary”, lista własnych tłumaczeń `~`, strony nieczytelne lub brakujące w skanie, wszystko, czego nie udało się sprawdzić.

Nie zmieniaj żadnych innych plików. Nie używaj gita.
