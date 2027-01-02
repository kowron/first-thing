# Zlecenie dla rysującego – nowe ryciny notatek

Właściciel zobaczył cztery ryciny na próbę (`wizja/ryciny-proba.jpg`) i zatwierdził ten styl. Rysujesz następne **tą samą ręką**. Wcześniejsze wersje tego zlecenia (zdjęcia atlasu z numerami) nie obowiązują.

## Zanim zaczniesz
1. Obejrzyj `wizja/ryciny-proba.jpg` i gotowe pliki `ryciny/*.svg`, a z Brzuszka co najmniej `nerka-przekroj`, `dwunastnica`, `zab-budowa`, `nerka-tetnice`, `powrozek-przekroj` (`brzuszek/data/notatka/fig/`).
2. Przeczytaj `brzuszek/ryciny_zrodla/BRIEF_RYCINY.md` (zasady stylu), `ryciny/zrodla/OPIS.md` (biblioteka, gotowe kształty, kontrola) i `FORMAT.md`, część o rycinach statycznych.
3. Opis każdej ryciny i numeracja: `ryciny/ZAMOWIENIE.md` (dla rozdziałów 28 i 30 – podpis ryciny i tabele w rozdziale). **Rozstrzyga obecny tekst rozdziału:** nazwy, kolejność i numery bierzesz z tabeli albo listy, przy której rycina stoi.

## Treść
- Pokazujesz i podpisujesz tylko to, co jest w rozdziale. Przy wątpliwości co do położenia, kolejności albo kształtu otwórz obraz strony książki (`narzedzia/ksiazka.py`, opis w `ZLECENIE_PISARZA.md`). Z książki bierzesz fakty, nie obrazek: nie odrysowuj jej rycin ani żadnego atlasu.
- Strony ciała, przód i tył, kolejność, miejsce skrzyżowania, co od czego odchodzi – sprawdź osobno na gotowym rysunku, pozycja po pozycji z tabelą. Ładna rycina z błędem jest gorsza niż brak ryciny.
- To, co w tekście jest niepewne („prawdopodobnie”, „uważa się”), na rycinie też ma wyglądać na niepewne: linia przerywana albo dopisek.
- Przy każdym widoku i przekroju mały napis: co to za widok, gdzie przód.

## Styl
- Rysunek, nie zdjęcie i nie render. Ciemny, ciepły kontur, miękkie cieniowanie z lewej-góry, cicha faktura tkanki, żółte kółka z numerami, cienkie odnośniki z kropką na strukturze, nazwa pogrubiona i pod nią krótki szary dopisek.
- Kształty naturalne. Najczęstsze wady do uniknięcia: „kulki”, „kiełbaski”, symetria z linijki, płaskie plamy koloru, wygląd kolorowanki. Proporcje i zarys sprawdzaj na zdjęciach naszego atlasu (`zrodla/` ma sposób z siatką), ale na rycinie jest rysunek.
- Barwy Brzuszka (`--fig-*`). Ta sama barwa znaczy to samo we wszystkich rycinach: istota szara fiolet, istota biała krem, kora róż, móżdżek fiolet, komory i płyn niebieski, tętnice czerwone, żyły granatowe, kolejne neurony I niebieski, II miodowy, III zielony – jak w `trzy-czucia`. Pięć części mózgowia, gdy trzeba je rozróżnić, jak w `pecherzyki-mapa`.
- Żadnych twarzy, oczu ani stworków, także przypadkowych (dwa owale i łuk pod nimi czytają się jak twarz). Zarys głowy z profilu jest w porządku.

## Rozmiar
- `viewBox` szerokości 380, **wysokość najwyżej ok. 400** (panel na tablecie jest szerszy niż wyższy). Napisy jak w BRIEF: nazwy 12,5, dopiski 11,5.
- Gdy pozycji jest tyle, że przy tej wysokości robi się ciasno: legenda w dwóch kolumnach, krótsze dopiski, a w ostateczności dwie ryciny (`<id>-a`, `<id>-b`), jak przy podstawie mózgowia. Wtedy w rozdziale zamień blok ryciny na dwa.
- Plik do ok. 150 KB.

## Praca
- Kształty wspólne trzymaj w plikach `_nazwa.py` w `ryciny/zrodla/`, jako punkty w kadrze atlasu, tak żeby następna rycina mogła ich użyć. Cudzych plików wspólnych nie przerabiaj; jeśli czegoś w nich brakuje, dopisz nową funkcję.
- Kolejność: sama bryła bez napisów → zrzut (poznaje się ją w sekundę?) → faktura → numery i legenda → zrzuty 360 i 900 px. Zwykle 3–6 rund. Każdy zrzut oglądasz.
- Kontrola: `node zrodla/kontrola.mjs …` bez kolizji i napisów poza ramką; `python3 sprawdz.py` bez błędów.
- W rozdziale wolno zmienić tylko blok swojej ryciny (podpis, `nalezy`). Tekstu i tabel nie.
- Zapisuj po każdej gotowej rycinie.

## Raport
Które ryciny gotowe; co na nich najsłabsze; czego nie byłeś pewien anatomicznie i jak to rozstrzygnąłeś (strona książki); nowe kształty wspólne; czego nie zdążyłeś.
