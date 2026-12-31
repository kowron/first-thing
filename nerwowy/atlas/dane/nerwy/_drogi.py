"""Wspólne dla okolic dróg nerwowych: pęki włókien prowadzone przez całe mózgowie i rdzeń, ciała komórek, barwy (te same co na schematach dróg), szklane tło.

Punkty podaje się jako (x od linii pośrodkowej, y, z); x dodatnie – strona, po której droga ma swój koniec mózgowy, x ujemne – strona przeciwna. Bryła strony L jest pełna, jej odbicie to blada druga strona (prawa=)."""
from _naczynia import *
from scipy.optimize import linear_sum_assignment
from _wspolne import RDZEN, OTWOR, ODCINEK
from _pien import jadra, KIKUTY, NERWY
RU, RU2, RU3 = '#C5304F', '#E58497', '#8F2340'                       # ruch: neuron ośrodkowy, droga towarzysząca, neuron obwodowy
CZ3, CZ, CZ2 = '#234E94', '#3B73C6', '#86B2EA'                       # czucie: neuron I, II, III (coraz jaśniej ku korze)
KOM = '#D9B07E'                                                      # ciała komórek (zwój, skupienie w rogu rdzenia)
_R = np.array(sorted(RDZEN))
def rdz(fx, fy, *Z):
    """punkty w rdzeniu kręgowym: fx, fy – ułamek połowy szerokości i połowy grubości (fy dodatnie – ku tyłowi), Z – wysokości"""
    return [(fx*np.interp(z, _R[:, 0], _R[:, 2]), np.interp(z, _R[:, 0], _R[:, 1])+fy*np.interp(z, _R[:, 0], _R[:, 3]), z) for z in Z]
def stopnie(a, b, co=22): n = max(2, int(abs(b-a)/co)+1); return np.linspace(a, b, n)
def _ramki(D):
    T = np.gradient(D, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; e = np.array([1., 0, 0]) if abs(T[0, 0]) < .8 else np.array([0, 1., 0]); E = []
    for t in T: e = e-t*(e@t); e /= max(np.linalg.norm(e), 1e-9); E.append(e)
    E = np.array(E); return E, np.cross(T, E)
def pek(C, sz, gr=None, ile=24, rng=1, pocz=None, kon=None, ucieczka=None, krok=2.):
    """pęk włókien → lista gęstych łamanych (n×3, x od linii pośrodkowej). sz, gr – półosie przekroju (liczba albo lista wzdłuż C); pocz, kon – punkty, od których zaczynają się i w których kończą się pojedyncze włókna; ucieczka(i) → (z, punkt): tu włókno i odchodzi z pęku"""
    los = np.random.default_rng(rng); C = np.array(C, float); D = krzywa(C, krok); m = len(D); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; u = np.linspace(0, 1, m); f = lambda q: np.interp(u, s/s[-1] if len(np.atleast_1d(q)) == len(C) else np.linspace(0, 1, len(np.atleast_1d(q))), np.atleast_1d(np.array(q, float)))
    sz = f(sz); gr = f(gr) if gr is not None else sz; A, B_ = _ramki(D); W_ = []
    for i in range(ile):
        ro, al = np.sqrt((i+.5)/ile), i*2.399963; fal = gaussian_filter1d(los.normal(0, 1, (m, 2)), 9, axis=0, mode='nearest')*.5; W_.append(D+A*((ro*np.cos(al)+fal[:, 0]*.5)*sz)[:, None]+B_*((ro*np.sin(al)+fal[:, 1]*.5)*gr)[:, None])
    def dopnij(P, przod):
        P = np.array(P, float); P = P[np.linspace(0, len(P)-1, ile).astype(int)] if len(P) != ile else P; K_ = np.array([w[0] if przod else w[-1] for w in W_]); i, j = linear_sum_assignment(((K_[:, None]-P[None])**2).sum(2)); k = max(3, int(5/krok))
        for a, b in zip(i, j): w = W_[a][k:] if przod else W_[a][:-k]; q = np.vstack([P[b], w[::max(1, int(5/krok))]]) if przod else np.vstack([w[::-1][::max(1, int(5/krok))][::-1], P[b]]); W_[a] = krzywa(q, krok)
    if pocz is not None: dopnij(pocz, True)
    if kon is not None: dopnij(kon, False)
    if ucieczka:
        for i in range(ile):
            q = ucieczka(i, los)
            if q is None: continue
            z, p = q; j = np.nonzero(np.sign(W_[i][:-1, 2]-z) != np.sign(W_[i][1:, 2]-z))[0]
            if len(j): W_[i] = np.vstack([W_[i][:j[-1]], krzywa(np.vstack([W_[i][max(0, j[-1]-2)], W_[i][j[-1]], np.array(p, float)]), krok)[2:]])
    return W_
def czesc(W_, f, naj=3):
    """z każdego włókna najdłuższy odcinek, na którym f(punkty) jest prawdą"""
    L = []
    for w in W_:
        m = np.r_[False, f(w), False].astype(int); a, b = np.nonzero(np.diff(m) == 1)[0], np.nonzero(np.diff(m) == -1)[0]
        if len(a): i = (b-a).argmax(); q = w[max(0, a[i]-1):b[i]+1]; L += [q] if len(q) >= naj else []
    return L
def siatka(W_, r=.42, krok=2.6, boki=5, ostre=True):
    return M.rury([(np.asarray(w)+[X0, 0, 0], [r*.55, r, r, r*.55] if ostre else [r, r]) for w in W_ if len(w) > 2], boki=boki, krok=krok)
class Drogi:
    """zbiera bryły jednej okolicy; nazwa struktury → lista brył"""
    def __init__(s, O, istnieja=()): s.O, s.N, s.ist, s.poz = O, {}, set(istnieja), {}
    def bryla(s, pl, id, q, kol, strona='L+P', a=None, **kw):
        s.O.bryla(None, q[0], q[1], n=q[2], a=a, bryla_=id, mat='tkanka', strona=strona, czesc=True); s.O.B[id].update(n=kol, barwa=kol, paczka='drogi-opony-'+s.O.plik.replace('_', '-'), **kw); s.N.setdefault(pl, []).append(id); return id
    def wlokna(s, pl, id, W_, kol, r=.42, krok=2.6, strona='L+P', **kw): return s.bryla(pl, id, siatka(W_, r, krok), kol, strona, **kw)
    def kulki(s, pl, id, P, r, kol=KOM, strona='L+P', ile=1, roz=.6, rng=3):
        """ciała komórek: skupienie drobnych, nieregularnych brył w punktach P"""
        los = np.random.default_rng(rng); return s.bryla(pl, id, W.zlacz(*[W.bulka(np.array(p, float)+[X0, 0, 0]+los.normal(0, 1, 3)*roz*(ile > 1), tuple(np.array(np.broadcast_to(r, 3), float)*los.uniform(.85, 1.15, 3)), (.1, .1, 1), nier=.07, rng=int(los.integers(1e6)), poziom=2) for p in P for _ in range(ile)]), kol, strona)
    def gruba(s, pl, id, W_, kol, z=1482., r=1.8):
        """odcinek rdzeniowy jako jeden gruby pień – na widok całego przebiegu, gdzie osobne włókna byłyby cieńsze niż piksel"""
        P = np.concatenate([w for w in W_]); zz = np.arange(P[:, 2].min(), min(z, P[:, 2].max())+4, 7.); L = [P[np.abs(P[:, 2]-q) < 4].mean(0) for q in zz if (np.abs(P[:, 2]-q) < 4).sum() > 1]; return s.wlokna(pl, id, [krzywa(np.array(L), 5.)], kol, r=r, krok=7.)
    def jadro(s, pl, id, zrodlo, kol, bok=1):
        """jądro z gotowego kształtu (pien_jadra), pełne tylko po stronie bok drogi"""
        b = jadra()[zrodlo]; v, t, n = np.asarray(b['v'], float), np.asarray(b['t'], int), np.asarray(b['n'], float)
        if bok < 0: v, t, n = v*[-1, 1, 1]+[2*X0, 0, 0], t[:, ::-1], n*[-1, 1, 1]
        return s.bryla(pl, id, (v, t, n), kol)
    def nazwij(s, poziomy={}, **kw):
        """struktury, których nigdzie indziej nie ma, powstają tutaj; pozostałym dochodzi tylko kolejny obraz"""
        for pl, L in s.N.items():
            if slug(pl) in s.ist or (rejestry().get(slug(pl)) or {}).get('grupa'): s.O.pola_ciecia = getattr(s.O, 'pola_ciecia', {}); s.O.pola_ciecia.setdefault(slug(pl), [pl, []])[1].extend(L)
            else: s.O.z_podstawy(pl, *L, poziom=poziomy.get(pl, 2))
SZKLO = {'szklo-kora': .11, 'szklo-mozdzek': .10, 'szklo-pien': .17, 'rdzen-kregowy-wlasna': .22}
PUSTO = {'*': 'brak', **bez(*BEZ_CIALA, *KIKUTY, *NERWY, 'zwoj-rdzeniowy', 'naczynie', 'miesien', 'narzad', 'oko', 'mozg'), 'k-zakret-okalajacy': .002}
def strumien(W_, barwa, gleb=None, r=1.1, ile=7, ms=5200, s=(), noc=None):
    """impuls: krople płynące wzdłuż łamanej W_ (x od linii pośrodkowej)"""
    P = np.asarray(W_, float)+[X0, 0, 0]; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; n = max(6, min(46, int(d[-1]/7))); P = np.column_stack([np.interp(np.linspace(0, d[-1], n), d, P[:, k]) for k in range(3)]); return dict(p=[[round(float(x), 1) for x in p] for p in P], barwa=barwa, r=r, ile=ile, ms=ms, **({'gleb': gleb} if gleb else {}), **({'s': list(s)} if s else {}), **({'noc': noc} if noc else {}))
def z_kory(id, ile, gleb=3.2, f=None, rng=2):
    """punkty równomiernie rozłożone pod powierzchnią zakrętu – stąd wychodzą albo tu kończą się włókna"""
    z = np.load(Path(__file__).with_name('gotowe')/'mozgowie_podstawa.npz', allow_pickle=True); v, n = z[id+'|v'].astype(float), z[id+'|n'].astype(float); v = v-n*gleb-[X0, 0, 0]
    if f is not None: v = v[f(v)]
    w = [int(np.random.default_rng(rng).integers(len(v)))]; d = np.linalg.norm(v-v[w[0]], axis=1)
    for _ in range(ile-1): w.append(int(d.argmax())); d = np.minimum(d, np.linalg.norm(v-v[w[-1]], axis=1))
    return v[w]
def plat_kory(id, grub=3.4, f=None, pole=None):
    """zakręt jako zamknięty płat kory o własnej grubości (a nie sama skorupka powierzchni): (v, t, n), v w układzie ciała"""
    from collections import Counter
    z = np.load(Path(__file__).with_name('gotowe')/'mozgowie_podstawa.npz', allow_pickle=True); L = [id] if isinstance(id, str) else id; o = np.cumsum([0, *(len(z[q+'|v']) for q in L)]); v, n = (np.concatenate([z[q+'|'+c].astype(float) for q in L]) for c in 'vn'); t = np.concatenate([z[q+'|t'].astype(int)+a for q, a in zip(L, o)])
    _, i, inv = np.unique(v.round(2), axis=0, return_index=True, return_inverse=True); v, n, t = v[i], n[i], inv.ravel()[t]; t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
    if pole is not None:                                                     # gładki brzeg: cięcie wzdłuż pole(v) = 0, bez drobnych wysepek
        import trimesh; v, t, n = W.przytnij(v, t, pole(v), n, 0.); _, i, inv = np.unique(np.asarray(v).round(1), axis=0, return_index=True, return_inverse=True); v, n, t = np.asarray(v)[i], np.asarray(n)[i], inv.ravel()[np.asarray(t)]; t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]; m = max(trimesh.Trimesh(v, t, process=True).split(only_watertight=False), key=lambda q: q.area); j = cKDTree(v).query(m.vertices)[1]; v, n, t = np.asarray(m.vertices, float), np.asarray(n)[j], np.asarray(m.faces, int)
    if f is not None: t = t[f(v[t].mean(1))]; k, t = np.unique(t, return_inverse=True); v, n, t = v[k], n[k], t.reshape(-1, 3)
    m = n.copy(); A = [[] for _ in v]
    for a, b, c in t: A[a] += [b, c]; A[b] += [a, c]; A[c] += [a, b]
    for _ in range(6): m = np.array([m[[j, *A[j]]].mean(0) for j in range(len(v))]); m /= np.maximum(np.linalg.norm(m, axis=1), 1e-6)[:, None]
    w = v-m*grub; w = M.wygladz(w, t[:, ::-1], 6, 1.2); E = Counter(tuple(sorted(e)) for q in t for e in ((q[0], q[1]), (q[1], q[2]), (q[2], q[0]))); br = [e for q in t for e in ((q[0], q[1]), (q[1], q[2]), (q[2], q[0])) if E[tuple(sorted(e))] == 1]; o = len(v); V, T, N_ = [v, w], [t, t[:, ::-1]+o], [n, -m]; o = 2*len(v)
    for a, b in br: q = np.array([v[a], v[b], w[b], w[a]]); k = np.cross(q[2]-q[0], q[1]-q[0]); k = k/max(np.linalg.norm(k), 1e-6); V.append(q); N_.append(np.tile(k, (4, 1))); T.append(np.array([[0, 2, 1], [0, 3, 2]])+o); o += 4
    return np.concatenate(V), np.concatenate(T), np.concatenate(N_)
