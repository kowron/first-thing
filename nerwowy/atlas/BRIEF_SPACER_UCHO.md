# Spacer po uchu – zlecenie dla jednego autora

Budujesz „spacer po uchu”: mały świat, po którym chodzi maskotka z gry o układzie pokarmowym, a student ogląda ucho od środka i dotyka struktur, żeby zobaczyć ich nazwy. Zastępuje to wszystkie plansze ucha, które miały powstać w atlasie. Jesteś jedynym autorem wszystkiego, co z tym związane: modelu ucha, świata do chodzenia, pokazywania struktur, wejścia z atlasu i porządku w spisie scen ucha.

Po co: jama bębenkowa jest pokojem z sześcioma ścianami i tak się jej uczy – ściana po ścianie, co na niej jest i co leży za nią. Struktury ucha są za małe i zbyt schowane, żeby pokazać je na całej postaci. Student ma po trzech minutach spaceru umieć powiedzieć, którędy idzie dźwięk i co jest na każdej ścianie.

## Decyzje właściciela (nie do zmiany)

- **Pełny spacer:** przewód słuchowy zewnętrzny → błona bębenkowa → jama bębenkowa (sześć ścian, kosteczki, mięśnie, struna bębenkowa, okienka, ujście trąbki, wejście do jamy sutkowej) → przedsionek; kanały półkoliste i ślimak ogląda się (maskotka się w nich nie mieści).
- **Bez gry:** żadnego zbierania, wrogów, wyzwań, pytań, punktów ani zapisu postępu. Tylko chodzenie, oglądanie i dotknięcie struktury, po którym wyskakuje karta. Około 3 minut, żeby wszystko zobaczyć; około 30, żeby wszystko przeczytać.
- **Maskotka ta sama co w grze**, nierysowana od nowa, tylko większa względem świata (mapa jest mała). Ten sam silnik gry, ten sam ruch i skok.
- **Świat bardziej realistyczny niż w grze:** prawdziwa kość, błona śluzowa, błona bębenkowa, kosteczki, okienka – bez bajkowej stylizacji.
- Maskotka jest jedynym wyjątkiem od zasady „żadnych twarzy ani stworków” i występuje tylko w spacerze. Sam świat nie może układać się w twarze.

## Co przeczytać najpierw

1. `ZWIAD_SPACER_UCHO.md` (ten katalog) – jak silnik gry przyjmuje świat, które 9 plików gry jest potrzebnych, co wyłączyć, czego brakuje (m.in. „dotknij → karta”), ryzyka. Zwiad czytał kod, gry nie uruchamiał – jego wnioski sprawdź na początku krótką próbą.
2. `ZLECENIE_WSPOLNE.md`, `USTALENIA_SKROT.md`, `OPIS_TECHNICZNY.md`, `BRIEF_OKOLICA.md` (ten katalog) – zasady stałe i sposób budowania.
3. Zakres ucha: `dane/rejestr_ucho.json`, `dane/sceny_ucho.json` (okolice `o-ucho`, `o-jama-bebenkowa`, `o-blednik`, `o-trabka-sluchowa`, ich widoki i schematy; pole `za_sciana` przy ścianach; `opis.ustawienie_modelu` – poprawka obrotu modelu ucha; `opis.zasady_trybu`). Okolica `o-kosc-skroniowa` z części obwodowej to ta sama bryła.
4. Modele: `/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli/` – `WYNIK.md` (licencje – obowiązują; ucha nie bierzemy z Z-Anatomy), `lekkie/ucho_pomiar.json`, siatki ucha (OpenEar i BodyParts3D), `mapa_nazw/`.
5. Gra: `/home/user/first-thing/serduszkarum/atlas3d/gra/` (silnik, maskotka) i `GRA.md` obok. **Starego atlasu nie zmieniasz** – potrzebne pliki kopiujesz do `nerwowy/atlas/spacer/`.
6. Tekst i ryciny Bochenka o uchu (do sprawdzania kształtów i położenia): `/tmp/claude-0/s/560123589124/scratchpad/nerw/zrodla/tekst/obw_sNNN.txt`, spis rycin `/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas_prv/ryciny/ryciny.md`. Tych plików nie kopiujesz do repozytorium.

## Co oddajesz

1. **Model ucha do chodzenia** – jeden, powiększony, szczelny od środka (przez każdą dziurę gra cofa maskotkę): przewód, błona bębenkowa, jama bębenkowa z sześcioma ścianami i tym, co na nich jest, kosteczki ze stawami, więzadłami i mięśniami, struna bębenkowa, okienka, przedsionek; błędnik kostny z kanałami i ślimakiem do oglądania. Ustawienia względem siebie według Bochenka i poprawki obrotu ze scen. Ten sam model ma się nadawać do zwykłych okolic ucha w atlasie 3D (zapisz go tak, żeby późniejszy autor okolic `o-ucho` i `o-blednik` tylko go wskazał).
2. **Spacer** jako osobny ekran „Wejdź do ucha”, ładowany dopiero po dotknięciu (droga polecana przez zwiad): silnik gry + maskotka + nowy świat; wszystkie pliki lokalne, żadnych żądań na zewnątrz, możliwie 1–2 pliki na stronie i ok. 0,75 MB. Sterowanie dotykiem na tablecie (najważniejszy ekran: tablet z Androidem, pion i poziom), telefon i klawiatura. Kamera, która nie wchodzi w ściany w małej komorze. Przejścia między pomieszczeniami czytelne (wąskie miejsca – np. okienko przedsionka – rozwiąż przejściem, nie przeciskaniem). Kanały półkoliste i ślimak: punkt widokowy albo przelot kamery bez maskotki.
3. **Pokazywanie struktur:** dotknięcie struktury podświetla ją i otwiera kartę: nazwa polska, łacińska, do czego należy, co leży za ścianą (`za_sciana`), strona Bochenka – wyłącznie z rejestru, **żadnej treści do nauki nie dopisujesz**. Nazwy widoczne też bez dotykania, ale nie wszystkie naraz (limity jak w atlasie: tablet 7–8, telefon 4–5). Przełącznik nazw łacińskich jak w atlasie. Mała mapka albo wskaźnik „gdzie jestem” (przewód / jama / przedsionek) i możliwość przeskoczenia do każdego z miejsc bez przechodzenia całej drogi.
4. **Wejście i powrót:** z atlasu (tryb Zmysły → ucho) jednym dotknięciem do spaceru i strzałką z powrotem; wygląd przycisków, kart i liter zgodny z atlasem (`WIZJA.md`), dzień jako domyślny.
5. **Porządek w scenach ucha:** przejrzyj wszystkie widoki i schematy ucha w `dane/sceny_ucho.json` (i ucha w `sceny_obwodowy.json`). To, co spacer zastępuje (plansze, ściany jamy, widoki wnętrza), oznacz jako wycofane z powodem „zastąpione spacerem” – tak samo, jak zrobiła to rewizja (`REWIZJA_REJESTROW.md`). Zostają proste schematy rzeczy, których w spacerze nie widać (np. przekrój przewodu ślimakowego i narząd spiralny, błędnik błoniasty, droga słuchowa, drzewko naczyń). Każda struktura z wycofanej sceny musi dać się dotknąć w spacerze albo należeć do innej sceny – sprawdź to skryptem i pokaż wynik. Potem `python3 narzedzia/kontrola_rejestrow.py --popraw` (0 błędów) i `python3 narzedzia/kolejka.py`.
6. **Wydanie:** nowe pliki dopisane do `python3 narzedzia/zbuduj.py wydanie` i opisane w `OPIS_TECHNICZNY.md`; licencje (biblioteka three.js, modele ucha) dopisane tam, gdzie atlas trzyma „Źródła modeli”.

## Sprawdzenie – robisz sam, właściciel nie ma na to czasu

- **Na początku** (pierwsze pół godziny): najprostsza próba – maskotka chodzi po prostym zamkniętym pudełku w stronie z takimi ograniczeniami jak strona-artefakt, na ekranie tabletu. Jeśli coś z ustaleń zwiadu nie działa, napisz od razu w `STAN.md`, zanim zbudujesz resztę.
- Przejście całej trasy automatem (prawdziwe dotknięcia): maskotka nigdzie nie wypada ani nie klinuje się; każda struktura z listy daje się dotknąć i pokazuje właściwą kartę; konsola bez błędów; zero żądań na zewnątrz. Rozmiary: 1280×800, 800×1280, 390×844, komputer.
- Oglądaj własne zrzuty w trakcie pracy. Porównaj ściany jamy i kosteczki z opisem i rycinami Bochenka – to, co na ścianie przyśrodkowej (wzgórek, okienka, wyniosłości), ma leżeć tam, gdzie w książce.
- Oczami studenta: czy po jednym przejściu wiadomo, która ściana jest która i co za nią leży.
- Płynność: policz trójkąty i polecenia rysowania; celuj w to, co uciągnie średni tablet z Androidem (atlas trzyma ok. 300 tys. trójkątów na widok). Prawdziwego tabletu nie masz – napisz wprost, czego nie dało się sprawdzić.

## Granice

- Zmieniasz: `nerwowy/atlas/spacer/` (nowy katalog), `dane/sceny_ucho.json`, ucho w `dane/sceny_obwodowy.json`, pliki kolejki, wpis wydania w `narzedzia/zbuduj.py`, punkt wejścia w atlasie (najmniejsza możliwa zmiana w `silnik/` – jeśli równolegle pracuje tam inny autor, uzgodnij przez `STAN.md`), `OPIS_TECHNICZNY.md`, `STAN.md`. Nie dotykasz `schematy/`, starych atlasów (`serduszkarum/`, `brzuszek/`, `anatomium/`) ani strony Ciałko. Niczego nie publikujesz.
- Jedna rzecz naraz i nie szlifuj bez końca: gdy trasa jest przechodnia, struktury dają się dotknąć, a świat wygląda prawdziwie – kończysz.
- W plikach żadnych lat, nazwisk ani nazw modeli; nazwy angielskie tylko z FIPAT, własne z `~`.
- Zapisuj i wypychaj etapami na `claude/zen-hawking-d99r94` (tylko własne pliki, `git add` po nazwie; przy odrzuconym pushu `git pull --rebase --autostash origin claude/zen-hawking-d99r94`). Pojedyncze polecenie najwyżej ok. minuty. Nie uruchamiasz innych agentów.

## Raport końcowy

Co widzi i robi użytkownik (krótko); które struktury da się dotknąć w spacerze, a które zostały w schematach lub okolicach 3D; które sceny wycofałeś; pomiary (waga i liczba plików, trójkąty, czas wejścia); wynik przejścia automatem w każdym rozmiarze; czego nie sprawdziłeś; ścieżki 6–8 zrzutów w `/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/spacer/zrzuty/`.
