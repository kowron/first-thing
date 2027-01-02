# Zlecenie: nazwy łacińskie do działu „Układ nerwowy” (zakładka Łacina)

## O co chodzi
„Ciałko” to strona do nauki anatomii dla studentów I roku medycyny. W każdym dziale jest zakładka **Łacina**: listy „nazwa polska – nazwa łacińska” pogrupowane w „saszetki”, z których student uczy się mianownictwa przed zaliczeniem ustnym. Powstaje dział **Układ nerwowy** (ośrodkowy, obwodowy, narządy zmysłów). Pięciu wykonawców równolegle wypisuje nazwy, każdy ze swojego zakresu stron; potem ktoś inny to scali i sprawdzi. Ty robisz JEDEN zakres, podany w poleceniu.

## Źródło (jedyne): Bochenek, „Anatomia człowieka”
- tom IV, układ nerwowy ośrodkowy – skrót `osr`, strony drukowane 1–477;
- tom V, układ nerwowy obwodowy, autonomiczny, powłoka wspólna, narządy zmysłów – skrót `obw`, strony drukowane 1–577.

Tekst po rozpoznaniu pisma: `/tmp/claude-0/s/560123589124/scratchpad/nerw/zrodla/tekst/{osr,obw}_sNNN.txt` (NNN = numer strony drukowanej). Wygodne czytanie kilku stron naraz: `python3 /tmp/claude-0/s/560123589124/scratchpad/nerw/czyt.py osr 55 60`. Obrazy stron: `/tmp/claude-0/s/560123589124/scratchpad/nerw/zrodla/strony/{osr,obw}_sNNN.png` – oglądaj tylko w razie wątpliwości (obrazy są kilka razy droższe od tekstu).

Co wiadomo o jakości tekstu: tekst ciągły jest dobry; podpisy rycin i tabele bywają pomieszane; na części lewych stron tomu IV ucięte są pierwsze litery wierszy; zdarzają się pomylone litery w łacinie (np. `l`/`I`, `rn`/`m`, brak dywizu). Nazwa łacińska stoi w książce zwykle w nawiasie zaraz po nazwie polskiej, np. „bruzda środkowa (sulcus centralis)”. Możesz najpierw wyłuskać skryptem kandydatów (nawiasy z łaciną) ze swoich stron, a potem czytać tekst, żeby dobrać nazwy polskie, kolejność i poprawić błędy rozpoznania.

## Co wypisujesz
Wzór szczegółowości to gotowe działy: `/home/user/first-thing/brzuszek/data/lacina.json` i `/home/user/first-thing/serduszkarum/data/lacina.json` (obejrzyj dwie–trzy saszetki). Tam z kilkuset stron Bochenka wybrano ok. 700–900 nazw na dział: to, co student ma umieć nazwać po łacinie.
- **Bierzesz:** struktury anatomiczne nazwane w tekście głównym: części, powierzchnie, brzegi, bruzdy, zakręty, płaty, jądra, pasma i drogi, komory i ich części, nerwy i ich gałęzie, zwoje, sploty, opony i ich przestrzenie, naczynia opisane w tych tomach, części oka i ucha itd.
- **Na pewno bierzesz** wszystko, o co pyta baza egzaminatora i co trzeba nazwać w odpowiedzi: `/tmp/claude-0/s/560123589124/scratchpad/nerw/baza/nerwowy.md` (pytania z liczbą wystąpień). Przejrzyj pytania ze swojego zakresu, zanim zaczniesz.
- **Nerwy i ich gałęzie** (rdzeniowe, sploty, czaszkowe, autonomiczne): komplet nazwanych gałęzi z tekstu głównego, bo to materiał typowo „do wymienienia”.
- **Pomijasz:** budowę mikroskopową i nazwy komórek, rozwój, odmiany, anatomię porównawczą, uwagi kliniczne, drobny druk i nazwy podane tylko w podpisach rycin; nazwy ogólne spoza układu nerwowego (kości, mięśnie, naczynia opisane w innych tomach), chyba że są częścią opisu przebiegu nerwu i mają tu własne miejsce (np. otwory czaszki, przez które przechodzą nerwy – tak).
- Nazwy mięśni unerwianych przez nerw NIE są pozycjami (to nie mianownictwo układu nerwowego).

## Jak zapisujesz nazwę
- `pl` – nazwa polska jak w Bochenku, małą literą, w mianowniku, bez skrótów (pisz „nerw”, „tętnica”, „gałąź”, „jądro”, nie „n.”, „t.”, „g.”, „j.”).
- `la` – nazwa łacińska **dokładnie jak w Bochenku** (pisownia książki), małą literą, bez skrótów (rozwiń „n.” → „nervus”, „nn.” → „nervi”, „r.” → „ramus”, „rr.” → „rami”, „ggl.” → „ganglion”, „nucl.” → „nucleus” itd.). Błędy rozpoznania pisma poprawiasz; własnych nazw nie tworzysz. Jeśli Bochenek podaje dwie nazwy łacińskie, pierwsza idzie do `la`, pozostałe do `sla`.
- `sla` (opcjonalnie) – lista innych form łacińskich, które uznajemy przy wpisywaniu: synonimy z książki oraz forma skrócona, gdy pełna ma dookreślenie (np. `la`: „sulcus medianus posterior medullae spinalis”, `sla`: [„sulcus medianus posterior”]).
- `spl` (opcjonalnie) – inne polskie nazwy z książki.
- `tom` (`osr` / `obw`) i `s` (numer strony drukowanej, na której nazwa jest podana) – obowiązkowo, do kontroli.
- Liczba mnoga tylko tam, gdzie książka nazywa strukturę w liczbie mnogiej (np. „nerwy nadobojczykowe – nervi supraclaviculares”).
- Jedna struktura = jedna pozycja w całym Twoim zakresie (bez powtórek między saszetkami). Jeśli ta sama polska nazwa oznacza różne struktury, dookreśl ją (np. „bruzda pośrodkowa tylna rdzenia kręgowego”).
- Nazw angielskich teraz NIE dodajesz (zrobi to osobny etap).

## Saszetki i światy
- **Saszetka** to 25–65 nazw na jeden temat, w kolejności opisu w książce (od ogółu do szczegółu). Mniejsze tematy łączysz z sąsiednim. Każda ma: `id` (małe litery i dywizy, bez polskich znaków, zaczyna się od identyfikatora świata), `name` (krótka polska nazwa tematu), `src` (np. „Bochenek, t. IV, s. 55–70”), `swiat`, `items`.
- **Światy** (większe grupy) są ustalone – używaj tych identyfikatorów:

| `swiat` | nazwa | część działu | strony |
|---|---|---|---|
| `rdzen` | Rdzeń kręgowy (z pojęciami ogólnymi ze wstępu) | ośrodkowy | t. IV, 1–133 |
| `pien` | Pień mózgu: rdzeń przedłużony, most, śródmózgowie | ośrodkowy | t. IV, 134–189 i 230–258 |
| `mozdzek` | Móżdżek | ośrodkowy | t. IV, 190–229 |
| `miedzymozgowie` | Międzymózgowie | ośrodkowy | t. IV, 259–299 |
| `kresomozgowie` | Kresomózgowie | ośrodkowy | t. IV, 300–400 |
| `drogi-opony` | Drogi nerwowe, naczynia i opony | ośrodkowy | t. IV, 401–477 |
| `rdzeniowe` | Nerwy rdzeniowe, splot szyjny i ramienny | obwodowy | t. V, 1–94 |
| `ledzwiowo-krzyzowy` | Splot lędźwiowo-krzyżowy | obwodowy | t. V, 95–160 |
| `czaszkowe` | Nerwy czaszkowe | obwodowy | t. V, 161–247 |
| `autonomiczny` | Układ autonomiczny | obwodowy | t. V, 248–301 |
| `skora` | Powłoka wspólna | narządy zmysłów | t. V, 302–360 |
| `smak-wech` | Narządy zmysłów ogólnie, smak i węch | narządy zmysłów | t. V, 361–379 |
| `ucho` | Narząd przedsionkowo-ślimakowy | narządy zmysłów | t. V, 380–506 |
| `oko` | Narząd wzroku | narządy zmysłów | t. V, 507–577 |

Granice stron są przybliżone (początki rozdziałów): sprawdź w tekście, gdzie rozdział naprawdę się zaczyna i kończy, i trzymaj się rozdziałów. Jeśli nagłówek rozdziału wypada stronę przed Twoim zakresem albo za nim, bierzesz cały rozdział przypisany do Twoich światów.

## Co oddajesz
Plik `/tmp/claude-0/s/560123589124/scratchpad/nerw/lacina/czesc_K.json` (K = numer Twojego zakresu):
```json
{"zakres": "t. IV, s. 1–229",
 "sections": [
   {"swiat": "rdzen", "id": "rdzen-budowa-zewnetrzna", "name": "Rdzeń kręgowy – budowa zewnętrzna", "src": "Bochenek, t. IV, s. 55–70",
    "items": [{"pl": "rdzeń kręgowy", "la": "medulla spinalis", "tom": "osr", "s": 55}]}
 ],
 "uwagi": ["krótkie zdania o miejscach wątpliwych, np. nazwa nieczytelna w tekście i na obrazie"]}
```
Zapisuj plik na bieżąco, saszetka po saszetce (praca jest długa; kontekst może się skrócić – wtedy wróć do pliku i do swojej listy zrobionych stron).

## Kontrola przed oddaniem (obowiązkowa)
1. Skrypt: dla każdej pozycji sprawdź, czy `la` (albo jej forma skrócona z książki) występuje w tekście strony `s` lub sąsiedniej, po ujednoliceniu (małe litery, bez dywizów i przeniesień wierszy). Każdą pozycję, która nie przechodzi, wyjaśnij: obejrzyj obraz strony i popraw nazwę albo numer strony. W raporcie podaj liczby: ile przeszło od razu, ile poprawiłeś po obejrzeniu obrazu, ile zostało niepewnych (te wpisz do `uwagi`).
2. Żadnych powtórek `pl` ani `la` w Twoim pliku; każda saszetka ma 25–65 nazw; plik jest poprawnym JSON-em.
3. Przejrzyj pytania bazy ze swojego zakresu jeszcze raz: czy każda struktura z pytania jest na liście.

## Ograniczenia
Nic nie zapisujesz w `/home/user/first-thing` (repozytorium jest publiczne; tekst i obrazy książki nie mogą tam trafić) i nic nie publikujesz. Piszesz tylko swój plik `czesc_K.json` i ewentualne pomocnicze skrypty w `/tmp/claude-0/s/560123589124/scratchpad/nerw/lacina/rob_K/`. Bez własnych podagentów. Polecenia do ok. minuty.

## Raport (po polsku, do 8 wierszy)
Ile saszetek i nazw w każdym świecie; wyniki kontroli (trzy liczby z punktu 1); czego świadomie nie brałeś; miejsca niepewne; pełna ścieżka do pliku.
