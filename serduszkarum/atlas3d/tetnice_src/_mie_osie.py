"""osie narządów miednicy (ciało jamiste, gąbczaste, nasieniowód, moczowód) -> cache/mie_osie.json"""
import sys; sys.path.insert(0, __file__.rsplit('/', 2)[0]+'/lib')
from tetnice import *
import trimesh
from scipy.spatial import cKDTree
def wnetrze(nazwa, start, x0=None, krok=1.6, warstwa=5.):
    m = trimesh.Trimesh(*siatka(nazwa), process=True); a, b = m.bounds; g = np.stack(np.meshgrid(*[np.arange(a[k], b[k], krok) for k in range(3)], indexing='ij'), -1).reshape(-1, 3)
    if x0 is not None: g = g[g[:, 0] > x0]
    p = g[m.contains(g)]; T = cKDTree(p); d, i = T.query(p, k=19); n = len(p); I = np.repeat(np.arange(n), 18); J = i[:, 1:].ravel(); w = d[:, 1:].ravel(); q = np.isfinite(w) & (w < krok*1.8)
    G = coo_matrix((w[q], (I[q], J[q])), shape=(n, n)).tocsr(); s = int(np.argmin(np.linalg.norm(p-start, axis=1))); D = dijkstra(G, directed=False, indices=s); D[~np.isfinite(D)] = -1
    O = [p[(D >= t) & (D < t+warstwa)].mean(0) for t in np.arange(0, D.max()-1, warstwa) if ((D >= t) & (D < t+warstwa)).sum() > 3]; return gladz(O, None, 1.2)
W = {}
W['jamiste'] = wnetrze('Corpus cavernosum of penis', (28, -66, 765), x0=1.2)
W['gabczaste'] = wnetrze('Corpus spongiosum of penis', (0, -76, 761))
for a, b in [('sutek', 'Left ureter')]: W['moczowod'] = os_z_siatki(b)[0]['os']
W['grzbietowa_baza'] = os_z_siatki('FJ3496')[0]['os']
szukaj('deferent|clitor|labi|vulva|perineal mem|sacrospin|sacrotuber|obturator memb')
for n in ['re:^Left deferent duct$', 're:^Left ductus deferens$']:
    try:
        for q in os_z_siatki(n)[:3]: W.setdefault('nasieniowod', q['os']); print(n, len(q['os']), q['dl'])
    except KeyError: pass
for k, v in W.items(): print(k, len(v), np.array(v)[::max(1, len(v)//14)].round().astype(int).tolist())
json.dump({k: np.array(v).round(2).tolist() for k, v in W.items()}, open(T3+'/cache/mie_osie.json', 'w'))
