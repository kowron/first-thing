# Zlecenie: odpowiedzi do pytań z bazy („Wiaderko”) – {CZESC}

Student medycyny (Polska, I rok, anatomia z podręcznika Bochenka) dostał listę pytań, które padają na zaliczeniach ustnych. Piszesz do każdego pytania odpowiedź-fiszkę opartą BEZPOŚREDNIO na tekście Bochenka. Student będzie się z tego uczył do egzaminu, więc błąd merytoryczny jest dużo gorszy niż brak punktu. Nikt po Tobie tego nie poprawi.

S = `/tmp/claude-0/-home-user-first-thing/28cfb462-898a-5a47-9987-4e8b1adeccaa/scratchpad`

## Pytania
Plik `S/up/p17_21.txt` (wyciąg z PDF-a): dział „{DZIAL}” – {N} pytań z liczbą wystąpień („ILE RAZY”). Zrób WSZYSTKIE, w tej samej kolejności i z tytułami w brzmieniu z listy (bez numeru; kolumnę „GDZIE” pomiń). Nie dodawaj własnych pytań.

## Źródła (tylko te)
{ZRODLA}
- Naczynia (pytania o unaczynienie, zespolenia, gałęzie tętnic, żyłę wrotną): Bochenek t. V (układ naczyniowy), OCR `S/ocr_nacz/N.txt`; pomocnik: `python3 -I S/krw/work_odd_note/boch.py A B [słowo…]` wypisuje strony książki A–B (opcjonalnie tylko akapity ze słowami). Używaj go, gdy tom narządowy podaje naczynia zbyt skrótowo.
- Zgodność nazw: `S/brz/data/lacina.json` (pary polska–łacińska–angielska już sprawdzone w Bochenku). Jeśli struktura tam jest, używaj dokładnie tych nazw.
- FIPAT (angielski): `S/fipat/work/ta2_rows.json` (pola `la`, `uk`).
- Wzór formatu i stylu: `/home/user/first-thing/serduszkarum/data/bazum_src.md` (poprzednia strona; przeczytaj nagłówek i 6–8 różnych odpowiedzi, w tym jedną z `{drzewko}`), opis formatu: `/home/user/first-thing/HANDOFF_serduszkarum.md` p. 3.
Nie korzystaj z niczego innego (żadnej wiedzy spoza tych tekstów, żadnych innych plików z odpowiedziami; w `S/krw/` są pliki `baza.txt` i PDF-y bazy z cudzymi odpowiedziami – nie otwieraj ich).

## Zasady merytoryczne (twarde)
1. **Tylko Bochenek, bezpośrednio z tekstu.** Każdy punkt odpowiedzi musi mieć pokrycie w przeczytanym przez Ciebie fragmencie. Nie uzupełniaj z pamięci, nie poprawiaj Bochenka, nie dodawaj informacji klinicznych spoza tekstu. Skany to stare wydania (t. III 1955, t. IV 1958) – nazwy bywają dawne; zostaw je tak, jak są w `lacina.json` / w skanie.
2. **Nie wymyślaj polskich nazw.** Łacina tak, jak u Bochenka, w pisowni współczesnej (konwencja jak w `lacina.json`; w odpowiedziach skróty `m.`, `lig.`, `a.`, `v.`, `n.` są dozwolone tak jak we wzorze). OCR myli litery w łacinie – wątpliwe formy sprawdź na skanie ({PDF}; `pdftoppm -r 150 -f N -l N -png`).
3. **Zakres = to, o co pyta pytanie.** Fiszka, nie notatka, ale ma pokryć cały zakres pytania (pytanie z 5 stron u Bochenka nie może mieć 6 zdań; pytanie o jedną rzecz nie potrzebuje 40 punktów). Tytuł z nawiasem „(także: …)” albo kilkoma członami = odpowiedz na wszystkie człony, każdy w osobnej sekcji `##`.
4. **Pomijaj:** zmienności i odmiany (zawsze), unerwienie (chyba że pytanie wprost o nie pyta), dane czysto topograficzne i sąsiedztwo (chyba że pytanie pyta o położenie / ograniczenia / granice / sąsiedztwo), rozwój i histologię (chyba że pytanie wprost o nie pyta – np. „jak powstają”, „rozwój”, „nefron”, „ciałko nerkowe”, „mikrokosmki”, „wyspy trzustki”). Przyczepy mięśni: tylko gdy pytanie jest o mięśnie (wtedy przyczepy i czynność krótko, wg Bochenka).
5. **Gdy pytanie prosi „po łacinie”** – każda wymieniona struktura ma mieć łacinę w `*…*`. Gdy Bochenek nie podaje łaciny dla danej struktury, zostaw samą polską nazwę (nie twórz łaciny sam) i odnotuj w raporcie.
6. **Gdy Bochenek nie odpowiada na pytanie** (np. eponim, którego nie ma w tekście; liczba, której Bochenek nie podaje; określenie z bazy, którego nie da się znaleźć): przeszukaj tekst porządnie (różne słowa kluczowe, także tom naczyniowy). Jeśli jest odpowiedź częściowa – napisz ją i dodaj linię `note:` z jednym zdaniem, czego w Bochenku (w skanie) nie ma. Jeśli nie ma nic – zostaw pytanie z samą linią `note: W skanie Bochenka nie znalazłem odpowiedzi na to pytanie.` i jednym punktem wskazującym najbliższy fragment (jeśli jest). Nigdy nie wypełniaj luki wiedzą własną.
7. Liczby, poziomy kręgów, wymiary – dokładnie jak w tekście; gdy OCR jest nieczytelny, sprawdź na skanie, a jeśli dalej niepewne – pomiń tę liczbę.

## Format (plik `S/brz/work/bazum_{ID}.md`)
```
=== id-pytania            (krótki, małe litery ASCII i myślniki, unikalny; prefiks {ID}- nie jest potrzebny)
t: Tytuł pytania w brzmieniu z listy
cat: {KATEGORIE_KROTKO}
pri: 3 | 2 | 1 | 0        (ILE RAZY: 5 i więcej → 3; 3–4 → 2; 2 → 1; 1 → 0)
grp: W bazie: N×
read: 222–231 | Żołądek – części, ściana       (strony KSIĄŻKI i krótka etykieta; 1–3 linie; dla tomu naczyniowego dopisz w etykiecie „t. V”)
note: …                    (tylko w sytuacji z zasady 6)
## Nagłówek sekcji | s. 223–224
1. **Hasło** – treść punktu
   - podpunkt (3 spacje wcięcia na poziom)
2. **Kolejne hasło** (*nomen latinum*) – …
```
- Sekcja z klasyfikacją/podziałem może być drzewkiem: nagłówek zakończony ` {drzewko}`, a pod nim zagnieżdżona lista „- ” (węzeł = „nazwa – podpis”, `**pogrubiona**` nazwa = węzeł grupy); zobacz we wzorze pytanie o mięśnie krtani. Używaj tam, gdzie pytanie jest o podział (np. mięśnie, części, gałęzie tętnicy).
- Tabel nie ma: zestawienia typu „A a B” lub „tabelka” rób jako punkty z podpunktami (jedna warstwa/cecha = jeden punkt, w nim obie strony porównania).
- Łacina zawsze w `*…*`; nic innego kursywą. Bez emoji, bez żartów, bez zwrotów do czytelnika.
- Kategorie (`cat:`): {KATEGORIE}

## Angielski
Każdy termin łaciński użyty w odpowiedziach musi mieć angielski odpowiednik. Sprawdź, czy jest w `S/brz/data/en_terms.json` (klucz = łacina małymi literami, tak jak w notatce; zobacz, jak wyglądają klucze ze skrótami i z „s.”) albo w `lacina.json`. Brakujące zapisz do `S/brz/work/en_add_{ID}.json` jako płaski obiekt `{"termin łaciński": "English term"}` – angielski wyłącznie z FIPAT; gdy FIPAT nie ma terminu: własne tłumaczenie z prefiksem `~`. Jeżeli w danym pytaniu termin z `en_terms.json` ma zły sens (np. „facies diaphragmatica” = serce), dodaj w pytaniu linię `en: termin = English` (nadpisanie dla jednego pytania). NIE edytuj `en_terms.json` ani `lacina.json`.

## Kontrola
- Sprawdzenie formatu: skopiuj `S/brz/data` do własnego katalogu roboczego `S/brz/work/{ID}_chk/data`, dopisz tam swoje pytania do `bazum_src.md` (nagłówek z `@cat`/`@sys` zostaw; jeśli Twoich kategorii tam nie ma, dopisz linie `@cat id | Nazwa | kolor` z kolorem z zestawu m,t,k,p,s,w i dodaj je do odpowiedniej linii `@sys`), scal swój `en_add` z kopią `en_terms.json` i zbuduj: `cd S/brz && python3 -I tools/build_site.py --data work/{ID}_chk/data --out work/{ID}_chk/site` (sprawdź w `--help`, jak nazywa się opcja katalogu danych). Cel: brak błędów, „Latin terms in Bazum without English: 0”, brak nowych ostrzeżeń.
- Drugi przebieg merytoryczny: przeczytaj każdą odpowiedź jeszcze raz obok tekstu źródłowego i usuń lub popraw wszystko, czego w tekście nie ma. Sprawdź liczbę pytań ({N}) i zgodność tytułów, `pri`, `grp` z listą.
- Raport `S/brz/work/bazum_{ID}_raport.md`: lista pytań z linią `note:` (czego brakuje w Bochenku), miejsca nieczytelne w OCR/skanie, terminy bez łaciny mimo „po łacinie”, nazwy stare (wydanie), własne tłumaczenia `~`, wszystko, czego nie udało się sprawdzić.

Uwagi techniczne: Python z `-I`; jeśli powłoka odrzuci polecenie z długą wstawką kodu (heredoc), zapisz skrypt narzędziem Write i uruchom go. Nie używaj gita, niczego nie wysyłaj na zewnątrz, nie zmieniaj plików poza `S/brz/work/`. Równolegle drugi agent robi to samo dla drugiego układu (pliki `bazum_{INNY}*`, `en_add_{INNY}.json`, katalog `{INNY}_chk`) – nie ruszaj ich. Pracuj partiami (np. po 8–10 pytań: przeczytaj źródło → napisz → zapisz do pliku), żeby nie trzymać wszystkiego w pamięci. Na koniec odpowiedz krótko: liczba pytań, ile z `note:`, wynik buildu, najważniejsze wątpliwości.
