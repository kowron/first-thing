# BUDOWA-2 (diamentowy generał), 23.12: cztery nowe miejsca grupy 2

## Co jest gotowe
Pliki w `gra/swiat/` (nic innego w gra/ nie ruszone; nowe miejsca NIE są jeszcze wpięte):
- `pod-sluzem.js` – Pod warstwą śluzu żołądka (1 j. = 8 µm, 384 j.): bruk komórek śluzowych ze stropem ze śluzu → ubytek (kwaśny sok, H. pylori) → znów pod śluzem → ściana dołka → cieśń z dzielącymi się komórkami macierzystymi.
- `komorka-okladzinowa.js` – Wnętrze komórki okładzinowej (1 j. = 0,5 µm, 390 j.): kanalik (spoczynek ⇄ pobudzenie co 32 s) → pas wydłużonych pęcherzyków → mitochondria, jądro pośrodku, aparat Golgiego → podstawa z wymiennikami i naczyniem.
- `komorka-dokrewna.js` – Komórka dokrewna (1 j. = 0,3 µm, 384 j.): szczyt z receptorami → szyjka między enterocytami (w ścianie widać sąsiadkę typu zamkniętego) → podstawa z jądrem i ziarnistościami → tkanka łączna z nerwem i mięśniem → naczynie włosowate z okienkami.
- `komorka-trzustkowa.js` – Komórka pęcherzykowa trzustki (1 j. = 0,2 µm, 392 j.): siateczka szorstka i jądro → aparat Golgiego → wakuole zagęszczające → magazyn ziaren zymogenu → obwódki zamykające → światło pęcherzyka z komórką śródpęcherzykową.
- `nowe-2.js` (rejestr trzech mikroświatów), `nowe-2-klocki.js` (wspólne; korzysta z `nowe-1-klocki.js` BUDOWY-1), `nowe-2-podpisy.js` (39 struktur do podpisów + która karta co podświetla).

## Jak wpiąć (WPIĘCIE-NAUKI)
1. `python3 gra/narzedzia/b2_wpnij.py [katalog gry]` – 17 zamian „stary tekst → nowy”, można puścić dwa razy. Gdy czegoś nie znajdzie (bo plik zmienili inni), pisze „RĘCZNIE” i początek szukanego tekstu; nowy tekst jest w skrypcie obok. Sprawdzone na świeżej kopii gra/ o 23:33: 17 z 17.
2. budowa wersji 2, potem `W2R=<katalog budowy> node gra/narzedzia/b2_podpisy.js [katalog gry]` – wpisuje miejsca podpisów do tresc/podpisy.json i (jeśli jest) tresc2/struktury_kart.json; potem budowa jeszcze raz.
3. `trasa_licz2.mjs --braki` i `tematy_licz.mjs --2`: rozłożenie kuleczek. W modułach pole `karty` ma już miejsca nowych kart (niżej).

### Wejścia (robi je skrypt)
| z | wpis | cel |
|---|---|---|
| swiat/dno-trzon.js, `wejscia` | id `pod-sluz`, u .85, th .65, „Zanurkuj pod śluz” | `pod-sluzem` |
| swiat/gruczol-zoladkowy.js, `wejscia` | id `do-okladzinowej`, s 31.1, th −1.06 (środek komórki okładzinowej, 22 j. od „w głąb ściany”), „Wejdź do kanalika komórki okładzinowej” | `komorka-okladzinowa` |
| swiat/dwunastnica.js, `wejscia` | id `dokrewna`, u .80, th −.55 (za brodawką większą, druga ściana), „Wejdź do komórki dokrewnej” | `komorka-dokrewna` |
| swiat/pecherzyk-trzustkowy.js, wejście `miedzy-komorki` | `rura: 'komorka-t'` zamiast `'wyspa'`, „Wejdź do komórki pęcherzykowej” | świat `komorka-trzustkowa` dodany w trzustka.js (przejścia `komorka-t`, `zkomorki-t`, `zkomorki-t2`) |
- W dnie i trzonie nie ma miejsca oddalonego o 25 wysokości od dołeczka (cały odcinek ma ich 27), więc wejście jest na szczycie fałdu, 18 wysokości dalej, nad sokiem.
- Wyspa i jej naczynie: pliki nietknięte, wejście zastąpione komórką.

### Zmiany w silniku (też w skrypcie, wszystkie małe)
- gra.js: mikroświat drugiego stopnia może mieć własną skalę (`wlasna: true`) i koniec, z którego wraca się do rodzica (`koniecWroc`); otwór w ścianie rodzica dopasowany do wielkości wejścia; skok z mapy do każdego mikroświata drugiego stopnia; przy okazji naprawione: rodzic drugiego stopnia wisiał widoczny w środku dziecka (`visible = undefined`).
- wrogowie/kwas.js: własny napis ostrzeżenia (`napis`), bo w ubytku śluzu nie tryska komórka okładzinowa.

## Miejsca kart (pole `karty`)
- pod-sluzem: k-zoladek-nablonek 84, k-zoladek-wrzody 230, k-dolki-zoladkowe 268, k-szyjka-sluzowe 296 (półka), k-zoladek-ciesn 352.
- komorka-okladzinowa: k-kanalik 100 (nisza), k-spoczynek-okladzinowej 184, k-okladzinowa 232, k-kwas-etapy 290, k-wymiennik 338, k-pobudzenie 352, k-czynnik-wewnetrzny 365.
- komorka-dokrewna: k-dokrewne-typy 26, k-jc-dokrewne 50, k-dokrewne-nazwy 104 (tej karty nie ma w tresc2, wpis można usunąć), k-dokrewne-ec 172, k-rakowiak 206, k-dwie-drogi 274, k-dokrewne-is 288, k-dokrewne-kmo 352, k-dokrewne-ln 366.
- komorka-trzustkowa: k-16-komorka-pecherzykowa 92, k-16-enzymy-trzustkowe 184, k-16-ochrona-samotrawienie 284, k-16-trzustka-regulacja 371. Karty „Trzustka a ślinianka” jeszcze nie ma; miejsce: ok. s 378.
- Te same karty są dziś także w starych miejscach (gruczoł, odźwiernik, czcze, kręte, pęcherzyk) – przy wpięciu usunąć je stamtąd, żeby kuleczka była jedna.

## Sprawdzone (kopia gra_b2, budowa cache/pt/b2)
- Bot, zwykły chód: każde miejsce w obie strony bez utknięcia, 114–133 s w jedną stronę; najdłuższy postój 6 s (trzustkowa, w drodze powrotnej przy zwężeniu szczytu).
- pt_zderzenia na całej długości wszystkich czterech: blokady 0–2 na miejsce (pojedyncze próby przy skosie), przenikania tylko tam, gdzie próba zaczynała się w środku filaru śluzu.
- Przejścia: wejście i wyjście we wszystkich czterech, z obu końców; „w głąb ściany” z gruczołu działa jak dotąd.
- Telefon: 31–179 tys. trójkątów, 13–27 rysowań; tablet do 204 tys. (kanalik); praca procesora jak w gruczole. Ziarnistości, kwas i napisy działają.
- Podpisy obejrzane na właściwych strukturach (z podpisy.js z kopii NAUKI, bo stary nie pokazywał ich w mikroświatach).
- Arkusze: gra_b2/podglad/pt/ost.jpg (tablet), fin1.jpg i fin2.jpg (telefon), por.jpg (obok hepatocytu, zatoki, kosmka i gruczołu).

## Uproszczenia, o których warto wiedzieć
- Warstwa śluzu, szyjka komórki dokrewnej i szpary między cysternami są poszerzone, żeby dało się przejść; pompy, wymienniki, anhydraza i rybosomy są powiększone (podpisy to mówią).
- Dołki na płaskowyżu są zatkane śluzem i płytkie, żeby nikt w nich nie utknął; w dół schodzi się ostatnim.
- Na prawdziwym telefonie i tablecie jeszcze nie sprawdzone.
