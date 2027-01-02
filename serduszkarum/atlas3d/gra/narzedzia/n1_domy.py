# n1_domy.py → tresc2/domy_kart.json: jedno miejsce każdej karty Junqueiry: id → [klucz świata, s (jednostki świata), x?]. Reguła (tematy_licz.mjs) szuka spokojnego miejsca najbliżej tego punktu. Karta bez wpisu: jak dotąd (świat z największą liczbą dawnych kart).
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L={
'gora':{'k-usta-czerwien':4,'k-usta-warga-wewnatrz':9,'k-zab-szczelina':34,'k-usta-sluzowka-wyscielajaca':44,'k-usta-nablonek':59,'k-gardlo-migdalek-jezykowy':85,'k-przelyk-polykanie':236,'k-wpust-granica':434},
'las-brodawek|las|':{'k-jezyk-nitkowate':105.1,'k-jezyk-kapelusze':170.9,'k-jezyk-okolone':336.6,'k-jezyk-grzbiet':423.8,'k-jezyk-zakazenia':427},
'wnetrze-zeba|szczelina|':{'k-zab-cement':17,'k-zab-ozebna':39,'k-zab-miazga':90,'k-zab-zebina':141},
'zawiazek-zeba|zawiazek|':{'k-zab-rozwoj-dzwon':46.1,'k-zab-ameloblasty':177.3,'k-zab-rozwoj-warstwy':179,'k-zab-pochodzenie':352.4,'k-zab-odontoblasty':355},
'pryzmaty-szkliwa|szkliwo-w|':{'k-zab-slupki':163.3,'k-zab-szkliwo':401.5},
'kanalik-zebiny|kanalik-w|':{'k-zab-wypustki':174,'k-zab-czucie':303},
'przelyk-barretta|refluks|':{'k-przelyk-refluks':170},
'kubek-smakowy|rowek|':{'k-jezyk-kubek':193.5,'k-jezyk-komorki':319.5,'k-jezyk-smaki':332},
'sciana-przelyku|gruczol-przelyku-gora|':{'k-ogol-sluzowka':50},
'sciana-przelyku|gruczol-przelyku-srodek|':{'k-przelyk-gruczoly':78},
'sciana-przelyku|gruczol-przelyku-dol|':{'k-ogol-surowicza':160},
'gruczol|gruczol-wpustu|wpust':{'k-gruczoly-wpustowe':24},
'komorka-glowna-wnetrze|do-glownej|':{'k-gruczoly-dna':105,'k-glowna':246},
'kamienie-zolciowe':{'k-16-pecherzyk-sciana':[219,0],'k-16-zageszczanie':[345,0]},
'zyla-wrotna':{'k-16-triada':[272,0],'k-16-krew-watroby':[367,0]},
'sciana|w-glab|':{'k-zoladek-podsluzowka':42},
'pod-sluzem|pod-sluz|':{'k-zoladek-nablonek':84,'k-zoladek-wrzody':230,'k-dolki-zoladkowe':268,'k-szyjka-sluzowe':296,'k-zoladek-ciesn':352},
'komorka-okladzinowa|do-okladzinowej|':{'k-kanalik':100,'k-spoczynek-okladzinowej':184,'k-okladzinowa':232,'k-kwas-etapy':290,'k-wymiennik':338,'k-pobudzenie':352,'k-czynnik-wewnetrzny':365},
'cienkie':{'k-zoladek-miesniowka':150,'k-jc-faldy':200,'k-jc-enterocyt':417,'k-dokrewne-kmo':573,'k-d-tab-cienkie':870,'k-jc-malt':1512,'k-jc-crohn':1945,'k-dokrewne-ln':1730},
'gruczol|dolek-odzwiernika|odzwiernik':{'k-gruczoly-odzwiernikowe':22,'k-dokrewne-g':46},
'komorka-dokrewna|dokrewna|':{'k-dokrewne-typy':26,'k-jc-dokrewne':50,'k-dokrewne-ec':172,'k-dokrewne-is':288},
'gruczol-brunnera|brunner|':{'k-jc-brunner':40},
'enterocyt|enterocyt|':{'k-jc-mikrokosmki':80,'k-jc-cukry-bialka':86,'k-jc-tluszcze':194,'k-jc-chylomikrony':240,'k-jc-dwie-drogi':382},
'naczynie-mleczowe|lakteal|':{'k-jc-kosmek-naczynia':64,'k-jc-blaszka':253},
'polip-i-uchylek|chora|':{'k-d-rak':177,'k-d-uchylki':334},
'sploty-odbytu|pod-slup|':{'k-d-slupy':117,'k-d-odbytnica':182},
'krypta-jelitowa|krypta|':{'k-jc-macierzyste':40,'k-jc-paneth':55},
'splot-nerwowy|nerw|':{'k-ogol-uklad-jelitowy':50,'k-ogol-hirschsprung':286},
'grudka-chlonna|grudka|':{'k-ogol-malt':34},
'grube':{'k-d-sluzowka':20.4,'k-d-tasmy':101},
'krypta-okreznicy|krypta-ok|':{'k-d-gruczoly':32},
'miedzy-kolonocytami|miedzy-komorki|':{'k-d-kolonocyt':180},
'sciana-wyrostka|krypta-w|':{'k-rakowiak':50,'k-d-malt':200},
'komorka-trzustkowa':{'k-16-komorka-pecherzykowa':92,'k-16-enzymy-trzustkowe':184,'k-16-droga-bialka':186,'k-16-ochrona-samotrawienie':284,'k-16-zapalenie-trzustki':286,'k-16-trzustka-regulacja':371,'k-16-trzustka-mieszana':378},
'zyly':{'k-16-zyla-srodkowa':[60,1],'k-16-strefa-trzecia':[62,1],'k-16-placik':[221,5],'k-16-placik-wrotny':[222,5],'k-16-gronko':[223,5],'k-16-regeneracja':[402,0]},
'dodatkowy':{'k-16-rak-trzustki':10.2},
'kanalik':{'k-16-kanalik-zolciowy':30,'k-16-sklad-zolci':108,'k-16-hering':380.8},
'hepatocyt':{'k-16-hepatocyt-wnetrze':8,'k-16-rer':15,'k-16-glikogen':45.5,'k-16-przypadek-gierke':21,'k-16-mitochondria':37},
'gr-przyuszny':{'k-16-slinianka-przyuszna':9,'k-16-komorki-surowicze':18,'k-16-wstawka-slinianki':57.9,'k-16-przypadek-slinianka':161.8},
'gr-podszczekowy':{'k-16-slinianka-podszczekowa':9,'k-16-komorki-sluzowe':28,'k-16-slina-sklad':50,'k-16-przewody-prazkowane':186.5},
'gr-podjezykowy':{'k-16-slinianka-podjezykowa':12,'k-16-male-slinianki':40,'k-16-przewody-slinianek':341.8},
'zrazik':{'k-16-zatoki':[21,3],'k-16-strefa-1':[36,4],'k-16-kupffer':[56,0],'k-16-siateczkowe':[58,0],'k-16-marskosc':[76,0]},
'zolc':{'k-16-przewod-zolciowy':107.9},
'siateczka':{'k-16-ser':[44,-58],'k-16-bilirubina':[91,-5],'k-16-zoltaczka-noworodka':[92,-5],'k-16-przypadek-zoltaczka':[93.2,-6],'k-16-zolc-z-ser':[177,-1],'k-16-bilirubina-droga':[178,-1]},
}
W={}
for sw,M in L.items():
    for k,v in M.items():
        assert k not in W,k
        W[k]=[sw]+(v if isinstance(v,list) else [v])
J={k['id'] for x in 'ABCDEFGH' for k in json.load(open(f'{D}/tresc2/karty_{x}.json')) if k['zr']=='J'}
print('nieznane:',[k for k in W if k not in J],'\nbez wpisu (reguła):',sorted(J-set(W)))
json.dump(W,open(f'{D}/tresc2/domy_kart.json','w',encoding='utf8'),ensure_ascii=False,indent=0)
