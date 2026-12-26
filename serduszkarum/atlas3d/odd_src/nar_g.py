"""Narzędzia regionu „glowa” układu oddechowego: siatki z bazy, cięcie gładkich łatek funkcją skalarną, bryły z pola odległości,
linie po powierzchni, zapis paczki (koder.mjs) i szybki podgląd PNG."""
import os, sys, json, subprocess
for _z in ("OMP_NUM_THREADS", "OPENBLAS_NUM_THREADS", "MKL_NUM_THREADS", "NUMBA_NUM_THREADS"): os.environ[_z] = "1"
import numpy as np
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, T3+'/cialo'); sys.path.insert(0, T3+'/lib')
from siatki import *; import swiatlo
from scipy.spatial import cKDTree
SKALA = .8          # mnożnik budżetu trójkątów obu paczek
BAR = {'chrzastka': 'b9d3dc', 'miesien': 'b5483f', 'wiezadlo': 'e8dcb4', 'blona': 'd9c39a', 'kosc': 'e6d9bd', 'sluzowka': 'e79a93', 'obszar': '35b3c4', 'przewod': '5fb6d8', 'zatoka': 'e5b64a', 'gruczol': 'c98a4a'}

# ---------- siatki ----------
def baza_(x, dl=.8, sk=.5, puch=0., okruchy=.02):
    v, t = wczytaj(x, okruchy); v, t, n0 = zagesc(v, t, dl); a = np.full(len(v), .03); a[:n0] = 1
    if sk: v = wygladz(v, t, sk, a)
    if puch: v = v+normalne(v, t)*puch
    return v, t
def tnij(v, t, *Fy):
    """zostawia część siatki, gdzie każda funkcja F(punkty) < 0; gładki brzeg (cięcie trójkątów)"""
    for F in Fy:
        f = np.asarray(F(v) if callable(F) else F, 'f8'); f = np.where(np.abs(f) < 1e-9, 1e-9, f); w = f < 0; s = w[t].sum(1); T = [t[s == 3]]; V = [v]; m = {}; nr = [len(v)]; now = []
        def pkt(a, b):
            k = (a, b) if a < b else (b, a)
            if k not in m: u = f[k[0]]/(f[k[0]]-f[k[1]]); now.append(v[k[0]]+(v[k[1]]-v[k[0]])*u); m[k] = nr[0]; nr[0] += 1
            return m[k]
        Q = []
        for tr in t[(s == 1) | (s == 2)]:
            q = w[tr]; r = int(np.argmax(q)) if q.sum() == 1 else int(np.argmin(q)); a, b, c = int(tr[r]), int(tr[(r+1) % 3]), int(tr[(r+2) % 3]); p1, p2 = pkt(a, b), pkt(a, c)
            Q += [(a, p1, p2)] if q.sum() == 1 else [(p1, b, c), (p1, c, p2)]
        v = np.concatenate([v, np.array(now).reshape(-1, 3)]); t = np.concatenate(T+[np.array(Q, 'i8').reshape(-1, 3)])
        if not len(t): return np.zeros((0, 3)), np.zeros((0, 3), 'i8')
        v, t = zgrzej(v, t, 1e-4)
    return v, t
def odsun(v, t, d, n=None): return v+(normalne(v, t) if n is None else n)*d
def polacz(*S):
    V, T, o = [], [], 0
    for v, t in S: V.append(v); T.append(np.asarray(t, 'i8')+o); o += len(v)
    return np.concatenate(V), np.concatenate(T)
def lustro(v, t, l): return v*[-1, 1, 1]+[l, 0, 0], t[:, ::-1]
def brzegi(v, t):
    """pętle brzegowe siatki -> lista łamanych (najdłuższa pierwsza)"""
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); S = {(a, b) for a, b in e.tolist()}; N = {a: b for a, b in S if (b, a) not in S}; L = []
    while N:
        a, b = N.popitem(); p = [a]
        while b in N: p.append(b); b = N.pop(b)
        L.append(np.array(p+[b]))
    return sorted((v[p] for p in L), key=lambda P: -np.linalg.norm(np.diff(P, axis=0), axis=1).sum())
def tasma(P, n, szer, gr=.5, seg=8):
    """płaskie włókno: oś P, normalna n (jeden wektor lub na punkt), szerokość (liczba lub na punkt), grubość -> zamknięta siatka o przekroju eliptycznym"""
    P = np.array(P, float); T_ = np.gradient(P, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None]; n = np.broadcast_to(np.array(n, float), P.shape); n = n-T_*(n*T_).sum(1)[:, None]; n = n/np.linalg.norm(n, axis=1)[:, None]; b = np.cross(T_, n)
    s = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(szer))), np.atleast_1d(szer)); g = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(gr))), np.atleast_1d(gr)); a = np.linspace(0, 2*np.pi, seg, endpoint=False)
    V = (P[:, None]+b[:, None]*(np.cos(a)[:, None]*s[:, None, None]/2)+n[:, None]*(np.sin(a)[:, None]*g[:, None, None]/2)).reshape(-1, 3); m = len(P); F = []
    for i in range(m-1):
        for j in range(seg): q = (j+1) % seg; F += [(i*seg+j, i*seg+q, (i+1)*seg+j), (i*seg+q, (i+1)*seg+q, (i+1)*seg+j)]
    V = np.concatenate([V, P[:1], P[-1:]]); k = m*seg
    for j in range(seg): q = (j+1) % seg; F += [(k, q, j), (k+1, (m-1)*seg+j, (m-1)*seg+q)]
    t = np.array(F, 'i8'); 
    if objetosc(V-V.mean(0), t) < 0: t = t[:, ::-1]
    return V, t
def plachta(K, gr=0., gest=1.):
    """powierzchnia rozpięta między łamanymi K[0], K[1], … (każda próbkowana tak samo); gr>0 = zamknięta płytka tej grubości"""
    n = max(4, int(max(np.linalg.norm(np.diff(np.array(k, float), axis=0), axis=1).sum() for k in K)/gest)); R = [rown(krzywa(k, gest/2) if len(k) > 2 else np.array(k, float), n) for k in K]; R = np.array(R)
    if len(K) > 2 or True:
        m = max(3, int(np.linalg.norm(np.diff(R, axis=0), axis=2).sum(0).max()/gest)); R = np.stack([rown(krzywa(R[:, j], gest/2) if len(K) > 2 else R[:, j], m) for j in range(n)], 1)
    m = len(R); V = R.reshape(-1, 3); F = np.array([(i*n+j, i*n+j+1, (i+1)*n+j) for i in range(m-1) for j in range(n-1)]+[(i*n+j+1, (i+1)*n+j+1, (i+1)*n+j) for i in range(m-1) for j in range(n-1)], 'i8')
    if gr <= 0: return V, F
    return grubo(V, F, gr)
def grubo(v, t, gr):
    """zamyka otwartą łatkę w płytkę o grubości gr"""
    n = normalne(v, t); a, b = v+n*gr/2, v-n*gr/2; m = len(v); e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); S = {(x, y) for x, y in e.tolist()}; B = np.array([(x, y) for x, y in S if (y, x) not in S], 'i8').reshape(-1, 2)
    return np.concatenate([a, b]), np.concatenate([t, t[:, ::-1]+m, np.c_[B[:, 1], B[:, 0], B[:, 0]+m], np.c_[B[:, 1], B[:, 0]+m, B[:, 1]+m]])
def rown(P, n):
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; s = np.linspace(0, d[-1], n); return np.stack([np.interp(s, d, P[:, k]) for k in range(P.shape[1])], 1)
class Pw:
    """najbliższy punkt i rzut na powierzchnię (v,t)"""
    def __init__(s, v, t): import trimesh; s.m = trimesh.Trimesh(v, t, process=False)
    def naj(s, P): p, d, i = s.m.nearest.on_surface(np.atleast_2d(np.array(P, float))); return p, d, s.m.face_normals[i]
    def rzut(s, p, k):
        q, _, i = s.m.ray.intersects_location([p], [np.array(k, float)/np.linalg.norm(k)]); return q[np.argsort(np.linalg.norm(q-np.array(p), axis=1))]
    def linia(s, P, krok=.6, nad=.25):
        """krzywa przez punkty, położona na powierzchni i lekko nad nią"""
        Q = krzywa(P, krok); p, _, n = s.naj(Q); Q = p+n*nad
        for _ in range(3): Q[1:-1] = (Q[:-2]+2*Q[1:-1]+Q[2:])/4
        return Q
def plaszcz(p, n): p = np.array(p, float); n = np.array(n, float); return lambda v: (v-p)@n
def kula(p, r): return lambda v: np.linalg.norm(v-np.array(p, float), axis=1)-r
def kapsula(P, r, k=0.):
    """SDF rury wzdłuż łamanej P o promieniach r (na węzeł), na punktach X[..., 3]"""
    P = np.array(P, float); r = np.broadcast_to(np.array(r, float), (len(P),))
    def f(X):
        o = np.full(X.shape[:-1], 1e3)
        for a, b, ra, rb in zip(P[:-1], P[1:], r[:-1], r[1:]):
            d = b-a; u = np.clip(((X-a)@d)/max(d@d, 1e-9), 0, 1); q = np.linalg.norm(X-a-u[..., None]*d, axis=-1)-(ra+(rb-ra)*u); o = np.minimum(o, q) if not k else gmin(o, q, k)
        return o
    return f

# ---------- zbieranie obiektów i zapis ----------
class Paczka:
    def __init__(s, pak): s.pak = pak; s.O = []; s.e = []; s.pk = []; s.b = []
    def bryla(s, id_, st, v, t, bar, n='', cel=1200, l=None, g=None, gleb=2, bl=.35, gladko=True, w=None, ob=None, **dod):
        """st: 'S' | 'L' | 'P' | 'LP' (lustro x' = l − x); w = id w drzewie (domyślnie id_)"""
        if not len(t): print('PUSTE', id_); return
        ob = ob or id_; s.O.append(dict(ob=ob, n=n or id_, v=np.asarray(v, 'f8'), t=np.asarray(t, 'i8'), bar=bar, cel=cel, l=l if st == 'LP' else None, st='L' if st == 'LP' else st, g=g or {'chrzastka': 'chrzastka', 'miesien': 'miesien', 'kosc': 'kosc'}.get(bar, 'narzad'), gleb=gleb, bl=bl))
        for z in ('LP' if st == 'LP' else st): s.b.append(dict(i=w or id_, s=z, pak=s.pak, ob=ob, bar=bar, **dod))
    def linia(s, id_, st, P, r=.45, kol=None, l=None, **dod):
        P = np.array(P, float)
        for z in ('LP' if st == 'LP' else st):
            Q = P*[-1, 1, 1]+[l, 0, 0] if (st == 'LP' and z == 'P') else P; R = np.broadcast_to(np.atleast_1d(np.array(r, float)), (len(Q),)) if np.ndim(r) == 0 or len(np.atleast_1d(r)) == 1 else np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(r)), r)
            s.e.append(dict(i=id_, s=z, os=Q, r=R, **({'kol': kol, 'od': False} if kol else {'l': 1}), **dod))
    def punkt(s, id_, st, x, n=None, r=None, l=None, **dod):
        for z in ('LP' if st == 'LP' else st):
            f = np.array([-1, 1, 1]) if (st == 'LP' and z == 'P') else np.array([1, 1, 1]); y = np.array(x, float)*f+([l, 0, 0] if (st == 'LP' and z == 'P') else 0)
            s.pk.append(dict(i=id_, s=z, x=[round(float(a), 2) for a in y], **({'n': [round(float(a), 3) for a in np.array(n, float)/np.linalg.norm(n)*f]} if n is not None else {}), **({'r': r} if r else {}), **dod))
    def dane(s):
        E = []; ile = {}
        for q in s.e:
            q = dict(q); P = q.pop('os'); r = q.pop('r'); k = (q['i'], q['s']); cz = ile.get(k, 0); ile[k] = cz+1
            E.append(dict(i=q.pop('i'), s=q.pop('s'), **({'cz': cz} if cz else {}), dl=round(float(np.linalg.norm(np.diff(P, axis=0), axis=1).sum()), 1), os=np.round(P*20).astype(int).ravel().tolist(), r=[max(1, int(x)) for x in np.round(np.asarray(r)*50)], **q))
        return dict(v=1, e=E, b=s.b, pk=s.pk)
    def zapisz(s):
        WYJ = T3+'/cialo/wyjscie/'; U = uprosc([(o['v'], o['t'], o['cel']*SKALA, o['bl'], .5) for o in s.O]); b = bytearray(); ob = []
        def daj(x): p = len(b); b.extend(x.tobytes()); b.extend(b'\0'*(-len(b) % 4)); return p
        zas = polacz(*[(o['v'], o['t']) for o in s.O if o['bar'] in ('chrzastka', 'kosc')]) if any(o['bar'] in ('chrzastka', 'kosc') for o in s.O) else None
        L = [(o, u) for o, u in zip(s.O, U)]; L.sort(key=lambda a: a[0]['bar'])
        for o, (v, t, n, _) in L:
            v, t = np.asarray(v, 'f8'), np.asarray(t, 'i8'); m = (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2]); t = t[m]; u = np.zeros(len(v), bool); u[t.ravel()] = True; k = np.cumsum(u)-1; v, n, t = v[u], n[u], k[t]
            sc = scena(o['v'], o['t']) if zas is None or o.get('sam') or o['bar'] not in ('chrzastka', 'kosc') else scena(*zas); r = float(np.linalg.norm(v.max(0)-v.min(0))); ao, go = swiatlo.okluzja(v, n, sc, 48, 14.); a = np.stack([swiatlo.rozmyj(ao, t, 1), swiatlo.rozmyj(go, t, 1), swiatlo.wypuklosc(v, n, t, min(6, max(1.2, r/28)))], 1)
            K = np.median(np.linalg.norm(v[t[:, 0]]-v[t[:, 1]], axis=1)); krok = float(f'{float(np.clip(K/48, .01, .1)):.2g}'); A = np.stack([np.round(np.clip(a[:, 0], 0, 1)*63)*4, np.round(np.clip(a[:, 1], 0, 1)*63)*4, np.clip(np.round(a[:, 2]*31)*4+128, 0, 252)], 1).astype('u1')
            ob.append(dict(id=o['ob'], n=o['n'], la='', g=o['g'], mat={'chrzastka': 'chrzastka', 'miesien': 'miesien', 'wiezadlo': 'sciegno', 'kosc': 'kosc', 'jama': 'jama', 'blona-tlo': 'blona'}.get(o['bar'], 'narzad'), gleb=o['gleb'], str=o['st'], nv=len(v), nt=len(t), krok=krok, p=daj(v.astype('<f4')), nn=daj(n.astype('<f4')), t=daj(t.astype('<u4')), a=daj(np.ascontiguousarray(A)), w=0, l=o['l'], d=None)); o['wyn'] = (v, t)
        p = f'{ROB}k_{s.pak}'; open(p+'.bin', 'wb').write(bytes(b)); json.dump(dict(pak=s.pak, ob=ob), open(p+'.json', 'w'), ensure_ascii=False)
        r = subprocess.run(['node', '--max-old-space-size=3000', T3+'/cialo/koder.mjs', p, WYJ+s.pak+'.json'], capture_output=True, text=True); print(r.stdout[-400:], r.stderr[-1500:])
        if r.returncode: raise SystemExit(1)
        return json.loads(r.stdout.strip().split('\n')[-1])

def podglad(P, wyj, widoki, tylko=None, bez=None, tnij_=None, bok=560, extra=(), linie=True, szkl=(), ops=.28):
    """P = Paczka lub lista; widoki: [(az, wys, x, y, z, kadr mm)]; tnij_ = (n, d): zostaje n·x+d>=0; szkl = wzorce id półprzejrzystych"""
    import re; G = []; b = bytearray()
    def d(n, v, t, kol, op=1):
        if tnij_ is not None and len(t): v, t = tnij(v, t, lambda x: -(x@np.array(tnij_[0], float)+tnij_[1]))
        if not len(t): return
        v = np.asarray(v, '<f4'); t = np.asarray(t, '<u4'); N = normalne(v, t.astype('i8')).astype('<f4'); G.append(dict(n=n, k=kol, op=op, v=[len(b), v.size], m=[len(b)+v.nbytes, N.size], t=[len(b)+v.nbytes*2, t.size])); b.extend(v.tobytes()+N.tobytes()+t.tobytes())
    ok = lambda i: (tylko is None or re.search(tylko, i)) and not (bez and re.search(bez, i))
    for pp in (P if isinstance(P, (list, tuple)) else [P]):
        for o in pp.O:
            if not ok(o['ob']): continue
            v, t = o.get('wyn') or (o['v'], o['t']); op = ops if any(re.search(z, o['ob']) for z in szkl) else 1
            d(o['ob'], v, t, BAR.get(o['bar'], '999999'), op)
            if o['l'] is not None: d(o['ob'], *lustro(v, t, o['l']), BAR.get(o['bar'], '999999'), op)
        if linie:
            for q in pp.e:
                if ok(q['i']): d(q['i'], *map(np.asarray, _rura(q['os'], q['r'])), {'t': 'd0202a', 'z': '3a58b0', 'n': 'e8c020'}.get(q.get('kol'), '102a60'))
            for q in pp.pk:
                if ok(q['i']): import trimesh; m = trimesh.creation.icosphere(1, .55); d(q['i'], m.vertices+q['x'], m.faces, 'ff2fd0')
    for v, t, kol, op in extra: d('x', v, t, kol, op)
    p = f'{T3}/podglad/.g{os.getpid()}'; open(p+'.bin', 'wb').write(bytes(b)); json.dump(dict(g=G, w=[list(w) for w in widoki], bok=bok), open(p+'.json', 'w')); r = subprocess.run(['node', T3+'/lib/pokaz.js', p, os.path.abspath(wyj)], capture_output=True, text=True, timeout=170); print(r.stdout[-300:], r.stderr[-600:]); os.remove(p+'.bin'); os.remove(p+'.json')
def _rura(P, r):
    from baza import rura; v, t = rura(P, r, 6); return v.astype('f8'), t.astype('i8')
