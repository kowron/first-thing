# POK-SILNIK-P – dziennik (silnik, panel, osadzenie w Brzuszku)
- 10:36 UTC start od zera (dziennika nie było). Czytam odd.py i źródła silnika; najpierw rzeczy, na które czekają regiony: `_korzen.json`, `lib/pok.py`, barwy, próbka, podgląd.
- 10:47 GOTOWE dla regionów: `pok_dane/_korzen.json`, `lib/pok.py` (drzewo, sklej, sprawdz z Łaciną Brzuszka), `pok_src/nar_p.py` (klasa Region), próbka `pok/_probka.json` + `pok-probka`, barwy, silnik z układem `p` (moduł `atlas3d_src/pok.js`, łatki `cache/sp/lat1–3.py`, kopia sprzed zmian `cache/sp/przed`), podgląd `bash pok_src/podglad.sh`. Opis w USTALENIA.md, dział POKARMOWY.
- Dalej: (a) unaczynienie narządu w silniku (`a.unaczynienie`), (b) panel app3d.js dla `p` i przełącznik Narząd·Tętnice·Żyły, (c) plansze w jednym pliku na planszę, (d) osadzenie w Brzuszku, (e) testy.
- 11:02 UNACZYNIENIE DZIAŁA (silnik `a.unaczynienie(id,'t'|'z',{ids})` w `atlas3d_src/pok.js`; panel: tryb ORG w `app3d.js` – przełącznik „Narząd · Tętnice · Żyły”, karta narządu z drzewkiem dopływu od aorty / do serca, chłonka i nerwy, „Zaopatruje: …”, powrót). Dane dla Brzuszka: `python3 silnik/zloz_pok.py` → `wyjscie_pok/atlas/` (atlas.json, dane3d_pok.json, pok-*.json). Próba panelu: `node silnik/podglad_panel.js kat --ekran pc,tab,tel --m noc nazwa="pick('p-zoladek');await un('t')"` (strona `silnik/panel_pok.html`). Łatki: `cache/sp/lat1–5.py`, `lat_panel1–4.py`.
- Dalej: telefon/tablet/dzień, osadzenie w Brzuszku (`silnik/osadzenie_pok.js`, łatki template/build_site), plansze w jednym pliku, testy_pok.js, testy regresji Serduszkarum.
- 11:08 OSADZENIE W BRZUSZKU DZIAŁA na próbnej stronie (`python3 silnik/zloz_pok.py --strona` → `proba_brz/brzuszek/index.html`; test `node cache/sp/strona.js str pc`): zakładka „Atlas”, 148 przycisków „W atlasie” (mapa: `silnik/notatki_pok.py`, po nazwach), otwarcie od razu z tętnicami (`p-zoladek@t`), przestrzeń zapisu `brzuszek:atlas:*`. Łatki repozytorium: `silnik/latki_brz.py` (build_site.py, template.html, build_hub.py).
- Dalej: plansze w paczkach (limit plików), testy_pok.js, regresja Serduszkarum, dopieszczanie.


- 11:25 REGRESJA SERDUSZKARUM na nowym silniku i panelu: testy3d 53/53, testy_odd 20/20, testy_panel --strona 230/231 (jedyny błąd = sprawdzenie nazwy pliku obrazu planszy, dostosowane do paczek), --zyly 43/43, testy_plansz --pak t 901, z 905, o 446, testy_linkow --krotko 44/44; obrazy t/z/o jak w wersji opublikowanej (`bash cache/sp/por.sh 1100 760`: różni się tylko rozłożenie podpisów, bryły i naczynia identyczne). Plansze: 254 obrazy → 53 pliki (`zloz3d.py: pakuj_plansze`), obraz główny szybciej niż dotąd (`node cache/sp/plansze_czas.js`).
- `node silnik/testy_pok.js`: dane, narządy, naczynia (183/183), układy, cisza, język – ok; szukaj/quiz/dotyk poprawione, strona w toku. Opis składania: `silnik/osadz_pok.md`, skrypt `silnik/wstaw_pok_do_B.sh`.



> **[SKŁADANIE] 12:40 – NAJNOWSZE POLECENIE UŻYTKOWNIKA:** oznaczenia „w atlasach tego nie ma” (pola `bo`, `boi`, gwiazdka, plakietka, filtr „Tylko z Bochenka”) są ODWOŁANE – usuń je z danych, panelu i testów; treść `boi` przenieś do zwykłego opisu. Nettera nie używamy. Zostaje: wszystko, co opisuje Bochenek, jest na modelu. Do tego mały plik `pok/tor_<region>.json` (GRA.md). Patrz BRIEF_POK.md, dział NAJWAŻNIEJSZE.

