"""Wspólne dla klocków skóry. Układ własny: 1 jednostka = 0,1 mm; x wzdłuż przedniej ściany, y w głąb klocka (przód −17), z w górę (0 – powierzchnia). Grubości i wielkości ciałek są w prawdziwych stosunkach, skrócona jest tylko tkanka podskórna."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1])]
from _bryly_wspolne import *; from scipy.spatial import cKDTree, Voronoi
ROB = Path('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zm'); ROB.mkdir(parents=True, exist_ok=True); XM, YM = 25., 17.; P0 = np.array([262., -140., 800.])
def rozrzut(d, rng, x=XM, y=YM, n=99999, prob=40000):
    """punkty na prostokącie nie bliżej siebie niż d"""
    W, S_ = [], {}
    for p in np.c_[rng.uniform(-x, x, prob), rng.uniform(-y, y, prob)]:
        k = (int(p[0]//d), int(p[1]//d))
        if any((o[0]-p[0])**2+(o[1]-p[1])**2 < d*d for i in (-1, 0, 1) for j in (-1, 0, 1) for o in S_.get((k[0]+i, k[1]+j), [])): continue
        S_.setdefault(k, []).append(p); W.append(p)
        if len(W) >= n: break
    return np.array(W)
def falki(rng, n=26, lo=3., hi=14., wym=2):
    """gładki nieregularny przebieg: suma fal o losowych kierunkach, wartości ok. −1…1"""
    k = rng.normal(size=(n, wym)); k /= np.linalg.norm(k, axis=1)[:, None]; k *= (2*np.pi/np.exp(rng.uniform(np.log(lo), np.log(hi), n)))[:, None]; f = rng.uniform(0, 6.28, n); return lambda *X: sum(np.sin(sum(k[i, j]*X[j] for j in range(wym))+f[i]) for i in range(n))/np.sqrt(n/2)
def plyta(f1, f2, krok=.42, nz=4, x=XM, y=YM, spod=True):
    """zamknięta płyta między powierzchniami f1 (góra) i f2 (spód); zwraca też położenie 0–1 od góry do spodu"""
    X, Y = np.meshgrid(np.linspace(-x, x, int(2*x/krok)+1), np.linspace(-y, y, int(2*y/krok)+1), indexing='ij'); a, b = f1(X, Y), f2(X, Y); b = np.minimum(b, a-.02); nx, ny = X.shape; id_ = np.arange(nx*ny).reshape(nx, ny); q = np.concatenate([np.stack([id_[:-1, :-1], id_[1:, :-1], id_[1:, 1:]], -1).reshape(-1, 3), np.stack([id_[:-1, :-1], id_[1:, 1:], id_[:-1, 1:]], -1).reshape(-1, 3)])
    def nor(z, zn): gx, gy = np.gradient(z, X[:, 0], Y[0]); n = np.stack([-gx, -gy, np.ones_like(z)], -1)*zn; return (n/np.linalg.norm(n, axis=2)[..., None]).reshape(-1, 3)
    V = [np.stack([X, Y, a], -1).reshape(-1, 3), np.stack([X, Y, b], -1).reshape(-1, 3)]; N = [nor(a, 1), nor(b, -1)]; T = [q, q[:, ::-1]+nx*ny] if spod else [q]; H = [np.zeros(nx*ny), np.ones(nx*ny)]; o = 2*nx*ny
    for sl, n_ in ((np.s_[:, 0], (0, -1, 0)), (np.s_[:, -1], (0, 1, 0)), (np.s_[0, :], (-1, 0, 0)), (np.s_[-1, :], (1, 0, 0))):
        m = len(X[sl]); t = np.linspace(0, 1, nz+1); z = a[sl][:, None]*(1-t)+b[sl][:, None]*t; v = np.stack([np.repeat(X[sl][:, None], nz+1, 1), np.repeat(Y[sl][:, None], nz+1, 1), z], -1).reshape(-1, 3); i = np.arange(m*(nz+1)).reshape(m, nz+1); tt = np.concatenate([np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:]], -1).reshape(-1, 3), np.stack([i[:-1, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 3)])+o; V.append(v); N.append(np.tile(np.array(n_, float), (len(v), 1))); T.append(tt); H.append(np.tile(t, m)); o += len(v)
    v, n, t, h = np.concatenate(V), np.concatenate(N), np.concatenate(T), np.concatenate(H); return v, zwrot(v, t, n), n, h
def rurki(L, boki=8, krok=.8):
    """kilka rurek naraz: każda to lista (x, y, z, promień), przycięte do klocka"""
    H = []
    for P in L:
        q = linia(P, krok) if len(P) > 2 else np.linspace(P[0], P[1], max(3, int(np.linalg.norm(np.array(P[1][:3])-np.array(P[0][:3]))/krok))); ok = (np.abs(q[:, 0]) <= XM) & (np.abs(q[:, 1]) <= YM+.45)
        for g in np.split(np.arange(len(q)), np.flatnonzero(np.diff(ok.astype(int)) != 0)+1):
            if len(g) > 2 and ok[g[0]]: H.append(rura(q[g, :3], np.maximum(q[g, 3], .02), boki))
    return zloz(*H)
def siec(z, d, r, rng, fala=.6, gestosc=1., x=XM, y=YM):
    """sieć naczyń albo nerwów na głębokości z: oczka wielkości d, naczynia o promieniu r (grubsze i cieńsze), łagodnie faliste"""
    P = rozrzut(d, rng, x+8, y+8, prob=6000); V = Voronoi(P); L = []; f = falki(rng, 12, 6, 18); zf = (lambda a, b: z(a, b)+fala*.6*f(a, b)) if callable(z) else (lambda a, b: z+fala*f(a, b))
    for a, b in V.ridge_vertices:
        if a < 0 or b < 0 or rng.uniform() > gestosc: continue
        p, q = V.vertices[a], V.vertices[b]
        if max(abs(p[0]), abs(q[0])) > x+6 or max(abs(p[1]), abs(q[1])) > y+6 or np.hypot(*(p-q)) < .25: continue
        s = (p+q)/2+rng.normal(size=2)*np.hypot(*(p-q))*.10; k = r*np.exp(rng.normal()*.28); L.append([(*w, float(zf(*w)), k*e) for w, e in ((p, 1.), (s, .92), (q, 1.))])
    return L
def ao(q, zasl=None, zas=6., ile=32, moc=1.): v, t, n = q[:3]; return cien(v, n, zasl or [(v, t)], zas, ile, moc, od=.05)
