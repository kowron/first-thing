# Atlas 3D układu POKARMOWEGO w Brzuszku – brief i kontrakt (23.12, 11:50)
Życzenie użytkownika (student 1. roku medycyny): „robisz taki sam Atlas tylko z układem pokarmowym, możesz dużo rzeczy przekopiować, więc będzie ci łatwiej, jako zakładka na Brzuszku, tylko musi być razem z unaczynieniem tych narządów opisanych we właściwych tomach Bochenka.”
Ten sam człowiek, silnik, panel i sterowanie co w atlasie Serduszkarum (tętnice, żyły, oddechowy – opublikowany, użytkownik zachwycony). Wzór pod każdym względem: układ ODDECHOWY (T3/BRIEF_ODD.md, T3/odd_src, T3/lib/odd.py, raporty KONTROLA-O-*, wpisy ODD w USTALENIA.md). Czytaj je przed pracą.

## Uwagi użytkownika, które obowiązują także tutaj
- Układy na człowieku zawsze osobno, nigdy wszystkie naraz. Mało napisów: telefon 6–8, tablet 12, komputer 16, drobne litery. Na całej postaci tylko główne części, drobne dopiero po przybliżeniu (to chwalił).
- Jeden palec obraca w każdą stronę, dwa przybliżają i przesuwają. Kliknięcie NIGDY nie oddala: kadr zostaje albo idealnie ustawia się na wybraną część.
- Każda struktura wymieniona w Łacinie Brzuszka (brzuszek/data/lacina.json, światy ustna, przewod, gruczoly oraz preparaty: prep-jama-ustna, prep-zoladek, prep-jelito-grube, prep-watroba) i w notatkach układu pokarmowego musi mieć swoje miejsce na modelu.
- Treść, nazwy, położenie, liczby i strony WYŁĄCZNIE z Bochenka: t. III „Układ trawienny” (S/brz56/zrodla/tekst/t3_sNNN.txt; skany S/brz56/zrodla/t3.pdf i strony/, gdy tekst jest nieczytelny), naczynia t. V (t5_sNNN.txt). Notatki Brzuszka (/home/user/first-thing/brzuszek/data/notatka/*.md, sprawdzone z książką, ze stronami) to najszybsze wejście w temat, ale przy wątpliwości rozstrzyga książka. Łacina jak u Bochenka; angielski tylko FIPAT (brzuszek/data/en_terms.json, lacina.json; /home/user/first-thing/fipat), czego brak – własne tłumaczenie z „~”.
- Bez niczego, co udaje twarz lub postać. Bez żargonu w napisach dla studenta.

## NAJWAŻNIEJSZE – słowa użytkownika (23.12, 11:40 i 12:40)
„Wszystko ma być według Bochenka.” „Nie rób tej gwiazdki, że w atlasach tego nie ma; osoby będą korzystały z Bochenka i Twojego atlasu; nie patrz w ogóle na Nettera.”
1. **Przeczytaj książkę swojego regionu strona po stronie (t. III, a naczynia t. V), nie same notatki**, i wypisz KAŻDĄ nazwaną strukturę, także z drobnego druku, podpisów rycin, przypisów i z nazwami odautorskimi (fałdy, zastawki, więzadła, dołki, zachyłki, gruczoły, pęczki mięśni, węzły, drobne tętniczki). Każda dostaje węzeł i miejsce na modelu, na równi z innymi, narysowana starannie według tekstu (kształt, wymiar, położenie, scena, z której ją widać). Lista kontrolna w raporcie: struktura – strona – jest / nie ma (dlaczego).
2. **ŻADNYCH oznaczeń „nie ma w atlasach”**: bez gwiazdek, plakietek, pól `bo`/`boi`, filtra „Tylko z Bochenka” i bez jakichkolwiek porównań z innymi atlasami w opisach. Jeśli już je dodałeś – usuń (dane, panel, silnik, testy). Treść zdania `boi` (co pisze Bochenek i po czym to poznać) przenieś do zwykłego opisu `i`.
3. Jedynym źródłem jest Bochenek. Atlasu Nettera ani innych atlasów nie używamy (pliki usunięte).

## Regiony (jeden agent = drzewo z opisami + geometria)
`usta` (jama ustna, wargi, policzki, dziąsła, język, okolica podjęzykowa, podniebienie, migdałki, gardło; t. III s. 21–38, 99–157) · `zeby` (zęby i ślinianki; s. 38–99) · `zoladek` (przełyk, żołądek, dwunastnica, jelito czcze i kręte; s. 157–167, 222–268) · `grube` (jelito ślepe, wyrostek, okrężnica, odbytnica i kanał odbytu; s. 268–299) · `otrzewna` (otrzewna, krezki, sieci, więzadła, zachyłki, torba sieciowa, okolice brzucha; s. 167–222 i działy „stosunek do otrzewnej” narządów) · `watroba` (wątroba, drogi żółciowe, pęcherzyk, trzustka; s. 299–347; śledziona jako sąsiad i narząd dorzecza ż. wrotnej).

## Drzewo: `pok_dane/<region>.json`
Zapis jak R/data/mapa_odd.json: węzeł `{id:'p-…', n (polska nazwa), la, en?, typ, r (okolica), s (strony, np. "223–224"; gdy z t. V: "V 380"), i (2–4 zdania: położenie, kształt, wymiary, sąsiedztwo, czynność – konkretne, własnymi słowami), nr?, x? [powiązane id], c:[…]}`. Okolice `r`: usta, jezyk, podniebienie, gardlo, zeby, slinianki, przelyk, zoladek, cienkie, grube, odbytnica, watroba, zolc, trzustka, otrzewna. Korzeń całości i węzły narządów wiąże ODCINEK WSPÓLNY na końcu tego pliku. Orientacyjnie 60–140 węzłów na region.
**Unaczynienie przy KAŻDYM narządzie i większej części:** pole `nacz: {t:[id tętnic z mapa_tetnic.json, w kolejności z książki], z:[id żył z mapa_zyl.json], tt:"zdanie–dwa o tętnicach (co skąd idzie do której części, zespolenia)", zt:"… o żyłach (dokąd uchodzą, dorzecze ż. wrotnej czy głównej)", lt:"naczynia chłonne: węzły", nt:"nerwy", s:"III 242–244; V 385–390"}`. Gdy naczynie opisane w książce nie ma id albo rysunku 3D, dopisz je do `pok_dane/naczynia_braki.json` ({id propozycja, n, la, od, s, opis przebiegu}) – narysuje je zlecenie NACZYNIA.

## Geometria: `pok_src/<region>.py` → `pok/<region>.json` + paczki `cialo/wyjscie/pok-<region>[-n].json`
Kontrakt `e` (rury, linie), `b` (bryły), `pk` (punkty), `sc` (sceny z cięciem) dokładnie jak w BRIEF_ODD.md. Prawdziwe bryły, obszary, linie i otwory, a nie rurki. Baza BodyParts3D (T3/pliki.json) ma m.in.: 14 × 2 zęby (bez trzecich trzonowych), dziąsła, wargi, język, mięśnie języka, podniebienia i gardła, ślinianki, przełyk, żołądek, dwunastnicę, kilkadziesiąt odcinków jelita czczego i krętego, okrężnicę z taśmami, wyrostek, odbytnicę, zwieracz zewnętrzny, wątrobę z płatem ogoniastym, dopływy przewodów żółciowych, pęcherzyk, trzustkę z przewodem, śledzionę, krezki. NIE ma: ściany w warstwach, fałdów błony śluzowej, zastawek, sieci, otrzewnej, więzadeł, zachyłków, światła narządów, korzeni w szczękach oddzielnie od koron – to rysujesz sam według książki.
- **Wnętrza pokazuj w przekroju** (światło, fałdy, zastawki, warstwy ściany, wnęka, kanały): scena `tnij` + łatki ścian, zamknięta powierzchnia cięcia. Zawsze także widok z zewnątrz.
- Położenie względem kręgów, żeber i sąsiadów według książki; gdzie model różni się od książki, popraw kształt albo opisz różnicę w raporcie.
- Limity: jeden region ≤ 75 tys. trójkątów i ≤ 550 KB; to, co widać na całej postaci (p 1), ≤ 12 tys. na region. Paczki doczytują się dopiero przy oglądaniu regionu.
- Barwy `bar` jak w oddechowym + nowe: 'jelito','zoladek','watroba','zolc','trzustka','slinianka','zab','szkliwo','dziaslo','otrzewna','tluszcz','sledziona'. Rejestruje je SILNIK-P; nowe zgłoś w USTALENIA.md.
- Sklejanie i kontrola: `python3 lib/pok.py sklej | sprawdz <region>` (robi SILNIK-P w pierwszych minutach; do tego czasu wzoruj się na lib/odd.py).

## Praca
- Dziennik `dziennik/POK-<ZLECENIE>.md` co ok. 10 minut; ustalenia między zleceniami w USTALENIA.md (dział „POKARMOWY”). Pracuj tak, żeby po każdych 10 minutach stan na dysku był użyteczny. Polecenia dłuższe niż minuta dziel na części. Oglądaj swoje wyniki w prawdziwym silniku, na telefonie, tablecie i komputerze, i poprawiaj, aż będą naprawdę świetne.
- Zapisujesz tylko w T3 (swoje pliki). /home/user/first-thing: tylko czytanie. Niczego nie publikuj, nie ruszaj gita. Zatrzymuj tylko własne procesy.
- `silnik_serce_opublikowany/` i `wyjscie_serce_opublikowane/` = zamrożona wersja, która jest na stronie; nie ruszać.

## Odcinek wspólny drzewa (korzeń; pisze go SILNIK-P w `pok_dane/_korzen.json`)
`p-uklad-pokarmowy` → `p-jama-ustna` (usta; pod nim `p-zeby`, `p-slinianki` z regionu zeby, `p-jezyk`, `p-podniebienie`) · `p-gardlo` · `p-przelyk` · `p-zoladek` · `p-jelito-cienkie` (`p-dwunastnica`, `p-jelito-czcze`, `p-jelito-krete`) · `p-jelito-grube` (`p-jelito-slepe`, `p-wyrostek-robaczkowy`, `p-okreznica`, `p-odbytnica`) · `p-watroba` · `p-drogi-zolciowe` (`p-pecherzyk-zolciowy`) · `p-trzustka` · `p-otrzewna` · `p-sledziona` (sąsiad). Region wypełnia treść swoich węzłów i dopisuje dzieci; tych id nie zmieniać.

## Dopiski składającego (23.12, 12:35)
- **Nerwy i mięśnie u Bochenka:** jest też tom V o nerwach obwodowych i autonomicznych – do pól `nt` – `S/zrodla_dod/boch_V/NNN_L.txt` i `NNN_P.txt` (lewa i prawa strona rozkładówki; tekst z rozpoznawania skanów, powstaje w tle, szukaj `grep -il`), skan `bochenek_V_nerwy.pdf`, oraz skan `bochenek_I_miesnie.pdf` (mięśnie; bez tekstu). Podawaj tom przy stronie.
- **Tory wnętrza:** na końcu pracy regionu zapisz `pok/tor_<region>.json` według działu w GRA.md (5–10 minut; samej gry NIE robimy).
- Zmiana oszczędności: poza atlasem pokarmowym nic nowego nie zaczynać.
