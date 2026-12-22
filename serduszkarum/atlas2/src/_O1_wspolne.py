"""Zlecenie O1: wspólne narzędzia (nos, jama-nosowa-sciany, zatoki-nosa).
Geometria w mm: x = w lewo ciała (na rysunku od przodu w PRAWO), y w dół od dna jamy nosowej, p = do przodu od kolca nosowego tylnego – jak w jama-nosowa.py.
Skóra nosa = bryła 3D (pole odległości) oglądana prostopadle z dowolnej strony; wynik zapamiętany w robocze/O1_pole_*.npz."""
import sys, os, hashlib; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T3_wspolne import *
from atlaslib import _hex, _smo

def _iv(xs, ys):
    xs, ys = np.array(xs, np.float32), np.array(ys, np.float32)
    def f(v):                                    # gładka interpolacja (kosinusowa w węzłach)
        i = np.clip(np.searchsorted(xs, v)-1, 0, len(xs)-2); t = np.clip((v-xs[i])/(xs[i+1]-xs[i]), 0, 1); a = np.gradient(ys, xs)
        h = xs[i+1]-xs[i]; t2, t3 = t*t, t*t*t
        return ((2*t3-3*t2+1)*ys[i]+(t3-2*t2+t)*h*a[i]+(-2*t3+3*t2)*ys[i+1]+(t3-t2)*h*a[i+1]).astype(np.float32)
    return f
_B = _iv([-90, -75, -66, -60, -54, -49, -42, -20, -6, 1, 6, 11, 15, 19, 23, 28], [66.5, 66.6, 66.8, 66, 62, 59.6, 58.8, 60, 62, 65.4, 65.8, 67.4, 69.2, 70, 68.4, 66])
def _su(a, b, k): h = np.clip(k-np.abs(a-b), 0, None)/k; return np.minimum(a, b)-h*h*k*.25
def _sm(a, b, k): return -_su(-a, -b, k)
def _kap(P, a, b, ra, rb):
    a, b = np.array(a, np.float32), np.array(b, np.float32); ab = b-a; t = np.clip(((P-a)@ab)/(ab@ab), 0, 1)
    return np.linalg.norm(P-a-t[:, None]*ab, axis=1)-(ra+(rb-ra)*t)
def _eli(P, c, r, kat=0.):
    q = P-np.array(c, np.float32)
    if kat: s, k = math.sin(kat), math.cos(kat); q = np.stack([q[:, 0]*k+q[:, 2]*s, q[:, 1], -q[:, 0]*s+q[:, 2]*k], 1)
    r = np.array(r, np.float32); k0 = np.linalg.norm(q/r, axis=1); k1 = np.linalg.norm(q/(r*r), axis=1)+1e-6; return k0*(k0-1)/k1

def skora_pole(P):
    """Odległość (mm) od skóry okolicy nosa; symetryczna względem x = 0. P: (N, 3) = (x, y, p)."""
    x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]; Q = np.stack([x, y, z], 1)
    F = _B(y)-x*x/88
    F = F-6.5*np.exp(-((x-18)/8)**2-((y+43)/8.5)**2)+1.6*np.exp(-((x-22)/9)**2-((y+58)/5)**2)
    lin = (x-(18.4+(y+8)*.46)); m = _smo(y, -12, -3)*(1-_smo(y, 14, 34))                  # bruzda nosowo-wargowa
    F = F+m*(2.6*_smo(lin, -1.2, 5)-1.1*np.exp(-(lin/1.7)**2))
    F = F-1.0*np.exp(-(x/2.1)**2)*_smo(y, 0, 4)*(1-_smo(y, 11, 15))+.45*np.exp(-((x-4.4)/1.5)**2)*_smo(y, 1, 5)*(1-_smo(y, 13, 17))
    d = (z-F)*.80
    n = _su(_kap(Q, (0, -46, 55.5), (0, -20.4, 67.6), 5.4, 6.3), _kap(Q, (0, -20.4, 67.6), (0, -9, 75.2), 6.3, 7.6), 3)
    n = _su(n, _kap(Q, (3.4, -40, 53), (7.2, -13, 61.5), 5.6, 8.4), 6)
    n = _su(n, _eli(Q, (2.7, -7.6, 76.3), (6.1, 6.7, 6.8)), 5)                            # wierzchołek
    d = _su(d, n, 6)
    d = _su(d, _eli(Q, (10.9, -6.6, 69.2), (5.7, 7.0, 9.8), .32), 2.6)                      # skrzydło
    de = _eli(Q, (10.9, -6.6, 69.2), (5.7, 7.0, 9.8), .32); d = d+.75*np.exp(-((de-.5)/1.1)**2)*_smo(-y+.35*(70-z), 7.5, 13)*(1-_smo(z, 72, 78))      # rowek skrzydłowy
    d = _su(d, _kap(Q, (0, -2.6, 79), (0, .4, 65), 2.4, 3.3), 2.0)                          # słupek przegrody
    dz = nozdrze_pole(Q)
    d = _sm(d, -dz, 1.0)
    return d
def nozdrze_pole(P): return _eli(np.stack([np.abs(P[:, 0]), P[:, 1], P[:, 2]], 1), (6.6, 0, 71.0), (2.7, 9.5, 6.1), .36)

def pole_skory(x0, x1, y0, y1, obr, k):
    """Widok prostopadły: ekran (u, v) mm z zakresu, obr = macierz 3×3 (kolumny: u, v, ku patrzącemu w układzie x, y, p). Zwraca głębokość, normalne (w układzie ekranu), zacienienie."""
    kl = hashlib.md5((open(os.path.abspath(__file__)).read().split('def pole_skory')[0].split('def _iv')[1]+repr((x0, x1, y0, y1, np.round(obr, 4).tolist(), k))).encode()).hexdigest()[:12]
    pl = A+'/robocze/O1_pole_%s.npz' % kl
    if os.path.exists(pl): q = np.load(pl); return q['g'], q['n'], q['a']
    w, h = int((x1-x0)*k), int((y1-y0)*k); u, v = np.meshgrid(x0+(np.arange(w)+.5)/k, y0+(np.arange(h)+.5)/k)
    U, V, W = (np.array(obr[:, i], np.float32) for i in range(3)); O = np.array([0, -10, 66], np.float32)
    B = (O+u.reshape(-1, 1)*U+v.reshape(-1, 1)*V).astype(np.float32); t = np.full(len(B), 60., np.float32); akt = np.arange(len(B))
    for i in range(90):
        d = skora_pole(B[akt]+t[akt, None]*W); t[akt] -= d*.85; akt = akt[(d > .02) & (t[akt] > -70)]
        if not len(akt): break
    X = B+t[:, None]*W; e = .35; N = np.zeros_like(X)
    for i in range(3):
        E = np.zeros(3, np.float32); E[i] = e; N[:, i] = skora_pole(X+E)-skora_pole(X-E)
    N /= np.linalg.norm(N, axis=1, keepdims=True)+1e-9; a = np.ones(len(X), np.float32)
    for r, m in ((1.2, .30), (3., .16), (6.5, .075)): a -= m/r*1.6*np.clip(r-skora_pole(X+N*r), 0, r)
    g = t.reshape(h, w); n = np.stack([N@U, N@V, N@W], 1).reshape(h, w, 3); a = np.clip(a, 0, 1)*(1-.92*_smo(.9-np.abs(nozdrze_pole(X)), 0, .7)*_smo(-X[:, 1], -1.2, 3.4)); a = a.reshape(h, w); miss = t < -69
    g[miss.reshape(h, w)] = -99
    np.savez(pl, g=g, n=n, a=a); return g, n, a

PRZOD = lambda st=0.: np.array([[1, 0, 0], [0, math.cos(math.radians(st)), math.sin(math.radians(st))], [0, -math.sin(math.radians(st)), math.cos(math.radians(st))]], np.float32)
LEWA = np.array([[0, 0, 1], [0, 1, 0], [-1, 0, 0]], np.float32)            # od strony lewej, nos w lewo
#  od przodu, głowa odchylona o st stopni do tyłu (widać nozdrza); od dołu: st = 90
SKO = ('#cc9a80', '#f0d2bc', '#fdeee2', '#9c7458')

def maluj_skore(P, X, Y, s, zakres, obr, maska=None, k=6., op=1., rum=1., rozm=None, paleta=SKO, wlokna=None, wmoc=.8, kontur=None, cien_gl=True):
    """Maluje skórę: (X, Y) = miejsce punktu ekranu (0, 0) na tablicy, s = jedn./mm, maska = kształt (jedn. tablicy) ograniczający, rozm = miękkość jego brzegu."""
    if P.sucho: return
    x0, x1, y0, y1 = zakres; g, n, a = pole_skory(x0, x1, y0, y1, obr, k); K = P.sk
    X0, Y0 = int((X+x0*s)*K), int((Y+y0*s)*K); W, H = int((x1-x0)*s*K), int((y1-y0)*s*K)
    R = lambda q: np.asarray(Image.fromarray(q.astype(np.float32)).resize((W, H), Image.BICUBIC), np.float32)
    nx, ny, nz = (R(n[..., i]) for i in range(3)); ao = R(a)
    if cien_gl:
        gg = np.where(g < -90, np.median(g[g > -90]) if (g > -90).any() else 0, g); q = lambda r: np.clip(rozmyj(gg, r*k)-gg-.12*r, 0, 6); ao = ao*(1-R(np.clip(q(1.1)*.16+q(3)*.10, 0, .42)))
    jest = R((g > -90).astype(np.float32))
    wl = None
    if wlokna:
        im = Image.new('F', (W, H), 0.); dr = ImageDraw.Draw(im); rnd = random.Random(5)
        for ln in wlokna: dr.line([(x*K-X0, y*K-Y0) for x, y in ln], fill=rnd.uniform(-1, 1), width=max(1, int(round(rnd.uniform(.7, 2.2)*K*.6))), joint='curve')
        wl = rozmyj(np.asarray(im, np.float32), .8)
    sz = P._szum((H, W), 1.1*K)*.020+P._szum((H, W), 26*K)*.030
    dif = np.clip(nx*SWIATLO[0]+ny*SWIATLO[1]+nz*SWIATLO[2], 0, 1); wyp = .62+.38*ao
    t = (dif-SWIATLO[2])*.86+.60+sz-(1-ao)*.62+np.clip(.35-nz, 0, 1)*.25
    if wl is not None: t = t+wl*wmoc*.30
    t = np.clip(t, 0, 1)[..., None]
    c0, c1, c2, ck = (_hex(c) for c in paleta); kol = np.where(t < .5, c0+(c1-c0)*_smo(t, 0, .5), c1+(c2-c1)*_smo(t, .5, 1.))
    kol = kol*(1-np.clip(.55-ao, 0, 1)[..., None]*1.25)+_hex('#6b3426')*np.clip(.55-ao, 0, 1)[..., None]*.55
    bl = np.clip((dif-.93)/.07, 0, 1)[..., None]**2; kol = kol+(1-kol)*bl*.35
    # okno
    a0, b0 = max(0, X0), max(0, Y0); a1, b1 = min(P.W, X0+W), min(P.H, Y0+H); sl = (slice(b0-Y0, b1-Y0), slice(a0-X0, a1-X0)); m = jest[sl]*op
    if maska is not None:
        mk = P.maska(maska, (a0, b0, a1, b1)); m = m*(rozmyj(mk, rozm*K) if rozm else mk)
        if kontur:
            e = np.clip(2*rozmyj(mk, 1.3*K)-1, 0, 1); ka = ((1-_smo(e, 0, .7))*.7)[..., None]; kol[sl] = kol[sl]*(1-ka)+_hex(kontur)*ka
    fr = P.im[b0:b1, a0:a1]; fr[:] = fr*(1-m[..., None])+np.clip(kol[sl], 0, 1)*m[..., None]

def miesien3(P, X, Y, s, zakres, obr, L, Pr, n=26, sc=(0, 0), paleta='miesien', cien=(2, 3, 3, .35), k=6., wmoc=.95, op=1.):
    """Mięsień leżący na bryle nosa: krawędzie L i Pr w mm ekranu tego widoku; światło bierze się z bryły, włókna z krawędzi. Zwraca kształt (jedn. tablicy)."""
    U = lambda q: (X+q[0]*s, Y+q[1]*s); a, b = krzywa([U(q) for q in L]), krzywa([U(q) for q in Pr]); N = 60
    def rs(c): z = dlugosci(c); t = np.linspace(0, z[-1], N); return np.stack([np.interp(t, z, [q[0] for q in c]), np.interp(t, z, [q[1] for q in c])], 1)
    a, b = rs(a), rs(b); g = gladko(Polygon([tuple(q) for q in a]+[tuple(q) for q in b[::-1]]).buffer(0), 1.5)
    if P.sucho: return g
    rnd = random.Random(int(abs(a[0][0]*7+b[-1][1]*3))); w = []
    for i in range(n*7):
        q = rnd.random(); s0 = max(0, rnd.uniform(-.2, .75)); s1 = min(1, s0+rnd.uniform(.25, .7)); w.append([tuple(a[j]*(1-q)+b[j]*q) for j in range(int(s0*(N-1)), min(N, int(s1*(N-1))+2))])
    if cien: P.cien(g, *cien)
    pal = PALETA[paleta] if isinstance(paleta, str) else paleta
    maluj_skore(P, X, Y, s, zakres, obr, g, k=k, paleta=pal, wlokna=w, wmoc=wmoc, kontur=pal[3], op=op)
    for f, zn in ((sc[0], 0), (sc[1], 1)):
        if f <= 0: continue
        j = int((1-f)*(N-1)) if zn else int(f*(N-1)); bl = Polygon([tuple(q) for q in (a[j:] if zn else a[:j+1])]+[tuple(q) for q in (b[j:] if zn else b[:j+1])[::-1]]).buffer(1)
        maluj_skore(P, X, Y, s, zakres, obr, bl.intersection(g), k=k, paleta=PALETA['sciegno'], wlokna=w, wmoc=wmoc*.6, rozm=f*18, op=.85)
    return g

# ================================================================= jama nosowa od strony przyśrodkowej (kształty i układ z jama-nosowa.py)
_ns = {'__name__': 'jn', '__file__': os.path.abspath(__file__)}
exec(open(os.path.dirname(os.path.abspath(__file__))+'/jama-nosowa.py', encoding='utf-8').read().split('def podklad():')[0], _ns)
Bok, SL, SLM, SLG, TK, TWARZ, CZOLO, ZCZ, SITO, KLIN, ZKL, SCIANA, PRZEG, PODN, PMIEK, KPRZ, zab_przysr = (_ns[k] for k in 'Bok SL SLM SLG TK TWARZ CZOLO ZCZ SITO KLIN ZKL SCIANA PRZEG PODN PMIEK KPRZ zab_przysr'.split())
CH = ('#7f9aa3', '#cfe0e2', '#f8fdfc', '#4f6a75')           # chrząstka
SLP = ('#c2867a', '#f0c8bb', '#fdebe2', '#935148')          # śluzówka blada (dno, przewody – uboga w naczynia)
# małżowiny (p, y); małżowina środkowa zaczyna się ok. 1 cm za przednim końcem dolnej (s. 16)
MD_ = [(52.4, -14.6), (50.4, -18), (44, -20.4), (34, -20.2), (22, -18), (14.6, -15.6), (11, -12.6), (11.6, -9.4), (15.4, -7), (24, -4.8), (36, -3.8), (45.4, -5), (50.4, -8.4), (52.6, -11.6)]
MS_ = [(38.6, -41), (40.8, -37.4), (41.2, -32), (39.9, -28), (36.4, -26), (30, -24.6), (22, -22.6), (15.6, -20.8), (12.4, -21.4), (11.6, -23.8), (14, -26.8), (19.4, -30.4), (26, -34), (33, -38.4)]
MG_ = [(29.4, -38.6), (28.4, -36), (24.6, -33.4), (19.6, -31), (15.6, -29.8), (14, -31.4), (15, -34.4), (18.6, -37.4), (23.6, -39.8), (27.6, -40.4)]
NOSOG = [(4, -26), (-6, -25.6), (-17, -20.6), (-24.6, -11), (-28, 0), (-29, 16), (-28.6, 34), (-20, 34), (-14, 20), (-4, 8), (2, .4), (3, -14)]
TRABKA = [(-6.6, -13.6), (-9.8, -12), (-11.4, -7), (-9.6, -4.6), (-6.2, -7.6), (-5.6, -11)]
WAL = [(-9, -16.6), (-14, -15.6), (-17, -9), (-17.4, 1), (-15.4, 6), (-13.4, -2), (-11.8, -8), (-10.4, -12.4)]
WECH = [(38.4, -46.4), (28, -45.4), (18.4, -44.8), (14.2, -42), (13.6, -34), (14.6, -30.2), (19.6, -31), (25, -33.6), (32, -38), (38, -42)]

def glowa_przysr(P, U, K, cz=None, podnieb=True, gardlo=True, przegroda=False):
    """Połowa głowy od strony przyśrodkowej: tkanki, kości w przekroju, zatoka czołowa i klinowa, gardło, podniebienie – bez ściany jamy nosowej."""
    f = U.f; cl = box(-100, -100, 200, 100) if cz is None else cz
    pl = lambda q, s_=.6: U.g(k_(q, s_).intersection(cl)); kr = lambda q, w=1.3, o=.5, kol='#7a4a3e': P.kreska(U.l(q), kol, w*f, o)
    if not przegroda: P.bryla(pl([(48, -84), (47, -60), (46, -49), (18, -47), (8, -48), (-2, -46), (-12, -47), (-18, -42), (-27, -26), (-36, -10), (-60, -10), (-60, -90)], 1), OPONA, r=10*U.s, wyp=.5, kontur=0, plamy=1.4, faktura=.3, ziarno=26)
    g = pl(TWARZ, .8); P.cien(g, 5*f, 8*f, 9*f, .22); P.bryla(g, TK, r=2.6*U.s, wyp=.7, kontur=1.8, plamy=.8)
    if przegroda: P.bryla(pl([(48, -62), (46.8, -49), (18, -47), (16, -50), (30, -52), (40, -55)], 1), OPONA, r=4*U.s, wyp=.5, kontur=0, wtop=(U.g(box(-10, -80, 60, -55.4)), 3*U.s))
    gabka(P, U, k_(CZOLO).intersection(cl), 1.5, 3.5*f, 3.2); z = pl(ZCZ); K['zcz'] = z
    if not z.is_empty: P.bryla(z.buffer(.6*U.s), SL, r=U.s, kontur=1); P.bryla(z, SLG, r=3*U.s, wyp=.5, kontur=0); P.dolek(z, .7, 4*f)
    g = k_([(58, -50.6), (61.4, -49.8), (66.6, -37.6), (69, -31), (67, -30.4), (62.4, -39.6), (59, -45.6)], .5); kosc(P, U, g, 1.2); K['knos'] = U.g(g)
    if gardlo:
        M_ = [(-6, -26), (-17, -21.4), (-25.4, -12), (-29, 0), (-30, 34), (-35, 34), (-34, 0), (-31, -12), (-20, -22)]
        P.bryla(pl(M_, 1), 'miesien', r=2.4*U.s, kontur=1.2, wlokna=[U.l([(-32-d, 34), (-31.4-d, 0), (-28-d*.6, -12), (-18, -21.6-d*.3)]) for d in (-2, -1, 0, 1, 2)]*6, w_moc=.8)
        P.bryla(pl(NOSOG, 1), SL, r=7*U.s, wyp=.7, kontur=1.2, plamy=1); K['nosog'] = pl(NOSOG, 1)
        g = pl(WAL); P.bryla(g, SLM, r=2.4*U.s, kontur=1, cien=(3*f, 4*f, 5*f, .3)); K['wal'] = g
        P.bryla(pl([(-6.4, -15), (-4.4, -12), (-4.6, -6), (-6.4, -2), (-7.4, -4.6), (-5.6, -8)], .5), SLM, r=1.4*U.s, kontur=.8, op=.8)
        g = pl(TRABKA, .5); P.bryla(g, SLG, r=1.6*U.s, kontur=1); P.dolek(g, .9, 3*f, '#4a1a16'); K['trabka'] = g
        for i in range(5): P.bryla(pl([(-12-i*2.3, -22.4+i*1.6), (-10-i*2.3, -21.2+i*1.9), (-12.4-i*2.4, -19.4+i*2), (-14.4-i*2.3, -20.6+i*2)], .4), SLM, r=1.2*U.s, kontur=.8)
        P.bryla(pl([(4, 8), (20, 15), (45, 17), (57, 18), (61, 24), (62, 40), (20, 44), (-22, 40), (-21, 22), (-15, 12), (-6, 7)], .8), SLG, r=6*U.s, wyp=.6, kontur=0)
    kl = k_(KLIN) if gardlo else k_(KLIN).intersection(box(-18, -60, 30, 0)); gabka(P, U, kl.intersection(cl), 1.5, 3.5*f, 3.2); K['klin'] = U.g(kl)
    z = pl(ZKL); P.bryla(z.buffer(.6*U.s), SL, r=U.s, kontur=1); P.bryla(z, SLG, r=4*U.s, wyp=.5, kontur=0); P.dolek(z, .65, 5*f); K['zkl'] = z
    P.bryla(pl([(-3.8, -46.6), (-2.6, -44), (-6, -42.6), (-10, -43.4), (-11, -46.6), (-7, -47.8)], .5), 'gruczol', r=2*U.s, kontur=1, wyp=.8)
    K['gp_cl'] = cl

def dach_podnieb(P, U, K, miekkie=True, zeby=True, przegroda=False):
    """Blaszka sitowa, podniebienie twarde i miękkie w przekroju, zęby, warga – malować po ścianie jamy nosowej."""
    f = U.f; pl = lambda q, s_=.6: U.g(k_(q, s_).intersection(K['gp_cl'])); kr = lambda q, w=1.3, o=.5, kol='#7a4a3e': P.kreska(U.l(q), kol, w*f, o)
    gabka(P, U, k_(SITO, .5), .5, 4*f*.57, 2, cien=None, r=.8); K['sito'] = U.g(k_(SITO, .5))
    for i in range(9): P.dolek(U.g(Point(45-i*3.1, -48.9+i*.18).buffer(.42)), .7, 1)
    if zeby:
        P.bryla(pl([(2, 5), (16, 5.6), (34, 6), (47, 7.4), (53, 12), (57, 17), (56, 19.4), (30, 18.8), (8, 18.8), (1, 15)]), SL, r=3*U.s, kontur=1, plamy=1)
        for i in range(5): kr([(50-i*4.4, 10.4+(i == 0)*2), (48.6-i*4.2, 13), (49-i*4.2, 15.6)], 1.2, .3)
        for c, w, t in ((9.4, 9.4, 1), (19.6, 9.8, 1), (28.2, 6.6, 1), (35, 6.8, 1), (42.4, 7.4, 0), (49.6, 6.2, 0)): zab_przysr(P, U, c, 17.6, w, 6.6 if t else 8.4, t)
        P.bryla(pl([(0, 14), (8, 16.4), (20, 17), (40, 17), (54, 17), (56, 19.8), (40, 19.2), (20, 19.2), (4, 19)], .5), SL, r=1.2*U.s, kontur=.8)
    P.bryla(pl([(-1, 4), (4, 6.8), (16, 7.6), (34, 7.8), (46, 9.4), (51.6, 13.6), (56, 18.6), (58.6, 18), (54, 11), (47, 5), (16, 4), (0, 3)], .5), SL, r=1.2*U.s, kontur=1.1)
    if not przegroda: P.bryla(U.g(szereg([(0, 0), (20, -.3), (47, -1.2), (55, -3.4), (61, -4)], [.8]*5, .5)), SL, r=.8*U.s, kontur=1)
    po = k_(PODN, .5); sz = 14.6                                                                                             # dno: przednie 3/4 – szczęka, tylna 1/4 – kość podniebienna (s. 13)
    gabka(P, U, po, 1.1, 3.5*f, 3.2); K['pod'] = U.g(po); K['wps'] = U.g(po.intersection(box(sz, -20, 90, 40))); K['blp'] = U.g(po.intersection(box(-20, -20, sz, 40)))
    kr([(sz+.5, -.2), (sz-.4, 1.6), (sz+.4, 3.4), (sz-.2, 5.2)], 2.2, .85, '#5e3f22')
    kan = U.g(szereg(KPRZ, [1.1, 1.05, 1.2], .5)); P.plama(kan, '#6f4530', .75, .6); P.dolek(kan, .5, 2*f); K['kan'] = kan
    P.bryla(pl([(58.8, 15), (57.6, 8), (58.6, 2.6), (60, 6), (60.8, 14)], .4), KORZ, r=U.s, kontur=1); P.bryla(pl([(58.6, 15), (60.8, 14), (61.4, 18), (61.6, 25), (60, 25.8), (57.8, 20)], .4), ZAB, r=1.6*U.s, kontur=1.3, cien=(1.5*f, 2*f, 2*f, .25))
    P.bryla(pl([(64, 7), (65.6, 12), (67, 17), (65, 21), (63.4, 15)], .4), CIEM, r=U.s, kontur=.8, faktura=1.4, ziarno=3.5)
    if miekkie:
        P.bryla(pl(PMIEK, .5), SL, r=2*U.s, kontur=1.4, cien=(3*f, 5*f, 5*f, .35)); g = k_(PMIEK, .5).buffer(-1.5); K['pm'] = pl(PMIEK, .5)
        P.bryla(U.g(g), 'miesien', r=1.4*U.s, kontur=.8, konturop=.4, wlokna=[U.l([(0, 2.4+d), (-8, 4+d), (-15, 9+d), (-20, 16+d), (-24, 25)]) for d in (-1.4, -.7, 0, .7, 1.4, 2)]*7, w_moc=.9)
    else: P.bryla(pl([(1, .2), (-1, 6.6), (-5, 7.6), (-6, .4)], .5), SL, r=2*U.s, kontur=1, wtop=(U.g(box(-12, -10, -4, 20)), 1.5*U.s))

GROBLA = [(40.6, -42.4), (46.6, -42.8), (51.6, -40), (55, -34.6), (56, -28)]; GROBLA_R = [1.2, 2.2, 2.4, 2, .9]
PRZEDS = [(61, -1.4), (60.8, -5), (62.4, -9.8), (67, -15.6), (73, -17.8), (77.6, -12.8), (80.6, -8), (80.8, -5.6), (78, -2.6), (72, -1.4), (67, -.4)]
PROG = [(73.4, -17.8), (67.2, -15.8), (62.4, -9.8), (60.8, -5), (61, -1.6)]
def sciana_tlo(P, U, K):
    """Ściana boczna bez małżowin: błona śluzowa, przedsionek nosa z progiem i włosami, rowek węchowy, rowek nosowo-gardłowy."""
    f = U.f; pl = lambda q, s_=.6: U.g(k_(q, s_)); kr = lambda q, w=1.3, o=.5, kol='#7a4a3e': P.kreska(U.l(q), kol, w*f, o)
    sc = pl(SCIANA, .8); K['sc'] = sc
    tyl = U.g(k_([(-8, -30), (4.4, -30), (3, -14), (2, 4), (-8, 4)], .8)); P.bryla(sc, SLP, r=4*U.s, wyp=.55, kontur=1.3, plamy=1.4, faktura=.22, ziarno=9, wtop=(tyl, 1.6*U.s) if K.get('nosog') is not None else None)
    pr = pl(PRZEDS, .5); K['przeds'] = pr
    P.bryla(pr, ('#c99078', '#edc4b0', '#fae2d5', '#94604b'), r=5*U.s, kontur=0, wyp=.6)
    P.dolek(U.g(szereg([(74.6, -11.4), (77.6, -7.6), (76.4, -4.6)], [2.2, 2.4, 1.6], .5)), .30, 5*f, '#7a4632')                    # zachyłek wierzchołka
    P.bryla(U.g(szereg(PROG, [.7, 1.4, 1.6, 1.3, .6], .5)), SLM, r=1.4*U.s, kontur=.8, konturop=.4, cien=(2*f, 2.6*f, 3*f, .3))      # próg nosa
    rnd = random.Random(3)
    for i in range(34): x = rnd.uniform(65.4, 77.4); y = rnd.uniform(-8.4, -4.4); P.kreska(U.l([(x, y), (x+rnd.uniform(-.2, .4), y+1), (x+rnd.uniform(.1, .8), y+1.9)]), '#6b4a38', .85*f, .55)
    P.dolek(U.g(szereg([(69, -23), (64.6, -31.6), (59.4, -40), (54, -44.6), (47, -45.6)], [.9, 1.3, 1.4, 1.2, .7], .5)), .42, 3*f, '#8a4a40')    # rowek węchowy
    P.dolek(U.g(szereg([(11.4, -26), (9.8, -18), (9, -10), (8.2, -1.6)], [.7, 1.1, 1.1, .7], .5)), .5, 3*f, '#7c362e')                          # rowek nosowo-gardłowy
    P.kreska(U.l([(2.2, -25.4), (.8, -14), (.2, -.6)]), '#a4584c', 1.5*f, .4)

def malz(P, U, q, przyczep, szer=2.6, pal=SLM, wyp=1.15):
    """Małżowina: u góry (wzdłuż linii przyczep) wtapia się w ścianę, u dołu ma wolny, podwinięty brzeg z cieniem."""
    g = U.g(k_(q, .5)); f = U.f
    P.cien(g, 2.4*f, 7*f, 5*f, .55, '#5a2019'); P.bryla(g, pal, r=3.1*U.s, wyp=wyp, kontur=1.4, plamy=1.6, faktura=.5, ziarno=7, wtop=(U.g(LineString(krzywa(przyczep)).buffer(szer*.55)), szer*.36*U.s))
    return g

ATRIUM = [(43, -38.6), (48.4, -38.8), (51.8, -34.4), (53.2, -28), (52.6, -21), (47, -21), (42.4, -22.6), (41.6, -28), (42.6, -33)]
def mal_sciana(P, U, K):
    """Ściana boczna z trzema małżowinami, groblą nosa i okolicą węchową."""
    sciana_tlo(P, U, K); f = U.f
    P.bryla(U.g(szereg(GROBLA, GROBLA_R, .5)), ('#c98d80', '#f0c4b6', '#fdeae0', '#935148'), r=2.6*U.s, kontur=0, wyp=1.2, cien=(1.4*f, 3*f, 4*f, .32)); K['grobla'] = U.g(szereg(GROBLA, GROBLA_R, .5))
    P.plama(U.g(k_(ATRIUM).buffer(-2)), '#a4584c', .20, 1.7*U.s)
    K['mg'] = malz(P, U, MG_, [(29.4, -39.6), (24, -40.4), (18, -38), (14, -34)], 2.4)
    K['ms'] = malz(P, U, MS_, [(40, -42), (33, -39), (26, -34.6), (19.4, -31), (13.4, -27)], 2.4)
    K['md'] = malz(P, U, MD_, [(50.4, -18.6), (44, -21), (34, -20.8), (22, -18.6), (14.6, -16.2)], 2.6)
    P.plama(U.g(k_(WECH)).difference(U.g(k_(ZKL, .5).buffer(1))), '#e3b95c', .20, 4*f)                                                # okolica węchowa: żółtawa
