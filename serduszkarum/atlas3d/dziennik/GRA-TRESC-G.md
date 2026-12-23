# GRA-TRESC-G (wątroba, rozdz. 16) – dziennik
- start: STOP_NOWYCH nie istnieje. Przeczytane GRA.md, BRIEF_GRA.md, skany pdf 369–381.
- Granice po nagłówkach: G = od nagłówka WĄTROBA (s. 360, z ramką o marskości nad nim) do nagłówka PRZEWÓD I PĘCHERZYK ŻÓŁCIOWY (s. 368). Czyli pdf 371–379.
  **[→ TRESC-F] s. 358–359 (pdf 369–370): ryc. 16-8…16-10, ramka o ostrym zapaleniu trzustki, regulacja CCK/sekretyna/układ przywspółczulny – należy do F (trzustka), w G tego nie ma.**
  **[→ TRESC-H] od nagłówka na s. 368 (pdf 379, prawa szpalta) zaczyna się H.**
- Karty używają id z krain (podglad/watroba_karty.js, swiat/*.js: k-16-…); H ma: banka, cck, cholangiocyty, drogi-zolciowe, kamica, naczynia-blaszki, pecherzyk*, pompy-sodowe, przestrzenie-miedzykomorkowe, przewod-pecherzykowy, przewod-zolciowy, przewody-warstwy, zageszczanie, zwieracz.
- Pliki: gra/narzedzia/tresc16_G_{fakty,karty,gen}.py → gra/tresc/{lista16_G,karty16_G}.json. STAN: piszę fakty i karty.

## ZAKOŃCZONE
- gra/tresc/lista16_G.json: 198 faktów (J16-G001…G198), 192 w kartach (97,0%); waga 1: 130/130, waga 2: 62/62; bez karty 6 pozycji wagi 3 (dane techniczne preparatów i żyła wątrobowa we wnęce).
- gra/tresc/karty16_G.json: 54 karty (J 52, B 2); generator: python3 -I gra/narzedzia/tresc16_G_gen.py (0 błędów, 0 ciągów >=6 słów z książki, kr max 25 słów, wi 60–94).
- **[→ SCALENIE2]** (1) 49 id = robocze id z krain wątroby, podmienić KARTY_ROBOCZE na karty16_*; (2) 5 nowych bez znacznika w świecie: k-16-watroba, k-16-watroba-wneka, k-16-watroba-funkcje, k-16-boch-watroba, k-16-boch-watroba-wneka → przewod-watrobowy (świat zolc), u w polu miejsce.u (idąc pod prąd u maleje: .55, .45, .36, .28, .12); (3) panel/dane.js: dodać KRAINY rozdz. 16 (przewod-watrobowy, przewody-wewnatrz, przewod-zolciowy, przewodzik, kanalik-heringa, przestrzen-wrotna, zrazik, przestrzen-okolozatokowa, hepatocyt, kanalik-zolciowy) i import karty16_*, inaczej karty są odsiewane (KR[k.kraina]).
- **[→ KONTROLA-TRESCI-G]** miejsca do uwagi: tłumaczenie „tętnica wrotna międzypłacikowa” (w karcie „tętnica międzypłacikowa”), „tysiąca” vs „tysięcy” płacików, żyła wątrobowa wymieniona przy wnęce (pominięta).
