import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T03_wspolne import *

H = 620
S = Rys('jadro-z-zewnatrz', H, 'Lewe jądro i najądrze od strony bocznej w otwartej osłonce pochwowej oraz przekrój poprzeczny z zatoką najądrza')
J = Jadro(190, 246, 42)
rnd = random.Random(5)
N, E, G = J.N, J.E, J.G

# ================================================================ PANEL 1
# ---------------------------------------------------------------- worek osłonki pochwowej (blaszka ścienna, strona przyśrodkowa w głębi)
KR = [N(56, 1.03), N(48, 1.06), N(38, 1.15), N(24, 1.3), N(8, 1.42), N(-6, 1.5), N(-20, 1.5), E(-36, .6), E(-52, .56), E(-70, .54), E(-90, .55), E(-110, .55), E(-130, .52), E(-150, .48), E(-168, .43), E(-180, .38), E(-189, .34)]
d_kr = d_o(KR)
wn = Polygon(cr_pts(KR, 8) + [E(q) for q in (165, 140, 110, 80, 60)]).buffer(0).union(Polygon(J.obrys()).buffer(0))
# płat odwinięty na zewnątrz
ODW = [N(56, 1.05), N(48, 1.2), N(38, 1.42), N(25, 1.6), N(9, 1.72), N(-7, 1.86), N(-20, 2.06), E(-35, .96), E(-51, 1.0), E(-69, .86), E(-88, 1.0), E(-108, .92), E(-129, 1.02), E(-150, .82), E(-168, .78), E(-180, .64), E(-190, .44)]
plat = Polygon(cr_pts(KR, 8) + cr_pts(ODW, 8)[::-1]).buffer(0)

# powrózek: rękaw osłonek, w nim z przodu naczynia, z tyłu nasieniowód
XR = 184
lw = [(XR - 26, 46), (XR - 26, 66), (XR - 28, 88), (XR - 34, 112), (XR - 30, 140)]
pw = [(XR + 26, 46), (XR + 27, 66), (XR + 32, 86), (XR + 45, 106), (254, 126), (272, 150)]
nas_o = [E(172, .02), E(177.5, .22), E(172, .48), E(161, .54), E(151, .52), E(141.5, .66), E(131, .58), E(120.5, .71), E(110, .61), E(99, .73), E(88, .63), E(77, .73), E(67, .7), N(56, 1.52), N(45, 1.72)]
nas_o += [(224, 116), (208, 95), (202, 72), (201, 40)]
nc = cr_pts(nas_o, 6)


def nas_rys(c, w=9):
    p = vtube(c, lambda s, t: w, 1.5)[0]
    S.path(gd(p, .15), fill='bg', stroke='cc', sw=3, extra='paint-order:stroke')
    S.path(gd(p, .15), fill='oth', fop=.62)
    S.path(smooth(offset_poly(c, -w * .24)[::3], False), stroke='cc', sw=1.8, sop=.16)
    S.path(smooth(offset_poly(c, w * .22)[::3], False), stroke='bg', sw=1.7, sop=.6)


# powięzie rozcięte od strony bocznej: rękaw powrózka przechodzi w tkankę za najądrzem, w której biegną naczynia i nasieniowód
tl = Polygon(cr_pts(lw + [N(-10, .8), N(30, .5), N(80, .5), N(130, .5), E(176, .1), E(184, .3), E(180, .56), E(166, .84), E(146, .92), E(126, .98), E(106, 1.01), E(86, 1.02), E(72, 1.02)] + pw[::-1], 8, False)).buffer(0)
S.path(gs(tl, 12), fill='cc', fop=.1, attrs='transform="translate(2 3)"')
S.path(gs(tl, 12), fill='bg')
S.path(gs(tl, 12), fill='mix', fop=.2)
S.wyt(S.ks('tl', gs(tl, 12)))
S.uz('tl', stroke='cc', sw=14, sop=.06)
S.uz('tl', stroke='cc', sw=7, sop=.08)
D = ''
for i in range(26):
    q, w_ = rnd.uniform(52, 165), rnd.uniform(.35, .85)
    a, b = E(q, w_), E(q + rnd.uniform(9, 17), w_ + rnd.uniform(-.05, .05))
    m = E(q + 6, w_ + rnd.uniform(-.1, .1))
    D += 'M%s %sQ%s %s %s %s' % (f(a[0]), f(a[1]), f(m[0]), f(m[1]), f(b[0]), f(b[1]))
S.path(D, stroke='mix', sw=.9, sop=.4)
S.eg()
S.uz('tl', stroke='cc', sw=3.6)
S.uz('tl', stroke='mix', sw=1.8)
nas_rys(nc)
# naczynia: tętnica jądrowa i żyły splotu – z przodu powrózka, potem za najądrzem do brzegu tylnego jądra
ZYL = [[(164, 40), (163, 62), (168, 84), (184, 102), (206, 116), N(40, 1.5), N(54, 1.2), N(66, .7)], [(174, 40), (178, 60), (173, 78), (188, 97), (212, 112), N(44, 1.7), N(60, 1.24), N(72, .7)], [(188, 40), (186, 58), (190, 76), (198, 95), (217, 118), N(48, 1.35), N(60, .9)]]
rysuj_rurki(S, [(z, 5.6, 3.4) for z in ZYL[:2]], 'ven', obrys=1.3)
rysuj_rurki(S, [([(180, 40), (177, 60), (182, 82), (194, 101), (214, 117), N(46, 1.56), N(58, 1.2), N(68, .7)], 4.4, 3)], 'art', obrys=1.4)
rysuj_rurki(S, [(ZYL[2], 5.6, 3.4)], 'ven', obrys=1.3)
# przednia ściana rękawa: u góry ucięta, u dołu rozcięta
prz = Polygon(cr_pts([(XR - 26, 48), (XR - 26, 66), (XR - 28, 88)], 8) + cr_pts([(XR - 28, 88), (XR - 12, 87), (XR + 10, 82), (XR + 29, 75)], 8) + cr_pts([(XR + 29, 75), (XR + 27, 64), (XR + 26, 48)], 8) + cr_pts([(XR + 26, 48), (XR + 12, 52.5), (XR - 10, 53), (XR - 26, 48)], 8)).buffer(0)
bryla(S, 'rek', gd(prz, .15), baza='bg', ton='mix', t0=.25, t1=.75, glebia=7, kontur=1.6, rzut=(.6, 2.4), rzut_op=.2, blask=.4)

# ---------------------------------------------------------------- wnętrze worka
dw = gd(wn, .2)
S.path(dw, fill='bg')
S.path(dw, fill='teal', fop=.3)
S.wyt(S.ks('wor', dw))
for w_, o in ((18, .06), (10, .08), (5, .1)):
    S.path(d_kr, stroke='cc', sw=w_, sop=o)
S.eg()
# płat odwinięty
bryla(S, 'plat', gd(plat, .2), baza='bg', ton='teal', t0=.18, t1=.5, glebia=6, kontur=0, rzut=(1.5, 3), rzut_op=.13, blask=.5)
S.wyt('plat')
D = ''
a_, b_ = cr_pts(KR, 8), cr_pts(ODW, 8)
for i in range(8, len(a_) - 6, 7):
    j = min(len(b_) - 1, i + rnd.randint(-2, 2))
    t0, t1 = rnd.uniform(0, .25), rnd.uniform(.55, .95)
    p, q = a_[i], b_[j]
    D += 'M%s %sQ%s %s %s %s' % (f(p[0] + (q[0] - p[0]) * t0), f(p[1] + (q[1] - p[1]) * t0), f((p[0] + q[0]) / 2 + rnd.uniform(-2, 2)), f((p[1] + q[1]) / 2 + rnd.uniform(-2, 2)), f(p[0] + (q[0] - p[0]) * t1), f(p[1] + (q[1] - p[1]) * t1))
S.path(D, stroke='teal', sw=2.6, sop=.16)
S.path(D, stroke='bg', sw=1, sop=.35, attrs='transform="translate(-1.6 -.6)"')
S.eg()
S.path(d_kr, stroke='teal', sw=1.6, sop=.55)
# ---------------------------------------------------------------- jądro
dj = d_z(J.obrys())
S.path(dj, fill='cc', fop=.16, attrs='transform="translate(-3 4)"')
bryla(S, 'jad', dj, baza='soft4', ton='ven', t0=.02, t1=.36, glebia=15, kontur=0, rzut=None, blask=.5, ciemny=.04)
S.wyt('jad')
# siateczka naczyń prześwitująca spod błony białawej
NAC = [zawijas(G(.7, -.3), G(-1.1, -.95), 9, 3.2, 1), zawijas(G(.6, .35), G(-1.25, .1), 9, 3.4, 2), zawijas(G(.75, 1.0), G(-.75, 1.25), 7, 3, 3), zawijas(G(.35, -.9), G(-.5, -1.65), 5, 2.6, 4), zawijas(G(-.3, .2), G(-.65, .85), 4, 2.4, 5), zawijas(G(-.25, -.62), G(-.95, -.25), 4, 2.4, 6), zawijas(G(.1, 1.15), G(-.15, 1.9), 4, 2.2, 7)]
S.path(''.join(d_o(q) for q in NAC), stroke='mix', sw=2.2, sop=.1)
S.path(''.join(d_o(q) for q in NAC), stroke='mix', sw=1, sop=.3)
# błysk
S.path(d_o([E(q, -.33) for q in (322, 306, 290, 275)]), stroke='bg', sw=9, sop=.5)
S.path(d_o([E(q, -.31) for q in (317, 306, 295, 285)]), stroke='bg', sw=4.5, sop=.8)
# zatoka najądrza: szczelina pod trzonem
for g_, o in ((.5, .1), (.38, .16), (.26, .26), (.14, .42)):
    q = [J.E(fi, interp(J.NAJ, fi, 2) - g_ * math.sin(math.pi * (fi - 38) / 98) ** .75) for fi in range(38, 137, 7)] + [J.E(fi, interp(J.NAJ, fi, 2) + .12) for fi in range(136, 37, -7)]
    S.path(d_z(q), fill='cc', fop=o)
S.eg()
S.uz('jad', stroke='cc', sw=2)

# ---------------------------------------------------------------- najądrze
on = J.obrys_naj(.03)
dn = d_z(on)
S.path(d_z(on), fill='cc', fop=.14, attrs='transform="translate(-2.4 3)"')
bryla(S, 'naj', dn, baza='soft2', ton='oth', t0=.12, t1=.6, glebia=10, kontur=0, rzut=None, blask=.4)
S.wyt('naj')
guzki(S, Polygon(cr_pts(on, 5, True)).buffer(0), 6.6, op=.21)
S.eg()
S.uz('naj', stroke='cc', sw=2)


# krawędź cięcia blaszki ściennej: z przodu na płacie, z tyłu tuż za linią zawrotu na brzegu tylnym najądrza
d_od = d_z(ODW + [N(q, 1.08) for q in (160, 150, 140, 130, 118, 106, 94, 82, 70)])
S.path(d_od, stroke='cc', sw=4.8)
S.path(d_od, stroke='teal', sw=2.8)
S.path(d_od, stroke='bg', sw=.9, sop=.6)


# więzadła najądrza: małe napięte fałdy błony surowiczej na końcach zatoki
def wiez(f0, f1, fs, gl):
    """fałd od brzegu przedniego najądrza (fi f0..f1) do jądra (wierzchołek fi fs, głębokość gl cm)"""
    I_ = lambda q, o=0: E(q, interp(J.NAJ, q, 2) + o)
    top = [I_(f0 + (f1 - f0) * t, .05) for t in (0, .25, .5, .75, 1)]
    c = I_(fs, -gl)
    k1, k2 = I_((f0 + fs) / 2, -gl * .42), I_((f1 + fs) / 2, -gl * .36)
    d = d_o(top)
    d += 'Q%s %s %s %sQ%s %s %s %sZ' % tuple(f(z) for z in (*k2, *c, *k1, *top[0]))
    S.path(d, fill='bg', fop=.95)
    S.path(d, fill='soft4', fop=.6)
    S.path(d, fill='teal', fop=.1)
    S.path('M%s %sQ%s %s %s %s' % tuple(f(z) for z in (*c, *k2, *top[-1])), stroke='cc', sw=1.5)
    S.path('M%s %sQ%s %s %s %s' % tuple(f(z) for z in (*top[0], *k1, *c)), stroke='cc', sw=.9, sop=.35)
    D = ''
    for t in (.22, .5, .78):
        p = I_(f0 + (f1 - f0) * t, .03)
        q = (c[0] + (p[0] - c[0]) * .22, c[1] + (p[1] - c[1]) * .22)
        D += 'M%s %sL%s %s' % (f(p[0]), f(p[1]), f(q[0]), f(q[1]))
    S.path(D, stroke='cc', sw=.8, sop=.28)
    return I_((f0 + f1) / 2, -gl * .4)


wg = wiez(14, 52, 30, .42)
wd = wiez(158, 119, 143, .38)

# przyczepki
pj_ = pj = E(-34, .12)
S.path(gs(nieregularna(pj[0] + 1, pj[1] + 1, 8, 5.2, 52, .05, 4, 3), 5), fill='bg', stroke='cc', sw=2.6, extra='paint-order:stroke')
S.path(gs(nieregularna(pj[0] + 1, pj[1] + 1, 8, 5.2, 52, .05, 4, 3), 5), fill='yel', fop=.3)
S.path(d_o([(pj[0] - 2.4, pj[1] - 2), (pj[0], pj[1] - 2.4)]), stroke='bg', sw=1.6)
pn = N(-19, 1.0)
S.path(d_o([pn, (pn[0] - 3, pn[1] - 3), (pn[0] - 7, pn[1] - 2.5), (pn[0] - 9, pn[1] + 1)]), stroke='cc', sw=1.6)
pp = [(pn[0] - 9, pn[1] + .5), (pn[0] - 6, pn[1] + 5), (pn[0] - 7, pn[1] + 9.5), (pn[0] - 11, pn[1] + 9.5), (pn[0] - 12.4, pn[1] + 5)]
S.path(d_z(pp), fill='bg', stroke='cc', sw=2.4, extra='paint-order:stroke')
S.path(d_z(pp), fill='oth', fop=.35)

# ukryty pod najądrzem brzeg tylny jądra
S.path(d_o([E(q) for q in range(48, 163, 12)]), stroke='cc', sw=1.2, sop=.55, dash='3.5 3.2')
# przecięte końce w powrózku
for x, y, r, k in ((164, 40.4, 2.7, 'ven'), (174, 40.2, 2.7, 'ven'), (188, 40.3, 2.7, 'ven'), (180.2, 40.2, 2.1, 'art'), (201, 40, 4.5, 'oth')):
    S.ellipse(x, y, r + .5, r * .55 + .4, fill='bg', stroke='cc', sw=1.1)
    S.ellipse(x, y, r + .3, r * .55 + .2, fill=k, fop=.55)
    S.ellipse(x, y, r * (.36 if k == 'oth' else .62), r * (.2 if k == 'oth' else .34), fill='cc', fop=.75)

# ================================================================ PANEL 2: przekrój poprzeczny, widok od góry
KX, KY, KK, KT = 189, 500, 39, math.radians(13)


def Q(x, y):
    """x: przyśrodkowo (+) / bocznie (-), y: do przodu (+); cm -> rysunek. Brzeg przedni odchylony przyśrodkowo."""
    return (KX + KK * (x * math.cos(KT) + y * math.sin(KT)), KY + KK * (x * math.sin(KT) - y * math.cos(KT)))


qq = lambda L: [Q(*p) for p in L]
JP = [(0, 1.5), (.46, 1.33), (.78, .85), (.87, .25), (.86, -.4), (.68, -1.0), (.28, -1.38), (-.2, -1.42), (-.68, -1.14), (-1.0, -.55), (-1.09, .12), (-.94, .8), (-.52, 1.32)]
TR = [(-1.56, -.72), (-1.3, -.94), (-.98, -1.28), (-.58, -1.58), (-.16, -1.74), (-.14, -1.88), (-.58, -2.08), (-1.08, -2.2), (-1.4, -2.08), (-1.6, -1.55), (-1.68, -.9)]
pj, pt = Polygon(cr_pts(qq(JP), 10, True)), Polygon(cr_pts(qq(TR), 10, True))
SC = [(-1.12, -2.23), (-1.34, -2.3), (-1.66, -2.12), (-1.87, -1.55), (-1.9, -.72), (-1.56, .12), (-1.3, .9), (-.82, 1.62), (-.02, 1.88), (.72, 1.66), (1.13, 1.05), (1.24, .3), (1.2, -.45), (1.06, -1.05), (.86, -1.38), (.62, -1.34), (.6, -1.1)]
TW = [(.6, -1.1), (.78, -.78), (.87, -.3), (.875, .28), (.78, .85), (.46, 1.33), (0, 1.5), (-.52, 1.32), (-.94, .8), (-1.09, .12), (-1.0, -.55), (-.8, -1.0), (-.62, -1.26), (-.6, -1.44), (-.76, -1.45), (-.98, -1.28), (-1.3, -.94), (-1.56, -.72), (-1.68, -.9), (-1.6, -1.55), (-1.4, -2.08), (-1.12, -2.23)]
cs, ct = cr_pts(qq(SC), 8), cr_pts(qq(TW), 8)
jama = Polygon(cs + ct).buffer(0)
OT = [(-1.0, -2.66), (-1.72, -2.46), (-2.1, -1.7), (-2.12, -.72), (-1.8, .2), (-1.52, 1.05), (-.98, 1.82), (-.02, 2.1), (.86, 1.86), (1.34, 1.15), (1.46, .3), (1.42, -.5), (1.34, -1.3), (1.2, -2.0), (.72, -2.5), (0, -2.7)]
wor2 = Polygon(cr_pts(qq(OT), 8, True)).buffer(0)
S.path(gs(wor2, 11), fill='cc', fop=.1, attrs='transform="translate(1.6 2.6)"')
S.path(gs(wor2, 11), fill='bg')
S.path(gs(wor2, 11), fill='soft', fop=.9)
kr2 = wor2.difference(jama).difference(pj).difference(pt).buffer(-2.5)
D = ''
for _ in range(150):
    x, y = Q(rnd.uniform(-1.2, 1.3), rnd.uniform(-2.6, -1.2))
    if not kr2.contains(Point(x, y).buffer(1.5)):
        continue
    a = rnd.uniform(-.5, .5) + (0 if y > KY + 88 else 1.2)
    ux, uy = math.cos(a) * 4, math.sin(a) * 4
    D += 'M%s %sQ%s %s %s %s' % (f(x - ux), f(y - uy), f(x + rnd.uniform(-2, 2)), f(y + rnd.uniform(-2, 2)), f(x + ux), f(y + uy))
S.path(D, stroke='yel', sw=.8, sop=.35)
S.path(gs(wor2, 11), stroke='cc', sw=3.6)
S.path(gs(wor2, 11), stroke='mix', sw=1.8)
dj2 = gd(jama, .15)
S.path(dj2, fill='bg')
S.path(dj2, fill='teal', fop=.2)
# jądro: błona biaława, miąższ, śródjądrze
S.path(gs(pj, 9), fill='bg', stroke='cc', sw=2.6)
S.path(gs(pj, 9), fill='soft4')
S.path(gs(pj, 9), fill='mix', fop=.22)
mi = pj.buffer(-5)
KL = Polygon(cr_pts(qq([(-.36, -1.5), (-.22, -1.2), (-.05, -.72), (.02, -.56), (.1, -.72), (.24, -1.18), (.44, -1.46), (.05, -1.6)]), 6, True)).buffer(0)
mi2 = mi.difference(KL)
d = gd(mi2, .15)
S.path(d, fill='bg')
S.path(d, fill='soft3', fop=.9)
S.path(d, fill=S.radgrad('mi', .35, .3, .85, [(0, 'bg', .4), (.55, 'yel', .05), (1, 'yel', .3)]))
D = ''
for k in range(11):
    a = math.radians(-22 + 224 * k / 10)
    p, q = Q(.02 + .12 * math.cos(a), -.78 + .16 * math.sin(a)), Q(.02 + 3 * math.cos(a), -.78 + 3 * math.sin(a))
    ln = LineString([p, q]).intersection(mi2)
    ln = max(ln.geoms, key=lambda z: z.length) if hasattr(ln, 'geoms') else ln
    if ln.is_empty:
        continue
    (x0, y0), (x1, y1) = ln.coords[0], ln.coords[-1]
    D += 'M%s %sQ%s %s %s %s' % (f(x0), f(y0), f((x0 + x1) / 2 + rnd.uniform(-2, 2)), f((y0 + y1) / 2 + rnd.uniform(-2, 2)), f(x1), f(y1))
S.path(D, stroke='mix', sw=1, sop=.4)
S.path(d, stroke='cc', sw=.9, sop=.6)
# najądrze
bryla(S, 'tr', gs(pt, 7), baza='soft2', ton='oth', t0=.15, t1=.5, glebia=5, kontur=1.6, rzut=None, blask=.3)
PRZ = []
for x, y in ((-1.38, -1.12), (-1.2, -1.42), (-1.38, -1.45), (-.98, -1.62), (-1.3, -1.78), (-.72, -1.78), (-.9, -1.96), (-.46, -1.88), (-1.44, -.94), (-1.2, -2.02), (-.28, -1.84), (-1.5, -1.24)):
    PRZ.append(nieregularna(*Q(x, y), rnd.uniform(3, 4), rnd.uniform(2.4, 3.2), rnd.uniform(0, 180), .06, 4, int(abs(x) * 90)))
d = ''.join(gs(g, 4) for g in PRZ)
S.path(d, fill='oth', fop=.85, stroke='cc', sw=.8, sop=.6)
S.path(''.join(gs(g.buffer(-1.3), 3) for g in PRZ), fill='bg', fop=.75)
# blaszki osłonki pochwowej – jedna ciągła linia
pet = smooth(cs[::3] + ct[1::3] + [cs[0]], False)
S.path(pet, stroke='cc', sw=4)
S.path(pet, stroke='teal', sw=2.4)
# naczynia w krezce i nasieniowód
rysuj_rurki(S, [(qq([(.1, -1.95), (.05, -1.62), (.02, -1.2), (.0, -.86)]), 4.4, 2)], 'art', obrys=1.2)
rysuj_rurki(S, [(qq([(.42, -1.78), (.27, -1.55), (.18, -1.2), (.12, -.95)]), 4, 1.8)], 'ven', obrys=1.2)
zyly_p(S, [nieregularna(*Q(x, y), a, b, 20, .06, 4, 3 + i) for i, (x, y, a, b) in enumerate(((.42, -1.84, 4.6, 3.8), (.0, -2.34, 4.4, 3.5), (.34, -2.24, 3.7, 3.1)))], 1.1, 1, 4)
tetnica_p(S, *Q(.1, -2.0), 4)
nasieniowod_p(S, *Q(.84, -1.98), 9.4, 3, 5)

if BEZ:
    zapiszT(S)
    sys.exit()

# ================================================================ podpisy: panel 1
S.text(8, 20, 'Jądro i najądrze', 14, 700)
S.text(8, 36, 'lewe, od strony bocznej', 11.5, 500, op=.8)
S.text(8, 56, '← przód', 11.5, 500, op=.8)
S.text(372, 20, 'tył →', 11.5, 500, 'end', .8)
S.text(*G(-.32, .02), ['powierzchnia', 'boczna'], 12.5, 650, 'middle')
# przód
pod(S, 8, 86, ['blaszka', 'ścienna', 'osłonki', 'pochwowej'], [(56, 82), (70, 84), cr_pts(ODW, 8)[44]], ['rozcięta'])
pod(S, 8, 172, ['przyczepek', 'jądra'], [(75, 168), (pj_[0] - 2, pj_[1])])
pod(S, 8, 211, ['koniec', 'górny'], [(48, 207), (58, 207), G(-.55, -1.72)], ['pod głową', 'najądrza'])
pod(S, 8, 274, ['brzeg', 'przedni'], [(41, 270), E(268, -.05)], ['wolny'])
pod(S, 8, 338, ['koniec', 'dolny'], [(48, 334), (62, 334), E(196, -.12)])
# tył
pod(S, 372, 50, 'powrózek nasienny', [(256, 46), (226, 46), (XR + 14, 64)], anchor='end')
pod(S, 372, 91, ['głowa', 'najądrza'], [(334, 87), (322, 87), N(9, .62)], anchor='end')
pod(S, 372, 130, ['więzadło', 'najądrza', 'górne'], [(319, 126), (308, 126), wg], anchor='end')
pod(S, 372, 182, ['trzon', 'najądrza'], [(338, 178), (326, 178), N(80, .5)], anchor='end')
pod(S, 372, 218, ['zatoka', 'najądrza'], [(329, 214), (318, 214), E(87, interp(J.NAJ, 87, 2) - .09)], anchor='end')
pod(S, 372, 254, ['brzeg', 'tylny'], [(338, 250), (326, 250), E(106, 0)], ['zasłonięty'], anchor='end')
pod(S, 372, 304, 'nasieniowód', [(296, 300), nc[min(range(len(nc)), key=lambda i: abs(nc[i][1] - 292) + (99 if i > 80 else 0))]], anchor='end')
pod(S, 372, 326, ['więzadło', 'najądrza dolne'], [(318, 322), (306, 322), wd], anchor='end')
pod(S, 372, 362, ['ogon najądrza'], [(286, 358), (270, 352), N(160, .55)], anchor='end')
S.text(8, 378, 'jądro: 4–5 × 2,5–3,5 × ok. 2 cm', 11.5, 500, op=.8)

# ================================================================ podpisy: panel 2
S.path('M10 390L370 390', stroke='cc', sw=1, sop=.22)
S.text(8, 408, 'Przekrój poprzeczny', 14, 700)
S.text(8, 423, 'widok od góry', 11.5, 500, op=.8)
sx, sy = 285, 418
S.path('M%s %sL%s %sM%s %sL%s %s' % (sx, sy - 9, sx, sy + 9, sx - 9, sy, sx + 9, sy), stroke='cc', sw=1.2, sop=.6)
for x, y, t, a in ((sx, sy - 13, 'przód', 'middle'), (sx, sy + 21, 'tył', 'middle'), (sx - 13, sy + 4, 'boczna', 'end'), (sx + 13, sy + 4, 'przyśrodkowa', 'start')):
    S.text(x, y, t, 11.5, 500, a, .8)
q_ = lambda x, y: Q(x, y)
pod(S, 8, 446, 'blaszka ścienna', [(98, 442), (106, 442), q_(-1.14, 1.2)])
pod(S, 8, 466, ['jama surowicza', 'moszny'], [(96, 462), (104, 462), q_(-1.17, .78)])
pod(S, 8, 503, 'blaszka trzewna', [(99, 499), (107, 499), q_(-1.045, .5)])
pod(S, 8, 525, ['powierzchnia', 'boczna'], [(87, 521), (96, 521), q_(-.95, -.38)])
pod(S, 8, 561, ['zatoka', 'najądrza'], [(50, 557), (62, 557), q_(-1.14, -.96)])
pod(S, 8, 597, ['trzon', 'najądrza'], [(42, 593), (60, 593), q_(-1.2, -1.74)])
pod(S, 372, 462, ['brzeg przedni'], [(286, 458), (276, 458), q_(.36, 1.32)], anchor='end')
pod(S, 372, 492, ['powierzchnia', 'przyśrodkowa'], [(291, 488), (281, 488), q_(.8, .05)], ['bardziej płaska'], anchor='end')
pod(S, 372, 549, ['krezka jądra', 'z naczyniami'], [(292, 545), (280, 545), q_(.36, -1.62)], anchor='end')
pod(S, 372, 590, 'nasieniowód', [(296, 586), q_(.95, -1.98)], anchor='end')
S.text(*q_(-.06, .42), 'jądro', 12.5, 700, 'middle')
zapiszT(S)
