"""Wspólne pędzle zlecenia T6 (jama brzuszna): nerka, nadnercze, trzustka, jelita, wątroba – malowane w stylu atlasu."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T1_wspolne import *
P_NERKA = ('#74332a', '#b06353', '#e2a794', '#4a1f19')
P_NADN = ('#a9772f', '#dfb46a', '#fae6b4', '#775220')
P_MOCZ = ('#b08f63', '#ecd9b3', '#fff8e6', '#86683c')
P_TRZ = ('#b3803f', '#e8bf80', '#fbe5ba', '#83592a')
P_DWUN = ('#a8705c', '#e3ae98', '#fadfd0', '#7b4838')
P_JCI = ('#b27668', '#eab9a8', '#fde4d8', '#86503f')
P_JGR = ('#a5785f', '#dfb99f', '#f8e2cf', '#7a5240')
P_ZOL = ('#a5695b', '#e0ab99', '#f9dccd', '#7c463b')
P_WATR = ('#6d332b', '#ad6a5b', '#dca795', '#4d211b')
P_SLED = ('#5f3040', '#9d6475', '#d3a3ae', '#42202c')
P_ZOLC = ('#4f6b34', '#8fae63', '#d3e3a8', '#3a5126')
P_TLUSZCZ = ('#cfae69', '#f1dea9', '#fdf5da', '#a07f42')
P_CHRZ = ('#8ea3a3', '#cfdcd8', '#f5fbf8', '#5c7173')

def wzdluz(q, d):
    """Linia równoległa do q odsunięta o d (w prawo od kierunku)."""
    out = []
    for j, p in enumerate(q):
        a, b = q[max(0, j-1)], q[min(len(q)-1, j+1)]; l = math.dist(a, b) or 1; out.append((p[0]-(b[1]-a[1])/l*d, p[1]+(b[0]-a[0])/l*d))
    return out

def zrazy(P, g, paleta=P_TRZ, r=16, gest=11, seed=3, cien=(4, 7, 8, .34), kontur=1.5, op=1.0, poduszki=True):
    """Gruczoł zrazikowaty (trzustka): bryła + drobne poduszeczki zrazików."""
    P.bryla(g, paleta, r=r, plamy=1.0, cien=cien, kontur=kontur, op=op)
    if P.sucho or not poduszki: return
    rnd = random.Random(seed); x0, y0, x1, y1 = g.bounds; y = y0; w = 0; wew = g.buffer(-gest*.35)
    while y < y1:
        x = x0+(gest*.5 if w % 2 else 0)
        while x < x1:
            q = Point(x+rnd.uniform(-2.4, 2.4), y+rnd.uniform(-2.4, 2.4))
            if wew.contains(q):
                e = affinity.rotate(affinity.scale(q.buffer(1, 8), gest*rnd.uniform(.44, .60), gest*rnd.uniform(.36, .5)), rnd.uniform(-40, 40)).intersection(g)
                P.bryla(e, paleta, r=gest*.34, kontur=.8, konturop=.30, op=.62*op, wyp=.9, swiatlo=.8)
            x += gest*.92
        y += gest*.78; w += 1

def nerka(P, T, sx, sy, zn, kat=0., K=None, cien=(6, 10, 10, .38)):
    """Nerka: T – cm->tablica, środek (sx, sy) cm, zn=+1 lewa / -1 prawa (wnęka ku linii pośrodkowej)."""
    q = [(-.2, 5.5), (1.5, 5.0), (2.5, 3.2), (2.85, .6), (2.6, -2.4), (1.4, -4.8), (-.4, -5.4), (-1.9, -4.5), (-2.35, -2.9), (-1.55, -1.5), (-1.25, 0), (-1.6, 1.5), (-2.4, 2.7), (-2.1, 4.4)]
    c, s = math.cos(math.radians(kat)), math.sin(math.radians(kat))
    def f(p): x, y = p[0]*c-p[1]*s, p[0]*s+p[1]*c; return (sx+zn*x, sy+y)
    g = pkt(K_([f(p) for p in q]), T); k = math.dist(T((0, 0)), T((1, 0)))
    # zatoka z tłuszczem i miedniczka
    P.bryla(g, P_NERKA, r=1.9*k, plamy=1.3, faktura=.12, ziarno=10, kontur=1.8, cien=cien)
    zat = pkt(K_([f(p) for p in [(-1.62, 1.75), (-.75, 1.35), (-.3, .1), (-.7, -1.3), (-1.6, -1.8), (-1.75, -.4)]]), T)
    P.dolek(zat, .75, 5, '#3f1712'); P.bryla(zat.buffer(-2.5), P_TLUSZCZ, r=8, wyp=.7, op=.92, kontur=.8, konturop=.4, faktura=.6, ziarno=5)
    return g, f

def moczowod(P, T, f, dalej, zn):
    """Miedniczka i moczowód; dalej – punkty cm."""
    a = f((-.75, -.35)); b = f((-1.7, -.75)); q = [f((-.35, .75)), a]
    for z in ((-.3, .95), (-.2, -.2), (-.45, -1.25)): P.bryla(pkt(S_([f(z), a], [.32, .5]), T), P_MOCZ, r=9, kontur=1.1)
    g = pkt(S_([a, b]+dalej, [.62, .42, .24]+[.21]*(len(dalej)-1)), T)
    P.bryla(g, P_MOCZ, r=7, kontur=1.2, cien=(3, 5, 4, .34)); return g

def okreznica(P, pts, R, paleta=P_JGR, dl=1.42, tasma=.22, cien=(5, 9, 9, .36), faza=0., krok=3.0, op=1.0):
    """Jelito grube wzdłuż osi pts (jedn. tablicy): wypuklenia (haustra), fałdy półksiężycowate, taśma. Zwraca kształt."""
    c = krzywa(pts, krok); s = dlugosci(c); lam = R*dl
    r = [R*(.79+.30*abs(math.sin(math.pi*(v/lam+faza)))**.62) for v in s]; g = pas(c, r).buffer(1.2).buffer(-1.2)
    P.bryla(g, paleta, r=R*.86, plamy=1.1, kontur=1.6, cien=cien, op=op)
    if P.sucho: return g
    j = 0
    while (j+.5-faza)*lam < s[-1]:                       # światło na wypukleniach
        v = (j+.5-faza)*lam; j += 1
        if v < 0: continue
        i = min(range(len(c)), key=lambda q: abs(s[q]-v)); a, b = c[max(0, i-2)], c[min(len(c)-1, i+2)]; l = math.dist(a, b) or 1; nx, ny = -(b[1]-a[1])/l, (b[0]-a[0])/l
        for w in (-.52, .60):
            e = Point(c[i][0]+nx*R*w-R*.10, c[i][1]+ny*R*w-R*.12).buffer(1, 12); P.plama(affinity.rotate(affinity.scale(e, lam*.24, R*.17), math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])), origin=e.centroid).intersection(g), paleta[2], .50, 4.0)
    j = 1
    while (j-faza)*lam < s[-1]-R*.4:
        v = (j-faza)*lam; j += 1
        if v < R*.4: continue
        i = min(range(len(c)), key=lambda q: abs(s[q]-v)); a, b = c[max(0, i-2)], c[min(len(c)-1, i+2)]; l = math.dist(a, b) or 1; ux, uy = (b[0]-a[0])/l, (b[1]-a[1])/l
        for lo, hi in ((-1.0, tasma-.16), (tasma+.12, 1.0)):
            q = [(c[i][0]-uy*R*w*.9+ux*R*.13*(1-w*w)*(1 if j % 2 else -1), c[i][1]+ux*R*w*.9+uy*R*.13*(1-w*w)*(1 if j % 2 else -1)) for w in np.linspace(lo, hi, 5)]
            z = pas(krzywa(q, 2), [R*.10]*len(krzywa(q, 2))).intersection(g); P.plama(z.buffer(R*.09).intersection(g), paleta[0], .62, 3.4); P.kreska(q, paleta[3], 1.8, .42)
    t = [(p[0]-(c[min(len(c)-1, i+1)][1]-c[max(0, i-1)][1])/(math.dist(c[min(len(c)-1, i+1)], c[max(0, i-1)]) or 1)*R*tasma, p[1]+(c[min(len(c)-1, i+1)][0]-c[max(0, i-1)][0])/(math.dist(c[min(len(c)-1, i+1)], c[max(0, i-1)]) or 1)*R*tasma) for i, p in enumerate(c)]
    P.bryla(pas(t[2:-2:2], [R*.095]*len(t[2:-2:2])), ('#b9917a', '#f0d6c2', '#fff3e6', '#94705c'), r=R*.12, wyp=.7, kontur=.8, konturop=.4, op=.85)
    return g

def cienkie(P, c, r, paleta=P_JCI, cien=(5, 8, 8, .34), faldy=9., seed=2):
    """Jelito cienkie wzdłuż gotowej osi c (gęsto próbkowanej) o promieniach r (lista)."""
    g = pas(c, r); rnd = random.Random(seed); wl = []; s = dlugosci(c); v = 4
    while v < s[-1]-4:
        i = min(len(c)-2, max(1, next(q for q in range(len(s)) if s[q] >= v))); a, b = c[i-1], c[i+1]; l = math.dist(a, b) or 1; nx, ny = -(b[1]-a[1])/l, (b[0]-a[0])/l; R = r[i]; o, d = rnd.uniform(-.5, .3), rnd.uniform(.4, .8)
        wl.append([(c[i][0]+nx*R*w+ny*R*.10*(1-w*w), c[i][1]+ny*R*w-nx*R*.10*(1-w*w)) for w in (o-d, o, o+d)]); v += faldy*rnd.uniform(.35, .75)
    P.bryla(g, paleta, r=max(r)*.86, wlokna=wl, w_moc=.42, plamy=1.1, kontur=1.6, cien=cien); return g

def krezka(P, g, wl=None, op=.9, cien=None, wtop=None, paleta=('#c9a078', '#f1dcbc', '#fdf3e0', '#b58d66')):
    """Krezka: cienka, lekko podbarwiona tłuszczem błona."""
    P.bryla(g, paleta, r=26, wyp=.35, faktura=.5, ziarno=12, plamy=1.6, kontur=.9, konturop=.4, op=op, wlokna=wl, w_moc=.45, cien=cien, wtop=wtop)
