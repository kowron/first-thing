"""Naczynia dorysowane dla układu pokarmowego: model w pamięci (dane3d.json / dane3d_zyly.json + zmiany) i zapis samych różnic do pok/naczynia.json.
Wpis zmieniony: {"zam":[id,strona,część], …tylko zmienione pola}; wpis nowy: pełny ({i,s,cz,od:[id,strona,część,ułamek],os,r,dl,p}). Atlas Serduszkarum czyta same dane podstawowe, więc się nie zmienia.
Siatki narządów: cache/nacz/pok.{json,p,i} (node cache/nacz/zrzut.mjs – po zmianie paczek pok-* puścić ponownie: python3 pok_src/naczynia.py --siatki)."""
import json, os, sys, subprocess, math, numpy as np, trimesh, warnings
from scipy.ndimage import gaussian_filter1d as gf
from scipy.spatial import cKDTree
warnings.filterwarnings('ignore'); T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); C = T3+'/cache/nacz/'
PAKI = 'pok-grube pok-grube-2 pok-usta pok-usta-2 pok-watroba pok-watroba-2 pok-zoladek pok-zoladek-2 pok-zeby pok-zeby-2 pok-otrzewna pok-probka'.split()
def siatki():
    p = [x for x in PAKI if os.path.exists(f'{T3}/cialo/wyjscie/{x}.json')]; r = subprocess.run(['node', C+'zrzut.mjs', C+'pok', *p], capture_output=True, text=True)
    if r.returncode: raise SystemExit(r.stderr[-600:])
if '--siatki' in sys.argv or not os.path.exists(C+'pok.json'): siatki()
O = json.load(open(C+'pok.json')); P_ = np.fromfile(C+'pok.p', np.float32).reshape(-1, 3); I_ = np.fromfile(C+'pok.i', np.uint32).reshape(-1, 3); BZ = {}
for o in O: BZ.setdefault(o['pak'], o['w'][0])
A = lambda *x: np.array(x, float)
def jedn(v): return np.asarray(v, float)/max(np.linalg.norm(v), 1e-9)
def ob(*ids, s=None):
    """siatka obiektów z paczek regionów (z próbki tylko wtedy, gdy region jeszcze nic nie dał)"""
    V = []; T = []; n = 0
    for i in ids:
        L = [o for o in O if o['id'] == i and (s is None or o['s'] in (s, 'S'))]; L = [o for o in L if o['pak'] != 'pok-probka'] or L
        for o in L: a, k = o['t']; t = I_[a//3:(a+k)//3].astype(int)+BZ[o['pak']]; u, q = np.unique(t, return_inverse=True); V.append(P_[u]); T.append(q.reshape(-1, 3)+n); n += len(u)
    return Sc(np.vstack(V).astype(float), np.vstack(T)) if V else None
class Sc:
    """powierzchnia narządu: najbliższy punkt i gładka normalna (na zewnątrz)"""
    def __init__(s, v, t, zlacz=True):
        s.m = trimesh.Trimesh(v, t, process=False)
        if zlacz: s.m.merge_vertices()
        if s.m.is_watertight and s.m.volume < 0: s.m.invert()
        s.vn = s.m.vertex_normals
    def naj(s, P):
        P = np.atleast_2d(np.asarray(P, float)); q, d, f = trimesh.proximity.closest_point(s.m, P); t = s.m.triangles[f]; b = np.nan_to_num(trimesh.triangles.points_to_barycentric(t, q), nan=1/3, posinf=1/3, neginf=1/3);      # trójkąt zerowej wielkości w siatce regionu
        n = (s.vn[s.m.faces[f]]*np.clip(b, 0, 1)[:, :, None]).sum(1); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; return q, d, n
    def odl(s, P): return s.naj(P)[1]
    def wewn(s, P): q, d, n = s.naj(P); return np.einsum('ij,ij->i', np.atleast_2d(P)-q, n) < 0
def rowno(P, k):
    P = np.asarray(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; n = max(2, int(round(d[-1]/k))+1); x = np.linspace(0, d[-1], n); return np.c_[tuple(np.interp(x, d, P[:, i]) for i in range(3))]
def krzywa(P, k=2.):
    """gładka krzywa przez punkty (Catmull–Rom dośrodkowy)"""
    P = np.asarray(P, float); P = P[np.r_[True, np.linalg.norm(np.diff(P, axis=0), axis=1) > 1e-3]]
    if len(P) < 3: return rowno(P, k)
    Q = np.vstack([2*P[0]-P[1], P, 2*P[-1]-P[-2]]); W = []
    for i in range(1, len(Q)-2):
        p0, p1, p2, p3 = Q[i-1:i+3]; t0 = 0.; t1 = t0+np.linalg.norm(p1-p0)**.5; t2 = t1+np.linalg.norm(p2-p1)**.5; t3 = t2+np.linalg.norm(p3-p2)**.5; t = np.linspace(t1, t2, 9)[:-1, None]
        a1 = (t1-t)/(t1-t0)*p0+(t-t0)/(t1-t0)*p1; a2 = (t2-t)/(t2-t1)*p1+(t-t1)/(t2-t1)*p2; a3 = (t3-t)/(t3-t2)*p2+(t-t2)/(t3-t2)*p3; b1 = (t2-t)/(t2-t0)*a1+(t-t0)/(t2-t0)*a2; b2 = (t3-t)/(t3-t1)*a2+(t-t1)/(t3-t1)*a3; W.append((t2-t)/(t2-t1)*b1+(t-t1)/(t2-t1)*b2)
    return rowno(np.vstack([*W, P[-1:]]), k)
def gladz(P, s=1.):
    P = np.asarray(P, float); Q = gf(P, s, axis=0, mode='nearest') if len(P) > 4 else P.copy(); Q[0], Q[-1] = P[0], P[-1]; return Q
def dlg(P): return np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
def chod(S, s, k, L, off=.5, krok=2.5, kret=.35, faza=0.):
    """droga po powierzchni S od miejsca najbliższego s w kierunku k, długości L; off – odstęp osi od powierzchni"""
    q, _, n = S.naj(s); p, n, k = q[0]+n[0]*off, n[0], np.asarray(k, float); P = [p]
    for i in range(int(round(L/krok))):
        k = k-n*np.dot(k, n); k = jedn(k); a = kret*.5*math.sin(i*krok/6.5+faza*2.1); k = k*math.cos(a)+np.cross(n, k)*math.sin(a); q, _, m = S.naj(p+k*krok); p = q[0]+m[0]*off; n = m[0]; P.append(p)
    return np.array(P)
class Uklad:
    def __init__(s, u):
        s.u = u; s.E = json.load(open(T3+{'t': '/dane3d.json', 'z': '/dane3d_zyly.json'}[u]))['e']; s.K = {}
        for n, e in enumerate(s.E): e['P'] = np.array(e['os'], float).reshape(-1, 3)/20; r = np.array(e['r'], float)/50; e['R'] = r if len(r) == len(e['P']) else np.interp(np.linspace(0, 1, len(e['P'])), np.linspace(0, 1, len(r)), r); e['z0'] = [e['i'], e.get('s', 'S'), e.get('cz', 0)]; e['zm'] = set(); e['ro'] = s.E[e['od'][0]] if e.get('od') else None; e['ul'] = e['od'][1] if e.get('od') else 0.; e['s'] = e.get('s', 'S'); e['cz'] = e.get('cz', 0)
        s.n0 = len(s.E); s.drz = []
    def w(s, i, cz=0, st='S'): return next(e for e in s.E if e['i'] == i and e['s'] == st and e['cz'] == cz)
    def L(s, i, st=None): return [e for e in s.E if e['i'] == i and (st is None or e['s'] == st)]
    def dzieci(s, e): return [x for x in s.E if x['ro'] is e]
    def pkt(s, e, u): d = dlg(e['P']); x = u*d[-1]; return A(*(np.interp(x, d, e['P'][:, i]) for i in range(3)))
    def prom(s, e, u): return float(np.interp(u, np.linspace(0, 1, len(e['R'])), e['R']))
    def kier(s, e, u): return jedn(s.pkt(e, min(1, u+.02))-s.pkt(e, max(0, u-.02)))
    def ulam(s, e, p): d = dlg(e['P']); Q = rowno(e['P'], .5); return float(np.linalg.norm(Q-np.asarray(p, float), axis=1).argmin()/max(1, len(Q)-1))
    def nowe_id(s, i, czs, nid, st='S'):
        """gałązki narysowane dotąd jako część rodzica dostają własne id"""
        for e in [e for e in s.E if e['i'] == i and e['s'] == st and e['cz'] in czs]: e['i'] = nid; e['zm'].add('i')
    def dodaj(s, i, P, r, ro, st='S', p=4, ul=None, cz=None, k=2.4, gl=.8, **kw):
        """nowe naczynie od rodzica ro (wpis); początek przyciągany do osi rodzica w ułamku ul"""
        P = np.asarray(P, float); u = s.ulam(ro, P[0]) if ul is None else ul; P = gladz(krzywa(np.vstack([s.pkt(ro, u), P[1:] if ul is None else P]), k), gl); n = len(P); R = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, np.size(r)), np.atleast_1d(r)) if np.size(r) > 1 else np.full(n, float(np.atleast_1d(r)[0]))
        cz = cz if cz is not None else 1+max([e['cz'] for e in s.E if e['i'] == i and e['s'] == st], default=0); e = dict(i=i, s=st, cz=cz, P=P, R=R, ro=ro, ul=u, p=p, z0=None, zm=set(), **kw); s.E.append(e); return e
    def podziel(s, e, u, nid, cz=None):
        """odcinek za ułamkiem u staje się osobnym naczyniem nid; gałęzie przechodzą do właściwej części"""
        P, R = e['P'], e['R']; d = dlg(P); x = u*d[-1]; k = int(np.clip(np.abs(d-x).argmin(), 1, len(P)-2)); x = d[k]; L = d[-1]; dz = s.dzieci(e); n = dict(i=nid, s=e['s'], cz=cz if cz is not None else 1, P=P[k:].copy(), R=R[k:].copy(), ro=e, ul=1., p=e.get('p', 3), z0=None, zm=set()); s.E.append(n)
        e['P'], e['R'] = P[:k+1].copy(), R[:k+1].copy(); e['zm'] |= {'os'}
        for c in dz:
            t = c['ul']*L; c['zm'].add('od')
            if t > x+.01: c['ro'], c['ul'] = n, (t-x)/(L-x)
            else: c['ul'] = min(1., t/x)
        return n
    def ksztalt(s, e, P, R=None):
        e['P'] = np.asarray(P, float); e['R'] = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(e['R'])), e['R']) if R is None else np.asarray(R, float); e['zm'].add('os')
    def dociagnij(s, L, S, off=.45, zas=12., od_u=.3, do_u=.6, druk=''):
        """gałązki L (rodzic przed dzieckiem) kładzie na powierzchni S: dalsza część osi leży na ścianie, początek zostaje przy rodzicu"""
        ile = dal = 0
        for e in sorted(L, key=lambda e: s.gl(e)):
            P = e['P'].copy(); nast = s.pkt(e['ro'], e['ul']) if e['ro'] is not None else P[0]; d0 = nast-P[0]; q, d, n = S.naj(P); u = dlg(P)/dlg(P)[-1]; w = np.clip((u-od_u)/(do_u-od_u), 0, 1); w = w*w*(3-2*w)
            if d[-1] > zas: dal += 1; w = w*0 if np.linalg.norm(d0) > .05 else None
            if w is None: continue
            sd = np.einsum('ij,ij->i', P-q, n); cel = q+n*(off+e['R'][:, None]*.6)-P; cel[(d > zas*1.6)] = 0; D = d0*(1-u)[:, None]+(cel-d0*(1-u)[:, None])*w[:, None]
            if np.abs(D).max() < .15: continue
            Q = gladz(P+D, .8); s.ksztalt(e, Q); ile += 1
        if druk: print(f'{druk}: dociągnięte {ile} z {len(L)}, za daleko {dal}')
    def gl(s, e): n = 0; 
    def gl(s, e):
        n = 0
        while e['ro'] is not None and n < 60: e = e['ro']; n += 1
        return n
    def wezel(s, id, od, n, la, i, str_, typ=None, **k): s.drz.append({**dict(id=id, n=n, la=la, i=i, s=str_, od=od), **({'typ': typ} if typ else {}), **k})
    def wynik(s):
        kl = {}; W = []
        for e in s.E:
            k = (e['i'], e['s'], e['cz'])
            if k in kl: raise SystemExit(f'powtórzony klucz {k}')
            kl[k] = e
        # wydłużony/przesunięty rodzic: dzieci mają zaczynać się na jego osi
        for e in sorted(s.E, key=s.gl):
            if e['ro'] is not None and 'os' in e['ro']['zm']:
                p = s.pkt(e['ro'], e['ul']); d = p-e['P'][0]
                if np.linalg.norm(d) > .25 and (e['z0'] is None or np.linalg.norm(d) < 25): u = dlg(e['P'])/max(dlg(e['P'])[-1], 1e-6); f = np.clip(1-u*(1. if len(u) < 6 else 1.6), 0, 1); s.ksztalt(e, e['P']+d*f[:, None])
        for e in s.E:
            if e['z0'] and not e['zm']: continue
            if not np.isfinite(e['P']).all() or not np.isfinite(e['R']).all() or not np.isfinite(e['ul']): raise SystemExit(f"błędna oś {e['i']} {e['s']} {e['cz']}")
            x = {}
            if e['z0']: x['zam'] = e['z0']
            if not e['z0'] or 'i' in e['zm']: x['i'] = e['i']
            if not e['z0']: x['s'] = e['s']; x['cz'] = e['cz']; x['p'] = e['p']
            if not e['z0'] or 'p' in e['zm']: x['p'] = e['p']
            if e['ro'] is not None and (not e['z0'] or 'od' in e['zm'] or 'i' in e['ro']['zm'] and 0): x['od'] = [e['ro']['i'], e['ro']['s'], e['ro']['cz'], round(float(e['ul']), 4)]
            if not e['z0'] or 'os' in e['zm']: x['os'] = np.rint(e['P']*20).astype(int).ravel().tolist(); x['r'] = np.rint(e['R']*50).astype(int).tolist(); x['dl'] = round(float(dlg(e['P'])[-1]), 1)
            for k in ('widok', 'plec', 'w_kosci'):
                if not e['z0'] and e.get(k) is not None: x[k] = e[k]
            W.append(x)
        return W
# krezki, sieci, więzadła i okolice: naczynia biegną w nich do sąsiedniego narządu, więc jego ściana też się liczy (nacz_ciecie.py, nacz_miara.py)
DODAJ = {'p-krezka-okreznicy-poprzecznej': 'p-okreznica-poprzeczna', 'p-krezka-okreznicy-esowatej': 'p-okreznica-esowata', 'p-krezka-jelita': 'p-jelito-czcze p-jelito-krete', 'p-siec-wieksza': 'p-zoladek', 'p-siec-mniejsza': 'p-zoladek', 'p-okolica-podjezykowa': 'p-jezyk p-sl-podjezykowa', 'p-zwieracz-odbytu-zewnetrzny': 'p-odbytnica', 'p-wyrostek-tetnica': 'p-wyrostek-robaczkowy', 'p-przelyk-sploty-zylne': 'p-przelyk p-zoladek', 'p-sploty-odbytnicze': 'p-odbytnica',
          'p-wiezadlo-zoladkowo-okreznicze': 'p-zoladek p-siec-wieksza', 'p-wiezadlo-przeponowo-zoladkowe': 'p-zoladek', 'p-wiezadlo-zoladkowo-sledzionowe': 'p-zoladek p-sledziona', 'p-wiezadlo-przeponowo-sledzionowe': 'p-sledziona p-trzustka', 'p-wiezadlo-watrobno-dwunastnicze': 'p-watroba', 'p-zeby': 'p-dziasla', 'p-jama-ustna': 'p-wargi p-policzki p-dziasla p-jezyk p-podniebienie'}
