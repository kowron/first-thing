s = open('pyt.py', encoding='utf-8').read()
def z(a, b, n=1):
    global s
    assert s.count(a) == n, (a, s.count(a)); s = s.replace(a, b)
# kolokwium: więcej poprawnych E/F
z(""" ('Między śródbłonkiem a hepatocytami w przestrzeni Dissego.', F, 'tam leżą komórki Ito.'),
 ('W wyściółce sinusoidów.', F, 'tam leżą komórki Kupffera.'),""", """ ('W pobliżu przestrzeni wrotnych.', T, 'na obwodzie płacika.'),
 ('Między śródbłonkiem a hepatocytami w przestrzeni Dissego.', F, 'tam leżą komórki Ito.'),""")
z(""" ('Ich ścianę tworzą sześcienne cholangiocyty.', T, 'to pierwszy odcinek z nabłonkiem.'),""", """ ('Ich ścianę tworzy nabłonek wielowarstwowy płaski.', F, 'tworzą ją sześcienne cholangiocyty.'),""")
z("""'tam warstwa jest bardzo cienka.')], (CD, ZADNE), 2, [1])""", """'tam warstwa jest bardzo cienka.')], (CD, ZADNE), 2, [1])""")
z(""" ('Na przepływie krwi od żyły środkowej do przestrzeni wrotnych.', F, 'kierunek jest odwrotny.'),""", """ ('Na oddawaniu przez hepatocyty substancji do płynącej obok krwi.', T, 'to aspekt endokrynny.'),""")
z(""" ('Żółć styka się w niej bezpośrednio z hepatocytami.', F, 'jest tam osocze, nie żółć.'),""", """ ('Wnikają do niej mikrokosmki hepatocytów.', T, 'obmywane osoczem.'),""")
z(""" ('Wcześnie, w ostrej fazie choroby.', F, 'pojawia się późno.'), ('Późno w przebiegu przewlekłej choroby.', T, 'to skutek długiego procesu.'),""", """ ('Wcześnie, w ostrej fazie choroby.', F, 'pojawia się późno w chorobie przewlekłej.'), ('Przed rozpoczęciem jakiegokolwiek włóknienia.', F, 'włóknienie należy do marskości.'),""")
z("""'to następstwo przewlekłej choroby.')], (AC, ZADNE), 1, [3])""", """'to następstwo przewlekłej choroby.')], (AC, ZADNE), 2, [3])""")
z(""" ('Ma mniej kolagenu niż sinusoidy.', F, 'ma go więcej.'),""", """ ('Uchodzą do niej sinusoidy płacika.', T, 'zbiegają się w niej.'),""")
z(""" ('W wyściółce sinusoidów.', T, 'mają krew przed sobą.'), ('W przestrzeni Dissego z kroplami witaminy A.', F, 'to komórki Ito.'),""", """ ('W ścianie żyły środkowej jako jej śródbłonek.', F, 'leżą w wyściółce sinusoidów.'), ('W przestrzeni Dissego z kroplami witaminy A.', F, 'to komórki Ito.'),""")
z(""" ('Pompy Na+ w błonie podstawno-bocznej, woda idzie biernie.', T, 'czynny sód, bierna woda.'),""", """ ('Czynne pompy wody w błonie szczytowej.', F, 'czynny jest transport Na+ podstawno-bocznie.'),""")
# liczby: dobra odpowiedź w różnych miejscach
z("""[('0,5%', 'Za mało: ok. 2%.'), ('2%', 'Tak, to ok. 1,5 kg.'), ('5%', 'Za dużo: ok. 2%.'), ('10%', 'Za dużo: ok. 2%.')], 1,""", """[('0,5%', 'Za mało: ok. 2%.'), ('1%', 'Za mało: ok. 2%.'), ('1,5%', 'Za mało: ok. 2%.'), ('2%', 'Tak, to ok. 1,5 kg.')], 3,""")
z("""[('1–2', 'To liczba przewodzików w triadzie.'), ('3–6', 'Tak, od trzech do sześciu.'), ('8–10', 'Za dużo: 3–6.'), ('12', 'Za dużo: 3–6.')], 1,""", """[('3–6', 'Tak, od trzech do sześciu.'), ('7–9', 'Za dużo: 3–6.'), ('10–12', 'Za dużo: 3–6.'), ('13–15', 'Za dużo: 3–6.')], 0,""")
z("""[('2', 'Dwie ogranicza gronko.'), ('3', 'Tak, trzech płacików klasycznych.'), ('4', 'Są trzy.'), ('6', 'Są trzy.')], 1,""", """[('3', 'Tak, trzech płacików klasycznych.'), ('4', 'Są trzy.'), ('5', 'Są trzy.'), ('6', 'Sześć boków ma figura klasyczna, żył są trzy.')], 0,""")
z("""[('od 1 triady do 1 żyły', 'Są po dwie.'), ('od 2 triad do 2 żył', 'Tak, po dwie.'), ('od 3 triad do 1 żyły', 'Są po dwie.'), ('od 1 triady do 3 żył', 'Są po dwie.')], 1,""", """[('od 1 triady do 1 żyły', 'Są po dwie.'), ('od 1 triady do 3 żył', 'Są po dwie.'), ('od 3 triad do 1 żyły', 'Są po dwie.'), ('od 2 triad do 2 żył', 'Tak, po dwie.')], 3,""")
z("""[('5–10 ml', 'Za mało: 30–50 ml.'), ('30–50 ml', 'Tak.'), ('150–200 ml', 'Za dużo: 30–50 ml.'), ('około 1 l', 'Za dużo: 30–50 ml.')], 1,""", """[('2–5 ml', 'Za mało: 30–50 ml.'), ('5–10 ml', 'Za mało: 30–50 ml.'), ('10–20 ml', 'Za mało: 30–50 ml.'), ('30–50 ml', 'Tak.')], 3,""")
z("""[('0,1–0,5', 'Norma to 0,3–1,9.'), ('0,3–1,9', 'Tak, 0,3–1,9 mg/dl.'), ('2,5–3,5', 'To już powyżej normy.'), ('1,9–4,0', '1,9 to górna granica.')], 1,""", """[('0,3–1,9', 'Tak, 0,3–1,9 mg/dl.'), ('1,9–2,5', '1,9 to górna granica.'), ('2,5–3,5', 'To już powyżej normy.'), ('3,5–5,0', 'To znacznie powyżej normy.')], 0,""")
# oceń: mniej więcej tyle samo zdań fałszywych co prawdziwych
z("('Jest rozmieszczona równomierniej niż szorstka.', T, 'rozkłada się w całej cytoplazmie.')", "('Jest skupiona głównie tuż przy jądrze.', F, 'rozkłada się dość równomiernie.')")
z("('Produkty jej pracy zwykle usuwa się z żółcią.', T, 'trafiają do kanalików.')", "('Produkty jej pracy zwykle trafiają do krwi, a nie do żółci.', F, 'zwykle usuwa się je z żółcią.')")
z("('Odbywa się nieustannie.', T, 'bez przerw między posiłkami.')", "('Odbywa się tylko po posiłku.', F, 'odbywa się nieustannie.')")
z("('Do kanalików hepatocyty wydzielają także wodę.', T, 'razem ze składnikami.')", "('Do kanalików hepatocyty nie wydzielają wody.', F, 'wydzielają wodę razem ze składnikami.')")
z("('Sekretyna pobudza w pęcherzyku wydzielanie wody i wodorowęglanów.', T, 'jak w trzustce.')", "('Sekretyna hamuje w pęcherzyku wydzielanie wody i wodorowęglanów.', F, 'sekretyna je pobudza.')")
z("('Po usunięciu pęcherzyka żółć płynie bezpośrednio do jelit.', T, 'z poważnymi skutkami dla trawienia.')", "('Po usunięciu pęcherzyka żółć przestaje płynąć do jelit.', F, 'płynie bezpośrednio z wątroby do jelit.')")
z("('Włóknienie wychodzi poza przestrzenie wrotne.', T, 'sięga w głąb płacików.')", "('Włóknienie pozostaje w obrębie przestrzeni wrotnych.', F, 'wychodzi poza nie, w głąb płacików.')")
z("('Komórki często mają dwa jądra.', T, 'to cecha hepatocytów.')", "('Komórki prawie nigdy nie mają dwóch jąder.', F, 'często są dwujądrzaste.')")
z("('Uwolnione żelazo i bilirubinę wychwytują hepatocyty.', T, 'przejmują je z otoczenia.')", "('Uwolnione żelazo i bilirubinę wychwytują komórki Ito.', F, 'wychwytują je hepatocyty.')")
z("('Hepatocyty strefy I mogą korzystać z metabolizmu tlenowego.', T, 'mają dużo tlenu.')", "('Hepatocyty strefy I pracują głównie beztlenowo.', F, 'mają dużo tlenu i mogą z niego korzystać.')")
z("('Bardziej niż okołowrotne zajmują się detoksykacją.', T, 'oraz przemianami glikogenu.')", "('Mniej niż okołowrotne zajmują się detoksykacją.', F, 'zajmują się nią bardziej.')")
z("('Żyła wrotna zbiera krew m.in. ze śledziony.', T, 'obok żołądka i jelit.')", "('Żyła wrotna nie zbiera krwi ze śledziony.', F, 'zbiera ją z żołądka, jelit i śledziony.')")
z("('Bilirubina 2,5 mg/dl przekracza normę.', T, 'górna granica to 1,9.')", "('Bilirubina 2,5 mg/dl mieści się w normie.', F, 'górna granica to 1,9 mg/dl.')")
z("('Czyni ślinę lekko hipotoniczną.', T, 'odzyskując jony.')", "('Czyni ślinę wyraźnie hipertoniczną.', F, 'ślina staje się lekko hipotoniczna.')")
# trudność 3: odpowiedzi różnią się jednym słowem
for p in ['Które zdanie o hepatocytach jest prawdziwe?', 'Które zdanie o strefie I gronka jest prawdziwe?', 'Które zdanie o przestrzeni Dissego jest prawdziwe?', 'Które zdanie o kanalikach Heringa jest prawdziwe?', 'Które zdanie o triadzie jest prawdziwe?', 'Które zdanie o sinusoidach wątroby jest prawdziwe?', 'Które zdanie o żyle środkowej jest prawdziwe?', 'Które zdanie o hepatocytach płacika jest prawdziwe?', 'Jak nabłonek pęcherzyka usuwa wodę z żółci?', 'Jak wygląda cytoplazma hepatocytu w rutynowym barwieniu?', 'Jaki nabłonek mają przewody wątrobowe, pęcherzykowy i żółciowy wspólny?', 'Które zdanie o stłuszczeniu wątroby jest prawdziwe?']:
    i = s.index(repr(p)); j = s.index('\n', s.index('], (', i))
    seg = s[i:j]
    import re
    seg2 = re.sub(r'(\)\], \([^)]*\), )[12](, \[)', r'\g<1>3\2', seg)
    assert seg2 != seg, p
    s = s[:i] + seg2 + s[j:]
open('pyt.py', 'w', encoding='utf-8').write(s)
