"""narzędzia regionu glowa (żyły): układanie osi obok gotowych tętnic (dane3d.json), kości, mięśni i już narysowanych żył; żyły towarzyszące; żyły skórne na zadanej głębokości"""
import sys, os
_T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path[:0] = [_T+'/lib', _T+'/tetnice_src']; from zyly import *
import trimesh, mozg_narz
from scipy.spatial import cKDTree
_c = json.load(open(T3+'/cache/zgl_cialo_miesnie-glowa.json')); _b = np.fromfile(T3+'/cache/zgl_cialo_miesnie-glowa.bin', 'u1'); _n = _c['n']*12          # świeża paczka mięśni (po łatce KONTROLI-1)
mozg_narz._CI['miesnie-glowa'] = (np.frombuffer(_b[:_n].tobytes(), '<f4').reshape(-1, 3), np.frombuffer(_b[_n:_n+_c['m']*4].tobytes(), '<u4').reshape(-1, 3), _c['o'])
_src = open(_T+'/tetnice_src/glowa.py').read().split('# ========== PIEŃ')[0].replace('from tetnice import *', 'pass'); exec(compile(_src, 'glowa_wstep', 'exec'))       # pomocnicy z tętnic głowy: sklep, rzut, wewn, fala, PowS, PowM, siatki
A_ = lambda *p: np.array(p, float)
class Prob:
    """gęsta próbka powierzchni z normalnymi (szybkie odległości ze znakiem)"""
    def __init__(s, *M, gest=.45):
        X, N = [], []
        for m in M: k = int(min(700000, m.area/gest**2)); p, f = trimesh.sample.sample_surface(m, k, seed=1); X.append(p); N.append(m.face_normals[f])
        s.X, s.N = np.vstack(X), np.vstack(N); s.T = cKDTree(s.X)
    def od(s, P): d, i = s.T.query(P); v = P-s.X[i]; z = np.einsum('ij,ij->i', v, s.N[i]); return np.where(z < 0, -d, d), s.X[i], s.N[i]
def sym(*n): return PowS(list(n)).m
KOS = Prob(KOSCI.m, sym('Left clavicle', 'Left first rib', 'Manubrium', 'Atlas', 'Axis', 're:^(Third|Fourth|Fifth|Sixth|Seventh) cervical vertebra$', 'First thoracic vertebra', 're:^Intervertebral disk of .*cervical'), gest=.6)
CZA = Prob(KC.m, gest=.6); ZUCH = Prob(ZU.m)
MIES = {}
def mies(*id):
    """próbka mięśnia/narządu z paczki ciała (obie strony złożone na lewą)"""
    if id not in MIES: MIES[id] = Prob(*[(PowM(i[:-2], False) if i.endswith(':S') else PowM(i)).m for i in id])
    return MIES[id]
# ── tętnice po sklejeniu: T['L'] = jak są, T['P'] = odbite (prawa strona liczona w lewych współrzędnych), T['L+'] = obie naraz (dla żył z lustrem)
_D = json.load(open(T3+'/dane3d.json')); TET = {}; _Q = []
for c in _D['e']:
    P = np.array(c['os'], float).reshape(-1, 3)/20; r = np.array(c['r'], float)/50
    if P[:, 2].max() < 1285: continue
    TET[c['i'], c['s'], c.get('cz', 0)] = (P, r); Q = rowno(P, .8); _Q.append((c['i'], c['s'], Q, np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(r)), r)))
class Prz:
    def __init__(s, L): s.X = np.vstack([q[2] for q in L]); s.r = np.concatenate([q[3] for q in L]); s.I = np.concatenate([[q[0]]*len(q[2]) for q in L]); s.K = [(cKDTree(s.X[m]), np.where(m)[0]) for m in (s.r >= 2.4, (s.r < 2.4) & (s.r >= .9), s.r < .9) if m.any()]
_od = lambda L: [(i, s, P*[-1, 1, 1], r) for i, s, P, r in L]
_wyl = [q for q in _Q if q[1] == 'P' and (q[0].endswith('-prawa') or q[0].startswith('pien-ramienno'))]+[q for q in _Q if q[0].startswith('pien-ramienno')]
TP = {'L': Prz(_Q), 'P': Prz(_od(_Q)), 'L+': Prz(_Q+_od(_wyl))}
OSZ, WL = {}, []                                                                        # (id, st, cz) → (oś, r); WL = lista narysowanych (id, st, cz, oś, r) w lewych współrzędnych
def dls(P): return np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
def ri(r, n): r = np.atleast_1d(np.array(r, float)); return np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r)
def wz(id, p, st='L', cz=None, czs=None):
    """wierzchołek osi żyły id najbliższy p → (punkt, r); szuka po stronie st, potem wśród lewych i nieparzystych"""
    for s_ in dict.fromkeys((st, 'L', 'S')):
        nb = None
        for (i, s, c), (P, r) in OSZ.items():
            if i != id or s != s_ or (cz is not None and c != cz) or (czs is not None and c not in czs): continue
            d = np.linalg.norm(P-A_(*p), axis=1); j = int(d.argmin())
            if nb is None or d[j] < nb[0]: nb = (d[j], P[j].copy(), r[j])
        if nb: return nb[1], nb[2]
    raise KeyError((id, st, cz))
def skora(P, q, tol=None, c=None):
    """oś ≥ q pod wewnętrzną powierzchnią skóry (węższa ze stron); tol: nie głębiej niż q+tol"""
    P = P.copy()
    for i, p in enumerate(P):
        o = A_(0, -85 if c is None else c, p[2]) if np.ndim(c) == 0 else A_(*c); u = p-o; L = np.linalg.norm(u); u /= max(L, 1e-6); w = []
        for g in (1, -1):
            h = SK1.promien(o*[g, 1, 1], u*[g, 1, 1]); h = np.sort(np.linalg.norm(h-o*[g, 1, 1], axis=1)) if len(h) else []
            if len(h) >= 2: k = [x for x in h if x > L-9]; w.append(k[0] if len(k) >= 2 else h[-2])
        if not w: continue
        t = min(w)-q
        if L > t or (tol is not None and L < t-tol): P[i] = o+u*(t if L > t else t-tol)
    return P
def miedzy(P, q):
    """żyła sklepienia: nie głębiej niż na kości i nie płycej niż w skórze (węższa ze stron)"""
    W = P.copy()
    for i, (p, r) in enumerate(zip(P, q)):
        d = p-C; L = np.linalg.norm(d); d /= L; k = KC.promien(C, d); a = np.linalg.norm(k-C, axis=1).max()+r+.2 if len(k) else 0
        z = [np.linalg.norm(h-C, axis=1).max() for g in (1, -1) for h in [SK1.promien(C, d*[g, 1, 1])] if len(h)]; W[i] = C+d*max(a, min(L, min(z)-r-.3 if z else L))
    return W
def uloz(P, r, st='L+', S_=((KOS, .3),), luz=.25, n=16, stale=None, bez=(), dod=(), g=.8, sk=None, sr=None, rad=None):
    """miękko odsuwa oś od tętnic, kości/mięśni (S_ = ((Prob, odstęp), …)) i innych żył (dod = [(oś, r)])"""
    P = np.array(P, float); q = ri(r, len(P)); st_ = np.zeros(len(P), bool) if stale is None else stale; T_ = TP[st]
    Dr = [(cKDTree(X), X, ri(y, len(X))) for X, y in dod if len(X)]
    for it in range(n):
        ruch = False; M = np.zeros_like(P); w = np.zeros(len(P)); T = np.gradient(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]
        zr = [(K, T_.X[ix], T_.r[ix], T_.I[ix]) for K, ix in T_.K]+[(K, X, y, None) for K, X, y in Dr]
        for K, X, y, I in zr:
            d, j = K.query(P, k=min(8, len(X)))
            d = d.reshape(len(P), -1); j = j.reshape(len(P), -1); gl = y[j]+q[:, None]+luz-d
            if I is not None and len(bez): gl[np.isin(I[j], list(bez))] = -1
            k = gl.argmax(1); a = np.arange(len(P)); G = gl[a, k]; m = (G > .02) & ~st_
            if m.any():
                v = P-X[j[a, k]]; v -= T*np.einsum('ij,ij->i', v, T)[:, None]
                if rad is not None: u = P-A_(*rad); u /= np.linalg.norm(u, axis=1)[:, None]; v -= u*np.einsum('ij,ij->i', v, u)[:, None]*.45      # żyły sklepienia rozsuwane w płaszczyźnie skóry
                L = np.linalg.norm(v, axis=1); z = L < .05; v[z] = np.cross(T[z], A_(.3, .5, .8)); v /= np.maximum(np.linalg.norm(v, axis=1), 1e-9)[:, None]
                M[m] += v[m]*G[m, None]; w[m] += 1; ruch = True
        for s, o in S_:
            d, p, nn = s.od(P); m = (d < q+o-.03) & (d > -9) & ~st_
            if m.any(): M[m] += nn[m]*(q[m]+o-d[m])[:, None]; w[m] += 1; ruch = True
        if ruch: P = P+M/np.maximum(w, 1)[:, None]**.7
        if rad is not None and (ruch or not it): m = ~st_ & (P[:, 2] > 1500); P[m] = miedzy(P[m], q[m]) if m.any() else P[m]
        if sk is not None: P[~st_] = skora(P[~st_], sk[0]+float(q.max()), sk[1], sr)
        if not ruch and it: break
        F = P[st_].copy(); P = gladz(P, None, g*(1-it/n)+.25) if it < n-1 else P; P[st_] = F
    return P
def wez_bulw(P, r, amp=.07, okr=17., faza=0.):
    """łagodne zgrubienia (zastawki) grubszych żył"""
    d = dls(P); q = ri(r, len(P)); g = np.clip(np.minimum(d, d[-1]-d)/8, 0, 1); return q*(1+amp*g*np.sin(2*np.pi*d/okr+faza)+amp*.4*g*np.sin(2*np.pi*d/okr*1.7+faza*2))
def lagodz(P, kr, prog=30):
    """rozprostowuje miejscowe załamania (końce bez zmian)"""
    P = rowno(P, kr)
    for k in range(14):
        T = np.diff(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; w = np.degrees(np.arccos(np.clip((T[1:]*T[:-1]).sum(1), -1, 1)))
        if not len(w) or w.max() < prog: break
        f = np.zeros(len(P)); f[1:-1] = np.clip(w/prog-.6, 0, 1); f = np.maximum.reduce([f, np.r_[f[1:], 0]*.7, np.r_[0, f[:-1]]*.7])[:, None]; f[0] = f[-1] = 0; G = P.copy(); G[1:-1] = (P[:-2]+P[2:])/2; P = rowno(P*(1-f)+G*f, kr)
    return P
def obce(*pliki_, bez=()):
    """żyły innych regionów (gotowe) jako przeszkody i rodzice"""
    for f in pliki_:
        if not os.path.exists(f'{T3}/zyly/{f}.json'): continue
        for c in json.load(open(f'{T3}/zyly/{f}.json'))['nacz']:
            P = np.array(c['os'], float).reshape(-1, 3); r = np.array(c['r'], float)
            if P[:, 2].max() < 1290: continue
            if c['str'] == 'P': P = P*[-1, 1, 1]
            OSZ[c['id'], c['str'], c['cz']] = (P, r)
            if c['id'] in bez: continue
            G = rowno(P, .9); WL.append((c['id'], c['str'], c['cz'], G, ri(r, len(G))))
def Z(id, P, r, cz=0, od=None, st='L', poc=None, pcz=None, kon=None, kst=False, S_=((KOS, .3),), luz=.25, bez=(), omin=True, goly=False, fal=None, n=16, zr0=None, g=.8, sk=None, sr=None, bulw=None, bezz=(), krok=None, lustro=True, tetl=None, wyg=0, rad=None, **k):
    """żyła: P[0] (albo poc) → dokładnie w wierzchołku osi rodzica; kon=(id, cz|None) → koniec dokładnie na osi innej żyły (zespolenie). st 'P' = współrzędne podane po lewej, zapis odbity"""
    od = od or TT[id]['od']; P = np.array(P, float).reshape(-1, 3); rs = 0.; sL = 'L' if st == 'S' else st
    rod = {'z-szyjna-wewnetrzna': 'z-szyjna-wewnetrzna-prawa'}.get(od, od) if st == 'P' else od
    ist = [(i, s, c) for (i, s, c) in OSZ if i == rod]
    a = b = None
    if poc is not False and ist: a, rs = wz(rod, P[0] if poc is None else poc, st, pcz)
    if kon is not None: b, _ = wz(kon[0], P[-1], st, kon[1])
    if poc is not None and poc is not False and a is not None and np.linalg.norm(P[0]-A_(*poc)) > 1.5: P = np.vstack([a, P])
    r0 = float(np.max(np.atleast_1d(r))); kr = krok or max(.9, min(2.2, r0*.9)); Q = rowno(krzywa(P, kr/2), kr)
    if a is not None: Q = zlacz(a, Q, 7.)
    if b is not None: Q = zlacz(b, Q[::-1], 7.)[::-1]
    Q = rowno(Q, kr)
    if fal: Q = rowno(fala(Q, fal[0], fal[1], fal[2] if len(fal) > 2 else 0, plask=fal[3] if len(fal) > 3 else None), kr)
    if not goly:
        d = dls(Q); stale = d <= max(rs*.9, .01); stale[0] = True
        if kon is not None or kst: stale[-1] = True
        do = []
        if omin:
            for (i, s, c, X, y) in WL:
                obie = st == 'L' and lustro and s == 'P'                                       # żyła z lustrem ma ominąć też to, co po prawej wygląda inaczej
                if s != st and not (s == 'S' or st == 'S' or obie): continue
                if s != st and not obie: X = np.vstack([X, X*[-1, 1, 1]]) if st != 'S' or s == 'L' else X*[-1, 1, 1]; y = np.tile(y, len(X)//len(y))
                if i in bezz: continue
                tl = 2. if obie else .05; e0, e1 = np.linalg.norm(X-Q[0], axis=1).min() < tl, np.linalg.norm(X-Q[-1], axis=1).min() < tl
                m = np.ones(len(X), bool)
                if e0: m &= np.linalg.norm(X-Q[0], axis=1) > 3.2*r0+y+1.2
                if e1: m &= np.linalg.norm(X-Q[-1], axis=1) > 3.2*r0+y+1.2
                if m.any() and np.linalg.norm(X-Q.mean(0), axis=1).min() < d[-1]*.7+15: do.append((X[m], y[m]))
            if do: do = [(np.vstack([a for a, _ in do]), np.concatenate([b for _, b in do]))]
        a_, b_ = Q[0].copy(), Q[-1].copy(); Q = uloz(Q, r, tetl or ('P' if st == 'P' else 'L+' if (st == 'L' and lustro) else 'L'), S_, luz, n, stale, bez, do, g, sk, sr, rad); Q[0] = a_
        if kon is not None or kst: Q[-1] = b_
    Q = lagodz(gladz(Q, None, wyg) if wyg else Q, kr); rr_ = ri(r, len(Q)); rr_ = wez_bulw(Q, rr_, *(bulw or ())) if (bulw or r0 >= 1.3) else rr_
    if rs: rr_ = np.minimum(rr_, max(rs, .4))
    k.setdefault('gladka', False); zap = Q*[-1, 1, 1] if st == 'P' else Q
    R.dodaj(id, zap, rr_, od=od if st != 'P' else rod, strona=st, cz=cz, krok=max(kr, 1.), **({} if lustro else {'lustro': False}), **k); c = R.n[-1]; X = np.array(c['os']).reshape(-1, 3); X = X*[-1, 1, 1] if st == 'P' else X; y = np.array(c['r'])
    OSZ[id, st, cz] = (X, y); G = rowno(X, .9); WL.append((id, st, cz, G, ri(y, len(G)))); return X
def tow(id, tet, r, kier=(0, 0, 1), cz=0, u=(0, 1), tcz=0, przed=(), po=(), odst=.35, st='L', ts=None, **k):
    """żyła towarzysząca tętnicy tet: oś obok niej po stronie kier, w ułamkach u; przed/po = dodatkowe punkty przy ujściu i na końcu"""
    q = TET.get((tet, ts or st, tcz)) or TET[tet, 'L', tcz]; P, y = q; P = P if st != 'P' else P*[-1, 1, 1]; O = obok(P, y, float(np.mean(np.atleast_1d(r))), kier, u[0], u[1], odst); return Z(id, list(przed)+list(O[::max(1, len(O)//40)])+[O[-1]]+list(po), r, cz, st=st, **k)
def koncowka(id, cz, u, bok, L, r, nr, kat=40, plask=None, st='L', **k):
    """krótka boczna gałązka z osi (id, cz) w ułamku u; bok ±1; plask = normalna płaszczyzny"""
    Q, y = OSZ[id, st, cz]; j = int(u*(len(Q)-1)); T = Q[min(j+2, len(Q)-1)]-Q[max(j-2, 0)]; T /= np.linalg.norm(T); N = np.array(plask, float) if plask is not None else Q[j]-C; m = np.cross(T, N); m /= np.linalg.norm(m); a = np.radians(kat); t = np.linspace(0, 1, 6)[:, None]
    return Z(id, Q[j]+L*t*(np.cos(a)*T+bok*np.sin(a)*m)+m*bok*1.2*np.sin(t*np.pi), r, nr, od=id, pcz=cz, st=st, **k)
def siec(id, pasma, mosty, r_m=(.5, .45), od=None, st='L', cz0=1, **k):
    """splot: pasma = [(punkty, r)] (pierwsze uchodzi do rodzica, dalsze do sąsiednich pasm: punkt startu przyciągany do osi już narysowanych), mosty = [(nr pasma a, punkt, nr pasma b, punkt[, wybrzuszenie (x,y,z)])]"""
    n = cz0
    for i, (P, r, *op) in enumerate(pasma): o = dict(op[0]) if op else {}; Z(id, P, r, n, od=o.pop('od', None if i == 0 else id) or od, st=st, **{**k, **o}); n += 1
    for j, (a, p, b, q, *w) in enumerate(mosty):
        s_ = st if any((i, s) == (id, st) for i, s, _ in OSZ) else 'S'; x, _ = wz(id, p, s_, cz0+a); y, _ = wz(id, q, s_, cz0+b); L = np.linalg.norm(y-x); u = A_(*w[0]) if w else np.cross(y-x, A_(.2, 1, .3)*(1 if j % 2 else -1)); u = u/max(np.linalg.norm(u), 1e-6)*L*(.14 if w else .2)
        Z(id, [x, x+(y-x)*.33+u, x+(y-x)*.67+u*.6, y], r_m, n, od=id, poc=x, pcz=cz0+a, kon=(id, cz0+b), st=st, **k); n += 1
    return n
def dalej(id, cz=0, d=3., st='L'):
    """koniec osi i punkt d mm dalej w tym samym kierunku – gładkie przedłużenie (styk bez załamania)"""
    X = OSZ[id, st, cz][0]; t = X[-1]-X[max(0, len(X)-4)]; return [X[-1].copy(), X[-1]+t/np.linalg.norm(t)*d]
