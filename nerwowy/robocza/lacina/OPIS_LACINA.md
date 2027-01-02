# Zakładka „Łacina” – wersja końcowa

Składanie: `python3 zbuduj.py` → `index.html` (jeden samodzielny plik). W środku są prawdziwe nazwy: 14 światów, 69 saszetek, 2337 nazw.

## Co student może zrobić (zasady ćwiczenia te same co na Ciałku)
- **Wybór:** część działu → świat → jedna albo kilka saszetek. Na początku zaznaczona jest pierwsza nieopanowana; pierwsze stuknięcie w inną ją zastępuje, następne dokładają i odejmują.
- **Szukanie** w całym dziale, po polsku i po łacinie, także w drugich nazwach; z wyniku jedno stuknięcie prowadzi do ćwiczenia tej saszetki.
- **Fiszki:** odwrócenie, „jeszcze nie” / „umiem”, także przesunięciem palca. **Wpisywanie:** „Podpowiedz literę” (taka nazwa jeszcze wróci), „Nie wiem, pokaż”, „Mam dobrze, zalicz”, pokazanie różnic. Oba idą zestawami po 25, po zestawie powtórka pomylonych, aż wszystko będzie dobrze.
- **Naucz się:** rundy po 7, najpierw ABCD, potem wpisywanie; po rundzie podsumowanie; „Przepisuj po błędzie”.
- **Szufladka** (ostatnia pozycja pod światami): lista nazw niezaliczonych za pierwszym razem, ze wszystkich światów; ćwiczy się ją tym samym przyciskiem na dole.
- **Seria** dobrych odpowiedzi (od 3 z rzędu, w „naucz się” od 5) i najdłuższa seria w podsumowaniu.
- **Plansze:** początek, powrót i powtórka znikają same po 1,5 s (albo po dotknięciu, albo gdy zacznie się pisać); między zestawami plansza czeka i daje wybór „Przerwa” / „Zestaw 2 z 3”.
- **Nagroda za saszetkę:** płytka ametystu „umiesz całą saszetkę”, w podsumowaniu płytka z jedną smugą światła i przycisk „Następna: …”.
- **Lista nazw** świata (stuknięcie = „umiem”), dni z rzędu, przerwana sesja, zerowanie. Klucz zapisu: `nerwowy-lacina` (ten sam format co w wersji podstawowej, stary postęp się wczyta).
- Systemowe „wstecz” kończy ćwiczenie, zamiast wychodzić ze strony.

## Z czego składa się zakładka
Z ramy (`styl.css`) użyte są bez zmian: `.szklo`, `.tafla`, `.gora`, `.pasek` z `.czesci` / `.suwak` / `.szukaj` / `.postep` / `.rurka`, `.koralik`, `.przejdz`, `.komplet`, `.znacznik`, zmienne `--ruch`, `--rowek`, `--pod-paskiem`, `--ametyst-szklo`. Kto zmieni je w ramie, zmieni je też tutaj.

| Element | Klasy |
|---|---|
| Światy: koralik napełnia się tyle, ile już umiesz; szufladka | `.lac-swiaty`, `.lac-poziom` (`--p` od 0 do 1), `li.szuf` |
| Tafla świata: z lewej fiolka z ametystem (w miejscu miodu z Bazy), z prawej saszetki | `.lac-swiat`, `.lac-fiolka` (`--a` umiem, `--b` umiem + do powtórki), `.lac-saszetki`, `.lac-saszetka` |
| Kwadrat = wybieranie, kółko = postęp | `.lac-kwadrat`, `.lac-stan` |
| Dolna belka: tryb, ustawienia, start | `.lac-dok`, `.lac-belka`, `.lac-tryby`, `.lac-ust-guzik`, `.lac-info`, `.lac-start`; wysuwany panelik `.lac-ustaw` |
| Okno ćwiczenia; jeden szkielet na całą sesję | `.lac-okno` + `.lac-w-karta` / `-pisanie` / `-abcd` / `-wynik` / `-spis`: `.lac-gora`, `.lac-srodek`, `.lac-form`, `.lac-dol` |
| Sznur koralików: jeden na nazwę, nitka łączy dobre z rzędu; licznik serii | `.lac-sznur` (`i.t` dobrze, `i.n` źle, `i.teraz`), `.lac-seria` |
| Tafla z nazwą, karta na stosie, odpowiedź na tej samej tafli | `.lac-plyta`, `.lac-q`, `.lac-talia`, `.lac-karta`, `.lac-pod`, `.lac-odp` |
| Plansza, komunikat, smuga światła | `.lac-plansza`, `.lac-komunikat`, `.lac-blask` |
| Wyniki, listy nazw | `.lac-suma`, `.lac-blok`, `.lac-wiersze`, `.lac-nazwa` |

- **Kroje:** nazwa łacińska zawsze pochyłym Ysabeau (`lang="la"`), polska prostym.
- **Kolory:** ze zmiennych ramy. Własne: `--lac-blad`, `--lac-blad-tlo` (pomyłka), `--lac-swiatlo` (biel odbicia) i wyliczone z nich `--lac-*` na początku pliku. Miodu zakładka nie używa.
- **Układ:** telefon do 699 px, tablet pionowo od 700, dwie kolumny od 1000; osobna poprawka dla 1000–1179 px (starsze tablety 1024 px).
- **Nagłówek działu:** po wyborze świata, który nie mieści się na ekranie, strona sama przewija się tak, że pasek staje na górze. Rama bez zmian.
- **Klawiatura ekranowa:** okno bierze wysokość z `visualViewport` (poniżej 540 px klasa `.lac-niski`). Pole do pisania jest w oknie cały czas, także przy ABCD (niewidoczne), i dostaje kursor jeszcze w trakcie dotknięcia odpowiedzi – tylko wtedy tablet sam wysuwa klawiaturę. Z tego samego powodu w rundzie „naucz się” najpierw idą wszystkie ABCD, potem wpisywanie.
- **Wielkość nazwy:** `dopasuj()` zmniejsza za długą nazwę, aż zmieści się na tafli.
- Nazwy saszetek na liście tracą powtórzoną nazwę świata („Rdzeń kręgowy – istota szara” → „Istota szara”); w danych nic się nie zmienia.

## Wstawki w plikach wspólnych (wszystkie z dopiskiem LACINA)
Nakłada je `python3 src/narzedzia/wstawki_lacina.py` na świeżo skopiowane pliki ze `strona/`; powtórne uruchomienie nic nie zmienia, a gdy nie znajdzie miejsca, zatrzyma się z komunikatem.

`src/strona.html`
1. po `<link rel="stylesheet" href="styl.css">`:
   `<link rel="stylesheet" href="lacina.css"><!-- LACINA -->`
2. przycisk `#z-lacina` zastąpiony (inne `aria-controls`, bez `data-pusto`):
   `<button role="tab" id="z-lacina" aria-controls="p-lacina" aria-selected="false" tabindex="-1">Łacina</button><!-- LACINA -->`
3. po `<section id="p-pusto" …></section>`, przed `</main>` (musi stać za `#p-baza`, bo `skrypt.js` szuka `.czesci`, `.szukaj input`, `.postep-umiem` od początku strony):
   `<section id="p-lacina" role="tabpanel" aria-labelledby="z-lacina" hidden></section><!-- LACINA -->`
4. po `<script src="skrypt.js"></script>`:
   `<script src="lacina_dane.js"></script><!-- LACINA -->`
   `<script src="lacina.js"></script><!-- LACINA -->`

`src/skrypt.js`, w `wybierzZakladke`, po wierszu `baza.hidden = !!pusto; panel.hidden = !pusto;`:

    $('#p-lacina').hidden = z.id !== 'z-lacina'; if (z.id === 'z-lacina') baza.hidden = true;   // LACINA

`zbuduj.py`, w `zloz`, przed wierszem `html = re.sub(r'<script src="([^"]+)"></script>' …`:

    html = re.sub(r'<link rel="stylesheet" href="lacina\.css">', lambda m: f'<style>\n{czytaj("lacina.css")}</style>', html)   # LACINA

`styl.css`: bez zmian.

## Podmiana danych
    python3 src/narzedzia/przygotuj_lacine.py <lacina.json> && python3 zbuduj.py
Format jak `lacina.json` (`worlds → sections → items`: `pl`, `la`, opcjonalnie `sla`, `spl`, `m`, `n`, `ctx`); każdy świat ma `czesc`: `osrodkowy`, `obwodowy` albo `zmysly`. Gdy pozycja ma też `tom` (`osr` / `obw`) i `s`, odwrócona fiszka pokazuje dokładną stronę zamiast zakresu saszetki. Nazwy angielskie i pozostałe pola są pomijane. Skrypt sprawdza `czesc`, powtórzone `id` i puste nazwy oraz ostrzega o saszetkach spoza 25–65 nazw. Napis „Przykładowe nazwy” pokazuje się tylko, gdy w pliku jest `"przyklad": true`.

## Próby
W `/tmp/claude-0/s/560123589124/scratchpad/nerw/lac_test/`: `zgodnosc.js` porównuje sprawdzanie odpowiedzi z Ciałkiem (37 332 prób, 0 różnic); `f.js` przechodzi przez wszystkie tryby, „wstecz”, wznowienie, szukanie, szufladkę, sprawdza, że każda z 2337 nazw mieści się na tafli na pięciu rozmiarach ekranu, i porównuje Bazę ze `strona/`; `fin2.js` robi zrzuty.

## Do zmiany we wspólnej ramie (nie ruszałem)
Na telefonie i na tablecie pionowo Baza jest szersza od ekranu (410 zamiast 390 px, 804 zamiast 800), bo rozmyta warstwa paska wystaje o 36 px. Telefon może przez to pomniejszyć całą stronę. Poprawka w `styl.css`, w regule `.pasek::after, .pusto::after`: `inset: -36px -12px` i `clip-path: inset(36px 12px round var(--r))` (także `-webkit-clip-path`). W Łacinie ta poprawka już działa, tylko dla jej własnych pasków.

## Pominięte względem Ciałka
Angielski (nie ma danych), zapis na koncie i synchronizacja między urządzeniami, ryciny z numerami, konfetti, czas sesji w podsumowaniu, macierz kropek (zamiast niej fiolka, koraliki i rurki).

## Zrzuty
Postęp na zrzutach jest wymyślony. Wybór: `lac-tablet-poziom`, `lac-tablet-pion`, `lac-telefon`, `lac-komputer`; tryby: `lac-tryb-fiszki`, `lac-tryb-wpisywanie`, `lac-tryb-nauczsie-abcd`, `lac-telefon-wpisywanie`; pozostałe stany w `zrzuty/`. Inne pliki `lac-*.png` w tym katalogu są stare, z wersji podstawowej, i można je usunąć.
