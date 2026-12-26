"""Obróbka siatek ciała: wczytanie, sklejenie, zagęszczenie po gładkiej powierzchni, wygładzanie (cienka płyta), upraszczanie, woksele.
Wszystko w mm, układ jak w lib/baza.py (x+ = lewa strona ciała)."""
import sys, os, json, subprocess, numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl, scipy.sparse.csgraph as cg
from numba import njit
C3 = os.path.dirname(os.path.abspath(__file__)); T3 = os.path.dirname(C3); ROB = C3+'/robocze/'; os.makedirs(ROB, exist_ok=True)
sys.path.insert(0, T3+'/lib')
from baza import PLIKI, KONC, NAZWA, pliki, _obj, krzywa, rowno

# ---------- podstawy ----------
def zgrzej(v, t, eps=1e-3):
    q = np.round(np.asarray(v, 'f8')/eps).astype('i8'); _, i, inv = np.unique(q, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); t = inv[t]
    ok = (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2]); return zwarta(np.asarray(v, 'f8')[i], t[ok])
def zwarta(v, t):
    u = np.zeros(len(v), bool); u[t.ravel()] = True; m = np.cumsum(u)-1; return v[u], m[t]
def skladowe(v, t):
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]]]); k, l = cg.connected_components(sp.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(v),)*2), directed=False); return k, l[t[:, 0]]
def bez_okruchow(v, t, ile=.02):
    """usuwa oderwane drobiny (mniej niż `ile` największej składowej)"""
    k, l = skladowe(v, t)
    if k == 1: return v, t
    c = np.bincount(l, minlength=k); return zwarta(v, t[c[l] >= max(8, ile*c.max())])
def objetosc(v, t): v = v.astype('f8'); return float(np.einsum('ij,ij->', v[t[:, 0]], np.cross(v[t[:, 1]], v[t[:, 2]])))/6
def pole(v, t): return float(np.linalg.norm(np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]), axis=1).sum()/2)
@njit(cache=True)
def _norm(v, t):
    N = np.zeros_like(v)
    for f in range(len(t)):
        a, b, c = t[f, 0], t[f, 1], t[f, 2]; e0 = v[b]-v[a]; e1 = v[c]-v[b]; e2 = v[a]-v[c]
        n = np.array([e0[1]*-e2[2]+e0[2]*e2[1], e0[2]*-e2[0]+e0[0]*e2[2], e0[0]*-e2[1]+e0[1]*e2[0]]); d = np.sqrt((n**2).sum())
        if d < 1e-20: continue
        n /= d; l0 = np.sqrt((e0**2).sum())+1e-20; l1 = np.sqrt((e1**2).sum())+1e-20; l2 = np.sqrt((e2**2).sum())+1e-20
        A = np.arccos(min(1., max(-1., -(e0*e2).sum()/(l0*l2)))); B = np.arccos(min(1., max(-1., -(e0*e1).sum()/(l0*l1)))); C = np.pi-A-B
        N[a] += n*A; N[b] += n*B; N[c] += n*C
    for i in range(len(v)):
        d = np.sqrt((N[i]**2).sum())
        if d > 1e-20: N[i] /= d
        else: N[i, 2] = 1.
    return N
def normalne(v, t): return _norm(np.asarray(v, 'f8'), np.asarray(t, 'i8'))
def wczytaj(x, okruchy=.02):
    """x: FJ…, nazwa angielska, pojęcie, 're:…' albo lista -> jedna siatka (v f8, t i8)"""
    V, T, o = [], [], 0
    for a in ([x] if isinstance(x, str) else x):
        L = pliki(a)
        if not L: raise KeyError(a)
        for f in L:
            v, t = _obj(f)
            if not len(t): continue
            v, t = zgrzej(v, t.astype('i8')); v, t = bez_okruchow(v, t, okruchy)
            if objetosc(v-v.mean(0), t) < 0: t = t[:, ::-1]
            V.append(v); T.append(t+o); o += len(v)
    return np.concatenate(V), np.concatenate(T)

# ---------- zagęszczanie po gładkiej powierzchni (trójkąty PN) ----------
@njit(cache=True)
def _krawedzie(t, n):
    """nr krawędzi dla każdego boku trójkąta; zwraca (nr[m,3], krawędzie[k,2])"""
    m = len(t); gl = np.full(n, -1, np.int64); nast = np.empty(3*m, np.int64); E = np.empty((3*m, 2), np.int64); I = np.empty((m, 3), np.int64); k = 0
    for f in range(m):
        for j in range(3):
            a, b = t[f, j], t[f, (j+1) % 3]
            if a > b: a, b = b, a
            e = gl[a]
            while e >= 0 and E[e, 1] != b: e = nast[e]
            if e < 0: e = k; k += 1; E[e, 0] = a; E[e, 1] = b; nast[e] = gl[a]; gl[a] = e
            I[f, j] = e
    return I, E[:k].copy()
@njit(cache=True)
def _podziel(v, t, N, I, E, zn):
    ne = np.cumsum(zn)-1+len(v); V = np.empty((len(v)+int(zn.sum()), 3)); V[:len(v)] = v
    for e in range(len(E)):
        if zn[e]:
            a, b = E[e]; d = v[b]-v[a]; V[ne[e]] = (v[a]+v[b])/2-((d*N[a]).sum()*N[a]-(d*N[b]).sum()*N[b])/8
    T = np.empty((4*len(t), 3), np.int64); k = 0
    for f in range(len(t)):
        p = t[f]; z = [bool(zn[I[f, 0]]), bool(zn[I[f, 1]]), bool(zn[I[f, 2]])]; s = z[0]+z[1]+z[2]
        if s == 0: T[k] = p; k += 1; continue
        if s == 3:
            a, b, c = ne[I[f, 0]], ne[I[f, 1]], ne[I[f, 2]]
            T[k, 0], T[k, 1], T[k, 2] = p[0], a, c; T[k+1, 0], T[k+1, 1], T[k+1, 2] = a, p[1], b; T[k+2, 0], T[k+2, 1], T[k+2, 2] = c, b, p[2]; T[k+3, 0], T[k+3, 1], T[k+3, 2] = a, b, c; k += 4; continue
        r = 0
        if s == 1:
            while not z[r]: r += 1
            x, y, w = p[r], p[(r+1) % 3], p[(r+2) % 3]; a = ne[I[f, r]]
            T[k, 0], T[k, 1], T[k, 2] = x, a, w; T[k+1, 0], T[k+1, 1], T[k+1, 2] = a, y, w; k += 2
        else:
            while z[r]: r += 1          # bok r niepodzielony
            r = (r+1) % 3; x, y, w = p[r], p[(r+1) % 3], p[(r+2) % 3]; a, b = ne[I[f, r]], ne[I[f, (r+1) % 3]]   # x-y i y-w podzielone, w-x nie
            T[k, 0], T[k, 1], T[k, 2] = a, y, b; k += 1
            if ((V[a]-V[w])**2).sum() < ((V[b]-V[x])**2).sum(): T[k, 0], T[k, 1], T[k, 2] = x, a, w; T[k+1, 0], T[k+1, 1], T[k+1, 2] = a, b, w
            else: T[k, 0], T[k, 1], T[k, 2] = x, a, b; T[k+1, 0], T[k+1, 1], T[k+1, 2] = x, b, w
            k += 2
    return V, T[:k].copy()
def zagesc(v, t, dl, ile=6):
    """dzieli krawędzie dłuższe niż dl; nowe punkty na gładkiej płacie PN. Zwraca v, t, n0 (tyle pierwszych = punkty pierwotne)"""
    n0 = len(v)
    for _ in range(ile):
        I, E = _krawedzie(t, len(v)); L = np.linalg.norm(v[E[:, 0]]-v[E[:, 1]], axis=1); zn = L > dl
        if not zn.any(): break
        v, t = _podziel(v, t, normalne(v, t), I, E, zn)
    return v, t, n0

# ---------- wygładzanie: cienka płyta z przywiązaniem do punktów ----------
def _cot(v, t):
    n = len(v); W = []; I = []; J = []; A = np.zeros(n)
    a2 = np.linalg.norm(np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]), axis=1); a2 = np.maximum(a2, 1e-9)
    for k in range(3):
        i, j, o = t[:, k], t[:, (k+1) % 3], t[:, (k+2) % 3]; c = np.einsum('ij,ij->i', v[i]-v[o], v[j]-v[o])/a2; c = np.clip(c, .02, 6)/2
        I += [i, j]; J += [j, i]; W += [c, c]; np.add.at(A, t[:, k], a2/6)
    C = sp.csr_matrix((np.concatenate(W), (np.concatenate(I), np.concatenate(J))), shape=(n, n)); return sp.diags(np.asarray(C.sum(1)).ravel())-C, np.maximum(A, 1e-6)
def wygladz(v, t, skala, alfa=None, iter=250, tol=1e-5):
    """usuwa szczegóły drobniejsze niż `skala` mm (cienka płyta), nie kurczy bryły; alfa = siła przywiązania na punkt"""
    if skala <= 0: return v
    C, A = _cot(v, t); a = np.ones(len(v)) if alfa is None else alfa; Am = np.maximum(A, np.median(A)*.25)
    K = sp.diags(A*a)+skala**4*(C@sp.diags(1/Am)@C); d = K.diagonal(); M = sp.diags(1/d); out = v.copy()
    for k in range(3):
        c0 = v[:, k].mean(); x, _ = sl.cg(K, A*a*(v[:, k]-c0), x0=v[:, k]-c0, rtol=tol, maxiter=iter, M=M); out[:, k] = x+c0
    return out
def ladna(v, t, dl, skala, wolne=.03):
    """zagęszczenie + gładka powierzchnia przechodząca blisko punktów pierwotnych (na siatki rzadkie)"""
    v, t, n0 = zagesc(v, t, dl); a = np.full(len(v), wolne); a[:n0] = 1; return wygladz(v, t, skala, a), t

# ---------- upraszczanie (meshoptimizer w node; zachowuje normalne siatki gęstej) ----------
def uprosc(zad):
    """zad: lista (v, t, cel trójkątów, dopuszczalny błąd mm[, waga normalnych]) -> lista (v, t, n) – n z siatki gęstej"""
    if not zad: return []
    b = b''; D = []; wsad = []
    for z in zad:
        v, t, cel, bl = z[:4]; w = z[4] if len(z) > 4 else .5; o = z[5] if len(z) > 5 else {}; n = o['n'] if o.get('n') is not None else normalne(v, t); wsad.append((v, n))
        D.append(dict(v=[len(b), len(v)], cel=int(cel), bl=float(bl), w=w, lock=bool(o.get('lock')))); b += np.asarray(v, '<f4').tobytes()+np.asarray(n, '<f4').tobytes(); D[-1]['t'] = [len(b), len(t)]; b += np.asarray(t, '<u4').tobytes()
    p = f'{ROB}u{os.getpid()}'; open(p+'.bin', 'wb').write(b); json.dump(D, open(p+'.json', 'w'))
    r = subprocess.run(['node', C3+'/uprosc.mjs', p], capture_output=True, text=True)
    if r.returncode: raise RuntimeError(r.stderr[-2000:])
    W = json.load(open(p+'.wyj.json')); B = open(p+'.wyj.bin', 'rb').read(); out = []
    for (v, n), w in zip(wsad, W):
        t = np.frombuffer(B, '<u4', w[1], w[0]).reshape(-1, 3).astype('i8'); u = np.zeros(len(v), bool); u[t.ravel()] = True; m = np.cumsum(u)-1; out.append((v[u], m[t], n[u], u))
    for e in ('.bin', '.json', '.wyj.bin', '.wyj.json'): os.remove(p+e)
    for i, z in enumerate(zad):      # siatki o splątanej budowie (stykające się ścianki): zwykłe upraszczanie kwadrykami, normalne i włókna z najbliższego punktu gęstej
        if len(out[i][1]) > 1.35*z[2]+40:
            import fast_simplification as fs; from scipy.spatial import cKDTree
            v0, n0 = wsad[i]; v, t = fs.simplify(np.asarray(v0, 'f4'), np.asarray(z[1], 'i4'), target_count=int(z[2])); v, t = zgrzej(np.asarray(v, 'f8'), np.asarray(t, 'i8'), 1e-4); d, j = cKDTree(v0).query(v, k=4); m = normalne(v, t); q = (n0[j]*m[:, None]).sum(2); j = j[np.arange(len(v)), np.argmax(q-d*.2, axis=1)]; out[i] = (v, t, n0[j], j)
    return out

# ---------- woksele ----------
def scena(v, t):
    from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
    s = rs.EmbreeScene(); TriangleMesh(s, np.asarray(v, 'f4'), np.asarray(t, 'i4')); return s
@njit(cache=True)
def _wnetrze(v, t, x0, h, nx, ny, nz):
    """liczba obejść (promień +z przez środki wokseli) -> bryła bool; siatka zamknięta"""
    W = np.zeros((nx, ny, nz+1), np.int16)
    for f in range(len(t)):
        a, b, c = v[t[f, 0]], v[t[f, 1]], v[t[f, 2]]; d = (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        if d == 0: continue
        i0 = max(0, int(np.ceil((min(a[0], b[0], c[0])-x0[0])/h))); i1 = min(nx-1, int(np.floor((max(a[0], b[0], c[0])-x0[0])/h))); j0 = max(0, int(np.ceil((min(a[1], b[1], c[1])-x0[1])/h))); j1 = min(ny-1, int(np.floor((max(a[1], b[1], c[1])-x0[1])/h)))
        for i in range(i0, i1+1):
            px = x0[0]+i*h+1.234e-5*h
            for j in range(j0, j1+1):
                py = x0[1]+j*h+2.345e-5*h; u = ((px-a[0])*(c[1]-a[1])-(py-a[1])*(c[0]-a[0]))/d; w = ((b[0]-a[0])*(py-a[1])-(b[1]-a[1])*(px-a[0]))/d
                if u < 0 or w < 0 or u+w > 1: continue
                z = a[2]+u*(b[2]-a[2])+w*(c[2]-a[2]); k = int(np.ceil((z-x0[2])/h)); k = min(max(k, 0), nz); W[i, j, k] += (1 if d < 0 else -1)
    for i in range(nx):
        for j in range(ny):
            s = 0
            for k in range(nz+1): s += W[i, j, k]; W[i, j, k] = s
    return W[:, :, :nz] > 0
class Siatka3:
    """regularna siatka wokseli: x0 (róg), h (krok), ksztalt"""
    def __init__(s, lo, hi, h): s.h = float(h); s.x0 = np.asarray(lo, float); s.k = tuple(int(np.ceil((b-a)/h))+1 for a, b in zip(lo, hi))
    def osie(s): return [s.x0[i]+np.arange(s.k[i])*s.h for i in range(3)]
    def punkty(s): return np.stack(np.meshgrid(*s.osie(), indexing='ij'), -1)
    def bryla(s, v, t): return _wnetrze(np.asarray(v, 'f8'), np.asarray(t, 'i8'), s.x0, s.h, *s.k)
    def odl(s, B):
        """odległość ze znakiem (− wewnątrz) z bryły bool, mm"""
        from scipy.ndimage import distance_transform_edt as edt
        if not B.any(): return np.full(s.k, 1e3)
        return (edt(~B)-edt(B))*s.h+(np.where(B, .5, -.5)*s.h)
    def pow(s, F, poziom=0.):
        """izopowierzchnia F=poziom (F<0 wewnątrz) -> siatka z normalnymi na zewnątrz"""
        from skimage.measure import marching_cubes as mc
        F = np.pad(F, 1, constant_values=float(max(F.max(), poziom+1))); v, t, _, _ = mc(F.astype('f4'), poziom, allow_degenerate=False); v = (v-1)*s.h+s.x0; t = t.astype('i8')
        if objetosc(v-v.mean(0), t) < 0: t = t[:, ::-1]
        return zgrzej(v, t, 1e-4)
def gmin(a, b, k):
    """gładka suma brył (SDF)"""
    h = np.clip(.5+.5*(b-a)/k, 0, 1); return b+(a-b)*h-k*h*(1-h)
