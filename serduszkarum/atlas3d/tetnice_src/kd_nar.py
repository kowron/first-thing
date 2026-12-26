"""pomoce regionu kd: układ stopy, gładkie łańcuchy, gałęzie tego samego id, odsuwanie od kości i od skóry, boki palców"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
C0 = np.array([73., -40, 0]); L_ = np.array([.32, -.947, 0]); L_ /= np.linalg.norm(L_); W_ = np.array([-L_[1], L_[0], 0])
def st(w, l, z):
    """punkt stopy: w = w bok (+) / przyśrodkowo (−) od osi guz piętowy–II palec, l = ku palcom, z = wysokość"""
    return C0+W_*w+L_*l+np.array([0, 0, z])
def dst(p): d = np.asarray(p, float)-C0; return float(d@W_), float(d@L_), float(d[2])
def ST(*P): return [st(*p) for p in P]
KU = Pow(['re:^Left (hip bone|femur)$'], lekko=12000); KK = Pow(['re:^Left (femur|tibia|fibula|patella)$'], lekko=16000)
STEP = ['Left talus', 'Left calcaneus', 'Navicular bone of left foot', 'Left medial cuneiform bone', 'Left intermediate cuneiform bone', 'Left lateral cuneiform bone', 'Left cuboid bone']
SRO = ['Left %s metatarsal bone' % a for a in 'first second third fourth fifth'.split()]
PALN = ['big toe', 'second toe', 'third toe', 'fourth toe', 'little toe']; CZL = ['re:^(Proximal|Middle|Distal) phalanx of left (big|second|third|fourth|little) toe$']
KS = Pow(STEP+SRO, lekko=5000); KG = Pow(STEP+SRO+CZL+['re:^Left (tibia|fibula)$'], lekko=5000); KSK = Pow(STEP+['re:^Left (tibia|fibula)$'], lekko=9000); SKORA = Pow(['Skin'])
def nad(P, S, o=1.4, krok=2.): return po_powierzchni(rowno(krzywa(P, 1.), krok), S, o)
def miekko(P, s=2.2): return gladz(gladz(P, None, s), None, s)
def pod_skora(P, K, m=1.3, n=16):
    """punkty poza skórą albo bliżej niż m od niej przesuwa po 0,5 mm ku kościom K"""
    P = np.array(P, float); ruszone = False
    for _ in range(n):
        O = np.vstack([P]*3); k = np.repeat([[0, -1., .01], [0, 1., .01], [1., 0, .01]], len(P), 0); _x, ir, _t = SKORA.m.ray.intersects_location(O, k); il = np.sort(np.bincount(ir, minlength=len(O)).reshape(3, -1) % 4, 0)[1]
        q, d, nn = SKORA.najblizej(P); b = (np.bincount(ir, minlength=len(O)).reshape(3, -1).min(0) == 0) | (d < m); kb, db, _n = K.najblizej(P); b &= db > .75
        if not b.any(): break
        ruszone = True; P[b] += (kb[b]-P[b])/db[b][:, None]*np.minimum(.5, db[b]-.7)[:, None]
    return gladz(P, None, 1.) if ruszone else P
def lancuch(*L):
    """wspólna gładka krzywa przez kolejne naczynia, pocięta w punktach styku – przejścia bez załamania"""
    A = np.vstack([L[0]]+[np.array(l, float)[1:] for l in L[1:]]); K = krzywa(A, 1.); ix = [0]; n = 0
    for l in L: n += len(l)-1; ix.append(int(np.argmin(np.linalg.norm(K-A[n], axis=1))))
    return [K[a:b+1] for a, b in zip(ix, ix[1:])]
def na(G, p):
    """punkt osi G najbliższy p (liczba = na tej wysokości z)"""
    G = np.array(G, float); return G[np.argmin(abs(G[:, 2]-p))] if np.isscalar(p) else G[np.argmin(np.linalg.norm(G-np.array(p, float), axis=1))]
R = Region('kd')
def galaz(id, G, p0, P, r, cz, S_=None, o=1.4, krok=2., **k):
    """dalsza gałąź tego samego id: zaczyna się dokładnie w wierzchołku osi G (zwróconej przez R.dodaj) najbliższym p0"""
    G = np.round(np.array(G, float), 2); s = na(G, p0); W = np.vstack([s[None], np.array(P, float)]); W = rowno(krzywa(W, 1.), krok)
    if S_ is not None: W = po_powierzchni(W, S_, o)
    W[0] = s; return R.dodaj(id, W, r, od=id, cz=cz, **k)
class Kosc:
    """członek palca lub kość śródstopia: punkty na jego bokach; bok −1 = przyśrodkowy (ku paluchowi), +1 = boczny; dl 1 = podeszwa, −1 = grzbiet"""
    def __init__(s, nazwa, os_=None):
        s.v = siatka(nazwa)[0].astype(float); s.c = (s.v.min(0)+s.v.max(0))/2; a = np.array(os_, float) if os_ is not None else np.linalg.svd(s.v-s.v.mean(0), full_matrices=False)[2][0]; a = a*np.sign(a@L_); s.a = a/np.linalg.norm(a)
        t = (s.v-s.c)@s.a; s.t0, s.t1 = t.min(), t.max(); d = np.array([0, 0, -1.]); d = d-s.a*(d@s.a); s.d = d/np.linalg.norm(d); w = np.cross(s.a, s.d); s.w = w*np.sign(w@W_)
    def p(s, t, bok, dl=.5, o=1.5):
        x = s.t0+t*(s.t1-s.t0); u = s.v-s.c; tt = u@s.a; q = u[abs(tt-x) < max(2., .12*(s.t1-s.t0))]; A, D = q@s.w, q@s.d; c = s.c+s.a*x+s.w*(A.max()+A.min())/2+s.d*(D.max()+D.min())/2
        return c+s.w*bok*((A.max()-A.min())/2+o)+s.d*dl*((D.max()-D.min())/2+o*.8)
    def bok(s, bok, dl=.55, o=1.4, ts=(.14, .5, .87)):
        """trzy punkty wzdłuż boku członka; środkowy nie wchodzi w talię trzonu"""
        A = [s.p(t, bok, dl, o) for t in ts]; h = [abs((a-s.c)@s.w) for a in A]; A[1] = A[1]+s.w*bok*max(0, .82*(h[0]+h[2])/2-h[1]+.3); return A
def cc(n): v = siatka(n)[0]; return (v.min(0)+v.max(0))/2
MT = [Kosc(n) for n in SRO]; PP, PS, PD = [], [], []
for i, n in enumerate(PALN):
    a, b, c = 'Proximal phalanx of left '+n, 'Middle phalanx of left '+n, 'Distal phalanx of left '+n
    if i == 0: PP.append(Kosc(a, cc(c)-cc(a))); PS.append(None); PD.append(Kosc(c, cc(c)-cc(a)))
    else: PP.append(Kosc(a, cc(b)-cc(a))); PS.append(Kosc(b, cc(c)-cc(a))); PD.append(Kosc(c, cc(c)-cc(b)))
