# Stan prac nad atlasem 3D (22.12, ok. 22:25) – od tego zacząć po przerwie
Użytkownik wstrzymał dokładanie agentów: po nodze (kd), mózgu (mozg) i wymieniankach nikt nowy nie rusza, dopóki nie da znaku.
Skończone: SILNIK, CIAŁO, PANEL, glowa, kg, klatka, brzuch. W toku: kd, mozg (wf_baa39959-d52).
Zostało (skrypt wf_3d_b.js, args {naraz, tylko:[…]}): miednica, PLANSZE (8 plansz zamiast 28), SKŁADANIE (marszałek), KONTROLA-1 (glowa, mozg), KONTROLA-2 (kg, klatka), KONTROLA-3 (brzuch, miednica, kd). Przed startem usunąć uwagę PAUZA z PLAN.md i dzienniki zawierające tylko PAUZĘ. Potem: obejrzeć, testy, publikacja, podpis źródła BodyParts3D na stronie.

Zasada użytkownika (22:26): każda tętnica z wymienianki musi być narysowana – lista braków i sprawdzian `spr_wym.py` w PLAN.md; węzły w mapa_tetnic.json dodać przed startem kontroli.

## 22:42 – kd i mozg skończone (raporty/kd.md, raporty/mozg.md)
Do zrobienia przez SKŁADANIE: (1) wgrać poprawkę rdzenia kręgowego: `python3 tetnice_src/mozg_popraw_rdzen.py cialo && python3 cialo/buduj.py mozg` (rdzeń szedł przez trzony kręgów), (2) kamera.js: lec() przy czas=0 nie odświeża obrazu (USTALENIA), (3) po wyborze tętnic mózgu pokazywać mózg (dla przedniej i tylnej jedną półkulę), (4) t. krezkowa górna – dalsze piętra łuków wyraźniej, (5) klasy.json: części m. czworobocznego i mm. goleni policzone jako kości, (6) miednica: t. biodrowa wspólna kończy się w (±33, −94, 902).
