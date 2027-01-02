from wyc import *

def rrect(w, h, r, taper=0):
    """ząb od przodu: zaokrąglony prostokąt wiszący w dół od (0,0); taper – zwężenie przy szyjce"""
    return Polygon([(-w / 2 + taper, 0), (w / 2 - taper, 0), (w / 2, h), (-w / 2, h)]).buffer(-r).buffer(r, quad_segs=6)

def usta(id='usta'):
    """jama ustna przy szeroko otwartych ustach: wargi, łuki zębowe, podniebienie z języczkiem, migdałki, język z bruzdą pośrodkową"""
    P = Piece(id, symm=True, tol=.22)
    L = sym('0,-74 10,-79 26,-82 52,-73 79,-49 99,-17 107,-1! 98,30 76,60 46,80 20,88 0,89')
    I = sym('0,-54 16,-56 40,-50 63,-31 78,-6 78,8 68,31 48,50 24,60 0,62')
    P.add(1, slace(L.buffer(3.8), 11.2, 6.3, 1.4, 1.5))
    # wargi
    lp = Path(halfring(L).p); W = []
    n = 27
    for i in range(n):
        t = (i + .5) / n; x, y, a = lp.at(lp.L * t); k = 1 if .06 < t < .94 else .8
        W.append(T(drop(11 * k, 3.1, 1), x + math.cos((a + 90) * D) * 4.2, y + math.sin((a + 90) * D) * 4.2, a + 90))
    P.add(3, cut(L, I, both(*W)), soft=.2)
    # rąbek śluzówki: ciemniejszy brzeg otworu
    P.add(2, cut(I.buffer(3.2), I.buffer(-.8)), soft=.15)
    # podniebienie miękkie i łuki
    pal = sym('0,-52 16,-57 38,-52 58,-36 68,-14 66,8 58,26 50,32! 49,8 41,-12 27,-23 12,-25 6,-22! 6.6,-10 5.2,0 0,3')
    P.add(2, cut(pal.intersection(I), both(*[T(AF.translate(almond(13, 2.6), -6.5, 0), x, y, a) for x, y, a in ((14, -34, 10), (30, -31, 28), (43, -20, 50), (52, -4, 68), (55.4, 12, 84))]), *[circ(0, y, 1.3) for y in (-31, -24)]), soft=.2)
    P.add(5, cut(sym('0,-22 5,-19 6.4,-8 4.6,1.5 0,4.4'), T(drop(12, 3, 1), 0, -14, 90)), soft=.1)
    # migdałki podniebienne
    ton = T(shape('0,-13 7,-8 8.5,3 4,12 -3,12 -6.5,2 -5,-8'), 41.5, 6, 14)
    P.add(3, both(cut(ton, *[circ(41.5 + x, 6 + y, 1.3) for x, y in ((0, -6), (3.4, 0), (-1.6, 1), (1.6, 6.4))])), soft=.15)
    # język
    J = sym('0,14 11,8.5 27,9 41,19 46,34 38,47 22,54 0,56')
    P.add(5, cut(J.intersection(I.buffer(-1)), ribbon([(0, 18), (0, 47)], lambda t: 2.9 * math.sin(PI * (.12 + .8 * t))), both(*[T(drop0(11 - abs(i - 1.4) * 1.3, 2.8, 1), 5.2, 22.5 + i * 7.6, -26) for i in range(4)], *[circ(x, y, 1.15) for x, y in ((24, 19), (31, 26), (34, 35), (25, 33.5), (29, 42.5), (20, 45))])), soft=.15)
    # zęby górne i dolne: biały papier z wyciętą kreską szkliwa
    up = Path(curve('0,-56.5 15,-56 38,-49.5 59,-32.5 74,-8')); lo = Path(curve('0,63 24,61 48,51 66,33 73,18'))
    U_, u = [], .4
    for w, h, r in ((16, 23, 3.6), (12.6, 20, 3.4), (12.4, 21.5, 4.6), (11.4, 17.5, 3.4), (11, 15, 3.4), (11.4, 12.5, 3.4)):
        x, y, a = up.at(u + w / 2); t = T(rrect(w - .9, h, r, .9), x, y, a); t = cut(t, T(drop(h * .44, 2.2, 1), x - math.sin(a * D) * h * .30, y + math.cos(a * D) * h * .30, a + 90)); U_.append(t); u += w
    V, u = [], .4
    for w, h, r in ((10, 15, 3), (10.4, 15, 3), (11, 16.4, 3.8), (10.8, 14, 3.2), (10.8, 12.4, 3.2), (11, 10.8, 3)):
        x, y, a = lo.at(u + w / 2); t = T(rrect(w - .9, h, r, .7), x, y, a + 180 if True else a); t = T(rrect(w - .9, h, r, .7), x, y, a - 180); t = cut(t, T(drop(h * .4, 1.9, 1), x + math.sin(a * D) * h * .32, y - math.cos(a * D) * h * .32, a - 90)); V.append(t); u += w
    P.add(6, both(*U_).intersection(I.buffer(1.5)), soft=.12)
    P.add(6, both(*V).intersection(I.buffer(1.5)), soft=.12)
    return P


def pieces():
    return [usta()]
