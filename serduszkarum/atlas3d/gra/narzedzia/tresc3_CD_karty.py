# Karty KARTY3-CD (Junqueira rozdz. 15, s. 334-350). Tekst wi: akapity oddzielone pustym wierszem, kazdy zaczyna sie "## naglowek".
# plik: C albo D; zast: dawne id przejete przez karte; kraina: tylko gdy karta przechodzi do nowego miejsca z projekt_swiata.json.

K = []
def karta(**k):
    K.append(k)

# ------------------------------------------------------------------ dwunastnica
karta(plik='C', id='k-jc-brunner', str='340, 342, 347', t='Gruczoły Brunnera: zasada przeciw kwasowi',
kr='Gruczoły dwunastnicze (Brunnera) to rozgałęzione, cewkowe gruczoły śluzowe z początkowej części dwunastnicy. Ich płaciki siedzą głównie w podśluzówce, a wyraźnie zasadowa wydzielina zobojętnia to, co nadpływa z żołądka.',
wi='''## Gdzie ich szukać
To rozgałęzione gruczoły cewkowe: rurki dzielące się na odgałęzienia. Ich duże grona kryje początkowy odcinek dwunastnicy, zarówno w śluzówce, jak i w warstwie podśluzowej. Liczne płaciki zajmują sporą część podśluzówki, a niektóre przekraczają blaszkę mięśniową i docierają aż do śluzówki. Dla oglądającego preparat to najpewniejsza wizytówka dwunastnicy.

## Ujścia
Wydzielina płynie małymi przewodami przez blaszkę właściwą. Tekst książki prowadzi je do krypt jelitowych, a pod ryciną opisano ujścia do światła, w przerwach między drobnymi kryptami.

## Co daje ten śluz
Gruczoły są w całości śluzowe. Ich produkt ma odczyn zasadowy, w granicach pH 8,1–9,3. Neutralizuje niskie pH treści przepchniętej przez odźwiernik, osłania wyściółkę i ustawia odczyn, przy którym enzymy z trzustki pracują najsprawniej. Razem ze śluzem komórek kubkowych zwilża i chroni wnętrze jelita.

## Szczegóły na kolokwium
Zakres pH to 8,1–9,3, a więc zasadowy, ani obojętny, ani kwaśny. Charakter wydzieliny jest wyłącznie śluzowy, bez części surowiczej. Przewody odprowadzają śluz w rejon krypt, nie do naczyń. Optymalne warunki dotyczą enzymów trzustkowych. Nie myl tych gruczołów z kryptami: krypty tkwią w śluzówce, a płaciki Brunnera w dużej części niżej, za blaszką mięśniową.''',
p=['pH śluzu: 8,1–9,3, wyraźnie zasadowy', 'Budowa: rozgałęzione cewki, całkowicie śluzowe', 'Położenie: bliższa dwunastnica, głównie podśluzówka', 'Ujścia: przez blaszkę właściwą w okolicę krypt', 'Cel: zobojętnić kwas, chronić, dać pH trzustce'],
zast=['k-jc-brunner', 'k-jc-brunner-sluz'], polacz=['k-dokrewne-is', 'k-jc-faldy', 'k-d-tab-cienkie'])

karta(plik='C', id='k-jc-faldy', str='335–337, 348', t='Fałd, kosmek, krypta: co z czego zbudowane',
kr='Wyściółka jelita cienkiego ma trzy rodzaje rzeźby. Fałd okrężny współtworzy podśluzówka, kosmek to wypustka samej błony śluzowej, a krypta jest krótkim gruczołem cewkowym otwartym między kosmkami. Nabłonek kosmków i krypt jest ciągły.',
wi='''## Fałd okrężny
To trwały wał ściany, widoczny gołym okiem, biegnący kółkiem albo półkolem, czasem spiralnie wokół obwodu. Składa się z błony śluzowej razem z podśluzową. Najmocniej rozbudowane są w jelicie czczym.

## Kosmek
Na całej powierzchni śluzówki, także na fałdach, sterczą ku światłu znacznie mniejsze wypustki o kształcie palców lub listków. Należą wyłącznie do błony śluzowej. Okrywa je nabłonek jednowarstwowy walcowaty złożony z enterocytów i komórek kubkowych, a w środku mają rdzeń z tkanki łącznej blaszki właściwej.

## Krypta
U nasady kosmków otwierają się krótkie, proste cewki: gruczoły jelitowe, zwane kryptami Lieberkühna. Ich wyściółka przechodzi bez przerwy w nabłonek sąsiedniego kosmka. W kryptach, obok dojrzałych komórek, siedzą komórki macierzyste.

## Jedna wyściółka
Wszystkie trzy formy należą do tej samej wyściółki i na różne sposoby rozbudowują styk z treścią. Ile dokładnie dają powierzchni, mówi osobna karta o trzech piętrach.

## Szczegóły na kolokwium
Fałd buduje dwie warstwy ściany, kosmek tylko jedną. Rekordzistą w fałdach jest jelito czcze, nie dwunastnica ani kręte. Kosmek wystaje do światła, krypta zagłębia się od niego. Oba pokrywa wspólny, nieprzerwany nabłonek.''',
tab=[['Cecha', 'Fałd okrężny', 'Kosmek', 'Krypta'], ['Warstwy', 'śluzowa i podśluzowa', 'śluzowa', 'nabłonek wgłębiony w blaszkę właściwą'], ['Kierunek', 'do światła', 'do światła', 'w głąb ściany'], ['Kształt', 'kolisty lub półkolisty wał', 'palec lub listek', 'krótka prosta cewka']],
p=['Fałd: śluzówka z podśluzówką, najlepszy w czczym', 'Kosmek: sama błona śluzowa, rdzeń z blaszki właściwej', 'Krypta: prosty gruczoł cewkowy między kosmkami', 'Nabłonek: ciągły z kosmka do krypty'],
zast=['k-jc-meta', 'k-jc-faldy', 'k-jc-kosmki'], polacz=['k-jc-mikrokosmki', 'k-jc-enterocyt', 'k-jc-macierzyste'])

# ------------------------------------------------------------------ komorka dokrewna
karta(plik='C', id='k-jc-dokrewne', str='338, 341', t='Jak jelito smakuje: czujniki cukrów i kierunek wydzielania', kraina='komorka-dokrewna',
gdzie_nowe='pod szczytem komórki, przy receptorach',
kr='Otwarta komórka enteroendokrynowa sięga szczytem do światła, chemoreceptorami śledzi stężenie składników, na przykład cukrów, a hormon oddaje po przeciwnej stronie, ku tkance. Komórka kubkowa wydziela odwrotnie: do światła.',
wi='''## Gdzie ich szukać
Są rozsiane w nabłonku na całej długości jelita cienkiego, w jednych miejscach gęściej, w innych rzadziej. Wytwarzają hormony peptydowe. Otaczają je pozostałe komórki nabłonka, przede wszystkim enterocyty.

## Czujnik jak na języku
Liczne należą do typu otwartego: zwężony szczyt styka się ze światłem. Na mikrokosmkach tego szczytu tkwią receptory wykrywające składniki odżywcze i przekazujące sygnał dalej, podobne do tych, których używają komórki czuciowe kubków smakowych.

## Pomiar i odpowiedź
Komórka śledzi stężenie wybranych substancji, choćby cukrów. Na tej podstawie decyduje, ile hormonu wypuścić ze swojej dolnej części. Uwolnione peptydy, w tym te dające uczucie sytości, przechodzą przez błonę podstawno-boczną do płynu zewnątrzkomórkowego. Dzięki takiemu układowi porcja hormonu dopasowuje się do tego, co akurat płynie jelitem.

## Pod mikroskopem
W mikroskopie elektronowym taka komórka leży przy błonie podstawnej, a ziarnistości z hormonem gromadzi nisko, dokładnie tam, skąd mają zostać wydane.

## Szczegóły na kolokwium
Od komórek kubkowych odróżnia je kierunek: kubkowe oddają mucyny do światła, enteroendokrynowe hormon od strony tkanki. Chemoreceptory są na szczycie, a wydzielanie przy podstawie, nie odwrotnie. Jak hormon działa dalej, z krwią czy tuż obok, opisują sąsiednie karty.''',
tab=[['Cecha', 'Enteroendokrynowa', 'Kubkowa'], ['Produkt', 'hormon peptydowy', 'mucyny glikoproteinowe'], ['Dokąd', 'ku tkance, podstawno-bocznie', 'do światła']],
p=['Typ otwarty: szczyt w świetle jelita', 'Receptory: podobne do smakowych', 'Śledzi stężenie, np. cukrów', 'Uwalnia: z błony podstawno-bocznej', 'Kubkowa: odwrotnie, do światła'],
zast=['k-jc-dokrewne', 'k-jc-dokrewne-sygnal'], polacz=['k-dokrewne-typy', 'k-dwie-drogi', 'k-jc-enterocyt'])

# ------------------------------------------------------------------ czcze (kosmek, krypta)
karta(plik='C', id='k-jc-kosmek-naczynia', str='335–336, 341', t='Rdzeń kosmka: naczynia włosowate i lakteal',
kr='Środek kosmka wypełnia tkanka łączna luźna z blaszki właściwej. Mieszczą się w niej porowate naczynia włosowate, centralny lakteal, miocyty gładkie oraz fibroblasty, limfocyty i komórki plazmatyczne.',
wi='''## Rusztowanie
Pod nabłonkiem kosmka ciągnie się wiotka tkanka łączna, będąca po prostu przedłużeniem blaszki właściwej błony śluzowej. Daje kosmkowi oś, wokół której leży pojedyncza warstwa komórek nabłonka.

## Mieszkańcy
W tej tkance siedzą fibroblasty, limfocyty oraz komórki plazmatyczne. Przebiegają przez nią włókna mięśni gładkich i włókna nerwowe. Wszystko to mieści się w jednym, cienkim palcu śluzówki.

## Dwa układy naczyń
Krew krąży drobnymi naczyniami, a właściwa wymiana odbywa się w naczyniach włosowatych o porowatej (z porami) ścianie. Pośrodku, w osi kosmka, leży włosowate naczynie chłonne, czyli lakteal. Jest szerokie i to do niego trafia większość cząstek tłuszczowych wypuszczanych przez enterocyty.

## Na przekroju
Przecięty wzdłuż kosmek pokazuje po obu stronach nabłonek, a między nimi jasny, luźny środek z naczyniami. Przecięty w poprzek wygląda jak owalna wyspa: pierścień komórek nabłonka wokół takiego rdzenia, z laktealem w okolicy środka.

## Szczegóły na kolokwium
Naczynia włosowate krwionośne są porowate. Lakteal to naczynie limfatyczne, nie krwionośne, i leży centralnie. Mięśnie w rdzeniu są gładkie. Rdzeń tworzy tkanka łączna luźna, a nie zbita, i wywodzi się z blaszki właściwej, nie z podśluzówki.''',
p=['Tkanka: łączna luźna, z blaszki właściwej', 'Komórki: fibroblasty, limfocyty, plazmocyty', 'Mięśnie: włókna gładkie; do tego włókna nerwowe', 'Krew: porowate naczynia włosowate', 'Chłonka: szeroki, centralny lakteal'],
zast=['k-jc-rdzen', 'k-jc-kosmek-naczynia'], polacz=['k-jc-blaszka', 'k-jc-dwie-drogi', 'k-jc-enterocyt'])

karta(plik='C', id='k-jc-blaszka', str='340, 348', t='Pompa kosmkowa: mięśniówka śluzówki',
kr='Miocyty sięgające od blaszki mięśniowej błony śluzowej rytmicznie poruszają kosmkami, co poprawia wchłanianie. Ta mięśniówka rusza też miejscowo fałdami i przepycha chłonkę. Steruje tym splot Meissnera.',
wi='''## Zaplecze
Blaszka właściwa wzdłuż całego jelita cienkiego to luźna tkanka łączna z bogatą siecią naczyń krwionośnych i chłonnych, włóknami nerwowymi, komórkami mięśni gładkich i rozsianą tkanką limfatyczną. Jej wypustki wchodzą głęboko w każdy kosmek, zabierając ze sobą naczynka i nerwy.

## Ruch kosmków
Od blaszki mięśniowej śluzówki odchodzą ku górze miocyty gładkie. Ich rytmiczne skurcze wprawiają kosmki w ruch, dzięki czemu wchłanianie idzie sprawniej.

## Ruch fałdów i chłonki
Ta sama mięśniówka porusza miejscowo fałdy okrężne. Pomaga to chłonce z lakteali płynąć dalej: do naczyń limfatycznych podśluzówki, a potem krezki (błony, na której zawieszone jest jelito).

## Co jeszcze w niej tkwi
W blaszkę właściwą wgłębiają się krypty jelitowe, a w jelicie krętym leżą w niej także duże skupiska grudek chłonnych (kępki Peyera). Razem z rozproszonymi komórkami limfatycznymi daje to pas obrony tuż pod nabłonkiem.

## Szczegóły na kolokwium
Kosmkami ruszają mięśnie związane ze śluzówką, nie gruba błona mięśniowa. Nerwowo zarządza nimi splot podśluzówkowy (Meissnera), część układu autonomicznego, a nie splot Auerbacha. Ich praca służy dwóm celom: lepszemu wchłanianiu i odpływowi limfy. Sama blaszka właściwa to tkanka łączna luźna, a nie nabłonek ani mięsień, choć mięśnie przez nią przechodzą.''',
p=['Blaszka właściwa: naczynia, nerwy, miocyty, tkanka limfatyczna', 'Ruch kosmków: miocyty od blaszki mięśniowej śluzówki', 'Cel: wydajniejsze wchłanianie i odpływ chłonki', 'Droga limfy: lakteal, podśluzówka, krezka', 'Nerw: splot Meissnera'],
zast=['k-jc-blaszka', 'k-jc-kosmek-miesnie'], polacz=['k-jc-kosmek-naczynia', 'k-ogol-uklad-jelitowy'])

karta(plik='C', id='k-jc-enterocyt', str='335, 338', t='Nabłonek kosmka: enterocyt, komórka kubkowa, limfocyt',
kr='Kosmek okrywają głównie enterocyty, wysokie komórki wchłaniające z rąbkiem szczoteczkowym. Rozrzucone między nimi komórki kubkowe dają mucyny, a w samym nabłonku mieszkają też odpornościowe limfocyty śródnabłonkowe.',
wi='''## Enterocyt
Wysoka, walcowata komórka absorpcyjna z owalnym jądrem nisko, przy podstawie. Szczyt kończy się prążkowanym rąbkiem z mikrokosmków, pokrytym powłoką glikoproteinową. Górne części sąsiadów są ze sobą spięte, a cytoplazmę wypełnia mnóstwo mitochondriów.

## Komórka kubkowa
Rozsiana pojedynczo wśród enterocytów. Wydziela mucyny o charakterze glikoproteinowym. Dopiero w świetle jelita chłoną one wodę i robią się śluzem, który zwilża i osłania nabłonek.

## Limfocyt śródnabłonkowy
To komórka odpornościowa mieszkająca między komórkami nabłonka. Rozpoznasz ją po małym, okrągłym jądrze wciśniętym między owalne jądra enterocytów.

## Barwienie
Metoda wykrywająca węglowodany (PAS) dobrze uwidacznia rąbek i komórki kubkowe. Komórki enteroendokrynowe, też rozproszone w nabłonku, trudno wyłowić w zwykłym barwieniu. Enterocyty i komórki kubkowe powstają w kryptach i z czasem złuszczają się na szczycie kosmka.

## Szczegóły na kolokwium
Enterocytów jest najwięcej, komórki kubkowe i enteroendokrynowe są rozproszone. Jądro enterocytu jest owalne i leży u podstawy, jądro limfocytu małe i kuliste. Mucyny uwadniają się w świetle, nie we wnętrzu komórki. Rąbek szczoteczkowy i prążkowany to dwie nazwy tej samej struktury. Mitochondria gęsto upakowane w cytoplazmie należą do obrazu enterocytu z mikroskopu elektronowego.''',
tab=[['Cecha', 'Enterocyt', 'Kubkowa', 'Limfocyt'], ['Rola', 'wchłanianie', 'śluz', 'obrona'], ['Liczebność', 'najliczniejsza', 'rozproszona', 'w nabłonku'], ['Znak', 'rąbek szczoteczkowy', 'mucyny', 'małe kuliste jądro']],
p=['Enterocyt: walcowaty, owalne jądro przy podstawie', 'Rąbek: mikrokosmki z powłoką glikoproteinową', 'Kubkowa: glikoproteinowe mucyny, śluz w świetle', 'Limfocyt: małe okrągłe jądro w nabłonku'],
zast=['k-jc-enterocyt', 'k-jc-kubkowe', 'k-jc-sroodnablonkowe'], polacz=['k-jc-mikrokosmki', 'k-jc-dokrewne', 'k-jc-paneth'])

# ------------------------------------------------------------------ wnetrze enterocytu
karta(plik='C', id='k-jc-mikrokosmki', str='336–337', t='Trzy piętra powierzchni: 3, 10 i 20 razy', kraina='enterocyt',
gdzie_nowe='prześwit w rąbku, przy podstawie mikrokosmków',
kr='Fałdy, kosmki i mikrokosmki to trzy piętra powiększania powierzchni jelita cienkiego: trzykrotne, dziesięciokrotne i dwudziestokrotne. W sumie daje to ponad 200 m², a najwięcej dokłada poziom komórkowy.',
wi='''## Rachunek
Fałdy okrężne powiększają powierzchnię wchłaniania 3 razy. Kosmki jelitowe dokładają mnożnik 10, a mikrokosmki na szczytach enterocytów mnożnik 20. Po złożeniu razem w jelicie cienkim zbiera się ponad 200 metrów kwadratowych.

## Pojedynczy mikrokosmek
To walcowata wypustka błony komórkowej wraz z przylegającą cytoplazmą szczytową. Wewnątrz biegną filamenty aktynowe. Gęsto ustawione obok siebie, tworzą w mikroskopie świetlnym rąbek prążkowany, czyli szczoteczkowy.

## Ile ich jest
Jeden enterocyt nosi ich przeciętnie około 3000. Na milimetrze kwadratowym błony śluzowej mieści się około 200 milionów.

## Po co tyle
Chodzi o to, by jak największa powierzchnia śluzówki stykała się ze składnikami w świetle jelita. Dla narządu nastawionego na wchłanianie to cecha zasadnicza. Fałdy widać bez mikroskopu, a mikrokosmki pokazuje dopiero mikroskop elektronowy.

## Szczegóły na kolokwium
Kolejność mnożników to 3 (fałdy), 10 (kosmki), 20 (mikrokosmki): największy należy do struktur najmniejszych. Nie pomyl 200 m² powierzchni z 200 milionami mikrokosmków na mm². Rdzeń mikrokosmka jest aktynowy. Liczba 3000 odnosi się do jednej komórki, a 200 milionów do milimetra kwadratowego śluzówki. Mikrokosmek to część komórki, a kosmek to wypustka całej błony śluzowej z naczyniami w środku.''',
tab=[['Piętro', 'Czyja wypustka', 'Mnożnik'], ['Fałd okrężny', 'śluzówki i podśluzówki', '×3'], ['Kosmek', 'błony śluzowej', '×10'], ['Mikrokosmek', 'błony komórkowej', '×20']],
p=['Fałdy ×3, kosmki ×10, mikrokosmki ×20', 'Razem: ponad 200 m²', 'Ok. 3000 mikrokosmków na enterocyt', 'Ok. 200 milionów na 1 mm²', 'Rdzeń: filamenty aktynowe'],
zast=['k-jc-powierzchnia', 'k-jc-mikrokosmki'], polacz=['k-jc-faldy', 'k-jc-cukry-bialka', 'k-jc-enterocyt'])

karta(plik='C', id='k-jc-cukry-bialka', str='337, 348', t='Glikokaliks: ostatnie cięcie tuż przy błonie', kraina='enterocyt',
gdzie_nowe='prześwit w rąbku, wśród nitek glikokaliksu',
kr='Dwucukry i dwupeptydy dokańczają rozkładać enzymy enterocytów osadzone w glikokaliksie. Powstałe cukry proste i aminokwasy wchodzą do komórki transportem aktywnym i od razu opuszczają ją od strony podstawy.',
wi='''## Warsztat na powierzchni
Glikokaliks to powłoka na mikrokosmkach. Tkwią w nim disacharydazy i peptydazy, które wytwarzają same enterocyty. Rozkład odbywa się więc tuż przy błonie komórki, która zaraz potem pobierze produkty. Powierzchnia, na której to się dzieje, to rąbek szczoteczkowy: las mikrokosmków z aktynowym wnętrzem, okryty warstwą glikoprotein. Dzięki takiemu położeniu enzymów ostatnie cięcie następuje dokładnie tam, gdzie zaraz jest wejście do komórki.

## Co powstaje
Disacharydazy tną dwucukry, peptydazy dwupeptydy. Efektem są cukry proste oraz aminokwasy, czyli końcowy etap trawienia węglowodanów i łańcuchów peptydowych.

## Przez komórkę
Te małe cząsteczki enterocyt pobiera aktywnie. Przechodzą przez cytoplazmę (transcytoza, przejazd przez komórkę) i natychmiast wychodzą przez powierzchnię podstawną do płynu pozakomórkowego. Dalej przejmuje je krew. Cały przejazd to jedna trasa: wejście od strony światła, droga przez wnętrze komórki i wyjście po przeciwnej stronie, ku tkance łącznej kosmka.

## Szczegóły na kolokwium
Te enzymy pochodzą z enterocytów, nie z trzustki, i są umiejscowione w glikokaliksie. Wchłanianie cukrów i aminokwasów jest aktywne, w przeciwieństwie do biernej dyfuzji lipidów. Wyjście następuje od strony podstawnej, a nie przez szczyt, którym cząsteczki weszły. Disacharydazy nie tną peptydów, a peptydazy cukrów. Produktem końcowym węglowodanów są cukry proste, a polipeptydów aminokwasy, nie dwucukry czy dwupeptydy.''',
p=['Enzymy: disacharydazy i peptydazy z enterocytów', 'Miejsce: glikokaliks na mikrokosmkach', 'Produkty: cukry proste i aminokwasy', 'Wejście: transport aktywny', 'Wyjście: natychmiast przez powierzchnię podstawną'],
zast=['k-jc-cukry-bialka'], polacz=['k-jc-dwie-drogi', 'k-jc-mikrokosmki', 'k-jc-tluszcze'])

karta(plik='C', id='k-jc-tluszcze', str='337–339', t='Tłuszcz: wejście i odbudowa w siateczce gładkiej', kraina='enterocyt',
gdzie_nowe='zatoka między zbiornikami siateczki gładkiej',
kr='Lipazy żołądkowe i trzustkowe rozbierają tłuszcze, a sole żółciowe skupiają je w micele. Do enterocytu lipidy wnikają dyfuzją bierną i z udziałem transportu błonowego, po czym w siateczce gładkiej znów stają się triglicerydami.',
wi='''## Przygotowanie w świetle
Tłuszcz z pokarmu rozkładają dwie grupy lipaz: żołądkowe i trzustkowe. Uwalniają glicerol, monoglicerydy i kwasy tłuszczowe. Sole żółciowe (pod ryciną nazwane kwasami żółciowymi) emulgują tłuszcz na bardzo małe micele.

## Przejście przez błonę
Z miceli lipidy dostają się przez błonę mikrokosmków drogą dyfuzji biernej, a także przy pomocy transportu błonowego. To inna zasada niż przy cukrach i aminokwasach, które enterocyt pobiera aktywnie.

## Odbudowa
W środku produkty trafiają do zbiorników siateczki śródplazmatycznej gładkiej. Tam są ponownie estryfikowane (składane z powrotem) w triglicerydy. Najpierw więc rozbiórka na zewnątrz, żeby dało się przejść przez błonę, a potem odbudowa w środku komórki. Dalszy los, czyli opakowanie w białka, rozgrywa się w siateczce szorstkiej i aparacie Golgiego.

## Szczegóły na kolokwium
Lipidy nie są pobierane transportem aktywnym jak cukry, tylko dyfuzją bierną i transportem błonowym. Resynteza triglicerydów przypada na siateczkę gładką. Lipazy pochodzą z żołądka i z trzustki. Sole żółciowe emulgują, a trawieniem zajmują się lipazy. Micele mają związek z etapem w świetle, chylomikrony dopiero z etapem we wnętrzu komórki. Nie pomyl obu nazw w zadaniu testowym.''',
tab=[['Etap', 'Gdzie', 'Co działa'], ['Trawienie', 'światło', 'lipazy żołądka i trzustki'], ['Emulgowanie', 'światło', 'sole żółciowe, micele'], ['Wejście', 'błona enterocytu', 'dyfuzja i transport błonowy'], ['Resynteza', 'siateczka gładka', 'powstają triglicerydy']],
p=['Lipazy: żołądkowe i trzustkowe', 'Micele: dzięki solom żółciowym', 'Wejście: dyfuzja bierna i transport błonowy', 'Siateczka gładka: ponowne triglicerydy'],
zast=['k-jc-tluszcze'], polacz=['k-jc-chylomikrony', 'k-jc-cukry-bialka', 'k-jc-dwie-drogi'])

karta(plik='C', id='k-jc-chylomikrony', str='338–339, 348', t='Chylomikron: pakowanie i wyjście bokiem', kraina='enterocyt',
gdzie_nowe='pod aparatem Golgiego',
kr='Odbudowane triglicerydy dostają białkową otoczkę i w aparacie Golgiego, razem z apoproteinami, stają się chylomikronami. Pęcherzyki wiozą je do błony bocznej, skąd egzocytozą trafiają do przestrzeni między komórkami.',
wi='''## Skąd białko
Otoczka wymaga białek, a te powstają w siateczce śródplazmatycznej szorstkiej. W aparacie Golgiego syntetyzowane są z kolei lipoproteiny i glikoproteiny.

## Pakowanie
Triglicerydy dostają cienką warstwę białek i łączą się z apoproteinami w kompleksy: chylomikrony. Chylomikron to po prostu zespół lipidów i białek. Kompleksy te zostają upakowane w pęcherzyki. W ten sposób tłuszcz, który wszedł przez szczyt komórki w kawałkach, opuszcza ją złożony na nowo i opakowany jako lipoproteina.

## Wyjście z komórki
Pęcherzyki płyną do błony bocznej, gdzie zawartość zostaje wyrzucona egzocytozą (wypuszczeniem pęcherzyka na zewnątrz) do przestrzeni zewnątrzkomórkowej. Mówi się więc o uwalnianiu z powierzchni podstawno-bocznej. Stamtąd chylomikrony wędrują do blaszki właściwej.

## Szczegóły na kolokwium
Kolejność stacji: siateczka gładka (triglicerydy), siateczka szorstka (białka), aparat Golgiego (chylomikrony), błona boczna (egzocytoza). Komórka nie oddaje ich od strony światła. Apoproteiny łączą się z tłuszczem w aparacie Golgiego. Chylomikron nie jest micelą: micela powstaje w świetle z udziałem soli żółciowych, chylomikron w enterocycie z udziałem apoprotein. Dalsza droga z przestrzeni międzykomórkowej to temat osobnej karty. Uwalnianie nie zachodzi po szczytowej stronie z mikrokosmkami.''',
p=['Siateczka szorstka: białka otoczki', 'Golgi: chylomikrony z apoproteinami', 'Chylomikron: kompleks lipidów i białek', 'Wyjście: egzocytoza z błony bocznej', 'Potem: ku blaszce właściwej'],
zast=['k-jc-tluszcze-ser', 'k-jc-chylomikrony'], polacz=['k-jc-tluszcze', 'k-jc-dwie-drogi'])

karta(plik='C', id='k-jc-dwie-drogi', str='337–339, 348', t='Dwie drogi z enterocytu: krew czy chłonka', kraina='enterocyt', nowa=True,
gdzie_nowe='blaszka właściwa, między włośniczką a naczyniem mleczowym', miejsce={'typ': 'warstwa', 'opis': 'blaszka właściwa, między włośniczką a naczyniem mleczowym'},
la='vas lymphaticum centrale (lacteale)', en='Capillary and lacteal routes of absorption',
kr='Cukry proste, aminokwasy, glicerol oraz krótkie i średnie kwasy tłuszczowe odpływają z krwią. Chylomikrony idą inaczej: w większości wnikają do włosowatego naczynia chłonnego, lakteala, w osi kosmka.',
wi='''## Droga krwi
Pod nabłonkiem czekają porowate naczynia włosowate. Przyjmują cukry proste i aminokwasy, które opuściły enterocyt przez jego dolną powierzchnię. Trafiają tam również glicerol oraz kwasy tłuszczowe o krótkim i średnim łańcuchu.

## Droga chłonki
Chylomikrony, wyrzucone z boków komórki, przechodzą przez blaszkę właściwą. Większość z nich wnika do szerokiego naczynia limfatycznego w środku kosmka, czyli lakteala. Stąd chłonka płynie dalej do naczyń podśluzówki i krezki.

## Co popycha chłonkę
Ruchy mięśniówki błony śluzowej pomagają przesuwać chłonkę z lakteali dalej, a kurczące się kosmki poprawiają wydajność całego wchłaniania. Oba układy naczyń leżą w tym samym rdzeniu kosmka, o włos od siebie, lecz zbierają inny ładunek.

## Gdy komórka szwankuje
Obie drogi zaczynają się w enterocycie. Kiedy stan zapalny niszczy te komórki, jak w celiakii, maleje wchłanianie składników odżywczych w ogóle, niezależnie od tego, którędy miały odpłynąć.

## Szczegóły na kolokwium
Nie każdy produkt trawienia tłuszczu trafia do limfy: glicerol oraz krótko- i średniołańcuchowe kwasy tłuszczowe idą do krwi. Do lakteali idzie większość chylomikronów, a nie bez wyjątku wszystkie. Cukry i aminokwasy odbierają naczynia włosowate. Centralnie w kosmku leży naczynie chłonne, a wokół niego sieć drobnych naczyń krwionośnych.''',
tab=[['Cecha', 'Krew', 'Chłonka'], ['Naczynie', 'włosowate, porowate', 'lakteal'], ['Ładunek', 'cukry, aminokwasy, glicerol, krótsze kwasy tłuszczowe', 'chylomikrony'], ['Położenie', 'pod nabłonkiem kosmka', 'w osi kosmka']],
p=['Do krwi: cukry proste, aminokwasy, glicerol', 'Do krwi też: kwasy o krótkim i średnim łańcuchu', 'Do lakteala: większość chylomikronów', 'Naczynia włosowate porowate, lakteal centralny'],
zast=[], polacz=['k-jc-chylomikrony', 'k-jc-cukry-bialka', 'k-jc-kosmek-naczynia'])

# ------------------------------------------------------------------ czcze (krypty)
karta(plik='C', id='k-jc-paneth', str='338, 340, 348', t='Komórki Panetha: broń na dnie krypty',
kr='Komórki Panetha to egzokrynne komórki z dna krypt, leżące niżej niż macierzyste. Ich duże, kwasochłonne ziarnistości zawierają lizozym, fosfolipazę A2 i defensyny, które rozkładają drobnoustroje.',
wi='''## Adres
Szukaj ich u podstawy krypty jelitowej, poniżej strefy komórek macierzystych. Są egzokrynne (wydzielają na powierzchnię, a nie do krwi).

## Po czym poznać
Część szczytowa cytoplazmy jest wypchana dużymi ziarnami, które są kwasochłonne (chętnie chłoną barwniki kwaśne).

## Amunicja
W ziarnach są trzy rodzaje związków: lizozym, fosfolipaza A2 oraz defensyny, opisane w podręczniku jako hydrofobowe peptydazy. Wiążą się z błoną drobnoustrojów i ze ścianą komórkową bakterii, po czym je rozkładają. Każde uderzenie trafia więc w osłony drobnoustroju. To sprawia, że komórki Panetha są ważnym ogniwem odporności wrodzonej i regulują mikrośrodowisko (najbliższe otoczenie) krypty, w którym tuż obok dzielą się komórki odnawiające cały nabłonek.

## Gdy ich brakuje
Mniej komórek Panetha to słabsza ochrona, więc bakterii w jelicie przybywa.

## Szczegóły na kolokwium
Leżą poniżej komórek macierzystych, nie nad nimi. Są egzokrynne, nie dokrewne. Trzy składniki ziaren to lizozym, fosfolipaza A2 i defensyny. Ziarnistości są kwasochłonne i zajmują szczyt komórki. Ich ubytek oznacza gorszą kontrolę bakterii, nie gorsze trawienie tłuszczów ani mniej śluzu. Szukaj ich na dnie krypty, nigdy na szczycie kosmka. Defensyny w ziarnistościach to ich znak rozpoznawczy.''',
p=['Dno krypty, poniżej komórek macierzystych', 'Egzokrynne, duże kwasochłonne ziarnistości', 'Lizozym, fosfolipaza A2, defensyny', 'Odporność wrodzona i mikrośrodowisko krypty'],
zast=['k-jc-paneth', 'k-d-panetha'], polacz=['k-jc-macierzyste', 'k-jc-malt'])

karta(plik='C', id='k-jc-macierzyste', str='335, 340, 348', t='Odnowa nabłonka: z krypty na szczyt kosmka',
kr='Nabłonek jelita cienkiego odnawia się z pluripotentnych komórek macierzystych w kryptach. Potomne komórki suną na kosmek, po drodze dojrzewają i w ciągu tygodnia złuszczają się na jego szczycie.',
wi='''## Rezerwa w krypcie
Wyściółka krypt to mieszanka komórek już ukształtowanych i pluripotentnych (zdolnych dać różne typy) komórek macierzystych. Z nich powstają wszystkie rodzaje komórek nabłonka jelita cienkiego. Skupiają się bliżej ujścia krypty, powyżej komórek Panetha.

## Wędrówka
Potomstwo pomału wychodzi z krypty wraz z przyrastającym nabłonkiem. Po drodze przybiera postać enterocytów, komórek kubkowych albo enteroendokrynowych. Dalej przesuwa się po kosmku, by w ciągu tygodnia odpaść na jego wierzchołku. W całym jelicie ubywają w ten sposób miliardy komórek na dobę.

## Wyjątek
Komórki Panetha też są potomkami tych macierzystych, ale nie ruszają w górę: zostają na dnie gruczołów.

## Kto gdzie siedzi
Od dołu idąc: komórki Panetha, nad nimi macierzyste, bliżej ujścia i wyżej komórki dojrzewające, a na kosmku gotowe enterocyty oraz kubkowe. Nabłonek jest ciągły, więc ta wędrówka nie przerywa wyściółki.

## Szczegóły na kolokwium
Podziały odbywają się w kryptach, a złuszczanie na szczytach kosmków, nigdy na odwrót. Z macierzystych powstają przede wszystkim enterocyty i komórki kubkowe. Gdy wymiana komórek zwalnia, brakuje nabłonka jednowarstwowego walcowatego, bo właśnie taki okrywa kosmki. Pluripotentne to te, które mogą dać każdy z typów komórek tego nabłonka.''',
p=['Komórki macierzyste: w kryptach, pluripotentne', 'Dają: enterocyty, kubkowe, enteroendokrynowe, Panetha', 'Droga: krypta, kosmek, szczyt', 'Czas: do tygodnia; dziennie miliardy komórek', 'Nabłonek: jednowarstwowy walcowaty'],
zast=['k-jc-krypty', 'k-jc-macierzyste', 'k-jc-odnowa', 'k-d-antybiotyk'], polacz=['k-jc-paneth', 'k-jc-enterocyt', 'k-jc-faldy'])

# ------------------------------------------------------------------ krete
karta(plik='C', id='k-jc-malt', str='340, 342', t='Komórki M i kępki Peyera: pobieranie próbek',
kr='W jelicie krętym duże skupiska grudek chłonnych, kępki Peyera, leżą pod komórkami M. Komórka M przerzuca drobnoustroje przez nabłonek wprost do kieszonki z limfocytami i makrofagami.',
wi='''## Kępki Peyera
W blaszce właściwej i w podśluzówce jelita krętego mocno rozbudowana jest tkanka MALT (limfatyczna, związana z błonami śluzowymi). Duże zbiorowiska jej grudek nazywa się kępkami Peyera. Nad nimi w nabłonku leżą komórki M.

## Komórka M
To wyjątkowa komórka nabłonka, której zadaniem jest przenosić patogeny i inne drobnoustroje na drugą stronę wyściółki. Od dołu i z boków jej błona wpukla się głęboko i tworzy kieszeń, w której siedzą limfocyty oraz makrofagi.

## Po co wpuszczać intruzów
Stałe pobieranie mikrobów z jelita przez komórki M i przez komórki odpornościowe czekające pod nimi to ważny element obrony błony śluzowej. Obrońcy spotykają się dzięki temu z tym, co akurat płynie w świetle. Komórka M działa tu jak brama, a limfocyty i makrofagi z kieszonki oraz z grudek pod spodem są odbiorcami tego, co przez nią przejdzie.

## Szczegóły na kolokwium
Komórki M występują głównie w jelicie krętym, co nie znaczy, że wyłącznie tam. Kieszonka jest po stronie podstawno-bocznej, nie szczytowej. W niej są limfocyty i makrofagi. Kępki Peyera obejmują blaszkę właściwą i podśluzówkę. Komórka M należy do nabłonka, a nie do grudki.''',
p=['Kępki Peyera: skupiska grudek w jelicie krętym', 'Komórki M: nad grudkami, głównie w krętym', 'Kieszonka: podstawno-boczna, z limfocytami i makrofagami', 'Rola: przenoszenie drobnoustrojów przez nabłonek'],
zast=['k-jc-malt', 'k-jc-komorki-m'], polacz=['k-ogol-malt', 'k-d-wyrostek', 'k-jc-paneth'])

karta(plik='C', id='k-jc-crohn', str='335, 342', t='Celiakia a choroba Crohna: gdy jelito przestaje wchłaniać',
kr='Obie choroby są przewlekłe i upośledzają wchłanianie. Celiakia to reakcja na gluten, która niszczy kosmki. Choroba Leśniowskiego-Crohna to zapalenie o złożonym podłożu, które może objąć całą grubość ściany.',
wi='''## Celiakia
Układ odpornościowy reaguje przeciw glutenowi albo innym białkom pszenicy i pozostałych zbóż. Powstaje stan zapalny, który uszkadza enterocyty błony śluzowej jelita cienkiego. Kosmki ulegają uszkodzeniu lub zniszczeniu, a skutkiem jest zespół złego wchłaniania. Kosmki rozbudowują powierzchnię śluzówki, więc ich utrata oznacza mniejsze pole do pracy.

## Choroba Crohna
To przewlekłe zapalenie jelit, najczęściej jelita krętego albo okrężnicy. Przypis tłumacza dodaje, że może trafić na dowolny fragment przewodu pokarmowego. Przyczyna nie jest dobrze poznana: współgrają czynniki genetyczne, środowiskowe i immunologiczne. Limfocyty są nadmiernie pobudzone.

## Co je łączy
W obu udział ma układ odpornościowy i obie mogą upośledzić wchłanianie. Dzieli je wyzwalacz oraz głębokość zmian.

## Jak głęboko i z jakim skutkiem
Zapalenie w chorobie Crohna może zająć jedną warstwę ściany albo wszystkie. Chory ma ból, miejscowe krwawienia, kłopoty z wchłanianiem i biegunkę.

## Szczegóły na kolokwium
Wyraźnie wskazany winowajca (gluten) należy do celiakii, nie do Crohna. Celiakia dotyczy błony śluzowej jelita cienkiego, Crohn może dotyczyć całej grubości ściany i różnych odcinków. Słowo „najczęściej” przy jelicie krętym i okrężnicy nie znaczy „wyłącznie”. W celiakii uszkodzone są enterocyty, a w chorobie Crohna nadmiernie czynne są limfocyty.''',
tab=[['Cecha', 'Celiakia', 'Crohn'], ['Miejsce', 'śluzówka jelita cienkiego', 'najczęściej kręte lub okrężnica'], ['Przyczyna', 'reakcja na gluten', 'geny, środowisko, odporność'], ['Uszkodzenie', 'kosmki i enterocyty', 'jedna lub wszystkie warstwy'], ['Skutek', 'złe wchłanianie', 'ból, krwawienia, biegunka']],
p=['Celiakia: gluten, zniszczone kosmki, złe wchłanianie', 'Crohn: najczęściej jelito kręte i okrężnica', 'Przyczyna Crohna: słabo poznana, wieloczynnikowa', 'Crohn: może zająć wszystkie warstwy'],
zast=['k-jc-crohn', 'k-jc-celiakia'], polacz=['k-jc-enterocyt', 'k-jc-malt', 'k-jc-faldy'])

# ================================================================== D: jelito grube i odbyt
karta(plik='D', id='k-d-tab-cienkie', str='335, 340, 342, 347', t='Dwunastnica, czcze czy kręte? Klucz do preparatu',
kr='Trzy odcinki jelita cienkiego mają podobny plan. Rozróżnia je to, co dochodzi ekstra: gruczoły Brunnera w dwunastnicy, najlepiej wykształcone fałdy w jelicie czczym, kępki Peyera w krętym.',
wi='''## Wspólny plan
Każdy odcinek ma fałdy, kosmki, krypty i dwie warstwy błony mięśniowej, a z wierzchu przeważnie surowiczą. W podśluzówce biegną większe naczynia krwionośne i chłonne, w tym liczne naczynia drenujące. Sama mięśniówka niczego nie rozstrzyga: patrz na śluzówkę i podśluzówkę.

## Dwunastnica
W części bliższej podśluzówkę wypełniają płaciki gruczołów dwunastniczych. Ich obecność właściwie zamyka sprawę.

## Czcze i kręte
W jelicie czczym fałdy okrężne są najokazalsze, a nie ma tu osobnego gruczołu rozpoznawczego. W jelicie krętym w blaszce właściwej i podśluzówce widać duże skupiska grudek chłonnych, kępki Peyera, przykryte komórkami M.

## Od czego zacząć
Najpierw szukaj gruczołów w podśluzówce: jeśli są, masz dwunastnicę. Potem szukaj dużych skupisk grudek: to kręte. Gdy nie ma ani jednego, ani drugiego, a fałdy są okazałe, najpewniej oglądasz jelito czcze.

## Szczegóły na kolokwium
Gruczoły Brunnera należą do dwunastnicy, kępki Peyera do krętego. Jelito czcze wyróżnia fałd, nie gruczoł. Kępki Peyera mogą, ale nie muszą być widoczne na danym skrawku jelita krętego: tabela w podręczniku mówi o ich możliwej obecności. Mięśniówka nie różnicuje odcinków. Kosmki i krypty są we wszystkich trzech częściach, więc same nie pomagają.''',
tab=[['Cecha', 'Dwunastnica', 'Czcze', 'Kręte'], ['Wyróżnik', 'gruczoły Brunnera', 'najlepsze fałdy', 'kępki Peyera'], ['Warstwa', 'głównie podśluzowa', 'śluzowa i podśluzowa', 'blaszka właściwa i podśluzowa'], ['Mięśniówka', 'nie różnicuje', 'nie różnicuje', 'nie różnicuje']],
p=['Dwunastnica: gruczoły Brunnera', 'Czcze: najlepiej wykształcone fałdy', 'Kręte: kępki Peyera i komórki M', 'Mięśniówka nie rozróżnia odcinków'],
zast=['k-d-tab-cienkie', 'k-jc-podsluzowa'], polacz=['k-jc-brunner', 'k-jc-faldy', 'k-jc-malt'])

karta(plik='D', id='k-d-sluzowka', str='342, 344–345, 349', t='Jelito grube bez kosmków: czym różni się od cienkiego',
kr='Śluzówka jelita grubego nie ma kosmków, a większe fałdy pojawiają się dopiero w odbytnicy. Prawie całą jej grubość zajmują gęsto ustawione, krótkie, proste gruczoły cewkowe.',
wi='''## Płaski krajobraz
Za jelitem krętym znika las kosmków. W kątnicy i okrężnicy wyściółka ma co najwyżej płytkie fałdy, a wyraźnych, dużych fałdów nie ma aż do odbytnicy, która jest tu wyjątkiem.

## Gruczoły
Na całej długości błonę śluzową wypełniają gruczoły jelitowe: proste cewki, których są miliony. Schodzą w głąb aż po blaszkę mięśniową śluzówki, więc na przekroju wyściółka wygląda jak rząd stojących obok siebie rurek.

## Dla porównania
W jelicie cienkim oprócz gruczołów są jeszcze kosmki i stałe fałdy. W grubym z tych trzech poziomów zostały gruczoły, których ujścia widać jako drobne otwory na równej powierzchni.

## Wymiary względne
Jelito grube jest wyraźnie krótsze od cienkiego: ma mniej niż jedną trzecią jego długości. Jest za to szersze.

## Szczegóły na kolokwium
Brak kosmków to cecha całego jelita grubego. Brak większych fałdów ma wyjątek: odbytnicę. Długość to mniej niż jedna trzecia jelita cienkiego, a nie połowa. Gruczoły są krótkie, proste i cewkowe, nie rozgałęzione. Wypełniają śluzówkę na całym przebiegu, nie tylko w kątnicy. Płytkie fałdy to nie to samo co fałdy okrężne jelita cienkiego. Kosmków nie ma też w odbytnicy, mimo że ma ona większe fałdy.''',
tab=[['Cecha', 'Jelito cienkie', 'Jelito grube'], ['Kosmki', 'są', 'nie ma'], ['Duże fałdy', 'okrężne', 'tylko w odbytnicy'], ['Gruczoły', 'krypty między kosmkami', 'gęste proste cewki'], ['Długość', 'dłuższe', 'mniej niż 1/3 cienkiego']],
p=['Brak kosmków na całej długości', 'Większe fałdy: wyłącznie odbytnica', 'Gruczoły: krótkie, proste, cewkowe, miliony', 'Długość: mniej niż 1/3 jelita cienkiego'],
zast=['k-d-sluzowka'], polacz=['k-d-gruczoly', 'k-d-tasmy', 'k-d-odbytnica'])

karta(plik='D', id='k-d-malt', str='343, 346', t='Skąd tyle limfocytów w jelicie grubym', kraina='sciana-wyrostka',
gdzie_nowe='blaszka właściwa, za pęczkiem włókien',
kr='Blaszka właściwa jelita grubego jest pełna komórek limfatycznych i grudek, które często sięgają podśluzówki. Tę obfitość tkanki MALT (limfatycznej) tłumaczy wielka liczba bakterii żyjących w świetle.',
wi='''## Straż pod nabłonkiem
Między gruczołami leży blaszka właściwa gęsto zasiedlona przez wolne limfocyty. Pojedyncze limfocyty wchodzą też do samego nabłonka i na przekroju widać je między wysokimi komórkami gruczołu.

## Grudki
Oprócz rozproszonych komórek są tu grudki chłonne. Wiele z nich nie mieści się w śluzówce i sięga aż do błony podśluzowej. Dlatego na skrawku okrężnicy okrągłe skupiska limfocytów można zobaczyć po obu stronach blaszki mięśniowej śluzówki.

## Powód
Podręcznik wiąże to bogactwo z liczną populacją bakterii, które żyją w świetle jelita grubego. Po jednej stronie nabłonka są więc mikroby, a po drugiej rozbudowana tkanka MALT (limfatyczna, związana z błonami śluzowymi).

## Na preparacie
Poprzecznie przecięte gruczoły wyglądają jak pierścienie komórek wokół światła. Przestrzenie między pierścieniami zajmuje właśnie ta blaszka, usiana drobnymi jądrami limfocytów.

## Szczegóły na kolokwium
Limfocyty występują zarówno w blaszce właściwej, jak i w nabłonku. Grudki często, choć nie zawsze, schodzą do podśluzówki. Obfitość tkanki limfatycznej ma związek z bakteriami w świetle, a nie z obecnością kosmków, których tu w ogóle nie ma. MALT to skrót od tkanki limfatycznej błon śluzowych.''',
p=['Blaszka właściwa: wolne limfocyty i grudki', 'Grudki: często do podśluzówki', 'Limfocyty także w nabłonku', 'Powód: liczne bakterie w świetle'],
zast=['k-d-malt'], polacz=['k-d-wyrostek', 'k-ogol-malt', 'k-jc-malt'])

karta(plik='D', id='k-d-wyrostek', str='340, 342–344', t='Wyrostek, kępki Peyera, grudki okrężnicy: porównanie', kraina='sciana-wyrostka',
gdzie_nowe='jasny środek grudki', en='Appendix and intestinal lymphoid tissue', la='appendix vermiformis',
kr='Wyrostek robaczkowy prawie nic nie wchłania, ale należy do ważnych części tkanki limfatycznej jelita. Zestaw go z kępkami Peyera jelita krętego i z grudkami okrężnicy: to trzy miejsca tej samej obrony.',
wi='''## Wyrostek
To cienkie przedłużenie kątnicy. Jako powierzchnia wchłaniająca niemal się nie liczy, natomiast wnosi istotny udział do tkanki MALT.

## Kępki Peyera
W jelicie krętym duże skupiska grudek leżą w śluzówce i podśluzówce, a nad nimi siedzą komórki M, które dostarczają im drobnoustrojów. Ten punkt obrony mieści się w odcinku pełnym kosmków, czyli nastawionym na wchłanianie.

## Okrężnica
Grudki są tu rozsiane w blaszce właściwej i często sięgają podśluzówki. Ich liczność tłumaczy bogate życie bakteryjne światła. Sama okrężnica odbiera z treści wodę i elektrolity.

## Po co to zestawiać
Wszystkie trzy to siedziby tkanki MALT w przewodzie pokarmowym. Różni je sąsiedztwo: kosmki i wchłanianie w jelicie krętym, płaska śluzówka z gruczołami w okrężnicy oraz cienki wyrostek, który pobieraniem treści prawie się nie zajmuje. W wyrostku, jak w całym jelicie grubym, nie szukaj kosmków.

## Szczegóły na kolokwium
Komórki M i kępki Peyera kojarz przede wszystkim z jelitem krętym. Wyrostek wchłania minimalnie, okrężnica wchłania wodę i elektrolity, jelito kręte składniki odżywcze. Wyrostek należy do jelita grubego, nie cienkiego. O kępkach Peyera mówi się przy jelicie krętym, a nie przy kątnicy ani okrężnicy.''',
tab=[['Cecha', 'Wyrostek', 'Kępki Peyera', 'Grudki okrężnicy'], ['Odcinek', 'jelito grube', 'jelito kręte', 'jelito grube'], ['Wchłanianie', 'minimalne', 'składniki odżywcze', 'woda i elektrolity'], ['Znak', 'przedłużenie kątnicy', 'komórki M nad grudkami', 'grudki do podśluzówki']],
p=['Wyrostek: wchłanianie minimalne, ważny składnik MALT', 'Kępki Peyera: jelito kręte, pod komórkami M', 'Okrężnica: grudki często aż do podśluzówki'],
zast=['k-d-wyrostek', 'k-d-wyrostek-rakowiak'], polacz=['k-d-malt', 'k-jc-malt', 'k-boch-d-wyrostek'])

karta(plik='D', id='k-d-tasmy', str='343–345, 347, 349', t='Ściana okrężnicy: taśmy, haustra, przyczepki',
kr='W okrężnicy podłużne włókna błony mięśniowej zbierają się w trzy oddzielne taśmy, które kształtują haustra i pędzą kał ku odbytnicy. Z zewnątrz na ścianie wiszą tłuszczowe przyczepki.',
wi='''## Inna mięśniówka
Są tu dwie warstwy, okrężna i podłużna. Różnica w porównaniu z jelitem cienkim dotyczy zewnętrznej: włókna podłużne nie otaczają rury równym płaszczem, lecz biegną trzema osobnymi pasmami, rozmieszczonymi równomiernie. To taśmy okrężnicy.

## Haustra i ruch
Taśmy nadają ścianie kształt szeregu workowatych wypukleń, czyli haustrów. Same pasma, zbudowane z mięśni gładkich, wytwarzają falę perystaltyczną, która przesuwa kał do odbytnicy.

## Od środka na zewnątrz
Pod śluzówką leży dobrze unaczyniona błona podśluzowa bez szczególnych cech rozpoznawczych. Na zewnątrz jelito okrywa w większości błona surowicza. Obejmuje ona części wewnątrzotrzewnowe i przechodzi ciągle w surowiczą krezki. Zwisają z niej drobne, uszypułowane (na szypułkach) grudki tłuszczu: przyczepki sieciowe.

## Trzy znaki z zewnątrz
Patrząc na okrężnicę, widzisz pasma biegnące wzdłuż, szereg wypukleń i tłuszczowe wisiorki. W jelicie cienkim warstwa podłużna nie jest rozbita na pasma, więc takiego rysunku tam nie ma.

## Szczegóły na kolokwium
Taśmy leżą w błonie mięśniowej, nie w surowiczej ani w blaszce właściwej. Są trzy i należą do warstwy zewnętrznej, podłużnej, nie okrężnej. Przyczepki sieciowe to tłuszcz na surowiczej. Haustra kształtują się dzięki taśmom. Podśluzówka nie ma tu cech rozpoznawczych, więc szukaj ich w mięśniówce.''',
tab=[['Warstwa', 'Cecha w okrężnicy'], ['Śluzowa', 'gruczoły, bez kosmków'], ['Podśluzowa', 'dobrze unaczyniona'], ['Mięśniowa', 'okrężna i trzy taśmy'], ['Surowicza', 'przyczepki sieciowe']],
p=['Trzy taśmy: podłużna warstwa mięśni', 'Haustra: workowate wypuklenia ściany', 'Taśmy dają falę ku odbytnicy', 'Przyczepki: tłuszcz na surowiczej'],
zast=['k-d-tasmy', 'k-d-haustry', 'k-d-warstwy', 'k-d-tab-grube', 'k-d-surowicza'], polacz=['k-d-uchylki', 'k-d-sluzowka', 'k-boch-d-wstepujaca'])

karta(plik='D', id='k-d-gruczoly', str='342–343, 346', t='Gruczoł jelita grubego: kto w nim mieszka', kraina='miedzy-kolonocytami',
gdzie_nowe='pod brzuchem komórki kubkowej',
kr='Gruczoły okrężnicy i jej powierzchnię wyścielają komórki absorpcyjne, kubkowe i nieliczne enteroendokrynowe. Kubków przybywa w stronę odbytnicy, a komórki macierzyste siedzą w dolnej trzeciej części każdej cewki.',
wi='''## Obsada
Gruczoły są proste, krótkie i cewkowe, a ich ujścia otwierają się wprost na płaską, pozbawioną kosmków powierzchnię. Ściany cewki i tę powierzchnię pokrywa ten sam zestaw komórek: kolonocyty, komórki kubkowe i niewielka domieszka enteroendokrynowych. W samym gruczole na pierwszy plan wychodzą dwa typy: kubkowe oraz walcowate, nastawione na pobieranie wody.

## Układ na przekroju
Jednowarstwowy nabłonek walcowaty otacza wieńcem światło cewki, a z zewnątrz obejmuje ją blaszka właściwa.

## Śluz
Komórki kubkowe produkują śluz, który powleka i zwilża powierzchnię śliską warstwą. Ich udział rośnie w miarę posuwania się wzdłuż okrężnicy, a dużo jest ich także w odbytnicy.

## Nisza odnowy
Komórki macierzyste nabłonka zajmują dolną jedną trzecią długości każdego gruczołu.

## Szczegóły na kolokwium
Macierzyste są w dolnej jednej trzeciej, nie w całej cewce ani przy ujściu. Komórek enteroendokrynowych jest mało. Wśród komórek okrężnicy nie wymienia się komórek Panetha, które tak wyróżniają krypty jelita cienkiego. Kubkowych przybywa ku końcowi przewodu, nie ubywa. Gruczoł jelitowy to nie to samo co kosmek: gruczoł wnika w głąb śluzówki, a kosmek wystaje do światła i w jelicie grubym w ogóle go nie ma. Dwa główne typy komórek to kubkowe i absorpcyjne.''',
tab=[['Cecha', 'Krypta cienkiego', 'Gruczoł grubego'], ['Komórki macierzyste', 'powyżej komórek Panetha', 'dolna 1/3'], ['Komórki Panetha', 'na dnie', 'niewymienione'], ['Otoczenie', 'między kosmkami', 'bez kosmków']],
p=['Komórki: absorpcyjne, kubkowe, nieliczne dokrewne', 'Kubkowych przybywa ku odbytnicy', 'Macierzyste: dolna 1/3 gruczołu', 'Panetha nie są tu wymieniane'],
zast=['k-d-gruczoly', 'k-d-kubkowe', 'k-d-macierzyste'], polacz=['k-d-kolonocyt', 'k-jc-macierzyste', 'k-d-sluzowka'])

karta(plik='D', id='k-d-kolonocyt', str='342, 346', t='Sód pierwszy, woda za nim', kraina='miedzy-kolonocytami',
gdzie_nowe='poszerzenie szczeliny między wypustkami',
kr='Kolonocyt aktywnie pompuje sód przez swoją powierzchnię boczno-podstawną, a woda podąża za nim biernie. Ślady tego ruchu to poszerzone szczeliny między komórkami z zazębionymi wypustkami.',
wi='''## Miejsce pracy
Kolonocyty to walcowate komórki absorpcyjne gruczołów i powierzchni jelita grubego. Ich zadaniem jest odciągać z treści wodę i elektrolity, z czego w końcu zostaje kał.

## Kolejność
Najpierw komórka aktywnie przerzuca sód przez boki i podstawę. Dopiero za nim przemieszcza się woda, już bez nakładu energii, czyli biernie. Kiedy okrężnica nie odbiera wody z kału, stolec pozostaje płynny.

## Co z tego zostaje
Woda i elektrolity przechodzą przez nabłonek w głąb ściany, a to, co nie zostało wchłonięte, gęstnieje i jako kał wędruje do odbytnicy. Do tej pracy nie potrzeba kosmków: wystarczają gruczoły i płaska powierzchnia.

## Ślady w mikroskopie
Przestrzenie między sąsiednimi komórkami są rozepchnięte, a wsunięte w siebie palczaste wypustki błon bocznych wyglądają jak splecione palce. Podręcznik czyta ten obraz jako znak intensywnego przenoszenia płynu. Na szczycie komórki mają krótkie, nieregularne mikrokosmki.

## Szczegóły na kolokwium
Aktywny jest transport sodu, a wchłanianie samej wody jest bierne. Pompowanie dotyczy powierzchni boczno-podstawnej, nie szczytowej. Szerokie szczeliny boczne to oznaka pracy przy wodzie. Mikrokosmki są krótkie i nieregularne, nie tworzą równego rąbka. Sód idzie pierwszy, woda druga, nigdy na odwrót.''',
p=['Aktywnie: sód z boków i podstawy', 'Biernie: woda za sodem', 'Poszerzone przestrzenie międzykomórkowe', 'Mikrokosmki krótkie i nieregularne'],
zast=['k-d-kolonocyt', 'k-d-woda'], polacz=['k-d-gruczoly', 'k-d-kolonocyt-enterocyt'])

karta(plik='D', id='k-d-kolonocyt-enterocyt', str='337–338, 342, 346', t='Kolonocyt a enterocyt: dwie komórki wchłaniające', kraina='miedzy-kolonocytami', nowa=True,
gdzie_nowe='zatoczka tuż pod połączeniami między komórkami', miejsce={'typ': 'komorka', 'opis': 'zatoczka tuż pod połączeniami między komórkami'},
la='colonocytus et enterocytus', en='Colonocyte versus enterocyte',
kr='Obie komórki są walcowate i mają mikrokosmki. Enterocyt nosi gęsty, uporządkowany rąbek z glikokaliksem i enzymami, a kolonocyt krótkie, nieregularne wypustki i szerokie przestrzenie po bokach.',
wi='''## Co je łączy
To komórki wchłaniające jednowarstwowego nabłonka jelit: wysokie, walcowate, z mikrokosmkami po stronie światła. Obie mają za zadanie przenieść coś ze światła przez siebie dalej, w głąb ściany, i obie powstają z komórek macierzystych w zagłębieniach nabłonka.

## Enterocyt
Żyje w jelicie cienkim, na kosmkach. Jego rąbek szczoteczkowy jest gęsty i równy, pokryty glikokaliksem, w którym siedzą disacharydazy i peptydazy. Specjalizuje się w pobieraniu cukrów, aminokwasów i lipidów. Jądro ma owalne, przy podstawie, a po około tygodniu od powstania w krypcie złuszcza się ze szczytu kosmka.

## Kolonocyt
Mieszka w jelicie grubym, w gruczołach i na powierzchni. Mikrokosmki ma krótkie i nieregularne, a przestrzenie między komórkami poszerzone. Zajmuje się wodą oraz elektrolitami. Jego macierzyste zaplecze leży w dolnej jednej trzeciej gruczołu.

## Na preparacie
Enterocyt leży na palczastej wypustce śluzówki, kolonocyt na płaskim terenie lub w prostej cewce. Już samo otoczenie podpowiada, którą komórkę oglądasz.

## Szczegóły na kolokwium
Gęsty, uporządkowany rąbek to znak enterocytu. Poszerzone szczeliny boczne to znak kolonocytu. Enzymy powierzchniowe należą do enterocytu. Aktywne pompowanie sodu przez błonę boczno-podstawną wyjaśnia, jak okrężnica pobiera wodę.''',
tab=[['Cecha', 'Enterocyt', 'Kolonocyt'], ['Odcinek', 'jelito cienkie', 'jelito grube'], ['Mikrokosmki', 'gęsty, równy rąbek', 'krótkie, nieregularne'], ['Główny ładunek', 'cukry, aminokwasy, lipidy', 'woda i elektrolity'], ['Gdzie siedzi', 'na kosmkach', 'w gruczołach, na powierzchni']],
p=['Enterocyt: rąbek z glikokaliksem i enzymami', 'Kolonocyt: krótkie nieregularne mikrokosmki', 'Kolonocyt: poszerzone przestrzenie boczne', 'Obie: walcowate, wchłaniające'],
zast=[], polacz=['k-d-kolonocyt', 'k-jc-enterocyt', 'k-jc-mikrokosmki'])

karta(plik='D', id='k-d-rak', str='343', t='Od polipa do raka jelita grubego', kraina='miedzy-kolonocytami',
gdzie_nowe='blaszka właściwa',
kr='Nowotwór złośliwy jelita grubego to gruczolakorak. Początkiem są łagodne polipy gruczolakowate. Polipy upodobały sobie końcowe odcinki, a uboga w błonnik dieta wydłuża kontakt śluzówki z toksynami.',
wi='''## Punkt wyjścia
Zaczyna się od łagodnych polipów gruczolakowatych wyrastających w nabłonku błony śluzowej. Z czasem może z nich powstać rak typu gruczolakorak (złośliwy nowotwór wywodzący się z nabłonka gruczołowego). Kolejność jest więc taka: najpierw polip, potem rak, dlatego polipów się szuka.

## Ulubione miejsca
Polipy pojawiają się zazwyczaj w odbytnicy, w esicy i w dalszym fragmencie okrężnicy zstępującej, czyli bliżej końca przewodu.

## Dieta
Gdy w pożywieniu brakuje błonnika, mas kałowych jest mało i śluzówka dłużej styka się z zawartymi w nich toksycznymi substancjami.

## Wykrywanie
W badaniach przesiewowych ogląda się jelito wziernikiem (sigmoidoskopia, kolonoskopia), żeby potwierdzić obecność polipów. Szuka się też w stolcu krwi utajonej (niewidocznej gołym okiem). Może ona pochodzić z krwawienia, gdy gruczolakorak wnika głębiej w śluzówkę.

## Szczegóły na kolokwium
Polipy są łagodne, a rak z nich powstający to gruczolakorak, nie inny typ. Typowe lokalizacje to odbytnica, esica i dalsza zstępnica, nie kątnica. Endoskopia i test na krew utajoną to dwa różne narzędzia: pierwsza pozwala zobaczyć polipy, drugi wykrywa ślad krwawienia. Ryzyko rośnie przy małej ilości błonnika, bo mniej stolca oznacza dłuższe zaleganie toksyn przy śluzówce.''',
p=['Typ: gruczolakorak z polipów gruczolakowatych', 'Miejsca: odbytnica, esica, dalsza zstępnica', 'Ryzyko: mało błonnika, dłuższy kontakt z toksynami', 'Przesiew: sigmoidoskopia, kolonoskopia, krew utajona'],
zast=['k-d-rak'], polacz=['k-d-gruczoly', 'k-d-uchylki'])

karta(plik='D', id='k-d-uchylki', str='343, 345', t='Uchyłki: przepukliny między taśmami', kraina='miedzy-kolonocytami',
gdzie_nowe='blaszka właściwa, obok karty o polipach',
kr='Uchyłkowatość to uwypuklenia lub przepukliny błony jelita grubego wciskające się między taśmy okrężnicy. Sprzyjają jej słaba ściana, wysokie ciśnienie i przewlekłe zaparcia, a uwięziony kał może wywołać zapalenie.',
wi='''## Co się dzieje
Błona jelita grubego wybrzusza się i tworzy woreczki zwane uchyłkami. Dochodzi do tego w przerwach między taśmami okrężnicy. Taki stan nazywa się uchyłkowatością.

## Gdzie dokładnie
Taśmy to trzy pasma podłużnej warstwy mięśniowej, więc w przerwach między nimi ściana nie ma tych włókien.

## Przyczyny
Podręcznik wymienia trzy możliwe powody: wady budowy samej ściany jelita, zbyt wysokie ciśnienie wewnątrz światła oraz długotrwałe zaparcia.

## Powikłanie
Jeżeli w takim woreczku utkwi kał i nie może się wydostać, miejscowo rozwija się stan zapalny, nazywany zapaleniem uchyłków.

## Szczegóły na kolokwium
Uchyłkowatość to sama obecność uchyłków, a zapalenie uchyłków to powikłanie po zaleganiu w nich kału. Uchyłki powstają między taśmami, nie w ich obrębie. Zaparcia należą do przyczyn, zapalenie do skutków uwięźnięcia kału. Uchyłek to nie haustrum: haustra są prawidłowymi wypukleniami ściany, uchyłki chorobowymi. Możliwych przyczyn są trzy: budowa ściany, ciśnienie i zaparcia, a skutkiem zastoju kału w woreczku bywa miejscowe zapalenie. Mowa tu o jelicie grubym: uwypuklenie leży między pasmami mięśni podłużnych, a nie w samej taśmie. Nie myl ich z polipami: polip jest rozrostem w nabłonku, uchyłek przepukliną ściany.''',
p=['Uchyłki: przepukliny między taśmami', 'Przyczyny: słaba ściana, ciśnienie, zaparcia', 'Zalegający kał: zapalenie uchyłków', 'Polip a uchyłek: rozrost nabłonka kontra przepuklina'],
zast=['k-d-uchylki'], polacz=['k-d-tasmy', 'k-d-rak'])

karta(plik='D', id='k-d-odbytnica', str='342, 345–347, 349', t='Odbytnica a kanał odbytu: nagła zmiana',
kr='W odbytnicy obowiązuje jeszcze nabłonek jednowarstwowy walcowaty z gruczołami. Na granicy z kanałem odbytu zostaje nagle zastąpiony wielowarstwowym płaskim. Zmienia się także rzeźba i mięśniówka.',
wi='''## Odbytnica, czyli wyjątki
To końcowy zbiornik kału. Inaczej niż reszta jelita grubego ma większe fałdy, ale kosmków nadal w niej nie ma. Komórek kubkowych jest tu dużo, a na jej wysokości zewnętrzną osłoną jelita staje się przydanka zamiast błony surowiczej.

## Granica
W połączeniu odbytniczo-odbytowym gruczoły jelitowe i jednowarstwowy nabłonek walcowaty kończą się raptownie. Dalej leży nabłonek wielowarstwowy płaski, czyli taki, jaki ma skóra odbytu.

## Co dalej w dół
Kanał odbytu z zewnątrz okrywa przydanka. Jego śluzówka układa się w podłużne fałdy, które z zatokami i zwieraczami opisuje osobna karta.

## Po czym poznać preparat
Jeśli na jednym skrawku po jednej stronie widać cewkowe gruczoły i walcowate komórki, a po drugiej wiele warstw nabłonka o płaskich komórkach powierzchniowych, to patrzysz właśnie na to połączenie. Strefy pośredniej nie ma: jeden nabłonek kończy się, a drugi zaczyna.

## Szczegóły na kolokwium
Zmiana nabłonka jest nagła, nie stopniowa. Kanał odbytu to nabłonek wielowarstwowy płaski, słupy i przydanka. W odbytnicy większe fałdy są wyjątkiem od reguły obowiązującej w jelicie grubym. Błona surowicza dominuje w jelicie grubym, a na wysokości odbytnicy ustępuje przydance.''',
tab=[['Cecha', 'Odbytnica', 'Kanał odbytu'], ['Nabłonek', 'jednowarstwowy walcowaty', 'wielowarstwowy płaski'], ['Rzeźba', 'większe fałdy', 'słupy odbytu'], ['Gruczoły jelitowe', 'są', 'brak'], ['Z zewnątrz', 'przydanka', 'przydanka']],
p=['Odbytnica: większe fałdy (wyjątek)', 'Granica: walcowaty nagle w wielowarstwowy płaski', 'Kanał: słupy i zatoki żylne', 'Z zewnątrz: przydanka'],
zast=['k-d-odbytnica', 'k-d-kanal', 'k-d-tab-caly'], polacz=['k-d-slupy', 'k-boch-d-odbytnica'])

karta(plik='D', id='k-d-slupy', str='344–345, 347, 349', t='Kanał odbytu: słupy, dwa zwieracze, żylaki',
kr='Kanał odbytu ma podłużne fałdy zwane słupami, z zatokami splotu żylnego pod spodem, oraz dwa zwieracze: wewnętrzny z okrężnej mięśniówki i zewnętrzny, zależny od woli. Przepełnione naczynia dają żylaki.',
wi='''## Słupy i zatoki
Kanał odbytu to ostatni odcinek przewodu, za odbytnicą, wysłany nabłonkiem wielowarstwowym płaskim. Błona śluzowa razem z podśluzową układa się tu w kilka podłużnych fałdów: to słupy odbytu. Między nimi leżą zatoki odbytu, które podpis ryciny określa jako żylne. W blaszce właściwej i w podśluzówce rozciągają się zatoki splotu żylnego.

## Dwa zwieracze
Blisko odbytu okrężna warstwa błony mięśniowej odbytnicy grubieje w zwieracz wewnętrzny. Dalej w kanale leży zwieracz zewnętrzny z mięśni poprzecznie prążkowanych, czyli szkieletowych. Oba uczestniczą w wydalaniu kału, ale o defekacji decyduje wola za sprawą zewnętrznego.

## Żylaki
Kiedy naczynia śluzówki lub podśluzówki przepełniają się krwią, pojawia się bolesne zaburzenie: żylaki odbytu. Zwykle winne są: dieta z małą ilością błonnika, zaparcia, długie siedzenie albo silne parcie przy wypróżnieniu. Czynniki te podnoszą ciśnienie w naczyniach, a tłumacz dodaje, że żylaki bywają źródłem miejscowego krwawienia.

## Szczegóły na kolokwium
Słupy to fałdy podłużne, nie okrężne. Wewnętrzny zwieracz to pogrubiała warstwa okrężna, nie podłużna i nie taśmy. Zewnętrzny jest prążkowany i zależny od woli. Żylaki dotyczą naczyń śluzówki i podśluzówki, a nie mięśni zwieraczy.''',
tab=[['Cecha', 'Zwieracz wewnętrzny', 'Zwieracz zewnętrzny'], ['Z czego', 'okrężna warstwa błony mięśniowej', 'mięśnie szkieletowe'], ['Gdzie', 'blisko odbytu', 'dalsza część kanału']],
p=['Słupy: podłużne fałdy śluzówki i podśluzówki', 'Zatoki splotu żylnego w blaszce i podśluzówce', 'Wewnętrzny: pogrubiała warstwa okrężna', 'Zewnętrzny: prążkowany, zależny od woli', 'Żylaki: mało błonnika, zaparcia, siedzenie, parcie'],
zast=['k-d-slupy', 'k-d-zylaki', 'k-d-zwieracz-wew', 'k-d-zwieracz-zew'], polacz=['k-d-odbytnica', 'k-boch-d-slupy', 'k-boch-d-odbyt'])

# id usuniete: (id, zast, powod, gdzie_temat_zyje)
USUNIETE = [
    ('k-jc-auerbach', ['k-jc-auerbach', 'k-jc-miesniowa', 'k-jc-surowicza', 'k-d-sploty'], 'powtórka: sploty i błonę surowiczą opracowuje część A; ruch kosmków (Meissner) jest w k-jc-blaszka', 'k-ogol-uklad-jelitowy'),
    ('k-d-zastawka', ['k-d-zastawka', 'k-d-grube'], 'temat z poziomu szkoły (ogólny podział jelita grubego); trudniejsze fakty przeniesione do k-d-sluzowka', 'k-d-sluzowka'),
    ('k-d-tab-przelyk', ['k-d-tab-przelyk'], 'powtórka: przełyk opracowuje część B', 'k-przelyk-wejscie'),
    ('k-d-jezyk-rogi', ['k-d-jezyk-rogi'], 'powtórka: brodawki języka opracowuje część A', 'k-jezyk-nitkowate'),
    ('k-d-zeby', ['k-d-zeby'], 'powtórka: zębinę opracowuje część A', 'k-zab-zebina'),
    ('k-d-b12', ['k-d-b12', 'k-d-tab-zoladek'], 'powtórka: komórkę okładzinową i witaminę B12 opracowuje część B', 'k-czynnik-wewnetrzny'),
]
