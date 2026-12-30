"""Wspólne dla okolic we wnętrzu półkul: czyste cięcia z _glab_robocze/licz_ciecia.py i wiązki włókien układane z cienkich pasemek."""
from _polkule import *
SZARE, BIALE = '#C79F8E', '#F0E3D2'
def ciecie(O, nz, plik=None, przed=None, sciany={}):
    """bryły jednego cięcia: wszystko pod nazwą „kresomózgowie”, żeby nie przeciekało do okolic, które mają na liście korę albo istotę białą; sciany – {część: (nazwa, barwa)} dla ścian otwartej komory. Zwraca identyfikatory"""
    G = wczytaj_bryly('glab_'+(plik or nz), pelne=True); L = []
    for k_, b in G.items():
        if not k_.startswith(nz+'-'): continue
        c = k_[len(nz)+1:]; pl, n = {'kora': ('kresomózgowie', KORA), 'ciecie-szare': ('kresomózgowie', SZARE), 'ciecie-biale': ('kresomózgowie', BIALE), 'sciana-biala': ('kresomózgowie', '#EADBC8')}.get(c) or sciany.get(c) or ('kresomózgowie', '#EADBC8'); pl = (przed or {}).get(c, pl); O.dolacz(pl, k_, b['v'], b['t'], n=b['n'], a=b['a'], mat='tkanka', strona='L+P', czesc=True, zr='allen'); O.B[k_].update(n=n, barwa=n); L.append(k_)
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
CISZA = {**TLO, **bez('mozdzek', 'pien', 'kora', 'k-przekroj', 'pasmo-wzrokowe', 'skrzyzowanie-wzrokowe-wlasna', 'ciala-suteczkowate', *BRUZDY), **bez('k-wyspa', 'pien-czapka-przekroj-przedni', 'pien-czapka-przekroj-tylny')}
