"""narzędzia regionu „zatoki”: promienie do ścian czaszki, dróżki śródkościem, odsuwanie od tętnic, zaczepianie w wierzchołku osi większej żyły. x+ = lewa, y− = przód, z = góra"""
import sys, os; _T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path[:0] = [_T+'/lib']; from zyly import *
import zyly as _z; sys.path.append(_T+'/tetnice_src'); import mozg_narz as M; from mozg_narz import Mapa, PowC, cialo, lagodz, zlacz, fala, POLKULA, j_
from scipy.ndimage import gaussian_filter1d; from scipy.spatial import cKDTree
R = Region('zatoki'); OS, RR = {}, {}; rng = np.random.default_rng(7)
CZ = Pow(['re:^(Left |Right )?(parietal|occipital|temporal|sphenoid|frontal) bone$', 'Ethmoid']); C0 = np.array([0., -62, 1556]); CT = np.array([0., -46, 1517.])                      # kości czaszki; środek jamy czaszki; środek dołu tylnego
def dod(id, P, r, cz=0, st='L', **k):
    """dodaje żyłę; pamięta oś (OS) i promienie (RR) – klucz (id, cz, strona)"""
    k.setdefault('krok', min(3., max(1.1, float(np.max(np.atleast_1d(r)))*1.1))); R.dodaj(id, P, r, cz=cz, strona=st, **k); n = R.n[-1]; OS[id, cz, st] = np.array(n['os']).reshape(-1, 3); RR[id, cz, st] = np.array(n['r']); return OS[id, cz, st]
def dod2(id, P, r, cz=0, dz=200, **k):
    """gałąź obustronna naczynia nieparzystego: 'S' po lewej (cz) i jej lustro po prawej (cz+dz) – tak `sklej` zaczepia obie w osi 'S', a nie w sąsiedniej gałęzi bocznej"""
    A = dod(id, P, r, cz, 'S', **k); k.pop('widok', None); dod(id, lus(P), r, cz+dz, 'S', **k); return A
def _k(id, cz, st):
    for s in (st, 'S', 'L', 'P'):
        if (id, cz, s) in OS: return id, cz, s
    raise KeyError((id, cz, st))
def na(id, p, cz=0, st='L', kon=False):
    """wierzchołek osi (id, cz) najbliższy p: dokładny początek gałęzi"""
    Q = OS[_k(id, cz, st)]; Q = Q if kon else Q[:-1]; return Q[np.argmin(np.linalg.norm(Q-np.array(p, float), axis=1))].copy()
def rna(id, p, cz=0, st='L'): k = _k(id, cz, st); return float(RR[k][np.argmin(np.linalg.norm(OS[k]-np.array(p, float), axis=1))])
def wew(p, o, c=C0, S=CZ):
    """punkt o mm od wewnętrznej ściany kości w kierunku c → p (od strony jamy)"""
    p = np.array(p, float); d = j_(p-c); q = S.promien(c, d); return c+d*(np.linalg.norm(q[0]-c)-o) if len(q) else p
def dipl(p, f=.5, c=C0):
    """punkt w śródkościu: f = 0 blaszka wewnętrzna, 1 zewnętrzna"""
    d = j_(np.array(p, float)-c); q = CZ.promien(c, d); w = np.linalg.norm(q-c, axis=1); return c+d*(w[0]+(w[-1]-w[0] if w[-1]-w[0] < 14 else (w[1]-w[0] if len(w) > 1 else 5))*f)
kr = lambda P, k=1.: krzywa(np.array([np.array(p, float) for p in P]), k)
lus = lambda P: np.array(P, float)*[-1, 1, 1]
# gotowe tętnice (po sklejeniu) – do odsuwania
_X, _R, _I = [], [], []
for c in json.load(open(T3+'/dane3d.json'))['e']:
    P = np.array(c['os'], float).reshape(-1, 3)/20; r = np.array(c['r'], float)/50; Q = rowno(P, 1.); _X.append(Q); _R.append(np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(r)), r)); _I += [c['i']]*len(Q)
if os.path.exists(T3+'/zyly/glowa.json'):                                             # ż. szyjna wewnętrzna (region glowa) – brana pod uwagę tylko na życzenie: odsun(…, zyly=True)
    for c in json.load(open(T3+'/zyly/glowa.json'))['nacz']:
        if c['id'].startswith('z-szyjna-wewnetrzna') and c['cz'] == 0: Q = np.array(c['os'], float).reshape(-1, 3); _X.append(Q); _R.append(np.array(c['r'], float)); _I += ['ZYLA']*len(Q)
TX, TR, TI = np.vstack(_X), np.concatenate(_R), np.array(_I); TK = cKDTree(TX)
def odsun(P, r, luz=.25, n=14, stale=1.5, S_=None, o=.2, kon=False, bez=(), zyly=False):
    """miękko odsuwa oś od tętnic (≥ r+r_t+luz) i ewentualnie od brył S_; początek (stale mm) i – przy kon – koniec bez zmian"""
    P = rowno(P, max(.9, min(1.6, float(np.max(np.atleast_1d(r)))*1.2))); q = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; st = l <= stale; st[0] = True
    if kon: st[-1] = True
    if not zyly: bez = tuple(bez)+('ZYLA',)
    for i in range(n):
        ruch = False; D = P.copy()
        for j, L in enumerate(TK.query_ball_point(P, q+5+luz)):
            if st[j] or not L: continue
            L = np.array(L); L = L[~np.isin(TI[L], bez)] if len(bez) else L
            if not len(L): continue
            v = P[j]-TX[L]; d = np.linalg.norm(v, axis=1); g = TR[L]+q[j]+luz-d; k = int(g.argmax())
            if g[k] > .03: D[j] = P[j]+v[k]/max(d[k], .05)*g[k]; ruch = True
        P = D
        if S_ is not None:
            p, d, nn = S_.najblizej(P); z = d*np.sign(np.einsum('ij,ij->i', P-p, nn)+1e-9); m = (z < q+o-.05) & ~st
            if m.any(): P[m] = p[m]+nn[m]*(q[m]+o)[:, None]; ruch = True
        if not ruch: break
        F = P[st].copy(); P = gladz(P, None, .9*(1-i/n)+.1) if i < n-1 else P; P[st] = F
    return lagodz(P, 40) if len(P) > 5 else P
def siec(id, wezly, kraw, r, cz0, od=None, st='L', wyg=.18, cel=None, kula=None, **k):
    """splot: węzły {nazwa: punkt}, krawędzie [(a, b[, r])]; każda krawędź lekko wygięta (od środka kula albo losowo); połączenia dokładnie we wspólnych punktach. Kolejność krawędzi: od ujścia na obwód"""
    n = cz0
    for e in kraw:
        a, b = np.array(wezly[e[0]], float), np.array(wezly[e[1]], float); q = e[2] if len(e) > 2 else r; L = np.linalg.norm(b-a); t = j_(b-a); v = rng.normal(size=3); v = np.cross(t, v); v /= max(np.linalg.norm(v), 1e-6); w = v*L*wyg*rng.uniform(.5, 1)
        if kula is not None: u = (a+b)/2-np.array(kula, float); u -= t*(u@t); w = w*.4+u/max(np.linalg.norm(u), 1e-6)*L*wyg*.8
        P = [a, a+(b-a)*.33+w*.9, a+(b-a)*.67+w*(.9 if rng.random() < .6 else -.4), b]
        if cel is not None: P = [a]+[cel(p) for p in P[1:-1]]+[b]
        dod(id, kr(P, .9), (q, q*.86, q), n, st, od=id if n > cz0 or od is None else od, **k); n += 1
    return n
