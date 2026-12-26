# KONTROLA-Z1: żyły 3D regionów brzuch, klatka, miednica, kd (146 id, 1697 naczyń) – porównane z Bochenkiem t. V, s. 177–179, 459–460, 501–509, 514–519, 522–536, 538–544
Wynik: przebiegi autorów zgodne z książką; poprawione poniższe. `sprawdz`: brzuch 2, klatka 4, miednica 3, kd 3 uwagi (uzasadnione niżej). `sklej` bez UWAG (4349 egzemplarzy). `spr_wym.py zyly`: 0 bez rysunku.
## Poprawione
- **Zlanie żż. biodrowych wspólnych:** obie żyły rozszerzają się przy ujściu do średnicy ż. głównej dolnej (był schodek z 20 na 13,6 mm).
- **Ż. przeponowa dolna prawa:** uchodziła do bocznego obwodu ż. głównej dolnej, teraz do przedniego (s. 528).
- **Żż. najmniejsze serca:** proste kreski w kształcie „V” zastąpione łagodnymi gałązkami.
- **Żyłka jelitowa cz 155:** usunięta ostra pętelka (106°). Największe załamanie w czterech regionach: 53°.
- **Zespolenia, których brakowało** (nowe łączniki, cz 901+): żż. przełykowe – ż. żołądkowa lewa (s. 540, 543); żż. przypępkowe – nabrzuszne dolne i górne po obu stronach (s. 532, 543); ż. nieparzysta krótka dodatkowa – ż. międzyżebrowa górna lewa (s. 504); splot pęcherzowy – splot maciczny (tylko ♀, s. 535–536); ż. okalająca udo przyśrodkowa – ż. zasłonowa (s. 517, 534).
- **Końce, które mijały się o 1–3,5 mm, stykają się dokładnie:** ż. nabrzuszna dolna – górna, głęboka okalająca biodro – biodrowo-lędźwiowa, zespolenie krzyżowe na tyle uda, nerkowa prawa – nieparzysta, wielka – średnia serca.
- `spr_wym.py`: dopisane nazwy kart (żż. biodrowe wspólne, nerkowe, płucne, jądrowa/jajnikowa prawa, podżebrowa prawa, piersiowa wewnętrzna).
## Sprawdzone liczbami i na obrazach
Dla głównych żył i ich pierwszych dopływów: obwód i kąt ujścia (`_kz1_ujscia.py u`), strona względem tętnicy na sześciu wysokościach (`_kz1_ujscia.py t`), 54 styki i zespolenia (`_kz1_styki.py`), załamania (`_kz1_kanty.py`). M.in.: lędźwiowe do tylnego obwodu i nad tętnicami; jądrowa lewa do dolnego obwodu nerkowej lewej; krezkowa górna na prawo, dolna na lewo od tętnicy; śledzionowa pod tętnicą; nieparzysta do tylnego obwodu głównej górnej; piersiowa wewnętrzna przyśrodkowo; międzyżebrowe nad tętnicami; biodrowe wspólne pod kątem 60°; udowa u góry przyśrodkowo, w kanale z tyłu i nieco bocznie; podkolanowa spiralnie z tyłu; odpiszczelowa 4 cm pod więzadłem pachwinowym, do przedniego obwodu udowej.
Drobne gałązki (cz wyższe niż 4) i sploty sprawdzone tylko na obrazach grupami. W silniku obejrzane 16 id (noc, komputer), przed dodaniem zespoleń; same zespolenia obejrzane w podglądzie roboczym. Motywu dzień i telefonu nie sprawdzałem.
## Zostaje
- `sprawdz`: ż. lędźwiowa I (L, P) 2 mm w trzonie; krzyżowe boczne do 2,6 mm (wejście w otwory krzyżowe); głębokie prącia 1 mm; trzy żyłki stopy 0,6–0,7 mm; grasicza P i dwie przełykowe do 1,4 mm; osierdziowa cz 11 = fałszywe trafienie (23 mm od najbliższej kości).
- **Prawa t. nerkowa wchodzi 5,6 mm w tylną ścianę ż. głównej dolnej**, podobnie tylne tętnice trzustkowo-dwunastnicze. Policzone położenia żyły w siatce co 2–3 mm: lepszego miejsca nie ma (z przodu ż. krezkowa górna i trzustka). Poprawka tylko po stronie tętnic: prawa nerkowa 4–5 mm do tyłu przy x −9…−24. Widać to dopiero przy włączonych „Tętnicach obok”.
- Pień żż. płucnych lewych przechodzi przez cienkie gałązki g. okalającej na przedsionku (do 6 mm) – też po stronie tętnic.
- Wymiary odbiegające od książki z braku miejsca w modelu: ż. główna górna 4,6 cm (książka 6–8), wrotna ok. 6 cm i 12 mm (8–10 cm, 15–20 mm).
- Ż. udowo-podkolanowa łączy się z odpiszczelową dodatkową, nie wprost z odpiszczelową (książka: „bardzo często”).
- Karty wymienianki bez żyły w 3D: „żyła pępkowa” (krążenie płodowe) i „sieć żylna grzbietowa ręki” (brak węzła, por. KONTROLA-Z2); dwie „zatoki osierdzia” to nie żyły.
## Dla składającego
Po tej kontroli przebudować: `silnik/widoki.py dane3d_zyly.json` i plansze żył. Kolejność przebudowy danych: brzuch.py → klatka.py (ok. 1,5 min) → mk_pnie.py → miednica.py → kd.py → `lib/zyly.py sklej`. Kopie sprzed zmian: `cache/kz1_kopia/`.
