"""Jądra podstawne i torebka wewnętrzna w szklanej półkuli (t. IV, s. 375–391). WZÓR okolicy mózgowia: skopiuj ten plik i podstaw swoje struktury – przepis w BRIEF_OKOLICA.md, rozdział „Okolica z brył”.

Kolejność: 1. kadr, tło i nić głębokości · 2. bryły z wolumenu mózgowia, po jednej linijce · 3. drogi i naczynia · 4. miejsca bez bryły · 5. widoki i przekroje."""
from _wspolne import *
from nerwy import *
import mozgowie as M

# ——— 1. kadr i tło ———
# podstawa=True daje szklane półkule, móżdżek, pień i komory; tło mówi tylko, co tu jest inaczej. Pierwszy widok na przełączniku to właśnie ten kadr
O = Okolica('jadra_podstawne', 'Jądra podstawne', widok=dict(
    podstawa=True, tkanka=True, kr='Jądra podstawne', nazwa='całość', podpisy=['jądro ogoniaste', 'skorupa', 'przedmurze', 'odnoga przednia torebki wewnętrznej', 'odnoga tylna torebki wewnętrznej', 'kolano torebki wewnętrznej', 'wzgórze', 'ciało migdałowate', 'gałka blada', 'jądro półleżące'], napisow=10, poziom=3, cel=(18, -84, 1555), szer=128, wys=104, az=50, el=34, prawa=.10,
    tel=dict(cel=(20, -84, 1550), szer=104, wys=132), pion=dict(cel=(18, -84, 1552), szer=128, wys=112),
    glebokosc=[dict(id='kora', n='kora', tlo={'*': 'brak', 'kora': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny'}, podpisy=['płat czołowy', 'płat ciemieniowy', 'płat skroniowy', 'płat potyliczny', 'móżdżek', 'most', 'rdzeń przedłużony']),          # '*' = wszystko, czego nie wymieniono obok
               dict(id='biala', n='istota biała', tlo={'*': 'brak', 'kora': .10, 'istota-biala': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny'}, podpisy=['istota biała półkul', 'móżdżek', 'most']),
               dict(id='jadra', n='jądra', start=True, tlo={**dict.fromkeys(('most-wlasna', 'odnogi-mozgu', 'rdzen-przedluzony-wlasna', 'srodmozgowie-wlasna'), 'brak'), 'szklo-pien': .28}),
               dict(id='komory', n='komory', tlo={'*': 'brak', 'kora': .10, 'mozdzek': .12, 'pien': .14, 'komory': 'pelny', 'wzgorze': .14, 'poduszka-wzgorza': .14, '*-z-zewnatrz': 'brak', 'wzgorze-z-zewnatrz': 'brak', 'poduszka-z-zewnatrz': 'brak', '*-jadra-ogoniastego': .16}, podpisy=['róg przedni komory bocznej', 'część środkowa komory bocznej', 'róg dolny komory bocznej', 'róg tylny komory bocznej', 'komora trzecia', 'komora czwarta', 'trójkąt komory bocznej'])]),
    tlo={'komory': .30, '*-torebki-wewnetrznej': 'pelny', 'istota-czarna': 'brak', 'jadro-czerwienne': 'brak', 'jadro-niskowzgorzowe': 'brak', 'cialo-modzelowate': 'brak', 'hipokamp': 'brak', 'poduszka-wzgorza': 'pelny', 'sklepienie': 'brak', 'przedmurze': .5, 'wyspa': 'brak', 'torebka-zewnetrzna': 'brak', 'torebka-ostatnia': 'brak', 'wieniec-promienisty': 'brak', 'istota-biala': 'brak',
         'drogi-*': 'brak', 'droga-*': 'brak', 'peczek-*': 'brak', 'tetnice-prazkowiowe': 'brak', '*-z-zewnatrz': 'brak', 'polowa-*': 'brak', 'komora-trzecia-odlew': 'brak', 'k-przekroj-rama': 'brak'})                # drogi i tętnice pokazują się po wybraniu (szukanie, karta), żeby nie zasłaniały jąder

# ——— 2. bryły z wolumenu: O.z_mozgowia(nazwa z rejestru, etykiety…); etykiety podaje „python3 narzedzia/mozgowie.py szukaj …”. Barwa jest wspólna (M.POLA), podajesz ją tylko strukturom, których tam nie ma ———
O.czesci_z_mozgowia({'głowa jądra ogoniastego': ['head of caudate'], 'trzon jądra ogoniastego': ['body of caudate'], 'ogon jądra ogoniastego': ['tail of caudate']}, trojkaty=5200, barwa=M.barwa('jądro ogoniaste'), poziom=3)          # jedna gładka powierzchnia, trzy nazwane części
O.z_mozgowia('skorupa', trojkaty=4200)
O.z_mozgowia('gałka blada boczna', 'external segment of globus pallidus', poziom=3)
O.z_mozgowia('gałka blada przyśrodkowa', 'internal segment of globus pallidus', poziom=3)
O.z_podstawy('gałka blada', 'galka-blada-boczna', 'galka-blada-przysrodkowa')                               # nazwa całości na bryłach dwóch części: z daleka podpisana jest całość, z bliska części
O.z_mozgowia('przedmurze', 'claustrum', trojkaty=5200, gladko=1.1)
O.z_mozgowia('jądro półleżące', 'nucleus accumbens', trojkaty=1600, poziom=3)
O.z_mozgowia('jądro prążka krańcowego', 'bed nucleus of stria terminalis', trojkaty=1200, poziom=4)
O.z_mozgowia('istota bezimienna', trojkaty=1400, gladko=1.2, poziom=4)
O.z_mozgowia('pole przedwzrokowe', 'preoptic region of HTH', trojkaty=1200, poziom=4)
O.z_mozgowia('pasma istoty szarej między jądrem ogoniastym a skorupą', trojkaty=2600, gladko=.8, okruchy=0, poziom=4)
MIG = {'jądro przyśrodkowe': (['medial nucleus'], '#C783CB'), 'jądro środkowe': (['central nuclear group'], '#B96CC0'), 'jądro korowe': (['anterior cortical nucleus', 'posterior cortical nucleus', 'amygdalohippocampal area'], '#D09AD4'),
       'jądra podstawne': (['basolateral nucleus (basal nucleus)', 'basomedial nucleus (accessory basal nucleus)', 'amygdaloid complex'], '#A85BB0'), 'jądro boczne': (['lateral nucleus', 'guzek migdałowaty'], '#94489E')}
MIG = {**{f'{k} ciała migdałowatego': w for k, w in MIG.items()}, 'pole migdałowate przednie': (['anterior amygdaloid area'], '#BF7FC6')}
O.czesci_z_mozgowia({k: e for k, (e, b) in MIG.items()}, trojkaty=3600, poziom=4, barwa={k: b for k, (e, b) in MIG.items()})
# sąsiedzi z międzymózgowia i śródmózgowia (wzgórze, hipokamp i komory są w podstawie)
O.z_mozgowia('jądro niskowzgórzowe', 'subthalamic nucleus', trojkaty=1200, poziom=3)
O.z_mozgowia('istota czarna', 'substantia nigra', trojkaty=1500)
O.z_mozgowia('jądro czerwienne', 'red nucleus', trojkaty=1400)
O.z_mozgowia('ciało kolankowate boczne', 'dorsal lateral geniculate nucleus', trojkaty=1000, poziom=3)
O.z_mozgowia('ciało kolankowate przyśrodkowe', 'medial geniculate nuclei', trojkaty=900, poziom=3)
# cienkie blaszki istoty białej: mat='wlokna' (złoto z prążkiem)
O.z_mozgowia('blaszka rdzenna boczna jądra soczewkowatego', trojkaty=1800, gladko=.8, mat='wlokna', barwa='#FFF0C6', poziom=4)
O.z_mozgowia('blaszka rdzenna przyśrodkowa jądra soczewkowatego', trojkaty=1400, gladko=.8, mat='wlokna', barwa='#FFF0C6', poziom=4)
O.z_mozgowia('prążek krańcowy', trojkaty=1800, gladko=.9, mat='wlokna', prazki='przod-tyl', poziom=3)
O.z_mozgowia('blaszka przytwierdzona', trojkaty=1000, gladko=.8, mat='opona', poziom=4)

# ——— 2a. trudniejsze kształty, potrzebne tylko tutaj: włókna, które rozchodzą się promieniście od jądra soczewkowatego (ryc. 240), i torebki cieńsze od milimetra ———
CZ = [f'{k} torebki wewnętrznej' for k in ('odnoga przednia', 'kolano', 'odnoga tylna', 'część nadsoczewkowa', 'część zasoczewkowa', 'część podsoczewkowa')]; SR = M.srodek_rzutu('skorupa', 'gałka blada')
O.czesci_z_mozgowia({k: [k] for k in CZ}, trojkaty=5200, gladko=1.3, mat='pasmo', poziom=3, barwa={k: M.barwa(k) for k in CZ}, wlokna_=lambda v: M.kat_wlokien(v, SR))          # mat='pasmo': włókna w odcieniu z barwa=, biegną tam, gdzie każe wlokna_
v, t, n = M.rury(M.wachlarz(['wieniec promienisty'], CZ, SR), boki=5, krok=4.5); O.bryla('wieniec promienisty', v, t, n=n, mat='wlokna', barwa='#FFF3D2', strona='L+P', poziom=3, zr='allen')
WYSPA = ('short insular gyri', 'long insular gyri', 'limen insula')
for nz, na_czym, od, mm in (('torebka zewnętrzna', 'skorupa', ('claustrum',), 5.), ('torebka ostatnia', 'claustrum', WYSPA, 6.5)):
    w = M.blaszka(na_czym, od=od, najdalej=mm); O.bryla(nz, w['v'], w['t'], n=w['n'], w=M.kat_wlokien(w['v'], SR), mat='pasmo', barwa=M.barwa(nz), strona='L+P', poziom=3, zr='allen')
w = M.siatka(*WYSPA, trojkaty=3000, gladko=1.5); O.dolacz('wyspa', 'wyspa-plat', w['v'], w['t'], n=w['n'], mat='jadro', barwa='#B49AE6', strona='L+P', zr='allen')          # drugi obraz wyspy, jako osobny płat – tylko w widoku „warstwy”

# ——— 3. drogi i naczynia: punkty w układzie mózgowia (mm od spoidła przedniego: w lewo, do przodu, w górę) albo środek etykiety na danym poziomie ———
tyl = lambda y, z: M.srodek('odnoga tylna torebki wewnętrznej', y=y, z=z); kol = lambda z: M.srodek('kolano torebki wewnętrznej', z=z)
O.droga('drogi korowo-rdzeniowe', [[(34, -12, 55), (31, -11, 42), (25, -9, 26), tyl(-8, 9), tyl(-9, 0), (12.5, -17, -11), (8, -20.5, -20), (5, -22, -33), (4, -29, -46), (3.4, -37.5, -57)],                        # ręka
                                   [(22, -15, 65), (24, -13, 45), (23, -10.5, 26), tyl(-10.5, 9), tyl(-11, 0), (13.4, -18.2, -11), (8.6, -21, -20), (6, -23, -33), (4.6, -29.6, -46), (3.8, -38, -57)],     # tułów
                                   [(8, -21, 66), (19, -18, 45), (21, -13, 26), tyl(-13, 9), tyl(-13, 0), (14.2, -19.4, -11), (9.4, -21.8, -20), (7, -23.6, -33), (5.2, -30, -46), (4.2, -38.4, -57)]],       # noga
        r=(1., .8), poziom=3, s_='t. IV, s. 390', widok=[40, 8])
O.droga('droga korowo-jądrowa', [[(53, 1, 28), (43, 1, 28), (28, 2, 22), kol(9), kol(2), (9, -14.5, -11), (5.6, -18, -20), (4.2, -24, -31)]], r=(1., .7), poziom=4, s_='t. IV, s. 391', widok=[40, 8])
O.droga('pęczek haczykowaty mózgu', [[(33, 9, -31), (35, 3, -21), (33, 1, -12), (30, 8, -8), (27, 20, -9), (22, 33, -9), (17, 43, -8)], [(38, 5, -29), (38, 0, -20), (35.5, -1.5, -12), (32, 6, -5.5), (30, 19, -6), (27, 32, -4.5), (23, 42, -2)], [(29, 11, -33), (31.5, 5, -23), (30.5, 2.5, -14.5), (28, 9, -11), (23.5, 20, -12), (17, 32, -13), (11, 41, -12)]], r=1.8, poziom=3, s_='t. IV, s. 397', widok=[80, 0])
v, t, *_ = M.rury([os_naczynia('t-srodkowa-mozgu', k) for k in (70, 71, 72, 73)], .55); O.bryla('tętnice prążkowiowe', v, t, mat='naczynie', strona='L+P', poziom=4, czesc=True)

# ——— 4. miejsca: podpis bez własnej bryły ———
O.miejsce('istota dziurkowana przednia', M.srodek('istota dziurkowana przednia'), prom=5, poziom=3); O.miejsce('guzek migdałowaty', M.srodek('guzek migdałowaty'), prom=4, poziom=4)

# ——— 5. widoki: dwa z listy `widoki` w plikach scen (id 's-…': podpisy i struktury bierze stamtąd), warstwy i dwa własne przekroje ———
bez = dict.fromkeys(('przedmurze', 'torebka-zewnetrzna', 'torebka-ostatnia', 'wieniec-promienisty', 'cialo-modzelowate'), 'brak')
O.dodaj_widok('s-cialo-prazkowane', 'ciało prążkowane', az=84, el=7, cel=(18, -86, 1553), szer=112, wys=92, prawa='brak', poziom=4, tlo={**bez, 'komory': 'brak', 'hipokamp': 'brak', 'kora': .10, 'pasma-*': 'pelny', '*-torebki-wewnetrznej': 'brak', 'istota-czarna': 'brak'})
O.dodaj_widok('s-torebka-wewnetrzna-czesci', 'torebka wewnętrzna', az=78, el=9, cel=(24, -84, 1566), szer=150, wys=124, pion=dict(cel=(24, -84, 1566), szer=172, wys=124), prawa='brak', poziom=3, tlo={**bez, '*-torebki-wewnetrznej': 'pelny', 'wieniec-promienisty': 'pelny', 'jadro-pollezace': 'brak', 'komory': 'brak', 'hipokamp': 'brak', 'kora': .10, 'skorupa': .16, 'galka-*': .16, '*-ciala-migdalowatego': 'brak', 'pole-*': 'brak'}, napisow=10)
O.dodaj_widok('warstwy', 'warstwy', az=33, el=14, cel=(74, -86, 1552), szer=168, wys=92, prawa='brak', poziom=4, gleb=False, rozsun=1, strona=0, pion=dict(cel=(74, -86, 1552), szer=232, wys=120), tel=dict(cel=(76, -86, 1552), szer=212, wys=150),
              tlo={**dict.fromkeys(('kora', 'mozdzek', 'pien', 'komory', 'hipokamp', '*'), 'brak'), **dict.fromkeys(('*-jadra-ogoniastego', 'wzgorze', 'poduszka-wzgorza', '*-torebki-wewnetrznej', 'galka-*', 'skorupa', 'blaszka-rdzenna-*'), 'pelny'), 'wzgorze-z-zewnatrz': 'brak', 'poduszka-z-zewnatrz': 'brak', 'wyspa-plat': 'pelny', 'torebka-zewnetrzna': 'pelny', 'torebka-ostatnia': 'pelny', 'przedmurze': 'pelny'},
              podpisy=['wyspa', 'przedmurze', 'skorupa', 'gałka blada boczna', 'gałka blada przyśrodkowa', 'torebka wewnętrzna', 'wzgórze', 'torebka zewnętrzna', 'torebka ostatnia', 'jądro ogoniaste', 'blaszka rdzenna boczna jądra soczewkowatego', 'blaszka rdzenna przyśrodkowa jądra soczewkowatego'])
O.widok.update(rozsun={k: (x, 0, 0) for k, x in {'galka-blada-przysrodkowa': 20, 'blaszka-rdzenna-przysrodkowa-jadra-soczewkowatego': 29, 'galka-blada-boczna': 40, 'blaszka-rdzenna-boczna-jadra-soczewkowatego': 50, 'skorupa': 64, 'torebka-zewnetrzna': 85, 'przedmurze': 103, 'torebka-ostatnia': 120, 'wyspa-plat': 140}.items()}, rozsunNazwy=['złożone', 'rozłożone'], rozsunStart=0)

# przekroje: poziom cięcia i kolejność nazw; pola i barwy są gotowe (M.POLA), własne dodaje pola={'nazwa': (['etykiety'], '#barwa')}
O.przekroj('przekroj-czolowy', 'przekrój czołowy', czolowy=-10.5, strona=1, napisow=12, podpisy=['skorupa', 'gałka blada', 'odnoga tylna torebki wewnętrznej', 'część nadsoczewkowa torebki wewnętrznej', 'część podsoczewkowa torebki wewnętrznej', 'torebka wewnętrzna', 'wzgórze', 'jądro ogoniaste', 'przedmurze', 'ciało migdałowate', 'komora boczna', 'wyspa', 'torebka zewnętrzna', 'torebka ostatnia', 'komora trzecia', 'ciało modzelowate', 'gałka blada boczna', 'gałka blada przyśrodkowa', 'pasmo wzrokowe', 'hipokamp', 'jądro niskowzgórzowe'])
O.przekroj('przekroj-poziomy', 'przekrój poziomy', poziomy=6, pochyl=-13, obrot=(0, -15), strona=-1, szer=208, wys=138, napisow=12, podpisy=['odnoga przednia torebki wewnętrznej', 'kolano torebki wewnętrznej', 'odnoga tylna torebki wewnętrznej', 'część zasoczewkowa torebki wewnętrznej', 'jądro ogoniaste', 'skorupa', 'wzgórze', 'przedmurze', 'gałka blada', 'komora boczna', 'wyspa', 'torebka zewnętrzna', 'torebka ostatnia', 'ciało modzelowate', 'komora trzecia', 'sklepienie'])
# warstwy istoty czarnej i części jądra czerwiennego (okolica śródmózgowia) noszą też nazwy całych jąder; tutaj jest całe jądro, więc ich nie ma
for q in (O.widok, *O.widok['widoki'], *(w for w in O.widok.get('glebokosc') or [] if w.get('tlo'))): q.setdefault('tlo', {}).update(dict.fromkeys(('warstwa-zbita-istoty-czarnej', 'warstwa-siatkowata-istoty-czarnej', 'czesc-wielkokomorkowa-jadra-czerwiennego', 'czesc-drobnokomorkowa-jadra-czerwiennego'), 'brak'))
O.karta('droga korowo-jądrowa', uwaga='Do jądra nerwu XII i do części jądra nerwu VII dla dolnej połowy twarzy – tylko z przeciwnej półkuli. Podział jądra VII umowny.')
if __name__ == '__main__': O.zapisz()
