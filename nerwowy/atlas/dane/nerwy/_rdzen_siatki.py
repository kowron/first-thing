"""Siatki do okolic rdzenia: powierzchnia rdzenia z bruzdami, słupy (bryły z przekrojów), cienkie rurki o oszczędnej liczbie trójkątów."""
from _rdzen_korzenie import *; from _bryly_wspolne import zwrot, normalne, zloz, cien, czysta, zapisz_tk, wczytaj_tk, tk
def rdp(P_, blad):
    """łamana z tylu punktów, ile naprawdę trzeba (odchylenie do blad mm)"""
    P_ = np.asarray(P_, float); m = np.zeros(len(P_), bool); m[[0, -1]] = True; S = [(0, len(P_)-1)]
    while S:
        a, b = S.pop()
        if b-a < 2: continue
        q = P_[a+1:b]-P_[a]; k = P_[b]-P_[a]; l = k@k; d = np.linalg.norm(q-np.outer(np.clip(q@k/max(l, 1e-9), 0, 1), k), axis=1); i = int(d.argmax())
        if d[i] > blad: m[a+1+i] = True; S += [(a, a+1+i), (a+1+i, b)]
    return np.nonzero(m)[0]
def tubki(L, boki=5, blad=.12, dlmax=9.):
    """rurki wzdłuż łamanych [(P, r – liczba, para albo ciąg)] jako jedna siatka (v, t, n)"""
    V, T, N, o = [], [], [], 0; w = np.linspace(0, 2*np.pi, boki, endpoint=False); cw, sw = np.cos(w), np.sin(w); k = np.arange(boki); k2 = (k+1) % boki
    for P_, r in L:
        P_ = np.asarray(P_, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P_, axis=0), axis=1))]; r = np.interp(d/max(d[-1], 1e-9), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); i = rdp(np.c_[P_, r*1.5], blad); j = [i[0]]
        for q in i[1:]:
            n = int(np.ceil((d[q]-d[j[-1]])/dlmax)); j += [int(np.abs(d-(d[j[-1]]*(1-s/n)+d[q]*s/n)).argmin()) for s in range(1, n)] if n > 1 else []; j.append(q)
        j = np.unique(j); X = np.gradient(P_, axis=0)[j]; X /= np.maximum(np.linalg.norm(X, axis=1), 1e-9)[:, None]; Q, R = P_[j], r[j]; m = len(j); a = np.cross(X[0], [.31, .5, .81]); A = []
        for x in X: a = a-x*(a@x); a = a/max(np.linalg.norm(a), 1e-9); A.append(a)
        A = np.array(A); B = np.cross(X, A); n = A[:, None]*cw[None, :, None]+B[:, None]*sw[None, :, None]; V += [(Q[:, None]+n*R[:, None, None]).reshape(-1, 3), Q[:1]-X[:1]*R[0]*.7, Q[-1:]+X[-1:]*R[-1]*.7]; N += [n.reshape(-1, 3), -X[:1], X[-1:]]; q = np.arange(m-1)[:, None]*boki
        T.append(o+np.concatenate([np.stack([q+k, q+k2, q+boki+k], -1).reshape(-1, 3), np.stack([q+k2, q+boki+k2, q+boki+k], -1).reshape(-1, 3), np.c_[np.full(boki, m*boki), k2, k], np.c_[np.full(boki, m*boki+1), (m-1)*boki+k, (m-1)*boki+k2]])); o += m*boki+2
    v, t, n = np.concatenate(V), np.concatenate(T), np.concatenate(N); return v, zwrot(v, t, n), n
def plat_pol(F, wzdluz_zamk=False):
    """siatka z tablicy punktów (m, k, 3): (v, t) – wiersze to kolejne przekroje"""
    m, k = F.shape[:2]; i = np.arange(m-1)[:, None]*k; j = np.arange(k if wzdluz_zamk else k-1)[None]; j2 = (j+1) % k; return F.reshape(-1, 3), np.concatenate([np.stack([i+j, i+j2, i+k+j], -1).reshape(-1, 3), np.stack([i+j2, i+k+j2, i+k+j], -1).reshape(-1, 3)])
def powierzchnia(Z, ile=24, n=4, rzezba=None):
    """lewa połowa powierzchni rdzenia na wysokościach Z: tablice (m, k, 3) punktów i normalnych oraz odsłonięcie; kolumny: dno szczeliny → warga → bok → bruzda pośrodkowa tylna"""
    F, UV = [], []
    for z in Z:
        q = obrys(z, ile, n); UV.append(q)
        if rzezba is not None: q = rzezba(z, q)
        F.append(P(z, q[:, 0], q[:, 1]))
    F, UV = np.array(F), np.array(UV); X = F.copy(); X[..., 0] = np.maximum(X[..., 0], x0(X[..., 2])); L = X[:, 1:4][:, ::-1].copy(); L[..., 0] = 2*x0(L[..., 2])-L[..., 0]; R = X[:, -4:-1][:, ::-1].copy(); R[..., 0] = 2*x0(R[..., 2])-R[..., 0]; E = np.concatenate([L, X, R], 1)
    du, dz = np.gradient(E, axis=1), np.gradient(E, axis=0); N = np.cross(du, dz)[:, 3:-3]; N /= np.maximum(np.linalg.norm(N, axis=2), 1e-9)[..., None]; c = X-np.array([P(z, 0, 0) for z in Z])[:, None]; s = np.sign((N*c)[:, n+2:-2].sum()); N = N*s
    m = np.array([min(1, float(ab(z)[0])/4) for z in Z])[:, None]; U_1 = UV[..., 0]; a_ = np.ones(U_1.shape); g = np.array([float(GLEB_P(z)) for z in Z])[:, None]; t = np.linspace(1, 0, n)[None]; a_[:, :n] = np.clip(.16+.74*(1-t*np.minimum(1, g/1.2))**1.5, .12, .9); a_[:, n] = np.minimum(a_[:, n], .93)
    tyl = UV[..., 1] > 0; wc = lambda x, c_, sz: np.exp(-((x-c_)/sz)**2); ub = np.array([float(UB(z)) for z in Z])[:, None]; gt = np.array([float(GLEB_T(z)) for z in Z])[:, None]; po = np.array([float(POSR(z)) for z in Z])[:, None]; a_ = a_*np.where(tyl, 1-np.clip(1.5*gt, 0, .52)*wc(U_1, 0, .32*m)-.42*wc(U_1, ub, .28*m)-1.1*po*wc(U_1, .47*ub, .22), 1); return X, N, a_, UV
def slup(Z, f, koniec=(True, True), zwez=.0):
    """bryła z zamkniętych przekrojów f(z) → (k, 2) mm na wysokościach Z (z malejące albo rosnące); zwraca (v, t, n)"""
    F = np.array([P(z, *f(z).T) for z in Z]); v, t = plat_pol(F, True); n = None; m, k = F.shape[:2]
    du, dz = np.roll(F, -1, 1)-np.roll(F, 1, 1), np.gradient(F, axis=0); N = np.cross(du, dz); N /= np.maximum(np.linalg.norm(N, axis=2), 1e-9)[..., None]; c = F-F.mean(1)[:, None]; N = N*(1 if (N*c).sum() > 0 else -1); V, T, M_ = [v], [t], [N.reshape(-1, 3)]; o = len(v)
    import shapely as sh
    for kon, i, zn in ((koniec[0], 0, 1), (koniec[1], m-1, -1)):
        if not kon: continue
        q = sh.Polygon(f(Z[i])).buffer(0); q = max(q.geoms, key=lambda s: s.area) if q.geom_type != 'Polygon' else q; A = np.array([np.asarray(x.exterior.coords)[:3] for x in sh.constrained_delaunay_triangles(q).geoms]).reshape(-1, 2); w = P(Z[i], *A.T); kier = rama(Z[i])[0][0]*(1 if Z[i] > Z[(i+1) % m if i == 0 else i-1] else -1); V.append(w); M_.append(np.tile(kier, (len(w), 1))); T.append(np.arange(len(w)).reshape(-1, 3)+o); o += len(w)
    v, t, n = np.concatenate(V), np.concatenate(T), np.concatenate(M_); return v, zwrot(v, t, n), n
