"""Wspólne dla móżdżku i komory czwartej: płaciki z bryly/mozdzek.npz, przekrój pośrodkowy robaka z drzewem życia, barwy."""
from _naczynia import *
import sys as _s; _s.path.insert(0, str(Path(__file__).with_name('_mozdzek_robocze')))
from licz_mozdzek import kat, granica, migdalek, robak_pol, klaczek_sdf, GR, PLACIKI_R, PLACIKI_P
MZ = '#CFA9A0'; MZC = '#8C665B'; BIEL = '#F2E6D5'; from _pien import KIKUTY, NERWY
RID = {'jezyczek': 'jezyczek-mozdzku', 'placik-srodkowy': 'placik-srodkowy', 'czub': 'czub', 'spadzistosc': 'spadzistosc', 'lisc': 'lisc-robaka', 'guz': 'guz-robaka', 'piramida': 'piramida-robaka', 'czopek': 'czopek', 'grudka': 'grudka', 'przewiazka': 'przewiazka-jezyczka', 'skrzydlo': 'skrzydlo-placika-srodkowego', 'czworoboczny': 'placik-czworoboczny', 'prosty': 'placik-prosty', 'polksiezycowaty-gorny': 'placik-polksiezycowaty-gorny', 'polksiezycowaty-dolny': 'placik-polksiezycowaty-dolny', 'smukly': 'placik-smukly', 'dwubrzuscowy': 'placik-dwubrzuscowy', 'migdalek': 'migdalek-mozdzku', 'klaczek': 'klaczek'}
_z = np.load(Path(__file__).with_name('bryly')/'mozdzek.npz'); MB = {k: {q: _z[f'{k}|{q}'] for q in 'vtna'} for k in {q.split('|')[0] for q in _z.files}}; PL_ID = {k: 'mz-'+k for k in RID}; WSZ_MZ = [*PL_ID.values(), 'mz-pole-konarow']; ROBAK = ['mz-'+k for k in PLACIKI_R]
PRZ_ID = ['mp-dno', 'mp-biel', *(f'mp-{w}-{k}' for w in ('ziarnista', 'drobinowa') for k in PLACIKI_R)]
def przekroj_robaka(O):
    """bryły przekroju pośrodkowego (lewa połowa, widziana od środka): drzewo życia, dwie warstwy kory pod nazwami płacików, dno szczelin"""
    Z = np.load(Path(__file__).with_name('bryly')/'mozdzek_przekroj.npz'); n_ = lambda v: np.tile([-1., 0, 0], (len(v), 1))
    for id in PRZ_ID:
        k = id[3:]
        if k+'|v' not in Z.files: continue
        v, t = Z[k+'|v'], Z[k+'|t']; pl, kol = ('drzewo życia', BIEL) if k == 'biel' else ('móżdżek', '#5E4038') if k == 'dno' else (pl_(RID[k.split('-', 1)[1]]), '#AD8071' if k.startswith('zia') else '#CBA698'); O.dolacz(pl, id, v, t, n=n_(v), mat='tkanka', strona='S', czesc=True); O.B[id].update(n=kol, barwa=kol, **({'cichy': 1} if k == 'dno' or k.startswith('zia') else {}))
def caly(z_konarami=False):
    """cała lewa połowa jako jedna siatka z zacienieniem: (v, t, n, a)"""
    V, T, N_, A, o = [], [], [], [], 0
    for k in [*PL_ID, *(['pole-konarow'] if z_konarami else [])]: b = MB[k]; V.append(np.asarray(b['v'], float)); N_.append(np.asarray(b['n'], float)); A.append(np.asarray(b['a'], float)); T.append(np.asarray(b['t'], int)+o); o += len(V[-1])
    return np.concatenate(V), np.concatenate(T), np.concatenate(N_), np.concatenate(A)
def pofaldowane(c, r, ile, os_=2, wygiecie=.0, gleb=.17, rng=1, trojkaty=2600, obrot=0.):
    """mały płacik widoczny ze wszystkich stron (grudka, kłaczek): zwarta bryła o środku c i półosiach r, z równoległymi, lekko wygiętymi szczelinami w poprzek osi os_"""
    import trimesh; los = np.random.default_rng(rng); m = trimesh.creation.icosphere(subdivisions=5, radius=1.); k = np.asarray(m.vertices, float); t = np.asarray(m.faces); r = np.array(r, float); inne = [i for i in range(3) if i != os_]
    u = k[:, os_]+wygiecie*(k[:, inne[0]]**2-.3)+.05*np.sin(3.1*k[:, inne[1]]+rng); S_ = np.linspace(-.86, .86, ile)+los.normal(0, .025, ile); d = np.abs(u[:, None]-S_[None]); sz = .055+.02*los.random(ile); w = (np.exp(-(d/sz)**2)*(.75+.35*los.random(ile))).max(1); brzeg = np.sqrt(np.clip(1-k[:, os_]**2, 0, 1)); ner = 1+.06*np.sin(2.3*k[:, inne[0]]+rng)+.05*np.sin(3.7*k[:, inne[1]]-rng)
    v = k*r*((1-gleb*w*np.clip(brzeg*1.6, 0, 1))*ner)[:, None]; a = np.radians(obrot); ca, sa = np.cos(a), np.sin(a); v = np.c_[v[:, 0]*ca-v[:, 2]*sa, v[:, 1], v[:, 0]*sa+v[:, 2]*ca]+np.array(c, float); n = M.normalne(v, t); p, q, n_ = M.uprosc(v, t, trojkaty, n)[:3]; g = cKDTree(v).query(p)[1]; return p, q, n_, np.clip(1-.75*w[g], .15, 1)
def MB_lekki(): b = MB['_lekki']; return np.asarray(b['v'], float), np.asarray(b['t'], int), np.asarray(b['n'], float), np.asarray(b['a'], float)
def robak_caly(sz=6.3):
    """lewa połowa robaka jako zamknięta bryła: pas powierzchni i równa ściana boczna w odległości sz mm od linii pośrodkowej"""
    import trimesh, shapely as sh; v, t, n, a = MB_lekki(); q = W.przytnij(np.c_[v, a], t, sz-(v[:, 0]-X0), np.c_[n, 0*a], 0.); m = trimesh.Trimesh(q[0][:, :3].round(3), q[1], process=True); u, c = np.unique(m.edges_sorted, axis=0, return_counts=True); V = m.vertices; b = u[c == 1]; g = max(sh.polygonize([sh.LineString(V[k][:, 1:]) for k in b[(np.abs(V[b][:, :, 0]-X0-sz) < .02).all(1)]]).geoms, key=lambda g: g.area)
    T = np.array([np.asarray(x.exterior.coords)[:3] for x in sh.constrained_delaunay_triangles(g).geoms]); _a, _b = T[:, 1]-T[:, 0], T[:, 2]-T[:, 0]; zn = _a[:, 0]*_b[:, 1]-_a[:, 1]*_b[:, 0] < 0; T[zn] = T[zn][:, ::-1]; S_ = np.c_[np.full(len(T)*3, X0+sz), T.reshape(-1, 2)]; o = len(q[0]); return np.concatenate([q[0][:, :3]-q[2][:, :3]*.15, S_]), np.concatenate([q[1], np.arange(len(S_)).reshape(-1, 3)+o]), np.concatenate([q[2][:, :3], np.tile([1., 0, 0], (len(S_), 1))]), np.concatenate([q[0][:, 3], np.full(len(S_), .92)])
def pas(q, f, sz):
    """pas o połowie szerokości sz wokół f = 0 na siatce q = (v z zacienieniem, t, n)"""
    a = W.przytnij(q[0], q[1], f(q[0])+sz, q[2], 0.); return W.przytnij(a[0], a[1], sz-f(a[0]), a[2], 0.)
