"""Jądra wzgórza i niskowzgórze (t. IV, s. 272–284, 296–298; ryc. 173–177, 179, 182, 243)."""
from _wspolne import *
from nerwy import *
import mozgowie as M
import _miedzymozgowie as W
W.podziel()                                                                # dokładniejszy podział wolumenu: blaszki rdzenne, jądro siatkowate, jądra poduszki, pola Forela

# ——— 1. kadr i tło ———
MED = dict(strona=0, prawa='brak'); BIEL = '#FFF0C6'
O = Okolica('wzgorze', 'Jądra wzgórza i niskowzgórze', widok=dict(
    podstawa=True, tkanka=True, kr='Jądra wzgórza', la='nuclei thalami', nazwa='całość', cel=(9, -80, 1550), szer=84, wys=52, az=222, el=24, prawa=.10, poziom=4,
    tel=dict(cel=(9, -80, 1544), szer=60, wys=96), pion=dict(cel=(9, -80, 1550), szer=100, wys=90),
    glebokosc=[dict(id='kora', n='kora', tlo={'*': 'brak', 'kora': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny'}, podpisy=['płat czołowy', 'płat ciemieniowy', 'płat potyliczny', 'płat skroniowy', 'móżdżek']),
               dict(id='wzgorze', n='wzgórze', tlo={'*': 'brak', 'kora': .08, 'mozdzek': .10, 'pien': .45, 'wzgorze': 'pelny', 'poduszka-wzgorza': 'pelny', 'komora-trzecia': .5}, podpisy=['wzgórze', 'poduszka wzgórza', 'komora trzecia', 'śródmózgowie', 'most']),
               dict(id='jadra', n='jądra', start=True)]),
    tlo={'jadro-niskowzgorzowe': 'pelny', 'jadro-czerwienne': 'pelny', 'istota-czarna': 'pelny', 'jadra-posrodkowe-wzgorza': 'brak', 'jadro-laczace': 'brak', 'kora': .09, 'mozdzek': .08, 'pien': .15, **dict.fromkeys(('komory', 'cialo-modzelowate', 'sklepienie', 'hipokamp', 'wyspa', 'istota-biala', 'wzgorze', 'poduszka-wzgorza', 'pasmo-wzrokowe', 'spoidlo-przednie', 'galka-*', '*-torebki-wewnetrznej', 'wieniec-promienisty', 'istota-bezimienna',
         'blaszka-rdzenna-*-wzgorza', 'jadro-siatkowate-wzgorza', 'warstwa-obwodowa-wzgorza', 'konar-*', 'peczek-*', 'pole-h-forela', 'petla-*', 'warstwa-niepewna', 'wstega-przysrodkowa', 'kora-wzrokowa', 'kora-przedruchowa', 'bruzda-*', 'k-przekroj-rama'), 'brak')})          # blaszki, pęczki i konary pokazują się w swoich widokach albo po wybraniu

# ——— 2. jądra wzgórza ———
J = {'jądro przednio-brzuszne': (['jądro przednio-brzuszne'], '#F4C6E2'), 'jądro przednio-grzbietowe': (['jądro przednio-grzbietowe'], '#DB9CCB'), 'jądro przyśrodkowe wzgórza': (['mediodorsal nucleus of thalamus'], '#BFA8F2'),
     'jądro brzuszne przednie': (['ventral anterior nucleus of thalamus'], '#7A70E2'), 'jądro brzuszne pośrednie': (['ventral lateral nucleus of thalamus'], '#949AF0'), 'jądro brzuszne tylno-boczne': (['ventral posterior lateral nucleus'], '#C26FD4'), 'jądro brzuszne tylno-przyśrodkowe': (['ventral posterior medial nucleus'], '#A254B6'), 'jądro łukowate dodatkowe': (['jądro łukowate dodatkowe'], '#7F4391'),
     'jądro boczne grzbietowe': (['lateral dorsal nucleus of thalamus'], '#E6BFE6'), 'jądro boczne tylne': (['lateral posterior nucleus of thalamus'], '#EA9CC6'),
     'jądro poduszki przyśrodkowe': (['jądro poduszki przyśrodkowe'], '#6F57CC'), 'jądro poduszki boczne': (['jądro poduszki boczne'], '#8C76DE'), 'jądro poduszki dolne': (['jądro poduszki dolne'], '#5B45AE'), 'jądro poduszki przednie': (['jądro poduszki przednie'], '#A493EA'),
     'jądro środkowo-pośrodkowe': (['centromedian nucleus of thalamus', 'parafascicular nucleus of thalamus'], '#E584BC'), 'jądra pośrodkowe wzgórza': (['midline nuclear complex'], '#D9CCF7'), 'jądro łączące': (['reuniens nucleus (medioventral nucleus) of thalamus'], '#B08FDC')}
for nz, (e, b) in J.items(): m = nz in ('jądro łukowate dodatkowe', 'jądro przednio-grzbietowe'); O.z_mozgowia(nz, *e, barwa=b, trojkaty=700 if m else 1500, gladko=1. if m else 1.5)
O.z_podstawy('jądro ciała kolankowatego przyśrodkowego', 'cialo-kolankowate-przysrodkowe'); O.z_podstawy('jądro główne ciała kolankowatego bocznego', 'cialo-kolankowate-boczne')                    # ciała kolankowate mają bryły w sąsiedniej okolicy
O.z_mozgowia('jądro siatkowate wzgórza', trojkaty=2600, gladko=1., barwa='#9F86D6')
for nz, ile in (('blaszka rdzenna wewnętrzna wzgórza', 2600), ('blaszka rdzenna zewnętrzna wzgórza', 2400)): O.z_mozgowia(nz, trojkaty=ile, gladko=.9, mat='wlokna', barwa=BIEL)
O.z_mozgowia('warstwa obwodowa wzgórza', trojkaty=1800, gladko=1., mat='wlokna', barwa=BIEL)

# ——— 3. niskowzgórze ———
O.z_mozgowia('warstwa niepewna', 'zona incerta', trojkaty=1400, barwa='#E3B7E6')
O.z_mozgowia('pęczek suteczkowo-wzgórzowy', 'mammillothalamic tract', trojkaty=900, gladko=1., mat='wlokna', barwa='#F4CF7E')
def wiazka(nz, osie, barwa, r=(.42, .34), **kw): v, t, n = M.rury([q for o, ile, roz in osie for q in W.peczki(o, ile, roz, r)], boki=6, krok=1.4); O.bryla(nz, v, t, n=n, mat='wlokna', barwa=barwa, strona='L+P', czesc=True, **kw)
wiazka('pole H Forela', [([(9.5, -21, -2.4), (8, -18, -2.2), (7, -15.5, -1.8), (6, -13, -1.2)], 16, (1.5, 1.5))], '#F6C445')
wiazka('pęczek wzgórzowy', [([(7, -15.5, -1.4), (8.2, -14.8, 1.2), (9.6, -13.4, 5), (11, -11.5, 9)], 12, (2.6, .5))], '#FFE09A')
wiazka('pęczek soczewkowy', [([(18.5, -8.5, 2.5), (15, -10, 1.6), (11.5, -12.2, -.2), (8.8, -14.4, -1.4), (7, -15.8, -1.8)], 12, (2.8, .5))], '#E8A02A')
wiazka('pętla soczewkowa', [([(18, -6, -4.6), (14, -5.2, -7), (10.2, -5.6, -7), (7.8, -8.2, -4.6), (6.6, -12, -2.4), (6.6, -15, -1.8)], 12, (1.3, 1.))], '#C8781E')

# ——— 4. cztery konary wzgórza i drogi, które do niego dochodzą ———
T = lambda *k: tuple(f'{x} torebki wewnętrznej' for x in k); CZOLO = ('superior frontal gyrus', 'middle frontal gyrus', 'inferior frontal gyrus, triangular part', 'inferior frontal gyrus, opercular part', 'frontal pole', 'medial orbital gyrus', 'lateral orbital gyrus', 'cingulate gyrus, rostral (anterior) part', 'anterior intermediate orbital gyrus', 'paracingulate gyrus', 'frontomarginal gyrus')
for nz, b, ile, jadra, przez, kora in (
        ('konar wzgórza przedni', '#FFD56B', 36, ('mediodorsal nucleus of thalamus', 'jądro przednio-brzuszne'), T('odnoga przednia'), CZOLO),
        ('konar wzgórza górny', '#F6B831', 48, ('ventral lateral nucleus of thalamus', 'ventral posterior lateral nucleus'), T('kolano', 'odnoga tylna', 'część nadsoczewkowa'), ('precentral gyrus', 'postcentral gyrus', 'paracentral lobule, rostral part', 'paracentral lobule, caudal part', 'supraparietal lobule')),
        ('konar wzgórza tylny', '#E28F1C', 46, ('jądro poduszki przyśrodkowe', 'jądro poduszki boczne', 'lateral posterior nucleus of thalamus', 'dorsal lateral geniculate nucleus'), T('część zasoczewkowa', 'część podsoczewkowa'), ('cuneus', 'lingual gyrus', 'occipital pole', 'inferior occipital gyrus', 'superior occipital gyrus', 'angular gyrus', 'middle temporal gyrus', 'superior temporal gyrus', 'supramarginal gyrus')),
        ('konar wzgórza dolny', '#A3501F', 18, ('ventral anterior nucleus of thalamus',), ('istota bezimienna',), ('temporal pole', 'planum polare', 'long insular gyri', 'perirhinal gyrus ( rostral part of FuGt)'))):
    os_ = W.wlokna(jadra, przez, kora, ile, **({'unikaj': ('komora boczna', 'third ventricle', 'skorupa', 'gałka blada', 'hipokamp')} if nz.endswith('dolny') else {})); v, t, n = M.rury(os_, boki=5, krok=4.); O.bryla(nz, v, t, n=n, mat='wlokna', barwa=b, strona='L+P', czesc=True, zr='allen')
O.z_mozgowia('konar górny móżdżku', 'superior cerebellar peduncle (brachium conjunctivum)', trojkaty=1200, gladko=1.2, mat='wlokna')
O.droga('wstęga przyśrodkowa', [[(4, -39+d, -40), (5.5+.3*d, -35+d, -30), (8.5+.3*d, -29+d, -18), (11, -26.5+.7*d, -9), (14.5, -25+.5*d, -1), (17, -23.5+.5*d, 5)] for d in (-1, 0, 1, 2)], r=(.6, .45), s_='t. IV, s. 162', widok=[222, 10])

# ——— 5. miejsca i nazwy ———
O.miejsce('jądro przednio-przyśrodkowe wzgórza', M.srodek('mammillothalamic tract', z=11), prom=2, poziom=4)
O.miejsce('jądro nadkolankowe', M.srodek('medial geniculate nuclei')+[-.5, 0, 3.4], prom=2, poziom=4)
O.miejsce('zrost międzywzgórzowy', M.srodek('reuniens nucleus (medioventral nucleus) of thalamus')*[0, 1, 1]+[-.65, 0, 1.5], prom=3, poziom=3, strona='S')
O.miejsce('guzek przedni wzgórza', M.srodek('jądro przednio-brzuszne')+[1, -2, 4.5], prom=3, poziom=3)
O.miejsce('prążek rdzenny wzgórza', M.do_ciala([(2.2, -21, 13.5)])[0], prom=3, poziom=3)
O.miejsce('pętla konarowa', M.do_ciala([(13, -5, -7.5)])[0], prom=3, poziom=4)
O.z_podstawy('kora ruchowa', 'k-zakret-przedsrodkowy'); O.z_podstawy('kora czuciowa', 'k-zakret-zasrodkowy', 'k-wieczko-ciemieniowe'); O.z_podstawy('kora słuchowa', 'k-zakrety-skroniowe-poprzeczne')
# pola kory, które nie pokrywają się z zakrętami, i dwie bruzdy graniczne – tylko w widoku „wzgórze i kora”
from scipy.spatial import cKDTree
SO, SS = W.bruzda('k-klinek', 'k-zakret-jezykowaty', (0, 1, 0), lambda P: -P[:, 0]), W.bruzda('k-zakret-przedsrodkowy', 'k-zakret-zasrodkowy', (0, .5, 1), lambda P: P[:, 0]+.5*P[:, 2]); KP = np.concatenate([wczytaj_bryly('mozgowie_podstawa', pelne=True)[k]['v'] for k in ('k-zakret-przedsrodkowy', 'k-placik-okolosrodkowy')]); od = lambda P, Q: cKDTree(Q).query(P)[0]
for nz, bry, war, b in (('kora wzrokowa', ('k-klinek', 'k-zakret-jezykowaty', 'k-biegun-potyliczny'), lambda P: 8.5-od(P, krzywa(SO)), '#3F2E86'), ('kora przedruchowa', ('k-zakret-czolowy-gorny', 'k-zakret-czolowy-srodkowy', 'k-czesc-wieczkowa'), lambda P: np.minimum(13-od(P, KP), np.maximum(P[:, 0]-41, P[:, 2]-1588)), '#E6DBFA')): v, t, n = W.pole_kory(bry, war); O.bryla(nz, v, t, n=n, mat='mozg', barwa=b, strona='L+P', czesc=True, zr='allen')
pw = wczytaj_bryly('mozgowie_podstawa', pelne=True); JAD = np.concatenate([pw[k]['v'] for k in ('wzgorze', 'poduszka-wzgorza')])[:, 1:]; v, t, n = W.przytnij(pw['k-przekroj']['v'], pw['k-przekroj']['t'], cKDTree(JAD).query(pw['k-przekroj']['v'][:, 1:])[0]-3.5, pw['k-przekroj']['n']); O.dolacz('istota biała półkul', 'k-przekroj-rama', v, t, n=n, mat='biala', strona='L+P', czesc=True, zr='allen')          # ściana przyśrodkowa z oknem na jądra
for nz, L in (('bruzda środkowa', SS), ('bruzda ostrogowa', SO)): v, t, n = M.rury([(L, [.55, .55])]); O.bryla(nz, v, t, n=n, mat='opona', strona='L+P', czesc=True, zr='allen')

# ——— 6. widoki ———
GLEB = dict.fromkeys(('blaszka-rdzenna-*-wzgorza', 'jadro-siatkowate-wzgorza', 'warstwa-obwodowa-wzgorza'), 'pelny')
O.dodaj_widok('s-wzgorze-jadra', 'jądra', az=216, el=22, cel=(10, -80, 1555), szer=106, wys=62, tel=dict(cel=(8, -80, 1550), szer=98, wys=110), pion=dict(cel=(10, -80, 1554), szer=108, wys=90), **MED, poziom=4, gleb=False, rozsun=1,
              tlo={**GLEB, 'jadra-posrodkowe-wzgorza': 'pelny', 'jadro-laczace': 'pelny',  'kora': 'brak', 'mozdzek': 'brak', 'pien': 'brak', 'jadro-czerwienne': 'brak', 'istota-czarna': 'brak', 'jadro-niskowzgorzowe': 'brak'})
O.widok.update(rozsun={'jadro-przednio-brzuszne': (-2, -8, 7), 'jadro-przednio-grzbietowe': (-6, -8, 10), 'jadro-przysrodkowe-wzgorza': (-15, 0, 0), 'jadra-posrodkowe-wzgorza': (-27, 1, 0), 'jadro-laczace': (-27, 1, -5), 'blaszka-rdzenna-wewnetrzna-wzgorza': (-3, 0, 0), 'jadro-srodkowo-posrodkowe': (-7, 2, -11), 'jadro-brzuszne-przednie': (3, -8, 1), 'jadro-brzuszne-posrednie': (5, -3, 4), 'jadro-boczne-grzbietowe': (-2, 2, 12), 'jadro-boczne-tylne': (3, 6, 9),
               'jadro-brzuszne-tylno-boczne': (11, 2, -3), 'jadro-brzuszne-tylno-przysrodkowe': (3, 3, -7), 'jadro-lukowate-dodatkowe': (-1, 3, -10), 'jadro-poduszki-przysrodkowe': (0, 13, 0), 'jadro-poduszki-boczne': (6, 14, 2), 'jadro-poduszki-dolne': (3, 13, -5), 'jadro-poduszki-przednie': (1, 10, 5), 'cialo-kolankowate-przysrodkowe': (1, 9, -10), 'cialo-kolankowate-boczne': (7, 8, -11),
               'blaszka-rdzenna-zewnetrzna-wzgorza': (18, 0, 0), 'jadro-siatkowate-wzgorza': (25, 0, 0), 'warstwa-obwodowa-wzgorza': (4, 0, 17)}, rozsunNazwy=['złożone', 'rozłożone'], rozsunStart=0)
O.dodaj_widok('s-wzgorze-i-kora', 'wzgórze i kora', az=272, el=6, cel=(10, -78, 1566), szer=196, wys=136, **MED, bok='L', poziom=3, gleb=False, podpisy=['jądro przyśrodkowe wzgórza', 'jądro brzuszne pośrednie', 'jądro brzuszne tylne', 'jądra boczne wzgórza', 'jądra poduszki', 'jądra przednie wzgórza', 'kora ruchowa', 'kora czuciowa', 'kora wzrokowa', 'płat czołowy', 'zakręt obręczy', 'kora przedruchowa', 'jądro ciała kolankowatego przyśrodkowego', 'jądra ciała kolankowatego bocznego', 'kora słuchowa', 'płat ciemieniowy', 'płat potyliczny', 'płat skroniowy', 'bruzda środkowa', 'bruzda ostrogowa', 'jądro brzuszne przednie', 'istota biała półkul'], tlo={'cialo-modzelowate': 'pelny', 'kora-wzrokowa': 'pelny', 'kora-przedruchowa': 'pelny', 'bruzda-*': 'pelny', 'k-przekroj': 'brak', 'k-przekroj-rama': 'pelny', 'mozdzek': 'brak', 'pien': 'brak', **dict.fromkeys(('jadro-siatkowate-wzgorza', 'jadro-niskowzgorzowe', 'istota-czarna', 'jadro-czerwienne', 'jadra-posrodkowe-wzgorza', 'jadro-laczace'), 'brak')},
              barwy={'jadro-brzuszne-przednie': '#E4D9C4', **dict.fromkeys(('k-zakret-czolowy-gorny', 'k-biegun-czolowy', 'k-zakret-czolowy-srodkowy', 'k-czesc-wieczkowa', 'k-czesc-trojkatna', 'k-wieczko-czolowe', 'k-zakret-czolowy-przysrodkowy', 'k-zakret-prosty', 'k-zakrety-oczodolowe', 'k-pole-podspoidlowe'), '#CDBCE6'), **dict.fromkeys(('k-zakret-przedsrodkowy', 'k-placik-okolosrodkowy'), '#A3ABDC'), **dict.fromkeys(('k-zakret-zasrodkowy', 'k-wieczko-ciemieniowe'), '#C07FBE'),
                     **dict.fromkeys(('k-placik-ciemieniowy-gorny', 'k-przedklinek'), '#E3A3B6'), **dict.fromkeys(('k-zakret-nadbrzezny', 'k-zakret-katowy', 'k-zakret-potyliczny-gorny', 'k-zakret-potyliczny-dolny', 'k-zakret-skroniowy-gorny', 'k-zakret-skroniowy-srodkowy', 'k-zakret-skroniowy-dolny', 'k-zakret-wrzecionowaty', 'k-klinek', 'k-zakret-jezykowaty', 'k-biegun-potyliczny'), '#8573B8'), **dict.fromkeys(('k-zakret-obreczy', 'k-ciesn-zakretu-obreczy'), '#F0D3D2'),
                     **dict.fromkeys(('cialo-kolankowate-boczne',), '#5A4A80'), **dict.fromkeys(('k-zakrety-skroniowe-poprzeczne', 'cialo-kolankowate-przysrodkowe'), '#8E5A8C')})
O.dodaj_widok('s-konary-wzgorza', 'konary wzgórza', az=78, el=10, cel=(26, -78, 1564), szer=196, wys=134, **MED, poziom=4, gleb=False, tlo={'*': 'brak', 'kora': .10, 'mozdzek': .06, 'pien': .10, 'konar-wzgorza-*': 'pelny', 'wzgorze': 'pelny', 'poduszka-wzgorza': 'pelny', 'odnoga-*-torebki-wewnetrznej': .32}, barwy={'konar-wzgorza-przedni': '#E9C67C', 'konar-wzgorza-gorny': '#DB9F5E', 'konar-wzgorza-tylny': '#C27F5C', 'konar-wzgorza-dolny': '#8C5648'})
O.dodaj_widok('niskowzgorze', 'niskowzgórze', az=342, el=9, cel=(11, -88, 1546.5), szer=62, wys=38, tel=dict(cel=(12, -88, 1543), szer=48, wys=66), **MED, poziom=4, gleb=False, tlo={'*': 'brak', 'galka-*': 'pelny', 'wzgorze': .13, 'pien': .10, **dict.fromkeys(('jadro-niskowzgorzowe', 'warstwa-niepewna', 'pole-h-forela', 'peczek-wzgorzowy', 'peczek-soczewkowy', 'petla-soczewkowa', 'jadro-czerwienne', 'istota-czarna', 'peczek-suteczkowo-wzgorzowy'), 'pelny')},
              podpisy=['jądro niskowzgórzowe', 'warstwa niepewna', 'pęczek soczewkowy', 'pętla soczewkowa', 'pęczek wzgórzowy', 'pole H Forela', 'gałka blada', 'jądro czerwienne', 'istota czarna', 'pęczek suteczkowo-wzgórzowy', 'wzgórze'])
P = {**{k: w for k, w in J.items() if k not in ('jądro łączące', 'jądra pośrodkowe wzgórza')}, 'jądra pośrodkowe wzgórza': (['midline nuclear complex', 'reuniens nucleus (medioventral nucleus) of thalamus'], '#D9CCF7'), 'blaszka rdzenna wewnętrzna wzgórza': (['blaszka rdzenna wewnętrzna wzgórza'], '#FFF0C6'), 'blaszka rdzenna zewnętrzna wzgórza': (['blaszka rdzenna zewnętrzna wzgórza'], '#FFE7A8'), 'jądro siatkowate wzgórza': (['jądro siatkowate wzgórza'], '#9F86D6'), 'warstwa obwodowa wzgórza': (['warstwa obwodowa wzgórza'], '#FFF6DE'),
     'warstwa niepewna': (['zona incerta'], '#E3B7E6'), 'pęczek wzgórzowy': (['pęczek wzgórzowy'], '#FFE09A'), 'pęczek soczewkowy': (['pęczek soczewkowy'], '#E8A02A'), 'pole H Forela': (['pole H Forela'], '#F6C445'), 'pęczek suteczkowo-wzgórzowy': (['mammillothalamic tract'], '#E09B2F')}
CIEC = dict(strona=1, tel=dict(cel=(6, -84, 1546), szer=66, wys=96), cel=(12, -84, 1552), szer=84, wys=50, pola=P)
O.przekroj('przekroj-przedni', 'przekrój przedni', czolowy=-13, **CIEC, podpisy=['jądra przednie wzgórza', 'jądro przyśrodkowe wzgórza', 'jądro brzuszne przednie', 'jądro brzuszne pośrednie', 'blaszka rdzenna wewnętrzna wzgórza', 'jądro siatkowate wzgórza', 'jądro niskowzgórzowe', 'warstwa niepewna', 'pęczek soczewkowy', 'pęczek wzgórzowy', 'blaszka rdzenna zewnętrzna wzgórza', 'pole H Forela', 'pęczek suteczkowo-wzgórzowy', 'torebka wewnętrzna', 'istota czarna', 'komora trzecia', 'warstwa obwodowa wzgórza'])
O.przekroj('przekroj-tylny', 'przekrój tylny', czolowy=-23, **CIEC, podpisy=['jądro przyśrodkowe wzgórza', 'jądro środkowo-pośrodkowe', 'jądro brzuszne tylno-boczne', 'jądro brzuszne tylno-przyśrodkowe', 'jądro boczne tylne', 'blaszka rdzenna wewnętrzna wzgórza', 'jądro siatkowate wzgórza', 'jądro poduszki przednie', 'blaszka rdzenna zewnętrzna wzgórza', 'jądro czerwienne', 'istota czarna', 'torebka wewnętrzna', 'komora trzecia'])
if __name__ == '__main__': O.zapisz()
