"""Splot lędźwiowy i krzyżowy (t. V, s. 95–119)."""
from _wspolne import *
from nerwy import *
O = Okolica('splot_ledzwiowo_krzyzowy', 'Splot lędźwiowy i krzyżowy', widok=dict(kr='Splot lędźwiowo-krzyżowy', cel=(52, -78, 935), szer=300, wys=310, az=12, el=4, strona=1, tel=dict(cel=(40, -78, 935), szer=280, wys=330)), tlo=dict(klatka=.16, kosci_reki=.12))
K, PN = 'gałąź brzuszna nerwu rdzeniowego', 'pień nerwu rdzeniowego'
LE, KR = dict(splot='splot-ledzwiowy'), dict(splot='splot-krzyzowy')
PSO, BIO, GR = 'ledzwiowy-wiekszy', 'biodrowy', 'gruszkowaty'
skora = lambda p, g=3.: na('skora', p, -g)
def galaz(p, P, r, s_, ktory, **k): return O.nerw(K, P, od=(PN, 1., NR[p]), r=r, cz=NR[p], ozn=p, skr=p, seg=p, wlokna='rcw', poziom=2, nazwa=f'gałąź brzuszna {p} – korzeń splotu {ktory}', s_=s_, **k)
# ——— splot lędźwiowy: gałęzie brzuszne L1–L4 w mięśniu lędźwiowym większym (s. 97–99, 105–108) ———
N1, N2 = (31, -72, 1021), (33, -78.5, 987); UD = (55, -80.5, 927)                         # rozwidlenia L1 i L2; początek n. udowego ok. 3 cm w bok od trzonu L5 (s. 108)
# ——— n. biodrowo-podbrzuszny i biodrowo-pachwinowy (s. 99–101): na m. czworobocznym lędźwi za nerką, potem między mięśniami brzucha ———
wsc = lambda p: miedzy('poprzeczny-brzucha', 'skosny-wewnetrzny', p)
# ——— splot krzyżowy (s. 116–117): trójkąt na przedniej powierzchni m. gruszkowatego, wierzchołek przechodzi w n. kulszowy ———
KU = (49.5, -43.8, 846)
SR = (42, -36.5, 834)
# ——— gałęzie długie splotu krzyżowego (s. 117–121) ———
sm = lambda p: miedzy('posladkowy-sredni', 'posladkowy-maly', p)
wl = lambda p, o=1.6: na('posladkowy-wielki', p, o)
galaz('L1', [(24, -73, 1028), N1], (1.35, 1.2), '97–99', 'lędźwiowego', **LE)
galaz('L2', [(26, -77.5, 997.5), N2, (41, -81.5, 965), (49, -82, 943), UD], (1.6, 1.3), '97, 108', 'lędźwiowego', **LE)
galaz('L3', [(27.5, -77, 970), (35.5, -79.5, 958), (45.5, -81.5, 941), UD], (1.8, 1.6), '97, 108', 'lędźwiowego', **LE)
q4 = galaz('L4', [(28, -69.5, 941.5), (36.5, -75.5, 935.5), (46, -79, 931), UD], (1.95, 1.5), '97, 108', 'lędźwiowego', **LE)
galaz('L5', [(28, -60.5, 914.5), (32.5, -64.5, 906), (36.5, -67.5, 897)], (2.1, 2.1), '97, 116', 'krzyżowego', **KR)
O.nerw('pętle splotu lędźwiowego', [(34.5, -76.5, 1006)], od=(K, .85, 21), do=(K, .22, 22), r=.85, poziom=3, seg='L1–L2', s_='98', wlokna='rcw', omin=False, styk='proste', styk_do='proste', **LE)
q = O.nerw('nerw biodrowo-podbrzuszny', [(43, -66.5, 1009), (58, -60.5, 998), (71, -63, 985), wsc((86, -66, 973)), wsc((103, -84, 962)), wsc((117, -110, 944)), wsc((119, -138, 922)), wsc((103, -166, 899)), wsc((76, -186, 879))], od=(K, 1., 21), r=(1.35, .75), poziom=2, seg='Th12, L1', s_='99–100', wlokna='rc', miesnie=['poprzeczny-brzucha', 'skosny-wewnetrzny', 'skosny-zewnetrzny'], widok=[40, 5], **LE)
kon = O.przy('nerw biodrowo-podbrzuszny', 1.)
O.nerw('gałąź skórna przednia nerwu biodrowo-podbrzusznego', [sr(kon, skora(przesun(kon, przysr=22, przod=14, dol=8))), skora(przesun(kon, przysr=30, przod=16, dol=14)), skora(przesun(kon, przysr=48, przod=16, dol=24))], od=('nerw biodrowo-podbrzuszny', 1.), r=(.65, .35), poziom=3, wlokna='c', s_='100', seg='L1', **LE)
O.nerw('gałąź skórna boczna nerwu biodrowo-podbrzusznego', [skora((132, -88, 962)), skora((143, -84, 935)), skora((150, -78, 902)), skora((152, -72, 870))], od=('nerw biodrowo-podbrzuszny', .47), r=(.7, .35), poziom=3, wlokna='c', s_='100', seg='L1', **LE)
q = O.nerw('nerw biodrowo-pachwinowy', [(42, -68.5, 1002), (57, -62, 984), (71, -61.5, 968), wsc((87, -66, 958)), wsc((104, -88, 946)), wsc((116, -116, 926)), wsc((115, -140, 905)), wsc((97, -162, 884)), wsc((73, -174, 861)), (47, -167, 836), (30, -157, 815)], od=(K, 1., 21), r=(1.15, .65), poziom=2, seg='L1', s_='100–101', wlokna='rc', miesnie=['poprzeczny-brzucha', 'skosny-wewnetrzny'], widok=[30, 5], **LE)
O.nerw('nerwy mosznowe przednie', [(24, -157, 799), (20.5, -153, 779), (19, -150, 760)], od=('nerw biodrowo-pachwinowy', 1.), r=(.6, .3), poziom=3, wlokna='c', s_='101', seg='L1', omin=False, **LE)
# ——— n. płciowo-udowy (s. 101–102): przebija m. lędźwiowy większy, zbiega po jego przedniej powierzchni ———
q = O.nerw('nerw płciowo-udowy', [(31.5, -76, 1012), (32.5, -86, 1002), (33.5, -99, 990), na(PSO, (36, -112, 974), 1.1), na(PSO, (43, -113, 948), 1.1), na(PSO, (52, -113, 920), 1.1), na(PSO, (58, -116, 893), 1.2), (62.5, -114.5, 868)], od=(K, .98, 21), r=(1.05, .85), poziom=2, seg='L1–L2', s_='101–102', wlokna='rc', widok=[15, 5], **LE)
O.odnoga(q, [(29.5, -84, 995), (33, -93.5, 995.5)], od=(K, .3, 22), do='nerw płciowo-udowy', r=.8)
O.nerw('gałąź płciowa nerwu płciowo-udowego', [(58, -117, 853), (55, -128, 845), (47, -141, 836), (35, -149, 820), (25, -149.5, 801), (19, -145, 780), (17, -142, 760)], od=('nerw płciowo-udowy', 1.), r=(.7, .4), poziom=3, seg='L1', s_='102', wlokna='rc', omin=False, **LE)
O.nerw('gałąź udowa nerwu płciowo-udowego', [(64, -119, 850), (64.5, -130, 835), (64, -145, 817), skora((65, -166, 795)), skora((68, -168, 765)), skora((72, -168, 735))], od=('nerw płciowo-udowy', 1.), r=(.65, .35), poziom=3, seg='L1–L2', s_='102', wlokna='c', omin=False, **LE)
# ——— n. skórny boczny uda (s. 103): po m. biodrowym do kolca biodrowego przedniego górnego, dalej skóra bocznej powierzchni uda ———
q = O.nerw('nerw skórny boczny uda', [(41, -76.5, 972), (50, -75.5, 961), (62, -75.5, 953), (74, -77, 943), na(BIO, (88, -93, 925), 1.3), na(BIO, (103, -114, 907), 1.3), (118.5, -137.5, 891), (122.5, -144.5, 874), (126, -146, 855)], od=(K, .4, 22), r=(1.15, .95), poziom=2, seg='L2–L3', s_='103', wlokna='c', widok=[40, 5], skora=['udo-boczne'], **LE)
O.odnoga(q, [(36.5, -76.5, 963), (47, -75.6, 961)], od=(K, .3, 23), do='nerw skórny boczny uda', r=.85)
O.odnoga(q4, [(29.5, -67.5, 931), (32.5, -67, 915), (36.5, -67.5, 897)], od=.3, r=(1.15, 1.15))
O.nerw('pień lędźwiowo-krzyżowy', [(36.5, -67.5, 897), (39.5, -64, 886), (43, -55.5, 872), (47, -47.5, 857), KU], od=[(K, 1., 25)], r=(2.35, 2.2), poziom=2, seg='L4–L5', s_='97, 116', wlokna='rcw', **KR)
galaz('S1', [(29, -47, 873), (37, -46.5, 862), (44, -45.5, 852), KU], (2.1, 2.1), '97, 116', 'krzyżowego', **KR)
galaz('S2', [na(GR, (28, -36, 859), 1.6), na(GR, (38, -42, 851), 1.8), KU], (1.7, 1.6), '97, 116', 'krzyżowego', **KR)
galaz('S3', [na(GR, (27, -29, 846), 1.4), na(GR, (37, -36, 842), 1.6), KU], (1.3, 1.15), '97, 116', 'krzyżowego', **KR)
galaz('S4', [(24, -20.5, 831), (33, -28, 830), SR], (.9, .8), '97, 116', 'krzyżowego', **KR)
galaz('S5', [(15.5, -15, 811), (15, -16.5, 803)], (.7, .55), '97, 145', 'krzyżowego', **KR); galaz('Co', [(12, -11.5, 798.5), (15, -16.5, 803)], (.5, .5), '97, 145', 'krzyżowego', **KR)
O.S[-1]['nazwa'] = 'gałąź brzuszna nerwu guzicznego'
q = O.nerw('nerw pośladkowy górny', [(47, -48, 867), (55, -42, 865.5), (64, -37.5, 867), (73, -40, 872), sm((86, -47, 876)), sm((101, -54, 875)), sm((117, -68, 870)), sm((129, -86, 861)), (137, -106, 852), na('naprezacz-powiezi-szerokiej', (139, -118, 842), -.6)], od=('pień lędźwiowo-krzyżowy', .62), r=(1.45, .55), poziom=2, seg='L4–S1', s_='118', wlokna='r', miesnie=['posladkowy-sredni', 'posladkowy-maly', 'naprezacz-powiezi-szerokiej'], widok=[150, 5], **KR); O.odnoga(q, [(83, -40, 889), (92, -40, 905), (100, -46, 918)], od=.36, r=(.8, .4)); O.odnoga(q, [(47, -46.2, 861)], od=(K, .8, 26), do='nerw pośladkowy górny', r=.9)
q = O.nerw('nerw pośladkowy dolny', [(53, -37.5, 838), (61, -28, 824), (68, -20.5, 811), wl((76, -18, 798), 1.2), wl((84, -20, 782), -.4)], od=('pień lędźwiowo-krzyżowy', .97), r=(1.4, .6), poziom=2, seg='L5–S2', s_='118–119', wlokna='r', miesnie=['posladkowy-wielki'], widok=[170, 5], **KR)
O.odnoga(q, [(64, -14, 828), wl((62, -10, 846), -.4), wl((60, -8, 864), -.8)], od=.5, r=(.8, .4)); O.odnoga(q, [(84, -21.5, 812), wl((98, -28, 815), -.3), wl((112, -34, 818), -.6)], od=.64, r=(.8, .4)); O.odnoga(q, [wl((68, -13, 788), .6), wl((62, -10, 768), -.5)], od=.66, r=(.75, .4))
# ——— miejsca (s. 118) ———
O.miejsce('otwór nadgruszkowy', (56, -41.5, 865), prom=6, poziom=2, od='nerw pośladkowy górny', widok=[165, 3])
O.miejsce('otwór podgruszkowy', pkt('otwor-podgruszkowy'), prom=8, poziom=2, widok=[165, 3])
# ——— widoki (ujęcia z listy w plikach scen) ———
# ——— gałęzie krótkie splotu krzyżowego (s. 117) ———
O.nerw('gałąź do mięśnia gruszkowatego', [(36, -47, 860), na('gruszkowaty', (42, -40, 859), .2)], od=('gałąź brzuszna nerwu rdzeniowego', .7, NR['S1']), r=(.8, .5), poziom=4, seg='S1–S2', s_='117', wlokna='r', miesnie=['gruszkowaty'], widok=[20, 5])
O.nerw('gałąź do mięśnia zasłaniacza wewnętrznego i bliźniaczego górnego', [(52, -38, 833), (53, -31, 823), (48, -31, 812), (42, -40, 802), na('zaslaniacz-wewnetrzny', (38, -52, 797), .3)], od=('nerw kulszowy', .02), r=(.85, .5), poziom=4, seg='L5–S2', s_='117', wlokna='r', miesnie=['zaslaniacz-wewnetrzny', 'blizniaczy-gorny'], widok=[165, 5])
O.nerw('gałąź do mięśnia czworobocznego uda i bliźniaczego dolnego', [(59, -44, 826), (66, -46, 806), (72, -49, 784), na('czworoboczny-uda', (78, -52, 764), .3)], od=('nerw kulszowy', .04), r=(.85, .5), poziom=4, seg='L4–S1', s_='117', wlokna='r', miesnie=['czworoboczny-uda', 'blizniaczy-dolny'], widok=[165, 5])
# ——— otwór kulszowy mniejszy (s. 118, 142) i ciasne miejsca całej kończyny (s. 101–102, 107–110, 113–114, 118, 128, 134–135, 142) ———
from _obwod import *
W = 's-przejscia-konczyny-dolnej'; pach = dict(cel=(66, -128, 834), szer=132, wys=100, az=18, el=16, pod=['rozstep-miesni', 'rozstep-naczyn', 'nerw-udowy', 'galaz-udowa-nerwu-plciowo-udowego', 'nerw-biodrowo-pachwinowy']); posl = dict(cel=(62, -42, 838), szer=140, wys=108, az=166, el=6)
NC, KD = przejscia(O, W, 'prz-kd', [
    ('pachwina', 'pod więzadłem pachwinowym', 'rozstęp mięśni', (76, -117.5, 842), 14, (-.23, -.31, -.92), pach, dict(od=['nerw udowy'], spl=.6, gora=(1, .3, .1), s='102, 107–108')),
    (None, None, 'rozstęp naczyń', (55, -119, 830), 9, (-.1, -.45, -.9), None, dict(od=['gałąź udowa nerwu płciowo-udowego'], spl=.8, gora=(1, 0, 0), s='102', widok=[18, 16])),
    ('zaslonowy', 'kanał zasłonowy', 'kanał zasłonowy', (42.6, -97.5, 812), 5.2, (-.27, -.43, -.86), dict(cel=(42, -94, 814), szer=92, wys=70, az=236, el=18, pod=['kanal-zaslonowy', 'nerw-zaslonowy']), dict(od=['nerw zasłonowy'], s='113–114')),
    ('przywodziciele', 'kanał przywodzicieli', 'kanał przywodzicieli', (43, -110, 536), 12, (.1, .2, -.97), dict(cel=(52, -100, 520), szer=150, wys=220, az=-48, el=4, pod=['kanal-przywodzicieli', 'nerw-udowo-goleniowy']), dict(od=['nerw udowo-goleniowy'], s='110')),
    ('posladek', 'otwory pośladka', 'otwór nadgruszkowy', (56, -41.5, 865), 6.5, (.65, .72, .1), posl, dict(jest=1)),
    (None, None, 'otwór podgruszkowy', pkt('otwor-podgruszkowy'), 8.5, (.55, .75, -.4), None, dict(jest=1, spl=.8)),
    (None, None, 'otwór kulszowy mniejszy', (43.5, -35.5, 809), 7, (-.5, -.75, -.42), None, dict(od=['nerw sromowy'], spl=.75, s='118, 142', widok=[190, 5])),
    ('sromowy', 'kanał sromowy', 'kanał sromowy', (37.4, -46.5, 791), 4.2, (-.22, -.7, -.68), dict(cel=(38, -48, 796), szer=100, wys=76, az=236, el=6, pod=['kanal-sromowy', 'nerw-sromowy']), dict(od=['nerw sromowy'], s='142')),
    ('strzalka', 'szyjka strzałki', 'szyjka strzałki', pkt('szyjka-strzalki'), 7, (-.1, -.67, -.73), dict(cel=(104, -62, 338), szer=126, wys=98, az=112, el=6, pod=['szyjka-strzalki', 'nerw-strzalkowy-wspolny', 'nerw-piszczelowy']), dict(jest=1)),
    ('kostka', 'za kostką przyśrodkową', 'kanał kostki przyśrodkowej', pkt('kanal-kostki-przysrodkowej'), 9, (-.2, -.3, -.93), dict(cel=(66, -66, 4), szer=128, wys=100, az=-122, el=8, pod=['kanal-kostki-przysrodkowej', 'nerw-piszczelowy']), dict(jest=1))],
    [('t-udowa', 'tętnica udowa', {}), ('z-udowa', 'żyła udowa', dict(zyla=True, P=[(49, -108, 838), (46.5, -118, 818), (45, -130, 790), (43.5, -134, 757)], r=(5, 4.8))), ('t-zaslonowa', 'tętnica zasłonowa', {}), ('t-sromowa-wewnetrzna', 'tętnica sromowa wewnętrzna', dict(b=.72)), ('t-posladkowa-gorna', 'tętnica pośladkowa górna', {}), ('t-posladkowa-dolna', 'tętnica pośladkowa dolna', dict(b=.45)), ('t-piszczelowa-tylna', 'tętnica piszczelowa tylna', dict(a=.75))])
tasma(O, [W, 's-posladek'], 'prz-kd', 'wiezadlo-krzyzowo-kolcowe', 'więzadło krzyżowo-kolcowe', [(12, -14, 822), (24, -22, 822), (36, -30.5, 820.5), (46, -35.5, 818)], [(1.1, 11), (1.1, 8), (1.2, 4.5), (1.3, 2.4)])
tasma(O, [W, 's-posladek'], 'prz-kd', 'wiezadlo-krzyzowo-guzowe', 'więzadło krzyżowo-guzowe', [(30, -6, 853), (28, -8.5, 832), (30.5, -14, 811), (36.5, -23, 790), (43, -33, 771), (45, -42, 759)], [(1.2, 13), (1.3, 10), (1.4, 6.5), (1.4, 5), (1.4, 6.5), (1.2, 8)])
KM = ['gruszkowaty', 'wiezadlo-pachwinowe', 'przywodziciel-wielki', 'obszerny-przysrodkowy', 'ledzwiowy-wiekszy', 'biodrowy', 'zaslaniacz-zewnetrzny']
PRZEZ = {'rozstep-miesni': ['nerw-udowy', 'nerw-skorny-boczny-uda'], 'rozstep-naczyn': ['galaz-udowa-nerwu-plciowo-udowego'], 'kanal-zaslonowy': ['nerw-zaslonowy'], 'kanal-przywodzicieli': ['nerw-udowo-goleniowy'], 'otwor-nadgruszkowy': ['nerw-posladkowy-gorny'], 'otwor-podgruszkowy': ['nerw-kulszowy', 'nerw-posladkowy-dolny', 'nerw-skorny-tylny-uda', 'nerw-sromowy'], 'otwor-kulszowy-mniejszy': ['nerw-sromowy'], 'kanal-sromowy': ['nerw-sromowy'], 'szyjka-strzalki': ['nerw-strzalkowy-wspolny'], 'kanal-kostki-przysrodkowej': ['nerw-piszczelowy']}
TE = ['pien-ledzwiowo-krzyzowy', 'nerw-biodrowo-pachwinowy', 'nerw-strzalkowy-gleboki', 'nerw-strzalkowy-powierzchowny', 'nerw-podeszwowy-*', *PRZEZ, *{x for L in PRZEZ.values() for x in L}]
O.dodaj_widok(W, 'ciasne miejsca', az=24, el=3, cel=(74, -80, 470), szer=330, wys=1110, strona=0, bok='L', naturalne=1, miejsca=PRZEZ, zostan=['prz-kd'], nic=[dict(id='calosc', n='całość', start=True), *NC], kadry={'calosc': dict(cel=(74, -80, 470), szer=330, wys=1110, az=24, el=3), **KD},
    tlo={**CICHO, **{k: 'pelny' for k in (*TE, 'kregoslup', 'kosc', 'kosci_nogi', 'prz-kd', *KM)}}, napisow=9, podpisy=[rejestry()[x]['pl'] for x in PRZEZ])
for i_ in ('otwor-nadgruszkowy', 'otwor-podgruszkowy', 'otwor-kulszowy-mniejszy', 't-sromowa-wewnetrzna', 't-posladkowa-gorna', 't-posladkowa-dolna'): O.B['prz-kd-'+i_]['tylko'].append('s-posladek')
PO = ['otwor-nadgruszkowy', 'otwor-podgruszkowy', 'otwor-kulszowy-mniejszy', 'nerw-posladkowy-gorny', 'nerw-posladkowy-dolny', 'nerw-kulszowy', 'nerw-skorny-tylny-uda', 'nerw-sromowy']
O.dodaj_widok('s-posladek', 'otwory pośladka', az=158, el=6, cel=(66, -45, 840), szer=150, wys=130, bok='L', gleb=False, naturalne=1, miejsca={k: PRZEZ[k] for k in PO[:3]}, zostan=['prz-kd'], tel=dict(cel=(58, -45, 845), szer=105, wys=150), tlo={**CICHO, **{k: 'pelny' for k in ('kregoslup', 'kosc', 'kosci_nogi', 'gruszkowaty', 'zaslaniacz-wewnetrzny', 'prz-kd', *PO)}}, podpisy=[rejestry()[x]['pl'] for x in PO])
if __name__ == '__main__': O.zapisz()
