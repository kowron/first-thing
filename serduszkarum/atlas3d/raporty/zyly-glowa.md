# Raport: żyły, region „glowa” (50/50 id, 250 naczyń)
Skrypt `zyly_src/glowa.py` (ok. 1 min) + `zyly_src/glowa_nar_z.py` → `zyly/glowa.json`. `sprawdz glowa`: 0 problemów. Można puszczać od nowa bez strat (czyta gotowe `klatka`, `zatoki`, `kg` jako rodziców i przeszkody).
Kontrole: `_glowa_kol.py 0.45` (prawdziwe strony, żyły × tętnice i żyły × żyły), `_glowa_skora.py` (co wystaje przed skórę), `_glowa_prz.py` (przekroje z podpisami), `_glowa_pod.py` (podgląd), `_glowa_sil.sh arkusz id…` (zrzuty z silnika).
## Skąd przebiegi
Baza ma tylko dolne 3 cm ż. szyjnej wewnętrznej, więc wszystko własne: punkty z przekrojów (mięśnie i narządy z paczki ciała, kości, skóra), żyły towarzyszące wzdłuż gotowych tętnic, reszta układana automatycznie obok tętnic, kości i innych żył.
- Ż. szyjna wewnętrzna lewa i prawa osobno (prawa grubsza, s. 483); opuszka dolna przy kącie żylnym, opuszka górna = początek zatoki esowatej.
- Ż. twarzowa: prosto, ku tyłowi od tętnicy; do szyjnej wewnętrznej na wysokości kości gnykowej, bocznie od t. szyjnej zewnętrznej; przy kącie żuchwy przyjmuje zażuchwową.
- Ż. szyjna zewnętrzna: cz 0 = pień i korzeń przedni (do zażuchwowej), cz 1 = korzeń tylny (uszna tylna + potyliczna).
- Ż. potyliczna: cz 0 powierzchowna → szyjna zewnętrzna, cz 10 głęboka wzdłuż tętnicy → szyjna wewnętrzna (s. 480, 484).
- Sploty (siatki oczek): skrzydłowy (14 odcinków + dopływy), gardłowy (z mostkami przez linię pośrodkową), tarczowy nieparzysty, stawu skroniowo-żuchwowego, jamiste małżowin i przegrody nosa.
- Zespolenia doprowadzone do wspólnych punktów: głęboka twarzy ↔ splot skrzydłowy, podbródkowa ↔ towarzysząca n. podjęzykowemu, skroniowa środkowa ↔ skroniowa głęboka, splot gardłowy ↔ skrzydłowy, tarczowe górne ↔ splot tarczowy, kątowa ↔ druga strona, kątowa ↔ nadbloczkowa / nadoczodołowa / nosowo-czołowa.
## Decyzje zgodne z książką, inne niż rodzic w drzewie
- Ż. szyjna głęboka uchodzi do ż. kręgowej (`od='z-kregowa'`, wspólny pień, s. 482: „przeważnie”), w drzewie: ż. ramienno-głowowa.
- Ż. potyliczna cz 10 ma `od='z-szyjna-wewnetrzna'`.
## Znane drobiazgi
- Na sklepieniu między kością a skórą mieści się jedna warstwa naczyń: tam, gdzie żyła krzyżuje tętnicę, rury nachodzą na siebie o 1–1,8 mm (ok. 6 skrzyżowań).
- W otworze szyjnym t. oponowa tylna i żż. oponowe (gardłowe) wchodzą w opuszkę górną i zatokę esowatą (1,4–2,6 mm).
- Przy kącie żylnym ż. kręgowa (region zatoki) zaczyna się wewnątrz ujścia ż. szyjnej wewnętrznej (nakładanie 2,3–3,7 mm, w samym ujściu).
- `sklej` dociąga do ż. szyjnej wewnętrznej kilka początków regionu zatoki (skalista dolna, splot kanału podjęzykowego, kanalik ślimaka) o 1–2,2 mm.
- Ż. kątowa w kąciku oka wystaje ok. 2,6 mm przed skórę bazy (skóra ma tam szparę powiekową; punkt styku z zatokami jest stały).
- Gałązki uszne i przeduszne leżą na małżowinie (osobna siatka), dlatego `_glowa_skora.py` je wypisuje.
- W silniku obejrzane osobno 31 z 50 id (motyw noc, komputer); pozostałe tylko jako gałęzie na tych ujęciach. Motyw dzień i telefon nieoglądane.
- `spr_wym.py zyly`: karta „żyły tarczowe dolne” (z-brc) nie łączy się po nazwie z `z-tarczowa-dolna` (narysowana po obu stronach) – trzeba dopisać dopasowanie.
