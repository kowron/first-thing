# GRA-PANEL-GRY – dziennik (złoty generał)
- start 15:08 UTC (ok.). STOP_NOWYCH nie istnieje. Przeczytane GRA.md, BRIEF, PROJEKT.md, gra.js, panel.js/.css, USTALENIA dz. GRA.
- Zastane: 220 kart (A 66, B 63, C 44, D 47), wszystkie mają miejsce.{typ,opis,tor,s}; preparaty/spis.json jeszcze nie ma; panel dostaje od gra.js tylko {na}.
- Plan: gra/panel/*.js (dane, magazyn, okna, karta, dziennik, mapa, ustawienia, wstep), panel.js = to samo API co dotąd (krainy innych działają bez zmian). Narzędzia: gra/narzedzia/panel_*.
- 15:25 nowy panel działa: gra/panel.js + panel/{dane,magazyn,pomoc,okna,karta,dziennik,mapa,ustawienia,wstep}.js, panel.css (API jak dotąd; kopie usta/jelita się budują). Stare wersje: podglad/panel/panel_stary.{js,css}.
- Narzędzia: narzedzia/panel_gen.mjs (dane mapy i preparatów), panel_buduj.mjs (strona próbna podglad/panel/panel.html z kopią gra.js i uchwytami), panel_test.js (ekrany tel|tab|pc|poziom; sekcje wstep,karta,dziennik,mapa,ust,petla,pamiec,dotyk,klaw). Zrzuty: podglad/panel/r.
- Preparaty (9 zdjęć, spis.json) pojawiły się w trakcie i są w pełnej karcie z podpisem CC BY.
- 15:40 doszło zlecenie od WYZWAŃ: przełącznik „Spokojny spacer” (brzuszek:gra:spokojny) + przypis we wstępie. Sprawdzone razem z wyzwania.js.
- Poprawione po zrzutach i testach: karta „Więcej” na tablecie przesuwana regułą pozycji karty w świecie; .gra dało się przewinąć programowo (overflow:clip); karta na poziomym telefonie ucięta; obwódka fokusu na płótnie; ramka karty obcinana na komputerze; po kliknięciu myszą spacja otwierała okno zamiast skakać.
- Prośby do silnika: USTALENIA.md, „GRA – [PANEL-GRY → SCALENIE …]”.
