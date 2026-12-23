# POK-otrzewna – raport (23.12, 13:40 UTC)
**107/107 pozycji z miejscem na modelu, 0 uwag w `sprawdz`, 74 978 trójkątów przy limicie 75 tys. (na całej postaci 3 tys.; nic już nie dokładać bez odejmowania), paczki 370 KB, dane 118 KB.** Łacina Brzuszka (otrzewna): 85/85 w drzewie; pozycje „bez miejsca” w wydruku `sprawdz otrzewna` należą do regionów watroba i zoladek (mają je tam). Toru wnętrza nie ma: otrzewna nie ma światła ani przewodów.
## Pliki
- Drzewo `pok_dane/otrzewna.json` ← `python3 pok_src/otrzewna_drzewo.py` (opisy bez zmian; dodane tylko `pow` = jak czytać model, 21 pozycji).
- Geometria `pok/otrzewna.json`, `cialo/wyjscie/pok-otrzewna.json` (worek, sieci, więzadło wątrobno-dwunastnicze), `pok-otrzewna-2.json` (reszta).
- Przebudowa po zmianie sąsiadów (ok. 40 s): `node cache/ot_dekod.mjs $PWD $PWD/cache/ot miesnie-tulow podstawa pok-zoladek pok-watroba pok-grube zenskie narzady` → `pok_src/ot_baza.py` → `ot_jama.py` → `ot_sieci.py` → `ot_reszta.py` → `ot_schemat.py` → `otrzewna.py`. Samo złożenie i sceny: `python3 pok_src/otrzewna.py` (10 s).
- Zasada: woksele 2 mm jamy brzusznej z prawdziwych ścian (mięśnie, przepona, kości), od niej odjęta przestrzeń zaotrzewnowa = worek otrzewnej; stąd ściana tylna z wypukleniami nerek, trzustki, dwunastnicy, okrężnicy i mm. lędźwiowych.
- Oglądanie: `bash cache/ot_gal.sh KAT pc,tab,tel noc id-bez-p- …`, arkusz `python3 cache/gr_ark.py KAT wynik.jpg kol szer`. Na komputerze obejrzana każda pozycja co najmniej raz; na telefonie 10, na tablecie w motywie dziennym 5. O 13:33 region przeliczony na nowo, bo zmieniły się żołądek i jelita (paczka pok-zoladek z ok. 13:28); po tym obejrzanych ponownie 13 pozycji, reszta tylko sprawdzona liczbowo (`sprawdz`).
- Testy `silnik/testy_pok.js` (pc, tel): dane, narzady, uklady, szukaj, quiz, jezyk, dotyk, cisza – dobrze (narzady i dane na wersji sprzed ostatnich poprawek). Niepowodzenia: naczynia – p-wargi bez brył i 9 podpisów w jamie ustnej (region usta, tel); strona – „bez grafiki 3D – komunikat, strona działa” (przyczyny nie szukałem). Próba tabletu w testach nie była puszczona.
## Lista kontrolna (struktura – strona – jest)
- **Budowa** 167–172: jama brzuszna, blaszka ścienna i trzewna, jama otrzewnej (przekrój poprzeczny L2), tkanka podsurowicza (wycinek ściany) – jest.
- **Położenie narządów** 170–172, 212, 222: trzy barwy na narządach + trzy przekroje (narząd na krezce, za otrzewną, przyrośnięty; ryc. 136) – jest. Krezka grzbietowa i brzuszna (nazwy z Łaciny): schemat – jest.
- **Wtórna otrzewna ścienna, pola przyrośnięcia** 171, 198–199 – jest.
- **Sieć mniejsza** 174, 201, 208–209: część zbita i wiotka, więzadła wątrobno-żołądkowe, -przełykowe, -dwunastnicze (z przewodem, tętnicą i żyłą wrotną), -okrężnicze, dwunastniczo-nerkowe, brzeg wolny – jest.
- **Sieć większa** 174, 201–203, 210–211: całość, ściana przednia i tylna z zachyłkiem dolnym w przekroju strzałkowym (ryc. 137–138), brzegi wolne, więzadło żołądkowo-okrężnicze, plamy mleczne – jest.
- **Więzadła śledziony i okrężnicy** 177, 180, 210: przeponowo-żołądkowe, żołądkowo-śledzionowe, przeponowo-śledzionowe, przeponowo-okrężnicze – jest.
- **Torba sieciowa** 174–177, 203–212: otwór, przedsionek, fałd żołądkowo-trzustkowy (z tętnicą i żyłą), cieśń, część główna, ściany, zachyłki górny, dolny i śledzionowy – jest.
- **Podział jamy** 206–207, 212–213: piętra, części prawa i lewa, torby wątrobna i przedżołądkowa, szczelina wątrobno-przeponowa, jama miednicy – jest.
- **Zachyłki** 181–183, 213–217: 5 przy dwunastnicy, 4 przy kątnicy, przyokrężnicze, międzyesowaty, biodrowo-podpowięziowy, przeponowo-wątrobny; 6 fałdów; kierunek otworu i głębokość według tekstu – jest.
- **Miednica** 184–185, 289–290: fałd pęcherzowy poprzeczny, zagłębienie odbytniczo-pęcherzowe, zachyłki przyodbytnicze, przestrzeń przedpęcherzowa; model żeński: oba zagłębienia, fałdy odbytniczo-maciczne, więzadło szerokie z trzema krezkami, więzadło wieszadłowe – jest.
- **Przednia ściana od tyłu** 185–187 (ryc. 130): 3 rodzaje fałdów (w bocznych więzadło pępkowe boczne, w nabrzusznych tętnica), 3 pary dołków – jest.
- **Przestrzeń zaotrzewnowa** 186–188, wyniosłości mm. lędźwiowych i nerek, przestrzeń podotrzewnowa – jest. **Okolice brzucha** 172–173 – jest (4, które nazywa tekst).
- Celowo pominięte: rozwój, unerwienie, chłonka, nabłonek (zakres, pkt 4 briefu). Więzadła wątroby – region watroba; krezki jelit – zoladek i grube.
## Różnice modelu względem Bochenka
- Sieć większa kończy się na z ≈ 850, ok. 3–4 cm nad spojeniem (książka: dobrze rozwinięta sięga spojenia i więzadeł pachwinowych).
- Zachyłek zadwunastniczy ma 6,5 cm (książka 8–10), bo tyle mieści część wstępująca i pozioma dwunastnicy modelu.
- Część zstępująca ściany bocznej worka przylega do okrężnicy bez krezki; w dole biodrowym końce jelit z bazy zachodzą na m. biodrowy, dlatego worek jest tam wybrzuszony.
- Torba sieciowa rozdęta do 5–14 mm, jama otrzewnej w przekroju poszerzona do ok. 2–3 mm (podane w karcie).
- Miednica żeńska: narządy z paczki „zenskie” atlasu tętnic (macica przodozgięta, daleko od odbytnicy), więc zagłębienie odbytniczo-maciczne jest płytkie i szerokie.
- Granice okolic brzucha (łuki żebrowe, wokół pępka) wyznaczone z modelu; książka nie podaje ich linii w tym tomie.
## Dobre sceny do plansz
Okolica „otrzewna” (lot), `p-otrzewna`, `p-siec-wieksza`, `p-siec-mniejsza`, `p-wiezadlo-watrobno-dwunastnicze`, `p-torba-sieciowa`, `p-torba-sciana-tylna`, `p-zachylek-sieciowy-dolny`, `p-jama-otrzewnej`, `p-podzial-jamy-otrzewnej`, `p-krezki-ogolnie`, `p-wtorna-otrzewna-scienna`, `p-wiezadla-zoladka-sledziony`, `p-zachylek-dwunastniczo-jelitowy-dolny`, `p-zachylek-kretniczo-katniczy-dolny`, `p-otrzewna-przedniej-sciany`, `p-fald-nabrzuszny`, `p-zaglebienie-odbytniczo-pecherzowe`, `p-okolice-brzucha`.

## Po kontroli (14:18 UTC)
Liczby i lista zmian: USTALENIA.md, wpis POPRAWKI-otrzewna. Nieaktualne wyżej: przebudowa (doszedł ot_popr.py), „sieć kończy się 3–4 cm nad spojeniem” (sięga teraz ok. 830, tuż nad spojenie), „zachyłek zadwunastniczy 6,5 cm” (7,8 cm), opis miednicy żeńskiej (przekrój pośrodkowy, odbytnica narysowana od nowa).
Zostaje: umocowanie narządów (s. 220–221) to zdanie w opisie położenia narządów, nie osobna pozycja.
