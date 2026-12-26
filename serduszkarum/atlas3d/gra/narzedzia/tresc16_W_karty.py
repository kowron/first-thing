# -*- coding: utf-8 -*-
"""Karty części W: wyspy trzustkowe (Junqueira rozdział 20, s. 457–459). Id i położenia = znaczniki w gra/swiat/wyspa.js.
k-20-wyspy-gdzie i k-20-wyspa zawierają też treść rozdz. 16 (fakty J16-F014–F016, F078, F079 z lista16_F.json); szkice z karty16_F.json
usunięte, więc te dwa id są już tylko tutaj.
Kolejność: droga z przodu: przed torebką wyspy → obwód → środek → naczynie włosowate."""


def J(id, kraina, typ, opis, swiat, s, t, la, en, kr, wi, str_, widok, **kw):
    k = dict(id=id, zr='J', kraina=kraina, miejsce=dict(typ=typ, opis=opis, swiat=swiat, s=s), t=t, la=la, en=en,
             kr=kr, wi=wi, str=str_, swiat=widok)
    k.update(kw)
    return k


K = [
    # ============ przed torebką wyspy (świat „wyspa”, szczelina między pęcherzykami) ============
    J('k-20-wyspy-gdzie', 'miedzy-pecherzykami', 'wejscie', 'Przed torebką wyspy', 'wyspa', 56,
      'Wyspy wśród pęcherzyków', 'insulae pancreaticae', 'Islets among the acini',
      'Ponad milion wysepek tkwi wśród pęcherzyków, a razem to tylko 1–2% trzustki. Najgęściej jest w wąskim ogonie.',
      'Rozejrzyj się: dokoła grona pęcherzyków produkujących sok, a pośród nich tu i tam okrągła, jaśniejsza plama. To wyspy '
      'Langerhansa. Na preparacie pod małym powiększeniem wyglądają jak blade wysepki na ciemniejszym morzu części '
      'zewnątrzwydzielniczej, bo ich komórki są drobniejsze i słabiej się barwią. Każdą oblega wiele pęcherzyków surowiczych. '
      'W całej trzustce jest ich ponad milion, a najwięcej leży w wąskim ogonie. Liczba robi wrażenie, objętość już nie: to '
      'zaledwie 1–2% narządu, reszta to fabryka enzymów. Gdzie obok klinowatych komórek z maleńkimi światłami zobaczysz '
      'zwarty zespół drobniejszych komórek bez przewodu, tam zaczyna się świat hormonów.',
      '356–358, 457–458',
      'Między ciemnymi gronami pęcherzyków pojawia się okrągłe, jaśniejsze skupisko w cienkiej, włóknistej otoczce; prowadzi do '
      'niego wąska szczelina. W tle majaczą kolejne wyspy, mniejsze i większe: widać, że jest ich mnóstwo, choć zajmują mało miejsca.',
      polacz=['k-20-wyspa', 'k-16-trzustka']),

    # ============ obwód wyspy ============
    J('k-20-wyspa', 'wyspa-obwod', 'gruczol', 'Wejście na wyspę, obwód', 'wyspa', 84,
      'Wyspa Langerhansa', 'insula pancreatica', 'Pancreatic islet of Langerhans',
      'Zwarta, okrągła grupa drobnych komórek dokrewnych, zwykle 100–200 µm. Od pęcherzyków odgradza ją cieniutka torebka z włókien siateczkowych.',
      'Witaj na wyspie. Jej mieszkanki nie robią soku trawiennego, tylko hormony, i przypominają komórki enteroendokrynowe z '
      'nabłonka jelita. Wyspa to zwarta kula albo owal, zwykle o średnicy 100–200 µm i z kilkuset komórkami, choć trafiają się '
      'też maleńkie, po kilka. Komórki są wielokątne lub zaokrąglone, mniejsze i jaśniejsze niż w sąsiednich pęcherzykach. '
      'Granicę wyznacza bardzo cienka torebka z włókien siateczkowych. Ciekawostka: wyspy i pęcherzyki wyrastają z tych samych '
      'nabłonkowych zawiązków endodermy jelita zarodka. Główne rodzaje komórek są cztery: A, B, D i PP, kolejno od glukagonu, '
      'insuliny, somatostatyny i polipeptydu trzustkowego. Choć wyspy siedzą w trzustce, Junqueira opisuje je przy gruczołach dokrewnych.',
      '356, 457–458',
      'Przy wejściu przeciskasz się przez cienką, jasną siateczkę włókien. Za nią komórki wyraźnie mniejsze i bledsze niż w '
      'pęcherzykach, ułożone w sznury między włośniczkami; nigdzie nie ma światła ani przewodu.',
      polacz=['k-20-wyspy-gdzie', 'k-20-komorki-a', 'k-20-naczynia-wyspy']),
    J('k-20-komorki-a', 'wyspa-obwod', 'komorka', 'Obwód wyspy, pas różowoczerwonych komórek', 'wyspa', 100,
      'Komórki A – glukagon', 'cellulae alpha (A)', 'Alpha (A) cells',
      'Komórki A, zwykle na obrzeżu wyspy, wydzielają glukagon. Otwiera on magazyny energii i podnosi cukier we krwi. To ok. 20% komórek wyspy.',
      'Jesteś na obrzeżu wyspy, gdzie zazwyczaj mieszkają komórki A (alfa) – mniej więcej co piąta mieszkanka wyspy. Produkują przede wszystkim '
      'glukagon, polipeptyd o masie 3500 Da. Jego zadanie to otwierać spiżarnie: w tkankach i narządach uruchamia rozkład '
      'glikogenu (glikogenolizę) oraz tłuszczów (lipolizę). Uwolniona energia trafia do obiegu, a glukozy we krwi przybywa. Jak '
      'je odróżnić od sąsiadek? W zwykłym HE wszystkie komórki wyspy są podobne, czasem różnią się wielkością i nasileniem '
      'zasadochłonności. Po barwieniu zmodyfikowaną fuksyną aldehydową ziarna komórek A wychodzą intensywnie brązowopurpurowo. Pewność dają '
      'jednak dopiero przeciwciała przeciw konkretnym hormonom.',
      '457–459',
      'Na obwodzie wyspy dużo różowoczerwonych komórek pełnych ciemnych ziaren; drobiny glukagonu odrywają się od nich i płyną ku '
      'naczyniom. Gdy cukier spada, ziarna suną do błony i glukagonu leci więcej.',
      punkty=['HE i barwienia trójbarwne: większość komórek wyspy jest kwaso- lub zasadochłonna i ma drobne ziarenka w cytoplazmie.',
              'Immunohistochemia pozwala bezbłędnie wskazać komórki A, B, D i PP.'],
      polacz=['k-20-komorki-b', 'k-20-hormony-wyspy']),
    J('k-20-komorki-d', 'wyspa-obwod', 'komorka', 'Pojedyncze, rozsiane po wyspie komórki (w grze pomarańczowe)', 'wyspa', 118,
      'Komórki D – hamulec wyspy', 'cellulae delta (D)', 'Delta (D) cells',
      'Rozsiane po wyspie komórki D wydzielają somatostatynę, czyli hamulec. Przycisza ona inne hormony wyspy, a także dwa hormony przysadki i kwas w żołądku.',
      'Widzisz rzadkie, porozrzucane komórki D (delta)? Jest ich wyraźnie mniej niż A i B: tylko 5–10% komórek wyspy. Na schemacie w książce leżą '
      'nie tylko przy brzegu, ale i głębiej, między komórkami B. Pomarańczowe są tylko na tym schemacie i w grze. Wydzielają '
      'somatostatynę, niewielki polipeptyd o masie 1650 Da. Najlepiej myśleć o niej jak o hamulcu. Przede wszystkim działa z '
      'bliska, parakrynnie: przycisza wydzielanie pozostałych hormonów wyspy. Ten sam hormon hamuje też uwalnianie hormonu '
      'wzrostu (GH) i hormonu pobudzającego tarczycę (TSH) w gruczołowej części przysadki. W żołądku ogranicza wydzielanie '
      'kwasu solnego przez komórki okładzinowe, te same, które zalewały cię tam kwasem.',
      '457–459',
      'Pojedyncze pomarańczowe komórki z krótkimi wypustkami ku sąsiadkom; kiedy wypuszczają pomarańczowe kuleczki, pobliskie '
      'strumyczki insuliny i glukagonu na chwilę rzedną.',
      polacz=['k-20-hormony-wyspy', 'k-okladzinowa']),
    J('k-20-komorki-pp', 'wyspa-obwod', 'komorka', 'Brzeg wyspy, rzadkie komórki (w grze zielone)', 'wyspa', 136,
      'Komórki PP i komórki jak w jelicie', 'cellulae PP; polypeptidum pancreaticum', 'PP cells and pancreatic polypeptide',
      'Rzadkie komórki PP, częstsze w głowie trzustki, wydzielają polipeptyd trzustkowy. Pobudza on komórki główne żołądka, a hamuje wydzielanie żółci, wodorowęglanów i enzymów trzustki oraz ruchy jelit.',
      'Czwarty rodzaj spotkasz rzadko: komórki PP, częstsze w wyspach leżących w głowie trzustki. Na schemacie w książce '
      'narysowano je na samym brzegu wyspy; zieleń to tylko umowna barwa. Ich polipeptyd trzustkowy ma '
      'masę 4200 Da i działa dwojako: komórki główne żołądka pobudza, za to hamuje wydzielanie żółci, wodorowęglanów i enzymów '
      'trzustki oraz spowalnia ruchy jelit. Poza czterema głównymi typami wyspa ma zwykle garstkę komórek enteroendokrynowych, '
      'takich jak w jelicie. Spotkasz je również poza wyspami: pojedyncze tkwią między '
      'komórkami pęcherzyków i w ścianie przewodów. One też wypuszczają hormony ważne dla trawienia, tylko inne niż cztery główne. Komórki enterochromochłonne z wysp i drobnych przewodów zalicza się, razem z pokrewnymi komórkami jelita i '
      'dróg oddechowych, do rozproszonego układu neuroendokrynowego (DNES).',
      '457–459',
      'Wśród różowych i pomarańczowych komórek błyskają pojedyncze zielone; w wyspach głowy trzustki trafiają się częściej. Obok '
      'siedzi kilka drobnych komórek z ziarenkami przy podstawie, takich jak w nabłonku jelita.',
      polacz=['k-glowna', 'k-jc-dokrewne', 'k-16-trzustka-regulacja']),

    # ============ środek wyspy ============
    J('k-20-komorki-b', 'wyspa-srodek', 'komorka', 'Środek wyspy, gęsto ułożone komórki (w grze fioletowe)', 'wyspa', 180,
      'Komórki B – insulina', 'cellulae beta (B)', 'Beta (B) cells',
      'Środek wyspy zajmują głównie komórki B, najliczniejsze (ok. 70%). Ich insulina wpuszcza glukozę do komórek i obniża cukier we krwi.',
      'Jesteś w sercu wyspy, w królestwie komórek B (beta). Jest ich najwięcej, około 70%. Robią insulinę, nazwaną od '
      'łacińskiego insula, czyli wyspa. To dimer: dwa łańcuchy spięte mostkami dwusiarczkowymi, razem 5700–6000 Da. '
      'Działa w wielu tkankach i narządach: pozwala glukozie wejść do komórek, więc cukru we krwi ubywa. Fiolet to tylko '
      'umowna barwa z książkowego schematu: w HE komórki wyspy są do siebie podobne, a po barwieniu zmodyfikowaną fuksyną '
      'aldehydową ziarna komórek B są brązowopomarańczowe. W mikroskopie elektronowym komórki wysp wyglądają jak '
      'typowe, zapracowane fabryki polipeptydów, a ich ziarna wydzielnicze różnią się między komórkami rozmiarem, kształtem i '
      'gęstością dla elektronów.',
      '457–459',
      'Gęste sznury fioletowych komórek przetkane naczyniami. Gdy cukier skacze, komórki jaśnieją, ziarna podjeżdżają do błony i w '
      'stronę naczynia płynie deszcz drobin insuliny.',
      polacz=['k-20-hormony-wyspy', 'k-20-cukrzyca']),
    J('k-20-naczynia-wyspy', 'wyspa-srodek', 'warstwa', 'Środek wyspy, wśród łuków naczyń włosowatych', 'wyspa', 206,
      'Tętniczki i włośniczki wyspy', 'arteriolae et vasa capillaria insulae', 'Islet arterioles and capillaries',
      'Do wyspy wpada kilka tętniczek. Dzielą się na okienkowe włośniczki wśród komórek obwodu, a te zbiegają ku środkowi, zanim krew odpłynie.',
      'Wyspa ma własny, sprytnie ułożony krwiobieg. Z zewnątrz wpada do niej kilka tętniczek. Rozgałęziają się między komórkami '
      'obwodu, tam gdzie mieszka wiele komórek A, i przechodzą w sieć włośniczek z okienkami. Te naczynia schodzą się potem w '
      'środku wyspy, wśród komórek B, i dopiero stamtąd krew ją opuszcza. Dzięki temu komórki dokrewne mają strumień tuż pod '
      'ręką i mogą od razu oddawać do niego swój produkt. Układ ma znaczenie: krew mija najpierw jedne komórki, potem inne, a na '
      'końcu trafia do pęcherzyków wokół, więc niesie im wiadomości z wyspy.',
      '458',
      'Grubsza tętniczka przebija torebkę i dzieli się wśród komórek obwodu na cienkie rurki z okienkami; rurki zbiegają się ku '
      'środkowi, a w nich suną czerwone krwinki, wszystkie w jedną stronę.',
      polacz=['k-20-okienka', 'k-20-krew-z-wyspy']),
    J('k-20-hormony-wyspy', 'wyspa-srodek', 'warstwa', 'Środek wyspy, w pobliżu zakończeń nerwowych', 'wyspa', 232,
      'Cukier, nerwy i cztery hormony', 'regulatio secretionis insularum', 'Control of islet hormone secretion',
      'Cukier we krwi rośnie: komórki B uwalniają insulinę, a glukagon milknie. Cukier spada: rusza glukagon z komórek A. Swoje dokładają nerwy.',
      'Wyspa pilnuje cukru jak termostat temperatury. Komórki A i B kierują się głównie tym, czy glukozy we krwi jest '
      'więcej, czy mniej niż prawidłowo; jako punkt odniesienia Junqueira podaje 70 mg/dl na czczo. Gdy glukozy przybywa, komórki B uwalniają insulinę, a glukagon zostaje '
      'zahamowany. Gdy jej ubywa, do akcji wchodzą komórki A z glukagonem. Dwa przeciwne hormony trzymają poziom w ryzach, czyli '
      'dbają o homeostazę. Do sterowania insuliną i glukagonem mogą się włączać także nerwy: zakończenia współczulne i '
      'przywspółczulne ściśle przylegają do mniej więcej co dziesiątej komórki A, B lub D, a sygnał idzie dalej po wyspie przez złącza szczelinowe (neksusy), którymi przechodzą jony i metabolity. Układ współczulny '
      'nasila glukagon i hamuje insulinę, a przywspółczulny zwiększa wydzielanie obu.',
      '457, 459',
      'Wskaźnik cukru nad wyspą: gdy rośnie, fioletowe komórki sypią insuliną, a różowe przygasają; gdy spada, ożywają różowe. Do '
      'kilku komórek dochodzą cienkie włókna nerwowe z błyskami impulsów, które przeskakują dalej przez jasne punkciki na stykach błon.',
      tab=[['Komórka', 'Udział', 'Hormon', 'Co robi'],
           ['A (alfa)', 'ok. 20%', 'glukagon, 3500 Da', 'uwalnia energię z glikogenu i tłuszczów; cukier rośnie'],
           ['B (beta)', 'ok. 70%', 'insulina, 5700–6000 Da', 'glukoza wchodzi do komórek; cukier spada'],
           ['D (delta)', '5–10%', 'somatostatyna, 1650 Da', 'hamuje inne hormony wyspy, GH, TSH i HCl'],
           ['PP', 'rzadkie', 'polipeptyd trzustkowy, 4200 Da', 'pobudza komórki główne żołądka; hamuje wydzielanie żółci, wodorowęglanów i enzymów trzustki oraz ruchy jelit']],
      polacz=['k-20-komorki-a', 'k-20-komorki-b', 'k-20-komorki-d', 'k-20-komorki-pp']),
    J('k-20-cukrzyca', 'wyspa-srodek', 'warstwa', 'Środek wyspy, przy przygaszonym skupisku komórek B', 'wyspa', 254,
      'Gdy insulina zawodzi: cukrzyca', 'diabetes mellitus', 'Diabetes mellitus',
      'W cukrzycy glukoza nie trafia do komórek i gromadzi się we krwi. Typ 1: giną komórki B. Typ 2: insuliny za mało, a tkanki źle na nią reagują.',
      'Cukrzyca to stan, w którym insulina przestaje działać jak trzeba. Komórki ciała tracą zdolność pobierania glukozy, więc '
      'zbiera się ona we krwi – to hiperglikemia. Typ 1, zależny od insuliny (IDDM), bierze się stąd, że układ odpornościowy '
      'niszczy własne komórki B; chory musi regularnie dostawać insulinę w zastrzykach. Typ 2, niezależny od insuliny (NIDDM), '
      'wygląda inaczej: komórki B są na miejscu, ale przy wysokim cukrze nie wytwarzają dość hormonu, a tkanki docelowe są na '
      'niego oporne albo wcale nie odpowiadają. Często idzie w parze z otyłością. Skąd się bierze? Duży udział '
      'mają geny, i to wiele naraz, choć ich rola nie jest jeszcze dobrze wyjaśniona.',
      '457',
      'Przygasły zakątek w środku wyspy. Raz fioletowych komórek brakuje i w naczyniach gromadzą się złote drobiny cukru; raz '
      'insulina płynie, ale komórki po drugiej stronie mają zamknięte drzwiczki i glukoza krąży dalej.',
      klin='Cukrzyca typu 1: układ odpornościowy niszczy komórki B, leczy się ją insuliną. Typ 2: za mało insuliny wobec potrzeb '
           'i oporność tkanek na nią; częsty przy otyłości, z udziałem genów.',
      polacz=['k-20-komorki-b', 'k-20-hormony-wyspy']),

    # ============ naczynie włosowate wyspy (świat „naczynie-wyspy”) ============
    J('k-20-okienka', 'naczynie-wyspy', 'sciana', 'Ściana włośniczki wyspy z okienkami', 'naczynie-wyspy', 26,
      'Okienka w ścianie naczynia', 'vasa capillaria fenestrata', 'Fenestrated capillaries',
      'Ściana włośniczki wyspy ma okienka. Pasma komórek dokrewnych leżą tuż przy niej, więc ich hormony mają do krwi bardzo blisko.',
      'Teraz jesteś w środku włośniczki. Popatrz na śródbłonek: ma mnóstwo drobnych okienek, dlatego takie naczynia nazywa się '
      'okienkowymi. Takie włośniczki przedzielają pasma komórek wyspy, więc hormony z sąsiednich komórek mają do krwi bardzo blisko. Same '
      'włośniczki widać także na zwykłym preparacie HE, między sznurami komórek. Wyspę okrywa i naczyniom towarzyszy delikatna '
      'tkanka łączna siateczkowa; po barwieniu zmodyfikowaną fuksyną aldehydową z jasną zielenią przybiera ona kolor zielony, dzięki czemu '
      'łatwo ją odróżnić od samych komórek. Krwinki niesione prądem mijają cię, nie zwalniając.',
      '457–458',
      'Przejrzysta ściana z grupami maleńkich okienek, przez które przeświecają fiolet i róż komórek; drobiny insuliny i glukagonu '
      'przeciskają się do środka, a czerwone krwinki suną z prądem.',
      polacz=['k-20-naczynia-wyspy', 'k-20-krew-z-wyspy']),
    J('k-20-krew-z-wyspy', 'naczynie-wyspy', 'sciana', 'Dalsza część włośniczki, przed pęcherzykami', 'naczynie-wyspy', 92,
      'Z wyspy prosto do pęcherzyków', 'vasa capillaria efferentia insulae', 'Islet-to-acinus blood flow',
      'Krew z wyspy płynie do pęcherzyków dokoła. Dzięki temu miejscowemu obiegowi niektóre hormony wpływają na inne komórki wyspy, a po wyjściu z niej także na pęcherzyki robiące enzymy.',
      'Płyniesz z prądem do wyjścia. Odprowadzające włośniczki nie wysyłają tej krwi od razu w świat, tylko najpierw do '
      'pęcherzyków otaczających wyspę. To ma sens: hormony trafiają w pierwszej kolejności do najbliższych sąsiadów. Insulina, '
      'glukagon i somatostatyna działają też parakrynnie, czyli z bliska: regulują, ile wypuszczają komórki samej wyspy, i '
      'wpływają na pracę pęcherzyków obok. Dzięki temu miejscowemu obiegowi część dokrewna ma coś do powiedzenia fabryce '
      'enzymów. Jeden narząd, dwie części, które rozmawiają przez wspólny strumyk krwi i krótkie, sąsiedzkie sygnały.',
      '457–458',
      'Włośniczka wychodzi z wyspy i rozlewa się siecią wokół ciemnych gron pęcherzyków; drobiny hormonów odłączają się od '
      'strumienia i dotykają ścian, które na moment jaśnieją albo przygasają.',
      polacz=['k-20-naczynia-wyspy', 'k-16-pecherzyk-trzustkowy']),
]
