# Wersja B – „Wycinanka ludowa” (prototyp 5 ekranów)

## Pomysł przewodni
Kurpiowska **leluja** (drzewko wyrastające z donicy) i łowicka **gwiozda** (okrągła, nacinana), w palecie „Brzuszka”. Z wiaderka i z książki wyrastają rośliny, które są narządami, a **łodygą każdego narządu jest jego prawdziwy przewód**: żołądek wisi na przełyku (wychodzi zza paska zakładek), jelita schodzą odbytnicą do wiaderka, nerka kwitnie na moczowodzie, macica stoi na pochwie, z książki wyrasta drzewo żółciowe. Z daleka ludowa roślina, z bliska poprawna anatomia.

**Postęp nauki to kolejne nacięcia papieru.** Gwiozda ma tyle płatków, ile jest pytań albo podrozdziałów: nowy płatek jest gładki, „do powtórki” bursztynowy, „umiem” ciemny i nacięty. Ten sam znak jest na plakacie, w nagłówku rozdziału i pytania, w spisie treści i w nagrodzie.

Zgodnie z nową zasadą właściciela: żadnych twarzy, min ani stworków. Usunąłem usta ze szczytu drzewa, minę z plakatu „z 😏”, kwiatek w dnie żołądka (wyglądał jak oko) i białe jajniki z pierścieniami. Dowcip działu „z 😏” robią skala, kolor i zestawienie: bukiet z nerki, macicy i jądra podanego w wiaderku jak pisanka.

## Co jest zrobione
1. **Plakat „z brzuszka”** – przewód pokarmowy jako leluja; okienka w wiaderku napełniają się od dołu wraz z „umiem”; gwiozda z 62 płatkami.
2. **Plakat „z 😏”** – komputer: bukiet nerka + macica + jądro; telefon i tablet w pionie: jedna duża nerka na moczowodzie i jądro w wiaderku.
3. **Nagłówki rozdziałów** Nerka i Żołądek – narząd na gwieździe z podrozdziałów, liście; przełyk chowa się za paskiem.
4. **Spis treści** – 5 miniatur na papierowych serwetkach (płatki nacinają się z postępem, 100% = limonkowy papier) i nagłówek: drzewo żółciowe z książki.
5. **Nagroda „Umiem”** – papier złożony w harmonijkę wyskakuje znad przycisku, rozkłada się w gwiozdę działu (jedna fałda = jedno pytanie), narząd otwiera się jak kartka, bursztynowy płatek zostaje wycięty na zielono, wstęga „umiem 8 z 17”, po czym papier się składa. 2,7 s, nie blokuje klikania, znika przy zmianie strony. Działa we wszystkich 9 działach.

Poza zakresem, bo wymagała tego nowa zasada: nagłówek strony pytania pokazuje teraz gwiozdę działu (stara ozdoba – dwie nerki, falki i pęcherz – układała się w twarz), a w Łacinie z ozdoby układu moczowego zniknęła druga nerka i pęcherz.

## Miejsca w szablonie
- `WY` (rysowanie, dane motywów, gwiozda, sprawdzanie kolizji z tekstem), `WY.S` (kompozycje: `t` telefon, `k` od 700 px), `WY.M` i `ntMini` (miniatury), `NAGO` i `nagroda` (nagroda i nagłówek pytania).
- `wyScene` (która kompozycja), `wyProg` (postęp), `wyLay` (największa skala, przy której nic nie wchodzi na litery, także wychylone); wpięte w `wyFit` i `wyCheck`. Gdzie nie ma kompozycji, zostaje dotychczasowa ozdoba.
- Style: `.wyq`, `.wyl`, `.pal-*`, `.ntchr .mi`, `.nag`. Tekst i przyciski stoją tam, gdzie wcześniej.

## Jak dodać kolejną wycinankę
1. Motyw: funkcja w `gen/m_*.py` (warstwy papieru + nacięcia). Większość narządów jest już narysowana i leży w `proby/wszystko.json` – wystarczy dopisać nazwę do `BIORE` w `gen/dane.py`.
2. Kompozycja: `WY.S['r-<id rozdziału>']` w `gen/str/sceny.js`; miniatura: `WY.M['<id>']` w `gen/str/mini.js`; dział pytań: `NAGO` w `gen/str/nagroda.js`.
3. `gen/buduj.sh` składa szablon i stronę. Nie edytować `template.html` ręcznie – powstaje z czystego szablonu przez `gen/zloz.py`.

## Jak rozwinąć na resztę strony
- **Pozostałe 18 rozdziałów:** motywy gotowe dla prawie wszystkich; to głównie dopisanie nazw i ustawienie skali.
- **Do poprawy przed użyciem** (rysowane przed nową zasadą): `usta`, `przekroj` z `mina`, `moczowody` (dwa ujścia w pęcherzu patrzą), `slinianki` z ustami, `przelyk` (ludzik), `jajnik` i `pisanka_o` (pierścienie jak oczy).
- **Łacina:** 6 światów jako osobne leluje; kafelki i „brzuszek” postępu jako serwetki.
- **Fiszki:** odwrócenie karty jako rozłożenie złożonego papieru; wynik zestawu jako gwiozda, w której widać, które płatki trzeba dociąć.
- **Rozdział:** ramki z koronkowym brzegiem, zakończenie „papier złożony”, przejście do następnego rozdziału z jego miniaturą.
- **Cały dział opanowany:** pełna gwiozda ze wstęgami, jak prawdziwa łowicka „taśma”.

## Świadomie nie ruszałem
Układu, tekstów, zapisu postępu, tras, fontów, pasków i kart, Łaciny (poza usunięciem przypadkowej twarzy), fiszek, ramek, tabel, stopki. **Logo** (fasolka z jasną kropką) może się kojarzyć z okiem – do decyzji właściciela.

## Sprawdzone
390 i 1280 px (pełne zrzuty), dodatkowo 320, 430, 820, 1180, 1440 px: tekst i przyciski w tych samych miejscach co w bazie (jedyny wyjątek: przy 320 px nagłówek spisu treści jest o 16 px niższy, bo ozdoba nie musi już odsuwać tekstu), bez przewijania w bok, konsola czysta. Tryb angielski, druk, ograniczony ruch (nieruchoma gwiozda). Szablon +197 KB; płynność w Chromium przy 4× spowolnieniu zbliżona do obecnej strony. Nie testowane na prawdziwym iPhonie ani w Safari.
