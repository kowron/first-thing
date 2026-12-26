"""Naczynia i węzły płuc: tt. płucne na tle drzewa oskrzelowego, żż. płucne, naczynia oskrzelowe z węzłami chłonnymi, zrazik. Bochenek t. IV s. 78, 89–90, 100–105, 114–115, 120–127 (O4).
Współrzędne w cm od przodu: x + ku lewej stronie ciała (w prawo na rysunku), z od szczytu płuca w dół."""
from _O4_wspolne import *
H = 1200; K = {}
def uklad(x0, y0, s):
    f = lambda q: (x0+q[0]*s, y0+q[1]*s); f.s = s; return f
A_ = uklad(500, 56, 24.6)            # tętnice
B_ = uklad(214, 762, 14.6)           # żyły
C_ = uklad(604, 752, 20.5)           # naczynia oskrzelowe i węzły
ZR = (822, 762)                      # zrazik (lewy górny róg)

PP = [(-5.6, 0), (-4.2, .7), (-3.2, 2.8), (-3.1, 5.6), (-3.7, 8.2), (-4.1, 10.4), (-3.9, 12.8), (-3.2, 15.2), (-2.9, 17.8), (-3.2, 19.7), (-5.2, 19.2), (-7.8, 19.3), (-10.2, 20.9), (-12.1, 23.6), (-12.9, 22.2), (-13.1, 17), (-12.6, 11), (-11.1, 6), (-8.8, 1.9), (-7.2, .3)]
PL_ = [(5.5, -.3), (4.2, .5), (3.4, 2.6), (3.4, 5.4), (4.0, 7.6), (4.5, 9.8), (4.7, 12.2), (5.5, 14.6), (6.4, 17.2), (6.8, 20.0), (8.4, 19.9), (10.3, 21.4), (11.8, 24.2), (12.6, 22.8), (12.8, 17.4), (12.3, 11), (10.9, 5.8), (8.7, 1.7), (7.1, 0)]
# oskrzela: id -> (punkty, promienie w cm, warstwa: im wyżej, tym bliżej patrzącego)
OS = {
 'o-os6-p': ([(-4.15, 11.6), (-5.6, 11.35), (-7.3, 11.1), (-8.9, 11.2)], (.30, .30, .24, .17), 0),
 'o-os7-p': ([(-4.75, 13.2), (-4.35, 14.9), (-3.95, 16.6), (-3.75, 18.2)], (.30, .28, .22, .15), 0),
 'o-os10-p': ([(-5.45, 14.9), (-5.9, 16.4), (-6.2, 17.6), (-6.35, 18.6)], (.36, .32, .25, .16), 0),
 'o-os9-p': ([(-5.4, 14.7), (-7.0, 16.2), (-9.0, 18.2), (-10.8, 20.6)], (.36, .32, .25, .15), 1),
 'o-os8-p': ([(-5.35, 14.4), (-6.5, 16.0), (-7.7, 17.6), (-8.5, 19.0)], (.36, .32, .25, .16), 2),
 'o-op-dolne-prawe': ([(-3.35, 10.4), (-4.2, 11.7), (-4.9, 13.4), (-5.45, 14.9)], (.62, .58, .52, .44), 3),
 'o-op-srodkowe': ([(-3.75, 11.1), (-4.5, 11.85), (-5.1, 12.4)], (.46, .42, .38), 4),
 'o-os4-p': ([(-5.0, 12.3), (-6.6, 13.1), (-8.4, 13.9), (-10.3, 14.6)], (.34, .30, .24, .15), 5),
 'o-os5-p': ([(-5.0, 12.3), (-5.25, 13.7), (-5.05, 15.4), (-4.75, 17.0)], (.34, .30, .24, .15), 5),
 'o-oskrzele-glowne-prawe': ([(.1, 6.9), (-1.0, 8.0), (-2.1, 9.0), (-3.35, 10.4)], (.80, .78, .72, .62), 6),
 'o-op-gorne-prawe': ([(-1.75, 8.55), (-2.7, 8.0), (-3.7, 7.75)], (.50, .46, .42), 7),
 'o-os2-p': ([(-3.6, 7.8), (-5.2, 6.9), (-6.9, 5.7), (-8.5, 4.5)], (.36, .32, .25, .16), 7),
 'o-os1-p': ([(-3.6, 7.8), (-4.5, 6.2), (-5.2, 4.2), (-5.6, 1.9)], (.36, .32, .25, .16), 8),
 'o-os3-p': ([(-3.6, 7.75), (-5.4, 8.2), (-7.8, 8.6), (-10.4, 9.5)], (.36, .32, .25, .16), 9),
 'o-os6-l': ([(4.75, 11.6), (6.0, 11.8), (7.6, 11.4), (9.0, 11.2)], (.30, .30, .24, .17), 0),
 'o-os10-l': ([(5.75, 15.0), (6.7, 16.6), (7.7, 18.2), (8.4, 19.3)], (.36, .32, .25, .16), 0),
 'o-os9-l': ([(5.75, 14.9), (7.6, 16.4), (9.4, 18.6), (10.9, 21.0)], (.36, .32, .25, .15), 1),
 'o-os8-l': ([(5.5, 14.2), (6.8, 15.8), (8.4, 17.6), (9.6, 19.6)], (.38, .33, .25, .16), 2),
 'o-os7-l': ([(6.15, 15.0), (6.55, 16.3), (6.95, 17.6), (7.2, 18.9)], (.26, .24, .19, .13), 3),
 'o-op-dolne-lewe': ([(3.9, 9.9), (4.7, 11.4), (5.3, 13.2), (5.75, 15.0)], (.58, .54, .48, .42), 4),
 'o-oskrzele-glowne-lewe': ([(-.1, 6.9), (1.3, 7.8), (2.7, 8.8), (3.9, 9.9)], (.76, .70, .66, .60), 6),
 'o-op-gorne-lewe': ([(3.6, 9.65), (4.8, 9.75), (5.9, 9.6)], (.52, .48, .44), 7),
 'o-galaz-gorna-l': ([(5.75, 9.6), (6.15, 8.7), (6.25, 7.8)], (.42, .40, .38), 7),
 'o-galaz-wstepujaca-l': ([(6.25, 7.9), (6.2, 7.1), (6.2, 6.3)], (.38, .36, .34), 7),
 'o-os2-l': ([(6.2, 6.5), (7.0, 5.3), (7.9, 4.3), (8.9, 3.4)], (.32, .30, .24, .15), 7),
 'o-os1-l': ([(6.2, 6.5), (6.15, 5.0), (6.0, 3.4), (5.8, 1.6)], (.34, .30, .24, .15), 8),
 'o-os3-l': ([(6.2, 7.9), (7.6, 7.75), (9.2, 7.9), (10.8, 8.4)], (.34, .30, .24, .15), 8),
 'o-galaz-dolna-l': ([(5.75, 9.6), (6.6, 10.2), (7.3, 10.9)], (.40, .37, .34), 9),
 'o-os4-l': ([(7.2, 10.8), (8.5, 11.5), (9.8, 12.3), (11.2, 13.3)], (.30, .28, .22, .14), 9),
 'o-os5-l': ([(7.2, 10.8), (7.9, 12.2), (8.7, 13.8), (9.5, 15.4)], (.30, .28, .22, .14), 9),
}
TCH = ([(0, -1.6), (0, 1.5), (0, 4.5), (0, 7.0)], (.88, .88, .88, .86))

BL = ('#a3796c', '#dcb3a5', '#f7ddd1', '#7b4b41'); CH = ('#8f9d9f', '#d5dfdc', '#fbfefb', '#5f7172')
def rurka(P, f, pts, r, pal=BL, chr_=CH, podzialka=.42, platki=False, sucho=False, seed=1, ciete=False):
    """Oskrzele: różowa ściana z obrączkami (wielkie) albo płytkami (mniejsze) chrząstki."""
    s = f.s; c = [f(q) for q in pts]; g = szereg(c, [v*s for v in r]); g = plasko(g, c[0], c[1], r[0]*s) if ciete else g
    if P.sucho or sucho: return g
    rs = float(np.mean(r))*s; P.bryla(g, pal, r=rs, wyp=1.05, kontur=1.1, cien=(2, 4, 4, .28))
    o = krzywa(c, 1.); d = dlugosci(o); L = d[-1]; rn = np.interp(d, np.linspace(0, L, len(r)), [v*s for v in r]); rnd = random.Random(seed); t = podzialka*s*.5; pol = []
    while t < L-podzialka*s*.3:
        i = min(range(len(d)), key=lambda k: abs(d[k]-t)); a, b = o[max(0, i-2)], o[min(len(o)-1, i+2)]; l = math.dist(a, b) or 1; ux, uy = (b[0]-a[0])/l, (b[1]-a[1])/l
        q = rn[i]; w = podzialka*s*.30; zak = [(-1.05, 1.05)] if not platki else [(-1.05, rnd.uniform(-.25, .1)), (rnd.uniform(.2, .45), 1.05)]
        for v0, v1 in zak:
            v = np.linspace(v0, v1, 9); gora = [(o[i][0]-uy*q*x+ux*(w+q*.16*(1-x*x)), o[i][1]+ux*q*x+uy*(w+q*.16*(1-x*x))) for x in v]; dol = [(o[i][0]-uy*q*x+ux*(-w+q*.16*(1-x*x)), o[i][1]+ux*q*x+uy*(-w+q*.16*(1-x*x))) for x in v]
            pol.append(Polygon(gora+dol[::-1]).buffer(0))
        t += podzialka*s*(rnd.uniform(.85, 1.15) if platki else 1)
    rg = unary_union(pol).buffer(-.35).buffer(.35).intersection(g.buffer(-.5))
    P.bryla(rg, chr_, r=max(1.6, rs*.6), wyp=.9, kontur=.7, konturop=.55)
    # wałek światła wzdłuż całej rurki, żeby obrączki nie spłaszczały kształtu
    P.plama(pas([(x-rs*.42, y-rs*.42) for x, y in o], [rs*.22]*len(o)).intersection(g), '#ffffff', .20, rs*.2); P.plama(g.difference(affinity.translate(g, -rs*.55, -rs*.55)), '#5a3030', .20, rs*.25)
    return g

def drzewo_osk(P, f, kl, jasne=False, tylko=None, skroc=1.):
    """Całe drzewo w układzie f; kl – przedrostek w K. jasne = blade tło."""
    pal, ch = (BL, CH) if not jasne else (('#c9a49c', '#ecd3ca', '#fbece6', '#a8857d'), ('#c3cbc9', '#e8edea', '#fdfefd', '#9ba8a6')); K[kl] = {}
    for i, (pts, r, w) in sorted(OS.items(), key=lambda q: q[1][2]):
        if tylko and not tylko(i): continue
        seg = i.startswith('o-os') and i[4].isdigit()
        if seg and skroc < 1: pts = [tuple(np.array(pts[0])+(np.array(p)-np.array(pts[0]))*skroc) for p in pts]; r = [max(v, r[0]*.7) for v in r]
        K[kl][i] = rurka(P, f, pts, r, pal, ch, .40 if not seg else .36, seg or 'gorne' in i or 'srodk' in i or 'galaz' in i, seed=hash(i) % 97 if False else sum(map(ord, i)))
        if i == 'o-oskrzele-glowne-lewe': K[kl]['o-tchawica'] = rurka(P, f, *TCH, pal, ch, .42, ciete=True)
    return K[kl]

BLADE = ('#cfa098', '#f0d5cc', '#fdf0ea', '#a4766e')
def pluca(P, f, zr, pal=BLADE, r=1.9):
    for k, pts in (('p', PP), ('l', PL_)):
        g = ksztalt([f(q) for q in pts]); K['pl-%s-%d' % (k, f.s)] = g
        if P.sucho: continue
        tkanka(P, g, pal, r=r*f.s, zrazik=zr, siatka_op=.20, drobna=.07, wyp=.8, cien=(6, 9, 10, .22), seed=5 if k == 'p' else 6)

def plasko(g, a, b, r):
    """Ucina zaokrąglony koniec rurki w punkcie a (b – następny punkt osi)."""
    l = math.dist(a, b) or 1; ux, uy = (a[0]-b[0])/l, (a[1]-b[1])/l; w = r*2.4
    return g.difference(Polygon([(a[0]-uy*w, a[1]+ux*w), (a[0]-uy*w+ux*w, a[1]+ux*w+uy*w), (a[0]+uy*w+ux*w, a[1]-ux*w+uy*w), (a[0]+uy*w, a[1]-ux*w)]))
def naczynie_tla(P, pts, r, pal, f=None, koniec=None, ciecia='', wt=None):
    c = [f(q) for q in pts] if f else pts; rr = [v*(f.s if f else 1) for v in r]; g = szereg(c, rr)
    if 'p' in ciecia: g = plasko(g, c[0], c[1], rr[0])
    if 'k' in ciecia: g = plasko(g, c[-1], c[-2], rr[-1])
    P.bryla(g, pal, r=float(np.mean(rr)), kontur=1.1, cien=None if wt else (2, 4, 4, .26), wtop=wt); return g
def swiatlo(P, q, rx, ry, kat, pal, dno):
    e = affinity.translate(affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 32), rx, ry), kat), *q); P.bryla(e, pal, r=2, wyp=.8, kontur=.9); P.plama(affinity.scale(e, .72, .68), dno, .92, .5); return e

TET = ('#8d2329', '#cf4a48', '#f3a698', '#611519'); ZYL = ('#3e5180', '#8294bf', '#d5ddf0', '#2f3d63'); SCIEG = '#6f5636'
def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv)
    # A: tętnice
    pluca(P, A_, 22); drzewo_osk(P, A_, 'a'); swiatlo(P, A_((0, -1.6)), .88*A_.s, .30*A_.s, 0, BL, '#4a2226')
    K['stozek'] = ksztalt([A_(q) for q in [(-.95, 14.9), (.7, 14.45), (2.25, 15.0), (3.2, 16.6), (4.2, 18.4), (1.0, 19.6), (-2.9, 18.8), (-1.8, 16.8)]])
    P.bryla(K['stozek'], ('#8a4540', '#cb8d80', '#f0c5b6', '#5f2c29'), r=34, wyp=.8, wtop=(box(*A_((-6, 17.1)), *A_((7, 25))), 13), cien=None)
    # B: żyły – oskrzela blado, przedsionek lewy od przodu (serce zdjęte)
    pluca(P, B_, 13); drzewo_osk(P, B_, 'b', jasne=True)
    f = B_; K['przeds'] = ksztalt([f(q) for q in [(-3.3, 10.5), (-2.0, 9.9), (.4, 9.5), (2.7, 9.9), (4.0, 10.6), (3.7, 12.0), (3.6, 13.3), (4.1, 14.8), (2.6, 15.7), (.5, 16.1), (-1.7, 15.7), (-3.4, 14.9), (-2.9, 13.3), (-3.0, 11.9)]])
    P.bryla(K['przeds'], ('#8a2d2f', '#c9615c', '#efb0a4', '#631c20'), r=1.9*f.s, wyp=.8, cien=(3, 5, 5, .3), faktura=.08)
    # C: naczynia oskrzelowe i węzły – aorta zstępująca i ż. nieparzysta z tyłu, oskrzela, z przodu żż. ramienno-głowowe
    f = C_
    P.bryla(gladko(Polygon([f(q) for q in [(-2.4, 11.6), (-3.6, 13.0), (-3.6, 16.6), (-1.0, 16.6), (-1.3, 13.0)]]), 6), 'blona', r=4, op=.55, kontur=.9); P.bryla(gladko(Polygon([f(q) for q in [(3.4, 11.8), (4.6, 13.2), (4.5, 16.6), (3.5, 16.6), (3.2, 13.0)]]), 6), 'blona', r=4, op=.55, kontur=.9)
    DOLC = (box(*f((-9, 16.0)), *f((9, 19))), 9); GORC = (unary_union([box(*f((-9, -3)), *f((9, .1))), box(*f((-9, 6.2)), *f((9, 9)))]), 8)
    K['nieparz'] = naczynie_tla(P, [(-1.35, 16.6), (-1.3, 12), (-1.35, 8.6), (-1.5, 6.9)], (.34, .34, .36, .36), ZYL, f, wt=DOLC)
    K['npk'] = naczynie_tla(P, [(3.45, 5.6), (3.5, 8.4), (3.45, 12.6), (3.1, 14.0), (1.4, 14.6)], (.16, .2, .24, .26, .28), ZYL, f)
    K['aorta'] = naczynie_tla(P, [(.9, 4.6), (1.9, 4.2), (2.45, 5.4), (2.35, 9), (2.0, 13), (1.7, 16.6)], (1.0, 1.05, 1.0, .96, .92, .9), TET, f, ciecia='p', wt=DOLC)
    osk = drzewo_osk(P, f, 'c', skroc=.42, tylko=lambda i: True)
    K['luk-np'] = naczynie_tla(P, [(-1.5, 7.2), (-1.75, 6.2), (-2.25, 5.7), (-2.75, 5.7)], (.36, .38, .38, .36), ZYL, f)
    K['vcs'] = naczynie_tla(P, [(-2.95, .4), (-2.95, 2.6), (-2.9, 5.2), (-2.85, 7.0)], (.62, .66, .72, .72), ZYL, f, ciecia='pk'); K['vbl'] = naczynie_tla(P, [(3.6, .5), (1.6, 1.5), (-1.0, 2.7), (-2.75, 3.6)], (.56, .56, .56, .58), ZYL, f, ciecia='p')
    swiatlo(P, f((-2.85, 7.0)), .72*f.s, .30*f.s, 0, ZYL, '#1f2a48'); swiatlo(P, f((3.6, .5)), .26*f.s, .56*f.s, -28, ZYL, '#1f2a48'); swiatlo(P, f((-2.95, .4)), .60*f.s, .24*f.s, 0, ZYL, '#1f2a48'); swiatlo(P, f((.9, 4.6)), .42*f.s, .98*f.s, 22, TET, '#4d0e12')
    K['tpwp'] = naczynie_tla(P, [(-5.6, -.4), (-5.7, 3), (-5.6, 7.0)], (.20, .19, .17), TET, f, wt=GORC); K['tpwl'] = naczynie_tla(P, [(5.6, -.4), (5.7, 3), (5.6, 7.0)], (.20, .19, .17), TET, f, wt=GORC); swiatlo(P, f((0, -1.6)), .88*f.s, .30*f.s, 0, BL, '#4a2226')
    wz = lambda k, lista: K.__setitem__(k, [wezel(P, *f(q[:2]), q[2]*f.s, q[3]) for q in lista])
    wz('w-tch', [(-1.3, .3, .30, 75), (-1.35, 1.7, .33, 80), (-1.3, 4.3, .33, 85), (1.3, 0, .30, 95), (1.32, 3.0, .33, 92), (1.3, 3.9, .26, 80)])
    wz('w-tog', [(-1.35, 5.6, .40, 60), (-1.15, 6.35, .32, 40), (1.28, 5.8, .40, 110), (1.35, 6.6, .34, 150)])
    wz('w-tod', [(-.05, 8.55, .46, 5), (.75, 9.1, .38, 35), (-.72, 9.25, .38, 145), (.05, 9.6, .34, 0)])
    wz('w-op', [(-2.55, 7.25, .33, 160), (-2.85, 8.85, .34, 40), (-4.6, 11.05, .34, 50), (-3.3, 11.75, .32, 60), (4.4, 8.95, .34, 0), (5.35, 10.6, .34, 40), (3.75, 11.1, .32, 70)])
    wz('w-pl', [(-4.85, 7.5, .24, 0), (-6.05, 12.0, .24, 20), (-4.85, 14.5, .22, 80), (6.75, 8.5, .24, 60), (6.45, 14.4, .24, 45), (7.9, 11.5, .22, 30)])
    wz('w-wp', [(-2.6, 13.3, .26, 80), (-2.45, 14.6, .28, 90), (-2.55, 15.8, .24, 80), (3.95, 13.6, .26, 95), (4.05, 15.0, .28, 90), (3.95, 16.1, .22, 90)])
    zrazik(P); P.zapisz('naczynia-pluc')

def zrazik(P):
    """Zrazik podopłucnowy: oskrzelik i tętnica w środku, żyły w przegrodach (schemat własny wg opisu s. 89, 114–115, 122–123)."""
    X, Y = ZR; g = lambda x, y: (X+x, Y+y)
    G = gladko(Polygon([g(*q) for q in [(38, 60), (58, 60), (92, 170), (96, 300), (0, 300), (4, 170)]]), 8); K['zraz'] = G
    sa = [Polygon([g(*q) for q in v]) for v in ([(-44, 110), (30, 64), (-3, 170), (-7, 300), (-44, 300)], [(140, 110), (66, 64), (99, 170), (103, 300), (140, 300)])]
    for s in sa: tkanka(P, gladko(s, 5), BLADE, r=14, zrazik=9, siatka_op=.22, cien=None, seed=9)
    P.plama(box(*g(-60, 40), *g(150, 118)), '#fbf6ea', .92, 11)
    tkanka(P, G, ('#a0605b', '#dea69b', '#f9dfd5', '#6b3a38'), r=22, zrazik=10, siatka_op=.18, cien=(3, 5, 5, .3), seed=8)
    K['przeg'] = [Polygon([g(*q) for q in v]) for v in ([(30, 64), (39, 60), (5, 170), (0, 300), (-7, 300), (-3, 170)], [(66, 64), (57, 60), (91, 170), (96, 300), (103, 300), (99, 170)])]
    K['przeg'] += [Polygon([g(*q) for q in v]) for v in ([(-30, 300), (-22, 300), (-24, 240), (-25, 196), (-27, 240)], [(118, 300), (126, 300), (123, 232), (121, 184), (120, 232)])]
    for q in K['przeg']: P.bryla(q, 'blona', r=3, kontur=.6, konturop=.5)
    op = Polygon([g(*q) for q in [(-46, 298), (142, 298), (142, 309), (-46, 309)]]); P.bryla(gladko(op, 3), OPLUCNA, r=5, kontur=1, cien=(2, 4, 4, .25)); K['opl'] = op
    # grona na końcach oskrzelików
    K['grona'] = []
    konce = [(24, 150), (70, 156), (18, 214), (76, 222), (32, 266), (64, 270), (48, 196)]
    for i, q in enumerate(konce):
        rnd = random.Random(i); kul = [Point(g(q[0]+rnd.uniform(-9, 9), q[1]+rnd.uniform(-7, 10))).buffer(rnd.uniform(3.6, 5.2)) for _ in range(9)]; gr = unary_union(kul+[Point(g(*q)).buffer(7)]); K['grona'].append(gr)
        P.bryla(gr, ('#b5746b', '#efbdb0', '#fff0e8', '#7f4943'), r=5, kontur=.9, cien=(1, 2, 2, .3))
        for k in kul: P.bryla(k.buffer(-.8), ('#c08378', '#f2c6ba', '#fff4ee', '#a5665c'), r=2.6, kontur=.5, konturop=.45)
    pn = [((48, 14), (48, 60), (47, 110), (48, 160), (48, 190))]+[((47, 104), (36, 128), (25, 146)), ((48, 118), (60, 138), (69, 152)), ((48, 160), (32, 188), (20, 208)), ((48, 168), (64, 194), (74, 216)), ((26, 198), (30, 230), (32, 260)), ((66, 202), (66, 236), (64, 264))]
    K['zr-os'] = []; K['zr-t'] = []
    for i, v in enumerate(pn):
        o = szereg([g(*q) for q in v], [7.5, 7, 6, 4.4, 3.4] if i == 0 else [3.4, 3, 2.4]); K['zr-os'].append(o); P.bryla(o, BL, r=5, kontur=1, cien=(1, 2, 2, .3))
    f0 = lambda x, y: g(x, y); f0.s = 1
    for v in pn[:1]:
        for j in range(5): y = 20+j*9; P.bryla(Polygon([g(42, y), g(54, y+.6), g(54, y+4.4), g(42, y+4)]), CH, r=2, kontur=.6)
    for i, v in enumerate(pn):
        t = szereg([g(q[0]+(9 if i == 0 else 3.4), q[1]-(0 if i == 0 else 3.6)) for q in v], [5, 4.6, 3.8, 2.6, 1.8] if i == 0 else [1.9, 1.5, 1.0]); K['zr-t'].append(t); P.bryla(t, T_PL, r=3, kontur=.9)
    swiatlo(P, g(48, 14), 7.5, 3, 0, BL, '#4a2226'); swiatlo(P, g(57, 14), 5, 2.2, 0, T_PL, '#2a3354')

def naczynia():
    T = Tablica('naczynia-pluc', 'Naczynia i węzły płuc', H, 'pluca', 'vasa pulmonis', 'niebieskie – krew żylna, czerwone – tętnicza', uklad='o')
    T.widok('a', 'Tętnice płucne', 80, 0, 840, 690, 'od przodu, na tle oskrzeli; płuco prawe po lewej', (500, 624, 's'))
    T.widok('b', 'Żyły płucne', 10, 715, 410, 470, 'od przodu; biegną między segmentami', (214, 1150, 's'))
    T.widok('c', 'Oskrzelowe i węzły', 430, 705, 345, 480, 'od przodu; serce zdjęte', (604, 1150, 's'))
    T.widok('d', 'Zrazik', 770, 740, 200, 445, 'żyły biegną w przegrodach', (870, 1118, 's'))
    a_ = lambda l: [A_(q) for q in l]; s = A_.s
    def n(i, l, r, od=None, F=A_, w='a', u='v', **k): return T.naczynie(i, [F(q) for q in l], tuple(v*F.s for v in r) if len(r) == 2 else [v*F.s for v in r], od=od, w=w, u=u, **k)
    O = K['a']
    # ---- tętnice płucne: pień, prawa, lewa, części międzypłatowe
    pien = n('o-pien-plucny', [(.35, 16.0), (.85, 13.6), (1.45, 11.4), (1.95, 9.9)], (1.34, 1.18), z=6, poczatek='laczy', koniec='laczy', pod=K['stozek'])
    pr = n('o-t-plucna-prawa', [(1.62, 10.75), (.2, 10.15), (-1.5, 9.85), (-3.0, 10.1), (-3.9, 10.75)], (1.02, .80), pien, z=6, klin=False)
    mp = n('o-czesc-miedzyplatowa-p', [(-3.9, 10.75), (-4.9, 11.9), (-5.75, 13.2), (-6.15, 14.3)], (.80, .50), pr, z=6, klin=False)
    lw = n('o-t-plucna-lewa', [(1.95, 9.9), (2.75, 8.75), (3.75, 8.15), (4.75, 8.3), (5.3, 8.8)], (.98, .72), pien, z=6, klin=False, pod=[O['o-op-gorne-lewe'], O['o-galaz-gorna-l']])
    ml = n('o-czesc-miedzyplatowa-l', [(5.3, 8.8), (5.95, 9.9), (6.3, 11.5), (6.5, 13.2), (6.55, 14.4)], (.72, .44), lw, z=6, klin=False, pod=[O['o-op-gorne-lewe'], O['o-galaz-gorna-l'], O['o-galaz-dolna-l']])
    seg = (.29, .23, .17, .07); sg = (.25, .20, .14, .06)
    # płat górny prawy: przednie z okolicy wnęki, tylne z części międzypłatowej (za oskrzelami)
    sz = n('o-tps-szczytowa-p', [(-2.75, 10.0), (-3.35, 8.5), (-3.95, 6.6), (-4.65, 4.4), (-5.05, 2.1)], (.44, .34, .27, .22, .07), pr, z=6)
    n('o-tps-przednia-p', [(-3.4, 8.35), (-4.6, 7.65), (-6.4, 7.95), (-8.4, 8.2), (-10.6, 8.95)], (.30, .27, .24, .2, .07), sz, z=6)
    gp = [O['o-os3-p'], O['o-os2-p'], O['o-op-gorne-prawe']]
    n('o-tps-tylna-gorna-p', [(-4.3, 11.2), (-5.0, 9.4), (-5.9, 7.4), (-7.2, 5.9), (-8.6, 5.1)], seg, mp, z=6, g=1, pod=gp)
    n('o-tps-tylna-dolna-p', [(-4.85, 11.85), (-6.2, 10.4), (-7.6, 8.2), (-9.0, 6.4)], sg, mp, z=6, g=1, pod=gp)
    # płat środkowy
    sr = n('o-tps-plata-srodkowego', [(-4.75, 11.7), (-5.7, 12.05), (-6.9, 12.35)], (.36, .28), mp, z=6)
    n('o-tps-boczna', [(-6.9, 12.35), (-8.2, 12.95), (-9.5, 13.5), (-10.8, 14.1)], (.26, .20, .14, .07), sr, z=6, klin=False)
    n('o-tps-przysrodkowa', [(-6.55, 12.25), (-6.15, 13.7), (-5.8, 15.3), (-5.35, 17.0)], (.25, .20, .14, .07), sr, z=6)
    # płat dolny prawy
    op = [O['o-op-dolne-prawe'], O['o-os5-p'], O['o-os8-p']]
    n('o-tps-gorna-pd', [(-5.15, 12.25), (-6.6, 10.95), (-8.0, 10.6), (-9.3, 10.75)], sg, mp, z=6, g=1, pod=O['o-os4-p'])
    n('o-tps-podst-przysrodkowa', [(-5.75, 13.2), (-5.3, 14.9), (-4.6, 16.5), (-4.25, 18.3)], sg, mp, z=6, g=1, pod=[O['o-op-dolne-prawe'], O['o-os5-p']])
    n('o-tps-podst-przednia', [(-6.15, 14.3), (-7.2, 15.8), (-8.3, 17.3), (-9.1, 18.8)], seg, mp, z=6); n('o-tps-podst-boczna', [(-6.1, 14.1), (-7.8, 15.5), (-9.7, 17.6), (-11.4, 20.2)], seg, mp, z=6)
    n('o-tps-podst-tylna', [(-6.15, 14.3), (-6.6, 15.9), (-6.75, 17.3), (-6.95, 18.7)], sg, mp, z=6, g=1, pod=O['o-os8-p'])
    # płat górny lewy
    n('o-tps-szczytowa-l', [(4.3, 8.2), (5.0, 6.8), (5.45, 5.0), (5.4, 3.2), (5.2, 1.5)], seg, lw, z=6)
    n('o-tps-tylna-l', [(5.5, 9.15), (5.95, 7.4), (6.7, 5.0), (8.3, 3.0)], seg, ml, z=6, g=1, pod=[O['o-galaz-wstepujaca-l'], O['o-os1-l'], O['o-galaz-gorna-l'], O['o-os2-l']])
    n('o-tps-przednia-boczna', [(4.75, 8.3), (6.2, 7.35), (8.0, 7.15), (9.6, 7.3), (11.1, 7.8)], seg, lw, z=6); n('o-tps-przednia-zstepujaca', [(5.05, 8.5), (6.6, 8.5), (8.4, 9.0), (9.9, 10.1)], sg, lw, z=6)
    n('o-tps-jezyczka-gorna', [(6.2, 11.1), (7.6, 10.7), (9.4, 11.4), (11.4, 12.6)], sg, ml, z=6); n('o-tps-jezyczka-dolna', [(6.35, 11.9), (7.8, 11.5), (8.8, 12.9), (10.0, 15.2)], sg, ml, z=6, pod=O['o-os5-l'])
    # płat dolny lewy
    n('o-tps-gorna-pd', [(6.4, 12.4), (7.4, 12.6), (8.4, 12.0), (9.5, 11.9)], sg, ml, z=6, g=1, pod=[O['o-os5-l'], O['o-os4-l']])
    n('o-tps-podst-przysrodkowa', [(6.5, 13.6), (6.8, 15.2), (7.3, 16.8), (7.6, 18.8)], (.2, .1), ml, z=6, g=1, pod=[O['o-os8-l'], O['o-os7-l']])
    n('o-tps-podst-tylna', [(6.55, 14.3), (7.5, 16.3), (8.3, 17.8), (8.95, 19.3)], sg, ml, z=6, g=1, pod=[O['o-os8-l'], O['o-os9-l']]); n('o-tps-podst-przednia', [(6.55, 14.4), (7.8, 15.6), (9.2, 17.3), (10.2, 19.4)], seg, ml, z=6); n('o-tps-podst-boczna', [(6.55, 14.1), (8.4, 15.6), (10.2, 17.8), (11.5, 20.6)], seg, ml, z=6)
    for i, g in O.items(): T.obszar(i, g, 'a', 3)
    T.obszar('o-pluco-prawe', K['pl-p-24'], 'a', 0); T.obszar('o-pluco-lewe', K['pl-l-24'], 'a', 0)
    # ---- żyły płucne
    def v(i, l, r, do=None, **k): return T.zyla(i, [B_(q) for q in l], tuple(x*B_.s for x in r), do=do, w='b', u='a', **k)
    pz = K['przeds']; atr = lambda x, z: (x, z)
    gpr = v('o-z-plucna-gorna', [(-5.6, 9.6), (-4.4, 10.3), (-3.2, 10.9), (-1.9, 11.6)], (.52, .74), z=7, koniec='laczy', pod=K['przeds']); dpr = v('o-z-plucna-dolna', [(-4.6, 14.5), (-3.4, 14.2), (-2.0, 13.8)], (.56, .72), z=6, koniec='laczy', pod=K['przeds'])
    glw = v('o-z-plucna-gorna', [(6.0, 9.7), (4.9, 10.4), (3.9, 11.0), (2.8, 11.7)], (.52, .74), z=7, koniec='laczy', pod=K['przeds']); dlw = v('o-z-plucna-dolna', [(5.3, 14.9), (4.2, 14.4), (2.9, 13.8)], (.56, .72), z=6, koniec='laczy', pod=K['przeds'])
    zg = lambda *q, **k: v('o-zms-gorne', *q, **k)
    zg([(-7.6, 2.6), (-6.6, 5.2), (-5.9, 7.6), (-5.1, 9.85)], (.16, .40), gpr, z=7); zg([(-11.4, 6.4), (-9.4, 7.0), (-7.4, 8.2), (-5.6, 9.6)], (.15, .40), gpr, z=7)
    v('o-zms-plata-srodkowego', [(-8.4, 17.0), (-7.4, 15.0), (-6.0, 12.8), (-4.6, 11.2), (-3.9, 10.55)], (.14, .38), gpr, z=7)
    zg([(7.2, 1.9), (7.0, 4.4), (6.5, 7.2), (5.6, 9.95)], (.15, .40), glw, z=7); zg([(11.7, 9.9), (9.8, 9.8), (7.8, 9.4), (6.0, 9.7)], (.14, .38), glw, z=7)
    v('o-zms-jezyczka', [(10.9, 14.9), (9.4, 13.2), (7.6, 11.9), (5.8, 11.0), (4.6, 10.6)], (.14, .38), glw, z=7)
    gg = v('o-zpd-pien-gorny', [(-10.4, 12.6), (-8.4, 12.5), (-6.4, 13.2), (-4.4, 14.45)], (.14, .46), dpr, z=6, g=1); gd = v('o-zpd-pien-dolny', [(-5.0, 18.7), (-4.9, 17.2), (-4.7, 15.8), (-4.0, 14.35)], (.16, .46), dpr, z=6)
    hg = v('o-zpd-pien-gorny', [(10.9, 14.0), (9.0, 13.6), (7.2, 13.8), (5.2, 14.85)], (.14, .46), dlw, z=6, g=1); hd = v('o-zpd-pien-dolny', [(7.9, 19.4), (7.2, 17.8), (6.2, 16.3), (4.8, 14.7)], (.16, .46), dlw, z=6)
    v('o-zms-dolne', [(-9.9, 20.0), (-8.0, 18.0), (-6.4, 16.8), (-4.75, 16.1)], (.13, .32), gd, z=6); v('o-zms-dolne', [(-7.4, 19.0), (-6.4, 18.2), (-4.95, 17.4)], (.12, .24), gd, z=6)
    v('o-zms-dolne', [(10.6, 20.6), (9.2, 18.4), (7.6, 16.8), (6.1, 16.2)], (.13, .32), hd, z=6); v('o-zms-dolne', [(9.3, 20.0), (8.2, 18.6), (6.9, 17.3)], (.12, .24), hd, z=6)
    T.obszar('o-pluco-prawe', K['pl-p-14'], 'b', 0); T.obszar('o-pluco-lewe', K['pl-l-14'], 'b', 0)
    # ---- naczynia oskrzelowe, węzły
    Q = K['c']; f = C_; tyl = [Q[i] for i in Q]
    ft = dict(F=C_, w='c', u='a')
    osl, osp = Q['o-oskrzele-glowne-lewe'], Q['o-oskrzele-glowne-prawe']
    w1 = n('o-gg-oskrzelowe-tylne', [(1.9, 7.35), (1.25, 7.6), (.5, 8.0), (-.6, 8.35), (-1.7, 8.9), (-2.6, 9.95)], (.17, .10), z=5, g=1, poczatek='laczy', pod=[Q['o-tchawica'], osl, osp], **ft)
    n('o-gg-oskrzelowe-tylne', [(1.3, 7.6), (2.0, 8.45), (3.0, 9.35), (3.9, 10.4)], (.15, .09), w1, z=5, g=1, pod=[osl], **ft)
    n('o-gg-oskrzelowe-tylne', [(2.75, 10.6), (3.4, 10.9), (4.3, 12.0), (5.0, 13.6)], (.15, .09), z=5, g=1, poczatek='laczy', pod=[Q['o-op-dolne-lewe']], **ft)
    n('o-gg-oskrzelowe-przednie', [(-5.62, 4.4), (-4.7, 5.5), (-3.9, 6.8), (-2.5, 8.6), (-3.1, 10.2), (-4.3, 12.2)], (.13, .07), z=8, poczatek='laczy', **ft)
    n('o-gg-oskrzelowe-przednie', [(5.62, 4.2), (4.6, 5.8), (3.6, 7.6), (3.1, 9.15), (4.3, 10.7), (5.1, 12.6)], (.13, .07), z=8, poczatek='laczy', **ft)
    def z(l, r, **k): return T.zyla('o-zz-oskrzelowe', [C_(q) for q in l], tuple(x*C_.s for x in r), w='c', u='v', koniec='laczy', **k)
    z([(-3.9, 10.6), (-2.9, 9.2), (-2.0, 8.2), (-1.42, 7.8)], (.08, .15), z=5, g=1, pod=[osp, Q['o-op-gorne-prawe'], Q['o-op-dolne-prawe']]); z([(-3.4, 9.6), (-3.75, 8.3), (-3.9, 5.2), (-3.5, 2.5)], (.08, .14), z=8)
    z([(5.2, 12.8), (4.6, 12.0), (4.0, 11.3), (3.47, 11.0)], (.08, .14), z=5, g=1, pod=[Q['o-op-dolne-lewe']]); z([(4.4, 9.9), (3.9, 8.6), (3.9, 5.2), (3.1, 2.4), (2.2, 1.5)], (.08, .14), z=8)
    for i, g in Q.items():
        if not (i.startswith('o-os') and i[4].isdigit()) and 'galaz' not in i: T.obszar(i, g, 'c', 3)
    for i, k in (('o-wezly-tchawicze', 'w-tch'), ('o-wezly-tchawiczo-oskrzelowe-gorne', 'w-tog'), ('o-wezly-tchawiczo-oskrzelowe-dolne', 'w-tod'), ('o-wezly-oskrzelowo-plucne', 'w-op'), ('o-wezly-plucne', 'w-pl'), ('o-wezly-wiezadla-plucnego', 'w-wp')): T.obszar(i, K[k], 'c', 8, r=2.5)
    # ---- zrazik
    X, Y = ZR; g = lambda x, y: (X+x, Y+y)
    zz = lambda l, r, **k: T.zyla('o-zz-miedzyzrazikowe', [g(*q) for q in l], r, w='d', u='a', koniec='przeciety', **k)
    z1 = zz([(-3, 288), (-2, 230), (1, 170), (16, 112), (31, 66), (33, 40)], (2.2, 5)); z2 = zz([(99, 288), (98, 230), (95, 170), (80, 112), (66, 66), (72, 40)], (2.2, 5))
    for c, zn in ((z1, 1), (z2, -1)):
        for t, dl in ((.2, 17), (.42, 14), (.62, 10)): p = T.punkt(c, t); T.zyla('o-zz-miedzyzrazikowe', [(p[0]+zn*dl, p[1]+9), (p[0]+zn*dl*.5, p[1]+2), p], (.7, 1.5), do=c, w='d', u='a'); T.zyla('o-zz-miedzyzrazikowe', [(p[0]-zn*dl, p[1]+11), (p[0]-zn*dl*.5, p[1]+4), T.punkt(c, t+.04)], (.7, 1.4), do=c, w='d', u='a')
    T.obszar('o-zraziki-plucne', K['zraz'], 'd', 2); T.obszar('o-grona', K['grona'], 'd', 5); T.obszar('o-przegrody-miedzyzrazikowe', K['przeg'], 'd', 4, r=2.5); T.obszar('o-oskrzeliki', K['zr-os'][1:], 'd', 6, r=1)
    podpisy(T); return T

def podpisy(T):
    def p(w, F, dane):
        for i, x, y, k, q, pr, *nn in dane: T.podpis(i, x, y, k, F(q), pr, nn[0] if nn else None, w)
    p('a', A_, [
     ('o-pien-plucny', 580, 452, 'l', (1.2, 13.4), 1), ('o-t-plucna-prawa', 440, 378, 's', (-.9, 10.0), 1), ('o-t-plucna-lewa', 512, 176, 's', (3.3, 8.4), 1),
     ('o-czesc-miedzyplatowa-p', 156, 366, 'p', (-5.3, 12.55), 1), ('o-czesc-miedzyplatowa-l', 846, 362, 'l', (6.42, 12.6), 1),
     ('o-tps-szczytowa-p', 330, 40, 'p', (-4.95, 2.8), 1), ('o-tps-tylna-gorna-p', 236, 140, 'p', (-8.2, 5.25), 1), ('o-tps-tylna-dolna-p', 206, 208, 'p', (-8.7, 6.8), 1), ('o-tps-przednia-p', 180, 280, 'p', (-9.8, 8.6), 1),
     ('o-tps-gorna-pd', 164, 322, 'p', (-8.6, 10.6), 2), ('o-tps-boczna', 150, 440, 'p', (-10.4, 13.95), 1), ('o-tps-przysrodkowa', 420, 492, 'l', (-5.4, 16.5), 1), ('o-tps-plata-srodkowego', 430, 440, 'l', (-6.0, 12.1), 2),
     ('o-tps-podst-boczna', 150, 516, 'p', (-11.0, 19.6), 1), ('o-tps-podst-przednia', 164, 600, 'p', (-8.9, 18.4), 1), ('o-tps-podst-tylna', 344, 590, 'l', (-6.9, 18.2), 2), ('o-tps-podst-przysrodkowa', 426, 552, 'l', (-4.3, 17.9), 2),
     ('o-tps-szczytowa-l', 742, 46, 'l', (5.35, 2.6), 1), ('o-tps-tylna-l', 790, 116, 'l', (7.9, 3.4), 1), ('o-tps-przednia-boczna', 830, 206, 'l', (10.6, 7.6), 1), ('o-tps-przednia-zstepujaca', 838, 286, 'l', (9.5, 9.8), 1),
     ('o-tps-jezyczka-gorna', 850, 436, 'l', (11.1, 12.4), 1), ('o-tps-jezyczka-dolna', 850, 504, 'l', (9.9, 15.0), 1), ('o-tps-podst-boczna', 850, 580, 'l', (11.2, 19.9), 1), ('o-tps-podst-przednia', 850, 650, 'l', (10.0, 18.9), 2)])
    p('b', B_, [
     ('o-z-plucna-gorna', 214, 852, 's', (-4.3, 10.35), 1), ('o-z-plucna-dolna', 214, 1030, 's', (-4.0, 14.35), 1), ('o-zms-gorne', 30, 792, 'p', (-9.4, 7.0), 1), ('o-zms-gorne', 350, 760, 'l', (7.0, 4.4), 2),
     ('o-zpd-pien-gorny', 24, 938, 'p', (-9.6, 12.55), 2), ('o-zpd-pien-dolny', 180, 1062, 'l', (-4.95, 17.6), 2), ('o-zms-plata-srodkowego', 24, 1000, 'p', (-7.9, 16.0), 2), ('o-zms-dolne', 24, 1070, 'p', (-9.3, 19.4), 2),
     ('o-zms-jezyczka', 410, 966, 'l', (10.4, 14.3), 2), ('o-zms-dolne', 400, 1078, 'l', (10.2, 20.0), 2), ('o-zpd-pien-gorny', 410, 1010, 'l', (9.6, 13.65), 2)])
    p('c', C_, [
     ('o-gg-oskrzelowe-przednie', 712, 860, 'l', (4.3, 6.25), 2), ('o-zz-oskrzelowe', 484, 846, 'p', (-3.9, 5.6), 1), ('o-wezly-tchawiczo-oskrzelowe-dolne', 604, 1016, 's', (0, 9.55), 1),
     ('o-wezly-tchawicze', 566, 738, 'p', (-1.35, .3), 1), ('o-wezly-tchawiczo-oskrzelowe-gorne', 700, 806, 'l', (1.35, 5.8), 2), ('o-wezly-oskrzelowo-plucne', 478, 912, 'p', (-2.6, 7.25), 2), ('o-wezly-wiezadla-plucnego', 500, 1080, 'p', (-2.5, 14.6), 2), ('o-wezly-plucne', 470, 1004, 'p', (-6.1, 12.0), 2),
     ('o-gg-oskrzelowe-tylne', 730, 1010, 'l', (3.5, 11.0), 2)])
    g = lambda q: (ZR[0]+q[0], ZR[1]+q[1])
    p('d', g, [('o-zz-miedzyzrazikowe', 970, 850, 'l', (88, 146), 1), ('o-grona', 970, 1010, 'l', (78, 224), 2), ('o-przegrody-miedzyzrazikowe', 970, 940, 'l', (122, 230), 2), ('o-zraziki-plucne', 790, 850, 'p', (30, 150), 2), ('o-oskrzeliki', 800, 800, 'p', (36, 127), 2)])
    t = lambda n_, x, y, k, q, la=None: T.napis_tla(n_, x, y, k, C_(q), la, 2)
    t('aorta zstępująca', 690, 1070, 'l', (1.9, 14.8), 'aorta descendens'); t('ż. nieparzysta', 530, 1050, 'p', (-1.35, 13.4), 'v. azygos'); t('ż. główna górna', 500, 806, 'p', (-3.2, 4.4), 'v. cava superior'); t('t. piersiowa wewnętrzna', 736, 770, 'l', (5.7, 2.2), 'a. thoracica interna'); t('ż. nieparzysta krótka', 730, 950, 'l', (3.5, 9.6), 'v. hemiazygos')
    T.napis_tla('małe oskrzele', 850, 770, 'p', g((48, 40)), 'bronchus', 2); T.napis_tla('gałąź t. płucnej', 900, 770, 'l', g((57, 44)), 'ramus a. pulmonalis', 2)
    t('ż. ramienno-głowowa prawa', 500, 770, 'p', (-3.0, 1.6), 'v. brachiocephalica dextra'); t('ż. ramienno-głowowa lewa', 712, 740, 'l', (2.9, .85), 'v. brachiocephalica sinistra')
    T.napis_tla('komora prawa serca', 590, 500, 'l', A_((2.4, 16.4)), 'ventriculus dexter', 2)
    T.napis_tla('przedsionek lewy', *B_((.3, 12.6)), 's', B_((.3, 12.6)), 'atrium sinistrum', 1); T.napis_tla('opłucna', 970, 1080, 'l', g((130, 304)), 'pleura', 2)
    T.przejscie('oskrzela', 'o-drzewo-oskrzelowe', 40, 40, 'l', 'Oskrzela'); T.przejscie('segmenty', 'o-segmenty', 40, 92, 'l', 'Segmenty')

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
