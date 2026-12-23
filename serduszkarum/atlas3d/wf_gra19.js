export const meta = {
  name: 'gra-nauka-noc',
  description: 'Gra: karty pokrywające całe rozdziały 15 i 16 Junqueiry, pytania i tryb nauki (Sonnet pisze i kontroluje, Opus poprawia flagi i buduje)',
  phases: [{ title: 'Karty i pytania (Sonnet)' }, { title: 'Kontrola z książką (Sonnet)' }, { title: 'Flagi (Opus)' }, { title: 'Tryb nauki (Opus)' }, { title: 'Wpięcie i próby (Opus)' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
const W = `Pisz po polsku. T3 = ${T3}, S = ${S}. OSZCZĘDZAJ LIMIT: czytaj tylko wskazane pliki. Nic nie publikujesz, gita nie ruszasz, zatrzymujesz tylko własne procesy, polecenia do minuty (dłuższe w tle). Co 15 minut jedna linia w dzienniku T3/dziennik/GRA-NAUKA.md (ze swoją nazwą).
Decyzje użytkownika: T3/GRA.md, ostatni dział „GRA MA NAUCZYĆ ROZDZIAŁÓW 15 I 16” – przeczytaj cały ten dział.`
const K = `Zapisujesz tylko w T3/gra/tresc2 i T3/gra/narzedzia.
ŹRÓDŁO: wyłącznie Junqueira rozdz. 15 (s. 314–350) i 16 (s. 351–372). Tekst: S/zrodla_dod/junqueira.txt (kawałki po znaku \\f; numer kawałka licząc od 1 = strona książki + 11), skan S/zrodla_dod/junqueira.pdf (strona pdf = strona książki + 11; pdftoppm -r 120). Tekst z rozpoznawania bywa poszarpany, a podpisy rycin i tabele często są tylko na obrazie (np. s. 347 jest obrócona): KAŻDĄ stronę swojego zakresu obejrzyj też jako obraz.
ZERO INFORMACJI SPOZA TYCH DWÓCH ROZDZIAŁÓW: ani z innych rozdziałów, ani z wiedzy ogólnej. Wolno tylko wyjaśnić trudne słowo w nawiasie, prostym odpowiednikiem.`
const FL = { type: 'object', additionalProperties: false, required: ['kart', 'pytan', 'faktow_w_ksiazce', 'faktow_w_kartach', 'flagi'], properties: { kart: { type: 'integer' }, pytan: { type: 'integer' }, faktow_w_ksiazce: { type: 'integer' }, faktow_w_kartach: { type: 'integer' }, flagi: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['id', 'rodzaj', 'co', 'ksiazka', 'strona'], properties: { id: { type: 'string' }, rodzaj: { type: 'string', enum: ['blad', 'spoza-rozdzialow', 'brak-faktu', 'powtorzenie', 'przepisane', 'niejasne', 'pytanie'] }, co: { type: 'string' }, ksiazka: { type: 'string' }, strona: { type: 'string' } } } } } }
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci'], properties: { gotowe: { type: 'array', items: { type: 'string' } }, niegotowe: { type: 'array', items: { type: 'string' } }, watpliwosci: { type: 'array', items: { type: 'string' } } } }
const P = { A: ['A', '314–325'], B: ['B', '325–335'], CD: ['C i D', '334–350'], EF: ['E i F', '351–360'], GH: ['G i H', '360–372'] }
const wyn = {}
const tor = async c => {
  const [cz, str] = P[c]
  const t = await agent(`Jesteś „złoty generał”. TWOJE ZLECENIE: KARTY3-${c}.\n${W}\n${K}

Karty gra/tresc2/karty_X.json (X = ${cz}) są napisane wieczorem, ale mają zdania spoza rozdz. 15 i 16 (część oznaczona „Spoza Junqueiry”, część wymieniona w gra/tresc2/spoza_*.json, część nieoznaczona) i nie wiadomo, czy pokrywają całość. Popraw te same pliki:
(1) SPIS FAKTÓW OD ZERA: idź strona po stronie przez s. ${str} i wypisz gra/tresc2/fakty_${c}.json: każdy fakt z tekstu, podpisów rycin, tabel, ramek klinicznych i podsumowań: {id, str, fakt, gdzie, waga 1–3, karta}. Fakty o narządzie z innej części oznacz karta: "inna część".
(2) CZYSZCZENIE: każde twierdzenie karty musi mieć odpowiednik w spisie faktów. Czego nie ma w rozdz. 15 ani 16 – usuń.
(3) POKRYCIE: każdy fakt wagi 1 i 2 oraz co najmniej 90% wagi 3 trafia do karty o tym temacie. Z samych kart musi się dać odpowiedzieć na każde pytanie testowe z końca rozdziału, które dotyczy Twoich narządów (s. 349–350 i 372; pytań nie przepisuj).
(4) TEKST: ta sama liczba kart (±2), te same id i pola "zast". Gracz widzi od razu całą kartę. "kr": 25–45 słów, sedno. "wi": 180–420 słów w 2–5 akapitach oddzielonych pustą linią, każdy zaczyna się krótkim nagłówkiem w pierwszym wierszu poprzedzonym "## " (np. "## Po czym poznać", "## Jak działa", "## W chorobie"). "punkty": 3–6. "tab" przy porównaniach. Własnymi słowami, jasno, bez lania wody; "str" = strony, z których naprawdę pochodzi treść.
(5) PYTANIA: gra/tresc2/pytania_${c}.json, 2–3 na każdą kartę, sprawdzające ROZUMIENIE, na poziomie egzaminu, wyłącznie z treści kart: {id, karta, typ: "wybor"|"kolejnosc"|"pary", p, odp: [4 teksty podobnej długości; przy "kolejnosc" kroki we właściwej kolejności; przy "pary" [[lewa, prawa], …] 3–4 pary], ok: indeks właściwej przy "wybor", dlaczego: [jedno zdanie do każdej odpowiedzi, czemu tak lub nie; przy innych typach jedno zdanie ogólne], str, trud: 1–3}. Pytanie krótkie (do 25 słów), odpowiedzi do 12 słów, dokładnie jedna prawdziwa, bez „wszystkie powyższe”. Mieszaj typy: mechanizm krok po kroku, po czym odróżnić sąsiednie odcinki lub komórki, co się stanie, gdy…, przypadek kliniczny z ramki.
Sprawdzian skryptem: 0 faktów wagi 1–2 bez karty, 0 kart ze stroną spoza 314–372, 0 słów „spoza”, komplet "zast", długości, indeksy odpowiedzi, właściwa odpowiedź na różnych miejscach, 0 ciągów 6 słów wspólnych z książką.
Na końcu liczby.`, { label: 'KARTY3-' + c, phase: 'Karty i pytania (Sonnet)', model: 'sonnet', effort: 'xhigh', schema: RAP })
  const k = await agent(`Jesteś „złoty pułkownik”. TWOJE ZLECENIE: KONTROLA3-${c}.\n${W}\n${K}

Niezależna kontrola kart gra/tresc2/karty_X.json (X = ${cz}) i pytań gra/tresc2/pytania_${c}.json. NICZEGO NIE POPRAWIASZ i nie zaglądasz do fakty_${c}.json, dopóki sam nie przejdziesz stron. Przeczytaj s. ${str} (tekst i obraz) i oflaguj: twierdzenie, którego NIE MA w rozdz. 15 ani 16 (najważniejsze; sprawdź każde zdanie), błąd, złą liczbę, nazwę lub stronę, fakt z książki, którego nie ma w żadnej karcie gra/tresc2/karty_*.json, powtórzenie między kartami, zdanie przepisane z książki, tekst niejasny dla studenta 1. roku, pytanie z dwiema prawdziwymi albo żadną, zbyt łatwe lub nie do odpowiedzenia z karty. Sprawdź też, czy z kart da się odpowiedzieć na pytania testowe z końca rozdziału. Zapisz gra/tresc2/flagi3_${c}.json.`, { label: 'KONTROLA3-' + c, phase: 'Kontrola z książką (Sonnet)', model: 'sonnet', effort: 'high', schema: FL })
  let p = null
  if (k && k.flagi.length) p = await agent(`Jesteś „diamentowy pułkownik”. TWOJE ZLECENIE: FLAGI3-${c}.\n${W}\n${K}

Rozstrzygnij z książką i popraw WYŁĄCZNIE pozycje z gra/tresc2/flagi3_${c}.json w kartach gra/tresc2/karty_X.json (X = ${cz}) i pytaniach gra/tresc2/pytania_${c}.json. Twierdzenia spoza rozdz. 15 i 16 usuń, brakujące fakty dołóż do właściwej karty. Reszty nie czytaj.`, { label: 'FLAGI3-' + c, phase: 'Flagi (Opus)', model: 'opus', effort: 'high', schema: RAP })
  wyn[c] = { t, k: k && { kart: k.kart, pytan: k.pytan, ksiazka: k.faktow_w_ksiazce, karty: k.faktow_w_kartach, flagi: k.flagi.length }, p }
}
const nauka = agent(`Jesteś „diamentowy generał”. TWOJE ZLECENIE: NAUKA.\n${W}

Gra (T3/gra, opis: gra/PROJEKT.md działy 0 i 0b) ma UCZYĆ, a nie tylko bawić. Zrób tryb nauki; pracuj na kopii T3/gra_n (kopia aktualnego gra/ bez podglad), nowe pliki gra/nauka.js, gra/nauka.css; w istniejących plikach tylko małe edycje, spisane w dzienniku. Treść (karty i pytania) piszą teraz Sonneci: gra/tresc2/karty_*.json i pytania_{A,B,CD,EF,GH}.json, zapis: {id, karta, typ "wybor"|"kolejnosc"|"pary", p, odp, ok, dlaczego, str, trud}; "wi" ma akapity z nagłówkiem "## …" w pierwszym wierszu. Do czasu ich końca użyj 20 pytań próbnych z gotowych kart.
UŻYTKOWNIK: „za dużo overthinkowania” – jedna prosta pętla, mało okienek, zero questów, misji i punktów: ZOBACZ → PRZECZYTAJ → PRZYPOMNIJ SOBIE.
(1) KARTA: po zebraniu kuleczki od razu cała karta (kr jako wstęp, nagłówki, punkty, tabela), wygodna na telefonie i tablecie w poziomie i na komputerze (przewijanie palcem, litery co najmniej 15 px, kolumna najwyżej ok. 65 znaków); świat stoi; obok karty widać maskotkę i to, o czym mówi karta: ta struktura w świecie delikatnie świeci i ma podpis (gra/podpisy.js: podswietl(id); gdy struktury nie da się wskazać, nic nie świeci).
(2) PYTANIE po 3–4 kuleczkach w tym samym spokojnym miejscu: jedno z tego, co przed chwilą, a co drugie miejsce dodatkowo jedno wcześniejsze. Rodzaje: wybór, kolejność (stukanie po kolei), pary oraz „Pokaż w świecie: brodawka okolona” (podpisy znikają, gracz obraca widok i stuka strukturę; dane z gra/tresc/podpisy.json). Po odpowiedzi od razu: dobrze albo źle, dlaczego (także czemu inne odpowiedzi odpadają), strona i „Pokaż kartę”. Bez liczenia czasu, bez kar.
(3) POWTÓRKI: źle odpowiedziane wraca po ok. 3 innych pytaniach, potem w następnym odcinku, potem przy następnym włączeniu gry („Rozgrzewka: 3 pytania z ostatniego razu”, można pominąć). Trzy stopnie: nowe, prawie, umiem.
(4) KONIEC ODCINKA: w ostatnim spokojnym miejscu „Sprawdzian z odcinka” 6–8 pytań (można pominąć) i podsumowanie „Umiesz 14 z 18. Do powtórki: …” z przejściem do kart. Temat ma dwa znaki: zebrane i umiem. Na mapie i w dzienniku: ile z rozdziału 15 i ile z 16 już umiesz. W dzienniku przycisk „Powtórka” (10 pytań z odwiedzonych miejsc).
(5) MNIEJ PUSTEGO CHODZENIA: zmierz botem czas między kolejnymi rzeczami do nauczenia (kuleczka, pytanie); żaden odcinek drogi nie dłuższy niż ok. 30 s i nie więcej niż jedna wymagająca przeszkoda między spokojnymi miejscami; puste odcinki przyspiesz (prąd, zjazd) lub przenieś tam kuleczki; opisz zmiany dla WPIĘCIA.
(6) Ustawienie „Pytania” (domyślnie włączone); zapis postępu obok dotychczasowego, nic starego nie ginie; język ŁAC/ANG jak w grze.
Próby na 844×390, 1180×820 i komputerze (arkusze zrzutów obejrzyj i popraw wygląd: spójny z grą, spokojny, czytelny), wszystkie rodzaje pytań palcem, myszą i klawiaturą. Dziennik GRA-NAUKA.md, na końcu „NAUKA GOTOWA” z listą edycji do wpięcia. CZAS: ok. 75 minut.

Na końcu krótki raport.`, { label: 'NAUKA', phase: 'Tryb nauki (Opus)', model: 'opus', effort: 'xhigh', schema: RAP })
const kol = Object.keys(P)
await Promise.all([...Array.from({ length: 3 }, async () => { while (kol.length) { const c = kol.shift(); try { await tor(c) } catch (e) { wyn[c] = { blad: String(e && e.message || e) } } } })])
let n = null; try { n = await nauka } catch (e) { n = { blad: String(e && e.message || e) } }
const w = await agent(`Jesteś „diamentowy generał”. TWOJE ZLECENIE: WPIĘCIE-NAUKI.\n${W}

Treść (gra/tresc2) i tryb nauki (gra_n, dziennik GRA-NAUKA.md: „NAUKA GOTOWA”) są skończone. Najpierw sprawdź końcówki dzienników GRA-PO-TABLECIE.md, GRA-FIZYKA.md i GRA-PODPISY.md: jeśli ktoś z nich jeszcze pisze w gra/ (zmiany w ostatnich 10 minutach), uzgodnij pliki przez dziennik i wchodź małymi edycjami. Zrób z T3/gra jedną całość: kamera + fizyka + podpisy + nowe karty + pytania + tryb nauki (przełącznik narzedzia/tresc2.json; przeniesienie postępu przez "zast"; odnośniki "polacz"; miejsca kuleczek przez regułę spokojnych miejsc; zdjęcia preparatów z panel/preparaty.json przypięte do nowych kart przez "zast").
Sprawdzian: wszystkie kuleczki osiągalne i każdy temat do zaliczenia, 0 powtórzonych kart, każde pytanie prowadzi do istniejącej karty, 0 kart ze stroną spoza 314–372, najwyżej 5 kuleczek w jednym miejscu, najwyżej ok. 30 s drogi bez niczego do nauczenia, bot przechodzi całość w obie strony, kamera dalej słucha palca (narzedzia/pt_patrz.js), zderzenia zgodne z obrazem (pt_zderzenia.js), brak błędów na 844×390, 1180×820 i komputerze. Obejrzyj całość oczami studenta: przejdź jamę ustną i żołądek od początku do końca i popraw to, co nudzi, męczy albo niczego nie uczy.
Budowa: cache/pt/n1.out.js; w dzienniku GRA-NAUKA.md linia „DO PRÓBY N1” z sha i wynikami.

Na końcu krótki raport.`, { label: 'WPIĘCIE-NAUKI', phase: 'Wpięcie i próby (Opus)', model: 'opus', effort: 'xhigh', schema: RAP })
return { wyn, n, w }
