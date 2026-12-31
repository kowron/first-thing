# Otwarte modele 3D układu nerwowego i narządów zmysłów: wynik (28.12.2026)

Katalog bazowy (skrót `ZM`): `/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli/`
Do repozytorium nic nie trafiło. Na dysku ok. 640 MB.
„Nasz układ” = układ BodyParts3D: mm, z w górę, przód = −y, **+x = lewa strona ciała**.

## 1. Najważniejsze

1. **Nasze bryły to BodyParts3D 4.0** (2234 pliki). Z wydania 4.0 nic nie zostało do pobrania, więc braki wynikają z samego wydania.
2. **BodyParts3D 4.3** (przeglądarka Anatomography) ma nerwy czaszkowe I–XII z gałęziami, splot ramienny i nerwy lewej ręki, zatoki opony. Pasuje do naszego ciała bez żadnego dopasowywania. **Pobrane: 402 siatki** (w tym 6 kości kontrolnych).
3. **Z-Anatomy** ma nerwy od głowy po palce stóp (także splot lędźwiowy i krzyżowy, pień współczulny, zwoje rdzeniowe). Nie pasuje wprost; **przeniosłem je do naszego układu** przekształceniem po kościach (typowo ok. 5 mm, miejscami ok. 1 cm).
4. **Open3DModel** ma osobno opracowane nerwy kończyn (prawa strona, lewą trzeba odbić). **Pobrane i przeniesione tak samo.**
5. **Ucho:** OpenEar (CC BY 4.0, z obrazowania prawdziwej kości): kosteczki, błona bębenkowa, ślimak, błędnik, nerwy VII i VIII, struna bębenkowa. **Pobrane i wstępnie wstawione w naszą czaszkę** (prawa strona, położenie przybliżone).
6. **Jądra, drogi, wnętrze mózgu:** atlas Allena (CC BY 4.0, 141 struktur), Harvard AAN (CC0, jądra pnia), HCP1065 (CC BY-SA 4.0 + warunki HCP, 87 dróg). **Pobrane, zamienione na siatki i położone w naszym układzie** (typowo 1–6 mm, najgorzej ok. 8 mm).

**Nie znalazłem** otwartego, nadającego się źródła dla: trąbki słuchowej i mięśni bębenkowych (Z-Anatomy ma m.in. trąbkę, ale jej ucho może pochodzić z modelu na licencji niekomercyjnej). Budowa mikroskopowa (siatkówka, narząd Cortiego, kubki smakowe, nabłonek węchowy) to materiał na schematy, nie na te zbiory. Jądra nerwów czaszkowych są tylko w Z-Anatomy, jako uproszczone bryły. Nerwów nóg nie ma też w BodyParts3D 4.0 ani 4.3.

## 2. Tabela źródeł

| Źródło | Co daje z listy braków | Licencja | Werdykt | Pobrane | Pasuje układem |
|---|---|---|---|---|---|
| BodyParts3D 4.0 (mamy) | mózgowie, oko | CC BY 4.0 | nadaje się | mamy | to jest nasz układ |
| **BodyParts3D 4.3** | nerwy czaszkowe, splot ramienny, nerwy lewej ręki, zatoki, sierp, jądra podwzgórza, jądro czerwienne i niskowzgórzowe | CC BY-SA 2.1 JP (patrz 4.1) | nadaje się | `ZM/pliki/bp3d43/objs/` | **tak, bez dopasowania** |
| **Z-Anatomy** (migawka z 16.12.2026) | komplet nerwów obwodowych, sploty, pień współczulny, zwoje rdzeniowe, drogi i istota szara rdzenia, jądra nerwów czaszkowych, zatoki, namiot | CC BY-SA 4.0 (treści sprzed 2027) | nadaje się, **bez ucha i nerki** | `ZM/pliki/z-anatomy/` | nie; **przeniesione** |
| **Open3DModel** (kończyny) | splot ramienny, lędźwiowy, krzyżowy, nerwy kończyn z gałęziami skórnymi | CC BY-SA 4.0 | nadaje się | `ZM/pliki/open3d/` | nie (układ jak Z-Anatomy); **przeniesione** |
| **OpenEar** | przewód słuchowy, ucho środkowe i wewnętrzne; nerwy VII, VIII, struna bębenkowa | CC BY 4.0 | nadaje się | próbka ALPHA, `ZM/pliki/openear/ALPHA/` | nie; **wstępnie wstawione** |
| **Allen Human Reference Atlas 3D 2020** | jądra podstawne i wzgórza, podwzgórze, istota czarna, jądro niskowzgórzowe, przedmurze, układ komorowy, konary móżdżku, zakręty | CC BY 4.0 | nadaje się | `ZM/pliki/allen/` | po rejestracji MNI: **przeniesione** |
| **Harvard AAN 2.0** | jądra pnia: miejsce sinawe, szwu, istota szara okołowodociągowa, pole brzuszne nakrywki, siatkowate i in. | CC0 1.0 | nadaje się | `ZM/pliki/aan/` | **przeniesione** |
| **HCP1065** (drogi) | drogi nerwowe + wewnątrzczaszkowe odcinki n. II, III, V, VII, VIII | CC BY-SA 4.0 **oraz** warunki HCP | nadaje się, **decyzja właściciela** (4.6) | `ZM/pliki/hcp1065/` | **przeniesione** |
| SPL / Open Anatomy (mózg, głowa i szyja, ucho wewnętrzne) | szczegóły mózgu, ucho | licencja 3D Slicer, część B | **niepewne, decyzja właściciela** | nie | – |
| CIT168 (jądra podkorowe) | jądra podstawne | kod MIT, praca CC BY; licencji samych map nie potwierdziłem | niepewne | nie | – |
| NIH 3D (pojedyncze wpisy ucha) | ślimak i przedsionek | wg wyszukiwarki CC BY; stron wpisów nie sprawdziłem | niepewne (zbędne przy OpenEar) | nie | – |
| Dundee „Cranial Nerves and Foramina” (Sketchfab) | nerwy czaszkowe | brak licencji pobrania, zakaz użycia przez AI | nie | nie | – |
| Dundee „Anatomy of the Inner Ear” | ucho | CC BY-NC-SA | nie | nie | – |
| Atlas pnia mózgu (NeuroImage 2021, interaktywny) | jądra pnia | CC BY-NC-ND | nie | nie | – |
| BIMEF Antwerpia (kosteczki) | kosteczki | tylko niekomercyjnie | nie | nie | – |
| Western University (ucho środkowe), Visible Ear, SUIT, Brainstem Navigator, HRA 3D | różne | formularz albo niesprawdzone | niesprawdzone | nie | – |

## 3. Pobrane zbiory: zawartość, jakość, przydatność

### 3.1 BodyParts3D 4.3
- Lista: `ZM/struktury_bodyparts3d43.txt` (402 siatki, 1 272 888 trójkątów). OBJ, mm.
- Nerwy to **zamknięte rury** o zmiennej średnicy, nie płaty; wszystkie siatki zamknięte.
- Nerwy: I–XII, gałęzie V i VII, błędny, krtaniowe wsteczne, przeponowy, dodatkowy, pnie szyjne, Th1–Th2, międzyżebrowe 1–2, splot ramienny i nerwy ręki (**tylko lewa**), ogon koński. **Brak** nerwów nóg, pnia współczulnego, splotu lędźwiowego i krzyżowego.
- Zgodność: atlas, kość potyliczna, przysadka: mediana 0,00 mm; czołowa 0,02; żuchwa 0,12; 79 struktur o tych samych nazwach: mediana median 0,80 mm. Część brył w 4.3 jest poprawiona (np. kość udowa 1,7 mm, zakręt wrzecionowaty ok. 22 mm), więc z 4.3 brać tylko nowe struktury.
- Ocena: **pierwszy wybór dla nerwów czaszkowych, głowy, szyi i zatok.**
- Podgląd: `ZM/pliki/podglad_bp3d43.png`.

### 3.2 Z-Anatomy
- Lista: `ZM/struktury_z-anatomy.txt`: 566 obiektów nerwowych i zmysłów (1 485 528 trójkątów), 17 zatok (28 224), 58 kontrolnych (tylko do sprawdzania; jest wśród nich nerka, **której nie wolno użyć**).
- Gotowe siatki w naszym układzie: `ZM/pliki/z-anatomy/w_ukladzie_bp3d/za_bp3d.npz` + `za_bp3d.json` (klucze `v{i}`, `t{i}`; w JSON `name`, `kat` = nerw/zatoka/kontrola, `typ`, `parent`).
- Jakość: nerwy to krzywe z okrągłym przekrojem (cienkie rurki, promień rzędu 0,5 mm; sięgają palców); jądra, drogi rdzenia i zakręty to proste bryły o małej liczbie trójkątów. Na stronie nerwy warto pogrubić według rangi.
- Układ: oryginał jest w metrach i **nie pasuje** jednym przekształceniem (reszty 2–48 mm; regiony mają różne skale). Przeniesienie: każda kość dopasowana osobno (198 kości przyjętych), przekształcenia mieszane wg odległości.
- Dokładność na strukturach niebranych do dopasowania: mięśnie, narządy, tętnice (37) mediana median 4,6 mm (p90 9,1); zatoki 3,5 mm; najgorzej tętnica udowa ok. 11 mm, podkolanowa 8,6, ramienna 6. Nerwy wystające poza skórę naszego ciała o więcej niż 4 mm: 0,09 % wierzchołków. **Nie sprawdziłem** przecinania nerwów z kośćmi.
- Ocena: **jedyny znaleziony komplet od głowy do stóp**; brać tułów, pień współczulny, zwoje, rdzeń i to, czego nie ma w 3.1 i 3.3.
- Podgląd: `ZM/pliki/podglad_za_na_ciele.png`.

### 3.3 Open3DModel (AnatomyTOOL), upper-limb i lower-limb
- Lista: `ZM/struktury_open3dmodel.txt`: 117 obiektów, 572 213 trójkątów. Siatki w naszym układzie: `ZM/pliki/open3d/o3d_bp3d.npz` + `.json`.
- Splot ramienny (korzenie C5–Th1, pnie, podziały, pęczki), nerwy ręki do gałęzi właściwych palców; splot lędźwiowy i krzyżowy, korzenie L1–S5, udowy, kulszowy, piszczelowy, strzałkowe, podeszwowe, skórne. **Tylko prawa strona** (lewa = odbicie x).
- Porównanie z nerwami 4.3 po odbiciu (mediana): pośrodkowy 4,5 mm, łokciowy 5,4, promieniowy 5,5–6,8, mięśniowo-skórny 8,7, pachowy 8,8 (dla łokciowego i promieniowego bliżej niż Z-Anatomy: 7,4 i 8,8; to porównanie w jedną stronę, więc orientacyjne). Poza skórą > 4 mm: 0,08 % wierzchołków.
- Kosteczek słuchowych, o których pisze strona projektu, **nie znalazłem** ani w paczkach kończyn, ani w trzech sprawdzonych paczkach czaszki (czwarta, `colored-skull` glb: błąd 404).
- Ocena: **do kończyn lepiej brać to niż Z-Anatomy** (według autorów wszystkie nerwy kończyn wymodelowano od nowa).

### 3.4 OpenEar, próbka ALPHA
- Lista: `ZM/struktury_openear.txt`. PLY, mm, układ własny próbki. 12 siatek bez zatoki: 136 972 trójkąty; `Sinus_Dura` 1 398 529 (uprościć albo pominąć).
- Jest: przewód słuchowy zewnętrzny, błona bębenkowa, młoteczek, kowadełko, strzemiączko, okienko okrągłe, schody przedsionka (razem z przedsionkiem i kanałami półkolistymi) i schody bębenka, n. VII, n. VIII, struna bębenkowa, t. szyjna. Nie ma trąbki słuchowej, mięśni bębenkowych ani błędnika błoniastego jako osobnych części.
- Jakość: bardzo dobra, gładkie siatki. Podgląd: `ZM/pliki/openear/podglad_ALPHA.png`.
- Wstawienie w naszą czaszkę (sztywne, bez skalowania): `ZM/pliki/w_ukladzie_bp3d/ucho_openear_alpha_prawe.npz` + `.json`, macierz w `ZM/pliki/openear/ALPHA_do_bp3d.json`, podgląd `ZM/pliki/openear/ucho_w_czaszce.png`. Ucho leży w kości skroniowej (błędnik od powierzchni naszej bryły kości: mediana 2,3 mm), ale mediany do naszych nerwów i naczyń to 3–7 mm, a obrót odbiega 35° od ustawienia wyjściowego, anatomicznego. **Położenie traktować jako przybliżone; przed publikacją obejrzeć i poprawić.** Strona (prawa) wynika z mojej analizy geometrii, nie z opisu zbioru. Lewe ucho: odbicie.
- Ocena: **najlepsze znalezione ucho**; idealne na osobny, powiększony widok (tam wpasowanie w czaszkę nie jest potrzebne).
- Są jeszcze próbki BETA–THETA (niepobrane), gdyby szukać ładniejszej.

### 3.5 Allen Human Reference Atlas 3D 2020
- Lista: `ZM/struktury_allen2020.txt` (140 siatek, 7 556 640 trójkątów; pominięta istota biała przodomózgowia). Siatki: `ZM/pliki/w_ukladzie_bp3d/allen2020.npz` + `.json`.
- **Każda siatka obejmuje obie strony** (rozdzielić po x). Przed użyciem na stronie mocno uprościć.
- Zgodność z naszym mózgiem (różnica środków): wzgórze 0,9 mm, most 0,9, skorupa 2,1, j. czerwienne 2,8, hipokamp 4,3, komora IV 4,6, ciało modzelowate i spoidło przednie 6,0, pasmo wzrokowe 6,8, j. niskowzgórzowe 8,5.
- Ocena: **najbogatsze znalezione źródło wnętrza mózgu**; dobre też na przekroje.

### 3.6 Harvard AAN 2.0
- Lista: `ZM/struktury_harvard_aan.txt` (16 siatek, 11 212 trójkątów): DR, MnR, PAG, VTA oraz parami LC, LDTg, PBC, PTg, PnO, mRt. Siatki: `ZM/pliki/w_ukladzie_bp3d/aan.npz`.
- Bryły małe i kanciaste (woksel 1 mm; LDTg ma tylko 17 wokseli na stronę). Atlas jest w MNI152 1 mm, a przekształcenie liczyłem na szablonie 2009a, więc dochodzi mała niepewność; położenia tych jąder nie porównywałem z niczym w naszym ciele.
- Ocena: przydatne jako znaczniki położenia na schematach pnia.

### 3.7 HCP1065
- Lista: `ZM/struktury_hcp1065.txt` (87 dróg, 7 994 042 trójkąty; grupy: 34 kojarzeniowe, 34 rzutowe, 2 spoidłowe, 7 móżdżkowych, 10 nerwów). Siatki: `ZM/pliki/w_ukladzie_bp3d/hcp1065.npz`. Są też włókna TRK 40 pęczków (`ZM/pliki/hcp1065/trk/`: nerwy, rzutowe, móżdżkowe, spoidłowe), które lepiej rysować jako linie niż bryły.
- Obraz źródłowy urywa się ok. 5 cm poniżej środka układu MNI, więc drogi nie schodzą do rdzenia. To rekonstrukcja statystyczna z traktografii, nie preparat. Położenia dróg w naszym ciele nie oglądałem na renderze.
- Ocena: **jedyne znalezione otwarte drogi w 3D**; efektowne.

### Rejestracja mózgu (dla 3.5–3.7)
Szablon ICBM 152 2009a dopasowany do naszego mózgowia (obrys, potem tkanki). Macierz: `ZM/pliki/hcp1065/mni_do_bp3d.json` (`bp3d = M·[mni,1]`). Spoidło przednie trafia ok. 4 mm od naszego. Dopasowanie jest afiniczne, więc komory i bruzdy nie pokrywają się dokładnie (pokrycie komór tylko 0,34–0,39).

## 4. Licencje dosłownie, podpisy, obowiązki

### 4.1 BodyParts3D (4.0 i 4.3)
- 4.0: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html (tę stronę wskazują nagłówki naszych OBJ): „BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International”.
- 4.3: https://lifesciencedb.jp/bp3d/info_en/license/index.html: „本サイト(http://lifesciencedb.jp/bp3d, http://lifesciencedb.jp/ag）で公開しているコンテンツ（Anatomographyで作成した画像を含む）の標準利用許諾は、以下の通りです。クリエイティブ・コモンズ　表示-継承2.1　日本” oraz wymagany podpis „BodyParts3D, Copyright© 2008 ライフサイエンス統合データベースセンター licensed by CC表示－継承2.1 日本”. Strona odsyła też do warunków Life Science DB Archive.
- **Rozbieżność:** archiwum mówi CC BY 4.0, serwis (skąd pochodzi 4.3) mówi BY-SA 2.1 JP. Ostrożnie: pliki z 4.3 traktować jako **CC BY-SA 2.1 JP** (przeróbki na tej samej licencji) i trzymać osobno od 4.0.
- Pliki 4.3 pobrałem adresem, którego używa przeglądarka serwisu (nieopisane API; `robots.txt` niczego nie zabrania).

Do „Źródeł modeli”:
> BodyParts3D, © The Database Center for Life Science, licencja CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Zmiany: uproszczone siatki, kolory.
> Nerwy i zatoki z BodyParts3D 4.3 (Anatomography): BodyParts3D, Copyright© 2008 ライフサイエンス統合データベースセンター, licencja CC BY-SA 2.1 JP (https://creativecommons.org/licenses/by-sa/2.1/jp/). Zmiany: uproszczone siatki, kolory.

### 4.2 Z-Anatomy
- Readme repozytorium (https://github.com/Z-Anatomy/Models-of-human-anatomy): „All the code and content shared by ‘Z-Anatomy’ is under Creative Commons Attribution-ShareAlike 4.0 International License”; „You must distribute any derivative work based on part or whole of the data from this database under the same license.”
- Dokument licencji (kopia: `ZM/pliki/z-anatomy/Z-LICENSE.txt`; https://docs.google.com/document/d/1peWW_7IiVgTTAwcI_auv38YSJ6qGWRuTMxzzhkRpXIk): „All the code and content shared by ‘Z-Anatomy’ is under CC-BY-SA 4.0 (Before 2027) or CC-BY-NC-SA 4.0 license (From 2027).” oraz „For the models and code shared from 2027, you may not use the material for commercial purposes.”
- **Używać wyłącznie migawki** commit `4a317a3b751835be3f4dcbc5550d3b7cd2cb8e97` (16.12.2026). Nie aktualizować po 1.01.2027.
- FAQ w tym samym dokumencie: „the integration of (a part of) the model inside an app made to read it requires sharing the modified model and the code of this app. Exported pictures and videos are also derivative works”. Repozytorium mamy publiczne; dodać informację o licencji przy plikach modeli i przy kodzie przeglądarki, która je wczytuje.
- Ich lista źródeł obejmuje „Anatomy of the Inner Ear” (Dundee, **CC BY-NC-SA 4.0**) i „Kidney” (Lissie Cowley, **CC BY-NC 4.0**). Dlatego **nie brać z Z-Anatomy ucha ani nerki** (w mojej paczce siatek ucha nie ma; nerka jest tylko jako kontrolna). Wymienione jest też „Cranial Nerves and Foramina” (Dundee, podane jako CC BY 4.0), czego u źródła nie dało się potwierdzić; dla nerwów czaszkowych lepiej brać 4.3.
- Readme i dokument różnią się w podpisie BodyParts3D (Readme: BY-SA 2.1 JP, dokument: BY 4.0). Podpis poniżej jest w wersji ostrożniejszej.

> „BodyParts3D – The Database Center for Life Science – CC-BY-SA 2.1 Japan”; „Z-Anatomy – The libre 3D atlas of anatomy – CC-BY-SA 4.0” (Gauthier Kervyn i in.). Modele referencyjne wg autorów: „Brainder” i „White matter” (University of Washington), „Cranial Nerves and Foramina” (University of Dundee, CAHID, CC BY 4.0). Zmiany: przeniesienie do układu BodyParts3D, uproszczenie, kolory. Przerobione modele: CC BY-SA 4.0.

### 4.3 Open3DModel
- https://anatomytool.org/open3dmodel-about: „open-licensed (Creative Commons Attribute ShareAlike CC BY SA)”, z odnośnikiem do https://creativecommons.org/licenses/by-sa/4.0/. Pliki: https://caskanatomy.info/open3dmodelfiles/. Obowiązek: podpis i ta sama licencja dla przeróbek.
> Nerwy kończyn: Open3DModel (AnatomyTOOL.org), CC BY-SA 4.0, na podstawie Z-Anatomy i BodyParts3D. Zmiany: przeniesienie do układu BodyParts3D, odbicie na lewą stronę, uproszczenie.

Przed publikacją przepisać listę autorów ze strony „about” i potwierdzić, z czego projekt korzysta (zdanie „na podstawie…” wnioskuję ze wspólnego układu współrzędnych).

### 4.4 OpenEar
- https://zenodo.org/records/1473724, licencja rekordu `cc-by-4.0`. Obowiązek: podpis, oznaczenie zmian.
> Ucho: D. Sieber i in., „The OpenEar library of 3D models of the human temporal bone based on computed tomography and micro-slicing”, Scientific Data 2019, doi:10.1038/sdata.2018.297; dane doi:10.5281/zenodo.1473724, CC BY 4.0. Zmiany: wpasowanie w czaszkę, odbicie, uproszczenie.
- W okolicy „Ucho” jest też kość skroniowa z segmentacji tomografii tego samego preparatu (ta sama licencja; `dane/nerwy/_ucho_robocze/preparat/kosc_openear.npz`), z wyciętym oknem i dorzeźbionymi brzegami.

### 4.5 Allen i AAN
- Allen, https://download.alleninstitute.org/informatics-archive/allen_human_reference_atlas_3d_2020/version_1/ (README.pdf): „These materials are now provided under the Attribution International 4.0 (CC BY 4.0) license as of Sept. 1, 2022”.
> Allen Human Reference Atlas – 3D, 2020 (Ding i in.), RRID:SCR_017764, v1.0.0, © 2019 Allen Institute for Brain Science, CC BY 4.0. Zmiany: siatki z etykiet, przeniesienie do układu BodyParts3D.
- AAN, https://zenodo.org/records/8161638: licencja `cc-zero`, w README „CC0 1.0 Universal”. Podpis niewymagany, wypada:
> Harvard Ascending Arousal Network Atlas 2.0 (Edlow, Kinney i in.), doi:10.5061/dryad.zw3r228d2, CC0.
- Szablon MNI (tylko do policzenia przekształcenia), plik COPYING: „Copyright (C) 1993-2004 Louis Collins, McConnell Brain Imaging Centre, Montreal Neurological Institute, McGill University. Permission to use, copy, modify, and distribute this software and its documentation for any purpose and without fee is hereby granted, provided that the above copyright notice appear in all copies…”. Wystarczy wymienić w źródłach z tą notą.

### 4.6 HCP1065 (wymaga decyzji)
- https://brain.labsolver.org/hcp_trk_atlas.html: „Creative Commons Attribution-ShareAlike 4.0 International License”, z dopiskiem „The data are derived from imaging data of the Human Connectome Project. Using them requires additional acknowledgment”.
- Warunki HCP, https://www.humanconnectome.org/study/hcp-young-adult/document/wu-minn-hcp-consortium-open-access-data-use-terms: „I may redistribute original WU-Minn HCP Open Access data and any derived data … as long as the data are redistributed under these same Data Use Terms.”
- **Napięcie:** BY-SA i warunki HCP to dwa różne zestawy zasad. Praktycznie: pliki dróg trzymać osobno i dołączyć obie informacje. Czy to odpowiada właścicielowi, to jego decyzja.
> Drogi nerwowe: HCP1065 population-averaged tractography atlas (F.-C. Yeh, Nature Communications 2022, 13:4933), CC BY-SA 4.0. „Data were provided [in part] by the Human Connectome Project, WU-Minn Consortium (Principal Investigators: David Van Essen and Kamil Ugurbil; 1U54MH091657) funded by the 16 NIH Institutes and Centers that support the NIH Blueprint for Neuroscience Research; and by the McDonnell Center for Systems Neuroscience at Washington University.”

### 4.7 SPL / Open Anatomy (niepobrane)
https://www.openanatomy.org/atlas-pages/slicer-license.html, część B. Pozwala używać i przerabiać, ale wymaga przedmowy „All or portions of this licensed product (such portions are the “Software”) have been obtained under license from The Brigham and Women’s Hospital, Inc. and are subject to the following terms and conditions:” wraz z całą częścią B, oznaczania zmian i przyjęcia klauzuli o zwolnieniu z odpowiedzialności (indemnification); pobranie oznacza akceptację. Takiego zobowiązania nie przyjąłem za właściciela.

## 5. Proponowany zestaw

| Obszar | Źródło |
|---|---|
| nerwy czaszkowe, głowa, szyja, zatoki | BodyParts3D 4.3 |
| kończyny i ich sploty | Open3DModel (lewa strona z odbicia) |
| tułów, pień współczulny, zwoje, rdzeń, reszta | Z-Anatomy (przeniesione) |
| ucho | OpenEar (osobny powiększony widok) |
| jądra i wnętrze mózgu | Allen, pomocniczo AAN |
| drogi | HCP1065 (po decyzji o warunkach) |

Przy publikacji: **osobne pliki dla każdej licencji** (BY 4.0 / BY-SA 4.0 / BY-SA 2.1 JP / CC0 / HCP) i informacja obok. Nie zlewać siatek z różnych licencji w jedną.

## 6. Czego nie sprawdziłem i co było zablokowane

Zablokowane lub nieudane (bez obchodzenia blokad):
- `https://github.com/…/raw/…` i interfejs plików GitHuba: 403 „GitHub access to this repository is not enabled for this session”. Zwykłe `git clone` publicznych repozytoriów działało i tego użyłem; pliki z wydań (release) też się pobierały.
- `https://api.osf.io/v2/nodes/r2hvk`: 403 `{"code":"403","message":"Forbidden"}` (dlatego licencja CIT168 niepotwierdzona).
- `zenodo.org`: chwilami limity czasu i 504; przez narzędzie pobierania stron „No data for 30s”.
- `https://caskanatomy.info/open3dmodelfiles/colored-skull/colored-skull-glb.zip`: 404.
- `git ls-remote` repozytorium `mhalle/spl-inner-ear-atlas`: prosi o logowanie (prywatne albo nie istnieje).

Niesprawdzone:
- czy przeniesione nerwy nie przenikają przez kości i mięśnie; każdego nerwu z osobna nie oglądałem;
- czy skrypty budujące naszą stronę (`…/scratchpad/t3d/cialo`) zmieniają układ współrzędnych BP3D (porównywałem z surowymi OBJ 4.0; jeśli strona przesuwa lub skaluje ciało, to samo trzeba zrobić z nowymi siatkami);
- polskie mianownictwo (nazwy w plikach są angielskie);
- upraszczanie siatek pod telefon (Allen i HCP są dużo za ciężkie);
- licencje: NIH 3D (strony wpisów), SUIT, Brainstem Navigator, Visible Ear, HRA 3D.

Skrypty: `ZM/skrypty/` (m.in. `bp43_pobierz.py`, `przenies_za.py`, `przenies_o3d.py`, `siatki_mni.py`, `rejestracja_mni2.py`, `ucho_wstaw.py`), uruchamiane z katalogu `ZM` przez `python3 -I`. Rozpakowany plik Blendera Z-Anatomy (do odtworzenia z `ZM/pliki/z-anatomy/repo/Z-Anatomy.zip`), pliki `.blend` Open3DModel i obrazy szablonu MNI (do ponownego pobrania) usunąłem.
