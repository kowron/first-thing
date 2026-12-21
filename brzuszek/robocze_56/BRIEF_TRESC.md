# Rewizja treści „Brzuszka” – zlecenie wspólne

> **PAUZA – koordynator, 21.12, wieczór.** Właściciel strony prosi, żeby na razie nie zaczynać nowych zadań (oszczędza limit 5-godzinny). Jeśli czytasz to na POCZĄTKU swojej pracy, czyli nie otworzyłeś jeszcze żadnej strony książki: nie czytaj dalej, nie otwieraj stron, niczego nie zmieniaj – od razu zwróć raport z `podsumowanie: "PAUZA"`, `przeczytane_strony: "0"`, pustymi listami i `format_ok: true`. Twoje zadanie ruszy w następnej serii. Kto jest już w trakcie pracy, kończy ją normalnie, w całości.

W = /tmp/claude-0/s/560123589124/scratchpad/brz56

## O co chodzi
„Brzuszek” to polska strona do nauki anatomii (układ pokarmowy i moczowo-płciowy) dla studentów I roku medycyny. Prowadzący egzaminuje ściśle z podręcznika Bochenka.
- **Notatki** (23 rozdziały, `W/data/notatka/*.md`) – podręcznik prozą. Wiele osób uczy się z nich ZAMIAST z książki.
- **„Wiaderko”** (115 pytań z bazy zaliczeniowej, `W/odp/CXX.md`) – odpowiedzi w punktach, których studenci uczą się na pamięć i mówią je na egzaminie ustnym.

Treść napisał słabszy model, i to głównie z tekstu rozpoznanego maszynowo, w którym były poucinane końce wierszy i przekręcone słowa. Ty masz prawdziwe strony książki jako czytelne obrazy. Autor strony prosi o pełną rewizję przez mocniejszy model: ma być **bezbłędnie, kompletnie i jasno**. Jeden fałszywy szczegół kosztuje studenta punkty, więc dokładność jest ważniejsza niż tempo.

## Źródła
- **Strony Bochenka jako obrazy:** `W/zrodla/strony/t3_s222.png` (tom_sSTRONA; t3 = układ trawienny, wyd. 1955; t4 = moczowo-płciowy, wyd. 1958; t5 = naczynia). Czytaj je narzędziem Read, po kilka naraz (równolegle). Numer w nazwie = numer strony w książce. W t. III brakuje s. 232–233. Tablice/ryciny bez numeru w t. V: `t5_s376a`, `t5_s376b`, `t5_s528a`.
- OCR (`W/zrodla/t3_ocr`, `t4_ocr`, `t5_ocr`, pliki N.txt) służy TYLKO do szukania słów (grep). Nigdy nie opieraj na nim treści – sprawdzaj na obrazie strony.
- Nazwy użyte w zakładce Łacina: `W/data/lacina.json` (pary polska–łacińska). Pisownia łaciny w tekście ma być z nią zgodna.
- Twój zakres (rozdziały, pytania, strony) i nowe pytania do napisania: `W/tools/paczki.py`, Twoja paczka CXX.

## Zasady merytoryczne (twarde)
1. **Tylko Bochenek, wprost z przeczytanej strony.** Nic z pamięci, z atlasów, z internetu, z nowszej wiedzy. Błędów i poglądów Bochenka nie poprawiaj. Jeśli czegoś nie ma w książce, nie ma tego na stronie.
2. **Pomijaj zawsze:** zmienności i odmiany, unerwienie, układ chłonny, histologię i cytologię, rozwój – chyba że pyta o to pytanie z bazy. (W odpowiedziach, w których krótka linijka o chłonce już jest, może zostać.) Nerwów i węzłów nie dopisuj, jako samo sąsiedztwo mogą zostać. Drobny druk Bochenka bierz tylko wtedy, gdy naprawdę coś wyjaśnia (w notatkach jako „- ~ …”).
3. **Nie wymyślaj polskich nazw.** Używaj nazw Bochenka. Łacina tak, jak podaje Bochenek, w pisowni współczesnej (peritoneum, nie peritonaeum), zgodnie z `lacina.json`.
4. **Naczynia:** nazwa z t. V, a przy pierwszym użyciu w nawiasie stara nazwa z t. III, jeśli jest inna (np. „tętnica twarzowa, w t. III: szczękowa zewnętrzna”). Ustalone pary: t. szczękowa zewnętrzna = twarzowa; t. szczękowa wewnętrzna = szczękowa; ż. wieńcowa żołądka = ż. żołądkowa lewa; ż. odźwiernikowa = ż. żołądkowa prawa; t./ż. podbrzuszna = biodrowa wewnętrzna; t. trzewna = pień trzewny.
5. **Własnymi słowami.** Nie przepisuj całych zdań książki (prawa autorskie); fakty te same, zdania Twoje.
6. Uwagi ustalone wcześniej z autorem strony – nie cofać: dno jamy ustnej: przepona = mm. żuchwowo-gnykowe, od dołu wzmacniają ją przednie brzuśce mm. dwubrzuścowych, od góry mm. bródkowo-gnykowe i język; tętnica krezkowa górna: jelito ślepe, okrężnica wstępująca i prawe 2/3 poprzecznej, dolna: lewa 1/3 poprzecznej, reszta okrężnicy i większość odbytnicy; cewka męska i żeńska są w rozdziale „Drogi moczowe”.

## Co poprawiać (w tej kolejności)
1. **Błędy rzeczowe** – wszystko, co nie zgadza się ze stroną książki: liczby, strony ciała, kolejność, skąd i dokąd, co z czym się łączy, nazwy.
2. **Braki** – rzeczy, które Bochenek opisuje zwykłym drukiem i o które prowadzący może zapytać, a których w notatce nie ma. Każde pytanie z bazy musi mieć pełne pokrycie w rozdziale. W odpowiedzi: wszystko, czego wymaga pytanie, i nic spoza jego zakresu.
3. **Niejednoznaczności i skróty myślowe** – zawsze ma być jasne: co, względem czego, po której stronie, skąd dokąd. Żadnych zdań, które da się zrozumieć na dwa sposoby, żadnych sprzeczności między notatką, odpowiedzią i podpisem ryciny.
4. **Wyjaśnienia „dlaczego”** – tam, gdzie Bochenek podaje przyczynę, mechanizm albo znaczenie, a tekst tylko stwierdza fakt, dopisz brakujące ogniwo. To różni podręcznik od wyliczanki.
5. **Układ odpowiedzi** – od określenia i podziału do szczegółów, w kolejności, w jakiej mówi się to na egzaminie; jeden punkt = jedna myśl, zaczyna się od hasła. Student ma móc odtworzyć szkielet z samych haseł.
6. **Polszczyzna** – naturalna, zwięzła, precyzyjna. Usuń zwroty typu „mój skan”, „w moim skanie”, „wpisz swoje w dopisku”, „weź ze swojego wydania” (w Wiaderku nie ma dopisków). Zamiast tego w `note:` rzeczowo: „Bochenek (wyd. 1955) nie podaje …”.

**Nie zmieniaj dla samej zmiany.** Dobre akapity zostaw dokładnie tak, jak są. Studenci mają do akapitów przypięte własne odręczne dopiski: przy akapicie niezmienionym zostają na miejscu, przy poprawionym przeniesiemy je automatycznie, ale tylko wtedy, gdy akapit nadal jest rozpoznawalny. Dlatego: nie zlewaj i nie przestawiaj akapitów bez potrzeby; nowe treści dodawaj jako nowe akapity/punkty albo dopisuj do istniejących. Nagłówków `##` i `###` nie zmieniaj, chyba że są błędne (zakres stron w nawiasie poprawiaj śmiało). Odpowiedzi w Wiaderku możesz układać swobodniej – tam nie ma dopisków.

## Czego nie ruszać
- Linie `@fig …` zostają na miejscu (ryciny robi kto inny); podpis popraw tylko, gdy jest merytorycznie zły.
- W 10 pytaniach (części płciowe) są żarty – punkty zaczynające się od „- ” wymienione w `/home/user/first-thing/brzuszek/wiaderko/zarty.json`. Autor strony ich chce: zostają co do słowa, przy tym samym punkcie, co teraz.
- Metryczka pytania z bazy: `=== id`, `t:`, `cat:`, `pri:`, `grp:` bez zmian. Linie `read:` (strony) i `note:` poprawiaj.
- Pliki innych paczek, `lacina.json`, `en_terms.json`, ryciny, narzędzia. Nie używaj gita. Nic nie publikuj. Nie zapisuj nigdzie skanów ani tekstu OCR.

## Format
**Notatki:** akapity to zwykłe linie (pusta linia kończy akapit); `## Tytuł (s. 12–20)`, `### podtytuł`; `**termin** (*łacina*)`; punkty `- `; drobny druk `- ~ `; tabele `| a | b |` (2–5 kolumn, pierwszy wiersz = nagłówek); ramki `>! ` (Zapamiętaj), `>? ` (Dlaczego tak?), `>> ` (W skrócie – streszczenie na końcu rozdziału, popraw je, jeśli zmieniła się treść).
**Odpowiedzi:**
```
=== id
t: Tytuł
cat: …        pri: …        grp: …      (osobne linie, jak w istniejących)
read: 222–224 | krótka etykieta        (1–4 linie; dla t. V dopisz w etykiecie „– t. V”)
note: …                                 (tylko gdy Bochenek nie odpowiada na część pytania)
## Nagłówek sekcji | s. 223–224
1. **Hasło** (*nomen latinum*) – treść
   - podpunkt (3 spacje na poziom)
```
Podział/klasyfikację można dać jako drzewko: nagłówek kończy się ` {drzewko}`, pod nim zagnieżdżone „- ” (zob. `miesnie-jezyka`, `drogi-zolciowe-zewnatrz`). W nagłówku po `|` tylko strony; „(t. V)” przed kreską. Łacina zawsze w `*…*`, nic innego kursywą. Bez emoji.

## Nowe pytania analogiczne
Autor strony chce ok. 20% dodatkowych pytań oznaczonych jako „analogiczne”: nie padły w bazie, ale są odpowiednikiem pytań, które padały. Twoje są w `paczki.py`, słownik `N` (id, tytuł, cat, do czego analogiczne). Napisz je na końcu `W/odp/CXX.md` w tym samym formacie i jakości co najlepsze odpowiedzi z bazy, z metryczką:
```
=== a-…
t: (tytuł z planu; możesz go doprecyzować, jeśli książka układa temat inaczej)
cat: (z planu)
pri: 0
grp: Analogiczne do: „Tytuł pytania z bazy” (N×)
```
Odpowiedź ma pokrywać cały temat tak, jak opisuje go Bochenek, ale nie powtarzać w całości innego pytania z tej samej paczki. Jeśli okaże się, że Bochenek pisze o tym za mało na samodzielne pytanie, zaproponuj lepszy temat z tych samych stron i zgłoś to w raporcie (id zostaw z planu).

## Praca
1. Przeczytaj obrazami WSZYSTKIE strony swojego zakresu (także podpisy pod rycinami Bochenka – często rozstrzygają o położeniu). Dopiero potem otwórz notatkę i odpowiedzi.
2. Idź przez notatkę zdanie po zdaniu, potem przez odpowiedzi punkt po punkcie, i każde porównaj ze stroną. Wątpliwość = wróć do strony.
3. Poprawiaj pliki od razu (Edit). Pisz nowe pytania.
4. Uruchom `cd W && python3 tools/sprawdz.py CXX` – ma być „FORMAT OK”. Brakującą angielszczyzną się nie zajmuj.
5. Na koniec przeczytaj swoją paczkę jeszcze raz w całości, jak student, który widzi ją pierwszy raz: czy wszystko jasne, czy nic się nie kłóci, czy odpowiedź da się powiedzieć na głos.
