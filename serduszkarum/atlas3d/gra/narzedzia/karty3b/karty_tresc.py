# -*- coding: utf-8 -*-
# Treść kart KARTY3-B (rozdz. 15, s. 325-335). K[id] = dict(t, kr, wi, punkty, tab, str)
K = {}

def wi(*akapity):
    return '\n\n'.join('## %s\n%s' % (n, t) for n, t in akapity)

K['k-przelyk-gruczoly'] = dict(
 t='Gruczoły przełyku i jego zewnętrzna osłonka',
 kr='Śluz płynie tu z dwóch źródeł: z gruczołów błony podśluzowej i z wpustowych tuż przy żołądku. Od zewnątrz prawie cały narząd kryje przydanka, a błonę surowiczą ma tylko krótki odcinek brzuszny.',
 wi=wi(
  ('Gruczoły przełykowe', 'Są drobne, leżą w błonie podśluzowej i produkują śluz. Ten śluz nawilża błonę śluzową i ją osłania. Do światła spływa przewodami wyprowadzającymi, czyli kanalikami, które opróżniają gruczoł ku powierzchni. Nie należy ich mylić z dużymi skupiskami leżącymi przy samym żołądku.'),
  ('Gruczoły przełykowe wpustowe', 'Drugi zestaw tworzy duże skupiska w pobliżu połączenia z żołądkiem. Podręcznik umieszcza je w błonie śluzowej, a nie w podśluzowej, i one też dają śluz. Przymiotnik „wpustowe” łączy je z nazwą gruczołów samego żołądka, dlatego zawsze sprawdzaj, o którym narządzie mówi zdanie.'),
  ('Co otacza ścianę', 'W przełyku wszystkie cztery piętra ściany przewodu są wyraźnie wykształcone. Najbardziej zewnętrzne ma dwie postacie. Na przeważającej długości jest to przydanka, luźna tkanka łączna, która wtapia się w sąsiednie struktury śródpiersia. Kawałek dolny, leżący w jamie otrzewnej, pokrywa błona surowicza z cienką warstwą mezotelium (płaskich komórek wyściełających jamy ciała).'),
  ('Szczegóły na kolokwium', 'Gruczoły przełykowe leżą w podśluzówce, a przełykowe wpustowe w śluzówce przy żołądku; oba wydzielają śluz. Błonę surowiczą ma tylko odcinek w jamie otrzewnej, długi na 1–2 cm. Zdanie, że cały przełyk okrywa surowicza, jest fałszywe. Ściana przełyku nie jest uproszczona: ma komplet czterech warstw.')),
 punkty=['Przełykowe – błona podśluzowa, śluz', 'Przełykowe wpustowe – błona śluzowa przy żołądku', 'Śluz – nawilża i osłania', 'Przydanka – prawie cały przełyk', 'Surowicza – tylko 1–2 cm w jamie otrzewnej'],
 tab=[['Cecha', 'Przełykowe', 'Przełykowe wpustowe'], ['Warstwa', 'błona podśluzowa', 'błona śluzowa'], ['Gdzie', 'w ścianie przełyku', 'blisko żołądka, duże skupiska'], ['Produkt', 'śluz', 'śluz']],
 str='325–327, 348')

K['k-przelyk-polykanie'] = dict(
 t='Połykanie: mięśniówka trzech odcinków',
 kr='Błona mięśniowa przełyku zmienia się z góry na dół: najpierw sama tkanka szkieletowa, potem mieszana, wreszcie sama gładka. Ruch rozpoczęty świadomie płynnie przejmuje fala sterowana autonomicznie.',
 wi=wi(
  ('Po co ta zmiana', 'Kęs rusza dzięki mięśniom, którymi kierujesz wolą, ale dalej prowadzi go perystaltyka, czyli wędrująca fala skurczów pod nadzorem układu autonomicznego. Ta zmiana sterowania nie jest skokowa. Stopniowe przejście od jednego rodzaju tkanki do drugiego ma duże znaczenie dla prawidłowego połknięcia.'),
  ('Trzy odcinki', 'W górnej, mniej więcej jednej trzeciej, błonę mięśniową budują wyłącznie włókna szkieletowe, podobne do tych w języku. W odcinku środkowym obok nich pojawiają się komórki gładkie i oba rodzaje leżą tu razem. W dolnej jednej trzeciej zostają już tylko mięśnie gładkie. Na samym dole perystaltyka pracuje więc wyłącznie mięśniami gładkimi.'),
  ('Pod mikroskopem', 'Na przekroju poprzecznym części środkowej, w zewnętrznej warstwie mięśniówki, da się w jednym polu widzenia zobaczyć włókna poprzecznie prążkowane i gładkie. Taka mieszanka to znak rozpoznawczy tego poziomu przełyku. Prążkowanie zdradza tkankę szkieletową, a jego brak gładką.'),
  ('Szczegóły na kolokwium', 'Góra: wyłącznie szkieletowe. Środek: oba rodzaje. Dół: wyłącznie gładkie. Granice są przybliżone, co mniej więcej jedną trzecią długości. Typowa pułapka to zamienione końce, na przykład gładkie u góry, albo słowo „głównie” wstawione zamiast „wyłącznie”. Włókna prążkowane w błonie mięśniowej odróżniają górne dwie trzecie przełyku od dolnej jednej trzeciej.')),
 punkty=['Górna 1/3 – tylko szkieletowe', 'Środek – szkieletowe i gładkie', 'Dolna 1/3 – tylko gładkie', 'Dalszy przesuw – perystaltyka autonomiczna'],
 tab=[['Odcinek', 'Włókna szkieletowe', 'Mięśnie gładkie'], ['górna 1/3', 'tak, wyłącznie', 'nie'], ['środkowy', 'tak', 'tak'], ['dolna 1/3', 'nie', 'tak, wyłącznie']],
 str='325–327, 348')

K['k-przelyk-refluks'] = dict(
 t='Refluks: od zgagi do przełyku Barretta',
 kr='Śluz przełyku tylko słabo chroni przed kwasem. Gdy dolny zwieracz zawodzi, cofająca się treść wywołuje zgagę, a przewlekle nadżerki, czyli GERD. Bez leczenia nabłonek może się przebudować w przełyk Barretta.',
 wi=wi(
  ('Słaba tarcza', 'Przełyk ma własny śluz, który zwilża pokarm, lecz przeciw kwasowi wracającemu z żołądka to obrona niewielka. Dlatego każde częste cofanie się treści jest dla jego wyściółki groźne. Może dać o sobie znać jako zgaga albo jako refluksowe zapalenie przełyku, czyli stan zapalny wywołany zarzucaniem.'),
  ('Kiedy to choroba', 'Przyczyną bywa niewydolny dolny zwieracz przełyku. Jeśli nie domyka się dostatecznie, zgaga może stać się przewlekła i na błonie śluzowej powstają nadżerki, to znaczy jej ubytki. Taki obraz nazywa się chorobą refluksową przełyku, w skrócie GERD. Uszkodzenie nie jest więc jednorazowym oparzeniem, lecz skutkiem długotrwałego, powtarzającego się zarzucania.'),
  ('Gdy nikt nie leczy', 'Długie drażnienie może wywołać metaplazję: dojrzały nabłonek jednego typu zostaje zastąpiony innym. Przemianie ulega tu nabłonek wielowarstwowy płaski, który normalnie wyściela przełyk. Stan po tej zamianie nosi nazwę przełyku Barretta.'),
  ('Szczegóły na kolokwium', 'Zapamiętaj kolejność: niewydolny zwieracz, przewlekła zgaga, nadżerki, a przy braku leczenia metaplazja. Barrett dotyczy nabłonka błony śluzowej przełyku, nie mięśniówki. Ochrona śluzowa jest tu słaba, nie pełna – jedno takie słowo potrafi odwrócić sens odpowiedzi. Uszkadzany jest przełyk, czyli narząd leżący powyżej niedomkniętego zwieracza. Sama zgaga to jeszcze nie przełyk Barretta.')),
 punkty=['Śluz przełyku – słaba ochrona', 'Niewydolny dolny zwieracz – przewlekła zgaga', 'GERD – nadżerki śluzówki', 'Bez leczenia – metaplazja', 'Barrett – przemiana nabłonka płaskiego'],
 tab=None,
 str='325')

K['k-wpust-granica'] = dict(
 t='Granica przełyk–żołądek i strefa wpustu',
 kr='Na połączeniu przełyku z żołądkiem błona śluzowa zmienia się nagle: płaska, wielopiętrowa wyściółka ustępuje jednemu rzędowi walcowatych komórek. Zaraz dalej leży wpust, wąska strefa przejściowa żołądka.',
 wi=wi(
  ('Ostra linia', 'Na preparacie nie ma tu łagodnego przejścia. Nabłonek wielowarstwowy płaski przełyku kończy się i od razu zaczyna nabłonek jednowarstwowy walcowaty żołądka. Przebudowuje się przy tym wyraźnie cała błona śluzowa, nie tylko jej powierzchnia. To właśnie ta nagła zamiana pozwala w preparacie wskazać miejsce, gdzie kończy się jeden narząd, a zaczyna drugi.'),
  ('Co dalej w głąb', 'Walcowata wyściółka wpukla się w blaszkę właściwą i tworzy tam liczne rozgałęzione gruczoły cewkowe (cewka to wąska rurka). Na mikrofotografii połączenia widać ponadto śluzowe gruczoły, określane jako wpustowe, leżące poniżej blaszki właściwej i blaszki mięśniowej błony śluzowej.'),
  ('Wpust', 'To pierwsza z części żołądka: wąski pas między przełykiem a resztą narządu, szeroki na 1,5 do 3 cm. Ma charakter strefy przejściowej. Czym wyróżniają się jego gruczoły i do których innych są podobne, opisuje sąsiednia karta.'),
  ('Szczegóły na kolokwium', 'Kierunek zmiany: z płaskiego wielowarstwowego w walcowaty jednowarstwowy, nigdy odwrotnie. Przejście jest skokowe, bez strefy pośredniej w nabłonku. Wpust liczy od 1,5 do 3 cm. Nie myl tej granicy z przełykiem Barretta: tu zmiana nabłonka jest prawidłowa i leży na swoim miejscu, a Barrett to skutek choroby.')),
 punkty=['Przejście – nagłe, w jednym miejscu', 'Przed – nabłonek wielowarstwowy płaski', 'Za – jednowarstwowy walcowaty i gruczoły', 'Wpust – wąska strefa przejściowa, 1,5–3 cm'],
 tab=[['Cecha', 'Koniec przełyku', 'Początek żołądka'], ['Nabłonek', 'wielowarstwowy płaski', 'jednowarstwowy walcowaty'], ['Gruczoły w tej okolicy', 'przełykowe wpustowe', 'rozgałęzione cewki żołądka']],
 str='326–328, 348')

K['k-gruczoly-wpustowe'] = dict(
 t='Gruczoły wpustowe i odźwiernikowe: przede wszystkim śluz',
 kr='Na obu końcach żołądka gruczoły produkują przede wszystkim śluz. Mają długi dołek oraz rozgałęzioną, spiralnie zwiniętą część wydzielniczą. Nie znajdziesz w nich komórek okładzinowych ani głównych.',
 wi=wi(
  ('Dwa końce, jeden typ', 'Wpust i część odźwiernikowa leżą po przeciwnych stronach żołądka, a pod mikroskopem są do siebie podobne. Obie nastawione są głównie na wytwarzanie śluzu. Tym odróżniają się od dna i trzonu, które dostarczają kwaśny sok.'),
  ('Kształt gruczołu', 'To gruczoły cewkowe, czyli zbudowane z rurek. Najpierw jest długi dołek – wgłębienie nabłonka – a pod nim cewka rozgałęzia się i zwija w spiralę. Ta dolna, skręcona część odpowiada za wydzielanie. Przy przełyku noszą nazwę gruczołów wpustowych, a przy ujściu do jelita odźwiernikowych.'),
  ('Z czego są zbudowane', 'Prawie całe ściany tych cewek tworzą walcowate komórki śluzowe i dlatego wypływa z nich obfita ilość śluzu. W żadnym z tych dwóch typów gruczołów nie ma komórek okładzinowych ani komórek głównych, które są typowe dla gruczołów dna i trzonu.'),
  ('Szczegóły na kolokwium', 'Śluzowe komórki stanowią niemal całość, ale nie absolutnie wszystko – zdarzają się inne, na przykład wydzielające hormony. Brak komórek okładzinowych i głównych to najpewniejsza różnica wobec dna i trzonu. Wpust i odźwiernik mają podobną histologię, choć różne położenie. Długi dołek połączony z rozgałęzioną, spiralną częścią wydzielniczą to obraz właśnie tych gruczołów.')),
 punkty=['Wpust i odźwiernik – podobna histologia', 'Produkt – dużo śluzu', 'Długi dołek i spiralna, rozgałęziona cewka', 'Prawie same walcowate komórki śluzowe', 'Brak komórek okładzinowych i głównych'],
 tab=[['Cecha', 'Wpustowe i odźwiernikowe', 'Dna i trzonu'], ['Przede wszystkim', 'śluz', 'kwaśny sok'], ['Komórki okładzinowe', 'nie', 'tak'], ['Komórki główne', 'nie', 'tak']],
 str='326, 334, 348')

K['k-zoladek-nablonek'] = dict(
 t='Śluz przylegający: gruby żel z wodorowęglanami',
 kr='Powierzchnię żołądka i ściany dołków wyściełają komórki śluzowe, które okrywają je grubym, lepkim żelem bogatym w wodorowęglany. Część tych jonów przejmują od komórek okładzinowych, pracujących głębiej.',
 wi=wi(
  ('Kto wytwarza osłonę', 'Powierzchniowe komórki śluzowe leżą w dwóch miejscach: od strony światła narządu i w dołkach, czyli wgłębieniach nabłonka. Ich wydzielina jest gruba, trzyma się komórek i ma dużą lepkość. Same komórki tworzą jeden walcowaty rząd, wpuklający się w blaszkę właściwą. Te trzy cechy sprawiają, że tworzy osłonę, a nie tylko zwilżenie.'),
  ('Co jest w żelu', 'Śluz zawiera dużo jonów wodorowęglanowych (HCO3-), które podnoszą jego pH. Ich część pochodzi z komórek okładzinowych: oddają je do tkanki pod nabłonkiem przy okazji tworzenia kwasu, a komórki powierzchniowe wychwytują je i podnoszą nimi pH swojej wydzieliny.'),
  ('Przed czym chroni', 'Dzięki takiej powłoce ściana znosi ocieranie się treści pokarmowej i kontakt ze żrącym sokiem. Gdy śluzu albo wodorowęglanów powstaje za mało, rośnie ryzyko wrzodu. Żel nie jest więc dodatkiem, tylko warunkiem przetrwania wyściółki. Powłoka leży dokładnie między nabłonkiem a zawartością narządu.'),
  ('Szczegóły na kolokwium', 'Trzy cechy warstwy śluzu z podręcznika to grubość, przyleganie do nabłonka i duża lepkość. Jon, który ją wzbogaca, to wodorowęglan, nie chlorek. Te komórki dają śluz bardziej zasadowy niż komórki śluzowe szyjki. Żyją krótko – ile dni, sprawdzisz przy cieśni.')),
 punkty=['Komórki powierzchniowe – światło i dołki', 'Śluz – gruby, przylegający, lepki', 'W śluzie – HCO3-', 'Część HCO3- – od komórek okładzinowych', 'Ochrona – przed tarciem i kwasem'],
 tab=[['Cecha', 'Komórki powierzchniowe', 'Komórki śluzowe szyjki'], ['Miejsce', 'światło i dołki', 'szyjka gruczołu'], ['Śluz', 'bardziej zasadowy', 'mniej zasadowy']],
 str='327, 329–330, 332, 348')

K['k-szyjka-sluzowe'] = dict(
 t='Dwa rodzaje śluzu: komórki śluzowe szyjki',
 kr='W szyjce gruczołu siedzą niższe komórki śluzowe o okrągłych jądrach. To niedojrzali poprzednicy komórek powierzchniowych: w drodze ku dołkom dają śluz mniej zasadowy niż dojrzała wyściółka.',
 wi=wi(
  ('Gdzie ich szukać', 'Zajmują szyjkę gruczołów żołądkowych. Są jednym z czterech głównych typów komórek tych gruczołów. Najczęściej tworzą skupiska, ale zdarzają się też pojedynczo, wciśnięte między inne komórki, na przykład okładzinowe i macierzyste. Sąsiadki często je przesłaniają, więc w preparacie łatwo je przeoczyć.'),
  ('Jak wyglądają', 'Są walcowate, lecz trochę niższe od komórek śluzowych wyściełających dołki. Mają okrągłe jądra, a ziarnistości z wydzieliną zbierają się przy szczycie. W tej grupie jest dużo komórek progenitorowych (przodków innych komórek) i jeszcze niedojrzałych komórek powierzchniowych. To zaplecze dla nabłonka dołków.'),
  ('Dojrzewanie w drodze', 'Komórki te przemieszczają się ku dołkom i po drodze pełnią już funkcję wydzielniczą. Ich śluz różni się od powierzchniowego odczynem: jest mniej alkaliczny, czyli słabiej zasadowy. Dojrzała komórka powierzchniowa daje wydzielinę bardziej zasadową, bogatą w wodorowęglany. Zanim trafią na powierzchnię, są więc jednocześnie zapasem następców i czynnymi komórkami wydzielniczymi.'),
  ('Szczegóły na kolokwium', 'Niższe, z okrągłym jądrem, w skupiskach lub pojedynczo – to komórki szyjki. Są prekursorami powierzchniowych, a nie okładzinowych czy głównych. Ich śluz jest mniej zasadowy niż powierzchniowy – uważaj na zamianę „mniej” na „bardziej” w odpowiedziach.')),
 punkty=['Miejsce – szyjka gruczołu', 'Układ – skupiska lub pojedynczo', 'Niższe, jądro okrągłe', 'Prekursory komórek powierzchniowych', 'Śluz mniej zasadowy'],
 tab=[['Cecha', 'Śluzowe szyjki', 'Śluzowe powierzchniowe'], ['Wysokość', 'nieco niższe', 'wyższe'], ['Odczyn śluzu', 'mniej zasadowy', 'bardziej zasadowy'], ['Dojrzałość', 'niedojrzałe, progenitory', 'dojrzałe']],
 str='329–330, 348')

K['k-zoladek-ciesn'] = dict(
 t='Cieśń: skąd biorą się nowe komórki',
 kr='Komórki macierzyste żołądka tkwią w cieśni, wąskim odcinku między dołkiem a gruczołem. Dzielą się asymetrycznie, a potomstwo wędruje w górę, gdzie żyje 4–7 dni, albo w głąb, na dużo dłużej.',
 wi=wi(
  ('Wąskie gardło', 'Między dołkiem żołądkowym a gruczołem jest krótki, zwężony odcinek zwany cieśnią. To tam mieszkają komórki macierzyste dla całego nabłonka tej okolicy: powierzchni, dołków i gruczołów. W podsumowaniu rozdziału to samo miejsce opisane jest jako wąska szyjka.'),
  ('Jak pracują', 'Są pluripotencjalne, to znaczy potrafią dać wiele różnych typów komórek. Dzielą się asymetrycznie: podział nie rozdaje po równo, a z komórek macierzystych wywodzą się komórki progenitorowe wszystkich pozostałych rodzajów nabłonka. Jedna komórka macierzysta stoi więc u początku całego nabłonka żołądka, od śluzowej powierzchni po komórki wydzielające kwas i enzymy.'),
  ('Dwa kierunki', 'Część progenitorów rusza w górę i zastępuje zużyte powierzchniowe komórki śluzowe. Te żyją krótko, zaledwie od 4 do 7 dni, więc dostawa musi być ciągła. Inne schodzą głębiej i przekształcają się w komórki wydzielnicze gruczołów, a te utrzymują się znacznie dłużej.'),
  ('Szczegóły na kolokwium', 'Położenie: cieśń, czyli między dołkiem a gruczołem, a nie dno gruczołu. Podział: asymetryczny. Liczba do zapamiętania: 4–7 dni dotyczy powierzchniowych komórek śluzowych, nie okładzinowych ani głównych. Kierunek w górę oznacza odnowę powierzchni i dołków, kierunek w dół – zasilanie gruczołu. Nazwy „cieśń” i „szyjka” wskazują ten sam wąski rejon.')),
 punkty=['Komórki macierzyste – cieśń', 'Cieśń – między dołkiem a gruczołem', 'Podział asymetryczny, pluripotencja', 'Powierzchniowe śluzowe – 4–7 dni', 'Komórki gruczołu – znacznie dłużej'],
 tab=[['Kierunek', 'Co powstaje', 'Trwałość'], ['w górę', 'powierzchniowe komórki śluzowe', '4–7 dni'], ['w dół', 'komórki wydzielnicze gruczołów', 'znacznie dłużej']],
 str='327, 348')

K['k-dolki-zoladkowe'] = dict(
 t='Dołki żołądkowe: wejścia do gruczołów',
 kr='Nabłonek żołądka zapada się w miliony dołków otwartych do światła. Od nich w głąb blaszki właściwej ciągną się długie, rozgałęzione gruczoły cewkowe, które odgałęziają się przy cieśni lub szyjce.',
 wi=wi(
  ('Studnie w nabłonku', 'Powierzchnia błony śluzowej nie jest gładka. Jednowarstwowa wyściółka wpukla się mocno w blaszkę właściwą i tworzy dołki żołądkowe. Jest ich mnóstwo, liczone w milionach, i każdy ma własne ujście do światła narządu. W preparacie przekrojowym wyglądają jak wąskie, ustawione obok siebie wcięcia od strony światła.'),
  ('Od dołka do gruczołu', 'Dołek to tylko przedsionek. Pod nim zaczynają się właściwe części wydzielnicze: długie cewki, które się rozwidlają i sięgają przez całą grubość blaszki właściwej. Do jednego dołka uchodzi więcej niż jedna cewka, bo odgałęzienia powstają na wysokości cieśni albo szyjki. W dnie i trzonie to właśnie tych rurek jest w śluzówce najwięcej.'),
  ('Nabłonek i jego odnowa', 'Ściany dołków pokrywają powierzchniowe komórki śluzowe, te same, które leżą od strony światła. Między dołkiem a gruczołem mieści się cieśń z komórkami macierzystymi. Stąd nowe komórki rozchodzą się w obie strony: ku powierzchni i w głąb cewek, więc dołek jest także drogą odnowy nabłonka.'),
  ('Szczegóły na kolokwium', 'Dołki prowadzą do gruczołów, a nie odwrotnie: patrząc od światła, najpierw jest dołek, potem cieśń, potem gruczoł. Gruczoły są cewkowe i rozgałęzione, nie pęcherzykowe. Nie wychodzą poza błonę śluzową: ich zasięg to grubość blaszki właściwej. Słowo „miliony” odnosi się do dołków, nie do komórek w jednym dołku.')),
 punkty=['Dołki – miliony wpukleń nabłonka', 'Każdy dołek otwarty do światła', 'Niżej – rozgałęzione gruczoły cewkowe', 'Zasięg – cała grubość blaszki właściwej', 'Rozgałęzienia – przy cieśni lub szyjce'],
 tab=None,
 str='327, 329')

K['k-gruczoly-dna'] = dict(
 t='Gruczoły dna i trzonu: cztery typy komórek',
 kr='Dno i trzon wyglądają pod mikroskopem tak samo i to one dostarczają kwaśny sok. Gruczoły zajmują tu większość błony śluzowej i zawierają cztery główne rodzaje komórek, rozłożone nierówno.',
 wi=wi(
  ('Jedna histologia, dwie nazwy', 'Dno i trzon to części dużo większe od wpustu i odźwiernika. Pod względem budowy mikroskopowej są identyczne, więc z samego wycinka nie rozstrzygniesz, skąd dokładnie pochodzi. To gruczoły żołądkowe tych dwóch okolic oddają kwaśny sok.'),
  ('Ile miejsca zajmują', 'Rurki gruczołów wypełniają tu większość błony śluzowej, dlatego na preparacie to one przede wszystkim rzucają się w oczy. Rozgałęzienia biorą początek na wysokości cieśni lub szyjki pod każdym dołkiem. Komórki śluzowe powierzchniowe, które kryją dołki i światło, nie należą do czterech typów gruczołowych.'),
  ('Kto w nich mieszka', 'Komórki wydzielnicze należą do czterech głównych typów: śluzowe szyjki, okładzinowe, główne i enteroendokrynowe. Nie są rozsiane równomiernie. Śluzowe skupiają się w szyjce, a główne przeważają w dolnej połowie, więc miejsce w gruczole podpowiada, jaką komórkę zobaczysz.'),
  ('Szczegóły na kolokwium', 'Dno i trzon mają tę samą budowę; różnią się od wpustu i części odźwiernikowej. Typów głównych jest cztery. Rozmieszczenie jest nierównomierne – zdanie o równym wymieszaniu komórek jest fałszywe. Kwaśny sok to domena dna i trzonu, a śluz wpustu i odźwiernika. Gruczoły sięgają przez grubość blaszki właściwej, nie schodzą do podśluzówki.')),
 punkty=['Dno = trzon pod mikroskopem', 'Stąd kwaśny sok', 'Gruczoły – większość błony śluzowej', 'Cztery główne typy komórek', 'Rozmieszczenie nierównomierne'],
 tab=[['Typ komórki', 'Gdzie w gruczole'], ['śluzowe szyjki', 'szyjka'], ['okładzinowe', 'między śluzowymi szyjki i głębiej'], ['główne', 'głównie dolna połowa'], ['enteroendokrynowe', 'w dnie: część podstawna']],
 str='326–327, 329–333, 348')

K['k-okladzinowa'] = dict(
 t='Komórka okładzinowa: po czym ją poznać',
 kr='To duża, owalna albo piramidalna komórka z okrągłym jądrem pośrodku i mocno kwasochłonną cytoplazmą, pełną mitochondriów. Leży między komórkami śluzowymi szyjki oraz niżej w gruczole.',
 wi=wi(
  ('Gdzie jej szukać', 'Występuje w szyjce, wśród komórek śluzowych, i w głębszych partiach gruczołu żołądkowego. U samej podstawy cewki jest ich mniej, a coraz więcej miejsca zajmują komórki główne. W przekroju szyjki komórki te widać na przemian z małymi komórkami śluzowymi. Duże różowe profile wyraźnie odcinają się od sąsiadek o innym zabarwieniu.'),
  ('Jak wygląda', 'Jest duża i łatwo ją dostrzec. Ma zarys owalny albo zbliżony do piramidy. Jądro jest zwykle jedno, okrągłe i położone centralnie, choć trafiają się komórki z dwoma. Cytoplazma bardzo chętnie wiąże barwniki kwaśne (w HE różowieje), a przyczyną jest ogromna liczba mitochondriów. Bywa też widać wpuklenia utworzone przez kanaliki.'),
  ('Po co jej to wszystko', 'Ta komórka robi kwas solny i czynnik wewnętrzny. Do pompowania jonów potrzebuje dużo energii, stąd gęsto ułożone mitochondria. Budowę kanalika i samą syntezę kwasu poznasz w jej wnętrzu.'),
  ('Szczegóły na kolokwium', 'Jądro centralne i okrągłe, „niekiedy dwa”. Kwasochłonność bierze się z mitochondriów. Od komórki głównej odróżniają ją dwie cechy widoczne od razu: tu cytoplazma kwasochłonna, tam zasadochłonna; tu jądro pośrodku, tam przy podstawie. Położenie to szyjka i głębsze części gruczołu, a nie powierzchnia ani dołki.')),
 punkty=['Duża, owalna lub piramidalna', 'Jądro centralne, czasem dwa', 'Kwasochłonna – mitochondria', 'Między śluzowymi szyjki i głębiej'],
 tab=[['Cecha', 'Okładzinowa', 'Główna'], ['Cytoplazma', 'kwasochłonna', 'zasadochłonna'], ['Jądro', 'pośrodku', 'przy podstawie'], ['Dużo', 'mitochondriów', 'RER i ziarnistości'], ['Gdzie przeważa', 'szyjka i głębiej', 'dolna część gruczołu']],
 str='330, 332–333')

K['k-kanalik'] = dict(
 t='Kanalik wewnątrzkomórkowy: komórka przy pracy',
 kr='Aktywna komórka okładzinowa ma od strony szczytu głęboki, okrągły kanalik wyłożony tysiącami mikrokosmków i otwarty do światła gruczołu. Tak ogromna powierzchnia służy dyfuzji i pompowaniu jonów.',
 wi=wi(
  ('Wgłębienie w komórce', 'Cechą, po której w mikroskopie elektronowym rozpoznaje się pracującą komórkę okładzinową, jest kanalik wewnątrzkomórkowy. To głębokie, okrągłe wpuklenie błony od strony szczytowej. Nie jest więc osobnym pęcherzykiem zamkniętym w cytoplazmie, tylko zagłębieniem powierzchni.'),
  ('Las mikrokosmków', 'Ściany kanalika porasta mnóstwo mikrokosmków, czyli drobnych palczastych wypustek błony – są ich tysiące. Wpuklenie razem z nimi daje ogromne pole. Kanalik łączy się ze światłem gruczołu, więc to, co komórka do niego odda, wypływa dalej. W preparacie z mikroskopu elektronowego wygląda to jak gęsta szczotka wypełniająca jamę.'),
  ('Do czego to służy', 'Większa powierzchnia sprzyja i dyfuzji, czyli biernemu przenikaniu, i pompom, które przenoszą jony czynnie. Obok kanalików leżą gęsto mitochondria, które napędzają pompy. Pompy te wyrzucają protony, z których w świetle powstaje kwas solny, więc im więcej błony, tym sprawniejsza produkcja.'),
  ('Szczegóły na kolokwium', 'Kanalik to wpuklenie błony szczytowej, a nie podstawnej ani bocznej. Wystają do niego mikrokosmki. Jest głęboki i okrągły. Występuje w wyraźnej, dużej postaci u komórki aktywnej; jak wygląda ona w spoczynku i skąd bierze się dodatkowa błona, opisuje sąsiednie miejsce.')),
 punkty=['Wpuklenie błony szczytowej', 'Tysiące mikrokosmków', 'Łączy się ze światłem gruczołu', 'Duża powierzchnia – dyfuzja i pompy'],
 tab=None,
 str='330–332, 348')

K['k-spoczynek-okladzinowej'] = dict(
 t='Spoczynek i pobudzenie: skąd dodatkowa błona',
 kr='Niepracująca komórka okładzinowa trzyma zapas błony w wydłużonych pęcherzykach pod szczytem. Po pobudzeniu wtapiają się one w powierzchnię i powstają duże kanaliki z mnóstwem mikrokosmków.',
 wi=wi(
  ('W spoczynku', 'Pod błoną szczytową widać wydłużone pęcherzyki, a mikrokosmków jest tylko kilka. Kanaliki są krótkie i rozrzucone między mitochondriami oraz pęcherzykami aparatu Golgiego. Komórka wygląda więc całkiem inaczej niż w czasie wydzielania.'),
  ('Po sygnale', 'Kiedy coś ją pobudzi do produkcji kwasu, te podłużne zbiorniki błony zlewają się z powierzchnią komórki. Powstają wtedy głębokie wpuklenia błony szczytowej, otwarte do światła gruczołu. Ich błona staje się częścią powierzchni: kanaliki się powiększają, a mikrokosmków gwałtownie przybywa. Większa błona sprzyja dyfuzji i pompowaniu jonów. Sygnałem do tej przebudowy są włókna przywspółczulne, histamina i gastryna.'),
  ('Energia', 'Liczne mitochondria dostarczają przede wszystkim energii pompom jonowym. Jeśli komórka pozostaje aktywna długo, mitochondriów może powstawać jeszcze więcej. To ta sama obfitość mitochondriów, która w zwykłym mikroskopie daje różową cytoplazmę.'),
  ('Szczegóły na kolokwium', 'Spoczynek: dużo wydłużonych pęcherzyków, mało mikrokosmków. Praca: pęcherzyki wtopione w błonę, mikrokosmków bardzo dużo. Kierunek jest taki: pęcherzyki łączą się z błoną po stymulacji, a nie odrywają się od niej. Nie myl ich z pęcherzykami aparatu Golgiego, które są osobną strukturą w tej samej komórce.')),
 punkty=['Spoczynek – wydłużone pęcherzyki', 'Spoczynek – kilka mikrokosmków', 'Pobudzenie – fuzja pęcherzyków z błoną', 'Mitochondria – energia dla pomp'],
 tab=[['Cecha', 'Spoczynek', 'Praca'], ['Wydłużone pęcherzyki', 'pod błoną szczytową', 'wtopione w błonę'], ['Mikrokosmki', 'kilka', 'bardzo dużo'], ['Kanaliki', 'krótkie', 'duże']],
 str='331–332')

K['k-kwas-etapy'] = dict(
 t='Kwas krok po kroku: anhydraza i pompa',
 kr='Anhydraza węglanowa daje z wody i dwutlenku węgla protony oraz wodorowęglan. Pompa wyrzuca protony do kanalika w zamian za potas, a kwas solny powstaje dopiero w świetle gruczołu.',
 wi=wi(
  ('Surowce', 'Na wejściu są tylko woda i CO2. Cząsteczka wody rozpada się na jon wodorowy H+ i jon hydroksylowy OH-. Ten drugi przyłącza się do dwutlenku węgla i powstaje wodorowęglan HCO3-. Przemianę przyspiesza enzym anhydraza węglanowa.'),
  ('Protony na zewnątrz', 'H+ opuszcza komórkę w jej szczytowej części dzięki aktywnemu transportowi, czyli takiemu, który zużywa energię. Odpowiada za to pompa H+/K+: wyrzuca proton do kanalika, a w zamian zabiera do środka potas. Energię dla tej pracy dają przede wszystkim liczne mitochondria.'),
  ('Chlorki i finał', 'Tą samą stroną komórkę opuszczają jony chlorkowe, które dyfundują do światła kanalików. Dopiero tam, już poza cytoplazmą, H+ i Cl- łączą się w HCl. Komórka nie magazynuje więc gotowego kwasu w swoim wnętrzu. Gotowy HCl trafia od razu do światła gruczołu, a stamtąd przez dołek na powierzchnię. Co dzieje się z pozostałym wodorowęglanem, zobaczysz przy podstawie.'),
  ('Szczegóły na kolokwium', 'Enzym: anhydraza węglanowa. Pompa: proton na zewnątrz, potas do środka – nie sód. Proton wypływa czynnie, chlorek przez dyfuzję. Miejsce wydzielania to szczyt komórki, a miejsce powstania kwasu to światło gruczołu. Wodorowęglan idzie w przeciwną stronę niż proton.')),
 punkty=['Anhydraza węglanowa – H+ i HCO3-', 'Pompa H+/K+ – proton w zamian za potas', 'Cl- – dyfuzja do kanalika', 'HCl powstaje w świetle'],
 tab=None,
 str='330, 332')

K['k-wymiennik'] = dict(
 t='Podstawa komórki: wymiana z krwią',
 kr='Gdy protony wypływają szczytem, wodorowęglan opuszcza komórkę okładzinową podstawą w zamian za chlorek. Trafia do blaszki właściwej i naczyń, dzięki czemu tkanka nie zakwasza się od własnego kwasu.',
 wi=wi(
  ('Antyport', 'W błonie podstawnej działa antyport, czyli przenośnik wymieniający dwa jony poruszające się w przeciwne strony. Oddaje na zewnątrz HCO3-, a do środka przyjmuje Cl- z krwi. Ten chlorek przechodzi potem przez komórkę ku kanalikom i posłuży do budowy kwasu. Działa więc jak obrotowe drzwi, przez które w jedną stronę wychodzi zasadowy jon, a w drugą wchodzi chlorek.'),
  ('Dokąd płynie wodorowęglan', 'Uwolnione jony trafiają do okolicznego płynu śródmiąższowego (między komórkami tkanki łącznej) i do mikrokrążenia, czyli sieci drobnych naczyń. Część trafia dzięki temu do blaszki właściwej wokół gruczołów.'),
  ('Po co to błonie śluzowej', 'Wydzielina w świetle robi się silnie kwaśna, a mimo to sama błona śluzowa zachowuje odczyn bliższy obojętnemu. Zawdzięcza to właśnie wodorowęglanom oddawanym przez komórki okładzinowe od strony tkanki. Część tych jonów przechwytują jeszcze powierzchniowe komórki śluzowe i podnoszą nimi pH swojego śluzu.'),
  ('Szczegóły na kolokwium', 'Antyport HCO3-/Cl- leży w błonie podstawnej, nie szczytowej. Wodorowęglan wychodzi z komórki, chlorek do niej wchodzi – odwrócenie tej pary to klasyczny błąd w odpowiedziach. Kierunki są przeciwne: kwas ku światłu, zasadowy jon ku krwi. Nie jest to pompa H+/K+, która pracuje po drugiej stronie tej samej komórki.')),
 punkty=['Antyport w błonie podstawnej', 'HCO3- na zewnątrz, Cl- do środka', 'HCO3- – płyn śródmiąższowy i naczynia', 'Błona śluzowa – pH bliższe obojętnemu'],
 tab=[['Strona komórki', 'Co wychodzi', 'Co wchodzi'], ['szczytowa (kanalik)', 'H+ i Cl-', 'K+'], ['podstawna', 'HCO3-', 'Cl-']],
 str='330, 332')

K['k-pobudzenie'] = dict(
 t='Trzy sygnały włączające kwas – i hamulce',
 kr='Komórkę okładzinową pobudza unerwienie przywspółczulne oraz dwie substancje działające z bliska: histamina i gastryna. Przeciwnie, czyli jako hamulec, działa cała grupa hormonów z jelit, a somatostatyna wycisza sąsiednie komórki.',
 wi=wi(
  ('Trzy włączniki', 'Pierwszy to układ nerwowy, a dokładnie włókna przywspółczulne. Dwa pozostałe działają parakrynnie, czyli docierają do sąsiada miejscowo: histamina oraz gastryna, która jest polipeptydem. Obie uwalniane są przez komórki enteroendokrynowe. Komórka odbiera więc sygnały nerwowe i chemiczne jednocześnie. Parakrynnie znaczy tu, że nadawca sygnału siedzi w tej samej błonie śluzowej.'),
  ('Kto wciska hamulec', 'Kilka hormonów jelitowych robi coś odwrotnego. Wydzielanie kwasu solnego obniżają cholecystokinina, sekretyna, GIP, GLP-1, peptyd YY i neurotensyna. Somatostatyna z komórek D tłumi natomiast aktywność pobliskich komórek układu rozproszonego.'),
  ('Skąd płyną hamulce', 'Hormony obniżające kwas pochodzą z jelit, czyli z odcinków leżących za żołądkiem; gdzie dokładnie powstaje każdy, sprawdzisz przy komórkach dokrewnych. Sam nadmiar HCl należy zaś do przyczyn wrzodów. Sekretyna poza kwasem hamuje jeszcze opróżnianie żołądka, a GLP-1 tłumi głód.'),
  ('Szczegóły na kolokwium', 'Włączają: nerwy przywspółczulne, histamina, gastryna. Histamina i gastryna działają tu parakrynnie. Spośród hormonów zebranych w tabeli enteroendokrynowej kwas pobudza tylko gastryna; pozostałe, które w ogóle go dotyczą, hamują. Motylina i hormony komórek EC wpływają na ruchy jelit, a nie na wydzielanie kwasu. Somatostatyna nie należy do włączników, jej rola to wyciszanie sąsiadek.')),
 punkty=['Nerwy przywspółczulne – włączają', 'Histamina – parakrynnie', 'Gastryna – parakrynnie, polipeptyd', 'Hormony jelitowe – głównie hamują'],
 tab=[['Włącza kwas', 'Hamuje kwas'], ['nerwy przywspółczulne', 'cholecystokinina i sekretyna'], ['histamina', 'GIP i GLP-1'], ['gastryna', 'peptyd YY i neurotensyna']],
 str='332, 334')

K['k-czynnik-wewnetrzny'] = dict(
 t='Czynnik wewnętrzny, B12 i niedokrwistość',
 kr='Uszkodzenie komórek okładzinowych, na przykład autoimmunologiczne, pozbawia organizm czynnika wewnętrznego. Bez tej glikoproteiny witamina B12 słabo wchłania się w jelicie cienkim i rozwija się niedokrwistość megaloblastyczna.',
 wi=wi(
  ('Punkt wyjścia', 'Te same komórki, które dają kwas w gruczołach trzonu i dna, wydzielają czynnik wewnętrzny. Jest to glikoproteina (białko z dołączonymi cukrami), bez której witamina B12 nie może być należycie wchłonięta w jelicie cienkim.'),
  ('Co je niszczy', 'Przyczyny bywają różne, a jedną z nich są procesy autoimmunizacyjne, w których układ obronny atakuje własne komórki. Gdy uszkodzenie jest rozległe, czynnika powstaje zbyt mało i organizm dostaje mniej witaminy, niż potrzebuje. Ta sama komórka wytwarza też kwas solny, ale w opisie niedokrwistości rozstrzyga brak czynnika wewnętrznego.'),
  ('Dlaczego cierpi krew', 'B12 to kofaktor, czyli niezbędny pomocnik, przy budowie DNA. Gdy jej brakuje, erytroblasty – młode komórki, z których dojrzewają krwinki czerwone – mnożą się wolniej. Skutkiem jest niedokrwistość megaloblastyczna.'),
  ('Szczegóły na kolokwium', 'Łańcuch zdarzeń: zniszczone komórki okładzinowe, mało czynnika, słabe wchłanianie B12, gorsza synteza DNA, mniej podziałów erytroblastów. Czynnik powstaje w żołądku, a witamina wchłania się w jelicie cienkim. Oba miejsca warto rozdzielać. Autoprzeciwciała przeciw komórkom żołądka wskazują na trzon lub dno, nie na odźwiernik czy wpust, bo tam okładzinowych nie ma. Sam czynnik nie jest witaminą.')),
 punkty=['Czynnik wewnętrzny – glikoproteina', 'Źródło – komórki okładzinowe', 'Mało czynnika – słabe wchłanianie B12', 'B12 – kofaktor syntezy DNA', 'Skutek – niedokrwistość megaloblastyczna'],
 tab=None,
 str='326, 332')

K['k-glowna'] = dict(
 t='Komórka główna: pepsyny i lipaza',
 kr='Komórki główne przeważają w dolnej części gruczołów. Mają zasadochłonną cytoplazmę z obfitą siateczką szorstką oraz ziarna zebrane przy szczycie. Wytwarzają nieaktywny pepsynogen oraz lipazę żołądkową.',
 wi=wi(
  ('Gdzie leżą', 'Pojawiają się już w okolicy szyjki, ale najliczniej wypełniają dolną połowę gruczołu. Blisko blaszki mięśniowej jest ich dużo więcej niż komórek okładzinowych i układają się tam w skupienia.'),
  ('Jak je poznać', 'To typowe komórki produkujące białko na eksport. Mają mnóstwo siateczki śródplazmatycznej szorstkiej (RER), przez co cytoplazma barwi się zasadochłonnie, na niebieskofioletowo, a jądro leży u podstawy. Ziarnistości wydzielnicze czekają przy szczycie. W rutynowym preparacie często znikają albo barwią się słabo, więc górna część komórki bywa blada.'),
  ('Co wytwarzają', 'Z ziaren wypływa nieczynny pepsynogen, który w kwasie zmienia się w pepsynę. Pepsyny są endoproteazami (tną łańcuch białka w środku) o szerokiej specyficzności, więc radzą sobie z bardzo różnymi białkami. Najsprawniej działają przy pH od 1,8 do 3,5. Te same komórki dają też lipazę żołądkową, która trawi wiele lipidów.'),
  ('Szczegóły na kolokwium', 'Optimum pepsyn to pH 1,8–3,5. Są endoproteazami o szerokiej specyficzności. Jedna komórka daje dwa enzymy: proteazę w postaci nieczynnej i lipazę. Od okładzinowej różni ją zasadochłonność, jądro przy podstawie i bogata RER zamiast tłumu mitochondriów. Przeważa w dole gruczołu, nie w szyjce.')),
 punkty=['Dolna połowa gruczołu', 'Zasadochłonna, dużo RER', 'Pepsynogen w ziarnach szczytowych', 'Pepsyny – endoproteazy, pH 1,8–3,5', 'Także lipaza żołądkowa'],
 tab=[['Produkt', 'Działa na', 'Uwagi'], ['pepsyna', 'białka', 'z pepsynogenu; pH 1,8–3,5'], ['lipaza żołądkowa', 'wiele lipidów', 'z tych samych komórek']],
 str='330, 332–333, 348')

K['k-dokrewne-ec'] = dict(
 t='Komórki EC: serotonina i substancja P',
 kr='Komórki EC występują w żołądku oraz w jelicie cienkim i grubym. Wydzielają serotoninę i substancję P, które wzmagają ruchy jelit. W dnie żołądka są małe i siedzą u podstawy gruczołów.',
 wi=wi(
  ('Zasięg', 'Trafisz na nie w żołądku, w jelicie cienkim i w jelicie grubym, czyli na dużo dłuższym odcinku niż komórki G. Siedzą pojedynczo, rozproszone między innymi komórkami nabłonka. Należą do rozproszonego układu dokrewnego DNES. Skrót EC pochodzi od nazwy enterochromafinowe.'),
  ('Dwa produkty', 'Pierwszy to serotonina, inaczej 5-hydroksytryptamina. Drugi to substancja P. Jak inne hormony układu rozproszonego mogą działać z bliska albo przez krew. Oba sprawiają, że motoryka, czyli ruchliwość jelit, rośnie.'),
  ('W dnie żołądka', 'Komórki enteroendokrynowe wytwarzające tu serotoninę są niewielkie i zajmują części podstawne gruczołów, czyli ich najgłębsze odcinki. Inaczej jest w odźwierniku, gdzie część komórek dokrewnych, w tym komórki G, sięga światła gruczołu. Zestawienie do testu: w dnie serotonina i podstawa gruczołów, w odźwierniku gastryna i dostęp do światła.'),
  ('Szczegóły na kolokwium', 'Produkty to serotonina i substancja P, nie gastryna i nie somatostatyna. Działanie to nasilenie motoryki, a nie wpływ na wydzielanie kwasu. W tabeli ruchy jelit nasila także motylina z komórek Mo, ale tamte leżą głównie w jelicie cienkim. Odpowiedź, że komórki EC są tylko w jelicie, jest błędna, bo obejmują też żołądek. Z tych komórek wywodzą się rakowiaki.')),
 punkty=['Żołądek, jelito cienkie i grube', 'Serotonina (5-hydroksytryptamina)', 'Substancja P', 'Wzmagają ruchy jelit', 'W dnie – przy podstawie gruczołów'],
 tab=None,
 str='333–334')

K['k-rakowiak'] = dict(
 t='Rakowiak: gdy serotoniny jest za dużo',
 kr='Rakowiaki to guzy wywodzące się z komórek EC. Objawy wynikają z nadmiernego wydzielania serotoniny: rośnie ruchliwość jelit, a przewlekły nadmiar może kurczyć naczynia śluzówki i niszczyć tkanki.',
 wi=wi(
  ('Skąd się bierze', 'Nowotwór wyrasta z enteroendokrynowych komórek EC, tych samych, które w zdrowym nabłonku żołądka i jelit wydzielają serotoninę. Kłopot nie polega na nowym, obcym związku, lecz na tym, że zwykłego hormonu jest o wiele za dużo. Te komórki leżą w żołądku oraz w obu jelitach i poza serotoniną dają substancję P.'),
  ('Objawy z jelit', 'Serotonina w normalnych warunkach zwiększa motorykę jelit. Motoryka to ruchy ściany, które przesuwają i mieszają treść. W nadmiarze to działanie się nasila, więc obraz kliniczny da się wyprowadzić wprost z funkcji hormonu.'),
  ('Objawy z naczyń', 'Serotonina jest jednocześnie hormonem i neuroprzekaźnikiem (przenosi sygnały nerwowe). Jeżeli jej wysoki poziom utrzymuje się przewlekle, naczynia krwionośne błony śluzowej mogą się kurczyć, a następstwem jest uszkodzenie tkanek.'),
  ('Szczegóły na kolokwium', 'Rakowiak to guz z komórek EC, a nie z komórek G, D ani kubkowych. Winna jest serotonina w nadmiarze. Naczynia się kurczą, a nie rozszerzają, i dzieje się tak przy długo utrzymującym się wysokim poziomie. Nie myl rakowiaka z mięśniakiem: mięśniak to łagodny guz z komórek mięśni gładkich, najczęstszy w żołądku i jelicie cienkim.')),
 punkty=['Guz z komórek EC', 'Objawy – nadmiar serotoniny', 'Silniejsza motoryka jelit', 'Przewlekle – skurcz naczyń i uszkodzenie tkanek'],
 tab=[['Cecha', 'Rakowiak', 'Mięśniak gładkokomórkowy'], ['Z czego', 'komórki EC (dokrewne)', 'komórki mięśni gładkich'], ['Co charakterystyczne', 'nadmiar serotoniny', 'łagodny, bywa duży']],
 str='333, 335')

K['k-dokrewne-typy'] = dict(
 t='Typ otwarty i zamknięty',
 kr='Komórki enteroendokrynowe to pojedyncze komórki nabłonka z wydzielaniem endokrynnym lub parakrynnym. Typ otwarty sięga szczytem do światła i bada jego zawartość, zamknięty jest przykryty sąsiadkami.',
 wi=wi(
  ('Kim są', 'Nie tworzą osobnego gruczołu. Są rozsiane pojedynczo w nabłonku błony śluzowej i mają funkcję endokrynną, gdy hormon płynie z krwią, albo parakrynną, gdy działa tuż obok. W układzie rozproszonym przewodu pokarmowego występują w dwóch odmianach. Ich hormony wpływają na ruchy przewodu i wydzielanie soków.'),
  ('Typ otwarty', 'Jego biegun szczytowy jest zwężony i dochodzi do światła gruczołu lub jelita. Znajdują się na nim chemoreceptory, czyli czujniki związków chemicznych. Dzięki nim komórka sprawdza, co przepływa obok, i może odpowiedzieć wydzieleniem hormonu. Wiadomość o składzie treści dociera do niej więc wprost ze światła.'),
  ('Typ zamknięty', 'Wierzchołek takiej komórki zakrywają sąsiednie komórki nabłonka, więc nie ma ona styczności z treścią. Jej hormon też może działać przez krew albo z bliska. Obie odmiany należą do tej samej rodziny, a różni je dostęp do światła.'),
  ('APUD i DNES', 'Większość tych komórek przerabia aminy, dlatego nazywa się je APUD: wychwytują prekursor aminy i poddają go dekarboksylacji (odłączają grupę karboksylową). Razem zaliczane są do DNES, czyli rozproszonego układu neuroendokrynnego.'),
  ('Szczegóły na kolokwium', 'Otwarty: kontakt ze światłem i chemoreceptory na szczycie. Zamknięty: brak kontaktu, szczyt przykryty. Sposób działania, miejscowy czy przez krew, to inna cecha niż typ otwarty lub zamknięty. Wydzielina tych komórek nie jest przeznaczona do światła przewodu, trafia do tkanki albo krwi.')),
 punkty=['Pojedyncze komórki nabłonka', 'Endokrynnie lub parakrynnie', 'Otwarte – chemoreceptory w świetle', 'Zamknięte – szczyt zakryty', 'APUD i DNES – nazwy zbiorcze'],
 tab=[['Cecha', 'Typ otwarty', 'Typ zamknięty'], ['Szczyt komórki', 'sięga światła', 'zakryty przez sąsiadki'], ['Kontakt z treścią', 'tak, z czujnikami', 'nie']],
 str='333–334')

K['k-dwie-drogi'] = dict(
 t='Dwie drogi hormonu i jego skutki',
 kr='Po pobudzeniu komórka układu rozproszonego uwalnia hormon, zwykle peptyd, miejscowo albo do krwi. W ten sposób sterowane są ruchy przewodu, wydzielanie soków, wody i elektrolitów oraz uczucie sytości.',
 wi=wi(
  ('Gdzie ich pełno', 'Komórki dokrewne są obecne nie tylko w żołądku, ale także w błonie śluzowej jelit, gdzie mają duże znaczenie dla pracy przewodu. Wydzielają rozmaite hormony, najczęściej peptydy, czyli krótkie łańcuchy aminokwasów.'),
  ('Parakrynnie i endokrynnie', 'Jedna droga jest krótka: substancja działa miejscowo na komórki w sąsiedztwie. To wydzielanie parakrynne. Druga jest długa: hormon trafia do układu krwionośnego i działa w odległych miejscach, na przykład na inne narządy trawienne. To wydzielanie endokrynne.'),
  ('Co regulują', 'Hormony wpływają na perystaltykę i motorykę, na to, ile wypływa enzymów, wody i elektrolitów (rozpuszczonych jonów), a także na uczucie sytości. Dzięki temu poszczególne tkanki i narządy dostrajają się do tego, że trwa trawienie.'),
  ('Szczegóły na kolokwium', 'Obie drogi, miejscowa i krwionośna, są prawidłowe – odpowiedź „wyłącznie endokrynnie” jest fałszywa. Bodźcem do wyrzutu jest pobudzenie komórki. Sytość należy do skutków tych hormonów, obok ruchów i wydzielania. Produkt to zwykle hormon peptydowy, choć trafiają się też aminy, jak serotonina. Przykład działania z bliska to somatostatyna wyciszająca pobliskie komórki. Przykład działania na odległość to GIP z jelita, który pobudza wydzielanie insuliny przez trzustkę.')),
 punkty=['Parakrynnie – miejscowo', 'Endokrynnie – przez krew', 'Zwykle hormony peptydowe', 'Ruchy, wydzielanie, sytość'],
 tab=[['Droga', 'Jak dociera', 'Zasięg'], ['parakrynna', 'miejscowo', 'sąsiednie komórki'], ['endokrynna', 'układem krwionośnym', 'dalekie narządy']],
 str='333–334, 348')

K['k-dokrewne-g'] = dict(
 t='Odźwiernik: komórki G i D',
 kr='W odźwierniku siedzą komórki G, które mają styczność ze światłem gruczołu i produkują gastrynę. Ich przeciwwagą są komórki D: somatostatyną przytłumiają wydzielanie innych komórek dokrewnych w pobliżu.',
 wi=wi(
  ('Komórki G', 'Ich główne miejsce to odźwiernik. Tam część komórek enteroendokrynowych dochodzi do światła gruczołu, a należą do nich właśnie komórki G. Wytwarzają gastrynę, hormon, który pobudza wydzielanie kwasu solnego przez komórki okładzinowe. Taki kontakt ze światłem pozwala im odbierać informacje o zawartości gruczołu.'),
  ('Komórki D', 'Znajdziesz je głównie w odźwierniku, w dwunastnicy oraz w wyspach trzustkowych. Produkują somatostatynę. Jej działanie jest hamujące i nastawione na najbliższe otoczenie: przytłumia wydzielanie pozostałych komórek układu rozproszonego, które leżą obok. Wyspy trzustkowe to jedyne miejsce na tej liście leżące poza samym przewodem pokarmowym.'),
  ('Włącznik i hamulec', 'W jednym odcinku żołądka mamy więc dwie komórki o przeciwnym wydźwięku. Jedna dokłada sygnał do produkcji kwasu, druga ogranicza gorliwość sąsiadek. Komórka D niczego tu nie pobudza.'),
  ('Szczegóły na kolokwium', 'G – gastryna, głównie odźwiernik. D – somatostatyna, w trzech miejscach: odźwiernik, dwunastnica i wyspy trzustkowe. Somatostatyna hamuje „pobliskie” komórki układu DNES. Komórki G mają kontakt ze światłem, natomiast małe komórki z serotoniną w dnie żołądka siedzą przy podstawie gruczołów. To dwa różne obrazy. Gastrynę daje komórka G, nie D.')),
 punkty=['G – gastryna, odźwiernik', 'G – kontakt ze światłem gruczołu', 'D – somatostatyna', 'D – odźwiernik, dwunastnica, wyspy', 'D hamuje pobliskie komórki DNES'],
 tab=[['Cecha', 'Komórki G', 'Komórki D'], ['Hormon', 'gastryna', 'somatostatyna'], ['Gdzie głównie', 'odźwiernik', 'odźwiernik, dwunastnica, wyspy'], ['Działanie', 'pobudza kwas', 'hamuje sąsiednie komórki DNES']],
 str='332–334')

K['k-gruczoly-odzwiernikowe'] = dict(
 t='Gruczoły odźwiernikowe: lizozym i MALT',
 kr='Odźwiernik ma kształt lejka uchodzącego do jelita cienkiego. Głębokie dołki prowadzą w nim do krótkich, spiralnie zwiniętych gruczołów, które dają głównie śluz i lizozym, a wokół czuwa tkanka MALT.',
 wi=wi(
  ('Miejsce', 'Ta część żołądka zwęża się jak lejek i otwiera do jelita cienkiego. Tu żołądek się kończy, a dalej biegnie dwunastnica i reszta jelita. Na granicy z jelitem stoi zwieracz utworzony przez zgrubiałą środkową warstwę mięśniówki.'),
  ('Obraz mikroskopowy', 'Dołki są tu wyraźnie głębokie. Pod nimi, w blaszce właściwej, leżą krótkie i spiralnie skręcone cewki gruczołów. Tuż poniżej biegnie blaszka mięśniowa błony śluzowej. Nie ma tu komórek okładzinowych ani głównych. Gruczoły wpustowe od strony przełyku przypominają je i budową, i czynnością.'),
  ('Co powstaje i kto pilnuje', 'Komórki gruczołów odźwiernikowych wydzielają przede wszystkim śluz oraz lizozym (enzym o działaniu przeciwbakteryjnym). Pojedynczo tkwią między nimi komórki G, należące do układu dokrewnego. Dołki i gruczoły otacza tkanka łączna z naczyniami włosowatymi i limfatycznymi oraz z tkanką MALT, czyli skupiskami limfocytów związanymi z błonami śluzowymi.'),
  ('Szczegóły na kolokwium', 'Układ odźwiernika: głębokie dołki, krótkie spiralne gruczoły. Produkty: śluz i lizozym, a nie kwas ani pepsynogen. Obecne są komórki G. W otoczeniu jest MALT. Pod mikroskopem łatwo pomylić go z wpustem, bo gruczoły obu części są bardzo podobne.')),
 punkty=['Lejek uchodzący do jelita', 'Głębokie dołki, krótkie spiralne gruczoły', 'Śluz i lizozym', 'Rozproszone komórki G', 'Wokół naczynia i MALT'],
 tab=[['Cecha', 'Gruczoły odźwiernikowe', 'Gruczoły dna i trzonu'], ['Cewki', 'krótkie, spiralne', 'długie, rozgałęzione'], ['Produkt', 'śluz i lizozym', 'kwaśny sok']],
 str='326, 334–335')

K['k-zoladek-wrzody'] = dict(
 t='Wrzód: co przechyla szalę',
 kr='Wrzód to bolesny ubytek błony śluzowej, który może sięgać głębiej. Powstaje od dolnego przełyku po jelito kręte, gdy atak kwasu, pepsyny lub leków przeważa nad obroną ze śluzu i wodorowęglanów.',
 wi=wi(
  ('Czym jest', 'To miejsce, w którym błona śluzowa została zniszczona. Ubytek boli i potrafi wejść w dalsze warstwy ściany. Zwykle mówi się o wrzodach żołądka i dwunastnicy, ale takie uszkodzenia mogą się pojawić w każdym punkcie od dolnej części przełyku aż po jelito kręte. Najdalszy odcinek na tej liście, jelito kręte, to końcowa część jelita cienkiego.'),
  ('Za dużo ataku', 'Przyczyną bywa nadmierne wytwarzanie kwasu solnego albo pepsyny. Szkodzą także niesterydowe leki przeciwzapalne, w skrócie NLPZ. Do listy czynników należy też zakażenie bakterią Helicobacter pylori.'),
  ('Za mało obrony', 'Drugi mechanizm polega na tym, że śluzu i HCO3- powstaje albo wypływa zbyt mało. Słabnie wtedy gruba, lepka powłoka, która normalnie dzieli nabłonek od kwaśnej i ocierającej się treści. Jej źródłem są powierzchniowe komórki śluzowe wyściełające światło i dołki.'),
  ('Szczegóły na kolokwium', 'Zasięg: od dolnego przełyku do jelita krętego, a nie tylko żołądek i dwunastnica. Przyczyny są różne: bakteria, leki, nadmiar HCl lub pepsyny, niedobór śluzu i wodorowęglanów. Sam ubytek dotyczy błony śluzowej, lecz „może” sięgać głębiej – zdanie, że zawsze przebija całą ścianę, jest fałszywe.')),
 punkty=['Bolesny ubytek śluzówki', 'Od dolnego przełyku do jelita krętego', 'NLPZ, nadmiar HCl lub pepsyny', 'Mniej śluzu i HCO3-', 'Także Helicobacter pylori'],
 tab=[['Za dużo', 'Za mało'], ['kwasu solnego', 'śluzu'], ['pepsyny', 'wodorowęglanów'], ['leków NLPZ (szkodzą)', '—']],
 str='327')

K['k-zoladek-podsluzowka'] = dict(
 t='Podśluzówka i fałdy żołądka',
 kr='Pod błoną śluzową leży luźna tkanka łączna z dużymi naczyniami, makrofagami i komórkami tucznymi. To ona razem ze śluzówką, bez udziału mięśniówki, tworzy podłużne fałdy pustego żołądka.',
 wi=wi(
  ('Z czego jest', 'Błona podśluzowa leży między błoną śluzową a mięśniową. We wszystkich częściach żołądka to przede wszystkim tkanka łączna luźna. Przebiegają w niej duże naczynia krwionośne i limfatyczne. W małym powiększeniu widać ją jako jasne, luźne pole pod gęstą błoną śluzową.'),
  ('Kto w niej mieszka', 'Jest tu znacząca liczba komórek obronnych: komórki limfatyczne, makrofagi (komórki pochłaniające) i komórki tuczne. Ta sama tkanka, razem z jej naczyniami i komórkami, wypełnia środek każdego fałdu.'),
  ('Fałdy', 'Gdy żołądek jest pusty, błona śluzowa i podśluzowa wspólnie układają się w duże fałdy biegnące wzdłuż, zwane rugae. W przekroju przez fałd środek stanowi jasna tkanka podśluzowa z naczyniami, a na wierzchu leży śluzówka. Po wypełnieniu pokarmem fałdy się rozprostowują. Ich obecność to cecha pustego, nierozciągniętego narządu, dlatego na skrawku z rozciągniętego żołądka można ich nie zobaczyć.'),
  ('Szczegóły na kolokwium', 'Fałd tworzą dwie warstwy: śluzowa i podśluzowa. Błona mięśniowa w nim nie uczestniczy. Kierunek fałdów jest podłużny, nie okrężny. W podśluzówce żołądka wymienia się duże naczynia oraz liczne komórki limfatyczne, makrofagi i komórki tuczne. Gruczołów żołądkowych tu nie szukaj: leżą wyżej, w blaszce właściwej błony śluzowej.')),
 punkty=['Tkanka łączna luźna', 'Duże naczynia krwionośne i limfatyczne', 'Limfocyty, makrofagi, komórki tuczne', 'Fałdy = śluzówka + podśluzówka', 'Kierunek podłużny'],
 tab=None,
 str='326, 329, 334')

K['k-zoladek-miesniowka'] = dict(
 t='Mięśniówka: zwieracz odźwiernika i mięśniaki',
 kr='Mięśniówka żołądka ma warstwę podłużną na zewnątrz, okrężną w środku i skośną od wewnątrz. Środkowa grubieje w zwieracz odźwiernika, a z komórek gładkich mogą wyrastać częste, łagodne mięśniaki.',
 wi=wi(
  ('Układ warstw', 'Trzy słabo od siebie oddzielone pokłady mięśni gładkich leżą tak: zewnętrzny biegnie podłużnie, środkowy okrężnie, a wewnętrzny skośnie. Na zewnątrz od nich cały żołądek otula cienka błona surowicza. Granice między nimi są słabo zaznaczone, więc na przekroju łatwo je przeoczyć.'),
  ('Zwieracz', 'Na poziomie odźwiernika warstwa środkowa, czyli okrężna, znacznie się pogrubia i tworzy zwieracz odźwiernika. Nie jest to więc dodatkowy mięsień, lecz miejscowe wzmocnienie jednej z trzech warstw. W tym miejscu kończy się żołądek i zaczyna dwunastnica.'),
  ('Mięśniaki', 'Mięśniaki gładkokomórkowe (leiomyoma) to łagodne guzy wywodzące się z komórek mięśni gładkich. W żołądku i jelicie cienkim żaden inny typ nowotworu nie trafia się częściej, a mięśniaki potrafią urosnąć bardzo duże. Wyniki sekcji zwłok wskazują, że po pięćdziesiątce nawet co druga osoba może je mieć w mięśniówce żołądka. Są to więc zmiany częste, choć łagodne.'),
  ('Szczegóły na kolokwium', 'Kolejność od zewnątrz: podłużna, okrężna, skośna. Zwieracz powstaje z warstwy środkowej, nie skośnej ani podłużnej. Mięśniaki są łagodne i najczęstsze wśród guzów tych dwóch narządów. Liczba: nawet połowa populacji powyżej 50. roku życia. Żołądek okryty jest surowiczą, a nie przydanką.')),
 punkty=['Zewnętrzna podłużna, środkowa okrężna', 'Wewnętrzna skośna', 'Zwieracz odźwiernika – warstwa środkowa', 'Mięśniaki – łagodne, najczęstsze', 'Do 50% osób po 50. roku życia'],
 tab=[['Warstwa', 'Przebieg włókien'], ['zewnętrzna', 'podłużny'], ['środkowa', 'okrężny – tworzy zwieracz'], ['wewnętrzna', 'skośny']],
 str='334–335')

K['k-dokrewne-is'] = dict(
 t='Komórki I i S: CCK i sekretyna',
 kr='W jelicie cienkim komórki I dają cholecystokininę, a komórki S sekretynę. Oba hormony hamują wydzielanie kwasu solnego w żołądku, a sekretyna dodatkowo zwalnia jego opróżnianie.',
 wi=wi(
  ('Dwie komórki jelita', 'Obie leżą głównie w jelicie cienkim. Komórka I uwalnia cholecystokininę, w skrócie CCK. Komórka S uwalnia sekretynę. Jedne i drugie siedzą w nabłonku pojedynczo, nie tworząc osobnego gruczołu. Należą do tego samego rozproszonego układu dokrewnego co komórki G żołądka. Ich hormony wędrują następnie do narządów pomocniczych trawienia i do samego żołądka.'),
  ('Trzustka i pęcherzyk', 'Poza hamowaniem kwasu oba hormony sterują narządami pomocniczymi: CCK wiąże się z enzymami trzustki i skurczem pęcherzyka żółciowego, a sekretyna z wodą i jonami HCO3- wydzielanymi w trzustce oraz w pęcherzyku.'),
  ('Działanie wstecz na żołądek', 'Oba hormony obniżają wydzielanie HCl. Sekretyna ma jeszcze jeden skutek: spowalnia opróżnianie żołądka. Sygnał płynie więc z jelita, czyli z dalszego odcinka, i ogranicza to, co dzieje się wyżej.'),
  ('Szczegóły na kolokwium', 'I – cholecystokinina, S – sekretyna. Obie hamują kwas. Opróżnianie żołądka w tej parze zwalnia sekretyna; tabela nie przypisuje tego skutku CCK. CCK pobudza enzymy, sekretyna wodę i wodorowęglany – zamiana tych produktów to typowa pułapka. Żadna z nich nie jest wymieniona jako hormon z żołądka. Hamowanie kwasu przez hormony z jelit dotyczy też GIP, GLP-1, peptydu YY i neurotensyny.')),
 punkty=['I – CCK, S – sekretyna', 'Główne miejsce – jelito cienkie', 'Obie hamują HCl', 'Sekretyna zwalnia opróżnianie żołądka'],
 tab=[['Cecha', 'Komórki I', 'Komórki S'], ['Hormon', 'CCK', 'sekretyna'], ['Pobudza', 'enzymy trzustki, skurcz pęcherzyka', 'wodę i HCO3- trzustki i pęcherzyka'], ['Hamuje', 'HCl', 'HCl i opróżnianie żołądka']],
 str='334')

K['k-dokrewne-kmo'] = dict(
 t='Komórki K i Mo: GIP i motylina',
 kr='Komórki K z dwunastnicy i jelita czczego wydzielają GIP, który wzmaga wydzielanie insuliny i hamuje kwas żołądkowy. Komórki Mo jelita cienkiego dają motylinę, nasilającą ruchy jelit.',
 wi=wi(
  ('Komórki K', 'Skupiają się głównie w dwunastnicy i jelicie czczym. Ich hormon to GIP, w tabeli opisany jako żołądkowy polipeptyd hamujący. Obniża on wydzielanie HCl, a jednocześnie pobudza wydzielanie insuliny. Działają więc z jelita i na trzustkę, i na żołądek.'),
  ('Dwie nazwy, jeden skrót', 'Dziś ten sam skrót czyta się jako glukozozależny polipeptyd insulinotropowy (czyli „pchający” insulinę), ponieważ za główne działanie uznaje się pobudzanie komórek beta wysp trzustkowych. Obie nazwy oznaczają więc tę samą cząsteczkę.'),
  ('Komórki Mo', 'Znajdują się głównie w jelicie cienkim i wydzielają motylinę. Hormon ten zwiększa motorykę, to znaczy ruchliwość jelit. Tabela nie przypisuje mu żadnego działania hamującego. Jest to więc hormon od ruchu, podobnie jak serotonina z komórek EC.'),
  ('Szczegóły na kolokwium', 'K: dwunastnica i czcze, GIP, insulina w górę, kwas w dół. Mo: motylina, ruch jelit w górę, bez wpływu na kwas podanego w tabeli. Insulinę pobudza i kwas hamuje również GLP-1 z komórek L, który dodatkowo tłumi głód, a jego komórki leżą dalej, w jelicie krętym i grubym. GIP to nie gastryna: ich wpływ na kwas jest przeciwny.')),
 punkty=['K – dwunastnica i jelito czcze', 'GIP – insulina ↑, HCl ↓', 'Dziś: glukozozależny polipeptyd insulinotropowy', 'Mo – motylina, ruchy jelit ↑'],
 tab=[['Cecha', 'Komórki K', 'Komórki Mo'], ['Gdzie', 'dwunastnica, czcze', 'jelito cienkie'], ['Hormon', 'GIP', 'motylina'], ['Działanie', 'insulina ↑, HCl ↓', 'motoryka ↑']],
 str='334')

K['k-dokrewne-ln'] = dict(
 t='Komórki L i N: hamulec z końca jelita',
 kr='W dalszej części jelit komórki L wydzielają GLP-1 i peptyd YY, a komórki N neurotensynę. Wszystkie trzy hormony hamują kwas żołądkowy, a GLP-1 także poczucie głodu.',
 wi=wi(
  ('Komórki L', 'Występują głównie w jelicie krętym i grubym i mają dwa produkty. Glukagonopodobny peptyd 1 (GLP-1) pobudza wydzielanie insuliny, a tłumi wydzielanie HCl oraz głód. Peptyd YY zwiększa wchłanianie wody i elektrolitów (rozpuszczonych jonów) w jelicie grubym i również hamuje kwas.'),
  ('Komórki N', 'Leżą głównie w jelicie krętym. Wytwarzają neurotensynę, której tabela przypisuje jedno działanie: zmniejszanie wydzielania kwasu solnego. To hamulec z dalszych odcinków niż komórki K z dwunastnicy i jelita czczego. Poza hamowaniem kwasu tabela nie podaje dla neurotensyny niczego, co by pobudzała.'),
  ('Sygnał z daleka', 'Komórki te leżą w końcowych odcinkach jelit, daleko od żołądka, a mimo to ich hormony ograniczają wydzielanie jego kwasu. Podobnie działa GIP z komórek K, który tak jak GLP-1 pobudza insulinę i hamuje kwas.'),
  ('Szczegóły na kolokwium', 'L – dwa hormony, N – jeden. Wodę i elektrolity w okrężnicy wzmaga peptyd YY, nie GLP-1. Głód hamuje GLP-1, nie peptyd YY. Insulinę pobudza GLP-1. Neurotensyna i komórki N to głównie jelito kręte, a komórki L trafiają się także w jelicie grubym. Ze wszystkich hormonów tabeli tylko przy GLP-1 wymieniono hamowanie poczucia głodu.')),
 punkty=['L – GLP-1 i peptyd YY', 'GLP-1 – insulina ↑, HCl ↓, głód ↓', 'Peptyd YY – woda i elektrolity, HCl ↓', 'N – neurotensyna, HCl ↓', 'L: kręte i grube; N: kręte'],
 tab=[['Hormon', 'Komórki', 'Pobudza', 'Hamuje'], ['GLP-1', 'L', 'insulinę', 'HCl i głód'], ['peptyd YY', 'L', 'wchłanianie wody i jonów w okrężnicy', 'HCl'], ['neurotensyna', 'N', '—', 'HCl']],
 str='334')
