"""Wspólne dla okolic we wnętrzu półkul: czyste cięcia z _glab_robocze/licz_ciecia.py i wiązki włókien układane z cienkich pasemek."""
from _polkule import *
SZARE, BIALE = '#C79F8E', '#F0E3D2'
from pathlib import Path
JADRA = {'wzgórze': (('mozgowie_podstawa', 'wzgorze-wlasna'),), 'jądro soczewkowate': (('jadra_podstawne', 'skorupa-wlasna'), ('jadra_podstawne', 'galka-blada-boczna'), ('jadra_podstawne', 'galka-blada-przysrodkowa')), 'jądro ogoniaste': tuple(('jadra_podstawne', q+'-jadra-ogoniastego') for q in ('glowa', 'trzon', 'ogon'))}
def jadro_przy(P, prog=1.6):
    """do którego jądra należy punkt szarej powierzchni cięcia (−1: do żadnego) – żeby dotknięcie wzgórza na przekroju dawało wzgórze, a nie całą półkulę"""
    from scipy.spatial import cKDTree
    W_ = np.full((len(P), len(JADRA)), 99.)
    for i, L in enumerate(JADRA.values()):
        for pl, b in L:
            z = np.load(Path(__file__).parent/'gotowe'/f'{pl}.npz', allow_pickle=True); v, t = z[b+'|v'].astype(float), z[b+'|t']; fn = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); c = v[t].mean(1); d, j = cKDTree(c).query(P); W_[:, i] = np.minimum(W_[:, i], np.where((((P-c[j])*fn[j]).sum(1) < 0) & (d < 9), -d, d))
    g = W_.argmin(1); return np.where(W_.min(1) < prog, g, -1)
def zapisz(O, *wspolne):
    """bryły tej okolicy są tylko jej (dom=1) – poza wymienionymi, które mają prawo pokazać się u innych"""
    for b, w in O.B.items():
        if b not in wspolne and not w.get('wid'): w.setdefault('dom', 1)
    O.zapisz()
def ciecie(O, nz, plik=None, przed=None, sciany={}, bez_=()):
    """bryły jednego cięcia: wszystko pod nazwą „kresomózgowie”, żeby nie przeciekało do okolic, które mają na liście korę albo istotę białą; sciany – {część: (nazwa, barwa)} dla ścian otwartej komory. Zwraca identyfikatory"""
    G = wczytaj_bryly('glab_'+(plik or nz), pelne=True); L = []
    for k_, b in G.items():
        if not k_.startswith(nz+'-') or k_[len(nz)+1:] in bez_: continue
        c = k_[len(nz)+1:]; pl, n = {'kora': ('kresomózgowie', KORA), 'ciecie-szare': ('kresomózgowie', SZARE), 'ciecie-biale': ('kresomózgowie', BIALE), 'sciana-biala': ('kresomózgowie', '#EADBC8')}.get(c) or sciany.get(c) or ('kresomózgowie', '#EADBC8'); pl = (przed or {}).get(c, pl); CZ = [(pl, k_, b['t'])]
        if c == 'ciecie-szare':
            g = jadro_przy(b['v'][b['t']].mean(1))
            for i in range(len(JADRA)):
                if (g == i).sum() <= 25: g[g == i] = -1                       # drobne skrawki zostają przy korze, inaczej byłaby tam dziura
            CZ = [(pl, k_, b['t'][g < 0]), *[(p, f'{nz}-sz-{slug(p)}', b['t'][g == i]) for i, p in enumerate(JADRA) if (g == i).sum() > 25]]
        for p, id, t in CZ:
            if not len(t): continue
            i, t = np.unique(t, return_inverse=True); O.dolacz(p, id, b['v'][i], t.reshape(-1, 3), n=b['n'][i], a=b['a'][i], mat='tkanka', strona='L+P', czesc=True, zr='allen'); O.B[id].update(n=n, barwa=n, dom=2, **({'cichy': 1} if p == 'kresomózgowie' else {})); L.append(id)                       # kawałek całej półkuli nie dostaje podpisu, chyba że się go wskaże
    return L
def wiazka(P, sz, gr=None, ile=28, r=.62, rng=1, kat=0., koniec=1.5, krok=2.4, boki=5):
    """wiązka włókien: pasemka rozłożone w spłaszczonym przekroju wzdłuż osi P (x od linii pośrodkowej). sz, gr – półosie przekroju w mm (liczba albo lista wzdłuż osi), kat – obrót spłaszczenia, koniec – jak bardzo pasemka rozchodzą się na końcach"""
    los = np.random.default_rng(rng); P = krzywa(np.array(P, float)+[X0, 0, 0], krok); m = len(P); u = np.linspace(0, 1, m); f = lambda q: np.interp(u, np.linspace(0, 1, len(np.atleast_1d(q))), np.atleast_1d(q)); sz, gr = f(sz), f(gr if gr is not None else np.atleast_1d(sz)*.45); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; e = np.cross(T, [1., 0, 0]); e /= np.maximum(np.linalg.norm(e, axis=1), 1e-6)[:, None]; q_ = np.cross(T, e); c, s = np.cos(np.radians(kat)), np.sin(np.radians(kat)); a1, a2 = e*c+q_*s, -e*s+q_*c; roz = 1+(koniec-1)*np.abs(2*u-1)**4; L = []
    for i in range(ile):
        ro, al = np.sqrt((i+.5)/ile), i*2.399963; fal = np.cumsum(los.normal(0, .05, (m, 2)), 0); fal -= fal.mean(0); a, b = int(los.uniform(0, .10)*m), m-int(los.uniform(0, .10)*m); w = P+a1*((ro*np.cos(al)*sz*roz)+fal[:, 0])[:, None]+a2*((ro*np.sin(al)*gr*roz)+fal[:, 1])[:, None]; L.append((w[a:b], [r*.45, r, r, r, r*.45]))
    return M.rury(L, boki=boki, krok=krok)
def wachlarz(L, r=.6, krok=2.6, boki=5): return M.rury([(np.array(P, float)+[X0, 0, 0], [r*.9, r, r, r*.5]) for P in L], boki=boki, krok=krok)
def wlokna(O, pl, q, id=None, barwa=None, strona='L+P', **kw):
    if id: O.dolacz(pl, id, q[0], q[1], n=q[2], mat='wlokna', barwa=barwa, strona=strona, czesc=True, zr='wlasne')
    else: O.bryla(pl, q[0], q[1], n=q[2], mat='wlokna', barwa=barwa, strona=strona, czesc=True, zr='wlasne', **kw)
    if barwa: O.B[id or next(reversed(O.B))].update(n=barwa, barwa=barwa)
CISZA = {**TLO, **bez('mozdzek', 'pien', 'kora', 'k-przekroj', 'pasmo-wzrokowe', 'skrzyzowanie-wzrokowe-wlasna', 'ciala-suteczkowate', *BRUZDY), **bez('k-wyspa')}
