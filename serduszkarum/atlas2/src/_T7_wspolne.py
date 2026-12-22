"""T7 – wspólna geometria miednicy: lewa połowa od strony przyśrodkowej (przód po prawej stronie rysunku).
Układ własny w cm: środek spojenia łonowego = (0, 0), x ku TYŁOWI, y w dół. Fakty: Bochenek t. V, s. 392–414; t. IV, s. 213."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *

GABKA = ('#b98f63', '#e7cfa0', '#f6e6c4', '#94703f')
CHRZ = ('#a9b3ad', '#dfe4da', '#fbfdf6', '#7d8a80')
OTRZ = ('#a9b8a4', '#dfe6d6', '#f8fbf1', '#7f8f79')
JAMA = ('#7a4a44', '#b98d80', '#d9b8a8', '#5a302c')
NERW = ('#a88f45', '#e9d78f', '#fcf4cd', '#7a6528')
MOCZ = ('#a77f3a', '#e6c67a', '#fbeab9', '#7a5a22')
SKORA2 = ('#dcbca0', '#f6e3d1', '#fdf3e7', '#a67e62')
MLIGHT = ('#96544c', '#d7a294', '#f3cfc0', '#6e3833')

class Uk:
    """cm -> jednostki tablicy; zn=-1: przód po prawej."""
    def __init__(s, ox, oy, k, zn=-1): s.ox, s.oy, s.k, s.zn = ox, oy, k, zn
    def __call__(s, *p):
        if len(p) == 2 and not isinstance(p[0], (tuple, list)): return (s.ox+s.zn*p[0]*s.k, s.oy+p[1]*s.k)
        p = p[0] if len(p) == 1 and isinstance(p[0], list) else p
        return [(s.ox+s.zn*x*s.k, s.oy+y*s.k) for x, y in p]

def naLini(pts, t):
    c = krzywa(pts, 2.0) if len(pts) > 2 else zageszcz(pts, 2.0); s = dlugosci(c); i = min(range(len(c)), key=lambda j: abs(s[j]-t*s[-1])); return c[i]

def wachlarz(P, g, A1, B1, n=150, paleta='miesien', r=16, w_moc=.9, wyg=0., seed=3, scA=0., scB=0., **kw):
    """Mięsień o dowolnym obrysie g z włóknami od linii przyczepu A1 do linii B1; scA/scB – część przy końcu przechodząca w ścięgno."""
    rnd = random.Random(seed); wl = []
    for i in range(n):
        t = rnd.random(); a, b = naLini(A1, t), naLini(B1, t); s0 = rnd.uniform(-.1, .7); s1 = min(1, s0+rnd.uniform(.3, .8)); s0 = max(0, s0)
        L = math.dist(a, b) or 1; nx, ny = -(b[1]-a[1])/L, (b[0]-a[0])/L; ln = []
        for j in range(9):
            q = s0+(s1-s0)*j/8; e = wyg*L*math.sin(math.pi*q)*(1-2*t if wyg < 0 else 1)
            ln.append((a[0]+(b[0]-a[0])*q+nx*e, a[1]+(b[1]-a[1])*q+ny*e))
        wl.append(ln)
    a = dict(cien=(4, 6, 6, .25), kontur=1.1); a.update(kw)
    P.bryla(g, paleta, r=r, wlokna=wl, w_moc=w_moc, **a)
    for sc, od, do in ((scA, A1, B1), (scB, B1, A1)):
        if sc:
            q = [tuple(np.array(naLini(od, t))*(1-sc)+np.array(naLini(do, t))*sc) for t in np.linspace(-0, 1, 9)]
            dal = Polygon([naLini(do, t) for t in np.linspace(0, 1, 9)]+q[::-1]).buffer(6)
            P.bryla(g, 'sciegno', r=r, wlokna=wl, w_moc=w_moc*.6, wtop=(dal, 7), kontur=a['kontur'])
    return g

def gabka(P, g, r=4, kora=2.6, ziarno=3.4, cien=(3, 4, 5, .3), kontur=1.4):
    """Przecięta kość: blaszka zbita i istota gąbczasta."""
    P.bryla(g, 'kosc', r=r, wyp=.7, cien=cien, kontur=kontur)
    P.bryla(g.buffer(-kora), GABKA, r=4, wyp=.35, faktura=2.6, ziarno=ziarno, kontur=.7, konturop=.45)

def start(H, szkic, sucho):
    P = Plotno(H, 1.2 if szkic else 2.4, sucho=sucho)
    if not sucho: P.im0 = P.im.copy()
    return P

def zniknij(P, g, rozm):
    """Miękki powrót do czystego tła w obrębie kształtu g (ucięta okolica) – razem z cieniami."""
    if P.sucho: return
    ok = P._okno(g, rozm*3+2); m = rozmyj(P.maska(g, ok), rozm*P.sk)[..., None]; X0, Y0, X1, Y1 = ok
    fr = P.im[Y0:Y1, X0:X1]; fr[:] = fr*(1-m)+P.im0[Y0:Y1, X0:X1]*m

PRZEKROJ_M = ('#8a3f3c', '#c47c72', '#e2a99b', '#5a2624')
def przeciecie(P, pts, w, **kw):
    """Brzeg odciętego mięśnia: pas przekroju z pęczkami."""
    g = szereg(pts, w if isinstance(w, (list, tuple)) else [w*.5]+[w]*(len(pts)-2)+[w*.5])
    P.bryla(g, PRZEKROJ_M, r=3, wyp=.4, faktura=2.2, ziarno=2.6, kontur=.9, **kw); return g

def rurka(P, pts, r, paleta, **kw):
    g = szereg(pts, r); a = dict(r=(r if not isinstance(r, (list, tuple)) else max(r))*.95, cien=(2.5, 4, 4, .28), kontur=1.1); a.update(kw)
    P.bryla(g, paleta, **a); return g

# ------------------------------------------------------------ kształty (cm)
KREGI = [((4.05, -13.35), (5.22, -10.45), (7.62, -11.75), (6.85, -14.25)),       # L5
         ((5.55, -9.75), (6.95, -8.05), (8.95, -9.35), (7.9, -11.1)),            # S1
         ((7.12, -7.85), (8.42, -6.12), (10.0, -7.0), (9.0, -8.95)),
         ((8.55, -5.93), (9.33, -4.35), (10.6, -4.85), (10.05, -6.7)),
         ((9.4, -4.15), (9.72, -2.85), (10.75, -3.05), (10.62, -4.6)),
         ((9.74, -2.65), (9.72, -1.55), (10.5, -1.5), (10.72, -2.8)),
         ((9.7, -1.35), (9.6, -.65), (10.2, -.52), (10.38, -1.25)),
         ((9.58, -.5), (9.38, .08), (9.86, .28), (10.12, -.36)),
         ((9.32, .2), (9.0, .72), (9.4, .95), (9.78, .42))]
L4 = ((3.55, -17.3), (3.95, -13.95), (6.65, -14.95), (6.3, -17.8))
OTW = [(6.72, -7.42), (7.82, -5.5), (8.62, -3.95), (9.02, -2.62)]                # otwory krzyżowe przednie S1–S4 (lewe)

def trzon(U, q, m=.10):
    a, b, c, d = q; cx, cy = sum(p[0] for p in q)/4, sum(p[1] for p in q)/4
    M = lambda p, r, t: (p[0]+(r[0]-p[0])*t, p[1]+(r[1]-p[1])*t); o = []
    for p, r in ((a, b), (b, c), (c, d), (d, a)): o += [M(p, r, m), M(M(p, r, .5), (cx, cy), .07), M(p, r, 1-m)]
    return ksztalt(U(o), 2)

def sciana(P, U, K):
    """Boczna ściana miednicy: talerz biodrowy z mięśniami, zasłaniacz, otwór kulszowy z m. gruszkowatym i splotem, więzadła, kość krzyżowa."""
    k = U.k/41; c = lambda a, b, r, m: (a*k, b*k, r*k, m); S_ = lambda *p: ksztalt(U(list(p)))
    P.bryla(S_((-1.2, -1.2), (.4, -2), (3, -4), (6, -7), (9.2, -8.6), (10.6, -6.6), (11.2, -3.5), (11, -.5), (10, 2.2), (8.6, 4.6), (7.5, 5.7), (4.5, 5.9), (1, 5.4), (-1.2, 3.6), (-1.6, 1)), ('#b98d74', '#dcb79f', '#efd5c2', '#8d6450'), r=20*k, wyp=.3, faktura=.5, ziarno=9*k, plamy=1.2, kontur=0)
    # --- talerz biodrowy
    tal = S_((-1.5, -8.7), (-1.25, -9.6), (-.6, -11.0), (.6, -12.6), (2.4, -13.9), (4.6, -14.4), (6.8, -13.6), (8.2, -11), (8.2, -7), (6.8, -5.6), (3.2, -4.2), (.2, -2.4), (-1.3, -2.0), (-1.5, -3.2), (-.9, -4.4), (-1.35, -5.6), (-1.1, -6.6), (-1.55, -7.7))
    P.bryla(tal, 'kosc', r=26*k, faktura=.34, ziarno=9*k, plamy=1.3, cien=c(5, 9, 10, .28), kontur=1.5)
    # m. biodrowy
    bi = S_((-1.0, -8.9), (-.75, -9.7), (-.1, -10.9), (1.0, -12.2), (2.7, -13.35), (4.7, -13.7), (5.2, -11.8), (4.4, -9.6), (2.6, -7.6), (.4, -6.0), (-1.2, -4.9), (-1.7, -4.5), (-1.95, -5.2), (-1.4, -6.6), (-.9, -7.8))
    wachlarz(P, bi, U([(-.9, -8.6), (-.1, -10.9), (1.9, -12.9), (4.7, -13.6)]), U([(-1.8, -5.0), (-1.5, -4.8), (-1.2, -4.6), (-.9, -4.5)]), n=260, r=30*k, wyg=.05, scA=.05, cien=None)
    K['biodrowy'] = bi
    # ściana miednicy małej: kość (kulszowa, łonowa) i zasłaniacz wewnętrzny
    dol = S_((-1.4, -2.3), (.6, -3.45), (2.8, -4.85), (5.0, -6.35), (6.4, -7.3), (7.5, -6.9), (7.2, -5.75), (6.45, -5.35), (5.95, -4.7), (5.7, -3.6), (5.75, -2.2), (6.05, -1.1), (6.75, -.35), (6.45, .1), (5.95, .55), (5.9, 1.5), (6.25, 2.6), (6.2, 3.7), (5.5, 4.45), (4.5, 4.3), (3.4, 3.6), (2.3, 2.7), (1.4, 1.9), (0, 0))
    P.bryla(dol, 'kosc', r=20*k, faktura=.34, ziarno=9*k, plamy=1.2, cien=c(4, 7, 8, .4), kontur=1.5)
    P.kreska(U([(-1.2, -2.35), (.6, -3.5), (2.8, -4.9), (5.0, -6.4), (6.3, -7.3)]), '#fffaea', 5*k, .5)
    K['kosc'] = dol
    zw = S_((1.05, -1.0), (1.75, -1.95), (2.4, -2.85), (3.6, -3.75), (4.75, -4.4), (5.4, -4.1), (5.5, -2.9), (5.6, -1.7), (5.95, -.6), (6.5, .35), (6.55, 1.0), (6.05, 1.6), (5.6, 2.6), (4.9, 3.5), (3.7, 3.3), (2.5, 2.5), (1.6, 1.5), (1.15, .3))
    wachlarz(P, zw, U([(5.2, -4.5), (3.4, -3.8), (1.7, -1.9), (1.0, 0), (1.9, 2.1), (3.6, 3.4), (4.8, 3.6)]), U([(6.35, .3), (6.4, .55), (6.45, .7), (6.45, .8), (6.4, .95), (6.35, 1.1), (6.2, 1.3)]), n=330, r=26*k, scB=.12, cien=c(3, 5, 6, .3))
    K['zaslaniacz'] = zw
    # kanał zasłonowy
    kan = affinity.rotate(affinity.scale(Point(U(1.32, -2.05)).buffer(1, 24), 17*k, 9.5*k), -40, origin=U(1.32, -2.05))
    P.dolek(kan, .8, 5*k)
    # --- otwór kulszowy większy: ciemna głębia, m. gruszkowaty
    otw = S_((6.3, -5.5), (7.4, -6.1), (8.6, -5.4), (9.4, -2.4), (8.8, -1.2), (7.0, -.5), (6.0, -1.1), (5.65, -2.2), (5.6, -3.6), (5.9, -4.8))
    otw = otw.difference(dol)
    P.bryla(otw, ('#6d3b36', '#a5665c', '#c58f80', '#5e2b29'), r=8*k, wyp=.3, kontur=.8)
    P.cien(dol, 5*k, 7*k, 7*k, .35, w=otw)
    gr = Polygon(krzywa(U([(8.0, -6.5), (7.3, -5.35), (6.5, -4.55), (5.5, -3.95)]), 3)+krzywa(U([(5.4, -2.6), (6.3, -2.35), (7.4, -2.05), (8.9, -2.1), (9.1, -2.4)]), 3)).buffer(0)
    K['gruszk_caly'] = gr
    gr = gladko(gr, 3).difference(dol)
    wachlarz(P, gr, U([(8.2, -6.3), (8.7, -4.6), (9.1, -2.2)]), U([(5.3, -3.9), (5.3, -3.3), (5.3, -2.7)]), n=170, r=18*k, cien=c(3, 5, 5, .4))
    K['gruszkowaty'] = gr
    # --- więzadło krzyżowo-guzowe i krzyżowo-kolcowe z m. guzicznym
    kg = S_((8.6, -2.4), (9.45, -1.6), (9.3, -.2), (8.2, 1.5), (7.0, 3.0), (6.1, 4.1), (5.3, 4.2), (5.6, 3.6), (6.2, 2.5), (7.0, 1.1), (7.9, -.6))
    wachlarz(P, kg, U([(8.7, -2.3), (9.1, -1.5), (9.3, -.2)]), U([(5.6, 3.7), (5.8, 3.9), (5.9, 4.1)]), n=90, paleta='sciegno', r=10*k, cien=c(4, 6, 6, .35))
    K['wkg'] = kg
    gu = S_((6.35, -.5), (7.3, -1.25), (8.6, -1.95), (9.3, -2.1), (9.65, -1.4), (9.5, -.4), (9.2, .45), (8.4, .35), (7.3, .1), (6.5, .1), (6.2, -.15))
    wachlarz(P, gu, U([(9.2, -2.0), (9.55, -.9), (9.15, .4)]), U([(6.3, -.4), (6.25, -.2), (6.35, 0)]), n=120, r=14*k, scA=.08, scB=.22, cien=c(4, 6, 6, .4))
    K['guziczny'] = gu
    P.bryla(affinity.rotate(affinity.scale(Point(U(6.33, -.2)).buffer(1, 20), 14*k, 9*k), -20, origin=U(6.33, -.2)), 'kosc', r=8*k, cien=c(2, 3, 4, .4), kontur=1.1)   # kolec kulszowy
    # --- powierzchnia miedniczna kości krzyżowej (pas boczny) z otworami
    pas_k = S_((5.75, -9.6), (6.5, -8.9), (7.12, -7.95), (8.5, -6.05), (9.4, -4.25), (9.78, -2.7), (9.75, -1.4), (9.2, -1.35), (8.75, -2.5), (8.1, -3.95), (7.25, -5.45), (6.35, -7.0), (6.0, -8.0), (5.75, -8.9))
    P.bryla(pas_k, 'kosc', r=16*k, faktura=.3, ziarno=8*k, plamy=1.2, cien=c(-3, 5, 6, .35), kontur=1.4)
    K['krzyz_pas'] = pas_k
    for (x, y), kt in zip(OTW, (-35, -30, -18, -8)):
        o = U(x, y); e = affinity.rotate(affinity.scale(Point(o).buffer(1, 24), 8.5*k, 13*k), kt, origin=o); P.dolek(e, .85, 4*k)

def nerwy(P, U, K):
    """Pień lędźwiowo-krzyżowy i korzenie S1–S4 zbiegające się ku otworowi podgruszkowemu; n. zasłonowy."""
    k = U.k/41
    for q, r in (([(6.4, -10.2), (6.3, -9.0), (6.45, -7.6), (6.75, -5.95), (6.85, -4.7), (6.75, -3.6), (6.6, -2.5)], 5.5),
                 ([OTW[0], (6.95, -6.6), (7.25, -5.5), (7.15, -4.3), (6.85, -3.2), (6.6, -2.4)], 5.5),
                 ([OTW[1], (7.75, -4.9), (7.45, -3.8), (7.0, -2.9), (6.65, -2.2)], 4.8),
                 ([OTW[2], (8.35, -3.5), (7.8, -2.9), (7.2, -2.4), (6.7, -1.9)], 4.)):
        g = rurka(P, U(q), [r*k*.8, r*k, r*k, r*k, r*k*1.1][:len(q)] if len(q) <= 5 else r*k, NERW, cien=(2*k, 3*k, 3*k, .35), op=.97, kontur=.9); K.setdefault('pien_lk', g)
    K['kulszowy'] = rurka(P, U([(6.62, -2.6), (6.5, -1.9), (6.35, -1.2), (6.3, -.4)]), [8*k, 9.5*k, 9*k, 8*k], NERW, cien=(3*k, 4*k, 4*k, .35))

def krzyz(P, U, K, z_l4=True):
    """Kość krzyżowa, guziczna i kręgi lędźwiowe przecięte w płaszczyźnie pośrodkowej + krążki, kanał."""
    k = U.k/41
    for q in ([(6.9, -16.2), (8.9, -15.7), (9.8, -14.7), (9.6, -13.9), (8.2, -14.0), (7.3, -14.6)], [(7.9, -13.3), (9.6, -13.2), (10.6, -12.4), (10.4, -11.6), (9.4, -11.6), (8.5, -12.1)],
              [(8.9, -11.3), (10.0, -11.0), (10.7, -9.9), (11.05, -8.7), (11.5, -7.6), (11.55, -6.4), (11.75, -5.2), (11.6, -4.0), (11.5, -3.0), (11.05, -2.0), (10.75, -2.1), (11.1, -3.4), (11.1, -5.0), (10.75, -6.9), (10.2, -8.6), (9.4, -10.1)]):
        gabka(P, ksztalt(U(q)), r=5*k, kora=2.6*k, ziarno=3.4*k, cien=(3*k, 4*k, 5*k, .25))
    kan = ksztalt(U([(6.7, -17.5), (7.0, -15.4), (7.6, -13.4), (8.2, -11.6), (9.2, -9.5), (10.15, -7.2), (10.7, -5.0), (10.85, -3.1), (10.65, -1.8), (10.85, -1.75), (11.15, -3.2), (11.15, -5.0), (10.8, -6.9), (10.2, -8.7), (9.4, -10.4), (8.6, -12.1), (7.9, -13.9), (7.5, -15.4), (7.2, -17.5)]))
    P.bryla(kan, ('#c9b98f', '#ebe0c2', '#fbf6e4', '#94835a'), r=9*k, wyp=.5, cien=(2*k, 3*k, 4*k, .2), kontur=1.0)
    for d in (-.09, .06, .2): P.kreska(U([(6.95+d, -17), (7.3+d, -15.2), (7.95+d, -13.2), (8.7+d, -11.3), (9.7+d, -9.0), (10.4+d, -7.2-d)]), '#a88f45', 2.2*k, .55)
    # krążki
    T = ([L4] if z_l4 else [])+KREGI
    for a, b in zip(T, T[1:]):
        if T.index(b) > len(T)-9+1 and T.index(b) > (2 if z_l4 else 1): r = .22
        else: r = 1
        g = ksztalt(U([a[1], ((a[1][0]+b[0][0])/2-.12*r, (a[1][1]+b[0][1])/2), b[0], b[3], ((a[2][0]+b[3][0])/2+.1*r, (a[2][1]+b[3][1])/2), a[2]]), 2)
        P.bryla(g, CHRZ, r=5*k, wyp=.6, kontur=1.0); K.setdefault('krazki', []).append(g)
    for q in T: gabka(P, trzon(U, q), r=5*k, kora=2.8*k, ziarno=3.6*k, cien=(3*k, 4*k, 5*k, .25))
    K['trzony'] = unary_union([trzon(U, q) for q in T]+K['krazki']).buffer(2)

SPOJ = [(2.35*math.cos(math.radians(t))*.643+.8*math.sin(math.radians(t))*.766, 2.35*math.cos(math.radians(t))*.766-.8*math.sin(math.radians(t))*.643) for t in range(0, 360, 24)]
def spojenie(P, U, K):
    k = U.k/41; g = ksztalt(U(SPOJ), 2)
    P.bryla(g, 'kosc', r=7*k, cien=(4*k, 6*k, 6*k, .35), kontur=1.6)
    P.bryla(g.buffer(-5*k), CHRZ, r=16*k, wyp=.35, faktura=.12, ziarno=3, kontur=.8)
    for t in (.72, .5, .28): P.kreska([U(x*t, y*t) for x, y in SPOJ+SPOJ[:1]], '#7d8a80', 1.2, .35)
    K['spojenie'] = g
    return g

def ledzwiowy(P, U, K):
    k = U.k/41
    g = P.miesien(U([(6.0, -16), (5.0, -13.4), (4.6, -11.2), (3.5, -8.7), (1.5, -6.7), (-.5, -5.2), (-1.3, -4.55)]), U([(3.2, -16), (2.7, -13.4), (2.2, -11.2), (1.2, -9.2), (-.3, -7.4), (-1.5, -5.9), (-1.95, -5.0)]), n=40, r=30*k, w_moc=.9, cien=(5*k, 8*k, 8*k, .35))
    K['ledzwiowy'] = g; return g
