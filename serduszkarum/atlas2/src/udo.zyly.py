#!/usr/bin/env python3
"""Tablica „udo”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 513–519 (ryc. 245), 522–524."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z7_wspolne import *
Z = otworz('udo'); K, F, B = Z.m.K, Z.m.F, Z.m.B; V = Z.zyla
OP, OB, PZ, GL = 'z-okalajace-udo-przysrodkowe', 'z-okalajace-udo-boczne', 'z-przeszywajace-uda', 'z-gleboka-uda'
def obok(id_, t, bok, r, do=None, a=0., b=1., dod=(), przed=(), **k):
    """Żyła wzdłuż tętnicy t (odsunięcie bok); dod – punkty przy ujściu, przed – na obwodzie."""
    return V(id_, list(przed)+Z.wzdluz(t, bok, a, b)+list(dod), r, do=do, **k)
# ================= PRZÓD (x ujemne = przyśrodkowo)
W = dict(w='przod'); f = lambda *q: m(F, q); t = lambda i, n=0: Z.tet.os(i, 'przod')[n]
bz = V('z-biodrowa-zewnetrzna', f((-2.75, -3.0), (-2.95, -5.4), (-3.2, -7.6)), (12, 12.4), z=4, koniec='przeciety', poczatek='laczy', pod=[K['wiez']], **W)
ud = V('z-udowa', f((-1.95, 33.4), (-2.5, 31), (-2.75, 28), (-3.05, 23), (-3.3, 17), (-3.4, 11), (-3.3, 5), (-2.85, 0), (-2.75, -3.1)), [9.6, 9.8, 10, 10.2, 10.6, 11, 11.4, 11.8, 12], do=bz, klin=False, z=4, poczatek='laczy', pod=[K['wiez'], K['przysr'].union(K['blaszka']).buffer(7).buffer(-7)], **W)      # domknięta szpara między blaszką kanału a m. obszernym
V('z-podkolanowa', f((-.95, 46.6), (-.9, 43), (-1.0, 39), (-1.35, 35.8), (-1.95, 33.4)), (9, 9.6), do=ud, klin=False, z=4, poczatek='laczy', zakryte=[(0, 1)], **W)
gl = V(GL, f((-.25, 14.4), (-.55, 10), (-1.0, 6.4), (-1.75, 4.2), (-3.1, 2.6)), [6.6, 7.4, 8.4, 9, 9.2], do=ud, z=3, g=1, poczatek='laczy', pod=[K['longus2']], **W)
ko = [K['kosc'], K['posr'], K['przysr']]
V(PZ, f((1.75, 24.0), (.55, 23.4), (-.45, 22.2), (-.62, 20), (-.4, 17), (-.25, 14.4)), (3.4, 5.6), do=gl, klin=False, z=3, g=1, poczatek='laczy', pod=ko+[K['longus2']], **W)
V(PZ, f((2.65, 17.2), (1.5, 16.2), (.6, 15.2), (-.25, 13.6)), (3.4, 4.6), do=gl, z=3, g=1, poczatek='laczy', pod=ko+[K['longus2']], **W)
V(PZ, f((3.2, 12.2), (1.5, 11.2), (.4, 9.9), (-.6, 8.4)), (3.4, 4.8), do=gl, z=3, g=1, poczatek='laczy', pod=ko+[K['longus2']], **W)
ob = V(OB, f((2.55, 4.0), (1.4, 3.4), (0, 3.4), (-1.4, 4.6)), (5.2, 6.2), do=gl, z=3, poczatek='laczy', **W)
zs = para(Z, OB, t('t-okalajaca-udo-boczna', 1), (1.9, 3.0), mostki=4, do=ob, z=3, a=.03, b=.93, pod=[K['boczna'].union(K['prosty2']).buffer(12).buffer(-12)], **W)
obok(OB, t('t-okalajaca-udo-boczna', 2), 8, (2.4, 4.2), ob, a=.1, dod=f((2.4, 3.95)), z=3, poczatek='laczy', pod=[K['tfl']], **W)
obok(OB, t('t-okalajaca-udo-boczna', 3), 7, (2.2, 3.4), zs[1], a=.1, dod=[Z.punkt(zs[1], .955)], z=3, poczatek='laczy', pod=[K['boczna'], K['tfl']], **W)
op = V(OP, f((-3.5, 2.9), (-2.8, 3.0), (-2.3, 3.4)), (4.2, 5.4), do=gl, z=3, g=1, poczatek='laczy', **W)
V(OP, f((-5.8, 12), (-5.4, 9.4), (-4.8, 6.4), (-4.4, 4.2), (-3.5, 2.9)), (2, 4), do=op, klin=False, z=3, kret=.6, pod=[K['longus1']], **W)
V(OP, f((2.2, 5.3), (.6, 5.4), (-1.0, 4.7), (-2.6, 3.0)), (3, 4), do=op, z=2, g=2, poczatek='laczy', zakryte=[(0, .88)], **W)
od = V('z-odpiszczelowa', f((-6.6, 9.4), (-5.9, 6), (-5.0, 3.4), (-4.0, 2.0), (-3.0, 1.9)), (7, 8), do=ud, z=7, tlo=True, poczatek='przeciety', **W)
V('z-nabrzuszna-powierzchowna', f((-4.1, -7.2), (-3.9, -5), (-3.8, -2), (-3.9, 1.9)), (2.4, 3.6), do=od, z=7, tlo=True, poczatek='laczy', **W)
V('z-okalajaca-biodro-powierzchowna', f((3.0, -5.4), (1.0, -3.2), (-.8, -1.0), (-2.75, .4)), (2, 3.4), do=ud, z=7, tlo=True, **W)
V('z-sromowe-zewnetrzne', f((-7.8, 1.3), (-6.4, 1.2), (-5.2, 2.0), (-4.5, 2.6)), (2.2, 3.4), do=od, z=7, tlo=True, **W)
# ================= TYŁ (x dodatnie = bocznie, na rysunku w lewo)
W = dict(w='tyl'); f = lambda *q: m(B, q); t = lambda i, n=0: Z.tet.os(i, 'tyl')[n]; TP = 'tt-przeszywajace'
gl2 = obok(GL, t('t-gleboka-uda'), 0, (6, 8), z=2, g=2, koniec='laczy', poczatek='laczy', zakryte=[(0, 1)], **W)
ud2 = V('z-udowa', f((-2.1, 33.4), (-2.6, 31), (-2.75, 28), (-2.6, 23.5)), (9.6, 10), z=3.5, g=1, koniec='laczy', poczatek='laczy', pod=[K['tmagnus'], K['tpb'], K['tps']], **W)
pk = V('z-podkolanowa', f((-1.0, 46.2), (-1.05, 43), (-1.05, 39.2), (-1.4, 35.8), (-2.1, 33.3)), (9, 9.6), do=ud2, klin=False, z=3.5, g=1, poczatek='przeciety', pod=[K['tpb'], K['tbrz1'], K['tbrz2']], **W)
gb = V('z-kolana', f((3.3, 38.4), (1.7, 38.6), (.3, 39.5), (-1.0, 40.3)), (2.8, 4), do=pk, z=3.5, g=1, tlo=True, poczatek='laczy', pod=[K['tdluga'], K['tkrotka']], **W)
z4 = dict(z=4, **W)
p1 = V(PZ, f((4.3, 6.9), (4.65, 9.0), (4.25, 11.5), (3.3, 12.6), (1.4, 11.6), (-.05, 10)), (3.4, 5.4), do=gl2, zakryte=[(.47, 1)], poczatek='laczy', **z4)
p3 = V(PZ, f((1.35, 38.6), (1.32, 35), (1.2, 32), (1.35, 29), (1.62, 26), (1.42, 24.1), (.6, 23.1), (.1, 21)), (2.8, 5.4), do=gl2, zp=gb, zakryte=[(.83, 1)], pod=[K['tdluga']], kret=.4, **z4)
p2 = V(PZ, f((3.0, 20.8), (2.88, 18.8), (2.45, 17.4), (1.4, 16.6), (.1, 15)), (2.4, 5), do=gl2, zakryte=[(.6, 1)], pod=[K['tkrotka']], **z4)
V(PZ, f((2.8, 18.3), (3.2, 16.4), (3.75, 13.8), (4.1, 11.75)), (3.2, 3.4), do=p1, zp=p2, kret=.3, **z4)                              # silne podłużne zespolenia
V(PZ, f((1.45, 24.2), (1.42, 21.6), (1.75, 19.2), (2.4, 17.35)), (3.2, 3.4), do=p2, zp=p3, kret=.3, **z4)
V(PZ, f((6.15, 17.4), (5.65, 15.2), (5.05, 12.6), (4.5, 10.6)), (1.6, 3), do=p1, kret=.5, **z4)
V(PZ, f((.35, 22), (.7, 19.8), (1.0, 18.4), (1.52, 17.9)), (1.4, 2.8), do=Z.os(PZ, 'tyl')[4], kret=.5, **z4)
V(PZ, f((2.75, 31), (2.8, 28.8), (2.4, 27), (1.62, 25.6)), (1.6, 2.8), do=p3, kret=.5, pod=[K['tdluga']], **z4)
op = V(OP, f((4.6, 8.7), (3.9, 7.7), (3.3, 6.8), (2.5, 5.05), (.2, 4.1), (-1.5, 2.4), (-2.8, 1.1)), (3.2, 5), zp=p1, koniec='laczy', poczatek='laczy', pod=[K['tczwor'], K['tzasl'], K['tnerw']], **z4)
V(OP, f((4.75, 1.4), (4.05, 3.0), (3.5, 4.1), (2.5, 5.1)), (2, 3.4), do=op, poczatek='laczy', pod=[K['tczwor'], K['tzasl']], **z4)
V(OB, f((7.3, 6.1), (6.4, 7.35), (5.5, 8.4), (4.65, 9.3)), (3.4, 3.2), do=p1, poczatek='laczy', koniec='laczy', kret=.4, pod=[K['tpos2'], K['tboczna']], **z4)
pd = V('z-posladkowe-dolne', f((-5.3, 3.3), (-3.8, 2.4), (-3.0, 1.2), (-2.75, -.4), (-2.95, -2.5)), (3, 6), z=6, tlo=True, koniec='laczy', pod=[K['tgrusz'], K['tpos1']], **W)
V('z-posladkowe-dolne', f((4.3, 6.9), (3.8, 6.1), (3.2, 4.9), (2.0, 2.7), (0, .75), (-2.75, -.2)), (2.8, 4), do=pd, zp=p1, z=6, tlo=True, **W)
V('z-posladkowe-dolne', f((-.35, 20), (-.45, 14), (-.6, 9), (-.85, 4), (-1.5, .0)), (2, 3.6), do=Z.os('z-posladkowe-dolne', 'tyl')[1], z=6, tlo=True, **W)             # wzdłuż n. kulszowego (s. 519)
# ================= podpisy
p = Z.podpis; w = 'przod'
p('z-udowa', 74, 560, 'p', F((-2.8, 16)), w=w); p(GL, 74, 440, 'p', F((-.7, 9)), w=w); p(OB, 425, 400, 'l', F((3.95, 11)), w=w); p(OP, 74, 330, 'p', F((-4.75, 6)), w=w); p(PZ, 430, 520, 'l', F((.9, 15.6)), w=w)
p('z-odpiszczelowa', 74, 245, 'p', F((-5.4, 4.4)), w=w); p('z-biodrowa-zewnetrzna', 74, 90, 'p', F((-3.0, -6)), p=2, w=w); p('z-podkolanowa', 74, 1000, 'p', F((-1.0, 38.5)), p=2, w=w)
p('z-okalajaca-biodro-powierzchowna', 430, 90, 'l', F((1.2, -3.5)), p=2, w=w); p('z-nabrzuszna-powierzchowna', 74, 30, 'p', F((-4.0, -6)), p=2, w=w); p('z-sromowe-zewnetrzne', 74, 185, 'p', F((-6.4, 1.2)), p=2, w=w)
w = 'tyl'
p(PZ, 942, 520, 'l', B((2.95, 15.6)), w=w); p(OP, 942, 400, 'l', B((3.2, 6.7)), w=w); p(OB, 560, 300, 'p', B((5.4, 7.8)), w=w); p('z-posladkowe-dolne', 942, 260, 'l', B((-2.8, .4)), w=w)
p('z-podkolanowa', 942, 960, 'l', B((-1.1, 38.6)), w=w); p('z-udowa', 942, 775, 'l', B((-2.75, 29)), w=w); p('z-kolana', 590, 1000, 'p', B((1.3, 38.8)), p=2, w=w); p(GL, 942, 640, 'l', B((0, 19)), p=2, w=w)
j = Z.przejscie; j('pachwina', 'z-biodrowa-zewnetrzna', F((-3.0, 0))[0], 20, 'g', 'Pachwina'); j('zyly-kd', 'z-odpiszczelowa', 0, 385, 'l', 'Żyły powierzchowne'); j('kolano', 'z-podkolanowa', F((-.9, 0))[0], 1150, 'd', 'Kolano'); j('kolano', 'z-podkolanowa', B((-1.0, 0))[0], 1150, 'd', 'Kolano')
zapisz_gladko(Z, 'udo.zyly')
