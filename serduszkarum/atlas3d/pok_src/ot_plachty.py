"""Otrzewna – worek, płachty i sieci: funkcje zwracają siatki; składa je otrzewna.py"""
from ot_baza import *; sys.path.insert(0, T3+'/odd_src')
import nar_g; from nar_g import plachta, grubo, polacz, rown, tasma, kapsula, Pw
X, Y, Z = S.osie()
def sm(a, b, y): u = np.clip((y-a)/(b-a), 0, 1); return u*u*(3-2*u)
def linie():
    D = {}
    for r in ('zoladek', 'grube', 'watroba'):
        for e in json.load(open(f'{T3}/pok/{r}.json'))['e']: D.setdefault(e['i'], []).append((np.array(e['os']).reshape(-1, 3)/20, np.array(e['r'])/50))
    return D
LN = linie(); lin = lambda i, k=0: LN[i][k][0]
import fast_simplification as _fs
def mc(F, h, x0, wyg=1., ile=14000):
    from skimage.measure import marching_cubes as m_c, label as lb
    v, t, _, _ = m_c(F.astype('f4'), 0., allow_degenerate=False); v = v*h+x0; t = t.astype('i8')
    if len(t) > ile: v, t = _fs.simplify(v.astype('f4'), t.astype('i4'), 1-ile/len(t)); v = v.astype(float); t = t.astype('i8')
    v, t = zgrzej(v, t, 1e-4); t = t[::1]
    if objetosc(v-v.mean(0), t) < 0: t = t[:, ::-1]
    v, t = bez_okruchow(v, t, .02); return wygladz(v, t, wyg), t
def z_wok(m, sig=1.1, wyg=1.5, poziom=.5, ile=14000):
    """gładka zamknięta siatka z wokseli"""
    F = poziom-gf(np.pad(m, 2).astype('f4'), sig); return mc(F, H, S.x0-2*H, wyg, ile)
def obok(v, t, n_, d): return v+normalne(v, t)*d, t
def m2(f, x, z):
    """wartość mapy [x,z] w punktach"""
    return _mc(np.asarray(f, 'f4'), np.stack([(np.asarray(x)-S.x0[0])/H, (np.asarray(z)-S.x0[2])/H]), order=1, mode='nearest')
from scipy.ndimage import map_coordinates as _mc
def mapa(f, maska, box, krok=2.5, gr=0., od=0.):
    """płat y = f(x,z)+od w prostokącie box (x0,x1,z0,z1), przycięty tam, gdzie maska(x,z) > 0"""
    x = np.arange(box[0], box[1]+.1, krok); z = np.arange(box[2], box[3]+.1, krok); A, C = np.meshgrid(x, z, indexing='ij'); yy = f(A, C)+od; v = np.stack([A, yy, C], -1).reshape(-1, 3); n, m = A.shape; I = np.arange(n*m).reshape(n, m); a, b, c, d = I[:-1, :-1].ravel(), I[1:, :-1].ravel(), I[1:, 1:].ravel(), I[:-1, 1:].ravel(); t = np.concatenate([np.c_[a, b, c], np.c_[a, c, d]]); q = maska(v[:, 0], v[:, 2]); v, t = przytnij(v, t, np.asarray(q, float)); 
    return grubo(v, t, gr) if gr else (v, t)
def w_wiel(P, gl=0.):
    P = np.array(P, float)
    if gl: Pz = np.vstack([P, P[:1]]); P = krzywa(np.c_[Pz, 0*Pz[:, :1]], gl)[:-1, :2]
    def f(x, z):
        q = np.stack([np.asarray(x, float), np.asarray(z, float)], -1); a = P; b = np.roll(P, -1, 0); d = np.full(q.shape[:-1], 1e9); ins = np.zeros(q.shape[:-1], bool)
        for (ax, az), (bx, bz) in zip(a, b):
            e = np.array([bx-ax, bz-az]); w = q-[ax, az]; u = np.clip((w@e)/max(e@e, 1e-9), 0, 1); d = np.minimum(d, np.linalg.norm(w-u[..., None]*e, axis=-1)); c = (q[..., 1] >= az) != (q[..., 1] >= bz); xi = ax+(q[..., 1]-az)*(bx-ax)/(bz-az if bz != az else 1e-9); ins ^= c & (q[..., 0] < xi)
        return np.where(ins, d, -d)
    return f
def warstwa_y(f0, f1, maska, box, krok=2.5):
    """bryła między mapami y = f0 (przód) i y = f1 (tył) w obszarze maski, z zaokrąglonym brzegiem"""
    v, t = mapa(lambda x, z: .5*(f0(x, z)+f1(x, z)), maska, box, krok); d = np.maximum(maska(v[:, 0], v[:, 2]), 0); g = np.maximum((f1(v[:, 0], v[:, 2])-f0(v[:, 0], v[:, 2]))/2, .8)*np.sqrt(np.clip(1-(1-np.clip(d/6, 0, 1))**2, 0.02, 1)); a, b = v-[0, 1, 0]*g[:, None], v+[0, 1, 0]*g[:, None]; m = len(v)
    from collections import Counter; e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); Q = {(x, y) for x, y in e.tolist()}; Br = np.array([(x, y) for x, y in Q if (y, x) not in Q], 'i8').reshape(-1, 2)
    V = np.concatenate([a, b]); T = np.concatenate([t, t[:, ::-1]+m, np.c_[Br[:, 1], Br[:, 0], Br[:, 0]+m], np.c_[Br[:, 1], Br[:, 0]+m, Br[:, 1]+m]])
    if objetosc(V-V.mean(0), T) < 0: T = T[:, ::-1]
    return V, T
