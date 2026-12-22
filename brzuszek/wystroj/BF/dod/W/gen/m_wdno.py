"""w_dno – miednica żeńska w przekroju strzałkowym (przód po lewej): spojenie łonowe, pęcherz z cewką, macica w przodozgięciu, pochwa, odbytnica, kość krzyżowa;
jasna nitka = otrzewna z zagłębieniem pęcherzowo-macicznym i odbytniczo-macicznym; hamak u dołu = przepona miednicy"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'gen'))
import stary
from wyc import *

def dno(id='w_dno'):
    P = Piece(id, tol=.3)
    B = shape('-96,-34 -74,-82 -24,-104 40,-106 92,-88 116,-40 112,16 92,62 56,96 6,106 -46,98 -84,66 -100,18')
    P.add(1, lace(B.buffer(2.6), 13, 7.4, 1.9, 1.9))
    # otrzewna: ściana przednia → pęcherz → zagłębienie pęcherzowo-maciczne → dno i tył macicy → zagłębienie odbytniczo-maciczne → odbytnica
    per = curve('-93,-46 -80,-26 -66,-11 -48,-17 -28,-14 -12,-2 -2,2 -14,-14 -34,-22 -56,-28 -66,-42 -58,-60 -36,-67 -8,-58 18,-38 36,-12 45,14 50,29 57,14 57,-16 54,-50 53,-80 55,-101')
    # przestrzeń pod otrzewną
    low = Polygon(list(map(tuple, per)) + [(118, -110), (130, 40), (70, 130), (-80, 130), (-130, 40), (-130, -46)]).buffer(0)
    P.add(2, soft(B.buffer(-5).intersection(low), .8), soft=.4)
    # kość krzyżowa z guziczną
    sc = curve('80,-90 96,-64 102,-32 98,0 88,26 77,46'); sp = Path(sc)
    sac = ribbon(sc, lambda t: 23 - 14 * t ** 1.2)
    gaps = [T(box(-1.7, -20, 1.7, 20), *sp.at(sp.L * t)) for t in (.17, .34, .50, .65, .79)]
    P.add(6, cut(soft(sac, .6), *gaps, *[T(ell(0, 0, 3.4 - i * .4, 2.2), *sp.at(sp.L * t)) for i, t in enumerate((.085, .255, .42, .575))]), soft=.5)
    # spojenie łonowe
    ys = T(ell(0, 0, 20, 10.4), -78, 31, 58); P.add(6, cut(ys, T(AF.translate(almond(22, 4.4), -11, 0), -78, 31, 58)), soft=.3)
    # przepona miednicy: hamak od spojenia do kości guzicznej
    fl = curve('-66,50 -42,66 -10,75 24,75 54,64 75,49'); fp = Path(fl); fw = ribbon(fl, lambda t: 9 + 5 * math.sin(PI * t))
    P.add(3, cut(fw, *[T(AF.translate(almond(11, 3), -5.5, 0), *fp.at(fp.L * (i + .5) / 11)) for i in range(11)]), soft=.3)
    # odbytnica i kanał odbytu
    rc = curve('55,-101 58,-72 67,-44 74,-14 71,14 60,38 52,54'); rw = ribbon(rc, lambda t: np.interp(t, [0, .3, .6, .85, 1], [15, 17, 24, 23, 14])); rp = Path(rc)
    an = curve('51,50 57,72 66,98'); aw = ribbon(an, lambda t: 14 - 2 * t)
    rec = soft(U(rw, aw), 1.4)
    fd = [T(drop(12, 4.2, 1), x + math.cos((a + 90 * sd) * D) * w, y + math.sin((a + 90 * sd) * D) * w, a - 90 * sd) for t, sd, w in ((.16, 1, 7.6), (.30, -1, 8.4), (.45, 1, 10.4), (.60, -1, 11.8), (.74, 1, 11.8)) for x, y, a in [rp.at(rp.L * t)]]
    P.add(1, rec.buffer(2.4), soft=.2); P.add(3, cut(rec, *fd, ribbon(curve('53,58 58,76 65,95'), lambda t: 3.4)), soft=.3)
    # pochwa i macica
    vg = curve('26,28 16,50 4,72 -6,98'); vag = soft(U(ribbon(vg, lambda t: 15 - 2 * t), ell(34, 24, 12, 8, 40)), 1)
    ut = shape('-60,-42 -50,-59 -30,-61 -4,-50 20,-28 34,-4 41,16 38,32 25,36 14,27 7,10 -8,-8 -30,-20 -52,-28')
    P.add(1, U(vag, ut).buffer(2.4), soft=.3)
    P.add(4, cut(vag, ribbon(curve('24,40 15,54 4,75 -4,95'), lambda t: 3.6)), soft=.3)
    cav = ribbon(curve('-45,-44 -22,-38 2,-20 18,4 27,28'), lambda t: np.interp(t, [0, .25, .6, .75, 1], [9, 7.4, 4.4, 5.6, 3.6]))
    P.add(3, cut(ut, cav, *[T(almond(9, 3), x, y, a) for x, y, a in ((-34, -56, 14), (-14, -50, 26), (4, -36, 42), (18, -19, 55), (29, 1, 66), (-40, -30, 12), (-22, -23, 20), (-6, -12, 42), (6, 3, 56))]), soft=.3)
    # pęcherz i cewka moczowa
    bl = shape('-64,-3 -48,-10 -28,-7 -10,6 -4,20 -14,34 -30,41 -46,35 -58,18'); ur = ribbon(curve('-32,36 -38,58 -46,86'), 9.4)
    blu = soft(U(bl, ur), 1.6); P.add(1, blu.buffer(2.4), soft=.3)
    P.add(4, cut(blu, shape('-54,2 -44,-2 -28,1 -15,10 -11,20 -18,29 -30,34 -42,28 -50,16'), ribbon(curve('-33,40 -38,59 -45,82'), 2.8)), soft=.3)
    P.add(5, cut(shape('-51,4 -43,.6 -29,3.4 -17.6,11.4 -13.8,20 -19.6,27 -30,31.4 -40.6,26 -47.6,15'), *[T(AF.translate(almond(L, 2.8), -L / 2, 0), x, y, a) for x, y, L, a in ((-35, 9.4, 15, 14), (-31, 16, 19, 16), (-29.5, 22.6, 12, 14))]), soft=.3)
    # otrzewna na wierzchu
    P.add(5, ribbon(per, 5.2).intersection(B.buffer(-1)), soft=.3)
    return P

def pieces(): return [dno()]
