"""Wspólna geometria zlecenia T1: postać człowieka (cm -> jednostki), szkielet, klatka piersiowa, rzeźbienie ciała.
Układ cm: x = 0 pośrodku, + ku LEWEJ stronie ciała (prawa strona rysunku); h = wysokość od podeszwy (postać 175 cm)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
from atlaslib import _smo, _hex
from contextlib import contextmanager
from shapely import transform as _tr

def lustro(g):
    return affinity.scale(g, -1, 1, origin=(0, 0))
def pkt(g, T):
    return _tr(g, lambda q: np.array([T(p) for p in q]))
def elipsa(x, y, a, b, kat=0):
    return affinity.rotate(affinity.scale(Point(x, y).buffer(1, 24), a, b), kat, origin=(x, y))
def K_(pts, krok=.25):                       # gładki wielokąt w cm
    return ksztalt(pts, krok)
def S_(pts, r, krok=.3):
    return szereg(pts, r, krok)
def G_(g, r):
    return g.buffer(r, 8).buffer(-2*r, 8).buffer(r, 8)

@contextmanager
def grupa(P, op):
    """Wszystko, co namalowane w środku, ma wspólną przejrzystość op."""
    if P.sucho or op >= 1: yield; return
    st = P.im.copy(); yield; P.im[:] = st*(1-op)+P.im*op

# ================================================================ rzeźba ciała (jedna gładka bryła z reliefem)
def nadmuchaj(m, it=(260, 160, 90, 50)):
    """Rozwiązuje laplasjan u = -1 wewnątrz maski (kaskada siatek) -> wysokość ~ koło w przekroju kończyny."""
    lv = [m]
    for _ in it[1:]:
        a = lv[-1]; h, w = a.shape[0]//2*2, a.shape[1]//2*2
        lv.append((a[:h:2, :w:2]+a[1:h:2, :w:2]+a[:h:2, 1:w:2]+a[1:h:2, 1:w:2])/4)
    u = np.zeros_like(lv[-1]); n = len(lv)
    for q, a in enumerate(lv[::-1]):
        kr = 2.0**(n-1-q); f = kr*kr
        if u.shape != a.shape:
            u = np.asarray(Image.fromarray(u).resize((a.shape[1], a.shape[0]), Image.BILINEAR), np.float32)
        M = (a > .5).astype(np.float32)
        for _ in range(it[q]):
            v = np.pad(u, 1)
            u = (v[:-2, 1:-1]+v[2:, 1:-1]+v[1:-1, :-2]+v[1:-1, 2:]+f)*.25*M
    return u

def rzezba(P, g, relief=(), paleta='skora', H0=55, moc=1.0, kontur=2.0, konturop=.8, cien=None, op=1.0, plamy=.6, dz=2, jasn=.52):
    """Bryła z pełną krągłością (nadmuchany kształt g) i reliefem: ('b', x, y, sx, sy, kąt, wys) – wzniesienie,
    ('l', punkty, szer, wys) – grzbiet/bruzda. H0 – spłaszczenie grubych części."""
    if P.sucho: return
    if cien: P.cien(g, *cien)
    ok = P._okno(g, 6); X0, Y0, X1, Y1 = ok; k = P.sk
    m = P.maska(g, ok)
    w, h = (X1-X0)//dz, (Y1-Y0)//dz; kk = k/dz
    ms = np.asarray(Image.fromarray(m).resize((w, h), Image.BOX), np.float32)
    u = nadmuchaj(ms); z = np.sqrt(np.maximum(0, 2*u))/kk                     # w jednostkach tablicy
    z = H0*(1-np.exp(-z/H0))
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); xx = (xx+.5)/kk+X0/k; yy = (yy+.5)/kk+Y0/k
    for r in relief:
        if r[0] == 'b':
            _, cx, cy, sx, sy, kat, a = r; c, s = math.cos(math.radians(kat)), math.sin(math.radians(kat))
            R = max(sx, sy)*3.2; i0, i1, j0, j1 = [int(v) for v in (max(0, (cy-R-Y0/k)*kk), max(0, (cy+R-Y0/k)*kk), max(0, (cx-R-X0/k)*kk), max(0, (cx+R-X0/k)*kk))]
            X, Y = xx[i0:i1, j0:j1]-cx, yy[i0:i1, j0:j1]-cy
            if not X.size: continue
            p, q = (X*c+Y*s)/sx, (-X*s+Y*c)/sy; z[i0:i1, j0:j1] += a*np.exp(-(p*p+q*q)/2)
        else:
            _, pts, sz, a = r; c = krzywa(pts, 3); n = len(c)
            im = Image.new('F', (w, h), 0.); d = ImageDraw.Draw(im)
            for i in range(n-1):
                v = min(1, (i+1)/(n*.18), (n-1-i)/(n*.18)); d.line([((c[i][0]-X0/k)*kk, (c[i][1]-Y0/k)*kk), ((c[i+1][0]-X0/k)*kk, (c[i+1][1]-Y0/k)*kk)], fill=float(v), width=max(1, int(sz*kk)))
            z += rozmyj(np.asarray(im, np.float32), max(.8, sz*.55*kk))*a
    z = rozmyj(z, 1.3*kk)
    gy, gx = np.gradient(z*kk*moc)
    nz = 1/np.sqrt(gx*gx+gy*gy+1); L = np.array([-.50, -.62, .60]); L /= np.linalg.norm(L)
    dif = np.clip((-gx*L[0]-gy*L[1]+L[2])*nz, 0, 1)
    t = (dif-L[2])*1.1+jasn+np.clip(.55-nz, 0, 1)*.25
    t = np.asarray(Image.fromarray(t.astype(np.float32)).resize((X1-X0, Y1-Y0), Image.BICUBIC), np.float32).copy()
    if plamy: t = t+P._szum(m.shape, 30*k)*.035*plamy
    c0, c1, c2, ck = (_hex(c) for c in (PALETA[paleta] if isinstance(paleta, str) else paleta))
    t = np.clip(t, 0, 1)[..., None]; kol = np.where(t < .5, c0+(c1-c0)*_smo(t, 0, .5), c1+(c2-c1)*_smo(t, .5, 1.))
    e = np.clip(2*rozmyj(m, max(.7, kontur*k*.8))-1, 0, 1); a = ((1-_smo(e, 0, .62))*konturop)[..., None]
    kol = kol*(1-a)+ck*a; al = (m*op)[..., None]
    fr = P.im[Y0:Y1, X0:X1]; fr[:] = fr*(1-al)+kol*al

# ================================================================ postać: obrys (połowa lewa, cm)
TULOW_L = [(0, 154), (4.6, 154.6), (5.8, 152), (5.9, 149.6), (7.1, 147.9), (10.4, 146.7), (14.5, 145.9), (18.3, 144.7), (20.6, 141.8),
           (20.5, 136), (18.2, 132.2), (16.35, 129.5), (16.3, 126), (15.7, 120), (14.75, 114), (14.2, 109.5), (14.6, 105), (15.8, 100), (17.0, 95), (17.8, 90), (17.9, 85), (17.4, 78),
           (16.5, 70), (15.5, 62), (14.5, 55.5), (14.1, 51), (13.6, 46.5), (14.1, 42), (14.8, 36.5), (14.4, 30.5), (13.1, 23), (12.1, 15.5), (11.75, 11.2), (12.35, 8.4), (12.1, 6),
           (13.3, 3.4), (14.3, .9), (13.6, -.7), (11.6, -1.5), (9.2, -2.1), (6.8, -2.3), (5.2, -1.4), (4.9, 1), (5.4, 4), (5.35, 6.5), (4.95, 9), (5.6, 11.5),
           (5.9, 15.5), (5.0, 22), (3.8, 29), (3.3, 35), (3.8, 40.5), (4.3, 45), (3.95, 49.5), (4.0, 53.5), (3.4, 58), (2.3, 66), (1.3, 74), (.6, 80.5), (0, 82.4)]
RAMIE_L = [(14, 143.5), (18, 144.75), (20.9, 142.6), (22.7, 138.4), (23.8, 133), (24.9, 128.6), (26.2, 123.5), (27.3, 118), (28.2, 112.8), (29.4, 108.6),
           (31.3, 104), (33.0, 98.6), (34.7, 92.8), (36.0, 87.8), (36.9, 84.2), (37.3, 82.8), (31.2, 80.6), (31.2, 82.6), (29.3, 87.3), (26.7, 92.6), (24.3, 97.4), (22.6, 102), (21.55, 106.3), (20.9, 109.4),
           (19.7, 114), (18.3, 120.4), (17.3, 126), (16.5, 130.6), (13, 133)]
GLOWA = [(0, 175), (3.4, 174.5), (6.1, 172.5), (7.6, 169), (7.85, 165), (7.5, 161.5), (7.1, 158.4), (6.2, 155.5), (4.3, 153.2), (2.2, 152.05), (0, 151.8)]
def symetr(q): return q+[(-x, y) for x, y in q[::-1] if abs(x) > .01]

# ---- ręka z tablicy „reka” (układ własny: dłoń prawa od przodu) -> lewa ręka postaci
R_SR = {1: ((228, 392), (120, 604)), 2: ((311, 398), (270, 757)), 3: ((372, 405), (374, 762)), 4: ((428, 399), (470, 724)), 5: ((472, 392), (551, 677))}
R_PAL = {1: [((112, 618), (66, 782)), ((62, 791), (40, 900))],
       2: [((262, 772), (240, 986)), ((237, 995), (227, 1118)), ((226, 1125), (221, 1208))],
       3: [((375, 777), (376, 1014)), ((376, 1023), (375, 1170)), ((375, 1178), (374, 1270))],
       4: [((474, 738), (500, 957)), ((501, 966), (511, 1101)), ((512, 1108), (515, 1197))],
       5: [((557, 691), (594, 862)), ((596, 870), (611, 966)), ((612, 973), (620, 1052))]}
R_NADG = [[(270, 268), (298, 246), (336, 249), (351, 268), (340, 296), (314, 324), (284, 320), (268, 294)], [(354, 249), (392, 243), (418, 252), (420, 282), (396, 299), (364, 295), (351, 272)],
 [(428, 250), (462, 247), (484, 266), (474, 300), (444, 313), (424, 292)], [(232, 326), (266, 318), (290, 334), (293, 368), (270, 390), (236, 384), (221, 354)], [(298, 336), (322, 331), (337, 348), (334, 382), (306, 391), (294, 368)],
 [(346, 312), (378, 301), (406, 313), (411, 350), (403, 390), (370, 400), (342, 390), (339, 348)], [(415, 308), (446, 317), (478, 326), (490, 354), (480, 382), (446, 392), (414, 388), (411, 345)]]
R_SKORA = gladko(unary_union([
    ksztalt([(214, 170), (206, 250), (180, 340), (190, 480), (225, 640), (222, 790), (380, 815), (520, 770), (600, 700), (574, 560), (545, 420), (532, 300), (536, 200), (540, 160)]),
    szereg([(236, 330), (170, 470), (110, 614), (64, 785), (42, 885), (36, 912)], [52, 62, 44, 40, 35, 26]),
    szereg([(272, 700), (262, 800), (240, 985), (226, 1125), (220, 1205)], [50, 47, 40, 35, 27]), szereg([(374, 700), (375, 820), (376, 1015), (375, 1175), (374, 1268)], [50, 48, 42, 37, 28]),
    szereg([(462, 680), (478, 780), (500, 960), (511, 1105), (516, 1195)], [48, 45, 39, 34, 27]), szereg([(545, 620), (560, 730), (595, 868), (611, 970), (620, 1048)], [44, 41, 34, 30, 24])]).buffer(9).buffer(-9), 5)
NAD = (34.15, 84.0); KAT = math.radians(13); SKR = 19.4/1061
def RK(p):
    """układ ręki -> cm (lewa ręka postaci)."""
    x, y = -(p[0]-372)*SKR, (p[1]-232)*SKR
    c, s = math.cos(KAT), math.sin(KAT)
    return (NAD[0]+x*c+y*s, NAD[1]+x*s-y*c)

def obrys():
    """(ciało, głowa, uszy) w cm."""
    t = K_(symetr(TULOW_L)); r = K_(RAMIE_L).union(pkt(R_SKORA.buffer(7), RK)); r = G_(r, .35)
    c = unary_union([t, r, lustro(r)]); c = c.buffer(.5, 8).buffer(-.5, 8)
    return c, K_(symetr(GLOWA)), [elipsa(s*7.95, 162.4, .95, 2.9, -8*s) for s in (1, -1)]

# ================================================================ szkielet (cm)
def H_TH(i): return 147-(i-1)*2.45        # środek trzonu Th i
def H_L(i): return 117.1-(i-1)*3.45       # środek trzonu L i
# żebro: (połowa szerokości, x i h styku z chrząstką, h przyczepu chrząstki do mostka albo None)
ZEBRA = {1: (6.0, 4.4, 141.0, 141.2), 2: (9.0, 6.0, 136.6, 138.2), 3: (10.9, 7.0, 132.6, 135.4), 4: (12.1, 7.9, 128.9, 132.8), 5: (12.9, 8.8, 125.3, 130.5), 6: (13.4, 9.7, 121.9, 128.7),
         7: (13.7, 10.7, 118.6, 127.7), 8: (13.7, 11.6, 115.8, None), 9: (13.4, 12.0, 113.4, None), 10: (12.8, 11.9, 111.3, None), 11: (11.6, None, None, None), 12: (8.2, None, None, None)}
def zebro(i, przod=False, n=12):
    """Oś żebra lewego w widoku od przodu (z obręczy 3D): część tylna (od kręgosłupa do linii pachowej) albo przednia."""
    a, xf, hf, _ = ZEBRA[i]; H = H_TH(i)+.6
    if i > 10: return [(1.7, H), (3.4, H+.1), (a*.62, H-2.2), (a, H-(6.6 if i == 11 else 4.8))]
    f0, f1 = math.asin(1.7/a), math.pi-math.asin(xf/a); w = []
    for j in range(n+1):
        f = (f0+(math.pi/2-f0)*j/n) if not przod else math.pi/2+(f1-math.pi/2)*j/n
        s = (1-math.cos(f))/(1-math.cos(f1)); h = H+(hf-H)*s**.92
        if not przod: h += .55*math.sin(math.pi*min(1, f/(math.pi/2)*1.0))*(1-f/(math.pi/2))**.5
        w.append((a*math.sin(f), h))
    return w
def chrzastka(i):
    _, xf, hf, hm = ZEBRA[i]
    if i == 1: return [(xf, hf), (2.6, hm)]
    if i < 5: return [(xf, hf), (xf*.55+.8, hf*.45+hm*.55), (1.9, hm)]
    if i < 8: return [(xf, hf), (xf*.72, hf-.5+(hm-hf)*.12), (xf*.45+.5, hf*.5+hm*.5), (1.7, hm)]
    a = ZEBRA[i-1]; return [(xf, hf), (xf*.86, hf+.1), (a[1]*.74, a[2]+.0)]
CZASZKA = [(0, 174.1), (3.3, 173.6), (5.7, 171.8), (7.0, 168.6), (7.0, 165.3), (6.45, 163.2), (6.6, 161.6), (6.35, 159.6), (4.9, 158.1), (3.5, 157.2), (2.9, 156.2), (0, 155.9)]
ZUCHWA = [(5.9, 160.8), (6.45, 159.6), (6.1, 156.5), (4.9, 154.3), (2.6, 152.9), (0, 152.7), (0, 155.6), (2.7, 155.9), (3.9, 156.7), (5.0, 158.4)]
MIEDNICA = [(3.2, 102.6), (4.6, 105.0), (7.0, 106.7), (9.8, 107.1), (12.4, 105.9), (14.2, 103.4), (14.3, 101.0), (13.1, 98.4), (12.0, 97.2), (11.9, 95.4), (11.2, 94.2), (11.7, 92.4), (11.2, 88.8), (8.9, 85.6), (7.6, 83.3), (6.1, 83.4), (4.4, 86.0), (2.2, 87.4), (.5, 88.3),
            (.45, 92.2), (2.4, 93.2), (5.2, 94.6), (6.6, 96.3), (6.2, 98.7), (4.6, 100.4), (3.5, 100.8)]
KRZYZ = [(0, 101.6), (2.4, 101.8), (4.9, 102.2), (5.3, 100.6), (4.1, 97.2), (2.6, 93.8), (1.2, 91.4), (.5, 89.6), (0, 89.2)]
def trzon(h, w, d):
    return K_([(-w, h+d), (0, h+d*.94), (w, h+d), (w*.86, h), (w*1.02, h-d), (0, h-d*1.06), (-w*1.02, h-d), (-w*.86, h)], .15)

KS = {}      # kształty kości lewej strony (cm) do zasłaniania naczyń
def kosciec(P, B, k, op=.62, piszcz=True):
    """Dyskretny szkielet całej postaci. B – przekształcenie cm -> tablica, k – jednostek na cm."""
    def b(g, r, pal='kosc', **kw):
        a = dict(faktura=.16, ziarno=5, plamy=1.1, kontur=1.15, konturop=.8, cien=(1.2, 2, 2.2, .3)); a.update(kw); P.bryla(pkt(g, B), pal, r=r*k, **a)
    ob = lambda g: (g, lustro(g))
    with grupa(P, op):
        # łopatki, żebra od tyłu
        lop = K_([(15.2, 142.2), (12.5, 142.6), (7.6, 143.0), (6.9, 139), (7.6, 131), (8.9, 126.6), (10.4, 128.5), (13.0, 134.5), (15.4, 137.6)])
        for g in ob(lop): b(g, 1.0, wyp=.6)
        for i in range(12, 0, -1):
            for g in ob(S_(zebro(i), .48)): b(g, .42, faktura=0)
        # kręgosłup
        for j, h in enumerate((152.9, 151.3, 149.7)): b(trzon(h, 1.35+.12*j, .62), .6)
        for i in range(1, 13):
            for s in (1, -1): b(S_([(s*1.2, H_TH(i)+.1), (s*3.0, H_TH(i)+.7)], [.5, .5]), .4)
            b(trzon(H_TH(i), 1.35+.055*i, .98), .8)
        for i in range(1, 6):
            for s in (1, -1): b(S_([(s*1.8, H_L(i)+.1), (s*(4.2 if i == 3 else 3.7), H_L(i)+.5)], [.55, .42]), .4)
            b(trzon(H_L(i), 2.15+.1*i, 1.38), 1.0)
        # miednica i kość krzyżowa
        b(K_(symetr(KRZYZ)), 1.6)
        if not P.sucho:
            for i in range(4):
                for s in (1, -1): P.dolek(pkt(elipsa(s*(2.0-.28*i), 99.6-2.3*i, .42, .34), B), .5, 1.6)
        for g0 in ob(K_(MIEDNICA)):
            zn = 1 if g0.centroid.x > 0 else -1
            b(g0, 1.5, wyp=.9)
            P.dolek(pkt(K_([(zn*x, y) for x, y in [(5.6, 104.9), (9.4, 106.0), (12.2, 104.6), (13.0, 101.8), (11.6, 99.2), (8.8, 97.9), (6.7, 99.3), (5.2, 101.8)]]), B), .20, 11)
            P.dolek(pkt(elipsa(zn*5.4, 88.9, 1.75, 2.2, 25*zn), B), .62, 3.2)
        b(K_([(-.5, 92.2), (.5, 92.2), (.55, 88.6), (-.55, 88.6)]), .4, 'chrzastka')
        # kończyna dolna
        udo = G_(unary_union([elipsa(9.2, 91.2, 2.45, 2.45), S_([(9.6, 91), (13.0, 88.4)], [1.7, 1.75]), elipsa(14.1, 89.3, 1.6, 2.2, 20), S_([(13.5, 88), (12.9, 80), (11.4, 66), (10.0, 56.5), (9.4, 52.8)], [2.0, 1.5, 1.4, 1.75, 3.4]),
              elipsa(7.1, 51.0, 2.1, 2.2), elipsa(11.3, 51.0, 2.0, 2.2), elipsa(11.2, 84.6, .9, 1.2)]), .5)
        pisz = G_(unary_union([S_([(9.1, 46.9), (8.9, 44.5), (8.6, 38), (8.4, 24), (8.4, 12), (8.3, 8.8)], [3.3, 2.7, 1.7, 1.3, 1.45, 2.2]), elipsa(7.0, 47.2, 2.1, 1.0), elipsa(11.2, 47.2, 2.1, 1.0), elipsa(6.5, 7.7, .85, 1.5)]), .4)
        strz = S_([(12.8, 45.6), (12.6, 42.5), (12.2, 28), (11.35, 12.5), (11.1, 6.4)], [1.1, .72, .62, .68, 1.0])
        KS.update(udo=udo, pisz=pisz, strz=strz, rzepka=elipsa(9.2, 51.2, 2.1, 2.25))
        for z in (1, -1):
            q = (lambda g: g) if z == 1 else lustro
            b(q(udo), 1.6); b(q(strz), .7); b(q(pisz), 1.5); b(q(elipsa(9.2, 51.2, 2.1, 2.25)), 1.7, cien=(1.5, 2.5, 3, .4))
            b(q(G_(unary_union([elipsa(8.7, 6.0, 2.5, 1.7), elipsa(8.4, 4.2, 2.6, 1.3)]), .3)), 1.2)
            for (x0, y0), (x1, y1), (x2, y2), r in (((6.9, 3.7), (6.0, 1.3), (5.9, -.9), .72), ((8.1, 3.8), (7.9, 1.0), (7.9, -1.2), .5), ((9.2, 3.8), (9.6, 1.1), (9.7, -.95), .48), ((10.1, 3.9), (11.2, 1.4), (11.35, -.5), .46), ((10.9, 4.1), (12.5, 2.0), (12.8, .1), .46)):
                b(q(S_([(x0, y0), ((x0+x1)/2, (y0+y1)/2), (x1, y1)], [r*1.1, r*.75, r*1.1])), r, faktura=0); b(q(S_([(x1, y1-.3), (x2, y2)], [r*.95, r*.7])), r, faktura=0)
        # kończyna górna
        kr = G_(unary_union([elipsa(16.9, 140.0, 2.3, 2.35), elipsa(18.9, 139.2, 1.35, 1.9, 10), S_([(18.2, 138.5), (19.2, 133), (21.8, 122), (24.2, 112.6), (25.0, 109.3)], [2.0, 1.3, 1.05, 1.3, 2.6]), elipsa(22.6, 109.6, 1.0, 1.1)]), .4)
        ux, uy = 8.95/25.5, -23.9/25.5; nx, ny = -uy, ux; E0 = (25.2, 107.6)
        prz = lambda t, w: (E0[0]+ux*25.5*t+nx*w, E0[1]+uy*25.5*t+ny*w)
        prm = S_([prz(.0, 1.75), prz(.06, 1.5), prz(.18, .9), prz(.5, 1.5), prz(.85, 1.35), prz(.985, 1.15)], [1.15, .85, .75, .72, .95, 1.65])
        lok = S_([prz(-.04, -1.0), prz(.05, -.9), prz(.2, -1.1), prz(.6, -1.15), prz(.9, -1.5), prz(.975, -1.7)], [1.5, 1.35, .85, .62, .55, .85])
        reka = [(S_([RK((a[0]+(b_[0]-a[0])*t, a[1]+(b_[1]-a[1])*t)) for t in (0, .5, 1)], [.42*s, .27*s, .42*s], .12), .35) for i in range(1, 6) for (a, b_), s in [(R_SR[i], 1.12)]+[(q, 1-.12*j) for j, q in enumerate(R_PAL[i])]]
        nadg = [pkt(affinity.scale(ksztalt(q, 6), 1.04, 1.04), RK) for q in R_NADG]
        oboj = S_([(1.6, 142.1), (5.5, 143.2), (10.5, 144.6), (15, 144.4), (18.6, 143.1)], [1.15, .82, .68, .74, 1.0])
        KS.update(kr=kr, lok=lok, prm=prm, oboj=oboj)
        for z in (1, -1):
            q = (lambda g: g) if z == 1 else lustro
            b(q(kr), 1.4); b(q(lok), .8); b(q(prm), .8)
            for g in nadg: b(q(g), .5, faktura=0, kontur=.9)
            for g, r in reka: b(q(g), r, faktura=0, kontur=.9)
        # klatka z przodu: żebra, chrząstki, mostek, obojczyki
        for i in range(10, 0, -1):
            for g in ob(S_(chrzastka(i), .52 if i < 8 else .42)): b(g, .45, 'chrzastka', faktura=0)
            for g in ob(S_(zebro(i, True), .56)): b(g, .5, faktura=0)
        b(G_(unary_union([K_([(-3.0, 142.4), (-1.5, 143.1), (0, 142.7), (1.5, 143.1), (3.0, 142.4), (2.6, 140.6), (1.7, 138.4), (-1.7, 138.4), (-2.6, 140.6)]), K_([(-1.5, 138.2), (1.5, 138.2), (1.75, 134), (2.05, 130.4), (1.2, 127.6), (-1.2, 127.6), (-2.05, 130.4), (-1.75, 134)]),
             S_([(0, 127.8), (0, 125.6), (.15, 124.4)], [.9, .7, .35])]), .15), .9)
        for g in ob(oboj): b(g, .85, cien=(1.5, 2.6, 3, .4))

MOZG = [(.18, 165.2), (.2, 168.5), (.25, 173.5), (1.9, 173.8), (4.0, 172.8), (5.8, 170.6), (6.6, 167.9), (6.4, 165.6), (5.4, 164.4), (3.6, 164.5), (1.7, 164.6)]
def mozgowie(P, B, k, op=.8):
    """Półkule mózgu od przodu, z zakrętami."""
    with grupa(P, op):
        for s in (1, -1):
            g = K_([(s*x, y) for x, y in MOZG]); P.bryla(pkt(g, B), ('#a97a70', '#e6c3b6', '#fdeee4', '#7b4f47'), r=2.3*k, kontur=1.2, cien=(1.5, 2.5, 3, .3))
            rnd = random.Random(11)
            for q in ([(1.0, 172.6), (1.5, 170.6), (1.1, 168.6), (1.6, 166.8), (1.2, 165.6)], [(2.4, 172.8), (2.9, 171), (2.4, 169.2), (3.0, 167.3), (2.6, 165.4)], [(4.0, 172.1), (4.2, 170.2), (3.8, 168.6), (4.4, 167.0), (4.0, 165.4)],
                      [(5.4, 170.2), (5.2, 168.6), (5.8, 167.2), (5.3, 165.6)], [(1.5, 170.6), (2.0, 170.1)], [(2.9, 171), (3.5, 170.5)], [(3.0, 167.3), (3.5, 167.1)], [(1.1, 168.6), (.5, 168.2)], [(4.3, 166.8), (4.8, 166.4)], [(2.4, 169.2), (1.9, 168.7)]):
                P.kreska([B((s*x, y)) for x, y in q], '#8d5a52', 2.1, .55); P.kreska([(B((s*x, y))[0]+1.2, B((s*x, y))[1]+1.2) for x, y in q], '#fff4ea', 1.4, .5)

def narzady(P, B, k, op=.5):
    """Zarys głównych narządów klatki i brzucha (przejrzysty)."""
    def b(q, pal, r, **kw):
        a = dict(faktura=.12, ziarno=5, plamy=1, kontur=1.3, konturop=.85, cien=(1.5, 3, 3, .22)); a.update(kw); P.bryla(pkt(q, B), pal, r=r*k, **a)
    with grupa(P, op):
        PL = ('#b07f7c', '#e9c4bd', '#fcebe4', '#875650')
        b(K_([(-3.4, 146.4), (-5.6, 145.4), (-8.6, 141), (-11.0, 134), (-12.3, 126), (-12.6, 119.6), (-9.8, 120.8), (-6.4, 122.6), (-3.0, 124.0), (-2.4, 130), (-1.6, 137), (-1.7, 142)]), PL, 3.6)
        b(K_([(3.4, 146.4), (5.6, 145.4), (8.6, 141), (11.0, 134), (12.3, 126), (12.6, 119.2), (10.2, 120.4), (8.9, 122.4), (9.0, 125.2), (6.6, 128.2), (4.3, 131.5), (2.6, 134.6), (1.8, 138.5), (1.9, 142.5)]), PL, 3.6)
        for q in ([(-12.4, 128), (-8.6, 129.4), (-2.6, 131.6)], [(-11.8, 131.4), (-8.4, 126.6), (-5.6, 122.6)], [(5.2, 137.6), (8.4, 131.6), (10.8, 120.6)]): P.kreska([B(p) for p in q], '#8a5650', 1.4, .6)
        NE = ('#7c3f35', '#c08473', '#e9bfae', '#5b2a23')
        for s, dh in ((1, .6), (-1, -.6)):
            b(K_([(s*4.0, 113.0+dh), (s*4.6, 115.6+dh), (s*6.4, 116.6+dh), (s*8.1, 115.0+dh), (s*8.9, 111.6+dh), (s*8.6, 108.0+dh), (s*7.2, 106.0+dh), (s*5.6, 106.8+dh), (s*5.2, 109.4+dh), (s*4.6, 111.2+dh)]), NE, 1.9)
        # jelito grube (rama okrężnicy)
        JE = ('#a97a66', '#e2bda8', '#f9e4d6', '#7f5443')
        osj = [(-9.6, 98.4), (-10.4, 102), (-10.6, 106), (-10.0, 109.6), (-7.0, 108.8), (-2.5, 106.4), (2.5, 106.8), (7.5, 110.0), (10.4, 113.0), (11.2, 109), (11.0, 103), (10.4, 98.4), (7.6, 96.2), (4.6, 97.6), (2.0, 97.4), (.4, 95.4), (.1, 92.8)]
        c = krzywa(osj, .25); sL = dlugosci(c); b(pas(c, [1.32+.26*abs(math.sin(v*1.35)) if v < sL[-1]*.78 else 1.15 for v in sL]), JE, 1.3)
        # wątroba, żołądek, śledziona, pęcherz
        b(K_([(10.6, 118.4), (12.6, 119.6), (13.2, 116.4), (12.0, 113.4), (10.4, 113.6), (9.8, 116)]), ('#6b3440', '#a96a72', '#d9a9a8', '#4c222b'), 1.4)
        b(K_([(1.3, 122.6), (2.8, 121.6), (4.0, 122.9), (6.6, 124.0), (8.8, 122.6), (9.2, 119.0), (8.0, 115.4), (5.2, 112.4), (1.8, 111.2), (-1.4, 112.4), (-1.5, 114.2), (1.6, 114.2), (3.2, 116.4), (2.6, 119.4)]), ('#a5695b', '#e0ab99', '#f9dccd', '#7c463b'), 2.4)
        b(K_([(-12.6, 119.0), (-11.4, 122.0), (-8.2, 123.9), (-4.2, 123.4), (0, 121.8), (4.4, 121.4), (6.0, 120.2), (3.4, 117.6), (-.6, 115.6), (-4.6, 113.4), (-8.6, 110.8), (-11.6, 109.4), (-12.8, 112.4)]), ('#6d332b', '#ad6a5b', '#dca795', '#4d211b'), 2.6)
        P.kreska([B(p) for p in [(-.8, 121.8), (-1.2, 118.8), (-1.6, 115.4)]], '#5a261f', 1.5, .5)
