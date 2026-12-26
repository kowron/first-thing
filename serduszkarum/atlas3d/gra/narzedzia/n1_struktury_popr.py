# struktury kart w nowych domach (WPIĘCIE-NAUKI): która struktura świeci przy której karcie
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); f=D+'/tresc2/struktury_kart.json'; S=json.load(open(f)); st=json.load(open(D+'/tresc/podpisy.json'))['st']
N={
'k-usta-nablonek':['p-policzek-blona-sluzowa','p-dziaslo-gorne'],'k-zoladek-miesniowka':['p-zastawka-odzwiernika'],'k-dokrewne-kmo':['p-kosmki-jelitowe'],'k-dokrewne-ln':['p-kosmki-jelitowe'],'k-jc-crohn':['p-kosmki-jelitowe'],
'k-d-sluzowka':['p-faldy-polksiezycowate'],'k-16-slina-czynnosc':['p-sl-przewod-przyuszniczy'],'k-16-glowne-gruczoly-slinowe':['p-sl-przewod-przyuszniczy'],'k-16-suchosc-w-ustach':['p-sl-przewod-podszczekowy'],
'k-16-przypadek-slinianka':['m-prazkowany'],'k-16-male-slinianki':['m-sluzowe'],'k-16-komorka-prazkowana':['n1-jadro-p'],'k-16-mitochondria-prazkow':['n1-mito-p'],
'k-16-mioepitelialne':['n1-mioepitelialna'],'k-16-iga-slina':['n1-plazmatyczna-s'],'k-16-unerwienie-slinianek':['n1-nerw-s','n1-wlosniczka-s'],
'k-16-przewody-lacza-sie':['p-z-wewnatrzwatrobowe'],'k-16-watroba':['p-z-przewod-watrobowy'],'k-16-cholangiocyty':['p-z-przewod-zolciowy'],'k-16-komorki-macierzyste':['m-cholangiocyty'],'k-16-gwiazdziste':['m-srodblonek-z'],
'k-16-hepatocyt-wnetrze':['b1-jadro'],'k-16-rer':['b1-rer','n1-golgi-h'],'k-16-przypadek-gierke':['b1-glikogen'],'k-16-mitochondria':['b1-peroksysom','b1-mito'],'k-16-glikogen':['n1-tluszcz-h'],
'k-16-krew-watroby':['n1-zatoka'],'k-16-zatoki':['n1-zatoka','n1-blaszka'],'k-16-strefa-1':['n1-blaszka'],'k-16-kupffer':['n1-kupffer'],'k-16-siateczkowe':['n1-blaszka','n1-zatoka'],'k-16-marskosc':['n1-blaszka'],
'k-16-zyla-srodkowa':['b1-zyla-srodkowa','b1-ujscia'],'k-16-strefa-trzecia':['b1-hep3'],'k-16-placik':['b1-zbiorcza','b1-doplyw'],'k-16-placik-wrotny':['b1-doplyw','b1-zbiorcza'],'k-16-gronko':['b1-doplyw','b1-zbiorcza'],'k-16-regeneracja':['b1-watrobowa','b1-zgd'],
'k-16-ser':['b1-ser','b1-enzymy','b1-paczki'],'k-16-bilirubina':['b1-bilirubina','b1-transferazy'],'k-16-zoltaczka-noworodka':['b1-transferazy','b1-bilirubina'],'k-16-przypadek-zoltaczka':['b1-bilirubina','b1-glukuronian'],'k-16-zolc-z-ser':['b1-ser','m-kanalik-z'],'k-16-bilirubina-droga':['m-kanalik-z','b1-obwodki'],
'k-16-trzustka':['p-t-przewod-trzustkowy'],'k-16-rak-trzustki':['p-t-przewod-dodatkowy'],'k-16-droga-bialka':['b2-golgi-t','b2-wakuole'],'k-16-zapalenie-trzustki':['b2-ziarna'],'k-16-trzustka-mieszana':['b2-srodpech','b2-swiatlo-t'],
'k-jezyk-nitkowate':['b1-nitkowate'],'k-jezyk-kapelusze':['b1-grzybowate','b1-lisciaste'],'k-jezyk-okolone':['b1-okolona','b1-ebner'],'k-jezyk-grzbiet':['b1-miesnie-j','b1-wlasciwa-j'],'k-jezyk-zakazenia':['b1-wlasciwa-j'],
'k-zab-rozwoj-dzwon':['b1-narzad','b1-oee','b1-listewka'],'k-zab-szkliwo':['b1-szkliwo'],'k-zab-slupki':['b1-szkliwo','m-pryzmaty'],'k-zab-pochodzenie':['m-odontoblasty','b1-brodawka-zeba'],
'k-zab-ameloblasty':['b1-ameloblasty','m-pryzmaty'],'k-zab-rozwoj-warstwy':['m-prezebina','b1-ameloblasty'],'k-zab-odontoblasty':['m-odontoblasty','b1-brodawka-zeba'],'k-zab-czucie':['m-zebina','m-odontoblasty'],
'k-przelyk-gruczoly':['m-podsluzowa'],'k-ogol-surowicza':['m-przydanka'],'k-jc-kosmek-naczynia':['m-nabl-kosmka'],'k-jc-blaszka':['m-nabl-kosmka'],
'k-ogol-uklad-jelitowy':['b3-meissner','b3-auerbach','b3-nerw'],'k-ogol-hirschsprung':['b3-auerbach','b3-neurony'],
'k-jc-mikrokosmki':['b3-mikrokosmki','b3-aktyna'],'k-jc-cukry-bialka':['b3-glikokaliks','b3-mikrokosmki'],'k-jc-tluszcze':['b3-ser'],'k-jc-chylomikrony':['b3-chylomikron','b3-golgi'],'k-jc-dwie-drogi':['b3-wlosniczka','b3-mleczowe'],
'k-d-kolonocyt':['b3-przestrzen','b3-wypustki','b3-mitochondria'],'k-d-rak':['j-polip'],'k-d-uchylki':['j-uchylek'],'k-rakowiak':['b3-krypta-w'],'k-d-malt':['b3-grudka','b3-plazmatyczne'],
}
zle=[(k,x) for k,v in N.items() for x in v if x not in st]; print('nieznane struktury',zle)
S.update(N); K={k['id'] for x in 'ABCDEFGH' for k in json.load(open(f'{D}/tresc2/karty_{x}.json'))}; S={k:v for k,v in S.items() if k in K}
open(f,'w',encoding='utf8').write('{\n'+',\n'.join(json.dumps(k)+': '+json.dumps(v) for k,v in S.items())+'\n}\n'); print(len(S))
