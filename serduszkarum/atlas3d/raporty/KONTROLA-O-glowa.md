# KONTROLA-O-glowa – nos, jama nosowa, zatoki, gardło, krtań (23.12, 07:44–08:40 UTC)
Zakres: 251 pozycji (249 + dwie nowe: `o-przewod-nosowo-lzowy`, `o-chrzastka-klinowata`). Porównane z Bochenkiem t. IV s. 2, 4–9, 12–24, 28, 30–51, 54–58, 61–66 i obejrzane w silniku (komputer 1200×800: wszystkie; telefon, tablet, dzień, prawa strona: wyrywkowo). `lib/odd.py sprawdz glowa`: 0 uwag; `silnik/testy_odd.js`: 20/20 (08:40 UTC).

## Błędy merytoryczne – poprawione
| Pozycja | Było | Jest (strona) |
|---|---|---|
| próg nosa, przedsionek, warstwa skórna wewn. | pionowa granica przez całą jamę | górny brzeg odnogi bocznej chrząstki skrzydłowej większej (s. 9) |
| rowek węchowy | pod blaszką sitową | pod grzbietem nosa, od przedsionka do sklepienia, przed groblą (s. 15) |
| przegroda nosa | dziura między chrząstką a kością, pusta blaszka pionowa | pełna: chrząstka + blaszka pionowa + lemiesz + wyrostek tylny między nimi (s. 6, 13, ryc. 1) |
| małżowina dolna | koniec tylny 5 mm przed nozdrzami | od okolicy progu nosa do ok. 1 cm przed nozdrzami tylnymi (s. 16) |
| nozdrza tylne | pionowa rama szersza od światła | na tylnym brzegu lemiesza, wys. 28 mm (s. 13) |
| gruczoły nosowe | w przewodzie dolnym | na małżowinach środkowej i dolnej (s. 22) |
| okolica węchowa | prostokąt także nad przodem małżowiny środkowej | małżowina górna z przewodem i skrawek środkowej (s. 23) |
| ciemiączko tylne | nad wyrostkiem haczykowatym | między jego tylną częścią a przyczepem małżowiny dolnej (s. 18, 20) |
| dno jamy nosowej | kawałki kości w pustce | przednie 3/4 wyrostek podniebienny, tylna 1/4 blaszka pozioma, przekrój od góry (s. 13) |
| przewody przysieczne | obok kanału | w kanale przysiecznym kości z modelu (s. 14) |
| gruczoły krtaniowe | ukryte pod śluzówką | na niej: przedsionek, fałd kieszonki, między nalewkowatymi; bez warg głosowych (s. 49) |
| grobla nosa, przedsionek przewodu środkowego | prostopadłościany | łukowaty fałd; pole pod nim (s. 15) |
| zatoki czołowe i klinowe | lustrzane | asymetryczne (s. 20–21) |
| błona włóknista nosa | płat na chrząstce skrzydłowej | pasma w szparach między chrząstkami i brzegiem otworu gruszkowatego (s. 8) |
| więzadło gnykowo-nagłośniowe, ciało tłuszczowe | więzadło zajmowało miejsce tłuszczu | pozioma blaszka, pod nią trójkąt tłuszczu (s. 39–40) |
| m. głosowy i jego części | strzępki w przekroju | masa bocznie od więzadła; m. nalewkowo- i tarczowo-głosowy jako wiązki do więzadła (s. 58, ryc. 37, 40) |
| fałd nalewkowo-nagłośniowy | sznurek | płat błony z wolnym brzegiem (s. 45) |

## Wygląd – poprawione
Łatki cięte z tej samej siatki co podłoże (koniec strzępów); jedno ciągłe światło nosa, gardła i krtani zamiast klocków ze szczelinami; wybrane piętro krtani i część gardła mają barwę także w przekroju pośrodkowym; blaszka sitowa z otworkami; skóra nosa w barwie skóry; przewód wspólny w przekroju czołowym; schowane niewidoczne części, więc mniej podpisów (telefon 5–9, tablet 11, komputer do 14).

## Zostaje
1. Klatka (USTALENIA 08:25): tchawica zaczyna się 9 mm za wysoko i wystaje przez płytkę chrząstki pierścieniowatej – brunatny trapez na krtani widzianej od tyłu.
2. Wprowadzone już w silniku przez ODD-PLANSZE po moich zgłoszeniach i obejrzane: własny `widok` pozycji, odbicie cięcia dla prawej strony (x = −0,65), ciemna kopułka nad blaszką sitową.
3. Każda z wymienianki (§ oddech, nos i krtań) ma miejsce na modelu; tętnice z kart „Jama nosowa” i „Krtań” są w układzie Tętnice i w pozycjach `o-naczynia-…`.
4. Różnice modelu bazowego wobec książki, których nie zmieniałem: krtań leży ok. 0,5–1 kręgu wyżej (nagłośnia przy C3, dolny brzeg pierścieniowatej przy C6; Bochenek: C4–C7 na stojąco, na leżąco ok. kręgu wyżej, s. 28); szpara głośni ok. 18 mm (mężczyzna 23, kobieta 17, s. 48); nozdrza tylne szer. ok. 10 mm (15, s. 13); szew podniebienny kości z modelu leży w połowie dna, więc podział 3/4 + 1/4 pokazują barwne pola, nie szew.
5. Zatoka szczękowa: kość z bazy ma w środku blaszki, które w przekroju czołowym i poziomym mogą dać ciemne miejsca.
6. Schematyczne: wzgórek, grzebień łukowaty i dołki chrząstki nalewkowatej, liczba i kształt komórek sitowych (6 + 6), mięśnie nosa (t. IV odsyła do t. II).

## Przebudowa
`python3 odd_src/glowa.py` (krtań ok. 35 s, nos ok. 75 s), potem `python3 lib/odd.py sklej`. Przegląd: `node odd_src/_prz_gl.js KATALOG id[,P] …`, arkusze `odd_src/_ark_gl.py`, `_ark_all.sh`. Kopia źródeł sprzed kontroli: `cache/kgl/kopia/`.
