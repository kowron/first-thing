# Stan prac nad atlasem 3D – od tego zacząć po przerwie
- 23.12, 00:09: **TĘTNICE 3D OPUBLIKOWANE** (wersja 1797980916-34f7; 318 tętnic, 8 plansz). Składanie: `bash silnik/wstaw3d_do_R.sh` → `python3 -I anatomium/build_hub.py` → publikacja `serduszkarum/index.html` + `serduszkarum/atlas/3d/**` (limit 512 plików na wersję; dziś 495; tła 2D tylko *.tlo-2000.webp).
- 00:11: ruszyły ŻYŁY: `wf_zyly.js`, args {naraz:3} (UKŁADY, brzuch, klatka, zatoki, glowa, kg, miednica-kd, potem KONTROLA-Z1, Z2). Po nich: obejrzeć, testy, publikacja żył.
- Potem UKŁAD ODDECHOWY na człowieku (2–3 agentów): drzewo mapa_odd.json (458 struktur), to głównie obszary i części, nie rury – potrzebne oznaczanie obszarów na siatkach (krtań, nos, oskrzela, płuca z segmentami, opłucna).
- Zasady: 3:40–8:40 przerwa (inny czat), 8:43 dalej; układy na człowieku zawsze osobno; żyły i oddechowy na 2–3 agentach.
