#!/usr/bin/env python3
"""Tablica 21 „miednica-meska”: lewa połowa miednicy męskiej od strony przyśrodkowej + lewa okolica pośladkowa od tyłu.
Fakty: Bochenek t. V, s. 392–414 (t. biodrowa wspólna, wewnętrzna i jej gałęzie), t. IV, s. 213 (moczowód)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T7_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ = '--naczynia' in sys.argv
H = 960; K = {}
U = Uk(485, 652, 41)

def narzady(P):
    S_ = lambda *p: ksztalt(U(list(p)))
    # przednia ściana brzucha i krocze (skóra, tkanka podskórna) – przecięte pośrodkowo
    sk = Polygon(krzywa(U([(-3.0, -8.6), (-2.95, -6.4), (-2.55, -4.6), (-1.75, -3.1), (-.9, -2.3), (0, -1.4), (1.4, 1.2), (1.3, 2.9), (-1.0, 1.6), (-2.3, 1.4), (-3.3, 1.9), (-3.9, 2.9)]), 3)+krzywa(U([(-4.75, 2.6), (-4.2, 1.2), (-3.9, .1), (-4.0, -1.2), (-4.25, -2.8), (-4.45, -5), (-4.5, -8.6)]), 3)).buffer(0)
    P.bryla(sk, 'tluszcz', r=12, wyp=.5, faktura=1.1, ziarno=5, plamy=1.2, cien=(4, 6, 6, .22), kontur=1.4)
    P.kreska(U([(-4.5, -8.6), (-4.45, -5), (-4.25, -2.8), (-4.0, -1.2), (-3.9, .1), (-4.2, 1.2), (-4.75, 2.6)]), '#a67e62', 6, .8); P.kreska(U([(-4.44, -8.4), (-4.4, -5), (-4.2, -2.8), (-3.95, -1.2), (-3.85, .1), (-4.15, 1.2)]), '#f7e2d0', 3, .8)
    # kresa biała / m. prosty – pasek przeciętej ściany
    P.bryla(szereg(U([(-3.05, -8.6), (-3.0, -6.4), (-2.65, -4.75), (-1.9, -3.2), (-1.2, -2.3)]), [7, 8, 8, 7, 4]), MLIGHT, r=6, cien=(3, 4, 4, .25), kontur=1.1)
    # więzadło pępkowe boczne (zarosła część t. pępkowej) i nasieniowód leżą na ścianie
    K['lpb'] = rurka(P, U([(1.3, -2.72), (.2, -2.95), (-1.1, -3.55), (-2.05, -4.75), (-2.5, -6.4), (-2.65, -8.4)]), [4.6, 4.4, 4.2, 4, 3.8, 3.4], 'sciegno', cien=(3, 4, 4, .3))
    # odbytnica: dolna część zostawiona, u góry odcięta
    odb = szereg(U([(8.3, .15), (8.02, .7), (7.6, 1.4), (7.1, 2.2), (6.78, 3.1), (6.92, 4.0), (7.35, 4.85), (7.68, 5.5)]), [46, 50, 52, 47, 33, 26, 23, 19])
    zw1 = S_((5.75, 4.4), (6.15, 3.9), (6.5, 4.0), (7.0, 5.3), (7.3, 5.75), (6.5, 6.0), (5.9, 5.6)); zw2 = S_((7.75, 3.9), (8.3, 3.7), (8.75, 4.4), (8.2, 5.35), (7.85, 5.6), (7.65, 5.0))
    # skóra krocza i pośladek
    kr = Polygon(krzywa(U([(-4.2, 4.6), (-3.4, 5.6), (-2.4, 6.35), (-1.2, 6.55), (.6, 6.6), (2.0, 6.75), (3.4, 6.65), (4.7, 6.45), (5.8, 6.2), (6.7, 6.0), (7.35, 5.82), (7.62, 5.5), (7.95, 5.6), (8.7, 5.5), (9.8, 4.2), (10.7, 2.2), (11.3, 0), (11.55, -2.5), (11.55, -4.6)]), 3)+krzywa(U([(10.95, -4.6), (10.75, -1.7), (10.0, 0), (9.0, 1.4), (8.5, 3.2), (7.4, 4.6), (5.6, 5.0), (3.4, 4.9), (1, 4.6), (-2.6, 3.2), (-3.4, 3.9)]), 3)).buffer(0)
    P.bryla(kr, 'tluszcz', r=14, wyp=.5, faktura=1.1, ziarno=5, plamy=1.2, cien=(3, 5, 6, .2), kontur=1.4)
    P.bryla(zw1, MLIGHT, r=9, cien=(2, 3, 4, .3)); P.bryla(zw2, MLIGHT, r=9, cien=(2, 3, 4, .3))
    wl = [U([(x0+(x-8)*1., y0) for x0, y0 in ((8.3, .1), (7.95, .8), (7.3, 1.8), (6.85, 3.0), (6.95, 4.0), (7.5, 5.2))]) for x in np.linspace(6.9, 9.1, 26)]
    P.bryla(odb, 'narzad', r=44, wlokna=[krzywa(w, 6) for w in wl], w_moc=.35, plamy=1.4, cien=(6, 8, 9, .38), kontur=1.5)
    K['odbytnica'] = odb
    ot = affinity.rotate(affinity.scale(Point(U(8.36, .1)).buffer(1, 28), 46, 15), 17, origin=U(8.36, .1))
    P.bryla(ot, 'narzad', r=5, kontur=1.4); P.bryla(ot.buffer(-5.5), JAMA, r=6, wyp=-.6, kontur=1.0)
    K['odb_swiatlo'] = ot
    # prącie: ciało jamiste i gąbczaste przecięte, przepona moczowo-płciowa
    cj = S_((1.35, 3.0), (.4, 2.35), (-1.0, 1.55), (-2.3, 1.35), (-3.4, 1.8), (-4.2, 2.8), (-4.65, 4.2), (-4.85, 6.2), (-3.95, 6.2), (-3.75, 4.6), (-3.3, 3.5), (-2.5, 2.8), (-1.5, 2.65), (-.3, 3.0), (.9, 3.55), (1.5, 3.55))
    cg = S_((4.75, 5.05), (4.3, 4.72), (3.4, 4.45), (2.5, 4.15), (1.6, 3.75), (.6, 3.62), (-.6, 3.1), (-1.6, 2.85), (-2.5, 3.0), (-3.15, 3.65), (-3.55, 4.7), (-3.7, 6.2), (-2.75, 6.2), (-2.6, 5.4), (-2.2, 4.5), (-1.4, 4.2), (-.3, 4.55), (.9, 5.3), (2.2, 5.95), (3.5, 6.0), (4.5, 5.7))
    # moszna (za płaszczyzną cięcia)
    mo = S_((-2.6, 3.4), (-1.6, 3.9), (-.3, 4.4), (.9, 5.1), (1.9, 5.9), (1.6, 6.5), (.2, 6.7), (-1.6, 6.7), (-2.7, 6.4), (-3.1, 5.2))
    P.bryla(mo, SKORA2, r=26, faktura=.3, ziarno=7, cien=(3, 5, 6, .2), kontur=1.3)
    for g in (cj, cg):
        P.bryla(g, 'sciegno', r=5, cien=(3, 5, 5, .3), kontur=1.4)
        P.bryla(g.buffer(-3.2), ('#8c5a63', '#c79aa0', '#ead0d0', '#6d434c'), r=8, wyp=.5, faktura=2.4, ziarno=3.4, kontur=.7, konturop=.5)
    K['przepona'] = S_((1.75, 2.45), (2.4, 2.95), (3.2, 3.55), (4.2, 3.98), (5.3, 4.25), (5.45, 4.62), (4.2, 4.55), (3.05, 4.2), (2.15, 3.6), (1.6, 2.9))
    P.bryla(K['przepona'], 'miesien', r=8, cien=(3, 4, 4, .3), kontur=1.2)
    P.bryla(S_((5.2, 4.25), (5.75, 4.3), (6.0, 4.85), (5.85, 5.5), (5.3, 5.75), (4.85, 5.4), (4.95, 4.9)), 'sciegno', r=9, cien=(2, 3, 4, .3))
    # cewka w opuszce i ciele gąbczastym
    P.bryla(szereg(U([(3.0, 3.8), (2.45, 4.35), (1.6, 4.45), (.4, 4.05), (-.8, 3.55), (-1.8, 3.4), (-2.6, 3.85), (-3.05, 4.8), (-3.2, 6.2)]), 3.2), JAMA, r=3, wyp=-.4, kontur=.9)
    # moczowód
    K['moczowod'] = rurka(P, U([(2.5, -15.6), (2.95, -13.6), (3.55, -11.9), (4.35, -10.45), (5.0, -9.1), (5.15, -7.4), (5.1, -5.6), (5.3, -3.9), (5.72, -2.5), (5.75, -1.5), (5.3, -.75), (4.9, -.4)]), [5.4, 5.6, 5.6, 5.8, 5.8, 5.8, 5.8, 6, 6, 6, 5.6, 5], MOCZ, cien=(4, 6, 5, .34), kontur=1.2)
    # pęcherzyk nasienny lewy, bańka nasieniowodu
    pn = S_((5.95, -1.05), (6.2, -.6), (6.1, -.15), (6.15, .3), (5.85, .7), (5.6, 1.05), (5.15, 1.1), (4.9, .8), (5.2, .3), (5.4, -.25), (5.55, -.8))
    P.bryla(pn, 'gruczol', r=12, faktura=1.7, ziarno=7, cien=(4, 6, 6, .35), kontur=1.3); K['pechnas'] = pn
    # pęcherz moczowy w całości
    pz = S_((.72, -1.2), (.95, -1.55), (1.75, -1.9), (2.8, -2.12), (3.9, -2.05), (4.8, -1.7), (5.28, -1.15), (5.28, -.55), (4.95, .15), (4.5, .75), (3.95, 1.12), (3.2, 1.2), (2.5, .85), (1.75, .1), (1.1, -.7))
    wl = []
    rnd = random.Random(4)
    for i in range(150):
        a, b = naLini(U([(.7, -1.9), (.75, -1.5), (1.0, -.9)]), rnd.random()), None
        t = rnd.random(); top = naLini(U([(.8, -2.3), (2.6, -2.75), (4.6, -2.2), (5.25, -1.3), (4.9, .2), (4.2, 1.0)]), t); mid = naLini(U([(.8, -1.6), (2.0, .2), (3.2, 1.1)]), rnd.random())
        q = [(.5+.3*math.sin(6.28*rnd.random())), 0]
        y0 = -2.6+3.6*rnd.random(); wl.append(krzywa(U([(.8+max(0, y0+1.4)*.7, y0), (2.4, y0-.28), (3.9, y0-.12), (5.3, y0+.35)]), 6))
    P.bryla(pz, ('#9c5b50', '#dba491', '#f8dccb', '#65332c'), r=52, wlokna=wl, w_moc=.42, plamy=1.4, cien=(7, 9, 10, .4), kontur=1.6)
    K['pecherz'] = pz
    # nasieniowód: od pierścienia pachwinowego głębokiego nad naczyniami do dna pęcherza
    nas = U([(-1.45, -5.35), (-.6, -4.95), (.6, -4.35), (2.0, -3.75), (3.4, -3.3), (4.7, -2.85), (5.4, -2.2), (5.55, -1.3), (5.3, -.45), (4.95, .3), (4.6, .95)])
    K['nas_os'] = nas
    K['nasieniowod'] = rurka(P, nas, [4.4, 4.6, 4.6, 4.6, 4.6, 4.8, 5.2, 7, 8.5, 7, 4], 'sciegno', cien=(4, 6, 5, .34), kontur=1.2, faktura=.15)
    # gruczoł krokowy
    gk = S_((2.45, 1.0), (3.2, 1.2), (4.0, 1.08), (4.75, .85), (5.12, 1.15), (5.15, 1.95), (4.78, 2.8), (4.05, 3.45), (3.3, 3.78), (2.7, 3.5), (2.3, 2.75), (2.2, 1.75))
    P.bryla(gk, ('#8d6a6e', '#c9a6a2', '#ecd6cd', '#63454a'), r=36, faktura=.5, ziarno=6, cien=(6, 8, 8, .38), kontur=1.5); K['krokowy'] = gk

# ================================================================ okolica pośladkowa od tyłu (lewa): x bocznie = w lewo
G = Uk(974, 600, 16.4)
def posladek(P):
    S_ = lambda *p: ksztalt(G(list(p)), 2)
    skz = S_((-1.4, -13.2), (4, -13.0), (9, -12.2), (13, -9.5), (15.6, -4.5), (17.0, 1.5), (17.2, 7), (16.0, 12.0), (15.3, 16.8), (3.0, 16.8), (1.6, 14), (.3, 12.3), (-.6, 11), (-1.4, 9))
    P.bryla(skz, 'skora', r=26, wyp=.42, plamy=.6, kontur=1.3, konturop=.8, cien=(5, 8, 10, .2))
    ok = gladko(skz.buffer(-10).intersection(box(690, 330, 1100, 1000)), 8)
    P.bryla(ok, 'tluszcz', r=9, wyp=.6, faktura=1.3, ziarno=4, plamy=1.4, kontur=1.1, cien=(-2, -3, 3, .25))
    P.bryla(gladko(ok.buffer(-9), 8), ('#a06a5c', '#cf9f8d', '#e9c8b8', '#7a4a3e'), r=8, wyp=.4, faktura=.5, ziarno=7, plamy=1.4, kontur=1.0)
    kosc = lambda g, r, **kw: P.bryla(g, 'kosc', r=r, **{**dict(faktura=.3, ziarno=5, plamy=1.2, kontur=1.1, cien=(2, 3, 4, .32)), **kw})
    # kość udowa, talerz, guz kulszowy, kość krzyżowa
    kosc(S_((13.0, 2.6), (14.6, 2.0), (15.9, 3.4), (16.1, 5.6), (15.0, 8.0), (14.2, 11), (14.0, 16.8), (11.6, 16.8), (11.6, 11.5), (11.3, 9.6), (10.2, 8.8), (10.6, 7.5), (11.6, 6.2), (9.8, 4.4), (10.6, 2.6), (12.2, 3.6)), 14)
    kosc(S_((3.3, -4.6), (4.4, -6.2), (5.8, -9.3), (8.4, -11.1), (11.2, -10.4), (13.0, -7.6), (13.3, -5.2), (12.4, -2.6), (11.2, -.8), (10.8, 1.4), (10.2, 3.6), (8.8, 5.2), (8.0, 7.0), (7.4, 9.2), (5.9, 10.2), (4.7, 9.4), (4.6, 7.8), (5.4, 6.0), (5.3, 4.6), (4.7, 3.7), (5.6, 2.9), (6.4, 1.6), (6.7, .1), (6.2, -1.2), (5.0, -1.8), (3.8, -2.4)), 24)
    # m. pośladkowy mały (na talerzu)
    pm = S_((5.9, -3.6), (6.8, -5.6), (8.9, -6.8), (11.4, -6.4), (12.6, -5.2), (13.4, -2.4), (14.4, .4), (15.2, 2.9), (14.4, 3.7), (13.2, 2.9), (11.0, .8), (8.4, -1.4), (6.8, -2.4))
    wachlarz(P, pm, G([(6.4, -3.0), (6.6, -5.4), (9, -6.7), (12.3, -5.6)]), G([(13.6, 3.3), (14.2, 3.4), (14.7, 3.3), (15.1, 3.0)]), n=190, r=13, scB=.14, cien=(3, 4, 5, .3))
    # m. pośladkowy średni – odcięty: przyczep początkowy na talerzu i ścięgno na krętarzu
    ps = S_((4.6, -6.5), (5.9, -9.3), (8.4, -10.9), (11.2, -10.2), (12.9, -7.8), (12.4, -7.2), (10.8, -8.2), (8.6, -8.4), (6.9, -7.2), (5.9, -5.0), (5.0, -4.9))
    wachlarz(P, ps, G([(4.7, -6.3), (6, -9.4), (8.5, -10.9), (11.4, -10.1), (12.9, -7.7)]), G([(5.6, -4.9), (6.8, -7.0), (8.7, -8.3), (10.8, -8.1), (12.3, -7.2)]), n=170, r=8, cien=(3, 4, 5, .35))
    przeciecie(P, G([(5.0, -4.9), (5.9, -5.0), (6.9, -7.2), (8.6, -8.4), (10.8, -8.2), (12.4, -7.2)]), 4.5)
    kosc(S_((-2, -6.4), (.6, -6.6), (2.6, -6.0), (3.7, -4.4), (3.4, -2.4), (2.7, -.6), (1.7, 1.2), (.9, 2.6), (.5, 4.2), (0, 5.0), (-.5, 4.2), (-2, 2.6)), 20, faktura=.5)
    for y in (-4.6, -3.0, -1.4, .2): P.dolek(Point(G(1.5-(y+4.6)*.07, y)).buffer(3.2), .7, 2)
    # więzadła krzyżowo-kolcowe i krzyżowo-guzowe
    wachlarz(P, S_((1.3, 1.6), (.7, 3.6), (4.9, 4.4), (5.3, 3.8), (4.7, 3.3)), G([(1.3, 1.6), (.7, 3.6)]), G([(5, 3.5), (5, 4.2)]), n=60, paleta='sciegno', r=6, cien=(2, 3, 3, .3))
    # zasłaniacz wewnętrzny z mm. bliźniaczymi, m. czworoboczny uda
    zw = P.miesien(G([(5.2, 4.3), (8, 4.0), (11.5, 4.0), (14.4, 4.1)]), G([(5.2, 6.9), (8, 6.3), (11.6, 5.7), (14.5, 5.2)]), n=26, sciegna=(.05, .2), w_moc=.9, cien=(2, 3, 4, .35)); K['g_zw'] = zw
    cz = P.miesien(G([(7.4, 7.2), (10, 6.7), (14.2, 6.0)]), G([(7.2, 9.8), (10, 9.9), (13.6, 9.8)]), n=22, w_moc=.9, cien=(2, 3, 4, .35))
    # mięśnie tylnej grupy uda od guza kulszowego
    P.miesien(G([(5.2, 9.2), (4.4, 12), (4.0, 17.2)]), G([(7.6, 9.0), (8.6, 12), (9.6, 17.2)]), n=26, sciegna=(.12, 0), w_moc=.9, cien=(3, 4, 5, .35))
    # nerw kulszowy
    K['g_kul'] = rurka(P, G([(6.5, 1.9), (7.5, 3.4), (8.6, 5.6), (9.2, 8.2), (9.2, 11.5), (8.9, 17.4)]), [7, 8, 8, 7.5, 7, 7], NERW, cien=(3, 4, 4, .35), wlokna=[G([(6.9+j, 2.4), (8.6+j, 5.6), (9.2+j, 9), (8.9+j, 17)]) for j in (-.25, 0, .25)], w_moc=.6)
    # m. gruszkowaty
    gr = P.miesien(G([(2.3, -2.4), (5.0, -1.3), (8.5, .4), (12, 2.0), (14.6, 2.9)]), G([(1.7, 1.0), (4.6, 1.9), (8.0, 2.8), (11.6, 3.4), (14.5, 3.8)]), n=30, sciegna=(0, .16), w_moc=.9, cien=(3, 4, 5, .35)); K['g_gr'] = gr
    kg = S_((2.2, -.4), (1.3, 1.8), (.7, 3.4), (3.0, 5.4), (4.9, 8.0), (5.6, 9.2), (6.3, 8.6), (5.0, 6.0), (3.8, 3.4), (3.0, 1.2))
    wachlarz(P, kg, G([(2.2, -.2), (.8, 3.3)]), G([(6.1, 8.5), (5.5, 9.0)]), n=70, paleta='sciegno', r=7, cien=(3, 4, 4, .35)); K['g_kg'] = kg
    # m. pośladkowy wielki – odcięty: kikut przy kości krzyżowej i przy udzie
    w1 = S_((3.3, -5.4), (4.3, -5.8), (5.2, -4.2), (4.6, -2.6), (3.5, -.6), (2.8, 1.4), (2.5, 3.2), (2.7, 5.2), (2.0, 5.6), (1.0, 4.4), (.9, 2.6), (1.7, 0), (2.7, -3.0))
    wachlarz(P, w1, G([(3.2, -5.4), (2.5, -2.5), (1.1, 1.8), (1.4, 4.4)]), G([(5.2, -4.4), (4.0, -1.4), (2.8, 2.0), (2.6, 5.2)]), n=130, r=7, cien=(4, 5, 5, .4)); K['g_w1'] = w1
    przeciecie(P, G([(5.2, -4.4), (4.6, -2.6), (3.5, -.6), (2.8, 1.4), (2.5, 3.2), (2.7, 5.1)]), 5)
    w2 = S_((13.4, 6.4), (15.4, 5.4), (16.6, 6.4), (16.6, 9.4), (15.6, 12.4), (14.2, 13.8), (12.9, 12.6), (12.2, 9.6))
    wachlarz(P, w2, G([(12.4, 9.4), (12.8, 7.6), (13.6, 6.3)]), G([(14.0, 13.4), (15.6, 10.6), (16.4, 6.8)]), n=110, r=8, cien=(4, 5, 5, .35)); K['g_w2'] = w2
    przeciecie(P, G([(12.9, 12.6), (12.2, 9.6), (12.6, 7.6), (13.4, 6.4)]), 5)
    zniknij(P, box(988, 300, 1060, 960).union(box(690, 868, 1000, 990)), 11)

def podklad():
    P = start(H, SZKIC, BEZ)
    posladek(P)
    sciana(P, U, K); ledzwiowy(P, U, K); nerwy(P, U, K)
    # nerw zasłonowy
    K['n_zasl'] = rurka(P, U([(4.9, -9.4), (4.75, -7.8), (4.3, -6.3), (3.4, -4.9), (2.4, -3.45), (1.7, -2.2), (1.45, -1.6)]), [3.6, 3.8, 3.8, 3.8, 3.8, 3.6, 3], NERW, kontur=.9)
    narzady(P); krzyz(P, U, K); spojenie(P, U, K)
    zniknij(P, Polygon([(585, 270), (700, 270), (700, 345), (585, 345)]), 16)                     # ściana brzucha u góry
    zniknij(P, Polygon([(300, 916), (480, 905), (590, 872), (700, 820), (700, 960), (300, 960)]), 13)   # prącie, moszna
    P.wygas(gora=56, dol=20); P.zapisz('miednica-meska')

def naczynia():
    T = Tablica('miednica-meska', 'Miednica męska', H, 'miednica', 'pelvis masculina', 'połowa lewa')
    T.widok('przysrodkowo', 'Miednica', 0, 0, 692, H, 'połowa lewa miednicy od\xa0strony przyśrodkowej', (704, 26, 'l'))
    T.widok('posladek', 'Pośladek', 690, 360, 310, 560, 'lewa okolica pośladkowa od\xa0tyłu', (850, 898, 's'))
    W = dict(w='przysrodkowo'); N = T.naczynie; u = lambda *p: U(list(p))
    MOCZOW = K['moczowod']; NAS = K['nasieniowod']; TRZ = K['trzony']; ORG = [K['pecherz'], K['krokowy'], K['pechnas']]
    # ===== pnie
    wsp = N('t-biodrowa-wspolna', u((3.3, -14.6), (3.45, -13.3), (3.95, -11.7), (4.55, -10.3)), (15, 13.5), z=7, pod=[MOCZOW], **W)
    zew = N('t-biodrowa-zewnetrzna', u((4.55, -10.3), (4.0, -8.95), (2.95, -7.55), (1.5, -6.25), (.1, -5.35), (-1.25, -4.72)), (12.5, 11), od=wsp, z=7, pod=[MOCZOW, NAS], koniec='przeciety', tlo=True, **W)
    wew = N('t-biodrowa-wewnetrzna', u((4.55, -10.3), (5.05, -9.2), (5.6, -8.1), (5.92, -7.2)), (12, 11), od=wsp, z=7, pod=[MOCZOW], koniec='laczy', **W)
    # pień przedni i tylny – oba pod id tętnicy macierzystej
    prz = N('t-biodrowa-wewnetrzna', u((5.92, -7.2), (5.95, -6.3), (6.05, -5.4), (6.3, -4.5), (6.72, -3.72)), (9.8, 7.4), od=wew, z=7, pod=[MOCZOW], koniec='laczy', **W)
    tyl = N('t-biodrowa-wewnetrzna', u((5.75, -7.75), (6.25, -7.1), (6.75, -6.5)), (9, 7.6), od=wew, z=5, koniec='laczy', **W)
    # ===== gałęzie ścienne pnia tylnego
    gg = N('t-posladkowa-gorna', u((6.75, -6.5), (7.12, -5.85), (7.12, -5.3), (6.75, -5.0), (6.2, -5.0), (5.55, -5.2)), (7.4, 6.2), od=tyl, z=5, pod=[K['kosc'], K['pien_lk']], **W)
    bl = N('t-biodrowo-ledzwiowa', u((6.2, -7.15), (6.0, -7.95), (5.55, -8.75), (4.75, -9.35), (3.9, -9.75), (3.2, -10.2)), (4.8, 3.8), od=tyl, z=4, g=1, zakryte=[(u((5.62, -8.62))[0], u((4.55, -9.45))[0])], pod=[K['ledzwiowy'], MOCZOW], **W)
    N('t-biodrowo-ledzwiowa', u((3.2, -10.2), (2.4, -10.6), (1.75, -10.85), (1.1, -10.95), (.3, -10.6), (-.25, -9.9)), (3.6, 1.7), od=bl, z=4, pod=[K['ledzwiowy']], poczatek='gałąź', kret=1., **W)
    N('t-biodrowo-ledzwiowa', u((1.55, -10.9), (1.5, -11.7), (1.9, -12.5), (2.5, -13.0)), (2.4, 1.3), od=T.czesci[-1], z=4, p=2, kret=1., **W)
    N('t-biodrowo-ledzwiowa', u((1.0, -10.95), (.6, -10.0), (.15, -9.0), (-.35, -8.2)), (2.2, 1.2), od=T.czesci[-2], z=4, p=2, kret=1., seed=3, **W)
    N('t-biodrowo-ledzwiowa', u((5.35, -8.95), (5.45, -9.7), (5.95, -10.4), (6.8, -10.75)), (3.2, 2.4), od=bl, z=4, g=1, pod=[TRZ], **W)
    k1 = N('tt-krzyzowe-boczne', u((6.45, -6.85), (6.75, -7.05), (6.78, -7.4)), (3.6, 3.0), od=tyl, z=5, zakryte=[(.9, 1.)], **W)
    k2 = N('tt-krzyzowe-boczne', u((6.72, -6.52), (7.3, -6.3), (7.95, -5.75), (8.35, -4.95), (8.7, -4.1), (8.98, -3.2), (9.2, -2.2), (9.35, -1.3), (9.35, -.6)), (4.2, 1.8), od=tyl, z=5, kret=.8, **W)
    for i, (a, b) in enumerate((((8.05, -5.6), (7.86, -5.42)), ((8.75, -3.95), (8.62, -3.85)), ((9.08, -2.8), (8.98, -2.58)))): N('tt-krzyzowe-boczne', u(a, ((a[0]+b[0])/2, a[1]+.05), b), (2.4, 2.), od=k2, z=5, **W)
    kp = N('t-krzyzowa-posrodkowa', u((4.2, -13.9), (4.75, -11.9), (5.4, -10.1), (6.6, -8.2), (7.95, -6.4), (8.9, -4.75), (9.45, -3.2), (9.6, -1.8), (9.45, -.8)), (2.6, 1.6), z=5, g=0, tlo=True, p=2, kret=.8, **W)
    N('tt-krzyzowe-boczne', u((6.77, -7.2), (7.0, -7.4), (7.22, -7.4)), (1.8, 1.4), od=k1, do=kp, z=5, p=3, **W)
    for a, b in (((8.2, -5.25), (8.55, -5.35)), ((8.82, -3.75), (9.18, -3.95)), ((9.12, -2.55), (9.52, -2.7))): N('tt-krzyzowe-boczne', u(a, ((a[0]+b[0])/2, a[1]-.12), b), (1.7, 1.3), od=k2, do=kp, z=5, p=3, **W)
    # ===== pień przedni: gałęzie ścienne
    gd = N('t-posladkowa-dolna', u((6.72, -3.72), (7.35, -3.2), (7.85, -2.6), (8.02, -2.0), (7.95, -1.3), (7.7, -.6)), (6.4, 5.6), od=prz, z=7, pod=[K['guziczny']], **W)
    sr = N('t-sromowa-wewnetrzna', u((6.72, -3.72), (6.88, -2.9), (6.95, -2.0), (6.88, -1.2), (6.68, -.4), (6.35, .5), (5.98, 1.35), (5.62, 2.35), (4.95, 3.3), (4.0, 3.5), (3.0, 3.1), (2.2, 2.55), (1.75, 2.35)), (5.4, 4.), od=prz, z=7, pod=[K['guziczny'], K['odbytnica'], K['wkg']]+ORG+[K['przepona']], **W)
    za = N('t-zaslonowa', u((5.97, -5.75), (5.25, -5.05), (4.3, -4.0), (3.3, -3.1), (2.4, -2.55), (1.75, -2.25), (1.36, -2.05), (.95, -1.85)), (4.8, 3.6), od=prz, z=5, pod=[MOCZOW, K['pecherz'], NAS], zakryte=[(.94, 1.)], **W)
    # ===== gałęzie trzewne
    pe = N('t-pepkowa', u((5.95, -6.4), (5.2, -5.75), (4.2, -4.8), (3.2, -3.85), (2.2, -3.1), (1.35, -2.74), (.5, -2.87)), [6., 5.6, 5.1, 4.6, 4.0, 3.2, 1.8], od=prz, z=7, pod=[MOCZOW, NAS], **W)
    g1 = N('gg-pecherzowe-gorne', u((3.55, -4.2), (3.62, -3.4), (3.72, -2.6), (3.6, -1.85), (3.15, -1.2), (2.8, -.5)), (3.4, 1.8), od=pe, z=7, kret=1., pod=[NAS], **W)
    g2 = N('gg-pecherzowe-gorne', u((2.45, -3.27), (2.32, -2.7), (2.2, -2.05), (1.95, -1.4), (1.75, -.75)), (3.1, 1.6), od=pe, z=7, kret=1., seed=4, **W)
    N('gg-pecherzowe-gorne', u((3.66, -2.2), (4.1, -1.75), (4.45, -1.15), (4.55, -.4)), (2.2, 1.1), od=g1, z=7, kret=1.1, seed=2, **W)
    N('gg-pecherzowe-gorne', u((2.12, -1.8), (2.45, -1.45), (2.6, -1.0)), (1.8, 1.0), od=g2, z=7, kret=1.1, seed=5, p=2, **W)
    na = N('t-nasieniowodu-t-maciczna', u((6.12, -5.05), (5.76, -4.1), (5.6, -3.2), (5.62, -2.3), (5.78, -1.55)), (3.4, 2.8), od=prz, z=7, **W)
    N('t-nasieniowodu-t-maciczna', u((5.78, -1.55), (5.68, -.85), (5.4, -.1), (5.05, .55)), (2.6, 1.3), od=na, z=6, kret=.6, **W)
    N('t-nasieniowodu-t-maciczna', u((5.66, -2.05), (5.3, -2.62), (4.6, -3.06), (3.4, -3.48), (2.0, -3.94), (.6, -4.53), (-.6, -5.13), (-1.35, -5.5)), (2.5, 1.4), od=na, z=8, kret=.5, **W)
    pd = N('t-pecherzowa-dolna', u((6.32, -4.45), (6.2, -3.5), (6.25, -2.4), (6.32, -1.3), (6.2, -.35), (5.9, .35), (5.4, .75), (4.95, .95)), (4., 2.8), od=prz, z=7, pod=[], **W)
    N('t-pecherzowa-dolna', u((6.12, -.1), (5.95, -.55), (5.5, -.75), (5.0, -.55), (4.6, -.05), (4.15, .35)), (2.6, 1.3), od=pd, z=7, kret=.8, **W)
    N('t-pecherzowa-dolna', u((5.5, .7), (5.3, 1.3), (4.9, 1.75), (4.3, 2.1), (3.6, 2.2)), (2.6, 1.3), od=pd, z=7, kret=.8, seed=2, **W)
    N('t-pecherzowa-dolna', u((4.9, 1.75), (4.75, 2.35), (4.35, 2.85)), (1.8, 1.0), od=T.czesci[-1], z=7, p=2, seed=3, **W)
    ods = N('t-odbytnicza-srodkowa', u((6.66, -3.82), (7.12, -3.1), (7.42, -2.2), (7.5, -1.2), (7.4, -.2), (7.3, .7), (7.4, 1.6)), (3.8, 2.2), od=prz, z=7, **W)
    N('t-odbytnicza-srodkowa', u((7.32, .5), (7.7, 1.05), (8.15, 1.35), (8.5, 1.3)), (2.4, 1.1), od=ods, z=7, kret=1., **W)
    N('t-odbytnicza-srodkowa', u((7.31, .95), (7.0, 1.6), (6.8, 2.4)), (2.0, 1.0), od=ods, z=7, kret=1., seed=3, **W)
    N('t-odbytnicza-srodkowa', u((7.38, 1.5), (7.6, 2.1), (7.6, 2.7)), (1.8, .9), od=ods, z=7, kret=1., seed=4, p=2, **W)
    # zespolenie t. zasłonowej z t. nabrzuszną dolną (gałąź łonowa)
    nd = N('t-nabrzuszna-dolna', u((-1.0, -4.85), (-1.5, -4.85), (-2.0, -5.4), (-2.35, -6.5), (-2.5, -8.0)), (4., 3.2), od=zew, z=6, koniec='przeciety', tlo=True, **W)
    N('t-zaslonowa', u((1.95, -2.33), (1.2, -2.5), (.3, -2.98), (-.55, -3.75), (-1.1, -4.4), (-1.42, -4.85)), (2.1, 1.8), od=za, do=nd, z=5, g=1, p=2, kret=.8, pod=[K['lpb']], **W)
    N('t-zaslonowa', u((1.2, -2.5), (.5, -2.35), (-.35, -2.1)), (1.6, 1.0), od=T.czesci[-1], z=6, g=1, p=3, kret=.8, **W)
    for c, n, dl in ((g1, 3, 13), (g2, 2, 12), (ods, 0, 12)):
        if n: T.galazki(c, n, dl, .55, .95, seed=n)

    # ===== okolica pośladkowa od tyłu
    W = dict(w='posladek'); v = lambda *p: G(list(p))
    a = N('t-posladkowa-gorna', v((4.3, -.6), (5.0, -1.35), (5.7, -2.05), (6.1, -2.75)), (7, 5.4), z=6, poczatek='gałąź', zakryte=[(0, .12)], pod=[K['g_w1']], **W)
    N('t-posladkowa-gorna', v((5.5, -1.85), (5.2, -2.6), (4.9, -3.3), (4.4, -4.0), (3.7, -4.4)), (3.6, 1.8), od=a, z=7, kret=.8, **W)
    N('t-posladkowa-gorna', v((4.95, -3.2), (5.0, -4.0), (4.7, -4.8)), (2.4, 1.2), od=T.czesci[-1], z=7, p=2, kret=.8, **W)
    gz = N('t-posladkowa-gorna', v((6.1, -2.75), (6.35, -4.1), (7.0, -5.6), (8.5, -6.9), (10.4, -7.1), (12.0, -6.2), (12.9, -4.9)), (4.4, 1.7), od=a, z=6, kret=.6, **W)
    gi = N('t-posladkowa-gorna', v((6.1, -2.75), (7.6, -2.9), (9.4, -2.2), (11.2, -.9), (12.8, .9), (13.9, 2.5)), (4.2, 1.6), od=a, z=6, kret=.8, seed=2, **W)
    b = N('t-posladkowa-dolna', v((4.8, 1.0), (5.2, 2.2), (5.5, 3.6), (5.8, 5.2), (6.3, 7.4), (7.1, 9.6), (7.7, 12), (7.8, 14.2)), (6.2, 2.2), z=7, poczatek='gałąź', pod=[K['g_gr'], K['g_w1']], kret=.6, **W)
    N('t-posladkowa-dolna', v((5.6, 4.2), (5.0, 5.0), (4.2, 5.4), (3.3, 5.3)), (3.6, 1.8), od=b, z=7, kret=.8, **W)
    N('t-posladkowa-dolna', v((5.3, 2.75), (4.5, 2.7), (3.7, 2.2), (3.1, 1.4)), (2.8, 1.5), od=b, z=7, kret=.8, seed=2, **W)
    N('t-posladkowa-dolna', v((6.05, 6.4), (7.6, 6.9), (9.6, 7.0), (11.6, 7.2), (12.9, 7.6)), (3., 1.5), od=b, z=6, pod=[K['g_kul']], kret=.8, seed=3, **W)
    N('t-posladkowa-dolna', v((5.82, 5.4), (7.0, 6.0), (8.4, 7.4), (9.1, 9.6), (9.15, 12.5), (8.95, 14.6)), (2.0, 1.1), od=b, z=8, p=2, kret=.6, seed=4, **W)
    N('t-sromowa-wewnetrzna', v((4.2, .9), (4.3, 2.2), (4.2, 3.2), (4.35, 4.2), (4.8, 5.1), (5.1, 5.9)), (4., 3.4), z=6, poczatek='gałąź', pod=[K['g_gr'], K['g_w1'], K['g_zw'], K['g_kg']], **W)
    for c, n, dl in ((gz, 4, 13), (gi, 4, 13), (b, 3, 12)): T.galazki(c, n, dl, .3, .92, seed=n)

    # ===== podpisy
    p = T.podpis; ID = 'przysrodkowo'; q = lambda x, y: U(x, y)
    p('t-biodrowa-wewnetrzna', 600, 232, 'l', q(5.5, -8.3), w=ID)
    p('t-biodrowa-wspolna', 600, 76, 'l', q(3.6, -13.0), w=ID)
    p('t-posladkowa-gorna', -6, 404, 'p', q(6.95, -6.2), w=ID)
    p('t-posladkowa-dolna', -6, 556, 'p', q(7.8, -2.65), w=ID)
    p('t-sromowa-wewnetrzna', -6, 750, 'p', q(5.95, 1.45), w=ID)
    p('t-odbytnicza-srodkowa', -6, 640, 'p', q(7.5, -1.0), w=ID)
    p('tt-krzyzowe-boczne', -6, 480, 'p', q(8.55, -4.5), w=ID)
    p('t-zaslonowa', 634, 566, 'l', q(1.85, -2.28), w=ID)
    p('t-pepkowa', 712, 262, 'l', q(4.0, -4.6), w=ID)
    p('gg-pecherzowe-gorne', 712, 330, 'l', q(2.3, -2.6), w=ID)
    p('t-biodrowo-ledzwiowa', 600, 154, 'l', q(.8, -10.95), w=ID)
    p('t-nasieniowodu-t-maciczna', 634, 512, 'l', q(1.6, -4.12), n='t. nasieniowodu', w=ID)
    p('t-pecherzowa-dolna', 600, 652, 'l', q(5.95, .25), w=ID)
    p('t-biodrowa-zewnetrzna', 600, 300, 'l', q(.8, -5.75), p=2, w=ID)
    p('t-nabrzuszna-dolna', 640, 330, 'l', q(-2.4, -6.9), p=2, w=ID)
    p('t-krzyzowa-posrodkowa', 100, 300, 'p', q(6.9, -7.8), p=2, w=ID)
    ID = 'posladek'
    p('t-posladkowa-gorna', 1004, 500, 'l', G(5.8, -2.3), w=ID); p('t-posladkowa-dolna', 1004, 740, 'l', G(6.4, 7.8), w=ID); p('t-sromowa-wewnetrzna', 1004, 640, 'l', G(4.2, 3.2), w=ID)
    b_ = T.napis_tla
    b_('pęcherz moczowy', *q(3.1, -.32), 's', p=1, la='vesica urinaria'); b_('odbytnica', 96, 868, 'p', q(7.5, 4.6), 'rectum', 1); b_('spojenie łonowe', *q(.05, .1), 's', p=2, la='symphysis pubica')
    b_('gruczoł krokowy', *q(3.65, 2.5), 's', p=2, la='prostata'); b_('m. gruszkowaty', *q(6.7, -3.9), 's', p=2, la='m. piriformis'); b_('m. zasłaniacz wewnętrzny', *q(4.6, -2.6), 's', p=2, la='m. obturatorius internus')
    b_('m. lędźwiowo-udowy', *q(2.9, -11.4), 's', p=2, la='m. iliopsoas'); b_('m. biodrowy', *q(1.0, -9.2), 's', p=2, la='m. iliacus')
    b_('L5', *q(5.9, -12.4), 's', p=1); b_('S1', *q(7.3, -9.6), 's', p=1); b_('kość krzyżowa', *q(9.0, -7.1), 's', p=2, la='os sacrum')
    b_('moczowód', 600, 340, 'l', q(4.35, -10.45), 'ureter', 2); b_('nasieniowód', 640, 424, 'l', q(.6, -4.35), 'ductus deferens', 2); b_('więzadło pępkowe boczne', 640, 500, 'l', q(-1.7, -4.2), 'lig. umbilicale laterale', 2)
    b_('pęcherzyk nasienny', *q(5.6, .2), 's', p=3, la='vesicula seminalis'); b_('n. zasłonowy', *q(3.9, -5.7), 's', p=3, la='n. obturatorius'); b_('m. guziczny i więzadło krzyżowo-kolcowe', *q(8.0, -.9), 's', p=3, la='m. coccygeus')
    b_('m. gruszkowaty', *G(9.4, 2.0), 's', p=2, la='m. piriformis'); b_('m. pośladkowy mały', *G(9.8, -3.6), 's', p=2, la='m. gluteus minimus'); b_('m. pośladkowy średni (odcięty)', *G(9, -9.6), 's', p=2, la='m. gluteus medius'); b_('m. pośladkowy wielki (odcięty)', *G(2.8, -1.5), 's', p=2, la='m. gluteus maximus'); b_('nerw kulszowy', *G(8.9, 10.5), 's', p=2, la='n. ischiadicus')
    T.przejscie('aorta-brzuszna', 't-biodrowa-wspolna', 352, 20, 'g', 'Tylna ściana brzucha'); T.przejscie('pachwina', 't-biodrowa-zewnetrzna', 640, 442, 'p', 'Pachwina'); T.przejscie('krocze', 't-sromowa-wewnetrzna', 300, 902, 'd', 'Krocze')
    return T

if __name__ == '__main__':
    podklad()
    if '--tlo' not in sys.argv: naczynia().zapisz()
