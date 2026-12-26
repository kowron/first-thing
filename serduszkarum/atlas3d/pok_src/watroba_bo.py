"""Uzupełnienie drzewa regionu „watroba”: struktury wyczytane z książki strona po stronie (t. III s. 299–347), których nie ma w notatkach. Woła je watroba_drzewo.py."""
def dopisz(N, W, Z, T, L):
    I = {}
    def w(n): I[n['id']] = n; [w(c) for c in n.get('c', [])]
    [w(n) for n in (W, Z, T, L)]
    def pod(od, *nowe, na_poczatek=False):
        c = I[od].setdefault('c', []); [w(n) for n in nowe]; c[0:0] = nowe if na_poczatek else []; c.extend([] if na_poczatek else nowe)
    # ——— powierzchnia górna
    pod('p-w-powierzchnia-gorna',
        N('p-w-bruzdy-przeponowe', 'bruzdy przeponowe', None, '~Diaphragmatic grooves of liver', 'bruzda', '302', 'Głębokie, prawie pionowe rowki na powierzchni górnej płata prawego. Wyżłabiają je stopniowo pojedyncze wiązki przepony, które przy silnym skurczu wpuklają się w miąższ.'),
        N('p-w-bruzdy-zebrowe', 'bruzdy żebrowe', None, '~Costal grooves of liver', 'bruzda', '302', 'Płytkie rowki na bocznej i przedniej części powierzchni górnej, ułożone bardziej skośnie, wzdłuż żeber. Powstają pod uciskiem żeber.'),
        N('p-w-pole-watrobowe', 'pole wątrobowe nadpępcza', None, '~Hepatic area of epigastrium', 'obszar', '311–312', 'Ta część powierzchni górnej, która przylega wprost do przedniej ściany brzucha, bez przepony i żeber między nimi. Leży w górnej i prawej części nadpępcza, przeważnie na płacie lewym; niżej i na lewo ściany brzucha dotyka żołądek.'))
    pod('p-watroba',
        N('p-w-rzut', 'rzut wątroby na ścianę ciała', None, '~Projection of liver', GR, '311–312', 'Zarys wątroby przeniesiony na ścianę klatki piersiowej i brzucha. Od przodu ma kształt trójkąta, z boku dzieli się na trzy odcinki zależnie od tego, co leży między wątrobą a ścianą.', [
            N('p-w-rzut-trojkat', 'trójkąt rzutu wątroby na przednią ścianę', None, '~Triangle of projection of liver', 'linia-or', '312', 'Trójkąt o lekko wypukłych bokach: punkt nieco poniżej prawej brodawki sutkowej (4. międzyżebrze), odpowiedni punkt po lewej stronie, nieco niżej (5. międzyżebrze), i koniec 10. żebra prawego, czyli punkt pęcherzyka żółciowego.'),
            N('p-w-odcinek-przeponowy', 'odcinek przeponowy rzutu bocznego', None, '~Diaphragmatic part of lateral projection of liver', 'obszar', '312', 'Dolny odcinek bocznej ściany prawej. Wątrobę oddziela tu od ściany klatki tylko cienka przepona i wąska szczelina jamy otrzewnej.', nr=1),
            N('p-w-odcinek-oplucnowy', 'odcinek opłucnowy rzutu bocznego', None, '~Pleural part of lateral projection of liver', 'obszar', '312', 'Środkowy odcinek bocznej ściany prawej. Między ścianą a wątrobą leżą przepona i zatoka przeponowo-żebrowa opłucnej, ale nie ma już płuca.', nr=2),
            N('p-w-odcinek-plucny', 'odcinek płucny rzutu bocznego', None, '~Pulmonary part of lateral projection of liver', 'obszar', '312', 'Górny odcinek bocznej ściany prawej. Między ścianą a wątrobą leżą tu przepona, jama opłucnej i płuco, które przy wdechu zsuwa się w zatokę przeponowo-żebrową.', nr=3)]))
    # ——— doły, płaty
    pod('p-w-dol-zyly-glownej', N('p-w-wiezadlo-zyly-glownej', 'więzadło żyły głównej', 'lig. venae cavae', '~Ligament of inferior vena cava', 'wiezadlo', '303', 'Tkanka łączna, która od tyłu przykrywa żyłę główną dolną i zamyka jej dół. Czasem zamiast niej żyłę obejmuje mostek miąższu wątroby; u płodu żyła biegnie w kanale.'))
    pod('p-w-platy', N('p-w-szczeliny-boczne', 'szczeliny boczne', 'fissurae laterales', '~Lateral fissures of liver', 'bruzda', '307–308', 'Zmienne wcięcia, które od brzegu przedniego wchodzą w płat prawy i lewy; częstsze po stronie prawej, na prawo od pęcherzyka. U małp są stałe i dzielą wątrobę z każdej strony na płat boczny i przyśrodkowy; u człowieka te części się zlały.'))
    pod('p-w-przyczepek', N('p-w-naczynia-zbaczajace', 'naczynia zbaczające wątroby', 'vasa aberrantia hepatis', '~Aberrant bile ducts of liver', 'przewod', '307, 318, 330', 'Cienkie, rozgałęzione przewody żółciowe w miejscach, w których zanikł miąższ, zwłaszcza w przyczepku włóknistym i więzadle trójkątnym lewym. Rzadko podobne przewody biegną wprost z wątroby do ściany pęcherzyka.'))
    # ——— żyły wrotne dodatkowe (ryc. 205)
    pod('p-w-naczynia-wewnatrz', N('p-w-zyly-wrotne-dodatkowe', 'żyły wrotne dodatkowe', None, '~Accessory portal veins', GR, '320', 'Drobne, liczne żyły, które niezależnie od żyły wrotnej wchodzą wprost do miąższu wątroby i kończą się w sieci włosowatej zrazików. Tworzą cztery grupy: żołądkowo-wątrobowe, przeponowe, pęcherzyka żółciowego i przypępkowe.', [
        N('p-w-zz-zoladkowo-watrobowe', 'żyły żołądkowo-wątrobowe', None, '~Gastrohepatic accessory portal veins', 'naczynie', '320', 'Drobne żyły biegnące w sieci mniejszej od krzywizny mniejszej żołądka do wątroby.', nr=1),
        N('p-w-zz-przeponowe', 'żyły przeponowe wątroby', None, '~Phrenic accessory portal veins', 'naczynie', '320', 'Drobne żyły, które z przepony wchodzą do wątroby przez powierzchnię tylną bez otrzewnej i przez więzadło sierpowate.', nr=2),
        N('p-w-zz-pecherzykowe', 'żyły pęcherzykowe głębokie', None, '~Deep cystic veins', 'naczynie', '320, 326, 333', 'Krótkie żyły górnej powierzchni trzonu pęcherzyka, które wprost z niego wchodzą do wątroby w dole pęcherzyka żółciowego i razem z tkanką łączną wiążą oba narządy.', nr=3, x=['p-pz-trzon']),
        N('p-w-zyla-burowa', 'żyła Burowa', None, '~Burow vein', 'naczynie', '320', 'Lewa żyła przypępkowa. W pobliżu wątroby wchodzi do więzadła obłego, które od tego miejsca pozostaje drożne, i łączy się z lewą gałęzią żyły wrotnej. Należy do czwartej grupy, żył przypępkowych.', nr=4, x=['p-w-zyly-przypepkowe', 'p-w-wiezadlo-oble'])]))
    # ——— zrazik
    pod('p-zr-zrazik', N('p-zr-wstawki', 'przewody początkowe (wstawki) żółciowe', None, '~Initial bile ductules', 'przewod', '318', 'Krótkie przewodziki na krawędzi zrazika, które odbierają żółć z kanalików i oddają ją do przewodów żółciowych międzyzrazikowych. Mają nabłonek niski, w dalszych przewodach staje się on wałeczkowaty.'),
        N('p-zr-komorki-browicza', 'komórki Browicza-Kupffera', None, '~Browicz-Kupffer cells', 'czesc', '316, 318', 'Wrzecionowate i gwiazdkowate komórki w śródbłonku naczyń włosowatych zrazika. Pochłaniają cząstki z krwi i przetwarzają produkty rozpadu krwinek w barwniki żółciowe.'))
    # ——— drogi żółciowe
    pod('p-z-przewod-zolciowy', N('p-z-faldy-podluzne', 'fałdy podłużne przewodu żółciowego wspólnego', None, '~Longitudinal folds of bile duct', 'fald', '331', 'Podłużne fałdy błony śluzowej, w które układa się ona w pustym przewodzie pod wpływem skurczu mięśniówki. Na fałdach i między nimi otwierają się gruczoły przewodów żółciowych.'),
        N('p-z-gruczoly', 'gruczoły przewodów żółciowych', None, 'Glands of bile duct', 'gruczol', '331', 'Liczne, drobne gruczoły śluzowe w ścianie przewodu wątrobowego, pęcherzykowego i żółciowego wspólnego. Uchodzą małymi otworkami na fałdach błony śluzowej i między nimi. W pęcherzyku są tylko w szyjce.'))
    pod('p-pecherzyk-zolciowy', N('p-pz-kat', 'kąt wątrobno-pęcherzykowy', None, '~Hepatocystic angle of gallbladder fundus', 'kat', '328', 'Szczelina między dnem pęcherzyka a wątrobą, wysłana podwójną blaszką otrzewnej. Powstaje dlatego, że dno jest objęte otrzewną z każdej strony i nie przylega wprost do tkanki wątroby.', x=['p-pz-dno']),
        N('p-pz-punkt', 'punkt pęcherzyka żółciowego', None, '~Gallbladder point', 'linia-or', '312, 328', 'Rzut dna pęcherzyka na przednią ścianę brzucha: połączenie 9. i 10. chrząstki żebrowej prawej, w kącie między łukiem żebrowym a brzegiem bocznym mięśnia prostego brzucha, 4–5 cm od linii pośrodkowej. Wrażliwy na ucisk w chorobach pęcherzyka.', x=['p-pz-dno']))
    pod('p-pz-szyjka', N('p-pz-wypuklenie', 'wypuklenie szyjki', None, 'Infundibulum of gallbladder', 'czesc', '327', 'Uwypuklenie prawej ściany szyjki. Po stronie lewej odpowiada mu wcięcie z węzłem chłonnym, a w świetle sierpowaty fałd błony śluzowej.', x=['p-pz-fald-szyjki', 'p-pz-wezel']), na_poczatek=True)
    pod('p-pz-sciana', N('p-pz-przewody-sluzowki', 'głębokie przewody błony śluzowej', None, '~Deep mucosal crypts of gallbladder', 'przewod', '331', 'Wąskie kanaliki wysłane takim samym nabłonkiem jak powierzchnia błony śluzowej. Wchodzą z dołków w głąb ściany, nieraz aż do błony mięśniowej.'))
    # ——— trzustka
    pod('p-trzustka', N('p-t-blaszka-treitza', 'blaszka Treitza', None, '~Treitz fascia', 'blona', '338', 'Warstwa łącznotkankowa za trzustką, powstała ze zlepienia blaszki tylnej krezki grzbietowej z otrzewną ścienną. Spaja powierzchnię tylną trzustki z tworami tylnej ściany brzucha: mocniej w obrębie głowy, słabiej w obrębie trzonu na lewo od kręgosłupa.'),
        N('p-t-punkt-desjardinsa', 'rzut ujścia przewodu trzustkowego', None, '~Desjardins point', 'linia-or', '341', 'Punkt na przedniej ścianie brzucha, na linii łączącej pępek ze szczytem prawego dołu pachowego, 5–7 cm od pępka. Odpowiada ujściu przewodu trzustkowego i żółciowego wspólnego do dwunastnicy.', x=['p-t-przewod-trzustkowy', 'p-z-uchylek-vatera']))
    pod('p-t-miazsz', N('p-t-komorki-srodpecherzykowe', 'komórki śródpęcherzykowe', None, '~Centroacinar cells', 'czesc', '344–345', 'Płaskie komórki końca wstawki, które wnikają w głąb pęcherzyka wydzielniczego. Na modelu widać je w pęcherzyku otwartym od przodu.', alias=['komórki śródgronowe']))
    I['p-t-glowa']['i'] += ' Rzadko obejmuje dwunastnicę pierścieniem (trzustka pierścieniowata, pancreas anulare).'
    I['p-t-wyrostek-haczykowaty']['i'] += ' Czasem oddziela się od głowy jako trzustka dodatkowa (pancreas accessorium).'; I['p-t-wyrostek-haczykowaty']['s'] = '336–337'
    I['p-pz-surowicza']['i'] += ' Rzadko otrzewna wciska się z obu stron między pęcherzyk a wątrobę i tworzy krezkę pęcherzyka, który staje się ruchomy (vesica mobilis).'; I['p-pz-surowicza']['s'] = '326, 328, 331'
    I['p-zr-wlosniczki']['i'] += ' Na powierzchni włośniczek leżą kurczliwe komórki Rougeta, a oplata je siateczka włókienek kratkowych, czyli zrąb zrazika.'
    I['p-w-szczeliny-boczne']['i'] += ' Podobnie wyglądają fałdy przestrzenne: wcięcia, które zostają, gdy wątroba rośnie szybciej niż otoczenie.'; I['p-w-szczeliny-boczne']['s'] = '307–309'
    I['p-w-platy']['i'] += ' Rzadkie odmiany: oddzielne wątroby dodatkowe i wątroba gorsetowata, zniekształcona sznurowaniem tułowia.'; I['p-w-platy']['s'] = '306–309'
    # ——— dopowiedzenia z książki do pozycji, które były już wcześniej w drzewie
    def do(i, t): I[i]['i'] = I[i]['i'].rstrip()+' '+t
    do('p-w-bruzdy-przeponowe', 'Są głębsze niż bruzdy żebrowe i biegną bardziej stromo.')
    do('p-w-bruzdy-zebrowe', 'Być może są tworem pośmiertnym.')
    do('p-w-grzebien', 'Ma postać wału między dwoma wgłębieniami.')
    do('p-w-brzeg-tylny', 'Płat prawy go nie ma: tam obie powierzchnie rozdziela szeroka powierzchnia tylna.')
    do('p-w-naczynia-zbaczajace', 'Mimo nazwy nie są naczyniami krwionośnymi, lecz śladem dawniej większego płata lewego.')
    do('p-w-szczeliny-boczne', 'Stąd druga nazwa: szczeliny małpie.')
    do('p-w-zz-pecherzykowe', 'Krew pęcherzyka omija tą drogą pień żyły wrotnej.')
    do('p-w-zyla-burowa', 'W marskości wątroby krew żyły wrotnej płynie tędy w stronę żył ściany brzucha.')
    do('p-zr-komorki-browicza', 'Należą do układu siateczkowo-śródbłonkowego.')
    do('p-w-odcinek-przeponowy', 'Tylko tu rana drążąca do wątroby omija jamę opłucnej.')
    do('p-w-odcinek-oplucnowy', 'Rana tego odcinka otwiera także jamę opłucnej.')
    do('p-w-odcinek-plucny', 'Rana w czasie wdechu może uszkodzić także płuco.')
    do('p-pz-punkt', 'To także miejsce, w którym brzeg przedni wątroby opuszcza łuk żebrowy (dołek podżebrowy).')
    do('p-t-blaszka-treitza', 'Dzięki niej trzustkę można operacyjnie odkleić od podłoża.')
    do('p-t-punkt-desjardinsa', 'Punkt podany przez Desjardinsa.')
    # ——— nerwy: uzupełnienie z t. V o nerwach obwodowych, s. 288–289
    def nerwy(i, t): I[i]['nacz']['nt'] = I[i]['nacz'].get('nt', '').rstrip()+' '+t
    nerwy('p-watroba', 'Splot otrzymuje włókna głównie od prawego zwoju trzewnego i przedniego pnia błędnego i biegnie w więzadle wątrobno-dwunastniczym, najczęściej w dwóch pęczkach (t. V, nerwy, s. 288).')
    nerwy('p-pecherzyk-zolciowy', 'Gałązki wzdłuż przewodu pęcherzykowego tworzą na nim splot pęcherzykowy, plexus cysticus (t. V, nerwy, s. 288).')
    nerwy('p-trzustka', 'Dochodzą też gałązki splotu żołądkowo-dwunastniczego i splotu śledzionowego (t. V, nerwy, s. 289).')
    nerwy('p-sledziona', 'Splot pochodzi głównie z lewej części splotu trzewnego; w śledzionie zaopatruje naczynia i mięśniówkę torebki (t. V, nerwy, s. 289).')
    # ——— modele powiększone: ile razy (pole `pow` w karcie)
    for i in [k for k in I if k.startswith('p-zr-')]: I[i]['pow'] = '12'
    I['p-zr-komorki-browicza']['pow'] = I['p-zr-wstawki']['pow'] = 'schemat, bez skali'
    for i in ('p-t-miazsz', 'p-t-pecherzyki', 'p-t-wstawki', 'p-t-wysepki', 'p-t-komorki-srodpecherzykowe', 'p-pz-przewody-sluzowki', 'p-z-gruczoly', 'p-w-naczynia-zbaczajace'): I[i]['pow'] = 'schemat, bez skali'
    return I
GR = 'grupa'
