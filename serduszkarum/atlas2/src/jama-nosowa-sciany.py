#!/usr/bin/env python3
"""Tablica „jama-nosowa-sciany”: ściana boczna z małżowinami i gardło, przegroda nosa bez błony śluzowej, wycinek błony śluzowej. Fakty: Bochenek t. IV, s. 4–24 (ryc. 1, 8, 11)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _O1_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1200; K = {}; KP = {}
V = Bok(7.15, 322, 526); VP = Bok(5.35, 486, 1092, -1)
# przegroda (p, y): chrząstka czworoboczna – kąty: górny, przedni, dolny, tylny
KG, KPD, KD, KT = (61.6, -38), (78.8, -12), (64, -2.2), (38, -17)
PG = [KG, (66.6, -29.8), (72.8, -20.6), KPD]; PD = [KPD, (76, -8.6), (70, -4.6), KD]; TD = [KD, (55, -6.8), (46, -11.8), KT]; TG = [KT, (45.6, -24.4), (54, -32), KG]
WT = [(38, -17), (30, -21.6), (22, -26.6), (15.4, -31)]

def przegroda(P):
    U, K_ = VP, KP; f = U.f; pl = lambda q, s_=.5: U.g(k_(q, s_)); cz = box(-14, -62, 200, 21); kr = lambda q, w=1.3, o=.5, kol='#6f5636': P.kreska(U.l(q), kol, w, o)
    glowa_przysr(P, U, K_, cz=cz, gardlo=False, przegroda=True)
    # jama nosowa w głębi i gardło za przegrodą
    P.bryla(pl([(12, -27), (2, -26.4), (-10, -23), (-16, -10), (-12, 4), (2, 1), (6, -14)], .8), SLG, r=5*U.s, wyp=.5, kontur=0)
    gabka(P, U, k_([(46, -49), (44, -56), (40, -58.6), (36, -55), (33, -49)]), 1, 4, 2.4)                                           # grzebień koguci
    P.bryla(pl(PRZEG, .8).buffer(1.2), SL, r=2*U.s, wyp=.6, kontur=1.2)                                                             # brzeg odciętej śluzówki
    sit = k_([(60.4, -43.6), (54, -46.6), (46, -47), (32, -45.4), (18, -44.4), (14, -41.6), (13.8, -34.6), (15.4, -31), (22, -26.6), (30, -21.6), (38, -17), (45.6, -24.4), (54, -32), (61.6, -38), (61.8, -41)], .4)
    kosc(P, U, sit, 3, faktura=.4, ziarno=6, cien=None, paleta=('#a88c62', '#efe2c4', '#fffaea', '#6f5636')); K_['bpion'] = U.g(sit)
    lem = k_([(13.4, -33), (15.4, -31), (22, -26.6), (30, -21.6), (38, -17), (46, -11.8), (55, -6.8), (62.4, -3), (60, -1.6), (46, -.4), (20, -.2), (1.6, .2), (2.2, -5), (5, -15), (9, -25), (12.4, -28.6)], .4)
    kosc(P, U, lem, 3, faktura=.4, ziarno=6, cien=None, paleta=('#a3814f', '#e6d0a0', '#fbf0d2', '#6b4f2b')); K_['lem'] = U.g(lem)
    kr([(10, -24.6), (20, -17), (32, -9.6), (44, -4.6), (50, -2)], 1.6, .35)                                                         # bruzda nerwu i naczyń na lemieszu
    ch = Polygon(krzywa(PG, .5)+krzywa(PD, .5)[1:]+krzywa(TD, .5)[1:]+krzywa(TG, .5)[1:]).buffer(.5).buffer(-.5); wt = szereg(WT, [2.2, 1.8, 1.3, .55], .5)
    cal = unary_union([ch, wt]).buffer(4).buffer(-4).buffer(-.6).buffer(.6); P.bryla(U.g(cal), CH, r=2.6*U.s, wyp=.8, kontur=1.8, plamy=1, cien=(2, 3, 4, .3)); K_['ch'] = U.g(cal); K_['chc'] = U.g(ch); K_['wt'] = U.g(wt.difference(ch))
    P.bryla(U.g(szereg([(57, -5.8), (47.4, -11.4), (38, -17.6), (28, -23)], [.5, .9, .9, .4], .5)), CH, r=1.4*U.s, kontur=0, wyp=1.7, cien=(1.4, 2.6, 3.4, .30))     # grzebień przegrody
    bl = k_([(79.6, -11), (81.4, -7.4), (80.8, -4), (77, -1.8), (71.4, -1), (67.4, .2), (65, -1.2), (70.4, -4), (76.4, -7.8)], .4); P.bryla(U.g(bl), ('#c99078', '#edc4b0', '#fae2d5', '#94604b'), r=2*U.s, kontur=1.2); K_['blon'] = U.g(bl)
    od = k_([(80.4, -9.4), (80.8, -6), (78.4, -3.4), (72.4, -2.2), (69.6, -2.2), (70, -3.2), (75.4, -4.8), (78.4, -7.2)], .3); P.bryla(U.g(od), CH, r=1*U.s, kontur=1.4, cien=(1.5, 2.4, 2.4, .3)); K_['odn'] = U.g(od)
    pw = U.g(szereg([(61.4, -5.2), (57, -7.4), (52.4, -10)], [.7, 1.15, .6], .4)); P.bryla(pw, ('#6f8c97', '#b9d2d8', '#eef8f8', '#3f5b66'), r=1*U.s, kontur=1.4, cien=(1.4, 2, 2, .35)); K_['chp'] = pw
    na = U.g(szereg([(62, -7.8), (59, -9.4), (55, -11.6)], [.75, .5, .3], .4)); P.bryla(na, SLM, r=.6*U.s, kontur=1.2); P.dolek(U.g(Point(62, -7.8).buffer(.62)), 1, 1.4, '#3a120e'); K_['napr'] = na
    dach_podnieb(P, U, K_, miekkie=False, zeby=False, przegroda=True)

def sluzowka(P):
    """Wycinek błony śluzowej okolicy oddechowej (przekrój prostopadły, półschemat)."""
    X0, X1, Y0 = 672, 932, 800; rnd = random.Random(11); fal = lambda x, a=3.4: a*math.sin((x-X0)/34)+1.4*math.sin((x-X0)/11+1)
    gz = lambda y, a=3.4: [(x, y+fal(x, a)) for x in range(X0, X1+1, 6)]
    pas_ = lambda ya, yb, a=3.4: Polygon(gz(ya, a)+gz(yb, a)[::-1])
    caly = pas_(Y0-8, Y0+318); P.cien(caly, 5, 8, 9, .25)
    nab, bpo, bwl, oko, kos = pas_(Y0, Y0+46), pas_(Y0+46, Y0+51), pas_(Y0+51, Y0+262), pas_(Y0+262, Y0+274), pas_(Y0+274, Y0+318); K.update(nab=nab, bwl=bwl)
    P.bryla(kos, GABKA, r=6, wyp=.5, faktura=3, ziarno=7, kontur=1.2); P.bryla(oko, 'sciegno', r=4, kontur=1.1)
    P.bryla(bwl, ('#d8a79a', '#f3d3c7', '#fdeee6', '#9a5e52'), r=30, wyp=.25, kontur=1.1, plamy=1.5, wlokna=[[(x, y), (x+30, y+rnd.uniform(-7, 7)), (x+62, y+rnd.uniform(-9, 9))] for x, y in [(rnd.uniform(X0-10, X1-40), rnd.uniform(Y0+56, Y0+256)) for _ in range(230)]], w_moc=.45)
    # sploty jamiste – szerokie naczynia żylne w głębi blaszki właściwej
    zy = [szereg([(680, 1002), (708, 1010), (732, 1000)], [9, 14, 8]), szereg([(722, 1040), (756, 1032), (784, 1042), (812, 1034)], [9, 15, 14, 8]), szereg([(770, 992), (796, 1000), (818, 990)], [7, 11, 7]), szereg([(838, 1040), (870, 1034), (904, 1042), (926, 1036)], [8, 14, 15, 9]), szereg([(854, 996), (882, 1002), (912, 994)], [7, 12, 8])]
    zy = [g.intersection(bwl.buffer(-2)) for g in zy]; K['zy'] = zy
    for g in zy: P.bryla(g.buffer(2.2), ('#5f6f93', '#9fadc9', '#dfe6f2', '#3c4968'), r=3, kontur=1.1); P.bryla(g, ('#2f3c60', '#566a96', '#8fa1c6', '#28345a'), r=7, kontur=0, wyp=.7); P.dolek(g, .45, 4, '#1b2442')
    # gruczoły nosowe: przewód do powierzchni i gronka pęcherzyków w głębi
    gr = []
    for x, y, zn in ((732, 928, 1), (832, 938, -1), (898, 922, 1)):
        prz = szereg([(x, Y0+1+fal(x)), (x+zn*2, Y0+40), (x-zn*3, Y0+74), (x, y-14)], [3.6, 3.2, 3.6, 4.2]); kul = []
        for k in range(9): a = k*2.4+x; d = 6+16*((k*37) % 10)/10; kul.append(Point(x+math.cos(a)*d*1.25, y+math.sin(a)*d*.8).buffer(9.4, 10))
        cal = unary_union([prz]+kul); gr.append(cal)
        for g in kul: P.bryla(g, ('#a8743f', '#e6bd84', '#fbe8c6', '#74491f'), r=7, kontur=1.1, wyp=1.1); P.bryla(affinity.scale(g, .3, .3), ('#8a5a2c', '#b98a52', '#dcb27c', '#74491f'), r=2, kontur=0)
        K.setdefault('prz', []).append(prz)
    K['gr'] = gr
    for i in range(70): x, y = rnd.uniform(X0+6, X1-6), rnd.uniform(Y0+58, Y0+130); P.plama(Point(x, y).buffer(1.7), '#6b4a86', .55)                # limfocyty
    # nabłonek wielorzędowy migawkowy z komórkami kubkowymi
    P.bryla(bpo, ('#b98a72', '#f2d9c4', '#fff6ea', '#9a5e52'), r=3, kontur=.8); P.bryla(nab, ('#d79a90', '#f6cfc4', '#fdeae2', '#8d4a40'), r=20, wyp=.3, kontur=1.2)
    x = X0+3.
    while x < X1-6:
        w = rnd.uniform(7.4, 9.4); y = Y0+fal(x+w/2); kub = rnd.random() < .17
        if kub:
            P.bryla(ksztalt([(x+.8, y+2), (x+w-.8, y+2), (x+w+1.6, y+14), (x+w*.66, y+26), (x+w*.5, y+43), (x+w*.4, y+26), (x-1.6, y+14)], 1.), ('#7da08e', '#cfe6d8', '#f6fdf8', '#55786a'), r=5, kontur=.9); K.setdefault('kub', []).append((x+w/2, y+14))
        else:
            P.kreska([(x+w, y+1), (x+w+rnd.uniform(-1, 1), y+23), (x+w+rnd.uniform(-1, 1), y+45)], '#a25c50', 1.2, .5)
            for j in range(5): a = x+1+j*(w-2)/4; P.kreska([(a, y), (a+1.4, y-5), (a+3.4, y-9.6)], '#8d4a40', 1.1, .75)
        P.plama(affinity.scale(Point(x+w/2, y+(37 if kub else rnd.choice((19, 25, 31, 36)))).buffer(1, 12), 2.2 if kub else 2.8, 2.8 if kub else 4.6), '#6d3a78', .72); x += w
    for g in K['prz']: P.bryla(g, ('#c98d72', '#f7e0d0', '#fffaf4', '#8d5a3a'), r=3, kontur=1.1)

def wielok(g): return getattr(g, 'geoms', [g])
def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); tlo0 = None if BEZ_TLA else P.im.copy()
    glowa_przysr(P, V, K); mal_sciana(P, V, K)
    # otwór zatoki klinowej do zachyłka klinowo-sitowego
    g = V.g(szereg([(10.2, -41.6), (12.4, -41.8), (14.6, -41.2)], [1.1, .9, 1], .4)); P.bryla(g.buffer(2), SL, r=2, kontur=.9); P.bryla(g, SLG, r=3, kontur=.6); P.dolek(g, .8, 2.4, '#4a1a16'); K['ozk'] = g
    dach_podnieb(P, V, K)
    if not BEZ_TLA:
        zanik(P, tlo0, box(-60, 712, 800, 900), 11); zanik(P, tlo0, box(-80, -80, 62, 900), 18); zanik(P, tlo0, Polygon([(-80, -80), (330, -80), (250, 60), (150, 170), (60, 260), (-80, 300)]), 26); zanik(P, tlo0, box(-80, -80, 1100, 6), 18)
    przegroda(P)
    if not BEZ_TLA: zanik(P, tlo0, box(528, 740, 680, 1210), 24); zanik(P, tlo0, box(60, 735, 330, 776), 11); zanik(P, tlo0, box(40, 1192, 330, 1230), 6)
    sluzowka(P); P.zapisz('jama-nosowa-sciany')

def dane():
    T = Tablica('jama-nosowa-sciany', 'Ściany jamy nosowej', H, 'nos', 'cavum nasi', 'strona lewa', uklad='o')
    a, b, c = 'sciana', 'przegroda', 'sluzowka'
    T.widok(a, 'Ściana boczna', 0, 0, 1000, 730, 'od strony przegrody', (884, 672, 's'))
    T.widok(b, 'Przegroda nosa', 0, 736, 610, 464, 'od lewej, bez śluzówki', (420, 1164, 's'))
    T.widok(c, 'Błona śluzowa', 640, 750, 360, 450, 'przekrój w okolicy oddechowej, półschemat', (802, 1160, 's'))
    ob = lambda i, U, q, w, z=5, **k: T.obszar(i, U.g(q if hasattr(q, 'area') else k_(q, .4)), w=w, z=z, **k); li = lambda i, U, q, w, **k: T.linia(i, U.l(q), w=w, **k); mm = lambda q: k_(q, .5)
    kon = [K['mg'], K['ms'], K['md']]
    # ===== ściana boczna
    T.obszar('o-okolica-oddechowa', K['sc'], w=a, z=2, pod=[V.g(k_(WECH)), K['przeds']]); T.obszar('o-okolica-wechowa', V.g(k_(WECH)), w=a, z=3, pod=[V.g(k_(ZKL, .5).buffer(1)), K['sito']])
    T.obszar('o-przedsionek-nosa', K['przeds'], w=a, z=4); ob('o-wlosy-nozdrzy', V, [(65, -7.4), (71, -8.6), (78, -7.6), (79, -4), (76, -2.6), (67, -2), (64.6, -4)], a, 5); T.obszar('o-zachylek-wierzcholka-nosa', V.g(szereg([(74.6, -11.4), (77.6, -7.6), (76.4, -4.6)], [2.2, 2.4, 1.6], .5)), w=a, z=6)
    li('o-prog-nosa', V, PROG, a, z=8); li('o-rowek-wechowy', V, [(69, -23), (64.6, -31.6), (59.4, -40), (54, -44.6), (47, -45.6)], a); li('o-rowek-nosowo-gardlowy', V, [(11.4, -26), (9.8, -18), (9, -10), (8.2, -1.6)], a)
    T.obszar('o-malzowina-gorna', K['mg'], w=a, z=6); T.obszar('o-malzowina-srodkowa', K['ms'], w=a, z=6); T.obszar('o-malzowina-dolna', K['md'], w=a, z=6)
    ob('o-md-koniec-przedni', V, mm(MD_).intersection(box(46, -30, 60, 0)), a, 7); ob('o-md-koniec-tylny', V, mm(MD_).intersection(box(0, -30, 16.6, 0)), a, 7); ob('o-ms-koniec-tylny', V, mm(MS_).intersection(box(0, -40, 17, 0)), a, 7)
    li('o-md-wolny-brzeg', V, [(51.6, -7.6), (45.4, -4.9), (36, -3.7), (24, -4.7), (15.4, -6.9), (12, -9)], a, z=8); li('o-ms-brzeg-dolny', V, [(38.4, -27), (36.4, -26), (30, -24.6), (22, -22.6), (15.6, -20.8), (13, -21)], a, z=8); li('o-ms-brzeg-przedni', V, [(39, -40.6), (40.8, -37.4), (41.2, -32), (40.1, -28.4)], a, z=8)
    ob('o-przewod-dolny', V, [(52.6, -11), (50, -8), (44, -5.4), (36, -4), (24, -5), (15, -7.4), (11.4, -10), (9.6, -8), (8.8, -1), (30, -1), (47, -2), (53, -4)], a, 5, pod=kon)
    ob('o-przewod-srodkowy', V, [(41, -29), (36, -27), (22, -23), (13, -21.6), (10.6, -20), (10.4, -14.6), (14.6, -15.4), (22, -17.8), (34, -20), (44, -20.4), (47, -21), (42.6, -24)], a, 5, pod=kon)
    ob('o-przewod-gorny', V, [(29.6, -38), (25, -34), (19.6, -31.4), (14.6, -30.4), (12.8, -29), (12.6, -26), (16, -27.6), (21, -30.4), (27, -33.8), (32, -37)], a, 5, pod=kon)
    T.obszar('o-grobla-nosa', K['grobla'], w=a, z=6); ob('o-przedsionek-przewodu-srodkowego', V, ATRIUM, a, 5, pod=kon+[K['grobla']])
    ob('o-zachylek-klinowo-sitowy', V, [(17.6, -44.6), (14.2, -42.6), (13.7, -35), (14.6, -34.6), (18.4, -38), (22.6, -40.2), (21.6, -44)], a, 6, pod=kon); T.obszar('o-otwor-zatoki-klinowej', K['ozk'], w=a, z=8, r=2.5)
    ob('o-przewod-nosowo-gardlowy', V, [(10.8, -25.8), (9.4, -18), (8.6, -10), (7.8, -1), (0, -.8), (.8, -14), (2.4, -25.2)], a, 5); T.linia('o-nozdrza-tylne', V.l([(2.3, -25.3), (.9, -14), (.1, -.7)]), w=a, z=7, rys=('#7c362e', 2.4, 'kreski'))
    OKP = V.g(affinity.rotate(affinity.scale(Point(14, -28.1).buffer(1, 20), 2.5, 1.7), -20)); T.obszar('o-otwor-klinowo-podniebienny', OKP, w=a, z=9); T.linia('o-otwor-klinowo-podniebienny', list(OKP.exterior.coords), w=a, z=9, rys=('#5a2019', 1.8, 'kreski'), gladka=False)
    # sklepienie i dno
    ob('o-czesc-czolowo-nosowa', V, k_([(65.4, -33), (60.4, -42.4), (55, -45.6), (47.2, -46.6), (47, -49.8), (57, -50.4), (62, -48.6), (68.6, -33.6)], .4), a, 4); T.obszar('o-blaszka-sitowa', K['sito'], w=a, z=6); ob('o-czesc-sitowa', V, [(47.4, -50.8), (32, -49.8), (18, -48.8), (18, -45), (32, -44.8), (47, -46.4)], a, 5)
    ob('o-czesc-klinowa', V, [(18, -48.8), (14, -45.6), (11.4, -42), (11.6, -34), (8.6, -29.8), (2, -29), (2, -25.6), (10.4, -26.2), (13.2, -30), (13.6, -41.4), (17.4, -44.8)], a, 5, pod=[K['zkl']])
    T.obszar('o-wyrostek-podniebienny-szczeki', K['wps'], w=a, z=5); T.obszar('o-blaszka-pozioma', K['blp'], w=a, z=5); T.obszar('o-przewody-przysieczne', K['kan'], w=a, z=7)
    # gardło
    no = k_(NOSOG, 1); za_pod = lambda b_: min((q for q in wielok(V.g(no.intersection(b_)).difference(K['pm'])) if q.area > 400), key=lambda q: q.bounds[0])   # tylko za podniebieniem miękkim
    T.obszar('o-czesc-nosowa-gardla', za_pod(box(-60, -60, 1.4, 9)), w=a, z=3); T.obszar('o-ujscie-gardlowe-trabki', K['trabka'], w=a, z=6); T.obszar('o-czesc-ustna-gardla', za_pod(box(-60, 9, 5, 26)), w=a, z=3)
    # ===== przegroda
    U, k = VP, KP
    T.obszar('o-blaszka-pionowa', k['bpion'], w=b, z=4, pod=k['ch']); T.obszar('o-lemiesz', k['lem'], w=b, z=4, pod=k['ch']); T.obszar('o-chrzastka-przegrody-nosa', k['ch'], w=b, z=5); T.zestaw('o-czesc-chrzestna', 'o-chrzastka-przegrody-nosa'); T.obszar('o-wyrostek-tylny', k['wt'], w=b, z=6)
    T.obszar('o-czesc-bloniasta', k['blon'], w=b, z=5); T.obszar('o-odnoga-przysrodkowa', k['odn'], w=b, z=6); T.obszar('o-chrzastka-przylemieszowa', k['chp'], w=b, z=7, r=1); T.obszar('o-narzad-przylemieszowy', k['napr'], w=b, z=7, r=1.6)
    for i, q in (('przednio-gorny', PG), ('przednio-dolny', PD), ('tylno-dolny', TD), ('tylno-gorny', TG)): li('o-cpn-brzeg-'+i, U, q, b, z=8)
    for i, q in (('gorny', KG), ('przedni', KPD), ('dolny', KD), ('tylny', KT)): T.znak('o-cpn-kat-'+i, *U(q), r=6, w=b, z=9, p=2)
    li('o-grzebien-przegrody', U, [(57, -5.8), (47.4, -11.4), (38, -17.6), (28, -23), (20, -28)], b, z=9); T.obszar('o-przewody-przysieczne', k['kan'], w=b, z=7); T.obszar('o-wyrostek-podniebienny-szczeki', k['wps'], w=b, z=5); T.obszar('o-blaszka-pozioma', k['blp'], w=b, z=5); T.obszar('o-kosci-nosowe', k['knos'], w=b, z=4)
    # ===== błona śluzowa
    T.obszar('o-nablonek-oddechowy', K['nab'], w=c, z=5); T.obszar('o-blaszka-wlasciwa-nosa', K['bwl'], w=c, z=4); T.obszar('o-gruczoly-nosowe', K['gr'], w=c, z=7); T.obszar('o-sploty-jamiste', [g.buffer(2) for g in K['zy']], w=c, z=7)
    # ===== podpisy
    A_ = lambda i, x, y, k, cel, p=1, n=None: T.podpis(i, x, y, k, V(cel), p, n=n, w=a); B_ = lambda i, x, y, k, cel, p=1, n=None: T.podpis(i, x, y, k, VP(cel), p, n=n, w=b); C_ = lambda i, x, y, k, cel, p=1, n=None: T.podpis(i, x, y, k, cel, p, n=n, w=c)
    A_('o-malzowina-gorna', 432, 46, 's', (23, -37)); A_('o-malzowina-srodkowa', 868, 268, 'l', (37.6, -32)); A_('o-malzowina-dolna', 906, 396, 'l', (48, -11.6)); A_('o-przedsionek-nosa', 946, 470, 'l', (74, -10)); A_('o-prog-nosa', 880, 334, 'l', (68, -16))
    A_('o-rowek-wechowy', 850, 128, 'l', (63.4, -33.8)); A_('o-grobla-nosa', 850, 196, 'l', (54, -36.6)); A_('o-zachylek-klinowo-sitowy', 270, 74, 's', (16, -41)); A_('o-okolica-wechowa', 572, 124, 's', (33, -41.6))
    A_('o-przewod-srodkowy', 86, 190, 'p', (13, -18.6)); A_('o-przewod-nosowo-gardlowy', 86, 268, 'p', (5, -20)); A_('o-nozdrza-tylne', 86, 340, 'p', (1.2, -16)); A_('o-ujscie-gardlowe-trabki', 86, 424, 'p', (-9, -8.6)); A_('o-czesc-nosowa-gardla', 66, 520, 'p', (-21, 1)); A_('o-czesc-ustna-gardla', 66, 664, 'p', (-26, 21)); A_('o-przewod-dolny', 850, 566, 'l', (50, -3.6))
    A_('o-przewod-gorny', 86, 112, 'p', (15, -28.9), 2); A_('o-otwor-zatoki-klinowej', 330, 140, 's', (13, -41.7), 2); A_('o-otwor-klinowo-podniebienny', 250, 330, 'p', (13, -27.8), 2); A_('o-rowek-nosowo-gardlowy', 270, 440, 'p', (9, -10), 2); A_('o-przedsionek-przewodu-srodkowego', 740, 380, 'l', (49.6, -25), 2)
    A_('o-blaszka-sitowa', 560, 140, 's', (32, -47.8), 2); A_('o-wyrostek-podniebienny-szczeki', 560, 600, 's', (36, 2.6), 2); A_('o-blaszka-pozioma', 380, 604, 's', (8, 2.6), 2); A_('o-przewody-przysieczne', 850, 624, 'l', (51.4, 5), 2); A_('o-okolica-oddechowa', 700, 210, 's', (45.6, -45), 2); A_('o-wlosy-nozdrzy', 860, 590, 'l', (74, -4.4), 2); A_('o-zachylek-wierzcholka-nosa', 960, 420, 'l', (77.6, -8), 2)
    A_('o-czesc-czolowo-nosowa', 820, 90, 'l', (56, -48), 2); A_('o-czesc-sitowa', 480, 110, 's', (24, -47), 2); A_('o-czesc-klinowa', 230, 250, 'p', (12.4, -36), 2)
    A_('o-md-koniec-przedni', 760, 480, 'l', (50, -11), 2, 'koniec przedni'); A_('o-md-koniec-tylny', 330, 470, 'p', (13, -10.6), 2, 'koniec tylny'); A_('o-md-wolny-brzeg', 540, 560, 's', (30, -4.2), 2, 'wolny brzeg'); A_('o-ms-brzeg-przedni', 700, 250, 'l', (41, -34), 2, 'brzeg przedni'); A_('o-ms-brzeg-dolny', 560, 400, 's', (30, -24.6), 2, 'brzeg dolny'); A_('o-ms-koniec-tylny', 330, 390, 'p', (13.6, -22.6), 2, 'koniec tylny')
    B_('o-chrzastka-przegrody-nosa', 60, 868, 'p', (66, -21)); B_('o-blaszka-pionowa', 420, 752, 's', (40, -36)); B_('o-lemiesz', 574, 1048, 'l', (12, -16)); B_('o-czesc-bloniasta', 104, 1142, 'p', (79, -3.2)); B_('o-wyrostek-tylny', 566, 764, 'l', (18.6, -29)); B_('o-przewody-przysieczne', 236, 1172, 's', (51.4, 5.4), 2)
    B_('o-chrzastka-przylemieszowa', 60, 960, 'p', (57, -7.4), 2); B_('o-narzad-przylemieszowy', 60, 1010, 'p', (61.6, -8), 2); B_('o-grzebien-przegrody', 300, 1050, 's', (44, -13.6), 2); B_('o-kosci-nosowe', 90, 810, 'p', (62, -44), 2, 'kość nosowa'); B_('o-odnoga-przysrodkowa', 100, 1160, 's', (76, -4), 2, 'odnoga przyśrodkowa')
    for i, x, y, k_l, cel, n in (('brzeg-przednio-gorny', 90, 920, 'p', (69.8, -25), 'brzeg przednio-górny'), ('brzeg-przednio-dolny', 90, 1110, 'p', (73, -6.2), 'brzeg przednio-dolny'), ('brzeg-tylno-dolny', 260, 1080, 's', (52, -8.4), 'brzeg tylno-dolny'), ('brzeg-tylno-gorny', 330, 900, 'l', (50, -28.4), 'brzeg tylno-górny')): B_('o-cpn-'+i, x, y, k_l, cel, 3, n)
    for i, x, y, k_l, cel in (('gorny', 200, 860, 'l', KG), ('przedni', 40, 1000, 'p', KPD), ('dolny', 170, 1110, 'l', KD), ('tylny', 300, 970, 'l', KT)): B_('o-cpn-kat-'+i, x, y, k_l, cel, 3)
    C_('o-nablonek-oddechowy', 948, 818, 'l', (926, 826)); C_('o-gruczoly-nosowe', 948, 920, 'l', (906, 924)); C_('o-blaszka-wlasciwa-nosa', 948, 990, 'l', (922, 966)); C_('o-sploty-jamiste', 948, 1062, 'l', (900, 1040), n='splot jamisty')
    t = lambda n, U, x, y, k, cel, la=None, p=2: T.napis_tla(n, x, y, k, U(cel) if U else cel, la, p)
    t('zatoka czołowa', V, 850, 60, 'l', (56, -62), 'sinus frontalis'); t('zatoka klinowa', V, 250, 200, 'p', (3, -38), 'sinus sphenoidalis'); t('podniebienie miękkie', V, 200, 560, 's', (-15, 11), 'palatum molle'); t('wał trąbkowy', V, 200, 480, 'p', (-15, -4), 'torus tubarius'); t('migdałek gardłowy', V, 200, 380, 'p', (-17, -17), 'tonsilla pharyngea'); t('przysadka', V, 270, 180, 's', (-6.6, -45), 'hypophysis', 3)
    t('zatoka klinowa', VP, 540, 850, 'l', (3, -38), 'sinus sphenoidalis'); t('komórka kubkowa', None, 948, 770, 'l', tuple(K['kub'][-1]) if K.get('kub') else (900, 814), 'exocrinocytus caliciformis', 2); t('okostna i kość', None, 948, 1104, 'l', (920, 1092), 'periosteum', 2)
    T.przejscie('krtan-jama', 'o-czesc-krtaniowa-gardla', 122, 722, 'd', 'Część krtaniowa gardła')
    return T
if __name__ == '__main__': podklad(); dane().zapisz()
