# -*- coding: utf-8 -*-
# KARTY3-A: teksty kart (rozdz. 15, s. 314-325 i podsumowanie s. 348). Skład: karty3_A_gen.py.
# Klucz = skrót karty z karty3_A_fakty.py.

K = {}

def karta(skrot, id, t, kr, wi, punkty, str_, tab=None, **inne):
    K[skrot] = dict(id=id, t=t, kr=kr, wi=wi.strip(), punkty=punkty, str=str_, tab=tab, **inne)

# ------------------------------------------------------------------ jama ustna
karta('czer', 'k-usta-czerwien', 'Czerwień wargowa',
'Czerwień to pas przejściowy między śluzówką ust a skórą: bardzo cienki nabłonek rogowaciejący, żadnych gruczołów ślinowych ani potowych, a barwę dają jej liczne naczynia włosowate.',
"""
## Gdzie leży
Czerwień wargowa to strefa graniczna każdej wargi. Od strony wewnętrznej sąsiaduje z błoną śluzową jamy ustnej, od zewnętrznej ze skórą i stanowi przejście między nimi.

## Po czym poznać
Nabłonek jest tu wielowarstwowy płaski, rogowaciejący, ale tylko lekko i wyjątkowo cienki. Tak cienki i przejrzysty, że prześwituje przez niego krew z bogatej sieci drobnych naczyń w tkance łącznej pod spodem. To właśnie włośniczki nadają wardze czerwony kolor. Ta sama tkanka jest gęsto unerwiona czuciowo.

## Czego tu brak
W czerwieni nie ma małych gruczołów ślinowych, nie ma też potowych ani łojowych. Brakuje więc własnego źródła wilgoci. Zwilża ją ślina przenoszona językiem, a w chłodne, suche dni łatwo wysycha i pęka. Dla porównania: wewnętrzna strona tej samej wargi ma nabłonek gruby i nierogowaciejący oraz małe gruczoły ślinowe, a od zewnątrz jest zwykła cienka skóra z włosami.

## Szczegóły na kolokwium
Nabłonek czerwieni jest rogowaciejący, choć cienki: odpowiedź „nierogowaciejący” to pułapka. Nawilżenie pochodzi ze śliny z języka, nie z gruczołów wargi. Brak dotyczy trzech rzeczy: gruczołów ślinowych, potowych i łojowych. Kolor zawdzięcza włośniczkom widocznym przez nabłonek.
""",
['Przejście między śluzówką a skórą', 'Nabłonek bardzo cienki, lekko rogowaciejący', 'Brak gruczołów ślinowych, potowych i łojowych', 'Nawilżana śliną z języka, łatwo pęka', 'Włośniczki dają kolor, bogate unerwienie czuciowe'],
'317')

karta('warga', 'k-usta-warga-wewnatrz', 'Trzy powierzchnie wargi',
'Warga ma trzy powierzchnie z różnymi nabłonkami: śluzową z grubym nabłonkiem nierogowaciejącym i małymi gruczołami ślinowymi, czerwień wargową i cienką skórę z gruczołami potowymi i włosami.',
"""
## Co jest w środku
Środek wargi zajmują dobrze rozwinięte mięśnie poprzecznie prążkowane, dzięki nim warga rusza się przy jedzeniu i mowie. Z trzech stron otaczają ją nabłonki, które wyraźnie się różnią, dlatego na przekroju łatwo powiedzieć, gdzie jest która strona. Na jednym preparacie spotykają się więc śluzówka, czerwień i skóra.

## Strona wewnętrzna
To zwykła śluzówka jamy ustnej. Nabłonek jest gruby i nie rogowacieje. Występuje tu wiele drobnych gruczołów ślinowych, które zwilżają tę powierzchnię.

## Strona zewnętrzna
Tu jest cienka skóra: naskórek i skóra właściwa. Ma gruczoły potowe oraz liczne mieszki włosowe, a mieszkom towarzyszą gruczoły łojowe. Na mikrofotografii przekroju jeden brzeg wygląda więc jak śluzówka, a przeciwny ma mieszki i gruczoły skóry. Włosy i łojówki to cechy skóry, których czerwień nie ma.

## Szczegóły na kolokwium
Między tymi dwiema stronami leży czerwień, o której mówi osobna karta: cienka, rogowaciejąca i bez gruczołów. Gruby nabłonek nierogowaciejący oraz gruczoły ślinowe wskazują wnętrze. Włosy, gruczoły potowe i łojowe wskazują zewnętrze. Mięśnie w wardze są prążkowane, nie gładkie.
""",
['Trzy powierzchnie, trzy nabłonki', 'Wewnątrz: nabłonek gruby, nierogowaciejący, małe gruczoły ślinowe', 'Zewnątrz: cienka skóra, gruczoły potowe, mieszki z łojowymi', 'Rdzeń: mięśnie poprzecznie prążkowane'],
'317–318',
tab=[['Strona', 'Nabłonek', 'Gruczoły'],
     ['Wewnętrzna', 'gruby, nierogowaciejący', 'małe ślinowe'],
     ['Czerwień', 'bardzo cienki, rogowaciejący', 'brak ślinowych i potowych'],
     ['Zewnętrzna', 'cienka skóra', 'potowe i łojowe przy włosach']])

karta('nab', 'k-usta-nablonek', 'Rogowacenie nabłonka jamy ustnej',
'Nabłonek jamy ustnej bywa rogowaciejący, częściowo rogowaciejący lub nierogowaciejący, zależnie od miejsca. Przeważa ten ostatni, a złuszczone komórki, inaczej niż w naskórku, zachowują swoje jądra.',
"""
## Od czego to zależy
W całej jamie ustnej nabłonek jest wielowarstwowy płaski, lecz stopień rogowacenia zmienia się razem z miejscem. Wyróżnia się trzy odmiany: rogowaciejącą, częściowo rogowaciejącą i nierogowaciejącą. Najwięcej powierzchni pokrywa nierogowaciejąca, a rogowaciejącą znajdziesz głównie na dziąsłach i podniebieniu twardym. Zrogowaciałe warstwy dobrze znoszą ścieranie, dlatego trafiają tam, gdzie pokarm mocno trze o śluzówkę.

## Jądra zdradzają nabłonek
Spłaszczone komórki z wierzchu stale odpadają do światła, podobnie jak w skórze. Ale jest istotna różnica: komórka złuszczona z nabłonka nierogowaciejącego albo częściowo rogowaciejącego nadal ma jądro. W naskórku złuszczone komórki jąder już nie mają.

## Straż w nabłonku
Na całym obszarze jamy ustnej w nabłonku siedzą komórki prezentujące antygen. Przywędrowały tam z krwi i należą do układu odpornościowego. Ten sam nabłonek ma też bogate unerwienie czuciowe, i to na całym obszarze jamy ustnej.

## Szczegóły na kolokwium
Trzy stopnie rogowacenia, nie dwa. Jądra zachowują komórki nabłonka nierogowaciejącego i częściowo rogowaciejącego. Rogowacenie to przede wszystkim dziąsła i podniebienie twarde. Komórki prezentujące antygen pochodzą z krwi, nie z samego nabłonka. Czerwień wargowa rogowacieje, mimo że jej nabłonek jest bardzo cienki.
""",
['Trzy odmiany rogowacenia zależnie od miejsca', 'Przeważa nabłonek nierogowaciejący', 'Złuszczone komórki zachowują jądra', 'Komórki prezentujące antygen przybywają z krwi'],
'317, 348',
tab=[['Miejsce', 'Rogowacenie'],
     ['Dziąsła, podniebienie twarde', 'rogowaciejący'],
     ['Podniebienie miękkie, policzki, dno, gardło', 'głównie nierogowaciejący'],
     ['Czerwień wargowa', 'rogowaciejący, bardzo cienki']])

karta('wys', 'k-usta-sluzowka-wyscielajaca', 'Śluzówka żucia i wyściełająca',
'Śluzówka żucia pokrywa dziąsła i podniebienie twarde i leży wprost na okostnej. Śluzówka wyściełająca ma nabłonek głównie nierogowaciejący i grubą podśluzówkę z wieloma małymi gruczołami ślinowymi.',
"""
## Dwie odmiany
W jamie ustnej jedne miejsca muszą znosić ścieranie przy żuciu, inne tylko wyścielają ruchome fałdy. Od tego zależą trzy rzeczy: rodzaj nabłonka, to, co leży pod blaszką właściwą, i obecność gruczołów.

## Żująca
Należą do niej dziąsła i podniebienie twarde. Warstwy zrogowaciałe są tu najsilniej rozwinięte, bo opierają się ścieraniu. Blaszka właściwa spoczywa bezpośrednio na okostnej kości leżącej pod spodem, więc śluzówka jest do niej jakby przyklejona.

## Wyściełająca
To podniebienie miękkie, policzki, dno jamy ustnej i gardło. Przeważa w niej nabłonek wielowarstwowy płaski nierogowaciejący. Pod śluzówką leży gruba podśluzówka z wieloma małymi gruczołami ślinowymi. Ich wydzielina bez przerwy zwilża śluzówkę i obecną w niej tkankę chłonną. Od głębszych struktur oddziela ją więc ta podśluzówka, podczas gdy w śluzówce żującej blaszka właściwa dochodzi aż do okostnej.

## Szczegóły na kolokwium
Podniebienie twarde to żucie, miękkie to wyściełanie: to częsta zamiana w odpowiedziach. „Blaszka właściwa na okostnej” wskazuje śluzówkę żującą. „Gruba podśluzówka z gruczołami” wskazuje wyściełającą. Dziąsło żuje, policzek i dno jamy ustnej wyściełają.
""",
['Żująca: dziąsła i podniebienie twarde', 'Żująca: blaszka właściwa na okostnej', 'Wyściełająca: głównie bez rogowacenia', 'Wyściełająca: gruba podśluzówka z gruczołami ślinowymi'],
'317',
tab=[['Cecha', 'Żująca', 'Wyściełająca'],
     ['Miejsca', 'dziąsła, podniebienie twarde', 'podniebienie miękkie, policzki, dno, gardło'],
     ['Nabłonek', 'rogowaciejący', 'głównie nierogowaciejący'],
     ['Pod spodem', 'blaszka właściwa na okostnej', 'gruba podśluzówka z gruczołami']])

# ------------------------------------------------------------------ język
karta('grzb', 'k-jezyk-grzbiet', 'Mięśniowy rdzeń i dwie powierzchnie języka',
'Blaszka właściwa wnika między drobne pęczki mięśni języka i mocno przytwierdza śluzówkę. Włókna biegną we wszystkich kierunkach. Spód jest gładki, a brodawki rosną na przednich dwóch trzecich grzbietu.',
"""
## Z czego jest zbudowany
Język to masa mięśni poprzecznie prążkowanych okrytych błoną śluzową. Ich włókna nie biegną w jednym kierunku, lecz we wszystkich. Dzięki temu język ma bardzo dużą swobodę ruchu.

## Jak śluzówka się trzyma
Tkanka łączna blaszki właściwej w wielu miejscach wciska się między drobne pęczki włókien mięśniowych. Śluzówka jest przez to jakby zakotwiczona w mięśniach i mocno do nich przylega, choć pod spodem wszystko się porusza. To tkanka łączna łączy tu obie części, a nie sam nabłonek.

## Dwie powierzchnie
Dolna strona języka jest gładka i po prostu wysłana błoną śluzową. Górna, czyli grzbiet, jest nierówna. Na przednich dwóch trzecich sterczą setki drobnych brodawek kilku typów. Dalej ku tyłowi wygląd się zmienia, co opisuje karta o korzeniu języka. Podział na dwie trzecie i jedną trzecią dotyczy właśnie strony górnej, dolna takiego podziału nie ma.

## Szczegóły na kolokwium
Między pęczki mięśni wchodzi blaszka właściwa i to ona daje przyleganie. Włókna biegną we wszystkich kierunkach, nie tylko podłużnie i poprzecznie. Mięśnie języka są prążkowane, a nie gładkie. Brodawki leżą na przednich dwóch trzecich grzbietu, spód ich nie ma.
""",
['Mięśnie poprzecznie prążkowane we wszystkich kierunkach', 'Blaszka właściwa wnika między pęczki i mocuje śluzówkę', 'Spód gładki, grzbiet nierówny', 'Brodawki na przednich 2/3'],
'318',
tab=[['Cecha', 'Dolna powierzchnia', 'Górna powierzchnia'],
     ['Wygląd', 'gładka', 'nierówna'],
     ['Brodawki', 'nie', 'na przednich 2/3']])

karta('nitk', 'k-jezyk-nitkowate', 'Cztery typy brodawek i brodawki nitkowate',
'Brodawki to uwypuklenia śluzówki o różnych kształtach i zadaniach, jest ich cztery typy. Nitkowate są najliczniejsze, stożkowate i silnie zrogowaciałe: dają językowi szorstkość i nie mają kubków smakowych.',
"""
## Cztery rodzaje
Brodawki językowe to wyniosłości błony śluzowej różniące się formą i funkcją. Wyróżnia się nitkowate, grzybowate, liściaste i okolone. Ta karta zajmuje się pierwszymi, pozostałe mają własne. Wszystkie leżą przed bruzdą graniczną, na grzbiecie lub bokach języka, a okolone tuż przed nią.

## Po czym poznać nitkowate
Są długie i stożkowate, a na grzbiecie języka jest ich najwięcej. Ich nabłonek mocno rogowacieje, więc powierzchnia wygląda na szarą albo białawą. To z nich bierze się szorstkość języka. Na przekroju widać je jako ostro zakończone uniesienia tkanki łącznej, pokryte nabłonkiem wielowarstwowym płaskim.

## Do czego służą
Szorstka powierzchnia działa jak tarka: pomaga przesuwać pokarm podczas żucia. Nie służą do smakowania. W ich nabłonku nie ma ani jednego kubka smakowego, w odróżnieniu od pozostałych trzech typów.

## Szczegóły na kolokwium
Liczniejsze od wszystkich pozostałych: nitkowate. Silnie zrogowaciałe: tylko nitkowate, grzybowate rogowacieją lekko. Kubki smakowe: nitkowate jako jedyne ich nie mają. Zadanie: mechaniczne przesuwanie pokarmu, nie odbiór smaku. Podsumowanie rozdziału wymienia je jako jedyne z nabłonkiem rogowaciejącym.
""",
['Cztery typy brodawek', 'Nitkowate: najliczniejsze, stożkowate', 'Silnie zrogowaciałe, szarobiałe', 'Brak kubków, pomagają przesuwać pokarm'],
'318–319, 348',
tab=[['Brodawka', 'Rogowacenie', 'Kubki'],
     ['Nitkowate', 'silne', 'brak'],
     ['Grzybowate', 'lekkie', 'są'],
     ['Liściaste', 'brak (wg podsumowania)', 'są'],
     ['Okolone', 'brak (wg podsumowania)', 'najwięcej']])

karta('kapel', 'k-jezyk-kapelusze', 'Brodawki grzybowate i liściaste',
'Grzybowate są nieliczne, rozsiane wśród nitkowatych i mają kształt grzyba z dobrze unaczynionym rdzeniem. Liściaste to równoległe grzbiety po bokach języka, u ludzi, zwłaszcza starszych, szczątkowe.',
"""
## Grzybowate
Jest ich znacznie mniej niż nitkowatych i są między nimi porozrzucane po grzbiecie języka. Wyglądają jak małe grzyby. W środku mają rdzeń z blaszki właściwej, dobrze zaopatrzony w naczynia i nerwy. Ich nabłonek rogowacieje tylko lekko. Są uniesieniami tkanki łącznej pod nabłonkiem płaskim. Na pojedynczej brodawce, jak mówi podpis ryciny, kubków jest niewiele.

## Liściaste
Układają się w kilka równoległych grzbietów na bocznych brzegach języka, przed bruzdą graniczną. Najlepiej rozwinięte są u małych dzieci. U dorosłego człowieka, a szczególnie w starszym wieku, są już tylko szczątkowe. Mają jednak w nabłonku kubki smakowe, tak samo jak grzybowate.

## Co je łączy
Oba typy noszą kubki smakowe, czym różnią się od nitkowatych. Nie należy ich mylić z okolonymi, które są największe i stoją w jednej linii przy bruździe.

## Szczegóły na kolokwium
Grzybowate mają kształt grzyba i rdzeń z blaszki właściwej, nie z mięśnia. Liściaste leżą po bokach, przed bruzdą graniczną, nie za nią. „Szczątkowe u starszych” to liściaste, nie grzybowate. Co do rogowacenia grzybowatych książka się waha: tekst mówi „lekkie”, podsumowanie zalicza je do nierogowaciejących.
""",
['Grzybowate: mniej liczne, wśród nitkowatych', 'Grzybowate: lekko zrogowaciałe, rdzeń unaczyniony i unerwiony', 'Liściaste: grzbiety po bokach, przed bruzdą', 'Liściaste u starszych szczątkowe', 'Oba typy mają kubki smakowe'],
'318–319, 348',
tab=[['Cecha', 'Grzybowate', 'Liściaste'],
     ['Układ', 'rozsiane wśród nitkowatych', 'równoległe grzbiety po bokach'],
     ['Osobliwość', 'rdzeń unaczyniony i unerwiony', 'u starszych szczątkowe'],
     ['Kubki', 'są', 'są']])

karta('okol', 'k-jezyk-okolone', 'Brodawki okolone i gruczoły von Ebnera',
'Okolone to największe brodawki: 8–12 sztuk stoi w linii przed bruzdą graniczną. Do rowka każdej uchodzą surowicze gruczoły von Ebnera, które stale przepłukują boki z kubkami smakowymi.',
"""
## Gdzie i jak wyglądają
To największe z czterech typów brodawek, o średnicy 1–3 mm. Ustawione są w rzędzie przed bruzdą graniczną. Każdą otacza głęboki rowek, niby fosa, a w jej bocznych ścianach, od strony rowka, siedzi bardzo wiele kubków smakowych.

## Gruczoły von Ebnera
Do rowka uchodzą przewody kilku małych gruczołów ślinowych o wydzielinie surowiczej (wodnistej). Płyn przepływa przez rowek nieustannie. Wypłukuje resztki jedzenia, dzięki czemu kubki mogą reagować na kolejne porcje smakowych bodźców. W ten sposób płyn stykający się z kubkami jest stale odnawiany.

## Po co lipaza
W wydzielinie tych gruczołów jest lipaza, tak samo jak w płynie pozostałych małych gruczołów śliny. Enzym nie dopuszcza, by na brodawkach osadził się tłusty, odpychający wodę nalot. Taka warstewka przeszkadzałaby cząsteczkom dotrzeć do kubków.

## Szczegóły na kolokwium
Liczby: 8–12 brodawek. Gruczoły von Ebnera są surowicze, a nie śluzowe. Uchodzą do rowka, nie na szczyt brodawki. Lipaza chroni przed hydrofobowym osadem. Okolone są największe, ale nie najliczniejsze: najwięcej jest nitkowatych. Dwie cechy rozpoznawcze na preparacie: kubki po obu bokach i gruczoły uchodzące do rowka.
""",
['Największe brodawki, 8–12 w linii przed bruzdą', 'Rowek wokół każdej', 'Gruczoły von Ebnera: surowicze, uchodzą do rowka', 'Lipaza zapobiega hydrofobowemu nalotowi'],
'318–319')

karta('gdzk', 'k-jezyk-gdzie-kubki', 'Gdzie są kubki smakowe i ile ich jest',
'Najwięcej kubków mają brodawki okolone, po ok. 250 na bocznej powierzchni każdej. Sporo jest też na grzybowatych i liściastych oraz poza brodawkami, a na nitkowatych nie ma ich wcale.',
"""
## Na brodawkach
Kubki smakowe leżą w nabłonku trzech typów brodawek: okolonych, grzybowatych i liściastych. Rekordzistkami są okolone, bo na bocznej powierzchni każdej z nich jest ich ok. 250. Podsumowanie rozdziału mówi ogólnie: brodawki poza nitkowatymi mają kubki na powierzchniach bocznych. Wiele kubków leży więc także poza rowkami okolonych.

## Poza brodawkami
Kubki nie ograniczają się do brodawek. Są też rozrzucone po grzbietowej i bocznej powierzchni języka, między brodawkami. Tam, tak jak w rowkach, wciąż obmywa je wydzielina licznych małych gruczołów ślinowych, więc bodźce nie zalegają.

## Gdzie ich nie ma
Na brodawkach nitkowatych, silnie zrogowaciałych, nie znajdziesz ani jednego kubka, choć to one przeważają na grzbiecie języka. Ich rola polega na przesuwaniu pokarmu, nie na smakowaniu.

## Szczegóły na kolokwium
Liczba 250 dotyczy bocznej powierzchni jednej brodawki okolonej, nie całego języka. Najwięcej kubków: okolone, nie grzybowate. Jedyny typ bez kubków: nitkowate. „Kubki tylko na brodawkach” to fałsz. Zapamiętaj trzy miejsca: boki brodawek okolonych, pozostałe brodawki poza nitkowatymi oraz grzbiet i boki języka. Stałe płukanie dotyczy kubków w rowkach i poza brodawkami.
""",
['Okolone: ok. 250 kubków na boku każdej', 'Kubki też na grzybowatych i liściastych', 'Kubki także poza brodawkami, na grzbiecie i bokach', 'Nitkowate: brak kubków'],
'318–319, 348')

karta('kubek', 'k-jezyk-kubek', 'Kubek smakowy i jego otwór',
'Kubek smakowy to owalna struktura w wielowarstwowym nabłonku płaskim języka. Komórki zmysłowe sięgają mikrokosmkami do poru smakowego, gdzie cząsteczki rozpuszczone w ślinie trafiają na receptory.',
"""
## Czym jest
Kubek to owalne skupisko komórek wbudowane w nabłonek wielowarstwowy płaski na powierzchni języka. Jego zadaniem jest rozpoznać ogólny skład chemiczny tego, co jemy. Podstawa kubka leży na błonie podstawnej, a szczyt dochodzi do powierzchni. Komórki, z których jest zbudowany, opisuje osobna karta.

## Otwór na górze
Na szczycie znajduje się por smakowy, czyli otworek o szerokości ok. 2 µm. W jego stronę sterczą mikrokosmki wyrastające z wierzchołków komórek zmysłowych.

## Jak bodziec dociera
Najpierw cząsteczki z pokarmu rozpuszczają się w ślinie. Potem w obrębie poru dotykają mikrokosmków i łączą się z receptorami na powierzchni komórek zmysłowych. Kubki stale obmywa przy tym płyn z małych gruczołów ślinowych.

## Szczegóły na kolokwium
Kubek leży w nabłonku, a nie w blaszce właściwej. Mikrokosmki są na szczycie, przy porze. Błona podstawna jest u podstawy. Do receptora docierają cząsteczki rozpuszczone w ślinie. Por to otwór w nabłonku, a nie sama komórka. Kubek ma więc dwa bieguny: górny z porem i mikrokosmkami oraz dolny, gdzie przez błonę podstawną wchodzą włókna nerwowe.
""",
['Owalna struktura w nabłonku płaskim języka', 'Podstawa na błonie podstawnej', 'Por ok. 2 µm i mikrokosmki komórek zmysłowych', 'Bodźce rozpuszczone w ślinie łączą się z receptorami'],
'319–320')

karta('kom', 'k-jezyk-komorki', 'Komórki kubka: odnowa i synapsy',
'Kubek ma 50–100 komórek: ok. połowa to długie komórki zmysłowe żyjące 7–10 dni, reszta to podporowe, niedojrzałe i macierzyste. Czuciowe aksony wchodzą od dołu i tworzą synapsy.',
"""
## Skład
W jednym kubku jest od 50 do 100 komórek. Mniej więcej połowę stanowią wydłużone komórki zmysłowe. Pozostałe to smukłe komórki podporowe, komórki niedojrzałe, które dopiero się różnicują, oraz podstawne komórki macierzyste.

## Odnowa
Komórki zmysłowe żyją krótko: od 7 do 10 dni. Zapas uzupełniają komórki macierzyste leżące przy podstawie. Dzielą się powoli, a ich potomstwo może przekształcić się w dowolny typ komórki kubka. Funkcja komórek podporowych nie jest dobrze poznana.

## Połączenie z nerwem
Kubek stoi na błonie podstawnej. Przez nią wnikają dośrodkowe (niosące sygnał ku mózgowi) włókna czuciowe i tworzą z komórkami zmysłowymi synapsy. Cząsteczki smakowe spotykają komórkę u góry, w porze, a sygnał wychodzi dołem, do włókien czuciowych.

## Szczegóły na kolokwium
Komórek zmysłowych jest ok. połowy, nie większość. Czas życia 7–10 dni dotyczy komórek zmysłowych. Macierzyste dzielą się wolno, leżą podstawnie i dają każdy typ. Włókna są czuciowe i przechodzą przez błonę podstawną. Synapsy powstają z komórkami zmysłowymi, nie podporowymi. Uwaga na liczby: 50–100 to komórki w jednym kubku, a ok. 250 to kubki na jednej brodawce okolonej.
""",
['50–100 komórek w kubku', 'Ok. połowa to komórki zmysłowe, życie 7–10 dni', 'Wolno dzielące się komórki macierzyste przy podstawie', 'Aksony czuciowe: synapsy z komórkami zmysłowymi'],
'318–320')

karta('smak', 'k-jezyk-smaki', 'Jak kubek rozpoznaje smaki',
'Smak słony i kwaśny powstaje przez przepływ jonów przez kanały jonowe, a słodki, gorzki i umami przez receptory sprzężone z białkiem G. Depolaryzacja komórki zmysłowej pobudza włókna czuciowe.',
"""
## Dwa sposoby
Kubki odróżniają co najmniej pięć kategorii smaku, a robią to dwiema drogami. Albo jony wpływają do komórki zmysłowej przez kanały w jej błonie, albo cząsteczka przyczepia się do receptora połączonego z białkiem G (białkiem przekazującym sygnał do wnętrza komórki).

## Przez kanały jonowe
Tak działają dwa smaki: słony, wywoływany przez jony sodu, i kwaśny, wywoływany przez jony wodorowe z kwasów. Tu pobudzeniem jest sam ruch jonów.

## Przez białko G
Tak działają trzy pozostałe: słodki, gorzki i umami (po japońsku „smaczny”). Tu cząsteczka wiąże się z receptorem na powierzchni komórki zmysłowej.

## Od receptora do mózgu
Po związaniu substancji komórka zmysłowa ulega depolaryzacji i pobudza włókna czuciowe. One niosą informację do mózgu, który ją przetwarza. Włókna czuciowe wchodzą do kubka od dołu, przez błonę podstawną. Pełne, świadome wrażenie smaku wymaga też węchu.

## Szczegóły na kolokwium
Kanały jonowe: słony i kwaśny. Białko G: słodki, gorzki i umami. Kwaśny to H+, słony to Na+. Jeśli odpowiedź przypisuje umami kanał jonowy, jest błędna. Efektem pobudzenia jest depolaryzacja komórki zmysłowej.
""",
['Słony i kwaśny: kanały jonowe', 'Słodki, gorzki, umami: receptory z białkiem G', 'Depolaryzacja pobudza włókna czuciowe', 'Świadomy smak wymaga też węchu'],
'320',
tab=[['Smak', 'Mechanizm'],
     ['Słony (Na+)', 'kanał jonowy'],
     ['Kwaśny (H+)', 'kanał jonowy'],
     ['Słodki', 'receptor z białkiem G'],
     ['Gorzki', 'receptor z białkiem G'],
     ['Umami', 'receptor z białkiem G']])

karta('zak', 'k-jezyk-zakazenia', 'Zakażenia ust: opryszczka, pleśniawki, naloty',
'Herpes simplex 1 daje pęcherzyki i nadżerki, wirus Epsteina-Barr białe naloty po bokach języka, a drożdżak Candida albicans pleśniawki na grzbiecie. Ryzyko rośnie przy słabej odporności.',
"""
## Trzy sprawcy
Przy zakażeniach w jamie ustnej warto zapamiętać trzy rzeczy: sprawcę, miejsce zmian i to, kto choruje. Układ odpornościowy jamy ustnej nie chroni przed wszystkimi zakażeniami, dlatego takie zmiany się zdarzają.

## Opryszczka
Herpes simplex 1 zabija zakażone komórki nabłonka. Powstają pęcherzyki surowicze (wypełnione wodnistym płynem) albo owrzodzenia na śluzówce ust lub skórze obok warg. Często bolą i występują w skupiskach. Zmiana w ustach nazywa się nadżerką, a na skórze wykwitem opryszczki. Wirus przebywa w miejscowych nerwach i przenosi się do nabłonka, gdy obrona słabnie: przy stresie, gorączce, chorobie lub urazie skóry.

## Naloty na języku
Białe naloty po bokach języka, czyli leukoplakię, może wywoływać wirus Epsteina-Barr. Pleśniawki to białe plamki na grzbiecie języka przypominające zsiadłe mleko. Odpowiada za nie grzyb, drożdżak Candida albicans. Zwykle chorują noworodki i osoby z niedoborami odporności.

## Szczegóły na kolokwium
Boki języka: wirus Epsteina-Barr. Grzbiet języka: Candida, a więc grzyb, nie wirus. Nadżerka to zmiana w ustach, wykwit opryszczki na skórze. Herpes simplex 1 czeka w nerwach i ujawnia się przy osłabionej odporności.
""",
['HSV-1: pęcherzyki, nadżerki, wykwit na skórze', 'Ujawnia się przy osłabieniu odporności, z nerwów do nabłonka', 'Epstein-Barr: naloty po bokach języka', 'Candida albicans: pleśniawki na grzbiecie, noworodki i niedobory odporności'],
'317, 321',
tab=[['Sprawca', 'Zmiana', 'Miejsce'],
     ['Herpes simplex 1', 'pęcherzyki, nadżerki', 'usta i skóra przy wargach'],
     ['Epstein-Barr', 'białe naloty (leukoplakia)', 'boki języka'],
     ['Candida albicans', 'pleśniawki', 'grzbiet języka']])

karta('migd', 'k-gardlo-migdalek-jezykowy', 'Korzeń języka, migdałek językowy i angina',
'Tylną jedną trzecią języka, czyli korzeń, zajmują duże migdałki językowe, oddzielone od części z brodawkami bruzdą graniczną w kształcie V. Zapalenie gardła i migdałków często wywołuje paciorkowiec.',
"""
## Podział języka
Górną powierzchnię języka dzieli się na dwie części. Przednie dwie trzecie noszą brodawki, a tylna jedna trzecia, korzeń, ma duże migdałki językowe. Granicą jest bruzda graniczna: zagłębienie w kształcie litery V. Tuż przed nią stoi rząd brodawek okolonych.

## Otoczenie
Gardło za korzeniem języka wyściela ta sama odmiana śluzówki co policzki, czyli wyściełająca, z nabłonkiem głównie nierogowaciejącym. Pod nią leży gruba podśluzówka z małymi gruczołami ślinowymi, a ich wydzielina zwilża śluzówkę i obecną w niej tkankę chłonną. Brodawek na korzeniu nie znajdziesz: rozpoznasz go po dużych migdałkach językowych.

## Angina
Układ odpornościowy jamy ustnej nie zatrzyma wszystkich zakażeń. Zapalenie gardła i zapalenie migdałków często powoduje bakteria Streptococcus pyogenes, czyli paciorkowiec ropny (beta-hemolizujący).

## Szczegóły na kolokwium
Migdałki językowe: tylna jedna trzecia, a brodawki przednie dwie trzecie. Bruzda graniczna ma kształt V i oddziela jedne od drugich. Częsty sprawca anginy to Streptococcus pyogenes, bakteria, a nie wirus. Migdałek językowy leży na korzeniu, a nie po bokach języka, gdzie spotyka się naloty związane z wirusem Epsteina-Barr.
""",
['Korzeń: tylna 1/3 języka z migdałkami', 'Bruzda graniczna w kształcie V', 'Gardło: śluzówka wyściełająca', 'Angina często od Streptococcus pyogenes'],
'317–318, 321')

# ------------------------------------------------------------------ zęby
karta('szkl', 'k-zab-szkliwo', 'Szkliwo: skład i fluor',
'Szkliwo to bezkomórkowa okrywa korony: 96% hydroksyapatytu wapnia, 2–3% składników organicznych, bardzo mało białek i zero kolagenu. Jony fluorkowe wbudowane w kryształy zwiększają odporność na kwasy.',
"""
## Gdzie leży
Szkliwo pokrywa koronę zęba, a według podsumowania rozdziału także szyjkę. Jest bezkomórkowe i bardzo twarde. Korzenie mają inną okrywę, cement, i to przy szyjce obie się spotykają. Obie okrywy różnią się też tym, że w cemencie żyją komórki, a w szkliwie ich nie ma.

## Skład
Aż 96% masy szkliwa to hydroksyapatyt wapnia, a podobnego minerału jest w zębinie znacznie mniej, bo 70%. Składniki organiczne to zaledwie 2–3%, przy czym białek jest bardzo niewiele, a włókien kolagenowych nie ma w ogóle. Jest też najtwardszym materiałem w ludzkim ciele, twardszym od zębiny i kości.

## Fluor i kwasy
Kryształy hydroksyapatytu mogą wbudować w siebie lub przyłączyć na powierzchni inne jony, np. fluorki. Powstały fluoroapatyt trudniej rozpuszcza się w kwasach, które wytwarzają drobnoustroje. Z tego powodu fluor dodaje się do past oraz do wody pitnej.

## Szczegóły na kolokwium
96% i 2–3% dotyczą szkliwa. Zębina ma tylko 70% minerału. Kolagen typu I jest w zębinie, w szkliwie nie ma żadnego. Fluoroapatyt zwiększa odporność na kwasy, nie zmniejsza jej. Kwasy te pochodzą z przemiany materii drobnoustrojów.
""",
['96% hydroksyapatytu wapnia', '2–3% składników organicznych, bez kolagenu', 'Bezkomórkowe, najtwardsze', 'Fluorki: większa odporność na kwasy'],
'320–321, 348',
tab=[['Cecha', 'Szkliwo', 'Zębina'],
     ['Hydroksyapatyt', '96%', '70%'],
     ['Kolagen', 'brak', 'typu I']])

karta('slup', 'k-zab-slupki', 'Pryzmaty szkliwne',
'Szkliwo składa się z ciasno zazębionych kolumn, pryzmatów, biegnących przez całą jego grubość. Otacza je szkliwo bezpostaciowe, a każdy jest dziełem jednego ameloblastu. Równoległy układ daje twardość.',
"""
## Jedna kolumna
Pryzmaty, nazywane też słupkami szkliwnymi, to jednolite, wzajemnie zazębione kolumny. Każdy ma ok. 5 µm średnicy i średnio 2 mm długości, bo ciągnie się przez całą warstwę szkliwa. Wokół każdego leży cieńsza warstwa szkliwa bezpostaciowego, czyli bez budowy pryzmatycznej.

## Jak są ułożone
Leżą obok siebie równolegle i ciasno, ponieważ sąsiednie słupki uciskają się nawzajem. Ten porządek ma zasadnicze znaczenie dla twardości szkliwa oraz dla wytrzymałości pod mocnym naciskiem żucia.

## Skąd się biorą
Każdy pryzmat to produkt jednego ameloblastu. W gotowym szkliwie nie ma już żadnych wypustek komórek, które by po nich zostały.

## Na preparacie
Ząb przed krojeniem na mikrotomie trzeba odwapnić. Ponieważ szkliwo to prawie sam minerał, w tym procesie znika w całości. Na zwykłym skrawku nie zobaczysz więc ani jednego pryzmatu. Pryzmaty można więc oglądać jedynie na zębie, którego nie odwapniono.

## Szczegóły na kolokwium
Pryzmat: przez całą grubość szkliwa. Otoczka: szkliwo bezpostaciowe. Jeden ameloblast – jeden pryzmat. Brak wypustek komórkowych. Odwapnienie usuwa całe szkliwo, więc na zwykłym skrawku po nim zostaje pusto.
""",
['Kolumny przez całą grubość', 'Otoczka szkliwa bezpostaciowego', 'Jeden pryzmat na jeden ameloblast', 'Równoległy układ: twardość i odporność', 'Po odwapnieniu szkliwo znika'],
'321, 323')

karta('amel', 'k-zab-ameloblasty', 'Ameloblasty i amelogenina',
'Ameloblasty to wysokie, walcowate komórki zawiązka, które wydzielają macierz pryzmatów szkliwa. Wzrostem kryształów kieruje małe białko amelogenina (20 kD). Przy wyrzynaniu zęba warstwa tych komórek ginie.',
"""
## Kim są
Ameloblasty należą do wyspecjalizowanego nabłonka zawiązka, w stadium narządu szkliwotwórczego. Są wysokie, walcowate i spolaryzowane (mają różne bieguny). Łączą się w jedną warstwę, której podstawę otacza tkanka łączna. Są komórkami nabłonkowymi z linii ektodermalnej. Na początku ich szczyty stykają się z zębiną, a po drugiej stronie, od zewnątrz, mają tkankę łączną.

## Jak budują
Ze szczytu każdej komórki wychodzi wypustka Tomesa wypełniona ziarnistościami z białkami macierzy szkliwa. Kolagenu w tej macierzy nie ma, są za to białka, przede wszystkim amelogenina. Jest ona głównym białkiem strukturalnym rozwijającego się szkliwa i kieruje wzrostem kryształów hydroksyapatytu, które wydłużają pryzmaty. Białka te szybko zapoczątkowują powstawanie hydroksyapatytu, a z niego zbudowane jest prawie całe szkliwo.

## Koniec pracy
Przy wyrzynaniu zęba warstwa ameloblastów wokół korony zostaje całkowicie utracona, więc w dorosłym zębie ich nie ma i nowe szkliwo nie powstaje.

## Szczegóły na kolokwium
Amelogenina: małe białko o masie ok. 20 kD. Macierz szkliwa nie zawiera kolagenu, macierz zębiny tak. Ziarnistości z białkami są w wypustce ameloblastu nazywanej wypustką Tomesa. Ameloblast to komórka nabłonkowa, a nie mezenchymalna. Po wyrznięciu nie dokłada już szkliwa.
""",
['Wysokie, spolaryzowane komórki narządu szkliwotwórczego', 'Wypustka Tomesa z ziarnistościami', 'Macierz bez kolagenu', 'Amelogenina 20 kD kieruje kryształami', 'Giną przy wyrzynaniu zęba'],
'321, 323, 348')

karta('dzw', 'k-zab-rozwoj-dzwon', 'Zawiązki zębów: od nabłonka do wyrzynania',
'W jamie ustnej powstają 52 zawiązki: 20 mlecznych i 32 stałych. Ząb zaczyna się od nabłonka wrastającego w mezenchymę jako dzwon, a zawiązki stałych czekają w tym stadium do ok. 6. roku życia.',
"""
## Start
Proces zaczyna się w życiu zarodkowym. Nabłonek z ektodermy wyściełający jamę ustną wpukla się w leżącą głębiej mezenchymę rozwijających się szczęk. Dzieje się to w kolejnych punktach, gdzie mają wyrosnąć zęby, i tam komórki nabłonka mocno się mnożą.

## Dzwon
Komórki organizują się w narząd szkliwotwórczy, o kształcie dzwonu lub kieliszka na nóżce. Nóżką jest listewka zębowa, z początku połączona z nabłonkiem jamy ustnej. Najgłębsza warstwa komórek dzwonu daje ameloblasty, a mezenchyma we wklęsłości to brodawka zębowa. Są w niej komórki grzebienia nerwowego, które stają się odontoblastami i stykają się ze szczytami ameloblastów.

## Dwa komplety
Zawiązków jest 52: 20 dla zębów mlecznych i 32 dla stałych. Dwadzieścia zębów stałych zastępuje mleczne, a dwanaście trzonowców nie ma mlecznych poprzedników. Mleczne kończą rozwój i zaczynają się wyrzynać ok. 6. miesiąca. Rozwój stałych staje na etapie dzwonu i rusza ok. 6. roku życia, gdy mleczne wypadają.

## Szczegóły na kolokwium
52 to liczba zawiązków, nie zębów. 20 i 32: mleczne i stałe. Ok. 6 miesięcy to mleczne, ok. 6 lat to stałe. Na etapie dzwonu zatrzymują się zawiązki stałych, nie mlecznych. Tylko 20 stałych ma poprzedników.
""",
['52 zawiązki: 20 mlecznych i 32 stałych', 'Nabłonek ektodermalny tworzy dzwon na listewce', 'Mleczne od ok. 6. miesiąca, stałe od ok. 6. roku', 'Stałe czekają w stadium dzwonu', '12 trzonowców bez mlecznych poprzedników'],
'320–321, 324')

karta('warstw', 'k-zab-rozwoj-warstwy', 'Zębina i szkliwo rosną od siebie',
'Odontoblasty zaczynają wydzielać prezębinę i odsuwają się od ameloblastów. Kontakt z zębiną uruchamia pryzmat szkliwa. Szkliwo powstaje tylko do wyrznięcia, a zębina także po nim.',
"""
## Kolejność zdarzeń
W zawiązku naprzeciw siebie leżą dwie warstwy komórek, ameloblasty i odontoblasty, zwrócone do siebie szczytami. Pierwsze ruszają odontoblasty: wydzielają prezębinę, przez co obie warstwy się rozsuwają. Dopiero kiedy ameloblast zetknie się z zębiną, rozpoczyna wydzielanie swojego pryzmatu szkliwa.

## Scalanie pryzmatów
Między słupkami szkliwa jest substancja międzypryzmatyczna. Wapnieje znacznie wolniej niż pryzmaty, ale ostatecznie spaja je w jedną, bardzo mocną, litą całość. Sama świeżo wydzielona macierz szkliwa mineralizuje się przy tym bardzo szybko.

## Jak długo trwa
Szkliwo przybywa tylko do momentu tuż przed wyrznięciem zęba. Zębina powstaje dalej, także po wyrznięciu, aż ząb w pełni się ukształtuje, a nawet u dorosłego odontoblasty dokładają jeszcze prezębinę. W gotowym zębie można więc liczyć na nowe porcje zębiny, ale nie szkliwa.

## Szczegóły na kolokwium
Pierwsza powstaje prezębina, potem szkliwo, nie odwrotnie. Sygnałem dla ameloblastu jest kontakt z zębiną, a nie z miazgą. Komórki obu warstw odsuwają się od siebie, gdy przybywa tkanek. Substancja międzypryzmatyczna wapnieje wolniej, a nie szybciej. Do wyrznięcia: szkliwo. Po wyrznięciu jeszcze: zębina.
""",
['Odontoblasty zaczynają: prezębina', 'Kontakt z zębiną uruchamia pryzmat', 'Substancja międzypryzmatyczna wapnieje wolniej', 'Szkliwo tylko do wyrznięcia, zębina także później'],
'321, 324')

karta('poch', 'k-zab-pochodzenie', 'Kto od kogo pochodzi w zębie',
'Ameloblasty są z ektodermy, odontoblasty z czaszkowego grzebienia nerwowego, a większość tkanek miazgi z mezodermy. Cement i inne tkanki przyzębia daje mezenchyma wokół narządu szkliwotwórczego.',
"""
## Trzy źródła
Ząb powstaje dzięki trzem różnym źródłom komórek. Linia ameloblastów zaczyna się w ektodermie, która u zarodka wyściela usta. Odontoblasty wywodzą się z grzebienia nerwowego (jego części czaszkowej), skąd ich komórki wyjściowe przywędrowały w to miejsce. Większość tkanek miazgi pochodzi z mezodermy.

## Otoczenie zawiązka
Z mezenchymy przylegającej do narządu szkliwotwórczego rodzą się komórki cementu i pozostałe tkanki przyzębia, czyli aparatu mocującego ząb. Są to m.in. więzadło ozębnej, kość zębodołu i dziąsło. Komórki brodawki, które stykają się z ameloblastami, to właśnie odontoblasty. Brodawka zęba, czyli mezenchyma we wnętrzu dzwonu, przekształci się w miazgę.

## Kto przetrwa
Los obu komórek budujących twarde tkanki jest różny. Odontoblasty nie opuszczają miazgi do końca życia. Ich wypustki sięgają w zębinę i dostarczają czynników utrzymujących ją przy życiu. Ameloblasty po wyrznięciu zęba znikają, więc szkliwo nie może się odbudować z ich udziałem.

## Szczegóły na kolokwium
Ektoderma: ameloblasty. Grzebień nerwowy: odontoblasty, nie ameloblasty. Mezoderma: większość miazgi. Mezenchyma wokół dzwonu: cement. Brodawka zębowa staje się miazgą, a nie cementem. Po wyrznięciu żyją odontoblasty. Ameloblastów już wtedy nie ma.
""",
['Ameloblasty: ektoderma', 'Odontoblasty: grzebień nerwowy', 'Miazga: głównie mezoderma', 'Cement: mezenchyma wokół dzwonu', 'Odontoblasty żyją całe życie, ameloblasty giną'],
'321, 324')

karta('szcz', 'k-zab-szczelina', 'Dziąsło, szczelina i choroby przyzębia',
'Nabłonek dziąsła mocno trzyma się okostnej. Między nim a szkliwem jest szczelina do 3 mm, z nabłonkiem łączącym przytwierdzonym hemidesmosomami. Głębokość szczeliny wskazuje ryzyko chorób przyzębia.',
"""
## Dziąsło
Pokrywa je nabłonek wielowarstwowy płaski, który silnie trzyma się okostnej obu szczęk. Od strony jamy ustnej ulega rogowaceniu, a od strony szczeliny dziąsłowej nie. Dziąsło jest częścią przyzębia, czyli zespołu tkanek utrzymujących ząb.

## Szczelina i nabłonek łączący
Między szkliwem a dziąsłem zostaje rowek do 3 mm głęboki, otaczający szyjkę zęba. Mniej więcej na tej wysokości szkliwo spotyka się z cementem. Wyspecjalizowany odcinek jego nabłonka, nabłonek łączący, przytwierdza się do szkliwa przez zredukowany nabłonek szkliwa lub oszkliwie (cienką błonkę na szkliwie). Komórki trzymają się grubej błony podstawnej licznymi hemidesmosomami (połączeniami komórki z podłożem).

## Choroby
Zapalenie dziąseł ogranicza się do dziąsła. Zapalenie przyzębia sięga głębiej. Zwykle oba powodują bakterie przy słabej higienie jamy ustnej. Gdy zapalenie przyzębia trwa długo, więzadła ozębnej słabną, a zęby mogą zacząć się chwiać. Dlatego podczas badania mierzy się głębokość szczeliny.

## Szczegóły na kolokwium
Rogowacenie tylko od strony jamy ustnej. Łączenie z zębem przez hemidesmosomy. Szczelina ma do 3 mm. Głębsze uszkodzenia to zapalenie przyzębia, płytsze to zapalenie dziąseł.
""",
['Nabłonek przytwierdzony do okostnej', 'Szczelina do 3 mm wokół szyjki', 'Nabłonek łączący i hemidesmosomy', 'Głębokość szczeliny: wskaźnik chorób', 'Przewlekłe zapalenie rozchwiewa zęby'],
'321, 325')

karta('cem', 'k-zab-cement', 'Cement i przyzębie',
'Przyzębie utrzymuje ząb w kości i obejmuje cement, więzadło ozębnej, kość wyrostka zębodołowego i dziąsło. Cement przypomina kość, ale nie ma naczyń i jest najgrubszy przy wierzchołku korzenia.',
"""
## Przyzębie
Ząb trzyma się w szczęce lub żuchwie dzięki zespołowi tkanek: cementowi, więzadłu ozębnej, kości wyrostka zębodołowego i dziąsłu. Uwaga na słowo „ozębna”: w tekście oznacza więzadło, a podpis ryciny 15-11 i podsumowanie rozszerzają je na więcej tkanek.

## Cement
Pokrywa zębinę korzenia, a na wysokości szyjki spotyka się ze szkliwem. Na korzeniu leży jako cienki płaszcz, a budową przypomina kość, choć naczyń w nim nie ma. Najgrubszy jest wokół wierzchołka korzenia. Wydzielają go duże, wydłużone cementoblasty, a w jamkach cementu siedzą cementocyty. Mają wypustki w kanalikach, zwłaszcza te leżące blisko powierzchni.

## Przebudowa
Cement jest stabilniejszy od kości, lecz i tak powoli się przebudowuje. Cementocyty regulują stan macierzy dokoła i reagują na naprężenia, gdy ząb jest obciążony. Przebudową zajmują się więc komórki, które same w cemencie siedzą.

## Szczegóły na kolokwium
Cement: jak kość, ale bez naczyń krwionośnych. Najgrubszy przy wierzchołku, nie przy szyjce. Cementoblasty wytwarzają, cementocyty utrzymują i przebudowują. Ze szkliwem cement łączy się przy szyjce. Kość ma osteocyty, a cement cementocyty.
""",
['Cement, więzadło, kość zębodołu, dziąsło', 'Cement pokrywa korzeń, podobny do kości, bez naczyń', 'Najgrubszy przy wierzchołku', 'Cementocyty przebudowują i czują obciążenie', 'Cementoblasty wydzielają cement'],
'320, 324–325, 348')

karta('ozeb', 'k-zab-ozebna', 'Więzadło ozębnej i kość zębodołu',
'Więzadło ozębnej to włóknista tkanka łączna z włóknami Sharpeya łączącymi cement z kością zębodołu. Inaczej niż typowe więzadło jest bogata w komórki, naczynia i nerwy.',
"""
## Włókna
Między cementem a ścianą zębodołu leży tkanka łączna włóknista. Biegną w niej pęczki kolagenu, włókna Sharpeya, które jednym końcem wchodzą w cement, a drugim w kość. Tak mocują ząb.

## Nie jak zwykłe więzadło
Więzadło ozębnej ma dużo komórek, naczyń krwionośnych i nerwów. Dlatego nie tylko przytrzymuje ząb, ale też go odżywia i pełni funkcje czuciowe. Pozwala mu na niewielki ruch w zębodole i chroni wyrostki zębodołowe przed powtarzającym się naciskiem żucia. Dlatego osłabienie tych włókien przy przewlekłym zapaleniu przyzębia może rozchwiać ząb. Ma grubość 150–350 µm, prawie jednakową wzdłuż korzenia, która z wiekiem maleje.

## Kość zębodołu
Nie ma typowej budowy dojrzałej kości blaszkowatej. Osteoblasty i osteocyty cały czas odnawiają jej macierz. Więzadło otacza tę kość i pełni rolę jej okostnej, a kolagen z więzadła wnika w kość i wiąże ją z cementem.

## Szczegóły na kolokwium
Więzadło jest bogatokomórkowe i ukrwione, inaczej niż typowe. Sharpey: cement z kością. Kość zębodołu nie jest typową blaszkowatą. Z wiekiem więzadło cienieje, nie grubieje.
""",
['Włókna Sharpeya: cement–kość', 'Bogatokomórkowe, unaczynione i unerwione', 'Mocuje, odżywia, czuje, pozwala na lekki ruch', 'Kość zębodołu nieblaszkowata, stale przebudowywana', 'Więzadło jako okostna'],
'321, 324–325')

karta('miaz', 'k-zab-miazga', 'Miazga i kanał korzenia',
'Miazga to głównie mezenchymalna tkanka łączna luźna w komorze zęba: dużo istoty podstawowej, cienki kolagen, fibroblasty i komórki macierzyste. Naczynia i nerwy przechodzą przez otwór wierzchołkowy.',
"""
## Gdzie leży
Wewnątrz zęba jest komora otoczona zębiną. W każdym korzeniu zwęża się ona w kanał korzenia, który kończy się otworem wierzchołkowym. Jest to po prostu zwężone przedłużenie komory, po jednym w każdym korzeniu. Otwór leży na końcu korzenia, najdalej od korony. Przez ten otwór wchodzą i wychodzą naczynia krwionośne, naczynia limfatyczne i włókna nerwowe.

## Z czego się składa
Przede wszystkim to luźna tkanka łączna o charakterze mezenchymalnym. Zawiera obfitą istotę podstawową (bezpostaciowy wypełniacz między włóknami) i tylko cienkie włókna kolagenowe. Żyją w niej fibroblasty oraz mezenchymalne komórki macierzyste. Jest też bardzo dobrze unaczyniona i unerwiona.

## Obwód miazgi
Przy ścianie komory leżą odontoblasty, wysokie komórki, których wypustki wchodzą w zębinę. Siedzą w miazdze przez całe życie i pomagają utrzymać zębinę jako żywą tkankę.

## Szczegóły na kolokwium
Tkanka łączna luźna, nie zbita. Kolagen cienki, istoty podstawowej dużo. W komorze są też komórki macierzyste. Droga naczyń i nerwów prowadzi przez otwór wierzchołkowy. Komórki macierzyste miazgi są komórkami mezenchymalnymi. Komora i kanał to jeden układ przestrzeni.
""",
['Głównie mezenchymalna tkanka łączna luźna', 'Istota podstawowa, cienki kolagen', 'Fibroblasty i mezenchymalne komórki macierzyste', 'Naczynia i nerwy przez otwór wierzchołkowy'],
'320–321')

karta('odon', 'k-zab-odontoblasty', 'Odontoblasty na całe życie',
'Odontoblasty to wysokie, spolaryzowane komórki wyściełające komorę zęba. Tworzą warstwę bez błony podstawnej, wydzielają kolagenową prezębinę tylko szczytami przez całe życie i potrafią ją dokładać przy uszkodzeniu.',
"""
## Kim są
Wyściełają komorę zęba od strony miazgi. Są wysokie i spolaryzowane (mają dwa różne bieguny). Ich ciała leżą przy ścianie komory, a wypustki wchodzą w zębinę. Specjalizują się w produkcji kolagenu i glikozaminoglikanów.

## Warstwa bez błony podstawnej
Połączenia międzykomórkowe spinają je w zwartą warstwę, która nie ma błony podstawnej. Na powierzchnię zębiny wydzielają bogatą w kolagen macierz, prezębinę, i robią to wyłącznie od swoich szczytowych końców.

## Przez całe życie
Po ukształtowaniu zęba nie znikają. Także u dorosłego dokładają prezębinę, przez co komora zęba powoli się zmniejsza. Gdy ząb zostanie uszkodzony, pobudza je to do naprawy zębiny. Prezębina, którą dokładają, z czasem staje się zębiną. Ich wypustki pozostają w kanalikach zębiny i tam utrzymują jej macierz.

## Szczegóły na kolokwium
Brak błony podstawnej pod warstwą odontoblastów. Wydzielanie tylko ze szczytu. Warstwę spinają połączenia między komórkami. Dorosły ząb ma odontoblasty, ameloblastów już nie. Z wiekiem komora maleje, nie rośnie. Naprawa dotyczy zębiny, nie szkliwa. Komórki te pochodzą z grzebienia nerwowego, o czym mówi karta o pochodzeniu.
""",
['Wysokie, spolaryzowane, wyściełają komorę', 'Kolagen i glikozaminoglikany', 'Brak błony podstawnej, wydzielają ze szczytów', 'Prezębina przez całe życie, komora maleje', 'Naprawiają uszkodzoną zębinę'],
'321–322')

karta('zebi', 'k-zab-zebina', 'Prezębina i mineralizacja zębiny',
'Zębina jest twardsza od kości i w 70% to hydroksyapatyt, a macierz organiczną stanowią kolagen typu I i proteoglikany. Świeża prezębina mineralizuje się mniej więcej po dniu.',
"""
## Czym jest
Zębina to uwapniona tkanka, twardsza od kości. Hydroksyapatyt stanowi w niej 70%. Organiczna część macierzy to kolagen typu I i proteoglikany, wydzielane przez szczytowe części oraz wypustki odontoblastów. Macierz wydzielają więc nie tylko ciała komórek, ale też ich długie ramiona w zębinie.

## Od prezębiny do zębiny
Najpierw powstaje prezębina, czyli macierz bogata w kolagen, ale jeszcze nieuwapniona. Jej mineralizacja korzysta z pęcherzyków macierzy, podobnie jak w osteoidzie (niezwapniałej macierzy kości) podczas kościotworzenia. Po około dniu od wydzielenia tworzą się w niej kryształy hydroksyapatytu i staje się zębiną.

## Gdzie co leży
Prezębina przylega do warstwy odontoblastów, a zębina dojrzała leży dalej od nich. Na przekroju widać więc kolejno komórki, pas świeżej macierzy i zmineralizowaną zębinę.

## Szczegóły na kolokwium
70% hydroksyapatytu to zębina, 96% to szkliwo. Twardsze od zębiny jest tylko szkliwo. Kolagen w zębinie jest typu I. Prezębina to macierz jeszcze nieuwapniona. Mineralizacja wymaga pęcherzyków macierzy i rusza mniej więcej po dobie. Wydzielają ją szczytowe części odontoblastów i ich wypustki.
""",
['Twardsza od kości, 70% hydroksyapatytu', 'Kolagen typu I i proteoglikany', 'Pęcherzyki macierzy jak w osteoidzie', 'Prezębina mineralizuje po ok. dniu'],
'321–322',
tab=[['Cecha', 'Zębina', 'Szkliwo'],
     ['Hydroksyapatyt', '70%', '96%'],
     ['Kolagen', 'typu I', 'brak'],
     ['Komórki budujące', 'odontoblasty', 'ameloblasty']])

karta('wyp', 'k-zab-wypustki', 'Kanaliki zębinowe i włókna Tomesa',
'Długie wypustki odontoblastów, włókna Tomesa, leżą w kanalikach biegnących przez całą grubość zębiny. Wydłużają się, gdy zębina grubieje, rozgałęziają się bocznie i utrzymują jej macierz.',
"""
## Układ
Od wierzchołka każdego odontoblastu odchodzi jedna długa wypustka, włókno Tomesa. Leży w kanaliku zębinowym, który bez przerwy przebiega przez całą grubość zębiny. W kanaliku oprócz wypustki jest płyn. W mikroskopie elektronowym wokół niej widać właśnie przestrzeń wypełnioną płynem.

## Jak rośnie
Wypustka tworzy się, gdy odontoblast zaczyna wydzielać prezębinę, a nowa macierz od razu ją otacza. W miarę przybywania zębiny wypustka się wydłuża. Wzdłuż przebiegu puszcza cienkie odgałęzienia, które wnikają w drobne boczne rozgałęzienia kanalika.

## Po co
Wypustki pełnią ważną rolę w utrzymaniu macierzy zębiny. Komórki, z których wychodzą, zostają w miazdze, więc w twardej tkance znajdują się tylko ich długie ramiona. Te ramiona łączą okolice komory z całą grubością zębiny, aż po granicę ze szkliwem, a płyn wokół nich bierze udział w odczuwaniu bólu.

## Szczegóły na kolokwium
Wypustka należy do odontoblastu. Nazwisko Tomesa nosi też szczytowa wypustka ameloblastu z białkami szkliwa, więc czytaj, o której mowa. Kanalik przechodzi przez całą zębinę. Komórka nie jest w kanaliku, tylko przy ścianie komory.
""",
['Włókna Tomesa w kanalikach', 'Przez całą grubość zębiny', 'Wydłużają się z zębiną, boczne gałązki', 'Utrzymują macierz zębiny', 'Kanalik wypełniony płynem'],
'321–323')

karta('czuc', 'k-zab-czucie', 'Ból zęba: płyn w kanalikach',
'Niemielinowe włókna z miazgi wnikają w kanaliki przy komorze wzdłuż wypustek odontoblastów. Bodźce takie jak zimno, ciepło czy kwas działają na płyn w kanaliku, a ten pobudza włókna.',
"""
## Co boli
Zęby reagują na zimno, ciepło i kwaśne pH. Każdy z tych bodźców może dawać jedno wrażenie: ból.

## Droga bodźca
Miazga jest silnie unerwiona. Włókna niemielinowe (bez osłonki mielinowej) wchodzą do kanalików zębiny, towarzysząc wypustkom odontoblastów tuż przy komorze zęba. Kanaliki biegną przez całą grubość zębiny, od komory aż pod szkliwo, i mają w sobie wypustki zanurzone w płynie. Bodziec może działać na płyn, który wypełnia kanalik, a przez to pobudzać włókna nerwowe. Sygnał odbieramy jako ból w zębie.

## Z bliska
Przekrój poprzeczny wypustki tuż przy prezębinie pokazuje, że bezmielinowe włókno z miazgi leży tuż przy niej. Włókna reagują na różne bodźce, także na niską temperaturę, która dociera do nich przez kanaliki. Włókno i wypustka leżą obok siebie w tym samym kanaliku.

## Szczegóły na kolokwium
Włókna są niemielinowe, nie zmielinizowane. Idą z miazgi, w pobliżu komory, wzdłuż wypustek. Pośrednikiem między bodźcem a nerwem jest płyn wewnątrzkanalikowy. Różne bodźce, jeden rodzaj odczucia: ból. Miazga, z której idą, jest bardzo dobrze unerwiona.
""",
['Zimno, ciepło, kwas: ból', 'Niemielinowe włókna z miazgi w kanalikach przy komorze', 'Bodziec działa na płyn w kanaliku', 'Włókno tuż przy wypustce'],
'321, 323')

# ------------------------------------------------------------------ ściana przewodu
karta('sluz', 'k-ogol-sluzowka', 'Śluzówka i podśluzówka: granica',
'Śluzówka to nabłonek, luźna blaszka właściwa i blaszka mięśniowa. Pod tym cienkim mięśniem zaczyna się podśluzówka: gęstsza, z większymi naczyniami, splotem Meissnera, gruczołami i tkanką chłonną.',
"""
## Gdzie biegnie granica
Licząc od światła: nabłonek, pod nim blaszka właściwa, dalej cienka blaszka mięśniowa błony śluzowej. Wszystko do niej włącznie tworzy śluzówkę. To, co leży głębiej, to już podśluzówka.

## Blaszka właściwa
Jest to tkanka łączna luźna bogata w naczynia krwionośne i chłonne. Mieszkają w niej limfocyty i gładkie komórki mięśniowe (miocyty), a często są też małe gruczoły.

## Blaszka mięśniowa
To cienka warstwa mięśni gładkich. Oddziela śluzówkę od podśluzówki i pozwala błonie śluzowej wykonywać miejscowe ruchy.

## Podśluzówka
Włókna tkanki łącznej są tu ułożone gęściej. Biegną w niej większe naczynia krwionośne i chłonne oraz leży splot Meissnera, należący do układu autonomicznego. Ma też gruczoły i sporo tkanki chłonnej. Splot Meissnera i splot w błonie mięśniowej razem tworzą jelitowy układ nerwowy.

## Szczegóły na kolokwium
Luźna: blaszka właściwa; gęstsza: podśluzówka. Większe naczynia: podśluzówka. Meissner: podśluzówka. Blaszka mięśniowa należy do śluzówki, nie do błony mięśniowej. Daje śluzówce możliwość miejscowych ruchów. Gruczoły i limfocyty mogą być po obu stronach granicy. Naczynia są w obu warstwach, większe w podśluzówce.
""",
['Śluzówka: nabłonek, blaszka właściwa, blaszka mięśniowa', 'Blaszka właściwa: luźna, naczynia, limfocyty, miocyty', 'Blaszka mięśniowa: ruch lokalny', 'Podśluzówka: gęstsza, większe naczynia, Meissner', 'Podśluzówka: gruczoły i tkanka chłonna'],
'314, 316',
tab=[['Cecha', 'Blaszka właściwa', 'Podśluzówka'],
     ['Tkanka łączna', 'luźna', 'gęstsza'],
     ['Naczynia', 'krwionośne i chłonne', 'większe'],
     ['Splot Meissnera', 'nie', 'tak']])

karta('splot', 'k-ogol-uklad-jelitowy', 'Sploty Auerbacha i Meissnera',
'Sploty Meissnera w podśluzówce i Auerbacha między warstwami błony mięśniowej składają się łącznie na jelitowy układ nerwowy. To sploty błony mięśniowej wytwarzają i zgrywają skurcze, które mieszają i pchają treść.',
"""
## Gdzie leżą
Błona mięśniowa to mięśnie gładkie w co najmniej dwóch warstwach: wewnętrznej, okrężnej, i zewnętrznej, podłużnej. Między nimi jest tkanka łączna z naczyniami krwionośnymi i limfatycznymi. W niej leży splot Auerbacha, czyli splot błony mięśniowej. Splot Meissnera znajdziesz wyżej, w podśluzówce.

## Z czego się składa
Splot mięśniowy to skupiska bardzo wielu neuronów autonomicznych. Łączą się z nimi włókna przedzwojowe i zazwojowe, czyli nerwy sprzed zwoju i zza zwoju. Oba sploty razem to jelitowy układ nerwowy.

## Co robi
To sploty w błonie mięśniowej generują i zgrywają skurcze, dzięki którym treść jest mieszana i pchana dalej. Brak lub uszkodzenie splotów, jak w chorobie Hirschsprunga czy Chagasa, zaburza więc ruchy przewodu. Splot Meissnera, leżący płyciej, również należy do unerwienia autonomicznego.

## Szczegóły na kolokwium
Auerbach: między warstwami mięśni, steruje skurczami. Meissner: podśluzówka. Jelitowy układ nerwowy to oba sploty, nie sam Auerbacha. Naczynia biegną w tej samej tkance łącznej co splot mięśniowy. Włókna docierające do neuronów są przed- i zazwojowe. Sploty mają bogate unerwienie autonomiczne.
""",
['Meissner w podśluzówce, Auerbach w błonie mięśniowej', 'Skupiska neuronów, włókna przed- i zazwojowe', 'Razem: jelitowy układ nerwowy', 'Skurcze sterowane ze splotów błony mięśniowej'],
'314–315',
tab=[['Cecha', 'Auerbacha', 'Meissnera'],
     ['Gdzie', 'błona mięśniowa, między warstwami', 'podśluzówka'],
     ['Inna nazwa', 'splot błony mięśniowej', 'splot błony podśluzowej'],
     ['Układ', 'autonomiczny', 'autonomiczny']])

karta('suro', 'k-ogol-surowicza', 'Błona surowicza, krezka i przydanka',
'Surowicza to luźna tkanka łączna pokryta mezotelium, zewnętrzna warstwa przewodu w jamie brzusznej. Przechodzi w krezkę i otrzewną ścienną. Przełyk, zrośnięty z otoczeniem, ma grubą przydankę.',
"""
## Błona surowicza
To cienka warstwa tkanki łącznej luźnej z dużą ilością naczyń krwionośnych i limfatycznych oraz tłuszczu. Od zewnątrz przykrywa ją nabłonek surowiczy (mezotelium): jednowarstwowy płaski, pochodzący z mezodermy. W jamie brzusznej jest najbardziej zewnętrzną warstwą przewodu.

## Krezka
To duży fałd tkanki tłuszczowej, z obu stron pokryty nabłonkiem surowiczym. Surowicza jelita cienkiego i grubego przechodzi bez przerwy w części krezki. Krezka zawiesza jelita i mocuje je do tylnej ściany brzucha. Przy ścianie przechodzi w otrzewną ścienną, która wyściela ściany jamy brzusznej. Przełyk takiego zawieszenia nie ma, bo łączy się bezpośrednio z tym, co go otacza.

## Przydanka
Przełyk nie wisi swobodnie w klatce piersiowej, tylko łączy się bezpośrednio z sąsiadami. Zamiast surowiczej ma więc grubą przydankę, czyli tkankę łączną, która płynnie przechodzi w otaczające tkanki.

## Szczegóły na kolokwium
Surowicza ma nabłonek na wierzchu, przydanka go nie ma. Nabłonek surowiczy jest jednowarstwowy płaski i pochodzi z mezodermy. Sama surowicza zaś to tkanka łączna luźna. Krezka mocuje do tylnej ściany brzucha. Przełyk: przydanka, nie surowicza.
""",
['Surowicza: luźna tkanka łączna i mezotelium', 'Pochodzenie nabłonka: mezoderma', 'Krezka mocuje jelita do tylnej ściany brzucha', 'Przełyk ma grubą przydankę'],
'315–316, 348',
tab=[['Cecha', 'Surowicza', 'Przydanka'],
     ['Mezotelium', 'tak', 'nie'],
     ['Gdzie', 'jama brzuszna', 'przełyk'],
     ['Otoczenie', 'przechodzi w krezkę', 'zlewa się z tkankami obok']])

karta('malt', 'k-ogol-malt', 'MALT i wydzielnicze IgA',
'Komórki odpornościowe i grudki chłonne śluzówki oraz podśluzówki tworzą MALT. Limfocyty blaszki właściwej wytwarzają IgA, które związane z białkiem z nabłonka trafia do światła i opiera się trawieniu.',
"""
## Po co
Od treści przewodu organizm dzieli tylko cienka warstwa nabłonka, a w świetle żyją tysiące rodzajów drobnoustrojów: pożytecznych i potencjalnie chorobotwórczych. Układ odpornościowy związany ze śluzówką jest głównym wzmocnieniem tej bariery.

## Z czego się składa
MALT, tkanka chłonna związana z błoną śluzową, to liczne komórki odpornościowe i grudki chłonne w śluzówce i podśluzówce. Tuż pod nabłonkiem, w blaszce właściwej, czekają makrofagi i limfocyty. Wiele z tych limfocytów produkuje przeciwciała klasy IgA.

## Droga IgA
IgA wiąże się z białkiem, które wytworzyła komórka nabłonka (to składnik wydzielniczy). Następnie przechodzi przez tę komórkę i zostaje oddane do światła jelita; taki transport przez komórkę nazywa się transcytozą. Powstały kompleks nie daje się rozłożyć enzymom trawiennym i chroni przed określonymi wirusami oraz bakteriami. W świetle spotyka więc drobnoustroje, które dostały się z jedzeniem i piciem.

## Szczegóły na kolokwium
IgA wytwarzają limfocyty blaszki właściwej, a białko dorzuca komórka nabłonka, nie odwrotnie. Do światła jelita prowadzi transcytoza. Odporność na trawienie ma cały kompleks. Tkanka chłonna jest w śluzówce i podśluzówce.
""",
['MALT w śluzówce i podśluzówce', 'Makrofagi i limfocyty tuż pod nabłonkiem', 'IgA wiąże składnik wydzielniczy z nabłonka', 'Transcytoza do światła', 'Kompleks odporny na enzymy'],
'316')

karta('hirs', 'k-ogol-hirschsprung', 'Bezzwojowe jelito: Hirschsprung i Chagas',
'W chorobie Hirschsprunga i w chorobie Chagasa brakuje splotów jelitowych albo są ciężko uszkodzone. Motoryka zawodzi, a jelito poszerza się powyżej uszkodzenia. Pierwsza jest wrodzona, druga to zakażenie pasożytem.',
"""
## Wspólny mechanizm
Sploty jelitowe generują i koordynują skurcze. Gdy ich brakuje lub są poważnie uszkodzone, prawidłowa motoryka przewodu zostaje zaburzona, a odcinki położone powyżej miejsca uszkodzenia ulegają poszerzeniu. Sploty te leżą w błonie mięśniowej i w podśluzówce i razem tworzą jelitowy układ nerwowy. Problem dotyczy więc nerwów w ścianie.

## Choroba Hirschsprunga
Jest wrodzona i uwarunkowana genetycznie. Dotyczy unerwienia jelita grubego i prowadzi do chorobliwego poszerzenia okrężnicy.

## Choroba Chagasa
To trypanosomoza, czyli zakażenie pasożytem Trypanosoma cruzi. Uszkadza sploty i daje podobne skutki dla ruchów jelit.

## Nerwy a stres
Jelitowy układ nerwowy ma bardzo bogate unerwienie autonomiczne. To tłumaczy, dlaczego napięcie emocjonalne odzywa się dolegliwościami żołądka i innych odcinków przewodu pokarmowego.

## Szczegóły na kolokwium
Hirschsprung jest wrodzony i genetyczny, Chagas to nabyte zakażenie pasożytem. Poszerza się odcinek powyżej uszkodzenia, nie poniżej. Sprawcą choroby Chagasa jest Trypanosoma cruzi, a nie bakteria. Dotknięte jelito traci prawidłowe ruchy. Wspólnym mianownikiem jest brak lub uszkodzenie splotów. Obie choroby uderzają w jelitowy układ nerwowy, a więc w to, co kieruje skurczami.
""",
['Brak lub uszkodzenie splotów jelitowych', 'Hirschsprung: wrodzony, genetyczny, jelito grube', 'Chagas: Trypanosoma cruzi', 'Poszerzenie powyżej uszkodzenia', 'Unerwienie autonomiczne a objawy stresu'],
'315, 317',
tab=[['Cecha', 'Hirschsprung', 'Chagas'],
     ['Przyczyna', 'wrodzona, genetyczna', 'pasożyt Trypanosoma cruzi'],
     ['Sploty', 'brak lub uszkodzone', 'brak lub uszkodzone'],
     ['Skutek', 'poszerzenie okrężnicy', 'poszerzenie powyżej uszkodzenia']])
