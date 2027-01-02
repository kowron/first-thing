"""Narzędzia regionu zoladek: cewy (rury o dowolnym przekroju), płyty, łatki, izolinie, pola wokselowe."""
import os, sys, numpy as np
for z in ('OMP_NUM_THREADS', 'OPENBLAS_NUM_THREADS', 'NUMBA_NUM_THREADS'): os.environ.setdefault(z, '1')
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, T3+'/cialo'); sys.path.insert(0, T3+'/lib')
from siatki import *; from baza import krzywa, rowno
from scipy.ndimage import gaussian_filter as gf, gaussian_filter1d as g1, map_coordinates as _mc
from scipy.spatial import cKDTree
def dl(P): return np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
def probka(S, F, P): return _mc(np.asarray(F, 'f4'), ((np.asarray(P)-S.x0)/S.h).T, order=1, mode='nearest')
def gladkie(f, t, ile=6):
    import swiatlo; return swiatlo.rozmyj(np.asarray(f, float), t, ile, .6)
def rozmyte(f, v, r=4., ile=2):
    """średnia pola z kuli o promieniu r (gładkie izolinie, bez ząbków siatki)"""
    j = cKDTree(v).query(v, k=max(12, int(28*(r/4.)**2)), distance_upper_bound=r); w = np.where(np.isfinite(j[0]), 1-j[0]/r, 0.); k = np.minimum(j[1], len(v)-1); f = np.asarray(f, float)
    for _ in range(ile): f = (np.clip(f, -8, 8)[k]*w).sum(1)/w.sum(1)
    return f
def norma(v): return v/np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
def przytnij(v, t, f):
    """część siatki, gdzie f > 0; brzeg gładki (cięcie trójkątów po izolinii)"""
    v = np.asarray(v, float); f = np.where(np.abs(f) < 1e-6, 1e-6, f); V = [v]; n = len(v); T = []; pam = {}; q = [n]
    dod = []
    def e(a, b):
        k = (a, b) if a < b else (b, a)
        if k not in pam: u = f[a]/(f[a]-f[b]); pam[k] = q[0]; q[0] += 1; dod.append(v[a]+(v[b]-v[a])*u)
        return pam[k]
    p = f[t] > 0; c = p.sum(1); T.append(t[c == 3])
    N = []
    for i in np.where((c == 1) | (c == 2))[0]:
        a, b, d = t[i]
        for _ in range(3):
            if c[i] == 1 and f[a] > 0 or c[i] == 2 and f[a] < 0: break
            a, b, d = b, d, a
        x, y = e(a, b), e(a, d)
        if c[i] == 1: N.append((a, x, y))
        else: N += [(x, b, d), (x, d, y)]
    v2 = np.concatenate([v, np.array(dod).reshape(-1, 3)]); t2 = np.concatenate([T[0], np.array(N, 'i8').reshape(-1, 3)]); return zwarta(v2, t2)
def bez_wysp(f, t, ile=260):
    """małe dziury i okruchy podziału (wyspy o jednym znaku) przyłączone do otoczenia"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
    f = np.array(f, float); e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); p = f > 0; m = p[e[:, 0]] == p[e[:, 1]]; n, l = cc(coo_matrix((np.ones(m.sum()), (e[m, 0], e[m, 1])), shape=(len(f),)*2), False); c = np.bincount(l); z = c[l] < ile
    if (p & ~z).any(): f[z] = np.where(p[z], -.4, .4)
    return f
def brzeg_gladki(a, t, v, N, ile=14):
    """wygładza brzeg łatki wzdłuż pętli brzegowych i dociąga go z powrotem do powierzchni v (normalne N)"""
    from scipy.spatial import cKDTree
    e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1); u, c = np.unique(e, axis=0, return_counts=True); b = u[c == 1]
    if not len(b): return a
    s = {}
    for i, j in b: s.setdefault(int(i), []).append(int(j)); s.setdefault(int(j), []).append(int(i))
    k = np.array([i for i in s if len(s[i]) == 2]); n = np.array([s[i] for i in k]); a = np.array(a, float); T = cKDTree(v)
    for it in range(ile):
        a[k] = .4*a[k]+.3*(a[n[:, 0]]+a[n[:, 1]])
        if it % 4 == 3 or it == ile-1: j = T.query(a[k])[1]; m = N[j]; a[k] -= m*np.einsum('ij,ij->i', a[k]-v[j], m)[:, None]
    return a
def izolinie(v, t, f, min_dl=15.):
    """łamane f = 0 na siatce, od najdłuższej"""
    f = np.where(np.abs(f) < 1e-6, 1e-6, f); p = f[t] > 0; c = p.sum(1); sas = {}; pt = {}
    for i in np.where((c == 1) | (c == 2))[0]:
        k = []
        for a, b in ((0, 1), (1, 2), (2, 0)):
            a, b = int(t[i, a]), int(t[i, b])
            if (f[a] > 0) != (f[b] > 0):
                q = (min(a, b), max(a, b)); k.append(q)
                if q not in pt: u = f[a]/(f[a]-f[b]); pt[q] = v[a]+(v[b]-v[a])*u
        sas.setdefault(k[0], []).append(k[1]); sas.setdefault(k[1], []).append(k[0])
    L = []; byl = set()
    for st in sorted(sas, key=lambda q: len(sas[q])):
        if st in byl: continue
        l = [st]; byl.add(st)
        while True:
            n = [q for q in sas[l[-1]] if q not in byl]
            if not n: break
            l.append(n[0]); byl.add(n[0])
        P = np.array([pt[q] for q in l]); zam = len(l) > 3 and l[0] in sas[l[-1]]
        if zam: P = np.vstack([P, P[:1]])
        d = np.linalg.norm(np.diff(P, axis=0), axis=1).sum()
        if d > min_dl: L.append((d, P, zam))
    return [(P, z) for d, P, z in sorted(L, key=lambda a: -a[0])]
def plyta(U, V):
    """zamknięta płyta między powierzchnią zewnętrzną U i wewnętrzną V (te same siatki n×m)"""
    n, m = U.shape[:2]; v = np.concatenate([U.reshape(-1, 3), V.reshape(-1, 3)]); I = np.arange(n*m).reshape(n, m); q = n*m; F = []
    a, b, c, d = I[:-1, :-1].ravel(), I[1:, :-1].ravel(), I[1:, 1:].ravel(), I[:-1, 1:].ravel(); F += [np.c_[a, b, c], np.c_[a, c, d], np.c_[a, c, b]+q, np.c_[a, d, c]+q]
    br = np.r_[I[0, :], I[1:, -1], I[-1, -2::-1], I[-2:0:-1, 0]]; x, y = br, np.roll(br, -1); F += [np.c_[x, y, y+q], np.c_[x, y+q, x+q]]; t = np.concatenate(F)
    from siatki import objetosc
    if objetosc(v-v.mean(0), t) < 0: t = t[:, ::-1]
    return v, t
def lacz(L):
    V, T, q = [], [], 0
    for v, t in L: V.append(v); T.append(t+q); q += len(v)
    return np.concatenate(V), np.concatenate(T)
def rurka(P, r, boki=10):
    from baza import rura; v, t = rura(P, r, boki); n = len(v); v = np.vstack([v, P[:1], P[-1:]]); k = boki; e = n-k; a = np.arange(k); b = (a+1) % k; t = np.vstack([t, np.c_[b, a, np.full(k, n)], np.c_[e+a, e+b, np.full(k, n+1)]]); return v.astype(float), t.astype('i8')
def elipsoida(c, a, kier=(0, 0, 1), n=1):
    import trimesh; m = trimesh.creation.icosphere(subdivisions=n); k = np.array(kier, float); k /= np.linalg.norm(k); x = np.cross(k, [.3, .8, .2]); x /= np.linalg.norm(x); y = np.cross(k, x); return np.array(c, float)+m.vertices@np.diag(a)@np.stack([x, y, k]), np.array(m.faces, 'i8')
CZOL_T = [0, .986, .1676, -134.4]      # cięcie czołowe przez całe światło tchawicy (oś idzie w dół i ku tyłowi) i oba oskrzela główne
def ramki(P, start=None, skret=None):
    """styczne i ramka przenoszona równolegle (n0 możliwie w kierunku start): T, A, B; skret = dodatkowy kąt na punkt [rad]"""
    P = np.asarray(P, float); T = norma(np.gradient(P, axis=0)); a = np.array(start if start is not None else [0, -1., 0], float); a = a-T[0]*(a@T[0])
    if np.linalg.norm(a) < .1: a = np.cross(T[0], [1., 0, 0])
    a /= np.linalg.norm(a); A = np.zeros_like(P)
    for i in range(len(P)): a = a-T[i]*(a@T[i]); a /= np.linalg.norm(a); A[i] = a
    B = np.cross(T, A)
    if skret is not None: c, s = np.cos(skret)[:, None], np.sin(skret)[:, None]; A, B = c*A+s*B, c*B-s*A
    return T, A, B
def ku(P, T, K, gl=8):
    """ramka, której A zwrócone jest (możliwie) w kierunkach K [n,3] – np. ku krezce; wygładzona wzdłuż osi"""
    A = K-T*np.einsum('ij,ij->i', K, T)[:, None]; A = norma(A)
    for _ in range(3): A = g1(A, gl, axis=0, mode='nearest'); A = norma(A-T*np.einsum('ij,ij->i', A, T)[:, None])
    return A, np.cross(T, A)
def cewa(P, A, B, R, kat=None, konce=True, kula=0.):
    """powierzchnia cewy: R – promień skalar | [n] | [n,m]; kat [m] (rad, 0 = kierunek A); konce: zamknięte wachlarzami (kula>0 – zaokrąglone). Zwraca siatkę G [n,m,3] i (v,t) zamkniętą"""
    P = np.asarray(P, float); n = len(P); kat = np.linspace(0, 2*np.pi, 14, endpoint=False) if kat is None else np.asarray(kat); m = len(kat); R = np.broadcast_to(np.asarray(R, float).reshape(-1, 1) if np.ndim(R) == 1 else R, (n, m)); G = P[:, None]+R[..., None]*(np.cos(kat)[None, :, None]*A[:, None]+np.sin(kat)[None, :, None]*B[:, None]); return G, zamknij(G, konce, P[0], P[-1])
def zamknij(G, konce=True, c0=None, c1=None):
    n, m = G.shape[:2]; I = np.arange(n*m).reshape(n, m); J = np.roll(I, -1, 1); a, b, c, d = I[:-1].ravel(), J[:-1].ravel(), J[1:].ravel(), I[1:].ravel(); F = [np.c_[a, b, c], np.c_[a, c, d]]; v = G.reshape(-1, 3)
    if konce:      # denka mają własne punkty brzegu (ostra krawędź, bez cienia na styku odcinków)
        q = len(v); v = np.vstack([v, G[0], G[-1], c0 if c0 is not None else G[0].mean(0), c1 if c1 is not None else G[-1].mean(0)]); k = np.arange(m); l = np.roll(k, -1); F += [np.c_[q+l, q+k, np.full(m, q+2*m)], np.c_[q+m+k, q+m+l, np.full(m, q+2*m+1)]]
    t = np.concatenate(F)
    if konce and objetosc(v-v.mean(0), t) < 0: t = t[:, ::-1]
    return v, t
def powloka(G, H, zam=True):
    """zamknięta powłoka (rura o grubej ścianie, otwarte końce wykończone pierścieniem) między siatkami G (zewn.) i H (wewn.); zam – siatki domknięte w kącie"""
    if zam: G = np.concatenate([G, G[:, :1]], 1); H = np.concatenate([H, H[:, :1]], 1); n, m = G.shape[:2]
    v, t = plyta(G, H); v, t = zgrzej(v, t, 1e-4) if zam else (v, t); return (v, t) if objetosc(v-v.mean(0), t) > 0 else (v, t[:, ::-1])
def lata_cewy(P, A, B, R, kat, od=.3):
    """łatka (otwarta powierzchnia) nad cewą"""
    G = P[:, None]+(R[..., None]+od)*(np.cos(kat)[None, :, None]*A[:, None]+np.sin(kat)[None, :, None]*B[:, None]); n, m = G.shape[:2]; I = np.arange(n*m).reshape(n, m); a, b, c, d = I[:-1, :-1].ravel(), I[:-1, 1:].ravel(), I[1:, 1:].ravel(), I[1:, :-1].ravel(); return G.reshape(-1, 3), np.concatenate([np.c_[a, b, c], np.c_[a, c, d]])
def na_zewn(v, t, c):
    """ustawia zwrot trójkątów łatki tak, żeby normalne szły od punktów c (oś)"""
    n = normalne(v, t); k = v-np.asarray(c)[cKDTree(c).query(v)[1]]; return (v, t) if (n*k).sum() > 0 else (v, t[:, ::-1])
