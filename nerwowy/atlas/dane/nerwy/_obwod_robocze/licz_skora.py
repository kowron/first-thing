"""Mapy skóry: z powierzchni postaci (licz_postac.py) i granic pól (pola.py) powstają płaty skóry – każdy to pole jednego nerwu albo segmentu, z odległością od granicy zapisaną w bryle (pole w: 0 na granicy, 1 od 20 mm w głąb).
python3 licz_skora.py gesta | nerwy | dermatomy | …   – wyniki: bryly/obw_*.npz"""
import sys, os; from pathlib import Path
sys.path[:0] = [str(Path(__file__).resolve().parent), str(Path(__file__).resolve().parents[1]), str(Path(__file__).resolve().parents[3]/'narzedzia')]
import numpy as np, trimesh, scipy.sparse as sp
from scipy.spatial import cKDTree
import fast_simplification as fs
from _bryly_wspolne import obj, zwrot, normalne, przytnij, zapisz_tk, cien
from licz_postac import ROB
import pola as PO
SRODEK = -.65; ZAS = 20.
def tnij_srodkiem(v, t, n):
    """tylko lewa połowa: brzeg dokładnie w płaszczyźnie pośrodkowej, a normalne na nim bez składowej bocznej, więc po odbiciu nie widać szwu"""
    f = v[:, 0]-SRODEK; q = przytnij(v, t, f, n, 0.); v, t, n = (np.asarray(x) for x in q); m = v[:, 0] < SRODEK+.05; v[m, 0] = SRODEK; n[m, 0] = 0; n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; return v, t, n
def gesta():
    z = np.load(ROB/'postac_pelna.npz'); v, t = z['v'].astype(float), z['t'].astype(int); v, t = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=330000, agg=4); v = v.astype(float)
    # z powrotem na oryginalną powierzchnię skóry (schodki sieci znikają), poza wygładzoną twarzą
    a, b = obj('FJ2810'); m = trimesh.Trimesh(a, b, process=False); from licz_postac import RayMeshIntersector; R = RayMeshIntersector(m); c, fn = m.triangles_center, m.face_normals; rng = np.random.default_rng(1); W = np.zeros(len(b))
    for _ in range(20): q = rng.normal(size=(len(b), 3)); q /= np.linalg.norm(q, axis=1)[:, None]; q = q*.9+fn; q /= np.linalg.norm(q, axis=1)[:, None]; W += ~R.intersects_any(c+fn*.3, q)
    m = trimesh.Trimesh(a, b[W > 2], process=False); vn = normalne(a, b[W > 2]); g = lambda p, q, x: np.clip((x-p)/(q-p), 0, 1)**2*(3-2*np.clip((x-p)/(q-p), 0, 1)); tw = g(-98, -118, v[:, 1])*g(1408, 1436, v[:, 2])*g(1606, 1572, v[:, 2])
    P, d, i = trimesh.proximity.closest_point(m, v); n0 = normalne(v, t); xr = np.interp(v[:, 2], [1000, 1100, 1150, 1200], [157, 156, 157, 154]); styk = np.maximum(g(17, 8, v[:, 0])*g(520, 590, v[:, 2])*g(752, 742, v[:, 2])*g(-138, -118, v[:, 1])*(v[:, 0] > SRODEK-1), g(15, 7, np.abs(v[:, 0]-xr))*g(1040, 1066, v[:, 2])*g(1200, 1186, v[:, 2])*g(74, 60, np.abs(v[:, 1]+60))); ok = (d < 2.5) & (np.einsum('ij,ij->i', n0, m.face_normals[i]) > .5); wg = np.where(ok, (1-tw)*(1-styk), 0)[:, None]; v = v*(1-wg)+P*wg; ba = trimesh.triangles.points_to_barycentric(m.triangles[i], P); nn = np.einsum('ij,ijk->ik', ba, vn[m.faces[i]]); nn /= np.maximum(np.linalg.norm(nn, axis=1), 1e-9)[:, None]
    L = laplas(len(v), t); u = v.copy()
    for _ in range(3): u = u+(L@u-u)*.5
    v = np.where(wg > .5, v, u); m_ = (styk*.6)[:, None]
    for _ in range(90): v = v+(L@v-v)*m_                                        # miejsca styku (uda, ramię z klatką) mają ślady szpary – wygładzone
    n1 = normalne(v, t)
    for _ in range(4): n1 = L@n1
    n = n1*(1-wg)+nn*wg; n /= np.linalg.norm(n, axis=1)[:, None]; v, t, n = tnij_srodkiem(v, t, n); L_ = trimesh.Trimesh(v, t, process=False); k = trimesh.graph.connected_component_labels(L_.face_adjacency, node_count=len(t)); t = t[k == np.bincount(k).argmax()]; uz, ix = np.unique(t, return_inverse=True); v, n, t = v[uz], n[uz], ix.reshape(-1, 3); print('gęsta', len(t)); np.savez_compressed(ROB/'postac_gesta.npz', v=v.astype('f4'), t=t.astype('u4'), n=n.astype('f4'))
def laplas(N, t):
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); A = sp.coo_matrix((np.ones(2*len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(N, N)).tocsr(); A.data[:] = 1; return sp.diags(1/np.maximum(np.asarray(A.sum(1)).ravel(), 1))@A
def wczytaj(): z = np.load(ROB/'postac_gesta.npz'); return z['v'].astype(float), z['t'].astype(int), z['n'].astype(float)
def rozmyj(v, t, L, ile=26):
    """etykiety → gładkie pola: rozmyte wskaźniki każdej nazwy (na dłoni i stopie słabiej); granica biegnie tam, gdzie dwa są równe"""
    nz = sorted(set(L)); F = np.stack([(L == k).astype('f4') for k in nz], 1); S = laplas(len(v), t); F0 = F; dr = np.where((v[:, 2] < 812) & (v[:, 0] > 214) | (v[:, 2] < 0), .30, 1.)[:, None]
    for i in range(ile): F = F+((S@F)*.5+F*.5-F)*np.where(i < 7, 1, dr)
    return nz, F

def przenies(Ge, W, P):
    """wartości z gęstej siatki w punktach P, liczone w trójkącie, na którym leży punkt"""
    Q, _, i = trimesh.proximity.closest_point(Ge, P); b = np.clip(np.nan_to_num(trimesh.triangles.points_to_barycentric(Ge.triangles[i], Q), nan=1/3), 0, 1); b /= b.sum(1, keepdims=True); return np.einsum('ij,ijk->ik', b, W[Ge.faces[i]])
def dziel(v, t, do):
    """dzieli krawędzie, dla których do(a, b) jest prawdą; sąsiednie trójkąty dostają ten sam nowy wierzchołek, więc nie ma szpar"""
    e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1); u, ix = np.unique(e, axis=0, return_inverse=True); ix = ix.reshape(3, -1).T; m = do(u[:, 0], u[:, 1]); nr = np.full(len(u), -1); nr[m] = np.arange(m.sum())+len(v); V = np.r_[v, (v[u[m, 0]]+v[u[m, 1]])/2]; k = nr[ix]; ile = (k >= 0).sum(1); W = [t[ile == 0]]
    for obr in range(3):
        T, K = np.roll(t, -obr, 1), np.roll(k, -obr, 1); a, b, c = T.T; p, q, s = K.T; m1 = (ile == 1) & (p >= 0); W += [np.c_[a, p, c][m1], np.c_[p, b, c][m1]]; m2 = (ile == 2) & (s < 0); W += [np.c_[p, b, q][m2], np.c_[a, p, q][m2], np.c_[a, q, c][m2]]
    m3 = ile == 3; a, b, c = t[m3].T; p, q, s = k[m3].T; W += [np.c_[a, p, s], np.c_[p, b, q], np.c_[s, q, c], np.c_[p, q, s]]; return V, np.concatenate(W), np.nonzero(m)[0]
def platy(G, nz, F, bierz, ile, zanik=0., oczko=4.6, reka=2.4, tlo='tlo', zasl=None, skad=None, czapa=None, pelna=None):
    """płaty skóry. G – (v, t, n) gęstej powierzchni, nz i F – nazwy i ich gładkie pola, bierz – nazwy, które mają zostać osobnymi płatami; reszta skóry dokoła to jeden płat bez nazwy, który na przestrzeni zanik mm znika (w = krycie). ile – cel trójkątów przed zagęszczeniem przy granicach"""
    v, t, n = G; e = F.argmax(1); moje = np.isin(np.array(nz, object)[e], bierz); brz = moje if skad is None else moje & skad(v); d = np.where(moje, 0, cKDTree(v[brz]).query(v)[0]); d = d if pelna is None else np.minimum(d, np.maximum(0, pelna-v[:, 2])); m = d < zanik if zanik else moje; tt = t[m[t].any(1)]; uz, ix = np.unique(tt, return_inverse=True); a, b = fs.simplify(v[uz].astype('f4'), ix.reshape(-1, 3).astype('i4'), target_count=int(ile), agg=7); a = a.astype(float); a[np.abs(a[:, 0]-SRODEK) < .4, 0] = SRODEK
    Ge = trimesh.Trimesh(v, t, process=False); X = [k for k in nz if k in bierz]; inne = [i for i, k in enumerate(nz) if k not in bierz]; F = np.c_[F[:, [nz.index(k) for k in X]], F[:, inne].sum(1) if inne else np.zeros(len(v))]
    for r in range(3):                                                          # gęściej przy granicach pól: linia ma być gładka także w dużym zbliżeniu
        Fa = przenies(Ge, F, a); s = np.sort(Fa, 1); mg = s[:, -1]-s[:, -2]; ea = Fa.argmax(1); rk = (a[:, 2] < 830) & (a[:, 0] > 214) | (a[:, 2] < 0); h = np.where(rk, reka, oczko); do = lambda i, j: (np.linalg.norm(a[i]-a[j], axis=1) > np.minimum(h[i], h[j])*1.35) & ((ea[i] != ea[j]) | (np.minimum(mg[i], mg[j]) < .10)); N0 = len(a); a, b, _ = dziel(a, b, do)
        if len(a) == N0: break
        P, _, _ = trimesh.proximity.closest_point(Ge, a[N0:]); sr = np.abs(a[N0:, 0]-SRODEK) < .05; P[sr, 0] = SRODEK; a[N0:] = P
    Fa = przenies(Ge, F, a); nn = przenies(Ge, n, a); nn[np.abs(a[:, 0]-SRODEK) < .05, 0] = 0; nn /= np.linalg.norm(nn, axis=1)[:, None]; b = zwrot(a, b, nn); ao = cien(a, nn, zasl or [lekkie(v, t)], zasieg=60., ile=40, moc=.75, od=.6); da = cKDTree(v[brz]).query(a)[0]; da = da if pelna is None else np.minimum(da, np.maximum(0, pelna-a[:, 2]))                    # pelna=z: powyżej tej wysokości skóra bez pola też jest cała
    Q = Fa; W = {}; alfa = np.clip((zanik*.92-da)/(zanik*.80), 0, 1) if zanik else np.ones(len(a)); alfa = alfa**2*(3-2*alfa)
    for i, k in enumerate([*X, tlo]):
        f = Q[:, i]-np.delete(Q, i, 1).max(1)
        if not (f[b] > 0).any(): continue
        bl = (f[b] > 0).any(1); q = przytnij(np.c_[a, ao, alfa], b[bl], f, np.c_[nn, nn[:, :2]*0], 0.); x = np.asarray(q[0]); W[k] = dict(v=x[:, :3], t=np.asarray(q[1]), n=np.asarray(q[2])[:, :3]/np.maximum(np.linalg.norm(np.asarray(q[2])[:, :3], axis=1), 1e-9)[:, None], a=x[:, 3], w=x[:, 4])
    if czapa: czapka(W, tlo, lambda p: (lambda x: x*x*(3-2*x))(np.interp(p[:, 2], czapa, [0, 1, 1, 0])))
    for k, q in W.items():
        if k == tlo: continue
        q['w'] = np.clip(odlegl(q, W, k)/ZAS, 0, 1)
    if zanik: W['_podszewka'] = podszewka(W)
    print({k: len(q['t']) for k, q in W.items()}, 'razem', sum(len(q['t']) for q in W.values())); return W
def czapka(W, tlo, alfa):
    """przekrój ciała w linii pośrodkowej jako gładka ściana w barwie skóry (obrys z sieci postaci) – kończyna wygląda od strony przyśrodkowej jak odcięty model, a nie jak pusta powłoka"""
    from skimage.measure import find_contours; import shapely as sh; from scipy.spatial import Delaunay
    z = np.load(ROB/'postac_pelna.npz'); G, p0, K = z['G'].astype('f4'), z['p0'], float(z['K']); u = (SRODEK-p0[0])/K; i = int(u); S = G[i]*(1-(u-i))+G[i+1]*(u-i); P = [sh.Polygon(c*K+p0[1:]) for c in find_contours(S, .5) if len(c) > 30]; p = sh.unary_union([q.buffer(0) for q in P]).simplify(.4)
    b = np.array([c for g in getattr(p, 'geoms', [p]) for c in g.exterior.coords]); x0, y0, x1, y1 = p.bounds; X, Y = np.meshgrid(np.arange(x0, x1, 11.), np.arange(y0, y1, 11.)); G = np.c_[X.ravel(), Y.ravel()]; G = G[sh.contains_xy(p.buffer(-4), G[:, 0], G[:, 1])]; Q = np.r_[b, G]; Q = Q[alfa(np.c_[Q[:, :1], Q]) > -1]; Q = np.unique(Q.round(2), axis=0); T = Delaunay(Q).simplices; c = Q[T].mean(1); T = T[sh.contains_xy(p, c[:, 0], c[:, 1])]; v = np.c_[np.full(len(Q), SRODEK), Q]; w = alfa(v); T = T[(w[T] > .01).any(1)]; uz, ix = np.unique(T, return_inverse=True); v, w, T = v[uz], w[uz], ix.reshape(-1, 3); n = np.tile([-1., 0, 0], (len(v), 1)); T = zwrot(v, T, n)
    t0 = W[tlo]; o = len(t0['v']); W[tlo] = dict(v=np.r_[t0['v'], v], t=np.r_[t0['t'], T+o], n=np.r_[t0['n'], n], a=np.r_[t0['a'], np.full(len(v), .82)], w=np.r_[t0['w'], w])
def podszewka(W, ile=6000):
    """spodnia strona skóry: widać ją, gdy patrzy się w głąb powłoki od strony cięcia"""
    V, T, N, A, o = [], [], [], [], 0
    for k, q in W.items(): V.append(q['v']); T.append(q['t']+o); N.append(q['n']); A.append(q['w'] if k == 'tlo' else np.ones(len(q['v']))); o += len(q['v'])
    v, t, n, a = map(np.concatenate, (V, T, N, A)); u, ix = np.unique(v.round(2), axis=0, return_inverse=True); ix = ix.ravel(); x, y = fs.simplify(u.astype('f4'), ix[t].astype('i4'), target_count=ile, agg=7); x = x.astype(float); i = cKDTree(v).query(x)[1]; nn = n[i]; m = np.abs(x[:, 0]-SRODEK) < .3; x = x-nn*1.6; x[m, 0] = np.maximum(x[m, 0], SRODEK+.1); return dict(v=x, t=y[:, ::-1].astype(int), n=-nn, a=np.full(len(x), .55), w=a[i])
_L = {}
def lekkie(v, t):
    if 'l' not in _L: a, b = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=24000, agg=7); a = a.astype(float); _L['l'] = (np.r_[a, a*[-1, 1, 1]+[2*SRODEK, 0, 0]], np.r_[b, b[:, ::-1]+len(a)])
    return _L['l']
def odlegl(q, W, k):
    """odległość wierzchołków płata od granicy z sąsiednim polem (brzeg w linii pośrodkowej się nie liczy)"""
    t = q['t']; e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); s = np.sort(e, 1); u, c = np.unique(s, axis=0, return_counts=True); g = u[c == 1]; v = q['v']; g = g[~((np.abs(v[g[:, 0], 0]-SRODEK) < .02) & (np.abs(v[g[:, 1], 0]-SRODEK) < .02))]
    if not len(g): return np.full(len(v), 1e3)
    P = np.concatenate([v[g[:, 0]]*(1-x)+v[g[:, 1]]*x for x in (0, .25, .5, .75)]); return cKDTree(P).query(v)[0]
GLOWA = ['pole-skory-nerwu-ocznego', 'pole-skory-nerwu-szczekowego', 'pole-skory-nerwu-zuchwowego', 'nerw-potyliczny-wiekszy', 'nerw-potyliczny-trzeci', 'nerw-potyliczny-mniejszy', 'nerw-uszny-wielki', 'nerw-poprzeczny-szyi', 'nerwy-nadobojczykowe', 'galaz-uszna-nerwu-blednego']
def ucho(ile, nz_=None):
    """małżowina (rzeźba z okolicy ucha) podzielona na pola: n. uszny wielki – tył, płatek i tylna część obrąbka, n. uszno-skroniowy – skrawek i część górno-przednia, g. uszna n. błędnego – muszla, n. potyliczny mniejszy – górny skrawek tyłu (t. V, s. 28, 207, 209)"""
    from _bryly_wspolne import wczytaj_tk; M = wczytaj_tk('malzowina'); V, T, N, L, o = [], [], [], [], 0
    for k, b in M.items():
        if not k.startswith('malzowina-') or k == 'malzowina-chrzastka': continue
        c = k[10:]; v, z, y = b['v'], b['v'][:, 2], b['v'][:, 1]; l = np.full(len(v), 'nerw-uszny-wielki', object); us = 'nerw-uszno-skroniowy'
        if c == 'muszla': l[:] = 'galaz-uszna-nerwu-blednego'
        elif c in ('skrawek', 'dol-trojkatny', 'odnoga-obrabka'): l[:] = us
        elif c == 'obrabek': l[(y < -77) & (z > 1497)] = us
        elif c in ('grobelka', 'czolenko'): l[z > 1521] = us
        elif c == 'tyl': l[z > 1521] = 'nerw-potyliczny-mniejszy'
        V.append(v); T.append(b['t']+o); N.append(b['n']); L.append(l); o += len(v)
    v, t, n, l = np.concatenate(V), np.concatenate(T), np.concatenate(N), np.concatenate(L); u, ix, i1 = np.unique(v.round(2), axis=0, return_index=True, return_inverse=True)[0:3]; i1 = i1.ravel(); v, n, l = v[ix], n[ix], l[ix]; t = i1[t]; t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]; nz = sorted(set(l)); F = np.stack([(l == k).astype('f4') for k in nz], 1); S = laplas(len(v), t)
    for _ in range(14): F = (S@F)*.5+F*.5
    G = trimesh.Trimesh(v, t, process=False); a, b = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=ile, agg=7); a = a.astype(float); Q = przenies(G, F, a); nn = przenies(G, n, a); nn /= np.maximum(np.linalg.norm(nn, axis=1), 1e-9)[:, None]; b = zwrot(a, b, nn); g = wczytaj(); ao = cien(a, nn, [(a, b), lekkie(g[0], g[1])], zasieg=14., ile=48, moc=.8, od=.25); W = {}
    for i, k in enumerate(nz):
        f = Q[:, i]-np.delete(Q, i, 1).max(1); bl = (f[b] > 0).any(1); q = przytnij(np.c_[a, ao], b[bl], f, np.c_[nn, nn[:, 0]*0], 0.); x = np.asarray(q[0]); W[k] = dict(v=x[:, :3], t=np.asarray(q[1]), n=np.asarray(q[2])[:, :3], a=x[:, 3]); W[k]['n'] /= np.maximum(np.linalg.norm(W[k]['n'], axis=1), 1e-9)[:, None]
    B = {k: np.concatenate([przytnij(a, b[((Q[:, i]-np.delete(Q, i, 1).max(1))[b] > 0).any(1)], Q[:, i]-np.delete(Q, i, 1).max(1), nn, 0.)[0]]) for i, k in enumerate(nz)}
    for k, q in W.items():                                                      # granica między polami małżowiny; brzeg przy głowie się nie liczy
        i = nz.index(k); f = np.abs(Q[:, i]-np.delete(Q, i, 1).max(1)); e = np.unique(np.sort(np.concatenate([b[:, [0, 1]], b[:, [1, 2]], b[:, [2, 0]]]), 1), axis=0); s = Q[:, i]-np.delete(Q, i, 1).max(1); m = (s[e[:, 0]] > 0) != (s[e[:, 1]] > 0); e = e[m]; w = (s[e[:, 0]]/(s[e[:, 0]]-s[e[:, 1]]))[:, None]; P = a[e[:, 0]]*(1-w)+a[e[:, 1]]*w; q['w'] = np.clip(cKDTree(P).query(q['v'])[0]*1.6/ZAS, 0, 1)
    return W
def dolacz(W, U):
    if '_podszewka' in W: W['_podszewka'] = W.pop('_podszewka')
    for k, q in U.items():
        if k in W: p = W[k]; W[k] = {**{x: np.concatenate([p[x], q[x]]) for x in 'vnaw'}, 't': np.concatenate([p['t'], q['t']+len(p['v'])])}
        else: W[k] = q
def linia(v, t, f, r=1.1, odc=None):
    """rurka leżąca na skórze wzdłuż granicy f = 0 (najdłuższy odcinek)"""
    from _bryly_wspolne import rura; import networkx as nx
    s = f > 0; tt = t[(s[t].sum(1) > 0) & (s[t].sum(1) < 3)]; G = nx.Graph(); pos = {}
    def p(a, b):
        k = (min(a, b), max(a, b)); 
        if k not in pos: a, b = k; w = f[a]/(f[a]-f[b]); pos[k] = v[a]*(1-w)+v[b]*w
        return k
    for a, b, c in tt:
        k = [p(x, y) for x, y in ((a, b), (b, c), (c, a)) if s[x] != s[y]]
        if len(k) == 2: G.add_edge(*k)
    W = []
    for C in sorted(nx.connected_components(G), key=len, reverse=True)[:1]:
        H = G.subgraph(C); kon = [x for x in H if H.degree(x) == 1]; a = kon[0] if kon else next(iter(H)); d = nx.single_source_shortest_path(H, a); L = max((q for x, q in d.items() if not kon or x in kon), key=len); P = np.array([pos[x] for x in L])
        if odc is not None: P = P[odc(P)]
        from scipy.ndimage import gaussian_filter1d; P = gaussian_filter1d(P, 6, axis=0, mode='nearest'); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; P = np.stack([np.interp(np.arange(0, d[-1], 3.), d, P[:, i]) for i in range(3)], 1); W.append(rura(P, r, 8))
    v, t, n = W[0]; return dict(v=v, t=t, n=n, a=np.ones(len(v)))
def wygladz(v, t, m, ile=14):
    f = np.where(m, 1., -1.); S = laplas(len(v), t)
    for _ in range(ile): f = (S@f)*.5+f*.5
    return f
REKA = ['nerwy-nadobojczykowe', 'nerw-skorny-boczny-ramienia', 'nerw-skorny-tylny-ramienia', 'nerw-skorny-przysrodkowy-ramienia', 'nerw-miedzyzebrowo-ramienny', 'nerw-skorny-przysrodkowy-przedramienia', 'nerw-skorny-boczny-przedramienia', 'nerw-skorny-tylny-przedramienia', 'nerw-posrodkowy', 'nerw-lokciowy', 'galaz-powierzchowna-nerwu-promieniowego', 'galaz-grzbietowa-reki']
NOGA = ['nerwy-skorne-gorne-posladkow', 'nerwy-skorne-srodkowe-posladkow', 'nerwy-skorne-dolne-posladkow', 'galaz-skorna-boczna-nerwu-biodrowo-podbrzusznego', 'nerw-skorny-boczny-uda', 'nerw-skorny-tylny-uda', 'galaz-udowa-nerwu-plciowo-udowego', 'nerw-biodrowo-pachwinowy', 'galezie-skorne-przednie-nerwu-udowego', 'galaz-skorna-nerwu-zaslonowego', 'nerw-udowo-goleniowy', 'nerw-skorny-boczny-lydki', 'nerw-skorny-przysrodkowy-lydki', 'nerw-strzalkowy-powierzchowny', 'nerw-strzalkowy-gleboki', 'nerw-lydkowy', 'galezie-pietowe-przysrodkowe', 'nerw-podeszwowy-przysrodkowy', 'nerw-podeszwowy-boczny']
if __name__ == '__main__':
    co = sys.argv[1]
    if co == 'gesta': gesta(); sys.exit()
    G = wczytaj(); v, t, n = G; Hd = PO.reka_stopa(v, n)
    if co in ('reka', 'noga', 'glowa', 'cialo'): nz, F = rozmyj(v, t, PO.nerwy(v, Hd))
    if co == 'reka': W = platy(G, nz, F, REKA, 16000, zanik=95., skad=lambda v: v[:, 2] > 1215, czapa=(1222, 1300, 1388, 1452))
    if co == 'noga': W = platy(G, nz, F, NOGA, 20000, zanik=80., czapa=(0, 1, 868, 945))
    if co == 'glowa': W = platy(G, nz, F, GLOWA, 19000, zanik=75., oczko=3.8, pelna=1345.); dolacz(W, ucho(9000)); W['_linia'] = linia(v, t, wygladz(v, t, PO.twarz(v)), .9)
    if co == 'cialo': W = platy(G, nz, F, nz, 24000, oczko=6.5, reka=3.6); dolacz(W, ucho(2600))
    if co == 'dermatomy':
        nz, F = rozmyj(v, t, PO.dermatomy(v, n, Hd), 20); W = platy(G, nz, F, nz, 24000, oczko=6.5, reka=3.6); U = ucho(2600); a = {k: np.concatenate([q[k] for q in U.values()]) for k in 'vna'}; o = np.cumsum([0]+[len(q['v']) for q in U.values()]); W['_ucho'] = {**a, 't': np.concatenate([q['t']+o[i] for i, q in enumerate(U.values())])}
        fg = wygladz(v, t, PO.grzbiet(v)); Gd = trimesh.Trimesh(v, t, process=False); W2 = {}                     # część tylna pasa (gałęzie grzbietowe) i przednia (brzuszne): osobne bryły, wspólna nazwa
        for k, q in W.items():
            g = przenies(Gd, fg[:, None], q['v'])[:, 0] if k in PO.SEG else np.full(len(q['v']), -1.)
            for zn, dop in ((1, '|t'), (-1, '')):
                f = g*zn; bl = (f[q['t']] > 0).any(1)
                if not bl.any(): continue
                if (f > 0).all(): W2[k+dop] = q; continue
                r = przytnij(np.c_[q['v'], q['a'], q['w']], q['t'][bl], f, np.c_[q['n'], q['n'][:, :2]*0], 0.); x = np.asarray(r[0]); nn = np.asarray(r[2])[:, :3]
                if len(r[1]) > 12: W2[k+dop] = dict(v=x[:, :3], t=np.asarray(r[1]), n=nn/np.maximum(np.linalg.norm(nn, axis=1), 1e-9)[:, None], a=x[:, 3], w=x[:, 4])
        W = W2; W['_graniczna'] = linia(v, t, fg, 1.3); W['_linia'] = linia(v, t, wygladz(v, t, PO.twarz(v)), 1.2)
    if co in ('heada', 'grzbiet'):                                              # sam tułów, bez kończyny górnej
        x, y, z = v.T; bez = ((x > PO.XR(z)-1) & (z < 1346)) | (z > 1346) & (x > np.interp(z, [1346, 1372, 1400], [168, 130, 90])); m = ~bez[t].any(1); t = t[m]; uz, ix = np.unique(t, return_inverse=True); v, n, t = v[uz], n[uz], ix.reshape(-1, 3); G = v, t, n; Hd = PO.reka_stopa(v, n)
    if co == 'heada': nz, F = rozmyj(v, t, PO.dermatomy(v, n, Hd), 16); H = [f'Th{i}' for i in range(3, 13)]+['L1']; W = platy(G, nz, F, H, 15000, zanik=70., oczko=4.2)
    if co == 'grzbiet':                                                         # obszar gałęzi grzbietowych (s. 20): jedno pole na tle skóry głowy, tułowia i pośladka
        L = np.where(PO.grzbiet(v) | (v[:, 2] > 1500) & (v[:, 1] > -52) & (v[:, 0] < 58) & (v[:, 2] < 1512), 'obszar', 'inne').astype(object); nz, F = rozmyj(v, t, L, 20); W = platy(G, nz, F, ['obszar'], 9000, zanik=60., oczko=4.2, skad=lambda p: p[:, 1] > -200)
    zapisz_tk('obw_'+co, W, krok=.01)
