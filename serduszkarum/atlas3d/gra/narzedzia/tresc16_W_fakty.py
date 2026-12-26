# -*- coding: utf-8 -*-
"""Lista kontrolna części W: wyspy trzustkowe (Junqueira ROZDZIAŁ 20, s. 457–459; pdf 468–470).
Zlecenie wymienia s. 455–459: na s. 455–456 (pdf 466–467) są tylko nadnercza, więc nie ma z nich faktów.
Granice: od nagłówka WYSPY TRZUSTKOWE (s. 457) do nagłówka ROZPROSZONY UKŁAD NEUROENDOKRYNOWY (s. 457), do tego ramka
o cukrzycy, ryc. 20-17 i tab. 20-4. Z działu o układzie neuroendokrynowym wzięte tylko zdanie dotyczące wysp i przewodów trzustki.
Kolejność jak w książce. Pola: (strona, waga 1–3, id karty albo None, gdzie w książce, fakt własnymi słowami, dlaczego bez karty)."""

A1 = 'WYSPY TRZUSTKOWE, akapit 1: czym są i gdzie leżą'
A2 = 'WYSPY TRZUSTKOWE, akapit 2: komórki i naczynia'
A3 = 'WYSPY TRZUSTKOWE, akapit 3: barwienia i ultrastruktura'
L = 'wyliczenie komórek A, B, D'
A4 = 'akapit o komórkach PP i enteroendokrynowych'
DN = 'ROZPROSZONY UKŁAD NEUROENDOKRYNOWY, zdanie o trzustce'
RG = 'akapity o regulacji i unerwieniu'
KL = 'ramka kliniczna: cukrzyca'
RP = 'ryc. 20-17, podpis główny'
RA = 'ryc. 20-17a i podpis'
RB = 'ryc. 20-17b i podpis'
RC = 'ryc. 20-17c i podpis'
RD = 'ryc. 20-17d i podpis'
RE = 'ryc. 20-17e (schemat)'
TA = 'tab. 20-4, wiersz komórek A'
TB = 'tab. 20-4, wiersz komórek B'
TD = 'tab. 20-4, wiersz komórek D'
TP = 'tab. 20-4, wiersz komórek PP'
TECH = 'dane techniczne zdjęcia (barwienie, powiększenie), nic o budowie'

F = [
    # --- s. 457: czym są wyspy
    ('457', 1, 'k-20-wyspa', A1, 'Wyspa trzustkowa (Langerhansa) to zwarta, kulista albo owalna grupa komórek dokrewnych.', None),
    ('457', 1, 'k-20-wyspy-gdzie', A1, 'Wyspy tkwią między pęcherzykami zewnątrzwydzielniczej części trzustki.', None),
    ('457', 1, 'k-20-wyspa', A1, 'Typowa wyspa ma od 100 do 200 µm średnicy.', None),
    ('457', 2, 'k-20-wyspa', A1, 'W przeciętnej wyspie jest kilkaset komórek.', None),
    ('457', 2, 'k-20-wyspa', A1, 'Zdarzają się wysepki złożone tylko z kilku komórek.', None),
    ('457', 1, 'k-20-wyspy-gdzie', A1, 'W całej trzustce jest więcej niż milion wysp.', None),
    ('457', 1, 'k-20-wyspy-gdzie', A1, 'Najwięcej wysp leży w wąskim rejonie ogona trzustki.', None),
    ('457', 1, 'k-20-wyspy-gdzie', A1, 'Wyspy łącznie to zaledwie 1–2% objętości całego narządu.', None),
    ('457', 1, 'k-20-wyspa', A1, 'Każdą wyspę odgradza od sąsiednich pęcherzyków bardzo cienka torebka z włókien siateczkowych.', None),
    ('457', 2, 'k-20-wyspa', A1, 'Wyspy i pęcherzyki mają wspólny początek: nabłonkowe zawiązki endodermy rozwijającego się jelita.', None),
    # --- komórki i naczynia
    ('457', 2, 'k-20-wyspa', A2, 'Komórki wysp są wielokątne albo zaokrąglone.', None),
    ('457', 1, 'k-20-wyspa', A2, 'Komórki wysp są mniejsze i bledsze od otaczających komórek pęcherzykowych.', None),
    ('457', 1, 'k-20-okienka', A2, 'Komórki wyspy tworzą pasma przedzielone włosowatymi naczyniami okienkowymi.', None),
    # --- barwienia i ultrastruktura
    ('457', 2, 'k-20-komorki-a', A3, 'Po zwykłych i trójbarwnych barwieniach większość komórek wysp jest kwaso- lub zasadochłonna i ma w cytoplazmie drobne ziarenka.', None),
    ('457', 2, 'k-20-komorki-b', A3, 'W mikroskopie elektronowym komórki wysp mają wygląd typowy dla komórek intensywnie wydzielających polipeptydy.', None),
    ('457', 2, 'k-20-komorki-b', A3, 'Ziarna wydzielnicze różnych komórek różnią się rozmiarem, kształtem i gęstością dla elektronów.', None),
    ('457', 2, 'k-20-komorki-a', A3, 'Rodzaje komórek wysp najłatwiej rozpoznaje się i bada metodami immunohistochemicznymi.', None),
    # --- wyliczenie A, B, D
    ('457', 1, 'k-20-komorki-a', L, 'Komórki alfa (A) uwalniają przede wszystkim glukagon.', None),
    ('457', 1, 'k-20-komorki-a', L, 'Komórki A leżą zwykle na obrzeżu wyspy.', None),
    ('457', 1, 'k-20-komorki-b', L, 'Komórki beta (B) wytwarzają insulinę.', None),
    ('457', 3, 'k-20-komorki-b', L, 'Nazwa insuliny pochodzi od łacińskiego insula, czyli wyspa.', None),
    ('457', 1, 'k-20-komorki-b', L, 'Komórek B jest w wyspie najwięcej.', None),
    ('457', 1, 'k-20-komorki-b', L, 'Komórki B zajmują głównie środek wyspy.', None),
    ('457', 1, 'k-20-komorki-d', L, 'Komórki delta (D) wydzielają somatostatynę.', None),
    ('457', 1, 'k-20-komorki-d', L, 'Komórki D są rozsiane po wyspie.', None),
    ('457', 2, 'k-20-komorki-d', L, 'Komórek D jest wyraźnie mniej niż A i B.', None),
    # --- PP i goście z jelita
    ('457', 1, 'k-20-komorki-pp', A4, 'Czwarty, rzadszy rodzaj to komórki PP, które wydzielają polipeptyd trzustkowy.', None),
    ('457', 2, 'k-20-komorki-pp', A4, 'Komórki PP częściej trafiają się w wyspach głowy trzustki.', None),
    ('457', 2, 'k-20-komorki-pp', A4, 'W wyspach bywa też po kilka komórek enteroendokrynowych podobnych do jelitowych.', None),
    ('457', 2, 'k-20-komorki-pp', A4, 'Takie komórki siedzą również w pęcherzykach i przewodach trzustki i wydzielają inne hormony działające na układ pokarmowy.', None),
    ('457', 2, 'k-20-komorki-pp', DN, 'Komórki enterochromochłonne z wysp i drobnych przewodów trzustki należą, z podobnymi komórkami jelita i dróg oddechowych, do rozproszonego układu neuroendokrynowego.', None),
    # --- regulacja i nerwy
    ('457', 1, 'k-20-hormony-wyspy', RG, 'O pracy komórek A i B decyduje głównie poziom glukozy we krwi względem prawidłowego.', None),
    ('457', 1, 'k-20-hormony-wyspy', RG, 'Prawidłowe stężenie glukozy na czczo to 70 mg/dl.', None),
    ('457', 1, 'k-20-hormony-wyspy', RG, 'Gdy glukozy przybywa, komórki B wypuszczają insulinę.', None),
    ('457', 1, 'k-20-hormony-wyspy', RG, 'Wysoka glukoza hamuje też wydzielanie glukagonu przez komórki A.', None),
    ('457', 1, 'k-20-hormony-wyspy', RG, 'Gdy glukozy ubywa, komórki A uwalniają glukagon.', None),
    ('457', 1, 'k-20-hormony-wyspy', RG, 'Przeciwne działanie obu hormonów pozwala precyzyjnie pilnować cukru we krwi i utrzymać homeostazę.', None),
    ('457', 1, 'k-20-krew-z-wyspy', RG, 'Insulina, glukagon i somatostatyna działają też parakrynnie, regulując wydzielanie w obrębie wyspy.', None),
    ('457', 1, 'k-20-krew-z-wyspy', RG, 'Hormony wysp wpływają również na pracę sąsiednich komórek pęcherzykowych.', None),
    ('457', 2, 'k-20-hormony-wyspy', RG, 'Mniej więcej co dziesiąta komórka A, B lub D ma tuż przy sobie zakończenie nerwu współczulnego albo przywspółczulnego.', None),
    ('457', 2, 'k-20-hormony-wyspy', RG, 'Te zakończenia mogą brać udział w sterowaniu wydzielaniem insuliny i glukagonu.', None),
    ('457', 2, 'k-20-hormony-wyspy', RG, 'Sygnał nerwowy przekazywany jest dalej do innych komórek wyspy przez złącza szczelinowe (neksusy), przenoszące jony i metabolity.', None),
    ('457', 1, 'k-20-hormony-wyspy', RG, 'Układ współczulny nasila wydzielanie glukagonu, a hamuje wydzielanie insuliny.', None),
    ('457', 1, 'k-20-hormony-wyspy', RG, 'Układ przywspółczulny zwiększa wydzielanie i glukagonu, i insuliny.', None),
    # --- ramka: cukrzyca
    ('457', 1, 'k-20-cukrzyca', KL, 'W cukrzycy insulina przestaje działać, komórki nie mogą pobierać glukozy i rośnie jej stężenie we krwi (hiperglikemia).', None),
    ('457', 1, 'k-20-cukrzyca', KL, 'Cukrzyca typu 1 to cukrzyca zależna od insuliny (IDDM).', None),
    ('457', 1, 'k-20-cukrzyca', KL, 'Typ 1 wynika z utraty komórek B niszczonych przez własny układ odpornościowy.', None),
    ('457', 1, 'k-20-cukrzyca', KL, 'Typ 1 leczy się regularnymi zastrzykami z insuliny.', None),
    ('457', 1, 'k-20-cukrzyca', KL, 'Cukrzyca typu 2 to cukrzyca niezależna od insuliny (NIDDM).', None),
    ('457', 1, 'k-20-cukrzyca', KL, 'W typie 2 komórki B są, ale nie dają rady wytworzyć dość insuliny przy wysokim cukrze.', None),
    ('457', 1, 'k-20-cukrzyca', KL, 'W typie 2 docelowe komórki w tkankach są oporne albo nie odpowiadają na insulinę.', None),
    ('457', 1, 'k-20-cukrzyca', KL, 'Typ 2 często towarzyszy otyłości.', None),
    ('457', 2, 'k-20-cukrzyca', KL, 'Na początek typu 2 duży wpływ mają słabo jeszcze poznane, wieloczynnikowe uwarunkowania genetyczne.', None),
    # --- ryc. 20-17
    ('458', 2, 'k-20-wyspy-gdzie', RP, 'Na preparacie wyspy to blade, zwarte skupiska komórek otoczone zewnątrzwydzielniczymi pęcherzykami.', None),
    ('458', 3, None, RA, 'Zdjęcie 20-17a: barwienie HE, powiększenie 12,5×.', TECH),
    ('458', 1, 'k-20-naczynia-wyspy', RB, 'Do każdej wyspy wnika po kilka tętniczek.', None),
    ('458', 1, 'k-20-naczynia-wyspy', RB, 'Tętniczki rozgałęziają się wśród komórek obwodu wyspy na włosowate naczynia okienkowe.', None),
    ('458', 1, 'k-20-naczynia-wyspy', RB, 'Przed wyjściem z wyspy naczynia włosowate schodzą się w jej środku.', None),
    ('458', 1, 'k-20-krew-z-wyspy', RB, 'Odprowadzające naczynia włosowate niosą krew z wyspy do pęcherzyków, które ją otaczają.', None),
    ('458', 1, 'k-20-krew-z-wyspy', RB, 'Ten lokalny obieg krwi pozwala niektórym hormonom wyspy pomagać w sterowaniu wydzielaniem innych komórek wyspy i sąsiednich pęcherzyków.', None),
    ('458', 3, None, RB, 'Zdjęcie 20-17b: barwienie HE, powiększenie 40×.', TECH),
    ('458', 2, 'k-20-komorki-a', RC, 'W barwieniu HE komórki wyspy wyglądają podobnie, choć mogą różnić się wielkością i stopniem zasadochłonności.', None),
    ('458', 2, 'k-20-okienka', RC, 'Na preparacie HE w wyspie widać też naczynia włosowate.', None),
    ('458', 3, None, RC, 'Zdjęcie 20-17c: barwienie HE, powiększenie 55×.', TECH),
    ('458', 2, 'k-20-komorki-a', RD, 'Po barwieniu zmodyfikowaną fuksyną aldehydową ziarna komórek A z obwodu są intensywnie brązowopurpurowe.', None),
    ('458', 2, 'k-20-komorki-b', RD, 'W tej metodzie ziarna komórek B ze środka wyspy wychodzą brązowopomarańczowe.', None),
    ('458', 2, 'k-20-okienka', RD, 'Tkanka łączna siateczkowa z torebki wyspy i spod naczyń włosowatych barwi się w tym preparacie na zielono.', None),
    ('458', 2, 'k-20-komorki-a', RD, 'Przeciwciała przeciw poszczególnym hormonom pozwalają bezbłędnie wskazać każdy rodzaj komórki wyspy.', None),
    ('458', 3, None, RD, 'Zdjęcie 20-17d: zmodyfikowana fuksyna aldehydowa z jasną zielenią, powiększenie 300×.', TECH),
    ('458', 2, 'k-20-wyspa', RE, 'Schemat pokazuje cztery główne komórki: A od glukagonu, B od insuliny, D od somatostatyny i PP od polipeptydu trzustkowego.', None),
    # --- tab. 20-4
    ('459', 1, 'k-20-komorki-a', TA, 'Komórki A to ok. 20% komórek wyspy.', None),
    ('459', 2, 'k-20-komorki-a', TA, 'Glukagon jest polipeptydem o masie 3500 Da.', None),
    ('459', 1, 'k-20-komorki-a', TA, 'Glukagon uwalnia z tkanek zapasy energii, rozkładając glikogen (glikogenoliza) i tłuszcze (lipoliza).', None),
    ('459', 1, 'k-20-komorki-a', TA, 'Glukagon podnosi stężenie glukozy we krwi.', None),
    ('459', 1, 'k-20-komorki-b', TB, 'Komórki B to ok. 70% komórek wyspy.', None),
    ('459', 2, 'k-20-komorki-b', TB, 'Insulina to dimer dwóch łańcuchów spiętych mostkami dwusiarczkowymi, o masie 5700–6000 Da (tabela nazywa je α i β, powszechnie przyjęte nazwy to A i B – karta liter nie podaje).', None),
    ('459', 1, 'k-20-komorki-b', TB, 'Insulina działa na wiele tkanek i sprawia, że glukoza wchodzi do komórek.', None),
    ('459', 1, 'k-20-komorki-b', TB, 'Insulina obniża stężenie glukozy we krwi.', None),
    ('459', 1, 'k-20-komorki-d', TD, 'Komórki D stanowią 5–10% komórek wyspy.', None),
    ('459', 2, 'k-20-komorki-d', TD, 'Somatostatyna jest polipeptydem o masie 1650 Da.', None),
    ('459', 1, 'k-20-komorki-d', TD, 'Somatostatyna działa miejscowo, parakrynnie: hamuje wydzielanie innych hormonów wyspy.', None),
    ('459', 1, 'k-20-komorki-d', TD, 'Somatostatyna hamuje też uwalnianie hormonu wzrostu (GH) i tyreotropiny (TSH) z gruczołowej części przysadki.', None),
    ('459', 1, 'k-20-komorki-d', TD, 'Somatostatyna hamuje wydzielanie kwasu solnego przez komórki okładzinowe żołądka.', None),
    ('459', 1, 'k-20-komorki-pp', TP, 'Komórki PP są w wyspach rzadkie.', None),
    ('459', 2, 'k-20-komorki-pp', TP, 'Polipeptyd trzustkowy ma masę 4200 Da.', None),
    ('459', 1, 'k-20-komorki-pp', TP, 'Polipeptyd trzustkowy pobudza komórki główne żołądka.', None),
    ('459', 1, 'k-20-komorki-pp', TP, 'Polipeptyd trzustkowy hamuje wydzielanie żółci.', None),
    ('459', 1, 'k-20-komorki-pp', TP, 'Polipeptyd trzustkowy hamuje wydzielanie wodorowęglanów i enzymów trzustki.', None),
    ('459', 1, 'k-20-komorki-pp', TP, 'Polipeptyd trzustkowy osłabia ruchy jelit.', None),
    # --- dopisane po kontroli (na końcu, żeby nie zmieniać numerów)
    ('458', 2, 'k-20-komorki-d', RE, 'Na schemacie komórki D leżą także w głębi wyspy, między komórkami B, a nie tylko przy brzegu.', None),
    ('458', 2, 'k-20-komorki-pp', RE, 'Na schemacie nieliczne komórki PP narysowano na brzegu wyspy.', None),
]
