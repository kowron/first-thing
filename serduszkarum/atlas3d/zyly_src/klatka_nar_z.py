"""pomoce regionu klatka (żyły): układanie osi obok gotowych tętnic, kości i narządów, dopinanie do wierzchołka osi żyły, do której naczynie uchodzi"""
import sys, os
_T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path[:0] = [_T+'/lib']; from zyly import *
import zyly as _z; sys.path.append(_T+'/tetnice_src'); from klatka_nar import S, zebro, pas, luk, przy, przekroj, wypchnij, ZEB, CHRZ, MOSTEK, N12, przod_od_srodka
from scipy.spatial import cKDTree
import trimesh
R = Region('klatka')
# ── wszystkie gotowe tętnice po sklejeniu (dane3d.json), próbkowane co 1 mm
_D = json.load(open(T3+'/dane3d.json')); _D = _D['e'] if 'e' in _D else []
_X, _R, _I, _J = [], [], [], []
for c in _D:
    P = np.array(c['os'], float).reshape(-1, 3)/20; r = np.array(c['r'], float)/50
    if P[:, 2].min() > 1480 or P[:, 2].max() < 820: continue
    Q = rowno(P, 1.); _X.append(Q); _R.append(np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(r)), r)); _I += [c['i']]*len(Q); _J += [f"{c['i']}|{c['s']}|{c.get('cz', 0)}"]*len(Q)
TX, TR, TI = np.vstack(_X), np.concatenate(_R), np.array(_I); TII = np.array(_J); TK = cKDTree(TX)
def rr(r, n): r = np.atleast_1d(np.array(r, float)); return np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r)
def oska(c): return np.array(c['os'], float).reshape(-1, 3)
def szuk(id, st=None, cz=None): return [c for c in R.n if c['id'] == id and (st is None or c['str'] == st) and (cz is None or c['cz'] == cz)]
def ostatnia(id, st=None, cz=None): c = szuk(id, st, cz)[-1]; return oska(c), np.array(c['r'])
def wz(id, p, st=None, cz=None, od_pocz=0.):
    """wierzchołek osi żyły id najbliższy punktowi p → (punkt, promień w tym miejscu); st='P' widzi też lustro lewych"""
    nb = None; C = [(c, 1) for c in szuk(id, st, cz)]
    if st == 'P': C += [(c, -1) for c in szuk(id, 'L', cz) if c.get('lustro', True)]
    if not C: C = [(c, 1) for c in szuk(id, 'S', cz)] or [(c, 1) for c in szuk(id, None, cz)]
    for c, zn in C:
        P = oska(c)*[zn, 1, 1]; d = np.linalg.norm(P-np.array(p, float), axis=1); d[luk(P) < od_pocz] = 1e9; j = int(d.argmin())
        if nb is None or d[j] < nb[0]: nb = (d[j], P[j], c['r'][j])
    return nb[1].copy(), nb[2]
def lustrz(*n, wspolne=(), lekko=9000):
    v, t = siatka(*n, lekko=lekko); w_, u_ = siatka(*wspolne, lekko=lekko); p = object.__new__(Pow); p.m = trimesh.Trimesh(np.vstack([v*[-1, 1, 1], w_]), np.vstack([t[:, ::-1], u_+len(v)]), process=False); return p
_KR = [a+' thoracic vertebra' for a in N12]+['re:^Intervertebral disk of .* thoracic', 'Seventh cervical vertebra', 'First lumbar vertebra']
KOSCI = Pow(list(ZEB)+_KR+list(CHRZ)+list(MOSTEK)+['Left clavicle', 'Left scapula'], lekko=9000)
KOSCI_P = lustrz(*ZEB, *CHRZ, 'Left clavicle', 'Left scapula', wspolne=_KR+list(MOSTEK))
KRG = Pow(_KR+['Second lumbar vertebra', 'Third lumbar vertebra', 'Fourth lumbar vertebra', 'Fifth lumbar vertebra'], lekko=9000)
class _Od:
    """kręgosłup z dodatkowym odstępem 2,9 mm z przodu (między nim a ż. nieparzystą biegną tt. międzyżebrowe prawe)"""
    def __init__(s, P, d): s.P, s.d = P, d
    def najblizej(s, Q): p, d, n = s.P.najblizej(Q); f = np.clip((-60-np.atleast_2d(Q)[:, 1])/8, 0, 1)*s.d; p = p+n*f[:, None]; return p, np.linalg.norm(np.atleast_2d(Q)-p, axis=1), n
KRG_O = _Od(KRG, 2.9)
def _wek(v, R, u):
    """przesunięcie, po którym punkt o wektorze v od osi naczynia jest w odległości R; u = narzucony kierunek (None = najkrótszy)"""
    d = np.linalg.norm(v)
    if d >= R: return None
    if u is None: return v/max(d, 1e-6)*(R-d)
    a = v@u; return u*(-a+np.sqrt(max(a*a-d*d+R*R, 0)))
def odsun_tet(P, r, luz, stale, bez=(), dod=(), kier={}):
    """jeden krok odsunięcia punktów osi od tętnic (i od własnych żył dod=[(oś, r)]); kier = {id tętnicy: wektor} – z której strony ją omijać; zwraca (P, czy ruszono)"""
    ruch = False; M = P.copy(); L = TK.query_ball_point(P, r+13.+luz); T = np.gradient(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]
    for i in range(len(P)):
        if stale[i]: continue
        J = np.array(L[i], int); K = []
        if len(J) and len(bez): J = J[~np.isin(TI[J], list(bez))]
        if len(J):
            v = P[i]-TX[J]; g = TR[J]+r[i]+luz-np.linalg.norm(v, axis=1); k = int(g.argmax())
            if g[k] > .02:
                u = kier.get(str(TII[J[k]]), kier.get(str(TI[J[k]])))
                if u is not None: u = np.array(u, float); u = u-T[i]*(u@T[i]); u /= max(np.linalg.norm(u), 1e-6)
                K.append((g[k], _wek(v[k], TR[J[k]]+r[i]+luz, u)))
        for Q, q in dod:
            v = P[i]-Q; g = q+r[i]+luz-np.linalg.norm(v, axis=1); k = int(g.argmax())
            if g[k] > .02: K.append((g[k], _wek(v[k], (q if np.isscalar(q) else q[k])+r[i]+luz, None)))
        K = [x for x in K if x[1] is not None]
        if K: M[i] = P[i]+max(K, key=lambda x: x[0])[1]; ruch = True
    return M, ruch
def uloz(P, r, S_=None, o=.6, luz=.35, n=12, stale=0., tet=True, bez=(), dod=(), g=.7, kon=False, krok=None, kier={}):
    """układa oś: ≥ r+o od powierzchni S_ (lista lub jedna), ≥ r+r_t+luz od każdej tętnicy; pierwsze `stale` mm nie są ruszane (odcinek w żyle-rodzicu)"""
    r0 = float(np.max(np.atleast_1d(r))); P = rowno(P, krok or max(1.2, min(2.5, r0*1.2))); q = rr(r, len(P)); st = luk(P) <= stale; st[0] = True
    if kon: st[-1] = True
    B = S_ if isinstance(S_, (list, tuple)) else [S_] if S_ is not None else []
    for i in range(n):
        ruch = False
        for s in B:
            p, d, nn = s.najblizej(P); z = d*np.sign(np.einsum('ij,ij->i', P-p, nn)+1e-9); m = (z < q+o-.05) & ~st
            if m.any(): P = P.copy(); P[m] = p[m]+nn[m]*(q[m]+o)[:, None]; ruch = True
        if tet or dod: P, u = odsun_tet(P, q, luz, st, bez, dod, kier) if tet else (P, False); ruch |= u
        if not ruch: break
        F = P[st].copy(); P = gladz(P, None, g*(1-i/n)+.15) if i < n-1 else P; P[st] = F
    return P
def odpetlij(P, prog=42., dl=26., petle=True):
    """wycina pętelki i zygzaki: odcinki ≤ dl mm, które zawracają, zastępuje gładkim skrótem; potem łagodzi ostre załamania"""
    P = rowno(P, 1.2)
    for _ in range(6 if petle else 0):                                                  # zawracanie: droga dużo dłuższa niż odległość
        l = luk(P); nb = None
        for i in range(len(P)-4):
            m = np.where((l > l[i]+3.5) & (l < l[i]+dl))[0]
            if not len(m): continue
            q = np.linalg.norm(P[m]-P[i], axis=1)/(l[m]-l[i]); j = int(q.argmin())
            if q[j] < .62 and (nb is None or q[j] < nb[0]): nb = (q[j], i, int(m[j]))
        if nb is None: break
        i, j = nb[1:]; a, b = max(0, i-2), min(len(P)-1, j+2); P = rowno(krzywa(np.vstack([P[:a+1][::4] if a > 8 else P[:1], P[a:a+1], P[b:][::4], P[-1:]]), 1.), 1.2) if a and b < len(P)-1 else np.vstack([P[:a+1], P[b:]]); P = rowno(P[np.r_[True, np.linalg.norm(np.diff(P, axis=0), axis=1) > 1e-6]], 1.2)
    for k in range(10):                                                                 # ostre załamania: miejscowe wygładzenie
        T = np.diff(rowno(P, 2.), axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; w = np.degrees(np.arccos(np.clip((T[1:]*T[:-1]).sum(1), -1, 1)))
        if not len(w) or w.max() < prog*.6: break
        c = rowno(P, 2.)[int(w.argmax())+1]; d = np.linalg.norm(P-c, axis=1); f = np.exp(-(d/7.)**2)[:, None]; G = gladz(P, None, 3.); P = P*(1-f)+G*f
    return P
def zy(id, P, r, od=None, st='L', cz=0, p0=None, pst=None, pcz=None, S_='auto', o=.6, luz=.35, tet=True, bez=(), dod=(), wsp=1.5, od_pocz=0., n=12, kon=False, stale=None, goly=False, kier={}, g=.7, **k):
    """żyła uchodząca dokładnie w wierzchołku osi żyły `od` najbliższym p0 (domyślnie P[0]); P = dalsze punkty kontrolne ku obwodowi"""
    od = od or TT[id]['od']
    while TT[od]['gr']: od = TT[od]['od']
    P = np.array(P, float).reshape(-1, 3); s, rs = wz(od, P[0] if p0 is None else p0, pst or st, pcz, od_pocz); Q = krzywa(np.vstack([s, P]), wsp)
    S_ = (KOSCI_P if st == 'P' else KOSCI) if isinstance(S_, str) else S_; r0 = float(np.atleast_1d(r)[0])
    if not goly: Q = uloz(Q, r, S_, o, luz, n, rs*1.05 if stale is None else stale, tet, bez, dod, g=g, kon=kon, kier=kier)
    Q[0] = s
    if not goly: Q = odpetlij(Q); Q[0] = s; Q = odpetlij(uloz(Q, r, S_, o, luz, 5, rs*1.05 if stale is None else stale, tet, bez, dod, g=.5, kon=kon, kier=kier), petle=False); Q[0] = s
    k.setdefault('krok', min(3., max(1.3, r0*1.4))); return R.dodaj(id, Q, r, od=od, strona=st, cz=cz, **k)
def lus(P): return np.array(P, float)*[-1, 1, 1]
