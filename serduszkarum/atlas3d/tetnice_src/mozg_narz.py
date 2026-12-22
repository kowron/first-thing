"""Narzędzia regionu „mozg”: siatki wyświetlanego ciała, Mapa powierzchni (drogi naczyń bruzdami), rdzeń, zaczepianie gałęzi."""
import sys, os, json, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib')
from tetnice import *
import trimesh
from scipy.ndimage import gaussian_filter, gaussian_filter1d, distance_transform_edt, grey_closing
_CI = {}
def cialo(*id_str, paczka='mozg'):
    """siatka obiektów tak, jak je widzi użytkownik: 'most', 'plat-potyliczny:L' … (cache z _mozg_cialo.mjs)"""
    if paczka not in _CI:
        m = json.load(open(f'{T3}/cache/mozg_cialo_{paczka}.json')); b = np.fromfile(f'{T3}/cache/mozg_cialo_{paczka}.bin', 'u1'); n = m['n']*12
        _CI[paczka] = (np.frombuffer(b[:n].tobytes(), '<f4').reshape(-1, 3), np.frombuffer(b[n:n+m['m']*4].tobytes(), '<u4').reshape(-1, 3), m['o'])
    V, T, O = _CI[paczka]; F = []
    for q in id_str:
        i, _, s = q.partition(':'); L = [o for o in O if o['id'] == i and (not s or o['str'] == s)]; assert L, q
        F += [T[o['t'][0]//3:(o['t'][0]+o['t'][1])//3] for o in L]
    F = np.concatenate(F); u, j = np.unique(F, return_inverse=True); return V[u].astype(float), j.reshape(-1, 3)
class PowC(Pow):
    def __init__(s, *q, paczka='mozg'): s.m = trimesh.Trimesh(*cialo(*q, paczka=paczka), process=False)
ZAKRETY = ['zakret-czolowy-gorny', 'zakret-czolowy-srodkowy', 'zakret-czolowy-dolny', 'zakrety-oczodolowe', 'zakret-przedsrodkowy', 'zakret-zasrodkowy', 'placik-ciemieniowy-gorny', 'zakret-nadbrzezny', 'zakret-katowy', 'plat-potyliczny', 'zakret-skroniowy-gorny', 'zakret-skroniowy-srodkowy', 'zakret-skroniowy-dolny', 'zakret-wrzecionowaty', 'zakret-przyhipokampowy', 'zakret-obreczy']
POLKULA = [z+':L' for z in ZAKRETY]
j_ = lambda v: np.array(v, float)/np.linalg.norm(v)
class Mapa:
    """powierzchnia widziana z zewnątrz wokół środka c w kierunku d0: promień ρ(a,e). droga() prowadzi naczynie bruzdami (najtańsza droga po dolinach) i kładzie je na powierzchni"""
    def __init__(s, q, c, d0, gora=(0, 0, 1), amax=95, emax=75, st=1.2, dal=150, sig=5., moc=.55):
        s.c = np.array(c, float); s.d = j_(d0); g = np.array(gora, float); s.u = j_(g-s.d*g.dot(s.d)); s.b = np.cross(s.u, s.d); s.st, s.am, s.em = st, amax, emax
        s.A = np.arange(-amax, amax+.1, st); s.E = np.arange(-emax, emax+.1, st); a, e = np.meshgrid(np.radians(s.A), np.radians(s.E), indexing='ij'); D = s.kier(a.ravel(), e.ravel())
        def prom(q, z):
            v, t = cialo(*q); m = trimesh.Trimesh(v*[z, 1, 1], t, process=False); p, i, _ = m.ray.intersects_location(s.c+D*dal, -D, multiple_hits=False); R = np.full(len(D), np.nan); R[i] = np.linalg.norm(p-s.c, axis=1); R[R > dal-1] = np.nan; return R.reshape(a.shape)
        R = prom(q, 1); Rp = prom([x.replace(':L', ':P') for x in q], -1); R = np.where(np.isfinite(Rp) & (Rp > R), np.minimum(Rp, R+1.3), R); s.ok = np.isfinite(R)      # prawa strona bazy bywa o ok. 1 mm szersza, a prawe naczynia są lustrem lewych
        ix = distance_transform_edt(~s.ok, return_distances=False, return_indices=True); s.R = R[tuple(ix)]; W = gaussian_filter(s.ok.astype(float), sig)+1e-6; v = np.where(s.ok, s.R-gaussian_filter(np.where(s.ok, s.R, 0), sig)/W, 0); s.dol = v
        z = max(3, int(round(4/st))|1); s.Rg = gaussian_filter(grey_closing(s.R, (z, z)), 1.2/st)            # powierzchnia z przymkniętymi najwęższymi szczelinami – na niej leżą naczynia
        P = s.c+D*s.R.reshape(-1, 1); n, k = s.ok.shape; N = np.arange(n*k).reshape(n, k); f = np.clip(np.exp(moc*v), .3, 4).ravel(); I, J, WW = [], [], []
        for dx, dy in((1, 0), (0, 1), (1, 1), (1, -1), (1, 2), (2, 1), (1, -2), (2, -1)):
            A_ = N[:n-dx, max(0, -dy):k-max(0, dy)]; B_ = N[dx:, max(0, dy):k-max(0, -dy)] if dy >= 0 else N[dx:, :k+dy]; A_, B_ = A_.ravel(), B_.ravel(); o = s.ok.ravel()[A_] & s.ok.ravel()[B_]; A_, B_ = A_[o], B_[o]
            I.append(A_); J.append(B_); WW.append(np.linalg.norm(P[A_]-P[B_], axis=1)*(f[A_]+f[B_])/2)
        I, J, WW = map(np.concatenate, (I, J, WW)); s.P = P; s.G = coo_matrix((np.r_[WW, WW], (np.r_[I, J], np.r_[J, I])), shape=(n*k, n*k)).tocsr(); s.k = k
    def kier(s, a, e): a, e = np.atleast_1d(a), np.atleast_1d(e); return np.cos(e)[:, None]*(np.cos(a)[:, None]*s.d+np.sin(a)[:, None]*s.b)+np.sin(e)[:, None]*s.u
    def ae(s, p): q = np.atleast_2d(p)-s.c; q = q/np.linalg.norm(q, axis=1)[:, None]; return np.degrees(np.arctan2(q@s.b, q@s.d)), np.degrees(np.arcsin(np.clip(q@s.u, -1, 1)))
    def wezel(s, p):
        a, e = s.ae(p); i = int(np.clip(round((a[0]+s.am)/s.st), 0, len(s.A)-1)); j = int(np.clip(round((e[0]+s.em)/s.st), 0, len(s.E)-1))
        if not s.ok[i, j]: q = np.argwhere(s.ok); i, j = q[np.argmin(((q-[i, j])**2).sum(1))]
        return i*s.k+j
    def rho(s, a, e):
        from scipy.ndimage import map_coordinates; return map_coordinates(s.Rg, [(np.array(a)+s.am)/s.st, (np.array(e)+s.em)/s.st], order=1, mode='nearest')
    def poloz(s, P, ods, wyg=1.5):
        """punkty -> na powierzchnię, środek osi `ods` mm nad nią"""
        P = np.array(P, float); a, e = s.ae(P); P = s.c+s.kier(np.radians(a), np.radians(e))*(s.rho(a, e)+ods)[:, None]
        for _ in range(4):                                                   # wygładzanie w przestrzeni, bez zapadania się pod korę
            P = gladz(P, None, wyg) if len(P) > 4 else P; a, e = s.ae(P); d = s.rho(a, e)+ods-np.linalg.norm(P-s.c, axis=1); d[[0, -1]] = 0; P = P+s.kier(np.radians(a), np.radians(e))*(np.clip(d-.35, 0, 9)+np.clip(d+1.2, -9, 0))[:, None]
        return P
    def droga(s, pkt, r, ods=None, wyg=1.3, krok=1.2):
        """droga bruzdami przez kolejne punkty 3D (rzutowane promieniście)"""
        W = [s.wezel(p) for p in pkt]; L = []
        for a, b in zip(W[:-1], W[1:]):
            d, pop = dijkstra(s.G, indices=a, return_predecessors=True); t = [b]
            while t[-1] != a and pop[t[-1]] >= 0: t.append(int(pop[t[-1]]))
            L += t[::-1][(1 if L else 0):]
        P = rowno(s.P[L], krok); P = gladz(P, None, wyg) if len(P) > 4 else P; return s.poloz(P, float(np.mean(np.atleast_1d(r)))*.6 if ods is None else ods)
def lagodz(P, kat=34., krok=1., sig=1.2):
    """usuwa ostre załamania i cofnięcia: wygładza (z zachowaniem końców), aż największy kąt na kroku 1,5 mm < kat"""
    P = rowno(P, krok)
    for i in range(12):
        T = np.diff(rowno(P, 1.5), axis=0); L = np.linalg.norm(T, axis=1); T /= np.maximum(L, 1e-9)[:, None]
        if len(T) < 2 or np.degrees(np.arccos(np.clip(np.einsum('ij,ij->i', T[1:], T[:-1]), -1, 1))).max() < kat: break
        P = rowno(gladz(P, None, sig), krok) if len(P) > 4 else P
    return P
R = Region('mozg'); OS = {}; RR = {}
def dod(id, P, r, cz=0, **k):
    R.dodaj(id, P, r, cz=cz, **k); n = R.n[-1]; key = (id, cz) if n['str'] != 'P' else (id, cz, 'P'); OS[key] = np.array(n['os']).reshape(-1, 3); RR[key] = np.array(n['r']); return OS[key]
def na(id, p, cz=0, koniec=False):
    """wierzchołek osi (id, cz) najbliższy p – dokładny początek gałęzi (nigdy ostatni, żeby `sklej` nie zapętlił)"""
    Q = OS[id, cz][:-1]; return Q[np.argmin(np.linalg.norm(Q-np.array(p, float), axis=1))]
def rna(id, p, cz=0): return float(RR[id, cz][np.argmin(np.linalg.norm(OS[id, cz]-np.array(p, float), axis=1))])
def zlacz(A, P, n=4):
    """droga dojścia A (lista punktów, pierwszy = początek dokładny) gładko przechodząca w gotową drogę P"""
    A = [np.array(a, float) for a in A]; P = np.array(P); return np.vstack([krzywa(np.array(A+[P[0], P[min(n, len(P)-1)]]), 1.)[:-1], P[min(n, len(P)-1):]]) if len(P) > n+1 else krzywa(np.vstack([A, P]), 1.)
def fala(P, amp, okres, faza=0., plask=None, krok=.8):
    P = rowno(krzywa(P, krok), krok); d = np.arange(len(P))*krok; T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]
    n = np.cross(T, np.array(plask if plask is not None else (0.3, 0.2, 1.), float)); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-6)[:, None]; b = np.cross(T, n)
    g = np.clip(np.minimum(d, d[-1]-d)/(okres*.6), 0, 1); return P+(n*np.sin(2*np.pi*d/okres+faza)[:, None]+.35*b*np.sin(2*np.pi*d/okres*1.4+faza*2)[:, None])*(amp*g)[:, None]
_OB = {k: [np.array(a['os']) for a in v] for k, v in json.load(open(T3+'/cache/mozg_osie.json')).items()}
def baza_os(f, start=None, nr=0):
    """oś siatki bazy (plik …M = lewa), zwrócona od strony `start`"""
    if f not in _OB: _OB[f] = [a['os'] for a in os_z_siatki(f, krok=1.5, min_gal=3)]
    P = _OB[f][nr]; return P[::-1] if start is not None and np.linalg.norm(P[0]-np.array(start)) > np.linalg.norm(P[-1]-np.array(start)) else P
