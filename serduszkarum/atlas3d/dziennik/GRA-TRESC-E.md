# GRA-TRESC-E (rozdz. 16: wstęp + gruczoły ślinowe) – dziennik
- start: STOP_NOWYCH nie istnieje. Przeczytane GRA.md, BRIEF_GRA.md, skany pdf 362–367.
- Granice po nagłówkach: E = od tytułu rozdziału (s. 351) do nagłówka TRZUSTKA na s. 355 (pdf 366, prawa szpalta). Zawiera ryc. 16-1…16-5 i ryc. 16-6 (przewody prążkowane, fizycznie na s. 356, ale dotyczy ślinianek – F jej NIE bierze).
- Pliki: gra/narzedzia/tresc16_E_{fakty,karty,gen}.py → gra/tresc/{lista16_E,karty16_E}.json (generator: python3 -I gra/narzedzia/tresc16_E_gen.py).
- 18:3x świat ślinianek zmienił id kart w trakcie mojej pracy (USTALENIA, wpis z 18:36) – karty dopasowane do NOWYCH id i położeń; generator porównuje je z gra/swiat.

## ZAKOŃCZONE
- lista16_E: 142 fakty (J16-E001…E142), 141 w kartach (99,3%); waga 1: 90/90, waga 2: 44/44, waga 3: 7/8 (bez karty tylko dane techniczne zdjęć).
- karty16_E: 36 kart (J 33, B 3), kr max 25 słów, wi 66–90, pole "swiat" we wszystkich J; 0 błędów generatora, 0 ciągów >=6 słów z książki.
- **[→ SCALENIE2]** (1) panel/dane.js: dodać KRAINY przewod-przyuszny, przewod-podszczekowy, przewod-podjezykowy, przewod-slinowy-miedzyplacikowy, przewod-prazkowany, wstawka-slinianki, komorka-prazkowana, pecherzyk-surowiczy, okolica-pecherzyka, cewka-mieszana, cewka-sluzowa i zaimportować karty16_E, inaczej karty są odsiewane; (2) jedna nowa karta bez znacznika w świecie: k-16-narzady-towarzyszace (wstęp do rozdziału) → sl-przyuszny, u .98; (3) wszystkie pozostałe 35 id = id z krain ślinianek (podmienić karty robocze).
- **[→ KONTROLA-TRESCI-E]** miejsca do uwagi: 90% śliny (OCR czyta 99%, skan s. 352 mówi 90%); karta o kanalikach międzykomórkowych opiera się tylko na podpisie schematu 16-2; „półksiężyc surowiczy” to częściowo artefakt (s. 355), a świat pokazuje go jako czapeczkę.
- **[→ TRESC-F/H]** ryc. 16-6 ujęta w E; ramki kliniczne s. 351 (kserostomia) i 353 (ślinotok) ujęte w E; ramka „rak trzustki” (s. 356) należy do F; PODSUMOWANIE i pytania (s. 371–372) do H.
