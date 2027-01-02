"""Baza BodyParts3D: wczytywanie siatek (mm; x: + = LEWA strona ciała, y: − = PRZÓD, z: góra; stopy z≈-78, czubek głowy z≈1641).
from baza import *;  szukaj('femoral artery');  v,t = siatka('Left femur');  S = Pow(['Left femur','Left tibia'])
S.najblizej(P) -> (punkty, odległości, normalne);  S.promien(p, kier) -> trafienia;  S.odleglosc(P) -> ze znakiem (+ na zewnątrz)"""
import numpy as np, json, re, os, collections, sys
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); _B = T3+'/baza/isa_BP3D_4.0_obj_99/'
PLIKI = json.load(open(T3+'/pliki.json'))                     # FJxxxx -> [nazwa, [x0,y0,z0,x1,y1,z1], objętość cm3, bajty]
KONC = collections.defaultdict(set)                            # pojęcie (np. 'left femoral artery', 'bone organ') -> pliki
for _l in open(T3+'/baza/isa_element_parts.txt').read().split('\n')[1:]:
    _a = _l.split('\t')
    if len(_a) == 3: KONC[_a[1].lower()].add(_a[2])
NAZWA = collections.defaultdict(list)
for _f, _q in PLIKI.items(): NAZWA[_q[0].lower()].append(_f)
def pliki(x):
    """nazwa / pojęcie / FJ… / 're:wzór' -> lista plików"""
    if x in PLIKI: return [x]
    if x.startswith('re:'): return sorted(f for f, q in PLIKI.items() if re.search(x[3:], q[0], re.I))
    k = x.lower(); return sorted(NAZWA.get(k) or KONC.get(k) or [])
def szukaj(wz, druk=True):
    r = [(f, q[0], [round(c) for c in q[1]], round(q[2], 2)) for f, q in sorted(PLIKI.items(), key=lambda a: a[1][0]) if re.search(wz, q[0], re.I)]
    p = sorted(k for k in KONC if re.search(wz, k, re.I))
    if druk:
        for a in r: print(*a)
        print('pojęcia:', '; '.join(p[:80]))
    return r
def _obj(f):
    v, t = [], []
    for l in open(_B+f+'.obj'):
        if l[:2] == 'v ': v.append(l.split()[1:4])
        elif l[:2] == 'f ':
            q = [int(a.split('/')[0])-1 for a in l.split()[1:]]
            for i in range(1, len(q)-1): t.append((q[0], q[i], q[i+1]))
    return np.array(v, 'f4').reshape(-1, 3), np.array(t, 'i4').reshape(-1, 3)
def _jeden(f, lekko=0):
    c = f'{T3}/cache/{f}{"_%d" % lekko if lekko else ""}.npz'
    if os.path.exists(c):
        try: z = np.load(c); return z['v'], z['t']
        except Exception: pass
    if lekko:
        v, t = _jeden(f)
        if len(t) > lekko:
            import fast_simplification as fs; v, t = fs.simplify(v, t, 1-lekko/len(t))
    else:
        import trimesh; v, t = _obj(f); m = trimesh.Trimesh(v, t, process=True, validate=True); v, t = np.array(m.vertices, 'f4'), np.array(m.faces, 'i4')
    tmp = c+f'.{os.getpid()}.npz'; np.savez(tmp, v=v, t=t); os.replace(tmp, c); return v, t
def siatka(*x, lekko=0):
    """połączona siatka (v float32 [n,3], t int32 [m,3]); lekko=N ogranicza trójkąty na plik"""
    V, T, o = [], [], 0
    for a in x:
        for f in (pliki(a) if isinstance(a, str) else sum((pliki(q) for q in a), [])):
            v, t = _jeden(f, lekko); V.append(v); T.append(t+o); o += len(v)
    if not V: raise KeyError(x)
    return np.concatenate(V), np.concatenate(T)
def normalne(v, t):
    n = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); N = np.zeros_like(v)
    for k in range(3): np.add.at(N, t[:, k], n)
    return N/np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]
class Pow:
    def __init__(s, x, lekko=0):
        import trimesh; s.m = trimesh.Trimesh(*siatka(*( [x] if isinstance(x, str) else x), lekko=lekko), process=False)
    def najblizej(s, P):
        p, d, i = s.m.nearest.on_surface(np.atleast_2d(P)); return p, d, s.m.face_normals[i]
    def promien(s, p, k):
        q, _, i = s.m.ray.intersects_location([p], [np.array(k, float)/np.linalg.norm(k)]); return q[np.argsort(np.linalg.norm(q-np.array(p), axis=1))]
    def odleglosc(s, P): p, d, n = s.najblizej(P); return d*np.sign(np.einsum('ij,ij->i', np.atleast_2d(P)-p, n)+1e-9)
def krzywa(P, krok=3., napiecie=.5):
    """gładka krzywa (Catmull–Rom dośrodkowa) przez punkty P, próbkowana co ~krok mm"""
    P = np.array(P, float)
    if len(P) < 3: n = max(2, int(np.linalg.norm(P[-1]-P[0])/krok)+1); return P[0]+(P[-1]-P[0])*np.linspace(0, 1, n)[:, None]
    Q = np.vstack([2*P[0]-P[1], P, 2*P[-1]-P[-2]]); W = []
    for i in range(1, len(Q)-2):
        a, b, c, d = Q[i-1:i+3]; t0 = 0; t1 = t0+max(np.linalg.norm(b-a), 1e-6)**napiecie; t2 = t1+max(np.linalg.norm(c-b), 1e-6)**napiecie; t3 = t2+max(np.linalg.norm(d-c), 1e-6)**napiecie
        n = max(2, int(np.linalg.norm(c-b)/krok*1.5)+1); t = np.linspace(t1, t2, n)[:-1, None]
        A1 = (t1-t)/(t1-t0)*a+(t-t0)/(t1-t0)*b; A2 = (t2-t)/(t2-t1)*b+(t-t1)/(t2-t1)*c; A3 = (t3-t)/(t3-t2)*c+(t-t2)/(t3-t2)*d
        B1 = (t2-t)/(t2-t0)*A1+(t-t0)/(t2-t0)*A2; B2 = (t3-t)/(t3-t1)*A2+(t-t1)/(t3-t1)*A3; W.append((t2-t)/(t2-t1)*B1+(t-t1)/(t2-t1)*B2)
    return np.vstack(W+[P[-1:]])
def rowno(P, krok=3.):
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; n = max(2, int(round(d[-1]/krok))+1); s = np.linspace(0, d[-1], n); return np.stack([np.interp(s, d, P[:, k]) for k in range(3)], 1)
def rura(os_, r, boki=12):
    """siatka rury wzdłuż osi (ramka równoległa) – do podglądu"""
    P = np.array(os_, float).reshape(-1, 3); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); T = np.gradient(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]
    n = np.cross(T[0], [0, 0, 1.]); n = np.cross(T[0], [0, 1., 0]) if np.linalg.norm(n) < .1 else n; n /= np.linalg.norm(n); V = []; a = np.linspace(0, 2*np.pi, boki, endpoint=False)
    for i in range(len(P)):
        n = n-T[i]*np.dot(n, T[i]); n /= max(np.linalg.norm(n), 1e-9); b = np.cross(T[i], n); V.append(P[i]+r[i]*(np.cos(a)[:, None]*n+np.sin(a)[:, None]*b))
    F = [(i*boki+j, i*boki+(j+1) % boki, (i+1)*boki+j) for i in range(len(P)-1) for j in range(boki)]+[(i*boki+(j+1) % boki, (i+1)*boki+(j+1) % boki, (i+1)*boki+j) for i in range(len(P)-1) for j in range(boki)]
    return np.concatenate(V).astype('f4'), np.array(F, 'i4')
if __name__ == '__main__': szukaj(sys.argv[1])
