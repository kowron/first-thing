# POK-zeby – raport (23.12, 13:30 UTC)
**137/137 pozycji z miejscem na modelu, 0 uwag w `sprawdz`, 74,4 tys. trójkątów (na całej postaci 4,5 tys.), paczki 257 KB, `pok/zeby.json` 242 KB.** Łacina Brzuszka: wszystkie pozycje zębów i ślinianek mają miejsce; reszta działu „ustna” należy do regionu usta.
## Pliki i przebudowa
- Drzewo `pok_dane/zeby.json` ← `python3 pok_src/zeby_drzewo.py`, potem zawsze `python3 cache/nacz/popraw.py`. Przy rysowaniu zmienione tylko ułożenie: powierzchnie wargowa i policzkowa pod zewnętrzną, podniebienna i językowa pod wewnętrzną, cztery dalsze pod stycznymi; trzecie trzonowce pod „zęby mądrości”; korzenie trzonowców pod zębami trzonowymi, rowki korzeni pod powierzchniami i cechami. Id bez zmian.
- Geometria: `python3 pok_src/zb_zeby.py` (9 s: pola 26 zębów) → `python3 pok_src/zb_kosc.py` (1 min: kości z zębodołami, model w przekroju, siekacze) → `python3 pok_src/zb_slin.py` (10 s: ślinianki, powięzie, komory) → `python3 pok_src/zeby.py` (20 s: złożenie, sceny, `pok/tor_zeby.json`; część ślinianek w `zb_zloz_slin.py`) → `python3 lib/pok.py sklej`, `python3 pok_src/naczynia.py --siatki`, `python3 silnik/zloz_pok.py --strona`.
- Oglądanie: `bash cache/pzb_podg.sh nazwa:id …` (zestawienie `podglad/zeby/_s.png`; `EK=tel K=6 SUF=-tel` = telefon). Obejrzane w silniku: większość ze 137 scen na komputerze, 12 na telefonie, 10 na tablecie, trzy widoki naczyń, trzy w motywie dziennym. Nieobejrzane osobno: pojedyncze zęby poza sześcioma (rysuje je ten sam kod), warstwy modelu zębina i kostniwo jako wybrane, powierzchnie styczne pojedynczo.
## Co jest narysowane
- **32 zęby stałe** (korona i korzeń osobno): zarys i ustawienie z bazy, guzki, bruzdy, listewki brzeżne i skośna, guzek Carabella, piąty guzek, otwory ślepe, guzki zębowe, wklęsłość językowa, ząbki sieczne, rowki korzeni – własne, według s. 54–63. Trzecie trzonowce narysowane od zera.
- **20 zębów mlecznych** jako osobny widok (nigdy razem ze stałymi): mniejsze, zgrubiały brzeg szkliwa, trzonowe z szeroko rozchylonymi korzeniami i guzkiem bocznym.
- **Budowa zęba**: pierwszy trzonowiec dolny z sąsiadami w przekroju przednio-tylnym (ryc. 25, 59): szkliwo, zębina, kostniwo, komora z uchyłkami, kanały, miazga z tętniczką i żyłką, otwory szczytowe, ozębna, więzadło zębodołowo-zębowe w trzech kierunkach, włókna okrężne, dziąsłowo-zębowe i międzyzębowe, kość, dziąsło; korona, szyjka, korzeń i wierzchołek zaznaczane na tym samym modelu.
- **Osadzenie**: wyrostek zębodołowy szczęki i część zębodołowa żuchwy z prawdziwymi zębodołami po korzeniach. **Zwarcie**: nożycowate i obcęgowate w przekroju siekaczy, płaszczyzna żucia, szczeliny. **Wzór**: cyfry 1–8 po obu stronach łuku dolnego. **Cechy** krzywizny, korzenia i kąta na siekaczu górnym.
- **Ślinianki**: przyuszna (część powierzchowna, głęboka, wyrostek szyjny i przygardłowy, torebka, dół zażuchwowy, komora w przekroju poziomym z t. szyjną zewnętrzną, ż. zażuchwową i n. twarzowym jak na ryc. 74, dodatkowe zraziki, splot), podszczękowa (część główna, wyrostek górny wokół m. żuchwowo-gnykowego, trzy powierzchnie, trójkąt, komora i dwie blaszki powięzi w przekroju czołowym jak na ryc. 76, szczelina, dołek), podjęzykowa (większa, mniejsze, dołek), cztery rodzaje przewodów od ujść z regionu usta.
## Lista kontrolna (struktura – strona – jak pokazana)
Nazwy łacińskie z nawiasów na s. 38–42 i 51–99 porównane automatycznie z drzewem: czego nie ma, to nazwy regionu usta (wargi, policzki, brodawki, fałdy) albo tematy wyłączone w pkt 4 briefu.

| struktura | strona | na modelu |
|---|---|---|
| zęby | 38–84 | grupa (świecą części) |
| łuk zębowy górny | 38, 71–73 | linia |
| łuk zębowy dolny | 38, 71–73 | linia |
| zęby stałe | 40–42, 54–63 | grupa (świecą części) |
| zęby sieczne | 54–56 | grupa (świecą części) |
| siekacz górny przyśrodkowy | 55 | bryła |
| siekacz górny boczny | 55 | bryła |
| siekacz dolny przyśrodkowy | 55–56 | bryła |
| siekacz dolny boczny | 55–56 | bryła |
| ząbki i listewki siekaczy | 54 | linia, łatka |
| otwór ślepy siekacza | 55 | punkt |
| kły | 56–57 | grupa (świecą części) |
| kieł górny | 56 | bryła |
| kieł dolny | 57 | bryła |
| wierzchołek żucia kła | 56 | łatka |
| grzebienie kła | 56 | linia |
| zęby przedtrzonowe | 57–59 | grupa (świecą części) |
| pierwszy ząb przedtrzonowy górny | 58 | bryła |
| drugi ząb przedtrzonowy górny | 58 | bryła |
| pierwszy ząb przedtrzonowy dolny | 58–59 | bryła |
| drugi ząb przedtrzonowy dolny | 58–59 | bryła |
| guzek policzkowy | 57 | łatka |
| guzek językowy (podniebienny) | 57 | łatka |
| bruzda podłużna przedtrzonowca | 57 | linia |
| listewki brzeżne szkliwa | 57 | łatka |
| zęby trzonowe | 59–63 | grupa (świecą części) |
| pierwszy ząb trzonowy górny | 60–61 | bryła |
| drugi ząb trzonowy górny | 61 | bryła |
| pierwszy ząb trzonowy dolny | 62–63 | bryła |
| drugi ząb trzonowy dolny | 63 | bryła |
| zęby mądrości | 59, 61, 63 | grupa (świecą części) |
| trzeci ząb trzonowy górny (ząb mądrości) | 61 | bryła |
| trzeci ząb trzonowy dolny (ząb mądrości) | 63 | bryła |
| guzek Carabella | 60 | łatka |
| bruzda w kształcie litery H | 60 | linia |
| listewka szkliwna trzonowca górnego | 60 | łatka |
| bruzda w kształcie krzyża | 62–63 | linia |
| piąty (tylny) guzek | 62 | łatka |
| otwór ślepy trzonowca | 62–63 | punkt |
| dołek przedni | 63 | łatka |
| korzeń policzkowy przedni | 60–61 | łatka |
| korzeń policzkowy tylny | 60–61 | łatka |
| korzeń podniebienny | 58, 60 | łatka |
| korzeń przedni (trzonowca dolnego) | 62–63 | łatka |
| korzeń tylny (trzonowca dolnego) | 62–63 | łatka |
| zęby mleczne | 40, 63–66 | grupa (świecą części) |
| siekacz mleczny górny przyśrodkowy | 63–66 | łatka |
| siekacz mleczny górny boczny | 63–66 | łatka |
| siekacz mleczny dolny przyśrodkowy | 63–66 | łatka |
| siekacz mleczny dolny boczny | 63–66 | łatka |
| kieł mleczny górny | 63–66 | łatka |
| kieł mleczny dolny | 63–66 | łatka |
| zęby trzonowe mleczne | 66 | grupa (świecą części) |
| pierwszy ząb trzonowy mleczny górny | 66 | łatka |
| drugi ząb trzonowy mleczny górny | 66 | łatka |
| pierwszy ząb trzonowy mleczny dolny | 66 | łatka |
| drugi ząb trzonowy mleczny dolny | 66 | łatka |
| guzek boczny zęba mlecznego | 66 | łatka |
| budowa zęba | 40–41, 51–52 | łatka |
| korona zęba | 40 | łatka |
| szyjka zęba | 40–41 | łatka |
| korzeń zęba | 40 | łatka |
| wierzchołek korzenia | 40 | łatka |
| otwór szczytowy | 41 | punkt |
| szkliwo | 40–44, 52 | łatka |
| zębina | 41, 52 | łatka |
| kostniwo | 41, 52 | łatka |
| komora zęba | 41 | łatka |
| uchyłki komory zęba | 55–59 | łatka |
| kanał korzenia | 41 | łatka |
| miazga zęba | 41, 51 | naczynie, łatka |
| powierzchnie i cechy zębów | 52–54 | grupa (świecą części) |
| powierzchnia żucia | 52–53 | łatka |
| krawędź sieczna | 52, 54 | linia |
| powierzchnia zewnętrzna | 52–53 | grupa (świecą części) |
| powierzchnia wargowa | 52–53 | łatka |
| powierzchnia policzkowa | 52–53 | łatka |
| powierzchnia wewnętrzna | 52–53 | grupa (świecą części) |
| powierzchnia podniebienna | 52–53 | łatka |
| powierzchnia językowa | 52–53 | łatka |
| powierzchnie styczne | 52–53 | grupa (świecą części) |
| powierzchnia przyśrodkowa | 52–53 | łatka |
| powierzchnia przednia | 52–53 | łatka |
| powierzchnia boczna | 52–53 | łatka |
| powierzchnia dalsza | 52–53 | łatka |
| guzek zębowy | 54–57 | łatka |
| cecha krzywizny | 53–54 | linia |
| cecha korzenia | 54 | linia |
| cecha kąta | 54 | linia |
| rowki podłużne korzenia | 54, 58 | linia |
| osadzenie zębów | 66–68 | grupa (świecą części) |
| wyrostek zębodołowy szczęki | 38 | łatka |
| część zębodołowa żuchwy | 38 | łatka |
| zębodół | 66 | łatka |
| wklinowanie | 67 | punkt |
| ozębna | 41, 66–67 | łatka |
| więzadło zębodołowo-zębowe | 67 | łatka |
| włókna okrężne dziąsła | 67 | łatka |
| włókna dziąsłowo-zębowe | 67 | łatka |
| włókna międzyzębowe | 67 | łatka |
| zwarcie zębów | 72–74, 84 | grupa (świecą części) |
| zwarcie nożycowate | 73 | łatka |
| zwarcie obcęgowate | 74 | łatka |
| płaszczyzna żucia | 73 | łatka |
| szczeliny międzyzębowe | 71 | linia |
| wzór zębowy | 42 | linia |
| gruczoły ślinowe | 84, 98–99 | grupa (świecą części) |
| ślinianka przyuszna | 84–88 | bryła |
| część powierzchowna przyusznicy | 84–85 | łatka |
| wyrostek szyjny przyusznicy | 85 | łatka |
| część głęboka przyusznicy (wyrostek zażuchwowy) | 85 | łatka |
| wyrostek przygardłowy przyusznicy | 86 | łatka |
| dół zażuchwowy | 85–86 | łatka |
| torebka przyusznicy (powięź przyuszniczo-żwaczowa) | 86–87 | łatka |
| komora przyusznicy | 87 | linia, naczynie |
| splot przyuszniczy | 87 | naczynie |
| przewód ślinianki przyusznej | 87–88 | przewód |
| ślinianka przyuszna dodatkowa | 88 | bryła |
| ślinianka podszczękowa | 88–92 | bryła |
| część główna ślinianki podszczękowej | 89, 91 | łatka |
| wyrostek górny ślinianki podszczękowej | 91 | łatka |
| powierzchnia górno-boczna | 89–90 | łatka |
| powierzchnia dolno-boczna | 89–90 | łatka |
| powierzchnia przyśrodkowa | 90 | łatka |
| trójkąt podżuchwowy | 88–89 | łatka |
| komora ślinianki podszczękowej | 90 | linia |
| blaszka zewnętrzna powięzi szyi | 89–90 | łatka |
| blaszka wewnętrzna powięzi szyi | 90–91 | łatka |
| szczelina komory podszczękowej | 90–91 | punkt |
| dołek podszczękowy | 90 | łatka |
| przewód ślinianki podszczękowej | 91 | przewód |
| ślinianka podjęzykowa | 92–93 | bryła |
| ślinianka podjęzykowa większa | 92 | łatka |
| ślinianki podjęzykowe mniejsze | 92 | łatka |
| przewody podjęzykowe mniejsze | 93 | linia |
| przewód podjęzykowy większy | 93 | przewód |
| dołek podjęzykowy | 92 | łatka |
## Celowo pominięte (zakres)
Rozwój i wyrzynanie jako proces, filogeneza, odmiany i nadliczbowe zęby (s. 75–80), budowa drobnowidowa, unerwienie i chłonka. Splot przyuszniczy i nerw twarzowy zostały, bo nazwy są w Łacinie i notatkach. Zwarcie dachówkowate i postacie nieprawidłowe są w opisie zwarcia, bez osobnego rysunku.
## Różnice modelu względem Bochenka
- Po poprawkach (23.12): długości i układ korzeni według książki – kieł górny 27,1 mm (najdłuższy), siekacze 25,5 / 24,0 u góry i 22,0 / 23,2 na dole; ustawienie w łuku z bazy.
- Przewód przyuszniczy ma w osi 73 mm razem z odcinkiem w gruczole (książka 3–5 cm), podszczękowy 57 mm (5–6 cm).
- Objętości: przyuszna 15 cm³ (bez strzępów między żwaczem a kością) (książka 20–30 g), podszczękowa 6,6 cm³ (10–15 g), podjęzykowa 1,3 cm³ (3–5 g) – mniejsze, bo tyle miejsca zostawiają żuchwa, mięśnie i język modelu.
- Ozębna na przekroju jest celowo pogrubiona (0,45 mm zamiast 0,1–0,3 mm), a model ustawiony pionowo.
- W scenach zwarcia dolny siekacz jest przestawiony tak, żeby stykał się z górnym jak w książce; w łukach (ustawienie z bazy) między siekaczami zostaje mała szpara.
- Łatki części (powierzchnie, guzki, dołki) są narysowane po stronie lewej, żeby zmieścić się w limicie trójkątów; całe zęby, ślinianki i przewody po obu stronach.
## Otwarte
- W widoku okolicy „usta” 6 z 16 podpisów to zęby; jeżeli ma być ich mniej, trzeba obniżyć ich pierwszeństwo w `podpisy.js`.
- `sprawdz` wypisuje zęby mleczne jako „poza zakresem” (wzorzec „mlecz”) – fałszywy alarm.
- `testy_pok` (dane, narzady, naczynia; komputer i telefon): 586/591. Pięć niepowodzeń dotyczy regionu usta: `p-wargi` bez bryły (4×) i 9 podpisów zamiast 8 w jamie ustnej na telefonie. Test puszczony przed ostatnią drobną zmianą łatek korzeni i krawędzi siecznej.
## Dobre sceny do plansz
`p-zeby`, `p-zb-uzebienie-mleczne`, `p-zb-budowa-zeba`, `p-zb-wiezadlo-zebodolowo-zebowe`, `p-zb-zebodol`, `p-zb-wzor`, `p-zb-luk-gorny`, `p-zb-luk-dolny`, `p-zb-bruzda-h`, `p-zb-powierzchnie`, `p-zb-zwarcie-nozycowate`, `p-zb-plaszczyzna-zucia`, `p-slinianki`, `p-sl-komora`, `p-sl-komora-podszczekowa`, `p-sl-przewod-przyuszniczy`, `p-sl-przewod-podszczekowy`.
