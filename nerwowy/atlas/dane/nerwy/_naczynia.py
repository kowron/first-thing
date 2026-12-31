"""Wspólne dla naczyń mózgowia: własne osie tętnic i żył (te same, na których stoi atlas naczyń) → gładkie rurki, które leżą na powierzchni mózgowia i cienieją z każdym rozgałęzieniem."""
from _glab import *
import cialo as C
from nerwy import krzywa
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter1d
TET, TET2, ZYL, ZAT = '#C4232B', '#A93A3A', '#3C5AA6', '#34508F'                       # tętnica, jej drobne gałązki, żyła, zatoka
BEZ_CIALA = ('czaszka', 'twarz', 'kregoslup', 'klatka', 'lopatka', 'obojczyk', 'kosc', 'kosci_reki', 'kosci_nogi', 'skora')
_NA = C._naczynia(); _PW = {}
def powierzchnia(co='mozg'):
    if co not in _PW:
        K = [b for i, b in wczytaj_bryly('kora', pelne=True).items() if i.startswith('k-') and i != 'k-przekroj']; P = wczytaj_bryly('mozgowie_podstawa', pelne=True); L = {'kora': K, 'pien': [P[q] for q in ('srodmozgowie', 'odnogi-mozgu', 'most', 'rdzen-przedluzony', 'mozdzek')]}; L = L.get(co) or L['kora']+L['pien']
        v = np.concatenate([np.asarray(b['v'], float) for b in L]); n = np.concatenate([np.asarray(b['n'], float) for b in L]); _PW[co] = (v, n, cKDTree(v))
    return _PW[co]
def dosun(P, r, co='mozg', zasieg=4., ile=4):
    """oś przysunięta do powierzchni: naczynie lezy na niej, lekko w niej zagłębione. Dalej niż zasieg mm od powierzchni nic się nie zmienia"""
    v, n, T = powierzchnia(co); P = np.array(P, float); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r)
    for _ in range(ile):
        d, j = T.query(P, k=8); w = 1/np.maximum(d, .3)**2; w /= w.sum(1)[:, None]; N = (n[j]*w[..., None]).sum(1); N /= np.maximum(np.linalg.norm(N, axis=1), 1e-6)[:, None]; s = (((P[:, None]-v[j])*n[j]).sum(-1)*w).sum(1); cel = np.clip(s, r*.35, r*.8+.15); D = (cel-s)[:, None]*N*np.clip((zasieg+1-np.abs(s)), 0, 1)[:, None]*(d[:, :1] < zasieg+3); D = gaussian_filter1d(D, 2., axis=0, mode='nearest'); D *= np.clip(np.arange(len(P))/4, 0, 1)[:, None] if _ < 0 else 1; P = P+D
    return P
def na_wierzch(P, r, az, el, co='kora', najw=5.5, w_=1.4):
    """oś wysunięta z bruzdy w stronę patrzącego (az, el widoku), tak żeby naczynie nie urywało się pod korą"""
    a, e = np.radians(az), np.radians(el); k = np.array([np.sin(a)*np.cos(e), -np.cos(a)*np.cos(e), np.sin(e)]); v, n, T = powierzchnia(co); P = np.array(P, float); d = np.zeros(len(P))
    for i, p in enumerate(P):
        j = T.query_ball_point(p, najw+w_)
        if not j: continue
        q = v[j]-p; h = q@k; b = np.linalg.norm(q-h[:, None]*k, axis=1) < w_; d[i] = np.clip(h[b].max()+r[i]*.4, 0, najw) if b.any() and h[b].max() > 0 else 0
    return P+gaussian_filter1d(d, 1.6, mode='nearest')[:, None]*k
def os(id, cz=0, a=0., b=1., strona='L', grub=1.12, najm=.42, lezy=True, co='mozg'):
    """[(P, r)] jednego naczynia: cz – numer egzemplarza, a–b – ułamek długości, lezy – dosunięte do powierzchni"""
    L = [c for c in _NA[id] if c['cz'] == cz and c['s'] in (strona, 'S')]; c = L[0]; P, r = np.array(c['P'], float), np.array(c['r'], float); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r); P = dosun(P, r, co) if lezy else P; P = P+[X0, 0, 0] if c['s'] == 'S' else P; u = np.linspace(0, 1, len(P)); k = (u >= a-1e-6) & (u <= b+1e-6); return P[k], np.maximum(r[k]*grub, najm)
def galazki(id, przy, od=20, **kw):
    """drobne gałązki (cz od `od` w górę) wychodzące z podanych osi przy = [(P, r), …], a nie z innych"""
    T = cKDTree(np.concatenate([q[0] for q in przy])); W_ = []; wszystkie = {c['cz']: np.array(c['P'], float) for c in _NA[id] if c['cz'] < od}; I = cKDTree(np.concatenate(list(wszystkie.values()))) if wszystkie else None
    for c in _NA[id]:
        if c['cz'] < od or c['s'] == 'P': continue
        p = np.array(c['P'], float)[0]; 
        if T.query(p)[0] < (I.query(p)[0] if I is not None else 9)+1.6: W_.append(os(id, c['cz'], **kw))
    return W_
def rurki(L):
    """jedna siatka z wielu osi; grubsze mają więcej boków. Z grubszego naczynia cieńsze wychodzi z jego środka, więc w rozgałęzieniu nie ma szpary"""
    gr = [q for q in L if np.max(q[1]) > .75]; dr = [q for q in L if np.max(q[1]) <= .75]; W_ = []
    for q, boki, krok in ((gr, 9, 1.6), (dr, 5, 2.1)):
        if q: W_.append(M.rury([(p, r) for p, r in q if len(p) > 1], boki=boki, krok=krok))
    if len(W_) == 1: return W_[0]
    (a, b, c), (d, e, f) = W_; return np.concatenate([a, d]), np.concatenate([b, e+len(a)]), np.concatenate([c, f])
def naczynie(O, pl, L, id=None, barwa=TET, poziom=3, strona='L+P', nowa=True, **kw):
    """bryła naczynia z osi L. nowa=False – struktura ma już obraz w innej okolicy, więc tu dochodzi drugi, lepszy"""
    v, t, n = rurki(L); id = id or 'nt-'+slug(pl); w = dict(n=n, mat='tkanka', strona=strona, czesc=True, zr='wlasne')
    if nowa: O.bryla(pl, v, t, bryla_=id, poziom=poziom, **w, **kw)
    else: O.dolacz(pl, id, v, t, **w)
    O.B[id].update(n=barwa, barwa=barwa); return id
import json as _json
from nerwy import rejestry
def pl_(id): return rejestry()[id]['pl']
def gdzie(L, p): """ułamek długości, w którym oś L przechodzi najbliżej punktu p (x od linii pośrodkowej)"""; P = L[0]; return float(np.linalg.norm(P-np.array(p), axis=1).argmin()/(len(P)-1))
# dawne, uproszczone obrazy tych samych naczyń z innych okolic
STARE = ('tetnica-kregowa', 'tetnica-podstawna', 'tetnica-szyjna-wewnetrzna', 'tetnica-naczyniowkowa-przednia', 'galezie-naczyniowkowe-tylne', 'tetnice-prazkowiowe', 'kolo-tetnicze-mozgu', 'zatoka-jamista', 'zyla-naczyniowkowa', 'zyla-wewnetrzna-mozgu', 'zyla-wzgorzowo-prazkowiowa')
def zapisz_n(O):
    """naczynia pokazują się u innych tylko wtedy, gdy ktoś wymieni je z identyfikatora (dom=2)"""
    for w in O.B.values(): w['dom'] = 2
    O.zapisz()
