# ATLAS 2 (Serduszkarum) – plan przebudowy, 22.12.2026
A = /tmp/claude-0/s/560123589124/scratchpad/atlas56   R = /home/user/first-thing/serduszkarum

## Czego chce właściciel (student I roku)
„Atlas ma mieć dokładnie te same funkcje, być 100% na Bochenku”, ale obecne ryciny są brzydkie i średnio funkcjonalne, na telefonie nie da się korzystać. Najważniejsza jest poprawa całości: żeby dało się dokładnie i wygodnie chodzić po tętnicach i żyłach i żeby grafika była ładna. Telefon jest ważny, ale na drugim miejscu.
Kolejność: **najpierw wyłącznie tętnice**; żyły i układ oddechowy dopiero po skończeniu (i opublikowaniu) tętnic.
Agenci: 2–6 naraz, Opus 5.6; trudne = generał (xhigh), prostsze = pułkownik (high), drobne = chorąży (medium). Żadnego marszałka (max).

## Co jest złe w starym atlasie (nie powtarzać)
Jedna wielka kartka z ok. 30 ciasnymi ramkami; naczynia jak jednakowe rury z prążkami; blade tło, z którego nie widać, gdzie jesteśmy; podpisy nachodzą na siebie i na naczynia; schemat i opis zasłaniają pół rysunku; na telefonie wszystko ma kilka milimetrów; ciągłe malowanie płótna zacina telefon.

## Nowy pomysł: TABLICE zamiast jednej kartki
Atlas = ekran „Całość” (piękna sylwetka z głównymi pniami i dużymi polami okolic) + ok. 28 osobnych **tablic**. Każda tablica to jedna duża, skomponowana rycina jednej okolicy, na której wszystko jest czytelne. Naczynie, które wychodzi poza tablicę, ma na końcu **przejście** („dalej: Ramię →”), a w odwrotną stronę „skąd”: cała droga krwi od serca po opuszkę palca to klikanie dalej/wstecz bez zgubienia się.
- **Podkład** (kości, mięśnie, narządy; nieruchomy) = obrazek WebP w 2 rozmiarach. **Naczynia** = lekkie wektory z identyfikatorem na wierzchu. Podpisy = zwykły tekst stałej wielkości na ekranie, dokładany w miarę przybliżania.
- Podkład jest wspólny dla tętnic i żył tej samej okolicy: komponując tętnice, zostaw miejsce na żyły (dojdą później jako druga warstwa na tym samym podkładzie; tryb „Wszystko” pokazuje obie).
- Prawdziwy wygląd: naczynia mają różną grubość, zwężają się, wiją jak w naturze, przechodzą przed/za kością i mięśniem (odcinek zakryty = jaśniejszy, przerywany), rozwidlają się gładko.

### Poruszanie się (to jest sedno)
1. Dotknięcie naczynia: naczynie i cała droga krwi od serca świecą, reszta przygasa; opis obok (PC) albo w wysuwanym pasku u dołu (telefon), nigdy nie zasłania wybranego naczynia.
2. W opisie: nazwa polska, łacińska/angielska, skąd odchodzi (klik), gałęzie po kolei (klik), „poprzednia / następna gałąź tego samego pnia”, strony Bochenka, opis, okolica, zespolenia (klik).
3. Droga krwi jako okruszki u góry (komora lewa › aorta wstępująca › łuk › …), każdy klikalny; strzałki na klawiaturze: góra = pień, dół = pierwsza gałąź, lewo/prawo = sąsiednia gałąź.
4. Przejścia między tablicami w miejscu, gdzie naczynie wychodzi za kadr. Kliknięcie naczynia z innej tablicy (z wyszukiwarki, schematu, opisu) samo otwiera właściwą tablicę i przybliża naczynie.
5. Przesuwanie i szczypanie płynne jak w mapach; pole dotyku naczynia min. 24 px także przy cienkich gałązkach (wygrywa najbliższe, przy remisie cieńsze).
6. Telefon: tablica pionowa na całą szerokość, jeden rząd narzędzi, reszta w menu; przyciski min. 44 px.

### Funkcje, które MUSZĄ zostać (pełna lista po przeczytaniu źródeł: A/FUNKCJE.md)
Wyszukiwarka; okolice; przełącznik Tętnice/Żyły/Oddechowy/Wszystko; Rozwiń wszystko / Zwiń (poziomy szczegółów); Podpisy; Numerki; Sprawdź się (wszystkie rodzaje pytań); Schemat rozgałęzień z poziomami orientacyjnymi; panel opisu; droga krwi; legenda (linia przerywana, przecięty koniec); tablice i ich litery; +/−/dopasuj/pełny ekran; język łacina/angielski (cialko:lang); podgląd-karta w notatce; otwieranie z notatek i z innych zakładek na konkretnym naczyniu; zapamiętany stan (klucz `naczyniarum:mapa-tetnic:v2` – nie psuć, stare zapisy mają działać); interfejs testowy `_t`.
Do czasu nowych żył i oddechowego przełącznik „Żyły/Oddechowy/Wszystko” otwiera dotychczasowy (stary) atlas w tych trybach – nic nie znika.

## Dane i źródła
- `R/data/mapa_tetnic.json` – 301 tętnic (drzewo, id, nazwy, strony, opisy). **Id się nie zmieniają.** Opisy poprawiamy tylko, gdy nie zgadzają się z Bochenkiem (zmiana + strona w raporcie).
- Bochenek t. V jako tekst: `S/brz56/zrodla/tekst/t5_s287.txt` (S = /tmp/claude-0/s/560123589124/scratchpad; numer = strona książki; przy pierwszym czytaniu sprawdź numer w nagłówku strony, sąsiednie pliki mogą być przesunięte o 1), obrazy stron: `S/brz56/zrodla/strony/t5_s287.png` (droższe, tylko gdy trzeba zobaczyć kształt). Układ oddechowy: t. IV (`t4_s…`). Notatka: `R/data/notatka/naczynia.md`.
- Nic z pamięci. Rysunek własny – fakty z książki, kompozycja nie. Skanów, tekstu książki ani danych osobowych NIE kopiować do repozytorium ani do plików atlasu.
- Gotowe, zatwierdzone rysunki narządów do ponownego użycia: `S/brz56/ryc/src/*.py` (żołądek, wątroba, trzustka, jelita, nerki, miednica, macica, gardło, język, zęby, głowa z boku…), biblioteka `S/brz56/ryc/ryclib.py`, zasady `S/brz56/BRIEF_RYCINY.md` (styl i bryła obowiązują; kontrakt 380 px nie).

## Tablice tętnic (każde id ma dokładnie jedną tablicę główną; może się powtarzać na innych jako tło)
| nr | id tablicy | co pokazuje | tętnice główne |
|---|---|---|---|
| 1 | calosc | postać od przodu, pnie, pola okolic | pnie (tylko powtórzenia) |
| 2 | serce | serce od przodu i od tyłu | aorta wstępująca, wieńcowe z gałęziami |
| 3 | aorta-piersiowa | łuk i aorta piersiowa na tle kręgosłupa, tchawicy, przełyku | łuk, pień ramienno-głowowy, szyjna wsp. prawa, podobojczykowa prawa, aorta piersiowa, gg. trzewne, tt. przeponowe górne, podżebrowa, międzyżebrowe tylne |
| 4 | klatka-przod | przednia ściana klatki od środka | piersiowa wewnętrzna z gałęziami |
| 5 | szyja | szyja z boku, głęboko | szyjna wspólna, szyjna zewn. i wewn. (część szyjna), tarczowa górna z gałęziami, podobojczykowa, pień tarczowo-szyjny i żebrowo-szyjny z gałęziami, kręgowa (część szyjna) |
| 6 | glowa-bok | głowa z boku, powierzchownie | twarzowa z gałęziami, potyliczna, uszna tylna, skroniowa powierzchowna z gałęziami |
| 7 | jezyk-gardlo | język i boczna ściana gardła | językowa z gałęziami, gardłowa wstępująca, podniebienna wstępująca, migdałkowa |
| 8 | szczekowa | dół skroniowy i podskroniowy po zdjęciu żuchwy | szczękowa – trzy części z gałęziami, oponowa środkowa |
| 9 | jama-nosowa | ściana boczna nosa, przegroda, podniebienie | klinowo-podniebienna, podniebienna zstępująca, sitowe (powt.) |
| 10 | ucho | jama bębenkowa i kanały kości skroniowej | bębenkowe, rylcowo-sutkowa, strzemiączkowa, szyjno-bębenkowa, kanału skrzydłowego, błędnika |
| 11 | mozg | podstawa mózgu + powierzchnie półkul | koło tętnicze, szyjna wewn. (mózgowa), mózgowe, łączące, naczyniówkowa, podstawna, móżdżkowe |
| 12 | oczodol | oczodół od góry i od przodu | oczna z gałęziami |
| 13 | rdzen | rdzeń kręgowy, przekrój i odcinek | kręgowa – gg. rdzeniowe, tt. rdzeniowe, g. grzbietowa i rdzeniowa międzyżebrowych |
| 14 | pacha | bark i dół pachowy; łopatka od tyłu | pachowa z gałęziami, nadłopatkowa (powt.), sieć łopatkowa |
| 15 | ramie | ramię i łokieć od przodu i tyłu | ramienna, głęboka ramienia, poboczne, wsteczne |
| 16 | przedramie | przedramię, strona dłoniowa i grzbietowa | promieniowa, łokciowa, międzykostne |
| 17 | reka (wzorzec, do odbicia na lewą) | dłoń i grzbiet ręki | łuki dłoniowe, śródręcza, palców, gałęzie nadgarstka |
| 18 | aorta-brzuszna | tylna ściana brzucha | aorta brzuszna, lędźwiowe, przeponowa dolna, nadnerczowe, nerkowa, jądrowa/jajnikowa, krzyżowa pośrodkowa |
| 19 | pien-trzewny | żołądek, wątroba, śledziona, trzustka | pień trzewny z gałęziami |
| 20 | krezkowe | jelita rozłożone | krezkowa górna i dolna z gałęziami |
| 21 | miednica-meska | połowa miednicy od strony przyśrodkowej | biodrowe wspólna i wewnętrzna, gałęzie ścienne i trzewne |
| 22 | miednica-zenska | jw. u kobiety | maciczna (powt. reszty) |
| 23 | krocze | krocze i prącie od dołu / z boku | sromowa wewnętrzna z gałęziami |
| 24 | pachwina | przednia ściana brzucha i pachwina | biodrowa zewn., nabrzuszna dolna, okalające biodro, nabrzuszna powierzchowna, sromowe zewn. |
| 25 | udo | udo od przodu i od tyłu | udowa, głęboka uda z gałęziami |
| 26 | kolano | dół podkolanowy i sieć kolana | podkolanowa z gałęziami, zstępująca kolana |
| 27 | podudzie | podudzie od przodu i od tyłu | piszczelowe, strzałkowa z gałęziami |
| 28 | stopa | grzbiet i podeszwa | grzbietowa stopy, łukowata, podeszwowe, łuk podeszwowy |

## Etapy
**0. (22.12 do 17:40, jeden agent, generał) Wzorzec.** Format tablicy, biblioteka, kontrola, działająca przeglądarka i jedna tablica zrobiona na gotowo (`reka`). To ustala wygląd i zasady dla reszty.
**1. (start 17:43) Tętnice**, najwyżej 6 naraz:
| zlecenie | tablice | stopień |
|---|---|---|
| SILNIK | pełna przeglądarka ze wszystkimi funkcjami, telefon, sprawdzian, schemat, wyszukiwarka, podgląd-karta | generał |
| T1 | calosc, serce, aorta-piersiowa | generał |
| T2 | szyja, glowa-bok, jezyk-gardlo | generał |
| T3 | szczekowa, jama-nosowa, ucho | generał |
| T4 | mozg, oczodol, rdzen | generał |
| T5 | pacha, ramie, przedramie | generał |
| T6 | aorta-brzuszna, pien-trzewny, krezkowe | pułkownik |
| T7 | miednica-meska, miednica-zenska, krocze | generał |
| T8 | klatka-przod, pachwina | pułkownik |
| T9 | udo, kolano | pułkownik |
| T10 | podudzie, stopa | pułkownik |
| K1–K3 | sprawdzenie rycin i opisów z Bochenkiem, słowo po słowie, i poprawki | pułkownik |
| S | złożenie, testy na 4 szerokościach × 2 języki, porównanie z listą funkcji | chorąży |
Potem publikacja tętnic.
**2. (następny limit) Żyły** na tych samych podkładach + tablice własne (zatoki opony, żyły mózgu, nieparzyste, wrotna, powierzchowne kończyn) **i układ oddechowy** (458 struktur: nos, zatoki, krtań – chrząstki, więzadła, mięśnie, wnętrze – tchawica i oskrzela, płuca, segmenty, opłucna, śródpiersie; ok. 14 tablic). Osobny podział po skończeniu tętnic. Na końcu stary silnik znika.

## Zasady dla agentów
Dziennik `A/dziennik/<zlecenie>.md` po każdym kroku (kto przejmie po przerwie, zaczyna od niego). Pliki tylko swoje. Bez gita, bez publikacji, bez uruchamiania innych agentów, bez wysyłania czegokolwiek na zewnątrz. Żadnych twarzy/stworków z narządów i przedmiotów; zwykły rysunek człowieka jest w porządku. Płynność: nic nie rusza się bez przerwy.
