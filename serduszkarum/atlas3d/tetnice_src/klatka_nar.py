"""pomoce regionu klatka: ściana klatki od środka, krawędzie żeber, gałęzie zaczynające się dokładnie w wierzchołku pnia"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
import trimesh
N12 = 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth'.split()
_S = {}
def S(*n, lekko=0):
    k = (n, lekko)
    if k not in _S: _S[k] = Pow(list(n), lekko=lekko)
    return _S[k]
MOSTEK = ('Manubrium', 'Body of sternum', 'Xiphoid process'); CHRZ = tuple(f'Left {a} costal cartilage' for a in N12[:7]); ZEB = tuple(f'Left {a} rib' for a in N12)
def przekroj(m, p, n):
    s = m.section(plane_origin=np.array(p, float), plane_normal=np.array(n, float)); return [] if s is None else [np.array(e) for e in s.discrete]
def krawedz_mostka(z):
    e = [q for b in MOSTEK for q in przekroj(S(b).m, (0, -180, z), (0, 0, 1))]; return max(q[:, 0].max() for q in e) if e else np.nan
def przod_od_srodka(x, z, co=MOSTEK+CHRZ+ZEB, y0=-125):
    """y pierwszego trafienia promienia biegnącego od środka klatki ku przodowi"""
    h = S(*co).promien((x, y0, z), (0, -1, 0)); return h[0][1] if len(h) else np.nan
_K = {}
def zebro(n, strona=1):
    """krawędź dolna i górna żebra n (lewego): dict(os, dol, gora, wewn) – punkty wzdłuż żebra od głowy do chrząstki; dol = miejsce tętnicy przy dolnym brzegu od strony wewnętrznej"""
    if n in _K: return _K[n]
    m = S(ZEB[n-1]).m; P = os_z_siatki(ZEB[n-1], start=(14, -60, {1: 1366, 2: 1350}.get(n, 0)) if n < 3 else m.vertices[np.argmin(m.vertices[:, 0]+(m.vertices[:, 1] < -110)*999)], krok=4.)[0]['os']; P = rowno(gladz(P, None, 1.5), 4.); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; D, G, O, I = [], [], [], []
    for p, t in zip(P, T):
        E = [e for e in przekroj(m, p, t) if np.linalg.norm(e.mean(0)-p) < 14]
        if not E: continue
        e = max(E, key=len); dn = np.array([0, 0, -1.])-t*np.dot([0, 0, -1.], t); dn /= np.linalg.norm(dn); c = np.array([0, -105., p[2]])-p; c -= t*(c@t); c -= dn*(c@dn); c /= max(np.linalg.norm(c), 1e-6); q = e-p; a = q@dn; b = q@c
        k = a > a.max()-2.5; kg = a < a.min()+2.5; D.append(p+dn*(a.max()+.3)+c*(b[k].max()*.6+b[k].mean()*.4+.6)); G.append(p+dn*(a.min()-.6)+c*(b[kg].max()*.6+b[kg].mean()*.4+.6)); O.append(p); I.append(c)
    _K[n] = dict(os=np.array(O), dol=gladz(np.array(D), None, 1.6), gora=gladz(np.array(G), None, 1.6), wewn=np.array(I)); return _K[n]
def pas(nazwa, start, krok=4., do=(0, -105)):
    """jak zebro(), dla dowolnej podłużnej siatki (chrząstki żebrowe): krawędzie dolna/górna od strony wewnętrznej"""
    if nazwa in _K: return _K[nazwa]
    m = S(nazwa).m; P = os_z_siatki(nazwa, start=start, krok=3.)[0]['os']; P = rowno(gladz(P, None, 1.5), krok); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; D, G, O = [], [], []
    for p, t in zip(P, T):
        E = [e for e in przekroj(m, p, t) if np.linalg.norm(e.mean(0)-p) < 14]
        if not E: continue
        e = max(E, key=len); dn = np.array([0, 0, -1.])-t*np.dot([0, 0, -1.], t); dn /= np.linalg.norm(dn); c = np.array([do[0], do[1], p[2]])-p; c -= t*(c@t); c -= dn*(c@dn); c /= max(np.linalg.norm(c), 1e-6); q = e-p; a = q@dn; b = q@c
        k = a > a.max()-2.5; kg = a < a.min()+2.5; D.append(p+dn*(a.max()+.3)+c*(b[k].max()*.6+b[k].mean()*.4+.6)); G.append(p+dn*(a.min()-.6)+c*(b[kg].max()*.6+b[kg].mean()*.4+.6)); O.append(p)
    _K[nazwa] = dict(os=np.array(O), dol=gladz(np.array(D), None, 1.6), gora=gladz(np.array(G), None, 1.6)); return _K[nazwa]
def luk(P): return np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.array(P, float), axis=0), axis=1))]
def przy(P, s):
    """punkt(y) łamanej w odległości s [mm] od początku"""
    P = np.array(P, float); d = luk(P); return np.stack([np.interp(s, d, P[:, k]) for k in range(3)], -1)
def od_osi(P, osie, m=.6, n=6):
    """odsuwa punkty (poza pierwszym) od osi grubych naczyń: osie = [(P, r)]; m = odstęp"""
    P = np.array(P, float)
    for _ in range(n):
        ruch = False
        for Q, r in osie:
            Q = np.array(Q, float); r = _rr(r, len(Q)); D = np.linalg.norm(P[:, None]-Q[None], axis=2); j = D.argmin(1); d = D[np.arange(len(P)), j]; b = (d < r[j]+m) & (np.arange(len(P)) > 0)
            if b.any(): v = P[b]-Q[j[b]]; P[b] = Q[j[b]]+v/np.maximum(np.linalg.norm(v, axis=1), 1e-6)[:, None]*(r[j[b]]+m)[:, None]; ruch = True
        if not ruch: break
        P = gladz(P, None, .7)
    return P
def _rr(r, n): r = np.atleast_1d(np.array(r, float)); return np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r)
def wypchnij(P, S_, o=1.3, n=10, g=.7):
    """jak po_powierzchni, ale do skutku: punkty w bryle albo bliżej niż o wychodzą na zewnątrz, wygładzanie słabnie"""
    P = np.array(P, float)
    for i in range(n):
        p, d, nn = S_.najblizej(P); s = d*np.sign(np.einsum('ij,ij->i', P-p, nn)+1e-9); m = s < o-.05; m[0] = False
        if not m.any(): break
        P[m] = p[m]+nn[m]*o; P = gladz(P, None, g*(1-i/n)) if i < n-1 else P
    return P
