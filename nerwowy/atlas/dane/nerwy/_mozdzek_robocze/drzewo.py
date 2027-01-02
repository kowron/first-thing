"""Drzewo życia na płaskim przekroju móżdżku: istota biała rośnie w głąb każdego płacika jak nerwy w liściu, kora otacza ją równą warstwą, a tam, gdzie spotykają się dwie różne gałęzie, zostaje szczelina."""
import numpy as np, scipy.ndimage as nd; from scipy.spatial import cKDTree; from scipy.interpolate import CubicSpline
def rosnij(pnie, sektor, h, o0, los, wplyw=3.6, zjedz=.92, krok=.2, gest=24., odstep=.72, paki=1.65):
    """pnie – lista łamanych (n×2 mm) od korzenia; sektor – maska siatki [i, j] z oczkiem h i początkiem o0. Zwraca węzły, rodziców i promienie"""
    d = nd.distance_transform_edt(np.pad(sektor, 1))[1:-1, 1:-1]*h; I = np.argwhere(d > odstep); n = int(len(I)*h*h*gest); A = o0+(I[los.choice(len(I), min(n, len(I)), replace=False)]+los.uniform(0, 1, (min(n, len(I)), 2)))*h; P, R = [], []
    for k, L in enumerate(pnie):
        L = np.asarray(L, float); L = CubicSpline(np.arange(len(L)), L)(np.linspace(0, len(L)-1, 40)) if len(L) > 2 else L; s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))]; q = np.c_[[np.interp(np.arange(0, s[-1], krok), s, L[:, i]) for i in (0, 1)]].T
        for i, p in enumerate(q): R.append(len(P)-1 if i else (-1 if not k else int(np.linalg.norm(np.array(P)-p, axis=1).argmin()))); P.append(p)
    P = list(P); A = A[cKDTree(np.array(P)).query(A)[0] > zjedz]
    PK = [np.array(L[0], float) for L in pnie]                       # gdzie już wyrosła odnoga: następna dopiero kawałek dalej
    for _ in range(600):
        if not len(A): break
        Q = np.array(P); dd, j = cKDTree(Q).query(A); ok = dd < wplyw
        if not ok.any(): wplyw *= 1.6; continue
        v = A[ok]-Q[j[ok]]; v /= np.linalg.norm(v, axis=1)[:, None]; G = np.zeros((len(Q), 2)); np.add.at(G, j[ok], v); nowe = []
        for i in np.unique(j[ok]):
            g = G[i]; l = np.linalg.norm(g)
            if l < 1e-6: continue
            par = Q[i]-Q[R[i]] if R[i] >= 0 else g; par = par/max(np.linalg.norm(par), 1e-6); g = g/l*.85+par*.15+los.normal(0, .06, 2); p = Q[i]+g/np.linalg.norm(g)*krok; nowe.append((p, i))
        ile = 0; T = cKDTree(Q); ma = np.zeros(len(Q), bool); ma[np.array(R)[np.array(R) >= 0]] = True
        for u in los.permutation(len(nowe)):
            p, i = nowe[u]
            if T.query(p)[0] < krok*.45: continue
            if ma[i]:                                                          # pąk z boku gałęzi: nie za blisko innego po tej samej stronie
                par = Q[i]-Q[R[i]] if R[i] >= 0 else p-Q[i]; b = p-Q[i]; bok = np.sign(par[0]*b[1]-par[1]*b[0]); s = Q[i]+bok*1e3*0
                if any(np.hypot(*(k[:2]-Q[i])) < paki and (len(k) < 3 or k[2] == bok) for k in PK): continue
                PK.append(np.array([*Q[i], bok]))
            P.append(p); R.append(i); ile += 1
        A = A[cKDTree(np.array(P)).query(A)[0] > zjedz]
        if not ile: break
    P, R = np.array(P), np.array(R); r = np.full(len(P), 0.); lis = np.ones(len(P), bool); lis[R[R >= 0]] = False
    for i in range(len(P)-1, -1, -1):
        r[i] = (.15**2.35 if lis[i] else r[i]) if r[i] == 0 else r[i]
        if R[i] >= 0: r[R[i]] += r[i]
    return P, R, r**(1/2.35)
def przekroj(maska, sektory, rdzen, h, o0, rng=3, kora=1.05):
    """maska – wnętrze przekroju, sektory – {nazwa: (maska, pnie)}, rdzen – maska ciała rdzennego. Zwraca (biel 0–1, szczelina bool, sektor int)"""
    los = np.random.default_rng(rng); W_ = []; o = 0
    for k, (nz, (m, pnie)) in enumerate(sektory.items()): P, R, r = rosnij(pnie, m & maska, h, o0, los); W_.append((P, np.where(R >= 0, R+o, -1), r, np.full(len(P), k))); o += len(P); print(nz, len(P), flush=True)
    P, R, r, K = (np.concatenate([w[i] for w in W_]) for i in range(4)); gl = np.zeros(len(P))
    for i in range(len(P)):
        if R[i] >= 0: gl[i] = gl[R[i]]+np.linalg.norm(P[i]-P[R[i]])
    I = np.argwhere(np.ones_like(maska)); X = o0+(I+.5)*h; d, j = cKDTree(P).query(X, k=6); s = (d-r[j]); b = s.min(1); jj = j[:, 0]; B = b.reshape(maska.shape); J = jj.reshape(maska.shape)
    # szczelina: sąsiednie punkty bliższe dwóm gałęziom odległym od siebie wzdłuż drzewa
    pam = {}
    def daleko(a, c):
        if K[a] != K[c]: return 99.
        q = (a, c) if a < c else (c, a)
        if q not in pam:
            u, w = q; g = gl[u]+gl[w]
            while u != w:
                if gl[u] >= gl[w] and R[u] >= 0: u = R[u]
                elif R[w] >= 0: w = R[w]
                else: break
            pam[q] = g-2*gl[u]
        return pam[q]
    L_ = np.zeros(maska.shape)
    for dx, dy in ((1, 0), (0, 1)):
        a, c = J[:J.shape[0]-dx, :J.shape[1]-dy], J[dx:, dy:]; q = np.argwhere(a != c)
        for x, y in q:
            v = daleko(int(a[x, y]), int(c[x, y]))
            if v > 2.6: z = 2 if v >= 99 else 1; L_[x, y] = max(L_[x, y], z); L_[x+dx, y+dy] = max(L_[x+dx, y+dy], z)
    dl = nd.distance_transform_edt(L_ < 1)*h; dg = nd.distance_transform_edt(L_ < 2)*h; pow_ = nd.distance_transform_edt(maska)*h; sz = np.maximum(np.clip(.115-.008*pow_, .05, .115)-dl, np.clip(.24-.015*pow_, .09, .24)-dg); sz = np.where(rdzen, -1., np.minimum(nd.gaussian_filter(sz, .7), B-.1)); biel = nd.gaussian_filter(np.where(rdzen, np.maximum(-B, .3), -B), .7)
    return biel, sz, K[J], B
