# Stan prac nad atlasem 3D – od tego zacząć po przerwie
- 23.12, 00:09: **TĘTNICE 3D OPUBLIKOWANE** (wersja 1797980916-34f7; 318 tętnic, 8 plansz). Składanie: `bash silnik/wstaw3d_do_R.sh` → `python3 -I anatomium/build_hub.py` → publikacja `serduszkarum/index.html` + `serduszkarum/atlas/3d/**` (limit 512 plików na wersję; dziś 495; tła 2D tylko *.tlo-2000.webp).
- 00:11: ruszyły ŻYŁY: `wf_zyly.js`, args {naraz:3} (UKŁADY, brzuch, klatka, zatoki, glowa, kg, miednica-kd, potem KONTROLA-Z1, Z2). Po nich: obejrzeć, testy, publikacja żył.
- Potem UKŁAD ODDECHOWY na człowieku (2–3 agentów): drzewo mapa_odd.json (458 struktur), to głównie obszary i części, nie rury – potrzebne oznaczanie obszarów na siatkach (krtań, nos, oskrzela, płuca z segmentami, opłucna).
- Zasady: 3:40–8:40 przerwa (inny czat), 8:43 dalej; układy na człowieku zawsze osobno; żyły i oddechowy na 2–3 agentach.

- 23.12, 02:52: **ŻYŁY 3D OPUBLIKOWANE** (wersja 1797990730-37ae + porządek po 2D; 280 żył, 8 plansz, 39 ujęć). Zamrożona wersja z żyłami: `S/t3dz` (osobne drzewo; silnik, wyjscie, dane) – z niej składano stronę (`ZLOZ_OPCJE="--bez-sklejania --bez-rysowania-plansz" bash S/t3dz/silnik/wstaw3d_do_R.sh`). Dodane w trakcie: węzeł `z-siec-grzbietowa-reki` (po zmianie drzewa puścić też `python3 S/atlas56/silnik/zloz_atlas.py`), `a.spij()` (3D nie rysuje pod atlasem 2D), podpowiedź gestów w słowach układu – te same łatki są w `T3/silnik`.
- 02:32: ruszył UKŁAD ODDECHOWY: `wf_odd.js` (ODD-SILNIK, ODD-GLOWA, ODD-KLATKA), run `wf_32d842ab-ce3`, brief `BRIEF_ODD.md`; agenci sami kończą o 3:26. Od 8:43 dalej: dokończenie, kontrola z Bochenkiem, plansze oddechowe, publikacja.
- Publikacja: jedno wywołanie przyjmuje najwyżej 256 pozycji (pliki + usuwane razem).
