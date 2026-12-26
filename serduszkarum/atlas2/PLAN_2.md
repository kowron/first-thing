# ATLAS 2 – etap 2: ŻYŁY i UKŁAD ODDECHOWY (uzupełnienie PLAN.md; zasady stamtąd obowiązują)
Tętnice (28 tablic) są gotowe i opublikowane. Teraz to samo dla żył (279, `R/data/mapa_zyl.json`, t. V s. 456–545, notatka naczynia.md) i układu oddechowego (458 struktur, `R/data/mapa_odd.json`, t. IV `S/brz56/zrodla/tekst/t4_sNNN.txt` s. 2–163, notatka oddechowy.md). Id bez zmian. Po tym etapie stary atlas znika.

## Zasada żył
Żyły leżą na TYCH SAMYCH podkładach co tętnice, w osobnym pliku `A/tablice/<tablica>.zyly.json` (skrypt `A/src/<tablica>.zyly.py`, importuje kształty i osie z `<tablica>.py`, podkładu nie maluje od nowa). Przełącznik: Tętnice = żywe tętnice, Żyły = żywe żyły (tętnice najwyżej blade), Wszystko = jedno i drugie. Żyła biegnie obok tętnicy tam, gdzie mówi Bochenek (przyśrodkowo/bocznie/z przodu), żyły towarzyszące = para po obu stronach tętnicy. Kolor: przygaszony granat z jaśniejszym pasmem światła, cieńsza ściana, przekrój większy niż tętnicy, przebieg łagodniejszy, sploty jako siatki. Kierunek: krew płynie DO serca – `pts` od obwodu do ujścia, `do=` żyła, do której uchodzi; w drzewie dzieci = dopływy. Podpisy żył mogą zająć inne miejsca niż podpisy tętnic (nie są widoczne razem, poza trybem Wszystko, gdzie silnik ukrywa nachodzące).

## Nowe tablice
Żyły: `zatoki` (zatoki opony twardej: strzałkowo i podstawa czaszki od góry, zatoka jamista, wypustowe, śródkościa), `nieparzyste` (tylna ściana klatki od przodu z ż. nieparzystą, nieparzystą krótką, międzyżebrowymi; aorta usunięta lub odcięta), `wrotna` (ż. wrotna z dopływami i zespoleniami wrotno-czczymi, wątroba uniesiona), `zyly-kg` i `zyly-kd` (żyły powierzchowne kończyny górnej / dolnej, skóra zdjęta).
Oddechowy: `odd-calosc` (przegląd: drogi oddechowe i płuca w sylwetce, z polami okolic jak `calosc`), `nos` (nos zewnętrzny: powierzchnia, szkielet i chrząstki, mięśnie), `jama-nosowa-sciany` (ściana boczna z małżowinami, przewodami i ujściami; przegroda), `zatoki-nosa` (zatoki przynosowe w rzucie i na przekroju czołowym), `krtan-chrzastki` (od przodu, od tyłu, chrząstki osobno), `krtan-wiezadla` (połączenia, błony, stawy), `krtan-jama` (przekrój strzałkowy i czołowy, wejście od góry, głośnia), `krtan-miesnie`, `tchawica` (tchawica, rozdwojenie, oskrzela główne, ściana w przekroju), `oskrzela` (drzewo oskrzelowe: płatowe i segmentowe, dalej oskrzeliki i pęcherzyki), `pluco-prawe`, `pluco-lewe` (powierzchnia żebrowa i śródpiersiowa, wnęka, wyciski, płaty), `segmenty` (segmenty obu płuc), `naczynia-pluc` (tt. i żż. płucne, segmentowe, oskrzelowe, węzły), `oplucna` (przekrój poprzeczny i czołowy, zachyłki), `granice-oplucnej` (rzut płuc i opłucnej na klatkę od przodu i z tyłu), `srodpiersie`.
Gardło (część nosowa, ustna, krtaniowa) → `jama-nosowa-sciany` / `krtan-jama`.

## Struktury oddechowe to nie tylko rurki
Chrząstka, mięsień, fałd, powierzchnia, brzeg, otwór, płat, segment = **obszar** (wielokąt z id, dotykalny, podświetlany złotą obwódką i lekkim wypełnieniem), **linia** (brzeg, granica) albo **punkt** (kąt, wyrostek). Dokładny format: `A/KONTRAKT_2.md` (pisze go SILNIK2 na samym początku). Rysunek jest w podkładzie, obszar dokładnie pokrywa się z tym, co namalowane. Stare zachowanie zostaje: ponowne dotknięcie tego samego miejsca schodzi do części głębszej/mniejszej.

## Podział
| zlecenie | zakres | stopień |
|---|---|---|
| SILNIK2 | najpierw (do 20 min) biblioteka, kontrola, podgląd, spis i KONTRAKT_2.md dla żył i obszarów + próbka; potem przeglądarka: trzy układy i „Wszystko”, usunięcie starego atlasu | generał |
| Z1 | zatoki (nowa), mozg, oczodol, rdzen (sploty kręgowe) | generał |
| Z2 | szyja, glowa-bok, szczekowa (splot skrzydłowy), jezyk-gardlo, jama-nosowa, ucho – tylko te żyły, które są w danych | generał |
| Z3 | nieparzyste (nowa), wrotna (nowa), aorta-brzuszna, pien-trzewny, krezkowe | generał |
| Z4 | serce, aorta-piersiowa (ż. główna górna, ramienno-głowowe), klatka-przod, calosc | generał |
| Z5 | miednica-meska, miednica-zenska, krocze, pachwina | pułkownik |
| Z6 | zyly-kg (nowa), pacha, ramie, przedramie, reka | pułkownik |
| Z7 | zyly-kd (nowa), udo, kolano, podudzie, stopa | pułkownik |
| O1 | nos, jama-nosowa-sciany, zatoki-nosa | generał |
| O2 | krtan-chrzastki, krtan-wiezadla, krtan-jama, krtan-miesnie | generał |
| O3 | odd-calosc, tchawica, oskrzela | pułkownik |
| O4 | pluco-prawe, pluco-lewe, segmenty, naczynia-pluc | generał |
| O5 | oplucna, granice-oplucnej, srodpiersie | pułkownik |
| KZ1–KZ3, KO1–KO2 | sprawdzenie z Bochenkiem i poprawki | pułkownik |

## Uzupełnienie tętnic (brakowało w danych, są u Bochenka; id dodane 22.12)
Dorysować na istniejących tablicach (`<tablica>.py`, tylko naczynia): Z6 – `t-posrodkowa` (przedramie, s. 349), `t-gleboka-ramienia--g-naramienna`, `t-odzywcza-kosci-ramiennej` (ramie, s. 336), `t-powierzchowna-faldu-lokciowego` (ramie, s. 338), `gg-podlopatkowe` (pacha, s. 324); Z3 – `t-nadnerczowa-dolna` (s. 369), `t-ledzwiowa-najnizsza` (s. 390) na aorta-brzuszna. Opisy („i”) dopisać do swojego raportu danych.
