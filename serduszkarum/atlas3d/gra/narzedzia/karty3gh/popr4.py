s = open('pyt.py', encoding='utf-8').read()
def z(a, b):
    global s
    assert s.count(a) == 1, (a, s.count(a)); s = s.replace(a, b)
z("K('placik', 'Na czym opiera się model płacika klasycznego?', [", "K('placik', 'Co jest prawdą o modelu płacika klasycznego?', [")
z("('Na przepływie krwi od przestrzeni wrotnych do żyły środkowej.', T, 'to model anatomiczny.')", "('Opiera się na przepływie krwi od przestrzeni wrotnych do żyły środkowej.', T, 'to model anatomiczny.')")
z("('Na oddawaniu przez hepatocyty substancji do płynącej obok krwi.', T, 'to aspekt endokrynny.')", "('Podkreśla oddawanie przez hepatocyty substancji do płynącej obok krwi.', T, 'to aspekt endokrynny.')")
z("('Na przepływie żółci do przewodu w przestrzeni wrotnej.', F, 'to płacik czynnościowy.')", "('Opiera się na spływie żółci do przewodu w przestrzeni wrotnej.', F, 'tak rysuje się płacik czynnościowy.')")
z("('Na gradiencie tlenu w obszarze o kształcie rombu.', F, 'to gronko wątrobowe.')", "('Opiera się na gradiencie tlenu w obszarze o kształcie rombu.', F, 'tak opisuje się gronko wątrobowe.')")
z("W('placik', 'Która nazwa NIE oznacza płacika klasycznego?', [\n ('płacik anatomiczny', 'To ta sama figura.'), ('płacik wątrobowy', 'To ta sama figura.'), ('płacik czynnościowy', 'Nie: to model od strony żółci.'), ('płacik klasyczny anatomiczny', 'To ta sama figura.')], 2,",
  "W('placik', 'Która nazwa NIE oznacza tej samej figury co pozostałe?', [\n ('płacik anatomiczny', 'To płacik klasyczny.'), ('płacik wątrobowy', 'To płacik klasyczny.'), ('płacik czynnościowy', 'Nie pasuje: to model od strony żółci.'), ('płacik klasyczny', 'To płacik klasyczny.')], 2,")
z("('Według przypisu u człowieka brak błony podstawnej.', T, 'choć tekst wspomina o skąpej.')", "('U człowieka ściana sinusoidu nie ma błony podstawnej.', T, 'choć ogólnie opisuje się skąpą.')")
z("('Wszystkie wydalają płuca.', F, 'usuwają je nerki lub wracają do żółci.')", "('Wszystkie są wydalane wyłącznie z moczem.', F, 'część wraca z żółcią.')")
z("('Wpływa przez nią sok trzustkowy.', 2, 'z obu przewodów.')", "('Wypływa przez nią sok trzustkowy.', 2, 'każdą z nich trafia sok z trzustki.')")
open('pyt.py', 'w', encoding='utf-8').write(s)
