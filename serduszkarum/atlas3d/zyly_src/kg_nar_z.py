"""pomoce regionu kg (żyły kończyny górnej i ściany tułowia): kotwice na skórze (kąt/poziom), układanie żył skórnych pod skórą, odsuwanie od tętnic i kości, dopinanie do wierzchołków osi"""
import sys, os
_T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path[:0] = [_T+'/lib']; from zyly import *
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter1d as gf
import trimesh
R = Region('kg')
# ── tętnice po sklejeniu (dane3d.json), próbkowane co 1 mm
_D = json.load(open(T3+'/dane3d.json')); _D = _D['e'] if 'e' in _D else json.load(open(T3+'/silnik/proba/dane3d.json'))['e']
_X, _R, _I = [], [], []
for c in _D:
    P = np.array(c['os'], float).reshape(-1, 3)/20; r = np.array(c['r'], float)/50
    if P[:, 2].min() > 1420 or P[:, 2].max() < 640 or c['s'] == 'P' and P[:, 0].max() < -60: continue
    Q = rowno(P, 1.); _X.append(Q); _R.append(np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(r)), r)); _I += [c['i']]*len(Q)
TX, TR, TI = np.vstack(_X), np.concatenate(_R), np.array(_I); TK = cKDTree(TX)
def luk(P): return np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
def rr(r, n): r = np.atleast_1d(np.array(r, float)); return np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r)
def oska(c): return np.array(c['os'], float).reshape(-1, 3)
def szuk(id, st=None, cz=None): return [c for c in R.n if c['id'] == id and (st is None or c['str'] == st) and (cz is None or c['cz'] == cz)]
def wz(id, p, st=None, cz=None, od_pocz=0.):
    """wierzchołek osi żyły id najbliższy punktowi p"""
    nb = None
    for c in szuk(id, st, cz) or szuk(id, None, cz):
        P = oska(c); d = np.linalg.norm(P-np.array(p, float), axis=1); d[luk(P) < od_pocz] = 1e9; j = int(d.argmin())
        if nb is None or d[j] < nb[0]: nb = (d[j], P[j], c['r'][j])
    return nb[1].copy()
# ── siatki: skóra (lewa kończyna + lewa połowa tułowia), mięśnie i kości kończyny
def wytnij(v, t, m): k = m[t].all(1); t = t[k]; u, inv = np.unique(t, return_inverse=True); return v[u], inv.reshape(-1, 3)
def _pow(v, t): p = object.__new__(Pow); p.m = trimesh.Trimesh(v, t, process=False); return p
def _zewn():
    """zewnętrzna ściana skóry (siatka bazy jest dwuścienna): z punktu tuż przed trójkątem liczba przebić do nieskończoności dzieli się przez 4; lewa połowa ciała, z 630–1445"""
    f = T3+'/cache/kg_skora_zewn.npz'
    if not os.path.exists(f):
        v, t = siatka('Skin'); v = v.astype(float); m = trimesh.Trimesh(v, t, process=False); c = v[t].mean(1); K = np.where((c[:, 0] > -14) & (c[:, 2] > 630) & (c[:, 2] < 1445))[0]; n = m.face_normals[K]; g = np.zeros(len(K))
        for d in (n, n*.5+[.3, -.6, .1], n*.5+[.6, .2, -.2], n*.4+[.1, .7, .3], n*.6+[.2, -.3, .6]):
            d = d/np.linalg.norm(d, axis=1)[:, None]; _, ir, _ = m.ray.intersects_location(c[K]+n*.05, d); k = np.bincount(ir, minlength=len(K)) % 4; g += np.where((d*n).sum(1) > .15, np.where(k == 0, 1, np.where(k == 2, -1, 0)), 0)
        u, inv = np.unique(t[K[g > 0]], return_inverse=True); np.savez(f, v=v[u], t=inv.reshape(-1, 3))
    z = np.load(f); return z['v'], z['t']
SK = _pow(*_zewn())
_vn = normalne(np.asarray(SK.m.vertices, 'f8'), np.asarray(SK.m.faces)); _vk = cKDTree(SK.m.vertices)
def skora(P):
    """najbliższy punkt skóry, głębokość pod nią (+ = pod skórą), gładka normalna na zewnątrz"""
    P = np.atleast_2d(np.array(P, float)); q, d, n = SK.najblizej(P); _, i = _vk.query(q, k=8); m = _vn[i].sum(1); m /= np.linalg.norm(m, axis=1)[:, None]
    return q, -d*np.sign(np.einsum('ij,ij->i', P-q, n)+1e-9), m
_wyk = 'arter|vein|venous|Skin|nerve|segment|Right|palmar arch|lung|bronch'
MIES = [f for f, q in PLIKI.items() if q[1][0] > 60 and q[1][3] > 150 and q[1][5] < 1360 and q[1][2] > 640 and not re.search(_wyk, q[0], re.I)]
KOSCI = Pow(['re:^Left (humerus|radius|ulna|scapula|clavicle|scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate|(first|second|third|fourth|fifth) metacarpal bone)$', 're:phalanx of left (thumb|index|middle|ring|little)', 're:^Left (first|second|third|fourth|fifth|sixth|seventh|eighth) rib$'], lekko=5000)
MU = Pow(MIES, lekko=5000)
# ── kotwice: kończyna w przekroju poziomym, kąt 0 = przód, 90 = bok (promieniowo), −90 = przyśrodkowo (łokciowo), 180 = tył
_OS = np.array([(790, 260, -121), (815, 254, -113), (850, 249, -104), (900, 238, -90), (950, 228, -80), (1000, 216, -74), (1040, 209, -70), (1090, 201, -74), (1140, 194, -73), (1190, 186, -72), (1240, 180, -74)], float)
def sr(z): return np.array([np.interp(z, _OS[:, 0], _OS[:, 1]), np.interp(z, _OS[:, 0], _OS[:, 2]), z])
def ks(z, kat, gl=3.):
    """punkt pod skórą kończyny na wysokości z w kierunku kat (stopnie), gl mm pod powierzchnią"""
    a = np.radians(kat); k = np.array([np.sin(a), -np.cos(a), 0]); h = SK.promien(sr(z), k); assert len(h), (z, kat); return h[0]-k*gl
def grz(x, z, gl=2.):
    """punkt pod skórą grzbietu ręki nad (x,z)"""
    h = SK.promien((x, -20., z), (0, -1, 0)); assert len(h), (x, z); return h[0]+np.array([0, -gl, 0])
def dlon(x, z, gl=2.):
    h = SK.promien((x, -240., z), (0, 1, 0)); assert len(h), (x, z); return h[0]+np.array([0, gl, 0])
def tul(x, z, gl=3.):
    """punkt pod skórą przedniej ściany tułowia nad (x,z)"""
    h = SK.promien((x, -320., z), (0, 1, 0)); assert len(h), (x, z); return h[0]+np.array([0, gl, 0])
# ── układanie osi
def odsun_tet(P, r, luz, stale, bez=(), dod=()):
    """jeden krok odsunięcia punktów osi od tętnic i od własnych żył dod=[(oś, r)]"""
    ruch = False; M = P.copy(); L = TK.query_ball_point(P, r+6.+luz)
    for i in range(len(P)):
        if stale[i]: continue
        J = np.array(L[i], int); K = []
        if len(J) and len(bez): J = J[~np.isin(TI[J], list(bez))]
        if len(J):
            v = P[i]-TX[J]; d = np.linalg.norm(v, axis=1); g = TR[J]+r[i]+luz-d; k = int(g.argmax())
            if g[k] > .02: K.append((g[k], v[k]/max(d[k], 1e-6)*g[k]))
        for Q, q in dod:
            v = P[i]-Q; d = np.linalg.norm(v, axis=1); g = q+r[i]+luz-d; k = int(g.argmax())
            if g[k] > .02: K.append((g[k], v[k]/max(d[k], 1e-6)*g[k]))
        if K: M[i] = P[i]+max(K, key=lambda x: x[0])[1]; ruch = True
    return M, ruch
def uloz(P, r, S_=KOSCI, o=.4, luz=.3, n=12, st0=0., st1=0., bez=(), dod=(), g=.7, krok=None):
    """oś ≥ r+o od powierzchni S_ i ≥ r+r_t+luz od każdej tętnicy; pierwsze st0 i ostatnie st1 mm bez zmian"""
    r0 = float(np.max(np.atleast_1d(r))); P = rowno(P, krok or max(1., min(2., r0*1.2))); q = rr(r, len(P)); l = luk(P); st = (l <= st0) | (l >= l[-1]-st1); st[0] = True; st[-1] = st[-1] and st1 > 0
    for i in range(n):
        ruch = False
        if S_ is not None:
            p, d, nn = S_.najblizej(P); z = d*np.sign(np.einsum('ij,ij->i', P-p, nn)+1e-9); m = (z < q+o-.05) & ~st
            if m.any(): P = P.copy(); P[m] = p[m]+nn[m]*(q[m]+o)[:, None]; ruch = True
        P, u = odsun_tet(P, q, luz, st, bez, dod); ruch |= u
        if not ruch: break
        F = P[st].copy(); P = gladz(P, None, g*(1-i/n)+.15) if i < n-1 else P; P[st] = F
    return P
def fala(P, amp, dl, ziarno, n=None):
    """łagodne falowanie osi w płaszczyźnie prostopadłej do n (domyślnie do normalnej skóry), gasnące na końcach"""
    P = rowno(P, 2.); l = luk(P); g = np.random.default_rng(ziarno); w = sum(np.sin(2*np.pi*l/(dl*k)+g.uniform(0, 6.28))*a for k, a in ((1, .5), (1.7, .7), (.61, .3))); w *= np.clip(np.minimum(l, l[-1]-l)/(dl*.4), 0, 1)
    N = skora(P)[2] if n is None else np.tile(np.array(n, float), (len(P), 1)); T = np.gradient(P, axis=0); B = np.cross(T, N); B /= np.maximum(np.linalg.norm(B, axis=1), 1e-9)[:, None]; return P+B*(amp*w)[:, None]
def tkanka(s, m):
    """grubość tkanki podskórnej: od skóry s w głąb (−m) do mięśni/kości"""
    t = np.full(len(s), 22.); l, ir, _ = MU.m.ray.intersects_location(s-m*.3, -m, multiple_hits=False); t[ir] = np.minimum(22, np.linalg.norm(l-s[ir], axis=1)); return t
def skorna(P, r, waga=None, k0=True, k1=False, luz=(1.6, 4.), n=5, wyg=1.6, krok=2.):
    """żyła skórna: oś r+1,6…r+4 mm pod powierzchnią skóry (tym głębiej, im grubsza tkanka podskórna); waga(P) 0–1 = jak mocno ciągnąć ku skórze; k0/k1 = koniec nieruchomy (dopięty do innej żyły) z miękkim dojściem"""
    P = rowno(P, krok); q = rr(r, len(P)); W = np.ones(len(P)) if waga is None else np.array(waga(P), float); l = luk(P)
    if k0: W = W*np.clip(l/10., 0, 1)
    if k1: W = W*np.clip((l[-1]-l)/10., 0, 1)
    for i in range(n):
        s, _, m = skora(P); m = gf(m, 2.5, axis=0, mode='nearest') if len(P) > 4 else m; m /= np.linalg.norm(m, axis=1)[:, None]; c = np.clip(.42*tkanka(s, m), q+luz[0], q+luz[1]); c = gf(c, 3., mode='nearest')
        X = s-m*c[:, None]; P2 = P+(X-P)*W[:, None]; P2 = gladz(P2, None, wyg if i < n-1 else .6); P2[0], P2[-1] = (P[0] if k0 else P2[0]), (P[-1] if k1 else P2[-1]); P = P2
    return P
def zgr(r, n, ziarno, moc=.09, co=7):
    """promień wzdłuż osi z łagodnymi zgrubieniami nad zastawkami"""
    q = rr(r, n); g = np.random.default_rng(ziarno); x = np.arange(n, dtype=float)
    for c in np.arange(g.uniform(1, co), n, co): q = q*(1+moc*g.uniform(.4, 1)*np.exp(-((x-c)/1.3)**2))
    return q
def lagodz(P, krok, prog=38., ile=14):
    """wycina pętelki i zygzaki, potem łagodzi ostre załamania (końce bez zmian)"""
    P = rowno(P, 1.)
    for _ in range(6):
        l = luk(P); nb = None
        for i in range(len(P)-4):
            m = np.where((l > l[i]+3.) & (l < l[i]+20))[0]
            if not len(m): continue
            q = np.linalg.norm(P[m]-P[i], axis=1)/(l[m]-l[i]); j = int(q.argmin())
            if q[j] < .5 and (nb is None or q[j] < nb[0]): nb = (q[j], i, int(m[j]))
        if nb is None: break
        P = rowno(np.vstack([P[:nb[1]+1], P[nb[2]:]]), 1.)
    for _ in range(ile):
        Q = rowno(P, krok); T = np.diff(Q, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; w = np.degrees(np.arccos(np.clip((T[1:]*T[:-1]).sum(1), -1, 1)))
        if not len(w) or w.max() < prog: break
        d = np.linalg.norm(P-Q[int(w.argmax())+1], axis=1); g = np.exp(-(d/max(3., krok*2))**2)[:, None]; P = P*(1-g)+gladz(P, None, 2.)*g
    return P
_Z = [100]
def dod(id, P, r, st='L', cz=0, od=None, bul=.08, **k):
    """R.dodaj z zagęszczeniem osi i zgrubieniami; zwraca zapisaną oś"""
    r0 = float(np.atleast_1d(r)[0]); kr = k.pop('krok', min(3.2, max(1.4, r0*1.5))); P = lagodz(P, kr); n = max(4, len(rowno(P, kr))); _Z[0] += 1
    R.dodaj(id, P, zgr(r, n, _Z[0], bul) if bul else r, od=od, strona=st, cz=cz, gladka=False, krok=kr, **k); return oska(R.n[-1])
def ws(P, *d): return np.vstack([np.atleast_2d(np.array(x, float)) for x in (P,)+d])
def lancuch(*L):
    """wspólna gładka krzywa przez kolejne naczynia, pocięta w punktach styku"""
    A = np.vstack([L[0]]+[np.array(l, float)[1:] for l in L[1:]]); K = krzywa(A, 1.2); ix = [0]; n = 0
    for l in L: n += len(l)-1; ix.append(int(np.argmin(np.linalg.norm(K-A[n], axis=1))))
    return [K[a:b+1] for a, b in zip(ix, ix[1:])]
def lus(P): return np.array(P, float)*[-1, 1, 1]
def obokN(P, r, rz, N, odstep=.35):
    """oś obok tętnicy P (promienie r) w stronę N (wektor albo po jednym na punkt), rzutowaną prostopadle do tętnicy"""
    P = np.array(P, float); T = np.gradient(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; N = np.array(N, float); N = np.tile(N, (len(P), 1)) if N.ndim == 1 else N; N = N-T*np.einsum('ij,ij->i', N, T)[:, None]; N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]; N = gf(N, 2, axis=0, mode='nearest'); N /= np.linalg.norm(N, axis=1)[:, None]
    return P+N*(np.array(r)[:len(P)]+rr(rz, len(P))+odstep)[:, None]
# ── palce: osie paliczków, strona dłoniowa i promieniowa
_ZG, _ZK = siatka('Left flexor digitorum profundus')[0], siatka('Left flexor pollicis longus')[0]
class Kosc:
    def __init__(s, nazwa, kciuk=False, d=None):
        v, _ = siatka(nazwa); s.v = v.astype(float); s.c = s.v.mean(0); a = np.linalg.svd(s.v-s.c, full_matrices=False)[2][0]; s.a = a*(-np.sign(a[2])); t = (s.v-s.c)@s.a; s.t0, s.t1 = t.min(), t.max()
        z = _ZK if kciuk else _ZG; k = z[np.linalg.norm(z-s.c, axis=1) < 11]; d = np.array(d, float) if d is not None else k.mean(0)-s.c if len(k) > 5 else np.array([0, -1., 0]); d = d-s.a*(d@s.a); s.d = d/np.linalg.norm(d); w = np.cross(s.a, s.d); s.w = w*np.sign(w[0])
    def p(s, t, bok, dl=.55, o=1.6):
        """punkt przy kości: t 0–1 od nasady, bok +1 promieniowy / −1 łokciowy, dl −1 grzbiet … 1 dłoń"""
        x = s.t0+t*(s.t1-s.t0); u = s.v-s.c; tt = u@s.a; q = u[abs(tt-x) < max(2.2, .09*(s.t1-s.t0))]; W_, D = q@s.w, q@s.d; c = s.c+s.a*x+s.w*(W_.max()+W_.min())/2+s.d*(D.max()+D.min())/2
        return c+s.w*bok*((W_.max()-W_.min())/2+o)+s.d*dl*((D.max()-D.min())/2+o)
PALCE = ['thumb', 'index finger', 'middle finger', 'ring finger', 'little finger']
PP = [Kosc('Proximal phalanx of left '+n, i == 0) for i, n in enumerate(PALCE)]
PS = [None]+[Kosc('Middle phalanx of left '+n, d=PP[i+1].d) for i, n in enumerate(PALCE[1:])]
PD = [Kosc('Distal phalanx of left '+n, d=PP[i].d) for i, n in enumerate(PALCE)]
SR = [Kosc('Left %s metacarpal bone' % n, True, d=PP[i].d) for i, n in enumerate('first second third fourth fifth'.split())]
def pk(K, t, kat, gl=1.5, mx=13.):
    """punkt pod skórą palca/kciuka: t 0–1 wzdłuż kości K, kat dookoła niej (0 = grzbiet, +90 = brzeg promieniowy, −90 = łokciowy, 180 = dłoń); w fałdzie międzypalcowym – tuż przy kości"""
    x = K.t0+t*(K.t1-K.t0); u = K.v-K.c; tt = u@K.a; q = u[abs(tt-x) < max(2.2, .09*(K.t1-K.t0))]; W_, D = q@K.w, q@K.d; c = K.c+K.a*x+K.w*(W_.max()+W_.min())/2+K.d*(D.max()+D.min())/2; a = np.radians(kat); k = K.w*np.sin(a)-K.d*np.cos(a); r_ = (W_.max()-W_.min()+D.max()-D.min())/4
    h = SK.promien(c, k); d = np.linalg.norm(h[0]-c) if len(h) else 99; return c+k*(min(d-gl, mx) if d < mx+gl else r_+4.)
if __name__ == '__main__':
    print(len(MIES), 'mięśni/kości')
    for z in (790, 815, 850, 900, 950, 1000, 1040, 1090, 1140, 1190, 1230):
        W = []
        for a in range(-180, 180, 30):
            k = np.array([np.sin(np.radians(a)), -np.cos(np.radians(a)), 0]); h = SK.promien(sr(z), k); g = MU.m.ray.intersects_location([sr(z)], [k])[0]
            d = np.linalg.norm(h[0]-sr(z)) if len(h) else -1; dm = np.linalg.norm(g-sr(z), axis=1) if len(g) else np.array([0]); dm = dm[dm < d+3].max() if (dm < d+3).any() else 0; W.append(f'{a}:{d:.0f}/{d-dm:.1f}')
        print(z, ' '.join(W))
    Z = json.load(open(T3+'/cache/kg_zyly_osie.json'))
    for k in ('odprom', 'odlok', 'posrprz', 'posrlok', 'pbocz', 'gsr'):
        P = np.array(Z[k][0]['os'])[::10]; q, g, n = skora(P); m = MU.odleglosc(P); print(k, ' '.join(f'z{p[2]:.0f}@{np.degrees(np.arctan2(p[0]-sr(p[2])[0], -(p[1]-sr(p[2])[1]))):.0f}:{a:.1f}/{b:.1f}' for p, a, b in zip(P, g, m)))
