# -*- coding: utf-8 -*-
# Spis faktów rozdz. 15, s. 325-335 (+ podsumowanie s. 348) - KARTY3-B
# wiersz: str | gdzie | fakt | waga | poziom | karta
F = []
def f(st, gdzie, fakt, waga, poziom, karta): F.append((st, gdzie, fakt, waga, poziom, karta))
I = "inna część"
# --- s.325 ozębna (część A)
for t,w in [("Ozębna zęba to cement, więzadło ozębinowe, kość wyrostka zębodołowego i dziąsło.",2),
 ("Wolny brzeg dziąsła leży naprzeciw zębiny i ma niewielką bruzdę.",3),
 ("Tkanka łączna dziąsła przechodzi w okostną pokrywającą kość wyrostka.",3),
 ("Więzadło ozębinowe z naczyniami wnika w kość zębodołu i pełni rolę okostnej.",3),
 ("Cement to cienka warstwa tkanki podobnej do kości, wydzielana przez cementoblasty.",2),
 ("Włókna kolagenowe więzadła ozębinowego ciągną się nieprzerwanie z kości do cementu.",3),
 ("Grubość więzadła ozębinowego 150-350 um, maleje z wiekiem.",3),
 ("Kość wyrostka nie jest typową dojrzałą kością blaszkowatą; osteoblasty i osteocyty stale ją przebudowują.",2),
 ("Nabłonek dziąsła od strony jamy ustnej rogowacieje, od strony szczeliny nie.",2),
 ("Między szkliwem a nabłonkiem dziąsła jest szczelina dziąsłowa do 3 mm wokół szyjki zęba.",3),
 ("Nabłonek łączący szczeliny dziąsłowej trzyma się szkliwa przez oszkliwie i hemidesmosomy.",2)]:
    f("325","tekst/ryc. 15-11: ozębna",t,w,"P4",I)
# --- przełyk
T="tekst: Przełyk"
f("325",T,"Przełyk to mięśniowa cewa.",2,"P0","pominięte")
f("325",T,"U dorosłego przełyk ma ok. 25 cm długości.",3,"P2","pominięte")
f("325",T,"Przełyk transportuje połknięty pokarm z gardła do żołądka.",2,"P0","pominięte")
f("325",T,"W przełyku wyraźnie widać wszystkie cztery główne warstwy przewodu pokarmowego.",2,"P3","k-przelyk-wejscie")
f("325",T+" + podsumowanie s. 348","Błonę śluzową przełyku pokrywa nabłonek wielowarstwowy płaski nierogowaciejący.",1,"P3","k-przelyk-wejscie")
f("325",T,"Błona podśluzowa przełyku zawiera małe gruczoły śluzowe: gruczoły przełykowe.",1,"P4","k-przelyk-gruczoly")
f("325",T,"Śluz gruczołów przełykowych zwilża i chroni błonę śluzową.",1,"P4","k-przelyk-gruczoly")
f("325",T,"Blisko połączenia z żołądkiem błona śluzowa przełyku ma duże skupiska gruczołów: przełykowe wpustowe.",1,"P4","k-przelyk-gruczoly")
f("325",T,"Gruczoły przełykowe wpustowe także wydzielają śluz.",1,"P4","k-przelyk-gruczoly")
K="ramka kliniczna s. 325"
f("325",K,"Śluz wytwarzany w przełyku daje tylko słabą ochronę przed kwasem z żołądka.",1,"P3","k-przelyk-refluks")
f("325",K,"Zarzucanie kwaśnej treści może powodować zgagę lub refluksowe zapalenie przełyku.",1,"P3","k-przelyk-refluks")
f("325",K,"Niewydolność dolnego zwieracza przełyku może powodować przewlekłą zgagę.",1,"P3","k-przelyk-refluks")
f("325",K,"Przewlekła zgaga prowadzi do nadżerek (ubytków) błony śluzowej przełyku.",2,"P4","k-przelyk-refluks")
f("325",K,"Stan ten nazywa się chorobą refluksową przełyku (GERD).",2,"P4","k-przelyk-refluks")
f("325",K,"Nieleczony GERD może powodować metaplazję nabłonka wielowarstwowego płaskiego przełyku.",1,"P4","k-przelyk-refluks")
f("325",K,"Taka metaplazja to przełyk Barretta.",1,"P4","k-przelyk-refluks")
f("325",T,"Połykanie zaczyna się pracą mięśni zależnych od woli.",2,"P2","pominięte")
f("325",T,"Połykanie kończy niezależna od woli perystaltyka kontrolowana przez układ autonomiczny.",1,"P3","k-przelyk-polykanie")
f("326",T+" + podsumowanie s. 348","Błonę mięśniową górnej ok. 1/3 przełyku tworzą wyłącznie mięśnie szkieletowe.",1,"P4","k-przelyk-polykanie")
f("326",T,"Górna część przełyku jest pod tym względem podobna do języka (mięśnie szkieletowe).",3,"P4","k-przelyk-polykanie")
f("326",T+" + podsumowanie s. 348","Środkowa część przełyku ma i włókna szkieletowe, i gładkie.",1,"P4","k-przelyk-polykanie")
f("326",T+" + podsumowanie s. 348","W dolnej 1/3 błonę mięśniową budują wyłącznie mięśnie gładkie.",1,"P4","k-przelyk-polykanie")
f("326",T,"Tylko dystalna część przełyku leżąca w jamie otrzewnej ma błonę surowiczą.",1,"P4","k-przelyk-wejscie")
f("326",T,"Odcinek z błoną surowiczą ma 1-2 cm.",3,"P4","k-przelyk-wejscie")
f("326",T+" + podsumowanie s. 348","Reszta przełyku ma przydankę: luźną tkankę łączną wtapiającą się w otaczające tkanki śródpiersia.",1,"P4","k-przelyk-wejscie")
R="podpis ryc. 15-12"
f("326",R,"Na przekroju poprzecznym błona śluzowa przełyku jest pofałdowana podłużnie.",3,"P4","pominięte")
f("326",R,"Światło przełyku jest w znacznym stopniu zamknięte.",3,"P4","pominięte")
f("326",R,"Blaszka właściwa przełyku zawiera rozproszone limfocyty.",3,"P4","pominięte")
f("326",R,"Blaszka mięśniowa błony śluzowej przełyku ma pasma mięśni gładkich.",3,"P4","pominięte")
f("327","podpis ryc. 15-13a","Gruczoły śluzowe podśluzówki opróżniają się przewodami wyprowadzającymi do światła przełyku.",3,"P4","k-przelyk-gruczoly")
f("327","podpis ryc. 15-13b","W środkowej części przełyku w warstwie zewnętrznej widać obok siebie włókna prążkowane i gładkie.",3,"P4","k-przelyk-polykanie")
f("327","podpis ryc. 15-13b","Stopniowe przejście od mięśni zależnych od woli do autonomicznych jest ważne w mechanizmie połykania.",3,"P4","k-przelyk-polykanie")
# --- żołądek: wstęp
Z="tekst: Żołądek (wstęp)"
f("326",Z,"Żołądek to bardzo poszerzona część przewodu pokarmowego.",3,"P0","pominięte")
f("326",Z,"W żołądku trwa trawienie węglowodanów zaczęte przez amylazę ślinową.",2,"P2","pominięte")
f("326",Z,"Kwaśny sok i praca mięśni robią z pokarmu lepką treść pokarmową.",2,"P2","pominięte")
f("326",Z,"W żołądku rozpoczyna się trawienie trójglicerydów przez lipazy.",2,"P2","pominięte")
f("326",Z,"W żołądku enzym pepsyna zapoczątkowuje trawienie białek.",2,"P1","pominięte")
B="ramka kliniczna s. 326"
f("326",B,"Komórki okładzinowe mogą zostać uszkodzone, m.in. w procesie autoimmunizacyjnym.",1,"P4","k-czynnik-wewnetrzny")
f("326",B,"Wtedy czynnika wewnętrznego jest za mało.",1,"P3","k-czynnik-wewnetrzny")
f("326",B,"Przy braku czynnika wewnętrznego witamina B12 nie wchłania się w potrzebnej ilości.",1,"P3","k-czynnik-wewnetrzny")
f("326",B,"Witamina B12 to kofaktor potrzebny do syntezy DNA.",2,"P3","k-czynnik-wewnetrzny")
f("326",B,"Niski poziom B12 obniża proliferację (namnażanie) erytroblastów.",2,"P4","k-czynnik-wewnetrzny")
f("326",B,"Skutkiem niedoboru B12 jest niedokrwistość megaloblastyczna.",1,"P4","k-czynnik-wewnetrzny")
P="tekst: Żołądek, części"
f("326",P,"Żołądek ma cztery główne części: wpust, dno, trzon i część odźwiernikową.",2,"P2","pominięte")
f("326",P,"Wpust to wąska strefa przejściowa między przełykiem a żołądkiem.",2,"P3","k-gruczoly-wpustowe")
f("326",P,"Wpust ma 1,5-3 cm szerokości.",3,"P4","k-gruczoly-wpustowe")
f("326",P,"Odźwiernik to obszar w kształcie lejka uchodzący do jelita cienkiego.",2,"P3","k-gruczoly-odzwiernikowe")
f("326",P,"Wpust i odźwiernik są przede wszystkim związane z produkcją śluzu.",1,"P4","k-gruczoly-wpustowe")
f("326",P+" + podsumowanie s. 348","Wpust i odźwiernik mają podobną budowę histologiczną.",1,"P4","k-gruczoly-wpustowe")
f("326",P+" + podsumowanie s. 348","Dno i trzon są znacznie większe i mikroskopowo identyczne.",1,"P4","k-gruczoly-dna")
f("326",P,"To dno i trzon uwalniają kwaśny sok żołądkowy przez gruczoły żołądkowe.",1,"P3","k-gruczoly-dna")
f("326",P,"W pustym żołądku błona śluzowa i podśluzowa układają się w duże podłużne fałdy (rugae).",2,"P3","k-zoladek-podsluzowka")
f("326",P,"Fałdy spłaszczają się, gdy żołądek wypełnia się pokarmem.",2,"P2","pominięte")
f("326",P,"Ściana żołądka we wszystkich częściach ma cztery główne warstwy.",2,"P2","pominięte")
W="ramka kliniczna s. 327 (wrzody)"
f("327",W,"Wrzody żołądka i dwunastnicy to bolesne ubytki błony śluzowej, mogące sięgać głębszych warstw.",2,"P3","k-zoladek-wrzody")
f("327",W,"Takie owrzodzenia mogą powstać od dolnej części przełyku aż do jelita krętego.",1,"P4","k-zoladek-wrzody")
f("327",W,"Jedną z przyczyn wrzodów jest zakażenie bakterią Helicobacter pylori.",1,"P2","pominięte")
f("327",W,"Przyczyną wrzodów mogą być niesterydowe leki przeciwzapalne.",1,"P3","k-zoladek-wrzody")
f("327",W,"Przyczyną może być nadprodukcja HCl albo pepsyny.",1,"P3","k-zoladek-wrzody")
f("327",W,"Przyczyną może być zmniejszone wytwarzanie lub wydzielanie śluzu i jonów wodorowęglanowych.",1,"P3","k-zoladek-wrzody")
M="tekst: Błona śluzowa żołądka"
f("327",M,"W połączeniu przełykowo-żołądkowym błona śluzowa wyraźnie się zmienia.",2,"P4","k-wpust-granica")
f("327",M+" + podsumowanie s. 348","Powierzchnię błony śluzowej żołądka pokrywa nabłonek jednowarstwowy walcowaty.",1,"P3","k-zoladek-nablonek")
f("327",M,"Nabłonek wpukla się głęboko w blaszkę właściwą, tworząc miliony dołków żołądkowych.",2,"P3","k-zoladek-nablonek")
f("327",M,"Każdy dołek otwiera się do światła żołądka.",3,"P3","k-zoladek-nablonek")
f("327",M,"Powierzchniowe komórki śluzowe wyściełają zarówno światło, jak i dołki.",1,"P4","k-zoladek-nablonek")
f("327",M+" + podsumowanie s. 348","Wydzielają grubą, przylegającą do nabłonka i bardzo lepką warstwę śluzu.",1,"P3","k-zoladek-nablonek")
f("327",M+" + podsumowanie s. 348","Śluz powierzchniowy jest bogaty w jony wodorowęglanowe.",1,"P3","k-zoladek-nablonek")
f("327",M,"Śluz chroni przed tarciem pokarmu.",2,"P2","pominięte")
f("327",M,"Śluz chroni przed żrącym działaniem kwasu żołądkowego.",2,"P2","pominięte")
G="tekst: dołki, komórki macierzyste, blaszka właściwa"
f("327",G,"Dołki prowadzą do długich, rozgałęzionych gruczołów cewkowych przez całą grubość blaszki właściwej.",2,"P4","k-gruczoly-dna")
f("327",G,"Komórki macierzyste nabłonka gruczołów, dołków i światła leżą w wąskim odcinku: cieśni.",1,"P4","k-zoladek-ciesn")
f("327",G,"Cieśń leży między dołkiem żołądkowym a gruczołem żołądkowym.",2,"P4","k-zoladek-ciesn")
f("327",G+" + podsumowanie s. 348","Komórki macierzyste żołądka są pluripotencjalne.",2,"P3","k-zoladek-ciesn")
f("327",G,"Komórki macierzyste dzielą się asymetrycznie.",2,"P4","k-zoladek-ciesn")
f("327",G,"Dają komórki progenitorowe wszystkich innych rodzajów komórek nabłonka.",2,"P4","k-zoladek-ciesn")
f("327",G,"Część progenitorów wędruje w górę i zastępuje powierzchniowe komórki śluzowe.",1,"P4","k-zoladek-ciesn")
f("327",G,"Powierzchniowe komórki śluzowe żyją 4-7 dni.",1,"P4","k-zoladek-ciesn")
f("327",G,"Inne progenitory migrują głębiej i różnicują się w komórki wydzielnicze gruczołów.",1,"P4","k-zoladek-ciesn")
f("327",G,"Komórki wydzielnicze gruczołów żyją znacznie dłużej niż powierzchniowe śluzowe.",1,"P4","k-zoladek-ciesn")
f("327",G,"Blaszka właściwa żołądka jest unaczyniona; otacza i podpiera dołki i gruczoły.",2,"P4","pominięte")
f("327",G,"Blaszka właściwa żołądka ma włókna mięśni gładkich, komórki limfatyczne, naczynia włosowate i limfatyczne.",2,"P4","pominięte")
f("327",G,"Blaszka mięśniowa (mięśnie gładkie) oddziela błonę śluzową od podśluzowej.",2,"P3","pominięte")
f("327",G,"W dnie i trzonie gruczoły żołądkowe wypełniają większość błony śluzowej.",2,"P4","k-gruczoly-dna")
f("327",G,"Gruczoły powstają z rozgałęzień na wysokości cieśni lub szyjki każdego dołka.",2,"P4","k-gruczoly-dna")
f("327",G,"Komórki wydzielnicze gruczołów są rozmieszczone nierównomiernie.",2,"P4","k-gruczoly-dna")
f("327",G+" + podsumowanie s. 348","Komórki gruczołów żołądkowych należą do czterech głównych typów.",1,"P4","k-gruczoly-dna")
C="podpis ryc. 15-14"
f("328",C+"a","Błona mięśniowa żołądka ma trzy warstwy (rycina).",3,"P3","pominięte")
f("328",C,"Żołądek rozdrabnia pokarm mechanicznie i trawi chemicznie.",3,"P1","pominięte")
f("328",C+"a","Fałdy żołądkowe mają wszystkie części żołądka.",3,"P4","pominięte")
f("328",C+"b + podsumowanie s. 348","W połączeniu przełykowo-żołądkowym nabłonek wielowarstwowy płaski przechodzi ostro w jednowarstwowy walcowaty.",1,"P4","k-wpust-granica")
f("328",C+"b","Przy połączeniu widać gruczoły śluzowe wpustu pod blaszką właściwą i blaszką mięśniową.",3,"P4","k-wpust-granica")
f("328",C+"c","Nabłonek dołków i gruczołów to nabłonek jednowarstwowy walcowaty z pięcioma czynnościowo różnymi typami komórek.",3,"P4","pominięte")
S="podpis ryc. 15-15"
f("329",S,"Ściana dna: błona śluzowa, podśluzowa, mięśniowa i surowicza, różnej grubości.",3,"P2","pominięte")
f("329",S,"Blaszka mięśniowa leży bezpośrednio pod podstawnymi końcami gruczołów.",3,"P4","pominięte")
f("329",S,"Podśluzówka to w dużej mierze tkanka łączna luźna z naczyniami krwionośnymi i limfatycznymi.",3,"P4","k-zoladek-podsluzowka")
f("329",S,"Fałd żołądka obejmuje błonę śluzową i podśluzową.",3,"P4","k-zoladek-podsluzowka")
f("329","podpis ryc. 15-16a","Na obrazie SEM dołki otaczają wielokątne wierzchołki powierzchniowych komórek śluzowych.",3,"P4","pominięte")
f("329","podpis ryc. 15-16b","Dołek rozgałęzia się na kilka spiralnie skręconych gruczołów, które wypełniają większość śluzówki.",3,"P4","pominięte")
N="tekst: komórki śluzowe szyjki"
f("329",N,"Komórki śluzowe szyjki występują głównie w skupiskach.",1,"P4","k-szyjka-sluzowe")
f("329",N,"Mogą też leżeć pojedynczo między innymi komórkami w szyjkach gruczołów.",2,"P4","k-szyjka-sluzowe")
f("329",N,"Jest wśród nich wiele progenitorów i niedojrzałych powierzchniowych komórek śluzowych.",2,"P4","k-szyjka-sluzowe")
f("329",N,"Komórki śluzowe szyjki są walcowate, nieco niższe od powierzchniowych.",2,"P4","k-szyjka-sluzowe")
f("329",N,"Często są przesłonięte przez sąsiednie komórki.",3,"P4","k-szyjka-sluzowe")
f("330",N,"Mają okrągłe jądra i ziarnistości wydzielnicze w częściach szczytowych.",2,"P4","k-szyjka-sluzowe")
f("330",N+" + podsumowanie s. 348","Ich śluz jest mniej zasadowy niż śluz powierzchniowych komórek.",1,"P4","k-szyjka-sluzowe")
f("348","podsumowanie s. 348","Komórki śluzowe szyjki to niedojrzałe prekursory powierzchniowych; mniej zasadowy śluz wytwarzają w czasie migracji.",1,"P4","k-szyjka-sluzowe")
f("330","podpis ryc. 15-17a","Gruczoły żołądkowe dna i trzonu są długie, spiralnie skręcone, sięgają od dołka do blaszki mięśniowej.",3,"P4","pominięte")
f("330","podpis ryc. 15-17b","W szyjce małe komórki śluzowe leżą między komórkami okładzinowymi i macierzystymi.",3,"P4","k-szyjka-sluzowe")
f("330","podpis ryc. 15-17b","Komórki okładzinowe są liczne, duże i dobrze widoczne, często wpuklone przez kanaliki.",3,"P4","k-okladzinowa")
f("330","podpis ryc. 15-17b","Komórki główne zaczynają się pojawiać w okolicy szyjki gruczołu.",3,"P4","k-glowna")
f("330","podpis ryc. 15-17c","U podstaw gruczołów komórek okładzinowych jest mniej, a głównych dużo więcej.",3,"P4","k-glowna")
f("330","podpis ryc. 15-17c","Komórki główne leżą w skupieniach, mają jądra przy podstawie i zasadochłonną cytoplazmę.",3,"P4","k-glowna")
f("330","podpis ryc. 15-17c","Ziarnistości zymogenu w rutynowych preparatach często znikają lub barwią się słabo.",3,"P4","k-glowna")
f("330","podpis ryc. 15-17d","Schemat: komórka powierzchniowa daje zasadowy, a śluzowa szyjki kwaśny płyn ze śluzem.",3,"P4","k-szyjka-sluzowe")
f("330","podpis ryc. 15-17d","Schemat: komórka G wydziela gastrynę do krwi.",3,"P4","k-dokrewne-g")
O="tekst: komórki okładzinowe"
f("330",O+" + podsumowanie s. 348","Komórki okładzinowe wytwarzają kwas solny (HCl).",1,"P2","pominięte")
f("330",O,"Leżą między komórkami śluzowymi szyjki i w głębszych częściach gruczołu.",1,"P4","k-okladzinowa")
f("330",O+" + podsumowanie s. 348","Są duże, zwykle owalne albo w kształcie piramidy.",2,"P4","k-okladzinowa")
f("330",O,"Mają jedno centralne okrągłe jądro, niekiedy dwa.",2,"P4","k-okladzinowa")
f("330",O,"Cytoplazma jest intensywnie kwasochłonna z powodu dużej liczby mitochondriów.",1,"P4","k-okladzinowa")
f("330",O+" + podsumowanie s. 348","Aktywna komórka ma głębokie wgłobienie błony szczytowej: kanalik wewnątrzkomórkowy.",1,"P4","k-kanalik")
f("330",O,"Kanalik ma dużą powierzchnię dzięki tysiącom mikrokosmków.",2,"P4","k-kanalik")
f("330",O,"Anhydraza węglanowa przekształca wodę i CO2 w jony HCO3- i H+.",1,"P4","k-kwas-etapy")
f("330",O,"HCO3- jest transportowany z podstawnej części komórki.",1,"P4","k-kwas-etapy")
f("330",O,"H+ jest wypompowywany ze szczytowej części komórki razem z Cl-.",1,"P4","k-kwas-etapy")
f("332",O,"W świetle gruczołu H+ i Cl- tworzą HCl.",1,"P3","k-kwas-etapy")
f("332",O,"Komórki okładzinowe oddają wodorowęglany do blaszki właściwej; śluzówka ma dzięki temu pH bliższe obojętnemu.",1,"P4","k-kwas-etapy")
f("332",O,"Liczne mitochondria dają przede wszystkim energię pompom jonowym.",2,"P4","k-kanalik")
f("332",O+" + podsumowanie s. 348","Komórki okładzinowe wydzielają też czynnik wewnętrzny.",1,"P3","k-czynnik-wewnetrzny")
f("332",O,"Czynnik wewnętrzny jest glikoproteiną.",1,"P4","k-czynnik-wewnetrzny")
f("332",O+" + podsumowanie s. 348","Czynnik wewnętrzny jest niezbędny do wchłaniania witaminy B12 w jelicie cienkim.",1,"P3","k-czynnik-wewnetrzny")
f("332",O,"Komórki okładzinowe pobudza unerwienie przywspółczulne.",1,"P3","k-pobudzenie")
f("332",O,"Pobudza je też parakrynnie histamina.",1,"P4","k-pobudzenie")
f("332",O,"Pobudza je parakrynnie polipeptyd gastryna z komórek enteroendokrynowych.",1,"P3","k-pobudzenie")
D="podpis ryc. 15-18"
f("331",D+"a","Aktywna komórka okładzinowa ma bardzo dużo mikrokosmków w kanaliku łączącym się ze światłem.",3,"P4","k-kanalik")
f("331",D+"b","W komórce spoczynkowej pod błoną szczytową są wydłużone pęcherzyki i mało mikrokosmków.",3,"P4","k-kanalik")
f("331",D+"b","W spoczynku krótkie kanaliki leżą wśród mitochondriów i pęcherzyków aparatu Golgiego.",3,"P4","k-kanalik")
f("331",D+"b","Po stymulacji pęcherzyki wtapiają się w błonę, tworząc duże kanaliki i mikrokosmki.",3,"P4","k-kanalik")
f("331",D+"b","Większa powierzchnia błony sprzyja dyfuzji i pompowaniu jonów.",3,"P4","k-kanalik")
f("331",D+"b","Długa aktywność może zwiększać wytwarzanie mitochondriów.",3,"P4","k-kanalik")
H="ryc. 15-19 (schemat i podpis)"
f("332",H,"Woda w komórce okładzinowej rozpada się na H+ i OH-.",3,"P4","k-kwas-etapy")
f("332",H,"Pompa H+/K+ aktywnie wyrzuca H+ do kanalików w zamian za K+.",3,"P4","k-kwas-etapy")
f("332",H,"OH- łączy się z CO2, tworząc HCO3-.",3,"P4","k-kwas-etapy")
f("332",H,"HCO3- wychodzi z komórki w wymianie na Cl- przez antyport w błonie podstawnej.",3,"P4","k-kwas-etapy")
f("332",H,"Cl- dyfunduje z komórki do światła kanalików i łączy się z protonami.",3,"P4","k-kwas-etapy")
f("332",H,"HCO3- z podstawy komórki trafia do płynu śródmiąższowego i mikrokrążenia.",3,"P4","k-kwas-etapy")
f("332",H,"Część HCO3- wychwytują powierzchniowe komórki śluzowe i podnoszą pH śluzu.",3,"P4","k-kwas-etapy")
Gl="tekst: komórki główne"
f("332",Gl+" + podsumowanie s. 348","Komórki główne (zymogenne) przeważają w dolnej części (połowie) gruczołów żołądkowych.",1,"P4","k-glowna")
f("332",Gl,"Komórki główne mają wszystkie cechy komórek aktywnie wydzielających białka.",2,"P4","k-glowna")
f("332",Gl,"Są bogate w siateczkę śródplazmatyczną szorstką (RER).",1,"P4","k-glowna")
f("332",Gl,"Ich ziarnistości wydzielnicze zbierają się w części szczytowej.",2,"P4","k-glowna")
f("333",Gl,"Ziarnistości zawierają nieaktywne pepsynogeny.",1,"P3","k-pepsyny")
f("333",Gl+" + podsumowanie s. 348","Pepsynogeny w kwaśnym środowisku żołądka zmieniają się w aktywne pepsyny.",1,"P2","pominięte")
f("333",Gl,"Pepsyny to endoproteazy o szerokiej specyficzności.",1,"P4","k-pepsyny")
f("333",Gl,"Pepsyny mają największą aktywność przy pH 1,8-3,5.",1,"P4","k-pepsyny")
f("333",Gl,"Pepsyny rozpoczynają w żołądku hydrolizę białek.",2,"P1","pominięte")
f("333",Gl,"Komórki główne wytwarzają też lipazę żołądkową.",1,"P3","k-pepsyny")
f("333",Gl,"Lipaza żołądkowa trawi wiele lipidów.",2,"P3","k-pepsyny")
E="tekst: komórki enteroendokrynowe"
f("333",E+" + podsumowanie s. 348","Komórki enteroendokrynowe to rozproszone komórki nabłonka o funkcji endokrynnej lub parakrynnej.",1,"P4","k-dokrewne-typy")
f("333",E,"W dnie żołądka małe komórki enteroendokrynowe wydzielają serotoninę (5-hydroksytryptaminę).",1,"P4","k-dokrewne-ec")
f("333",E,"Komórki te leżą w podstawnej części gruczołów żołądkowych.",1,"P4","k-dokrewne-ec")
f("333",E,"W odźwierniku inne komórki enteroendokrynowe kontaktują się ze światłem gruczołu.",1,"P4","k-dokrewne-g")
f("333",E,"Należą do nich komórki G produkujące gastrynę.",1,"P3","k-dokrewne-g")
f("333",E,"Komórki enteroendokrynowe są też w śluzówce jelit i mają duże znaczenie; wydzielają zwykle peptydy.",2,"P4","k-dokrewne-typy")
f("333",E,"Rzadko je widać w standardowej mikroskopii świetlnej.",2,"P4","k-dokrewne-nazwy")
f("333",E,"Można je uwidocznić w TEM po potraktowaniu solami chromu lub srebra.",1,"P4","k-dokrewne-nazwy")
f("333",E,"Stąd nazwy: chromatofilne (EC) albo argentofilne (srebrochłonne).",1,"P4","k-dokrewne-nazwy")
f("333",E,"Wykrywa się je immunohistochemicznie; nazwy pochodzą od pierwszej litery głównego hormonu.",1,"P4","k-dokrewne-nazwy")
f("333",E,"Większość przetwarza aminy, dlatego nazywa się je komórkami APUD.",1,"P4","k-dokrewne-nazwy")
f("333",E,"APUD oznacza pobieranie prekursora aminy i jego dekarboksylację.",2,"P4","k-dokrewne-nazwy")
f("333",E+" + podsumowanie s. 348","Są częścią rozproszonego układu neuroendokrynnego (DNES).",1,"P4","k-dokrewne-nazwy")
Rk="ramka kliniczna s. 333 (rakowiaki)"
f("333",Rk,"Rakowiaki to guzy z enteroendokrynowych komórek EC.",1,"P4","k-dokrewne-ec")
f("333",Rk,"Objawy rakowiaka wynikają z nadmiaru serotoniny.",1,"P4","k-dokrewne-ec")
f("333",Rk,"Serotonina zwiększa motorykę jelit.",1,"P4","k-dokrewne-ec")
f("333",Rk,"Przewlekle wysoka serotonina może kurczyć naczynia błony śluzowej i uszkadzać tkanki.",1,"P4","k-dokrewne-ec")
t20="podpis ryc. 15-20"
f("333",t20,"Na obrazie TEM komórka okładzinowa ma mnóstwo mitochondriów i kanalików wewnątrzkomórkowych.",3,"P4","pominięte")
f("333",t20,"Na obrazie TEM komórka główna ma bogatą RER i liczne ziarnistości przy świetle.",3,"P4","pominięte")
f("333",t20,"Komórka typu zamkniętego (z gęstymi ziarnami) nie dotyka światła i wydziela endo- lub parakrynnie.",3,"P4","k-dokrewne-typy")
TB="tabela 15-1"
def tab(k, rows):
    for t,w,p in rows: f("334",TB,t,w,p,k)
tab("k-dokrewne-g",[("Komórki D: głównie w odźwierniku, dwunastnicy i wyspach trzustkowych.",1,"P4"),
 ("Komórki D wydzielają somatostatynę.",1,"P4"),
 ("Somatostatyna hamuje wydzielanie pobliskich innych komórek DNES.",1,"P4"),
 ("Komórki G: głównie w odźwierniku.",1,"P4"),
 ("Gastryna pobudza wydzielanie kwasu solnego.",1,"P3")])
tab("k-dokrewne-ec",[("Komórki EC: głównie w żołądku, jelicie cienkim i grubym.",1,"P4"),
 ("Komórki EC wydzielają serotoninę i substancję P.",1,"P4"),
 ("Hormony komórek EC zwiększają motorykę jelit.",1,"P4")])
tab("k-dokrewne-is",[("Komórki I: głównie w jelicie cienkim; wydzielają cholecystokininę (CCK).",1,"P4"),
 ("CCK pobudza wydzielanie enzymów trzustkowych i skurcz pęcherzyka żółciowego.",1,"P2"),
 ("CCK hamuje wydzielanie kwasu solnego.",1,"P4"),
 ("Komórki S: głównie w jelicie cienkim; wydzielają sekretynę.",1,"P4"),
 ("Sekretyna pobudza wydzielanie wody i HCO3- w trzustce i pęcherzyku żółciowym.",1,"P3"),
 ("Sekretyna hamuje wydzielanie kwasu solnego i opróżnianie żołądka.",1,"P4")])
tab("k-dokrewne-kmo",[("Komórki K: głównie w dwunastnicy i jelicie czczym.",1,"P4"),
 ("Komórki K wydzielają żołądkowy polipeptyd hamujący (GIP).",1,"P4"),
 ("GIP pobudza wydzielanie insuliny.",1,"P4"),
 ("GIP hamuje wydzielanie kwasu solnego.",1,"P4"),
 ("GIP nazywa się dziś glukozozależnym polipeptydem insulinotropowym; głównie pobudza komórki beta wysp.",2,"P4"),
 ("Komórki Mo: głównie w jelicie cienkim; wydzielają motylinę.",1,"P4"),
 ("Motylina nasila motorykę jelit.",1,"P4")])
tab("k-dokrewne-ln",[("Komórki L: głównie w jelicie krętym i grubym.",1,"P4"),
 ("Komórki L wydzielają glukagonopodobny peptyd 1 (GLP-1).",1,"P4"),
 ("GLP-1 pobudza wydzielanie insuliny.",1,"P4"),
 ("GLP-1 hamuje wydzielanie HCl i poczucie głodu.",1,"P4"),
 ("Komórki L wydzielają też peptyd YY.",1,"P4"),
 ("Peptyd YY pobudza wchłanianie wody i elektrolitów w jelicie grubym.",1,"P4"),
 ("Peptyd YY hamuje wydzielanie kwasu solnego.",1,"P4"),
 ("Komórki N: głównie w jelicie krętym; wydzielają neurotensynę.",1,"P4"),
 ("Neurotensyna hamuje wydzielanie kwasu solnego.",1,"P4")])
E2="tekst: DNES, typy komórek"
f("334",E2,"Po pobudzeniu uwalniają hormony parakrynnie (miejscowo) albo endokrynnie (przez krew).",1,"P3","k-dokrewne-typy")
f("334",E2,"Komórki DNES przewodu pokarmowego dzielą się na dwa rodzaje: zamknięte i otwarte.",1,"P4","k-dokrewne-typy")
f("334",E2,"W typie zamkniętym wierzchołek komórki zakrywają sąsiednie komórki nabłonka.",1,"P4","k-dokrewne-typy")
f("334",E2,"W typie otwartym zwężony biegun szczytowy styka się ze światłem.",1,"P4","k-dokrewne-typy")
f("334",E2,"Biegun komórki otwartej ma chemoreceptory śledzące zawartość światła gruczołu lub jelita.",1,"P4","k-dokrewne-typy")
f("334",E2,"Hormony te regulują perystaltykę i motorykę przewodu.",2,"P3","k-dokrewne-typy")
f("334",E2,"Regulują wydzielanie enzymów trawiennych, wody i elektrolitów oraz wywołują sytość.",2,"P3","k-dokrewne-typy")
f("348","podsumowanie s. 348","Komórki DNES uwalniają hormony peptydowe regulujące pracę sąsiednich tkanek i narządów w czasie trawienia.",2,"P4","k-dokrewne-typy")
GW="tekst: gruczoły wpustowe i odźwiernikowe"
f("334",GW,"We wpuście i odźwierniku gruczoły mają długi dołek i rozgałęzioną, spiralnie zwiniętą część wydzielniczą.",1,"P4","k-gruczoly-wpustowe")
f("334",GW+" + podsumowanie s. 348","W gruczołach wpustowych i odźwiernikowych nie ma komórek okładzinowych ani głównych.",1,"P4","k-gruczoly-wpustowe")
f("334",GW,"Gruczoły te wydzielają obfite ilości śluzu.",1,"P4","k-gruczoly-wpustowe")
f("348","podsumowanie s. 348","Gruczoły wpustowe i odźwiernikowe składają się prawie w całości z walcowatych komórek śluzowych.",1,"P4","k-gruczoly-wpustowe")
r21="podpis ryc. 15-21"
f("335",r21,"W odźwierniku głębokie dołki prowadzą do krótkich, spiralnie zwiniętych gruczołów w blaszce właściwej.",3,"P4","k-gruczoly-odzwiernikowe")
f("335",r21,"Gruczoły wpustowe są do odźwiernikowych podobne także czynnościowo.",3,"P4","k-gruczoly-odzwiernikowe")
f("335",r21,"Komórki gruczołów odźwiernikowych wydzielają głównie śluz i lizozym.",3,"P4","k-gruczoly-odzwiernikowe")
f("335",r21,"Wśród nich rozproszone są enteroendokrynowe komórki G.",3,"P4","k-gruczoly-odzwiernikowe")
f("335",r21,"Gruczoły i dołki otacza tkanka łączna z naczyniami włosowatymi, limfatycznymi i tkanką MALT.",3,"P4","k-gruczoly-odzwiernikowe")
f("335",r21,"Tuż pod gruczołami biegnie blaszka mięśniowa błony śluzowej.",3,"P4","k-gruczoly-odzwiernikowe")
PW="tekst: pozostałe warstwy żołądka"
f("334",PW,"Podśluzówka żołądka to tkanka łączna z dużymi naczyniami krwionośnymi i limfatycznymi.",1,"P4","k-zoladek-podsluzowka")
f("334",PW,"Zawiera znaczną liczbę komórek limfatycznych, makrofagów i komórek tucznych.",1,"P4","k-zoladek-podsluzowka")
f("334",PW,"Mięśniówka żołądka ma trzy słabo rozdzielone warstwy mięśni gładkich.",1,"P3","k-zoladek-miesniowka")
f("334",PW,"Warstwa zewnętrzna jest podłużna, środkowa okrężna, wewnętrzna skośna.",1,"P3","k-zoladek-miesniowka")
f("334",PW,"Rytmiczne skurcze mieszają pokarm ze śluzem, HCl i enzymami.",2,"P2","pominięte")
f("334",PW,"Na poziomie odźwiernika środkowa warstwa mocno grubieje i tworzy zwieracz odźwiernika.",1,"P4","k-zoladek-miesniowka")
f("334",PW,"Żołądek pokrywa cienka błona surowicza.",1,"P3","k-zoladek-miesniowka")
MG="ramka kliniczna s. 335 (mięśniaki)"
f("335",MG,"Mięśniaki gładkokomórkowe to łagodne guzy z komórek mięśni gładkich.",1,"P4","k-zoladek-miesniowka")
f("335",MG,"To najczęstszy rodzaj guzów nowotworowych żołądka i jelita cienkiego.",1,"P4","k-zoladek-miesniowka")
f("335",MG,"Mogą osiągać duże rozmiary.",2,"P4","k-zoladek-miesniowka")
f("335",MG,"Autopsje sugerują mięśniaki mięśniówki żołądka nawet u połowy osób po 50. roku życia.",1,"P4","k-zoladek-miesniowka")
# --- jelito cienkie (inna część)
for st,g,t,w in [("334","tekst: Jelito cienkie","W jelicie cienkim kończy się trawienie i wchłaniane są składniki odżywcze.",2),
 ("335","tekst: Jelito cienkie","Jelito cienkie ma ok. 5 m: dwunastnica, czcze, kręte; histologicznie w większości podobne.",2),
 ("335","tekst: błona śluzowa jelita","Fałdy okrężne z błony śluzowej i podśluzowej są najlepiej wykształcone w jelicie czczym.",2),
 ("335","tekst: błona śluzowa jelita","Kosmki (0,5-1,5 mm) pokrywa nabłonek jednowarstwowy walcowaty: enterocyty i komórki kubkowe.",2),
 ("335","tekst: błona śluzowa jelita","Rdzeń kosmka: tkanka łączna z fibroblastami, mięśniami gładkimi, limfocytami, plazmocytami i naczyniami, w tym lacteal.",2),
 ("335","ramka: celiakia","Celiakia to uszkodzenie lub zniszczenie kosmków przez reakcję na gluten; daje zespół złego wchłaniania.",2),
 ("335","tekst: krypty","Między kosmkami uchodzą krótkie gruczoły jelitowe (krypty Lieberkühna) z komórkami macierzystymi.",2),
 ("335","tekst: enterocyty","Enterocyty to wysokie komórki walcowate z owalnym jądrem blisko podstawy.",2)]:
    f(st,g,t,w,"P4",I)
