- 23:27 UTC [WYGLĄD] (diamentowy generał) start: czytam opis, robię arkusze zrzutów ze wszystkich krain i mikroświatów.
- 23:29 UTC [WYGLĄD] arkusze z 43 miejsc obejrzane (podglad/wyg/przed_ark1–6.jpg); najbardziej mdłe: przełyk, gardło, przewody międzypłacikowe ślinianki i trzustki (sama różowa mgła), przewody żółciowe, przewody trzustkowe i ślinianek, szczelina dziąsłowa i ozębna, rowek brodawki, podśluzówka przełyku, zatoki wątroby, cewki ślinianek.
- 23:38 UTC [WYGLĄD] wspólne światło (cień barwny, połysk, kontrast, mgła z głębią) i 10 miejsc przerobione; trwają poprawki po zrzutach.
- 23:40 UTC [WYGLĄD] 10 miejsc przerobionych, oglądam wszystkie 43 po zmianach; potem płynność i arkusz przed/po.
- 23:55 UTC [WYGLĄD] arkusz przed/po zapisany (gra/podglad/wyglad_przed_po.jpg), budowa cache/pt/w1; sprawdzam przejścia i nowe miejsca BUDOWY pod nowym światłem.

## Co zrobione
- Arkusze: 43 krainy i mikroświaty po 2 widoki (1180×820), przed i po. Porównanie: gra/podglad/wyglad_przed_po.jpg (15 par), zrzuty: gra/podglad/wyg/przed i /po, arkusze sprzed: gra/podglad/wyg/przed_ark1–6.jpg.
- **Wszędzie** (silnik/tkanka.js): barwny cień w zagłębieniach, mokry połysk, kontrast, mgła z głębią i płynącymi smugami; tło liczone tylko tam, gdzie je widać.
- **Najbardziej mdłe, przerobione:** (1) przełyk – podłużne żyły, relief, śluz spływający po ścianie; (2) gardło (i śluzówka jamy ustnej) – naczynia, relief, głębia; (3) przewody międzypłacikowe ślinianek i trzustki – zamiast różowej pustki widać dalszy przewód, płyną krople wydzieliny; (4) główne przewody ślinianek i trzustki – przejrzysty sok zamiast szarej smugi; (5) drogi żółciowe – czerwona śluzówka, złotozielona żółć; (6) cewki mieszana i śluzowa, wstawki; (7) zatoki wątroby; (8) rowek brodawki; (9) szczelina dziąsłowa i ozębna; (10) podśluzówka przełyku i przestrzeń wrotna.
- **Lżejsze poprawki barw i mgły:** jelito grube (też drzewka naczyń), wyrostek, kanał odbytu, kanalik żółciowy i Heringa, wnętrze hepatocytu, komórka prążkowana, ściana jelita i żołądka.
- **Płynność:** czas klatki mierzony obok budowy sprzed zmian (grafika programowa): większość miejsc od −18% do +2%, przewód prążkowany/międzypłacikowy ślinianki +2 do +6%; trójkąty i rysowania bez zmian (w przewodach +1–3 rysowania). Na prawdziwym tablecie nie mierzone.
- **Sprawdzone:** 86 zrzutów bez błędów, zwykły start gry z palcem bez błędów, przejście przez wpust i ujście ślinianki – bez zmian w ruchu. Ruchu, kamery, fizyki i treści nie ruszałem.

## Dla scalającego
- Skrypty b1_wepnij.py i b2_wpnij.py przechodzą po tych zmianach w całości. b3_wpnij.py puszczony PO b1 zgłasza jedno miejsce do wpięcia ręcznego w gra.js (tabela mikroświatów, 'krypta-okreznicy': 'sciana-jelita') – to kolizja z b1, nie z wyglądem. na_wepnij.sh nie sprawdzałem.
- Pliki swiat/ i silnik/ brać z gra/, nie z kopii gra_b*, gra_n (tam stary wygląd). W kopiach zmieniły się też: usta-material.js, wnetrze-zeba.js, pecherzyk-trzustkowy.js, okreznica.js, wyrostek.js – wpinać skryptem, nie nadpisywać.
- Obejrzałem 11 z 12 nowych miejsc BUDOWY 1–3 pod nowym światłem (splotu nerwowego nie udało się otworzyć skokiem): wyglądają dobrze; nasady mikrokosmków w kanaliku komórki okładzinowej, enterocycie i kolonocytach były prawie czarne – potem złagodziłem kontrast w ciemnych miejscach, ale tych trzech już nie oglądałem.

## Zostaje
- Przewód międzypłacikowy trzustki tuż przed ujściem: przed maskotką jest ogromne światło przewodu głównego, więc nadal głównie mgła (ze smugami i kroplami).
- Krypta migdałka i naczynie wyspy: nieruszane, bo są zamykane.

DO PRÓBY: cache/pt/w1.out.js (sha1 c2ade0f83ef9, z katalogiem cache/pt/w1/). Kopia źródeł sprzed zmian: cache/wyglad_przed_gra.

00:01 UTC WYGLĄD GOTOWY
