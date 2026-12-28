"""Jądra podstawne i torebka wewnętrzna w szklanej półkuli (t. IV, s. 375–391). WZÓR okolicy mózgowia: skopiuj ten plik i podstaw swoje struktury – przepis w BRIEF_OKOLICA.md, rozdział „Okolica z brył”.

Kolejność: 1. kadr, tło i nić głębokości · 2. bryły z wolumenu mózgowia, po jednej linijce · 3. drogi i naczynia · 4. miejsca bez bryły · 5. widoki i przekroje."""
from _wspolne import *
from nerwy import *
import mozgowie as M

# ——— 1. kadr i tło ———
# podstawa=True daje szklane półkule, móżdżek, pień i komory; tło mówi tylko, co tu jest inaczej. Pierwszy widok na przełączniku to właśnie ten kadr
O = Okolica('jadra_podstawne', 'Jądra podstawne', widok=dict(
    podstawa=True, kr='Jądra podstawne', nazwa='całość', cel=(16, -84, 1555), szer=166, wys=150, az=56, el=18, prawa=.10,
    tel=dict(cel=(18, -84, 1547), szer=150, wys=190), pion=dict(cel=(18, -84, 1552), szer=190, wys=150),
    glebokosc=[dict(id='kora', n='kora', tlo={'*': 'brak', 'kora': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny'}, podpisy=['płat czołowy', 'płat ciemieniowy', 'płat skroniowy', 'płat potyliczny', 'móżdżek', 'most', 'rdzeń przedłużony']),          # '*' = wszystko, czego nie wymieniono obok
               dict(id='biala', n='istota biała', tlo={'*': 'brak', 'kora': .10, 'istota-biala': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny'}, podpisy=['istota biała półkul', 'móżdżek', 'most']),
               dict(id='jadra', n='jądra', start=True),
               dict(id='komory', n='komory', tlo={'*': .09, 'kora': .10, 'komory': 'pelny', '*-torebki-wewnetrznej': 'brak'}, podpisy=['róg przedni komory bocznej', 'część środkowa komory bocznej', 'róg dolny komory bocznej', 'róg tylny komory bocznej', 'komora trzecia', 'komora czwarta', 'trójkąt komory bocznej'])]),
    tlo={'komory': .30, '*-torebki-wewnetrznej': .28, 'cialo-modzelowate': 'brak', 'hipokamp': .4, 'sklepienie': 'brak', 'przedmurze': 'brak', 'wyspa': 'brak', 'torebka-zewnetrzna': 'brak', 'torebka-ostatnia': 'brak', 'wieniec-promienisty': 'brak', 'istota-biala': 'brak',
         'drogi-*': 'brak', 'droga-*': 'brak', 'peczek-*': 'brak', 'tetnice-prazkowiowe': 'brak'})                # drogi i tętnice pokazują się po wybraniu (szukanie, karta), żeby nie zasłaniały jąder

# ——— 2. bryły z wolumenu: O.z_mozgowia(nazwa z rejestru, etykiety…); nazwy etykiet podaje „python3 narzedzia/mozgowie.py szukaj …” ———
OG, SK, GB, PM, MI, WZ = '#9A78EA', '#C584DF', '#F2AFD6', '#6F57CC', '#A85BB0', '#8C8CEC'                     # sąsiednie jądra w różnych odcieniach (WIZJA, p. 2)
O.czesci_z_mozgowia({'głowa jądra ogoniastego': ['head of caudate'], 'trzon jądra ogoniastego': ['body of caudate'], 'ogon jądra ogoniastego': ['tail of caudate']}, trojkaty=5200, barwa=OG, poziom=3)
O.z_mozgowia('skorupa', trojkaty=4200, barwa=SK); O.z_mozgowia('przedmurze', 'claustrum', trojkaty=5200, gladko=1.1, barwa=PM)
O.z_mozgowia('gałka blada boczna', 'external segment of globus pallidus', barwa=GB, poziom=3); O.z_mozgowia('gałka blada przyśrodkowa', 'internal segment of globus pallidus', barwa='#E584BC', poziom=3)
O.z_podstawy('gałka blada', 'galka-blada-boczna', 'galka-blada-przysrodkowa')                               # nazwa całości na bryłach dwóch części: z daleka podpisana jest całość, z bliska części
O.z_mozgowia('jądro półleżące', 'nucleus accumbens', trojkaty=1600, barwa='#7A70E2', poziom=3); O.z_mozgowia('jądro prążka krańcowego', 'bed nucleus of stria terminalis', trojkaty=1200, barwa='#8A66CF', poziom=4)
O.z_mozgowia('istota bezimienna', trojkaty=1400, gladko=1.2, barwa='#CBB4EC', poziom=4); O.z_mozgowia('pole przedwzrokowe', 'preoptic region of HTH', trojkaty=1200, barwa='#D6B9EF', poziom=4)
O.czesci_z_mozgowia({'jądro przyśrodkowe ciała migdałowatego': ['medial nucleus'], 'jądro środkowe ciała migdałowatego': ['central nuclear group'], 'jądro korowe ciała migdałowatego': ['anterior cortical nucleus', 'posterior cortical nucleus', 'amygdalohippocampal area'], 'pole migdałowate przednie': ['anterior amygdaloid area'],
                     'jądra podstawne ciała migdałowatego': ['basolateral nucleus (basal nucleus)', 'basomedial nucleus (accessory basal nucleus)', 'amygdaloid complex'], 'jądro boczne ciała migdałowatego': ['lateral nucleus', 'guzek migdałowaty']}, trojkaty=3600, poziom=4,
                    barwa={'jądro przyśrodkowe ciała migdałowatego': '#C783CB', 'jądro środkowe ciała migdałowatego': '#B96CC0', 'jądro korowe ciała migdałowatego': '#D09AD4', 'pole migdałowate przednie': '#BF7FC6', 'jądra podstawne ciała migdałowatego': MI, 'jądro boczne ciała migdałowatego': '#94489E'})
# sąsiedzi z międzymózgowia i śródmózgowia (wzgórze, hipokamp i komory są w podstawie)
O.z_mozgowia('jądro niskowzgórzowe', 'subthalamic nucleus', trojkaty=1200, barwa='#B79BF0', poziom=3); O.z_mozgowia('istota czarna', 'substantia nigra', trojkaty=1500, barwa='#6B559F'); O.z_mozgowia('jądro czerwienne', 'red nucleus', trojkaty=1400, barwa='#D891B6')
O.z_mozgowia('ciało kolankowate boczne', 'dorsal lateral geniculate nucleus', trojkaty=1000, barwa='#6E7BDD', poziom=3); O.z_mozgowia('ciało kolankowate przyśrodkowe', 'medial geniculate nuclei', trojkaty=900, barwa='#9AA4F2', poziom=3)
O.z_mozgowia('pasma istoty szarej między jądrem ogoniastym a skorupą', trojkaty=2600, gladko=.8, okruchy=.0, barwa='#B07DE2', poziom=4)
# włókna: torebka wewnętrzna to jedna blaszka podzielona na sześć części, każda w swoim odcieniu złota; włókna biegną promieniście od jądra soczewkowatego (ryc. 240)
ZL = {f'{k} torebki wewnętrznej': b for k, b in (('odnoga przednia', '#FFD56B'), ('kolano', '#CC661C'), ('odnoga tylna', '#F6B831'), ('część nadsoczewkowa', '#FFEBAE'), ('część zasoczewkowa', '#E28F1C'), ('część podsoczewkowa', '#A3501F'))}; TOREBKA = {k: [k] for k in ZL}
SR = M.srodek_rzutu('skorupa', 'gałka blada'); O.czesci_z_mozgowia(TOREBKA, trojkaty=7000, gladko=1.3, mat='pasmo', poziom=3, barwa=ZL, wlokna_=lambda v: M.kat_wlokien(v, SR))
v, t, n = M.rury(M.wachlarz(['wieniec promienisty'], list(ZL), SR), boki=5, krok=4.5); O.bryla('wieniec promienisty', v, t, n=n, mat='wlokna', barwa='#FFF3D2', strona='L+P', poziom=3, zr='allen')
for nz, blisko, od, b in (('torebka zewnętrzna', 'skorupa', 'claustrum', '#F1BE4C'), ('torebka ostatnia', 'claustrum', 'short insular gyri', '#F9DB8D')): w = M.blaszka(blisko, od=(od,) if od == 'claustrum' else (od, 'long insular gyri', 'limen insula'), najdalej=5. if od == 'claustrum' else 6.5); O.bryla(nz, w['v'], w['t'], n=w['n'], mat='pasmo', barwa=b, strona='L+P', poziom=3, zr='allen', w=M.kat_wlokien(w['v'], SR))
w = M.siatka('short insular gyri', 'long insular gyri', 'limen insula', trojkaty=3000, gladko=1.5); O.dolacz('wyspa', 'wyspa-plat', w['v'], w['t'], n=w['n'], mat='jadro', barwa='#B49AE6', strona='L+P', zr='allen')          # wyspa jako osobny płat – tylko w widoku „warstwy”
O.z_mozgowia('blaszka rdzenna boczna jądra soczewkowatego', trojkaty=1800, gladko=.8, mat='wlokna', barwa='#FFF0C6', poziom=4); O.z_mozgowia('blaszka rdzenna przyśrodkowa jądra soczewkowatego', trojkaty=1400, gladko=.8, mat='wlokna', barwa='#FFF0C6', poziom=4)
O.z_mozgowia('prążek krańcowy', trojkaty=1800, gladko=.9, mat='wlokna', prazki='przod-tyl', poziom=3); O.z_mozgowia('blaszka przytwierdzona', trojkaty=1000, gladko=.8, mat='opona', poziom=4)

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

# ——— 5. widoki: dwa z plików scen ('s-…': podpisy i struktury są tam), dwa własne przekroje i warstwy ———
bez = dict.fromkeys(('przedmurze', 'torebka-zewnetrzna', 'torebka-ostatnia', 'wieniec-promienisty', 'cialo-modzelowate'), 'brak')
O.dodaj_widok('s-cialo-prazkowane', 'ciało prążkowane', az=84, el=7, cel=(18, -86, 1553), szer=112, wys=92, prawa='brak', poziom=4, tlo={**bez, 'komory': 'brak', 'hipokamp': 'brak', 'kora': .10, 'pasma-*': 'pelny', '*-torebki-wewnetrznej': 'brak', 'istota-czarna': 'brak'})
O.dodaj_widok('s-torebka-wewnetrzna-czesci', 'torebka wewnętrzna', az=78, el=9, cel=(24, -84, 1566), szer=150, wys=124, pion=dict(cel=(24, -84, 1566), szer=172, wys=124), prawa='brak', poziom=3, tlo={**bez, '*-torebki-wewnetrznej': 'pelny', 'wieniec-promienisty': 'pelny', 'jadro-pollezace': 'brak', 'komory': 'brak', 'hipokamp': 'brak', 'kora': .10, 'skorupa': .16, 'galka-*': .16, '*-ciala-migdalowatego': 'brak', 'pole-*': 'brak'})
O.dodaj_widok('warstwy', 'warstwy', az=33, el=14, cel=(74, -86, 1552), szer=190, wys=104, prawa='brak', poziom=4, gleb=False, rozsun=1, strona=0, pion=dict(cel=(74, -86, 1552), szer=232, wys=120), tel=dict(cel=(76, -86, 1552), szer=212, wys=150),
              tlo={**dict.fromkeys(('kora', 'mozdzek', 'pien', 'komory', 'hipokamp', '*'), 'brak'), **dict.fromkeys(('*-jadra-ogoniastego', 'wzgorze', 'poduszka-wzgorza', '*-torebki-wewnetrznej', 'galka-*', 'skorupa', 'blaszka-rdzenna-*'), 'pelny'), 'wyspa-plat': 'pelny', 'torebka-zewnetrzna': 'pelny', 'torebka-ostatnia': 'pelny', 'przedmurze': 'pelny'},
              podpisy=['wyspa', 'przedmurze', 'skorupa', 'gałka blada boczna', 'gałka blada przyśrodkowa', 'torebka wewnętrzna', 'wzgórze', 'torebka zewnętrzna', 'torebka ostatnia', 'jądro ogoniaste', 'blaszka rdzenna boczna jądra soczewkowatego', 'blaszka rdzenna przyśrodkowa jądra soczewkowatego'])
O.widok.update(rozsun={k: (x, 0, 0) for k, x in {'galka-blada-przysrodkowa': 20, 'blaszka-rdzenna-przysrodkowa-jadra-soczewkowatego': 29, 'galka-blada-boczna': 40, 'blaszka-rdzenna-boczna-jadra-soczewkowatego': 50, 'skorupa': 64, 'torebka-zewnetrzna': 85, 'przedmurze': 103, 'torebka-ostatnia': 120, 'wyspa-plat': 140}.items()}, rozsunNazwy=['złożone', 'rozłożone'], rozsunStart=0)

SPIS = {'jądro ogoniaste': ['jądro ogoniaste'], 'skorupa': ['skorupa'], 'gałka blada boczna': ['external segment of globus pallidus'], 'gałka blada przyśrodkowa': ['internal segment of globus pallidus'], 'przedmurze': ['claustrum'], 'wzgórze': ['wzgórze'], **TOREBKA, 'torebka zewnętrzna': ['torebka zewnętrzna'], 'torebka ostatnia': ['torebka ostatnia'],
        'ciało migdałowate': ['ciało migdałowate', 'guzek migdałowaty'], 'komora boczna': ['komora boczna'], 'komora trzecia': ['third ventricle'], 'ciało modzelowate': ['corpus callosum'], 'sklepienie': ['fornix'], 'spoidło przednie': ['anterior commissure'], 'wyspa': ['short insular gyri', 'long insular gyri', 'limen insula'], 'hipokamp': ['hipokamp'], 'jądro niskowzgórzowe': ['subthalamic nucleus'],
        'istota czarna': ['substantia nigra'], 'jądro czerwienne': ['red nucleus'], 'odnogi mózgu': ['cerebral peduncle (crus cerebri)'], 'pasmo wzrokowe': ['optic tract'], 'jądro półleżące': ['nucleus accumbens'], 'istota bezimienna': ['istota bezimienna'], 'podwzgórze': ['podwzgórze'], 'wieniec promienisty': ['wieniec promienisty'], 'prążek krańcowy': ['prążek krańcowy'], 'pasma istoty szarej między jądrem ogoniastym a skorupą': ['pasma istoty szarej między jądrem ogoniastym a skorupą'],
        'most': ['most'], 'śródmózgowie': ['śródmózgowie'], 'móżdżek': ['móżdżek']}
KOL = {'jądro ogoniaste': OG, 'skorupa': SK, 'gałka blada boczna': GB, 'gałka blada przyśrodkowa': '#E584BC', 'przedmurze': PM, 'wzgórze': WZ, **ZL, 'torebka zewnętrzna': '#F1BE4C', 'torebka ostatnia': '#F7D98C', 'ciało migdałowate': MI, 'komora boczna': '#7CC7DC', 'komora trzecia': '#5FB4D6', 'ciało modzelowate': '#F1BE4C', 'sklepienie': '#E9B048', 'spoidło przednie': '#E9A92B', 'wyspa': '#A58AD8',
       'hipokamp': '#B4A9F1', 'jądro niskowzgórzowe': '#B79BF0', 'istota czarna': '#6B559F', 'jądro czerwienne': '#D891B6', 'odnogi mózgu': '#F0C469', 'pasmo wzrokowe': '#E9A92B', 'jądro półleżące': '#7A70E2', 'istota bezimienna': '#CBB4EC', 'podwzgórze': '#D6B9EF', 'wieniec promienisty': '#FBEBC4', 'prążek krańcowy': '#E09B2F', 'pasma istoty szarej między jądrem ogoniastym a skorupą': '#B07DE2', 'most': '#C9B6EE', 'śródmózgowie': '#C9B6EE', 'móżdżek': '#C0ABE8'}
O.przekroj('przekroj-czolowy', 'przekrój czołowy', SPIS, KOL, czolowy=-10.5, strona=1, podpisy=['skorupa', 'gałka blada', 'torebka wewnętrzna', 'wzgórze', 'jądro ogoniaste', 'przedmurze', 'ciało migdałowate', 'komora boczna', 'wyspa', 'torebka zewnętrzna', 'torebka ostatnia', 'komora trzecia', 'ciało modzelowate', 'gałka blada boczna', 'gałka blada przyśrodkowa', 'pasmo wzrokowe', 'hipokamp', 'jądro niskowzgórzowe'])
O.przekroj('przekroj-poziomy', 'przekrój poziomy', SPIS, KOL, poziomy=6, pochyl=-13, obrot=(0, -15), strona=-1, podpisy=['odnoga przednia torebki wewnętrznej', 'kolano torebki wewnętrznej', 'odnoga tylna torebki wewnętrznej', 'jądro ogoniaste', 'skorupa', 'wzgórze', 'przedmurze', 'gałka blada', 'komora boczna', 'wyspa', 'część zasoczewkowa torebki wewnętrznej', 'torebka zewnętrzna', 'torebka ostatnia', 'ciało modzelowate', 'komora trzecia', 'sklepienie'])
if __name__ == '__main__': O.zapisz()
