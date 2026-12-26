"""Wspólne kształty i pędzle zlecenia T5 (pacha, ramie, przedramie, reka). Wymiary w cm, kończyna górna LEWA od przodu:
x dodatnie = bocznie (na rysunku w prawo), y w dół. Układ ramienia: (0, 0) = środek głowy kości ramiennej, łokieć y≈32.5, nadgarstek y≈57.5.
Widok od tyłu powstaje przez odbicie współrzędnych (funkcja uklad(..., lustro=True)) i jest malowany od nowa – światło zawsze z lewej-góry."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
from shapely import transform as _tr
import atlaslib as _al

def uklad(x0, y0, u, kat=0., lustro=False, xc=0., yc=0.):
    """cm -> tablica. (x0, y0) na tablicy odpowiada (xc, yc) w cm; u = jednostek na cm; kat = odwiedzenie (stopnie, dół idzie bocznie)."""
    c, s = math.cos(math.radians(kat)), math.sin(math.radians(kat)); z = -1 if lustro else 1
    def T(p):
        x, y = p[0]-xc, p[1]-yc
        return (x0+z*u*(x*c+y*s), y0+u*(-x*s+y*c))
    T.u = u; T.lustro = lustro
    return T
def m(T, pts): return [T(p) for p in pts]
def gt(T, g): return _tr(g, lambda q: np.array([T(p) for p in q]))

# ------------------------------------------------ pędzle
MIES = ('#7a3631', '#c98577', '#f0c4b3', '#5a2725')
MIES_G = ('#7f4540', '#bf8479', '#e2b5a6', '#5e302d')        # głębsza warstwa: spokojniejsza
CIECIE = ('#8a3f3a', '#cf7f74', '#eab0a2', '#5a2725')
SCIEG = ('#a4987d', '#e6dfc9', '#fffef5', '#74684d')

def _wlokna(a, b, n, seed, N):
    rnd = random.Random(seed); wl = []
    for i in range(n*6):
        q = rnd.random(); s0 = rnd.uniform(-.1, .75); s1 = min(1, s0+rnd.uniform(.25, .7)); s0 = max(0, s0)
        i0, i1 = int(s0*(N-1)), max(int(s0*(N-1))+2, int(s1*(N-1)))
        wl.append([tuple(a[j]*(1-q)+b[j]*q) for j in range(i0, min(N, i1+1))])
    return wl

def _rs(c, N):
    s = dlugosci(c); t = np.linspace(0, s[-1], N)
    return np.stack([np.interp(t, s, [p[0] for p in c]), np.interp(t, s, [p[1] for p in c])], 1)

def objetosc(P, g, sz, moc=.30, ciemny='#4c1c1a', jasny='#ffe3d3'):
    """Szeroki, miękki światłocień na już namalowanym kształcie: brzusiec robi się pełny (światło z lewej-góry)."""
    if P.sucho or g.is_empty: return
    ok = P._okno(g, sz*2); M = P.maska(g, ok); d = sz*.62
    a = rozmyj(P.maska(affinity.translate(g, -d*.62, -d*.78), ok), sz*.42*P.sk); b = rozmyj(P.maska(affinity.translate(g, d*.62, d*.78), ok), sz*.42*P.sk)
    fr = P.im[ok[1]:ok[3], ok[0]:ok[2]]
    c = (M*np.clip(1-a, 0, 1)*moc)[..., None]; fr[:] = fr*(1-c)+fr*_al._hex(ciemny)*c*1.15
    c = (M*np.clip(1-b, 0, 1)*moc*.55)[..., None]; fr[:] = fr*(1-c)+_al._hex(jasny)*c

def mies(P, L, R, T=None, sc=(0, 0), n=26, zaok=4., pal=MIES, r=None, w=.9, op=1., cien=(4, 6, 6, .28), pasma=0, wyp=1., kontur=1.1, wtop=None, g=None, plamy=.8, w_sc=.55, obj=.30):
    """Mięsień między krawędziami L i R (od przyczepu do przyczepu, w cm). zaok – promień zaokrąglenia rogów (naturalne końce);
    sc – część długości przechodząca w ścięgno na początku / końcu; pasma – liczba bruzd dzielących pęczki. Zwraca kształt."""
    if T: L, R = m(T, L), m(T, R)
    N = 70; a, b = _rs(krzywa(L), N), _rs(krzywa(R), N)
    if g is None:
        g = Polygon([tuple(p) for p in a]+[tuple(p) for p in b[::-1]]).buffer(0)
        g2 = g.buffer(-zaok, 10).buffer(zaok, 10) if zaok else g          # zaokrągla tylko wypukłe rogi
        g = g2 if not g2.is_empty else g
        g = g.buffer(2, 8).buffer(-2, 8)
    if g.is_empty: return g
    seed = int(abs(a[0][0]*7+b[-1][1]*3)); wl = _wlokna(a, b, n, seed, N)
    szer = float(np.median(np.linalg.norm(a-b, axis=1))); r = r or max(3, szer*.42)
    P.bryla(g, pal, r=r, wlokna=wl, w_moc=w, op=op, cien=cien, wyp=wyp, wtop=wtop, kontur=kontur, plamy=plamy)
    if pasma:
        rnd = random.Random(seed+1)
        for i in range(1, pasma):
            q = i/pasma+rnd.uniform(-.04, .04); i0, i1 = int(N*rnd.uniform(.02, .12)), int(N*rnd.uniform(.88, .98))
            P.kreska([tuple(a[j]*(1-q)+b[j]*q) for j in range(i0, i1, 6)], pal[3], 1.6, .42*op)
    for f, zn in ((sc[0], 0), (sc[1], 1)):
        if f <= 0: continue
        j = int((1-f)*(N-1)) if zn else int(f*(N-1))
        # ząbkowane przejście włókien w ścięgno
        rnd = random.Random(seed+5); K = 7; gr = []
        for i in range(K+1):
            q = i/K; dj = rnd.uniform(-.045, .045)*N*(1 if .05 < q < .95 else 0)+(math.sin(q*math.pi)*(.05 if zn else -.05)*N)
            jj = int(min(N-1, max(0, j+dj))); gr.append(tuple(a[jj]*(1-q)+b[jj]*q))
        kr = [tuple(p) for p in (a[:j+1] if zn else a[j:][::-1])]; kr2 = [tuple(p) for p in (b[:j+1] if zn else b[j:][::-1])]
        daleko = Polygon(kr+gr+kr2[::-1]).buffer(1.5)
        P.bryla(g, SCIEG, r=r*.9, wlokna=wl, w_moc=w*w_sc, op=op, wyp=wyp, wtop=(daleko, max(1.6, szer*.09)), kontur=kontur)
    if obj: objetosc(P, g, max(6, szer*.5), obj)
    return g

def brzusiec(P, os_, szer, T=None, **kw):
    """Mięsień wrzecionowaty: oś (cm) i połowy szerokości (cm) w punktach osi; końce same się zwężają i zaokrąglają."""
    u = T.u if T else 1.; q = m(T, os_) if T else os_; h = [s*u for s in szer]
    c = krzywa(q, 4.); s = dlugosci(c)
    kn = [s[min(range(len(c)), key=lambda i: math.dist(c[i], p[:2]))] for p in q]; kn[0], kn[-1] = 0, s[-1]
    rr = np.interp(s, kn, h)
    if len(rr) > 8: rr = np.convolve(np.pad(rr, 4, mode='edge'), np.ones(9)/9, 'valid')
    L, R = [], []
    for i in range(len(c)):
        a, b = c[max(0, i-1)], c[min(len(c)-1, i+1)]; l = math.dist(a, b) or 1; nx, ny = -(b[1]-a[1])/l, (b[0]-a[0])/l
        L.append((c[i][0]-nx*rr[i], c[i][1]-ny*rr[i])); R.append((c[i][0]+nx*rr[i], c[i][1]+ny*rr[i]))
    g = gladko(pas(c, rr), 1.5)
    st = max(1, len(L)//26)
    kw.setdefault('r', max(3, float(np.median(rr))*.86))
    return mies(P, L[::st]+[L[-1]], R[::st]+[R[-1]], None, g=g, **kw)

def ciecie(P, a, b, gr, T=None, pal=CIECIE):
    """Przecięty poprzecznie mięsień (kikut): powierzchnia cięcia między a i b, grubość gr (cm)."""
    u = T.u if T else 1.
    if T: a, b = T(a), T(b)
    L = math.dist(a, b); q = affinity.scale(Point(0, 0).buffer(1, 32), L/2, gr*u)
    q = affinity.translate(affinity.rotate(q, math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])), origin=(0, 0)), (a[0]+b[0])/2, (a[1]+b[1])/2)
    P.bryla(q, pal, r=max(2, gr*u*.6), wyp=.45, faktura=1.1, ziarno=3.4, kontur=1.2, plamy=1.5); return q

def sciegno(P, os_, szer, T=None, op=1., cien=(2, 3.5, 4, .28), r=None, w=.7, pal=SCIEG, kontur=1.1):
    """Ścięgno / powrózek: oś i połowy szerokości w cm."""
    u = T.u if T else 1.; q = m(T, os_) if T else os_; h = [s*u for s in (szer if isinstance(szer, (list, tuple)) else [szer]*len(os_))]
    g = szereg(q, h, 3.); c = krzywa(q, 8.); w0 = max(h); wl = []
    for j in np.linspace(-.8, .8, 6):
        ln = []
        for i in range(len(c)):
            a, b = c[max(0, i-1)], c[min(len(c)-1, i+1)]; l = math.dist(a, b) or 1; ln.append((c[i][0]-(b[1]-a[1])/l*j*w0, c[i][1]+(b[0]-a[0])/l*j*w0))
        wl.append(ln)
    P.bryla(g, pal, r=r or max(1.5, float(np.median(h))*.9), op=op, cien=cien, kontur=kontur, wlokna=wl, w_moc=w); return g

def kosc(P, g, T=None, r=12, **kw):
    u = (T.u if T else 30)/30
    if T: g = gt(T, g)
    a = dict(faktura=.32, ziarno=9, plamy=1.2, kontur=1.6, cien=(3.5, 5, 5, .34)); a.update(kw)
    P.bryla(g, 'kosc', r=r*u, **a); return g

def nerw(P, os_, szer, T, op=.95):
    return sciegno(P, os_, szer, T, op=op, pal=('#a88a3f', '#ead58a', '#fdf4c8', '#7a6428'), cien=(1.5, 2.5, 3, .25), w=.8)

class Tlo:
    """Zapamiętuje czyste tło płótna, żeby część rysunku mogła miękko w nim zniknąć."""
    def __init__(self, P): self.P = P; self.t0 = None if P.sucho else P.im.copy()
    def znikaj(self, g, rozm):
        P = self.P
        if P.sucho: return
        ok = (0, 0, P.W, P.H); al = rozmyj(P.maska(g, ok), rozm*P.sk)[..., None]
        P.im[:] = P.im*(1-al)+self.t0*al

# ------------------------------------------------ kości (cm, układ ramienia, przód)
RAMIENNA = [(1.3, -1.8), (2.05, -1.35), (2.5, -.4), (2.6, .7), (2.35, 1.9), (1.95, 3.0), (1.55, 4.6), (1.32, 7), (1.38, 11), (1.62, 14), (1.3, 17.5), (1.2, 21), (1.45, 24.5), (2.15, 27.3),
            (3.0, 29.2), (3.15, 30.3), (2.65, 31.2), (2.3, 32.0), (1.55, 32.65), (.75, 32.5), (.25, 31.9), (-.35, 32.3), (-1.35, 32.95), (-2.15, 32.4), (-2.45, 31.3), (-3.4, 31.0),
            (-4.1, 30.3), (-3.85, 29.3), (-2.7, 27.9), (-1.75, 25.4), (-1.25, 21.5), (-1.12, 16), (-1.2, 10), (-1.35, 6), (-1.65, 4.3), (-2.3, 3.0), (-3.05, 1.6), (-3.25, 0), (-2.8, -1.45), (-1.7, -2.3), (-.45, -2.6), (.5, -2.3)]
PROMIENIOWA = [(1.2, 32.95), (2.35, 33.0), (2.45, 33.75), (2.1, 34.3), (1.95, 35.2), (2.15, 36.6), (2.55, 40), (2.85, 44), (2.95, 48), (2.95, 52), (3.15, 54.8), (3.5, 56.6), (3.45, 57.6), (2.9, 57.45),
               (1.9, 57.0), (.75, 56.85), (.35, 56.3), (.55, 55.2), (1.05, 53), (1.5, 50), (1.6, 46), (1.35, 42), (.95, 38.6), (.4, 36.9), (.35, 35.8), (.9, 34.9), (.95, 34.2), (.62, 33.7), (.7, 33.05)]
LOKCIOWA = [(-.1, 33.0), (.35, 33.6), (.5, 34.5), (.1, 35.6), (-.35, 37.5), (-.55, 42), (-.6, 48), (-.62, 53), (-.55, 55.2), (-.42, 56.0), (-.85, 56.65), (-1.6, 56.6), (-2.1, 57.2), (-2.35, 56.9),
            (-2.25, 55.9), (-1.85, 54.6), (-1.75, 52), (-1.9, 46), (-2.05, 40), (-2.2, 36.5), (-2.45, 34.8), (-2.35, 33.6), (-1.5, 33.3), (-.8, 33.35)]
# od tyłu łokieć wygląda inaczej: wyrostek łokciowy i dół wyrostka łokciowego
LOKCIOWA_T = [(-.95, 29.9), (-.05, 29.95), (.35, 30.7), (.4, 32.2), (.35, 33.6), (.5, 34.5), (.1, 35.6), (-.35, 37.5), (-.55, 42), (-.6, 48), (-.62, 53), (-.55, 55.2), (-.42, 56.0), (-.85, 56.65), (-1.6, 56.6), (-2.1, 57.3), (-2.4, 56.9),
              (-2.25, 55.9), (-1.85, 54.6), (-1.75, 52), (-1.9, 46), (-2.0, 40), (-2.0, 36.5), (-1.95, 34.0), (-1.75, 32.2), (-1.55, 30.6)]
BLONA = [(.35, 37.4), (.9, 38.6), (1.35, 42), (1.6, 46), (1.5, 50), (1.05, 53), (.6, 55.0), (-.45, 55.0), (-.5, 53), (-.5, 48), (-.45, 42), (-.25, 38)]

def glowa_kosci(P, T, g, y=4.2):
    """Pełniejsza, kulista bliższa nasada kości ramiennej (nakładka z większym promieniem, miękko wtopiona w trzon)."""
    k = T.u/30; g = gt(T, g); dol = Polygon(m(T, [(-9, y), (9, y), (9, 40), (-9, 40)]))
    P.bryla(g, 'kosc', r=50*k, wyp=.8, faktura=.32, ziarno=9, plamy=1., kontur=1.6, wtop=(dol, 24*k))

def kosc_ramienna(P, T, tyl=False, szyjka=True):
    k = T.u/30; g = kosc(P, ksztalt(RAMIENNA, .1), T, 26); glowa_kosci(P, T, ksztalt(RAMIENNA, .1))
    K = lambda pts, sz, op=.4, kol='#7b6040': P.kreska(m(T, pts), kol, sz*k, op)
    if not tyl:
        P.dolek(gt(T, ksztalt([(.45, -1.6), (.95, -1.1), (1.05, .8), (.95, 2.6), (.75, 4.3), (.5, 4.2), (.45, 2.4), (.4, .4)], .1)), .30, 4*k)     # bruzda międzyguzkowa
        if szyjka: K([(-1.0, -2.3), (-1.35, -.9), (-1.6, .8), (-2.1, 2.7)], 2.4, .42)                                                         # szyjka anatomiczna
        P.dolek(gt(T, ksztalt([(-1.4, 30.0), (-.3, 29.7), (.35, 30.2), (.1, 31.0), (-.8, 31.3), (-1.6, 30.9)], .1)), .30, 5*k)                     # dół dziobiasty
        P.dolek(gt(T, ksztalt([(1.0, 30.2), (1.8, 30.1), (2.1, 30.6), (1.6, 31.0), (1.0, 30.8)], .1)), .22, 4*k)
        K([(.25, 31.9), (.35, 31.2), (.15, 30.7)], 1.8, .35); K([(2.3, 31.9), (1.5, 31.3), (.6, 31.4)], 1.6, .3); K([(-2.3, 31.5), (-1.2, 31.4), (-.2, 31.5)], 1.6, .3)
    else:
        K([(-1.2, -2.3), (-1.7, -.8), (-1.9, 1.0), (-2.2, 2.7)], 2.4, .42)
        P.dolek(gt(T, ksztalt([(-1.3, 28.6), (-.4, 28.1), (.55, 28.6), (.7, 29.8), (.2, 30.8), (-1.0, 30.8), (-1.6, 29.8)], .1)), .42, 7*k)      # dół wyrostka łokciowego
        P.dolek(gt(T, ksztalt([(-2.9, 31.0), (-2.5, 30.0), (-2.2, 30.2), (-2.3, 31.6), (-2.6, 31.9)], .1)), .25, 4*k)                             # bruzda n. łokciowego
        P.dolek(gt(T, ksztalt([(-.9, 8.6), (-.2, 9.6), (.8, 12.4), (1.3, 15), (.9, 15.2), (.1, 13.2), (-.7, 10.8)], .1)), .20, 6*k)                 # bruzda n. promieniowego
    return g

def kosci_przedramienia(P, T, tyl=False, blona=True):
    if blona:
        g = gt(T, ksztalt(BLONA, .1)); k = T.u
        P.bryla(g, ('#b3a78a', '#e2dac3', '#f7f2e2', '#857a5c'), r=4, wyp=.35, kontur=.8, cien=None, wlokna=[m(T, [(2.0, y-.5), (.6, y+.5), (-.8, y+1.5)]) for y in np.arange(36, 56, .28)], w_moc=.8)
    a = kosc(P, ksztalt(LOKCIOWA_T if tyl else LOKCIOWA, .1), T, 20); b = kosc(P, ksztalt(PROMIENIOWA, .1), T, 22); k = T.u/30
    K = lambda pts, sz, op=.35: P.kreska(m(T, pts), '#7b6040', sz*k, op)
    K([(.68, 33.75), (1.5, 33.95), (2.4, 33.72)], 1.8, .45)
    if not tyl:
        P.dolek(gt(T, ksztalt([(.45, 36.0), (.85, 35.7), (1.0, 36.4), (.75, 37.2), (.5, 36.9)], .1)), .2, 3*k); K([(-1.6, 34.9), (-1.0, 35.6), (-.9, 36.6)], 2, .35)
    return a, b

def plat(P, przyczep, brzeg_, T=None, fala=2.2, pal=MIES, sc=.3, n=22, r=9, cien=(5, 7, 7, .36), gr=3.2, seed=3, pal_c=CIECIE):
    """Odcięty i odłożony płat mięśnia: przyczep (lista punktów) -> brzeg (lista punktów w tej samej kolejności), brzeg falisty, z pasmem cięcia."""
    if T: przyczep, brzeg_ = m(T, przyczep), m(T, brzeg_)
    rnd = random.Random(seed); c = _rs(krzywa(brzeg_), 40); d = _rs(krzywa(przyczep), 40); fa, fb = rnd.uniform(0, 6), rnd.uniform(0, 6)
    e = []
    for i in range(40):
        l = math.dist(c[i], d[i]) or 1; w = fala*(math.sin(i*.55+fa)+.6*math.sin(i*1.25+fb)); e.append((c[i][0]+(c[i][0]-d[i][0])/l*w, c[i][1]+(c[i][1]-d[i][1])/l*w))
    g = Polygon([tuple(p) for p in d]+e[::-1]).buffer(0); g = gladko(g, 2.5)
    wl = []
    for i in range(n*6):
        q = rnd.uniform(0, 39); j = int(q); s0 = rnd.uniform(-.1, .7); s1 = min(1, s0+rnd.uniform(.3, .7)); s0 = max(0, s0)
        wl.append([(d[j][0]+(e[j][0]-d[j][0])*s, d[j][1]+(e[j][1]-d[j][1])*s) for s in np.linspace(s0, s1, 6)])
    P.bryla(g, pal, r=r, wlokna=wl, w_moc=.9, cien=cien, plamy=.8, kontur=1.2)
    if sc:
        k = Polygon([(d[i][0]+(e[i][0]-d[i][0])*(sc+.05*math.sin(i*.9)), d[i][1]+(e[i][1]-d[i][1])*(sc+.05*math.sin(i*.9))) for i in range(40)]+[(x+(x-d[39-i][0])*.3, y+(y-d[39-i][1])*.3) for i, (x, y) in enumerate(e[::-1])]).buffer(2)
        P.bryla(g, SCIEG, r=r, wlokna=wl, w_moc=.5, wtop=(k, 3.5), kontur=1.2)
    P.bryla(szereg(e[::2]+[e[-1]], gr), pal_c, r=gr, faktura=1., ziarno=3, kontur=1.0, wyp=.6); return g

def kikut(P, os_, szer, T, gr=.42, **kw):
    """Stożkowaty kikut mięśnia: od przyczepu do owalnej powierzchni cięcia."""
    g = brzusiec(P, os_, szer, T, **kw); a, b = os_[-2], os_[-1]; l = math.dist(a, b); nx, ny = -(b[1]-a[1])/l, (b[0]-a[0])/l; w = szer[-1]*1.0
    ux, uy = (b[0]-a[0])/l, (b[1]-a[1])/l; c = (b[0]+ux*szer[-1]*.55, b[1]+uy*szer[-1]*.55)
    ciecie(P, (c[0]-nx*w, c[1]-ny*w), (c[0]+nx*w, c[1]+ny*w), gr, T); return g
