# Rodziny schematów: słowa z plików scen, wzory, brakujące klocki

Stan po jedenastu plikach scen: **477 schematów** (ta sama scena w kilku plikach liczona raz). Tabelę odświeża `node dane.mjs`. Rejestrów i scen tu nie zmieniam – to lista dla rewizji.

## 1. Słowa „forma” i przypisanie do rodzin

Przypisanie idzie za kolejką scen (`dane/kolejka.json`, reguła z `PLAN.md`); gdy sceny jeszcze nie ma w kolejce, decyduje to samo zestawienie w `dane.mjs`. Nie ma ani jednego słowa bez rodziny.

| słowo w scenach | schematów | rodzina | kod w pliku schematu |
|---|---|---|---|
| splot | 8 | Splot | `splot` |
| drzewko · schemat nerwu · schemat zwoju · drzewko nerwu | 24 · 5 · 4 · 1 | Drzewko nerwu | `drzewko` |
| droga | 49 | Droga | `droga` |
| przekrój | 82 | Przekrój | `przekroj` |
| przekrój narządu · warstwy | 53 · 4 | Przekrój narządu | `narzad` |
| tablica powierzchni · widok · mapa jąder · mapa · miejsca · mapa nerwów | 49 · 40 · 10 · 10 · 8 · 2 | Tablica powierzchni | `tablica` |
| mapa skóry · narząd · mapa mięśni | 10 · 8 · 3 | Mapa skóry (pola unerwienia) | `mapa-skory` |
| połączenia · schemat połączeń · układ · schemat budowy | 15 · 12 · 11 · 5 | Schemat połączeń | `polaczenia` |
| tablica porównawcza · porównanie · tablica · linijka | 26 · 13 · 4 · 1 | Tablica porównawcza | `porownanie` |
| drzewko naczyń | 13 | Drzewko naczyń | `naczynia` |
| obieg | 7 | Obieg | `obieg` |

Cztery sceny mają w dwóch plikach różne słowa i kolejka bierze to, które nazywa rodzinę wprost: `s-ogon-konski` (Tablica powierzchni), `s-szczelina-oczodolowa` (Przekrój), `s-ucho` (Przekrój narządu), `s-oko-i-powieki` (Tablica porównawcza).

Po przypisaniu: Tablica powierzchni 119, Przekrój 83, Przekrój narządu 58, Droga 49, Tablica porównawcza 45, Schemat połączeń 42, Drzewko nerwu 34, Mapa skóry 19, Drzewko naczyń 13, Splot 8, Obieg 7.

## 2. Schematy, którym lepiej pasuje inna rodzina

Słowa „układ”, „schemat budowy”, „narząd” i „miejsca” obejmują rysunki bardzo różne. Po przeczytaniu opisów proponuję przenieść:

| schemat | teraz | proponuję | dlaczego |
|---|---|---|---|
| `s-dwa-neurony`, `s-pien-wspolczulny`, `s-sploty-na-aorcie`, `s-czesc-przywspolczulna`, `s-autonomiczny-przeglad` | Schemat połączeń | **Drzewko nerwu** | nici od ośrodka przez zwoje do narządów, kreskowane za zwojem – dokładnie to umie wzór nerwu twarzowego; wzór już jest |
| `s-gardlo-i-podniebienie` | Mapa skóry | **Drzewko nerwu** | trzy źródła splotu gardłowego i ich mięśnie, nie pola |
| `s-pien-w-plasterkach`, `s-skrzyzowania-pnia` | Schemat połączeń | **Droga** | stos przekrojów z windą, na każdym szczeblu przekrój obok; wzór już jest |
| `s-komora-trzecia-polaczenia` | Schemat połączeń | **Obieg** | skąd płyn wpływa, dokąd wypływa i co się poszerza po zamknięciu |
| `s-uklad-limbiczny` | Schemat połączeń | **Tablica powierzchni** | półkula od środka, pięć grup zapalanych po kolei |
| `s-oliwka`, `s-wzgorze-blaszki`, `s-podwzgorze-podzial` | Schemat połączeń | **Przekrój** | jeden kształt podzielony na pola |
| `s-osrodki-tworu-siatkowatego`, `s-narzady-podwysciolkowe` | Tablica powierzchni | **Przekrój** | oba leżą na przekroju pośrodkowym |
| `s-oko-i-powieki` | Tablica porównawcza | **Przekrój narządu** | jeden przekrój strzałkowy oczodołu z przełącznikiem ruch / czucie / gruczoł |

`s-segmenty` (linijka, 85 struktur) nie pasuje do żadnej rodziny: to pas segmentów z paskami nerwów, rysowany wprost z pola `segmenty`. Dać osobno, jednemu autorowi.

## 3. Rodziny z gotowym wzorem

| rodzina | wzór do skopiowania | pełny przykład | czego jeszcze nie umie |
|---|---|---|---|
| Splot | `wzory/splot.js` | `s/s-splot-ramienny.js` | – |
| Drzewko nerwu | `wzory/drzewko.js` | `s/s-nerw-twarzowy.js` | – |
| Droga | `wzory/droga.js` (w górę, trzy neurony) | `s/s-droga-korowo-rdzeniowa.js` (w dół) | dwie drogi obok siebie w jednym stosie i droga biegnąca w obie strony nie były próbowane |
| Przekrój | `wzory/przekroj.js`, płytka: `wzory/plytka.js` | brak pełnego schematu | podstawowa postać: jedna płytka i kolumna nazw po prawej. Brakuje: nazw po obu stronach (przy ponad 14 polach), kilku płytek obok siebie, układu telefonu dla przekrojów szerszych niż wyższych. Gotowych płytek jest 8, wszystkie z pnia i rdzenia; 66 z 83 schematów potrzebuje nowego podkładu (przekroje czołowe, poziome i pośrodkowe mózgowia, komory, opony, kończyny) |

## 4. Rodziny bez wzoru: jakich klocków potrzebują

Tak – jest w rdzeniu; częściowo – jest coś podobnego; nie – do dorobienia przez autora wzorcowego.

| rodzina | klocek | w rdzeniu |
|---|---|---|
| **Tablica powierzchni** | obraz bryły w stałym ujęciu pod spodem | częściowo – powłoka robi zatrzymany obraz sceny (`P.zdjecie`, umowa, p. 4), w pliku schematu dostępny jako `R.P.zdjecie`; miniatura też go dostaje. Do dorobienia: `R.zdjecie(…)`, które wstawi obraz na kartkę, gdy będzie gotowy, i rozłoży nazwy od zwróconych punktów. W podglądzie w odosobnieniu obraz jest zastępczy |
| | pola do dotykania z białą fugą, w odcieniach ametystu | częściowo – pola umie płytka przekroju; na dowolnym tle trzeba dorobić `R.pole` i odcienie |
| | dwie kolumny nazw z odnośnikami | częściowo – `R.odnosniki` robi prawą kolumnę |
| | nazwa dopiero po dotknięciu, wybór najbliższej rzeczy, wstęga | tak |
| **Mapa skóry** | pola w odcieniach fajansu z białą fugą, kreskowanie tam, gdzie pola zachodzą na siebie | nie |
| | dwa zarysy obok siebie (przód i tył), układ na telefon | częściowo – `pion: { pole, rysuj }` |
| **Schemat połączeń** | kule jąder, nici między nimi, wyciszanie, impuls, przecięcie | tak – `R.zwoj`, `R.nici`, `umie: ['impuls']` |
| | kolbka na końcu nici: jasna pobudza, ciemna hamuje | częściowo – `R.kolbka` trzeba ustawić ręcznie; przydałby się `R.koniec(…, { znak: 'kolbka' })`, który ustawi ją sam |
| | obwody zamknięte (nić wraca do początku) | nie próbowane |
| **Tablica porównawcza** | siatka wierszy i kolumn z nagłówkami | nie |
| | mały kawałek nici albo przekroju w komórce | tak – `R.nici` można wywołać wiele razy, `R.plytka` ma `skala` |
| | dotknięcie wiersza otwiera pełny schemat | częściowo – powłoka ma `P.schemat(id)`, rdzeń nie ma jeszcze klocka z polem dotyku |
| **Przekrój narządu** | kształt bez symetrii, pola warstw, kolumna nazw | tak – płytka z `bezOdbicia: 1` |
| | słupek warstw (pasma jedno nad drugim) i rozsuwanie pasma na drobniejsze | nie |
| | barwy tkanek z sceny oka i ucha (szkło, kość, błona naczyniowa) | częściowo – są istota szara, włókna, płyn, czucie, ruch |
| | dopisek, ile razy powiększono | tak – `R.napis` |
| **Drzewko naczyń** | naczynie zwężające się od pnia do gałęzi, tętnica i żyła w dwóch bladych barwach | częściowo – `R.tetnica` ma stałą grubość |
| | strzałki kierunku krwi | nie |
| | nazwy wzdłuż naczynia i na końcach | częściowo – `R.rzeka` działa na odcinkach nici |
| **Obieg** | iskry biegnące po trasie | tak – impuls; potrzebna barwa płynu i wiele strzałek naraz |
| | zamykanie przewężenia palcem i poszerzanie tego, co przed nim | nie („Przetnij” działa na niciach) |
| | podkład: przekrój pośrodkowy mózgowia | nie ma płytki |

Kolejność ma znaczenie: pola z białą fugą i dwie kolumny nazw przydadzą się czterem rodzinom (Tablica powierzchni, Mapa skóry, Przekrój, Przekrój narządu – razem ok. 280 schematów). Najlepiej, żeby zrobił je pierwszy z autorów wzorcowych i od razu włożył do `rdzen/`, a pozostali z nich skorzystali.

**Nowa rodzina w rdzeniu:** kod w `rdzen/`, wzór w `wzory/<kod>.js`, rozdział w `BRIEF_SCHEMAT.md`, przykład w `s/`. `nowy.mjs` sam zacznie zakładać pliki z nowego wzoru, a kontrola działa bez zmian.
