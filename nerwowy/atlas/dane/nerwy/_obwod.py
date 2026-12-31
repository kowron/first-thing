"""Wspólne dla widoków obwodowych: mapy skóry (pola nerwów i segmentów na prawdziwej skórze), mięśnie według nerwów, obręcze ciasnych miejsc. Bryły liczą skrypty z _obwod_robocze/; tutaj tylko trafiają do okolicy.
Każda bryła jest przypisana do swojego widoku (tylko=), więc nie pokazuje się ani nie wczytuje nigdzie indziej."""
import numpy as np
from nerwy import rejestry, kotwice, slug
from _bryly_wspolne import wczytaj_tk
SKORA, SKORA2 = '#E3C5B4', '#CF9F88'
CICHO = {'*': 'brak', **dict.fromkeys(('mozg', 'kregoslup', 'klatka', 'czaszka', 'twarz', 'lopatka', 'obojczyk', 'kosc', 'kosci_reki', 'kosci_nogi', 'miesien', 'narzad', 'naczynie', 'oko', 'skora'), 'brak')}           # tło widoku, w którym rządzą własne bryły
# spokojna paleta pól: dwie rodziny (chłodne barwinki i ciepłe róże). To odcień kładziony na skórze – na bryle miesza się z jej barwą, dlatego jest pełniejszy niż to, co widać
B1, B2, B3, B4, B5 = '#9FAEF6', '#7F88EC', '#6B66C8', '#BCC9FA', '#94A4DE'
S1, S2, S3, S4, S5 = '#E792A6', '#CC5F80', '#A84C74', '#F2B4B4', '#D486B4'
def nazwa(k): return rejestry()[k]['pl']
def dodaj(O, pl, id, b, mat, barwa, widoki, paczka, barwa2=None, grupa=None, os_=None, nm=None, cichy=False, strona='L+P', zr='bp3d', wl=None, nowa=None, ile=14, mk=None):
    """bryła z gotowymi normalnymi i zacienieniem, dołączona do struktury pl (None – tło bez nazwy). nowa=dict(…) – struktura, której nigdzie jeszcze nie ma"""
    d = {k: b[k] for k in 'nawu' if k in b}; d.update({'mk': mk} if mk else {})
    if nowa is None: O.bryla(None, b['v'], b['t'], bryla_=id, mat=mat, strona=strona, czesc=True, zr=zr, barwa2=barwa2, grupa=grupa, paczka=paczka, tylko=widoki, nm=nm, wl=wl, **d)
    else: O.bryla(pl, b['v'], b['t'], bryla_=id, mat=mat, strona=strona, czesc=True, zr=zr, barwa2=barwa2, grupa=grupa, paczka=paczka, tylko=widoki, nm=nm, wl=wl, **d, **nowa)
    O.B[id].update(n=barwa, **({'nazwa': pl} if pl else {}), **({'os': os_} if os_ is not None else {}), **({'cichy': 1} if cichy else {}), **({'zewn': 1} if mat in ('pole', 'tkanka') else {}))
    if pl and nowa is None: c = O.pola_ciecia = getattr(O, 'pola_ciecia', {}); c.setdefault(slug(pl), [pl, []])[1].append(id)
    if k := kotwice(np.asarray(b['v'], float), np.asarray(b['t']), b.get('n'), ile=ile): O.B[id]['kt'] = k
    return id
def odetnij(b, f, gesciej=1):
    """czyste cięcie siatki: zostaje to, gdzie f(b) > 0 (liczba w każdym wierzchołku). b: v, t i dowolne pola wierzchołków (n, a, w…), które liczą się też na krawędzi; przedtem każdy trójkąt dzieli się na cztery (gesciej razy), żeby krawędź była gładka. Zwraca (siatka, pary wierzchołków na nowej krawędzi)"""
    P = [k for k in b if k != 't']; R = [np.asarray(b[k], float).reshape(len(b['v']), -1) for k in P]; X = np.hstack(R); ile = np.cumsum([0]+[r.shape[1] for r in R]); t = np.asarray(b['t'], int); siatka = lambda X, t: {**{k: X[:, ile[i]:ile[i+1]].reshape(-1, *np.shape(b[k])[1:]) for i, k in enumerate(P)}, 't': t}
    for _ in range(gesciej):
        kr = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1); u, j = np.unique(kr, axis=0, return_inverse=True); m = len(t); j = j.reshape(-1); h = f(siatka(X, t)); blisko = (np.abs(h[t]) < .5).any(1) | (h[t].min(1) < 0) & (h[t].max(1) > 0); dziel = np.zeros(len(u), bool); dziel[j.reshape(3, m)[:, blisko].ravel()] = True; nr = np.full(len(u), -1); nr[dziel] = len(X)+np.arange(dziel.sum()); X = np.vstack([X, X[u[dziel]].mean(1)]); a, c, d = nr[j].reshape(3, m); T = []
        for (x, y, z), p, q, r in zip(t, a, c, d):                              # dzielą się tylko trójkąty przy krawędzi; sąsiad z jednym albo dwoma podzielonymi bokami dostaje przejście bez szczelin
            W = [(x, y, z, p, q, r), (y, z, x, q, r, p), (z, x, y, r, p, q)]; n = (p >= 0)+(q >= 0)+(r >= 0)
            if n == 3: T += [(x, p, r), (y, q, p), (z, r, q), (p, q, r)]
            elif n == 0: T.append((x, y, z))
            elif n == 1: x, y, z, p, *_ = next(w for w in W if w[3] >= 0); T += [(x, p, z), (p, y, z)]
            else: x, y, z, p, q, r = next(w for w in W if w[5] < 0); T += [(p, y, q), (x, p, q), (x, q, z)]
        t = np.array(T)
    h = f(siatka(X, t)); V, T, kr, K = [], [], {}, []
    def na_kr(a, c):
        k = (min(a, c), max(a, c))
        if k not in kr: kr[k] = len(X)+len(V); V.append(X[a]+h[a]/(h[a]-h[c])*(X[c]-X[a]))
        return kr[k]
    for q in t:
        w, nowe = [], []
        for a, c in zip(q, np.roll(q, -1)):
            if h[a] > 0: w.append(a)
            if (h[a] > 0) != (h[c] > 0): w.append(na_kr(a, c)); nowe.append(w[-1])
        T += [(w[0], w[j], w[j+1]) for j in range(1, len(w)-1)]
        if len(nowe) == 2: K.append(nowe if (w.index(nowe[1])-w.index(nowe[0])) % len(w) == 1 else nowe[::-1])
    X = np.vstack([X, *V]) if V else X; T = np.array(T); u, i = np.unique(T, return_inverse=True); na = np.full(len(X), -1); na[u] = np.arange(len(u)); return siatka(X[u], i.reshape(-1, 3)), na[np.array(K, int).reshape(-1, 2)]
def bez_wysp(b, K=None, czesc=.12):
    """po cięciu zostają tylko duże płaty: skrawki oderwane od reszty znikają"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components; _, sc = np.unique(np.round(b['v'], 2), axis=0, return_inverse=True); sc = sc.reshape(-1); t = np.asarray(b['t']); s = sc[t]; n = sc.max()+1; _, c = connected_components(coo_matrix((np.ones(2*len(s)), (np.r_[s[:, 0], s[:, 1]], np.r_[s[:, 1], s[:, 2]])), (n, n)), directed=False); f = b['v'][t]; A = np.linalg.norm(np.cross(f[:, 1]-f[:, 0], f[:, 2]-f[:, 0]), axis=1); P = np.bincount(c[s[:, 0]], A, c.max()+1); duze = (P > czesc*P.max())[c[sc]]
    t = t[duze[t[:, 0]]]; u, i = np.unique(t, return_inverse=True); na = np.full(len(b['v']), -1); na[u] = np.arange(len(u)); q = {**{k: np.asarray(x)[u] for k, x in b.items() if k != 't'}, 't': i.reshape(-1, 3)}; return (q, None) if K is None else (q, na[K[duze[K].all(1)]])
def skora_dokola(O, widok, skrot, tlo, pola, os_=None, strona='L+P', id='tlo', brzeg=20., grubosc=3.2, od_z=-1e9):
    """skóra dokoła pól ucięta czysto jak preparat: gładka krawędź w odległości brzeg (mm) od pól, na niej grubość skóry z tkanką podskórną, od środka spód skóry i pól; od_z – poniżej tej wysokości skóry dokoła nie ma wcale"""
    from scipy.spatial import cKDTree; D = cKDTree(np.concatenate([b['v'] for b in pola])); b = {k: tlo[k] for k in ('v', 't', 'n', 'a')}
    # odległość po skórze (nie w powietrzu): bok tułowia pod pachą nie zostaje jako płat tylko dlatego, że ręka wisi blisko niego; i zapas od miejsca, w którym kończy się sama siatka
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import dijkstra; v, t = np.asarray(b['v'], float), np.asarray(b['t']); _, sc = np.unique(np.round(v, 2), axis=0, return_inverse=True); sc = sc.reshape(-1); e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); s = np.sort(sc[e], 1); n = sc.max()+1; u, i, ile = np.unique(s, axis=0, return_index=True, return_counts=True); dl = np.linalg.norm(v[e[i, 0]]-v[e[i, 1]], axis=1); G = coo_matrix((dl+1e-6, (u[:, 0], u[:, 1])), (n, n)).tocsr(); d = D.query(v)[0]; styk = np.zeros(n, bool); styk[u[ile == 1].ravel()] = True; styk = styk[sc]; b['g'] = np.minimum(dijkstra(G, directed=False, indices=np.unique(sc[(d < 3) & (styk | (d < 1))]), min_only=True)[sc], 500.); kon = v[styk & (d > 8) & (np.abs(v[:, 0]+.74) > 2)]; KN = cKDTree(kon) if len(kon) else None
    c, K = bez_wysp(*odetnij(b, lambda b: np.minimum(np.minimum(np.minimum(brzeg-D.query(b['v'])[0], 1.7*brzeg-b['g']), KN.query(b['v'])[0]-5 if KN else 99), b['v'][:, 2]-od_z)/8, 2)); c.pop('g'); wsp = dict(grupa=skrot, os_=os_, strona=strona)
    dodaj(O, None, f'{skrot}-{id}', c, 'tkanka', SKORA, [widok], skrot, **wsp)
    u, e = np.unique(K, return_inverse=True); e = e.reshape(-1, 2); n = c['n'][u]/np.linalg.norm(c['n'][u], axis=1)[:, None]; P = c['v'][u]; m = len(u); s = np.zeros((m, 3)); d = P[e[:, 1]]-P[e[:, 0]]; np.add.at(s, e[:, 0], d); np.add.at(s, e[:, 1], d); z = np.cross(s, n); z /= np.maximum(np.linalg.norm(z, axis=1), 1e-6)[:, None]
    warstwy = [(0., 0.), (.55, .35), (.9, .75), (1., 1.)]; V = np.concatenate([P-n*grubosc*x for x, _ in warstwy]); L = [np.c_[e[:, 0]+i*m, e[:, 0]+(i+1)*m, e[:, 1]+i*m] for i in range(3)]+[np.c_[e[:, 1]+i*m, e[:, 0]+(i+1)*m, e[:, 1]+(i+1)*m] for i in range(3)]; T = np.concatenate(L); f = V[T]; zw = np.cross(f[:, 1]-f[:, 0], f[:, 2]-f[:, 0]); N = np.tile(z, (4, 1))
    if (np.einsum('ij,ij->i', zw, N[T[:, 0]]) < 0).mean() > .5: N = -N if (np.einsum('ij,ij->i', zw, N[T[:, 0]])).sum() < 0 else N
    O.bryla(None, V, T, n=N, bryla_=f'{skrot}-{id}-brzeg', mat='tkanka', barwa='#D9A06F', strona=strona, czesc=True, zr='bp3d', grupa=skrot, paczka=skrot, tylko=[widok], cichy=1); O.B[f'{skrot}-{id}-brzeg'].update(n='#D9A06F', zewn=1, **({'os': os_} if os_ is not None else {}))
    v, t, n, a_, o = [], [], [], [], 0                                          # spód leży dokładnie pod skórą, więc brzeg dochodzi do niego bez szczelin
    for b in (c, *pola): m = np.asarray(b['n'], float); m = m/np.maximum(np.linalg.norm(m, axis=1), 1e-6)[:, None]; v.append(b['v']-m*grubosc); t.append(np.asarray(b['t'])[:, ::-1]+o); n.append(-m); a_.append(np.asarray(b['a'], float)*.85 if 'a' in b else np.full(len(m), .85)); o += len(m)
    dodaj(O, None, f'{skrot}-{id}-spod', dict(v=np.concatenate(v), t=np.concatenate(t), n=np.concatenate(n), a=np.concatenate(a_)), 'tkanka', '#C98F7C', [widok], skrot, **wsp)
def mapa_skory(O, plik, widok, barwy, skrot, os_=None, nowe={}, inaczej={}, od_z=-1e9, jasno=()):
    """płaty skóry z bryly/<plik>.npz: klucz = identyfikator nerwu, który czuje to pole; „tlo” – skóra dokoła, która miękko znika; nowe – {klucz: pola struktury}, gdy pole jest osobną strukturą; inaczej – {klucz: struktura, do której pole należy w tym widoku}"""
    W = wczytaj_tk(plik)
    for k in jasno:                                                             # płat oglądany od spodu (pod pachą): druga strona w tej samej barwie, bez cienia zagłębienia i bez spodu – inaczej wisi jako brunatny pasek
        q = W[k]; v, m, tr = np.asarray(q['v'], float), np.asarray(q['n'], float), np.asarray(q['t']); m = m/np.maximum(np.linalg.norm(m, axis=1), 1e-6)[:, None]; a_ = np.maximum(np.asarray(q['a'], float), .92)
        W[k] = dict(q, v=np.concatenate([v, v-m*.6]), n=np.concatenate([m, -m]), a=np.r_[a_, a_], t=np.concatenate([tr, tr[:, ::-1]+len(v)]), **({'w': np.r_[q['w'], q['w']]} if 'w' in q else {}))
    if 'tlo' in W: skora_dokola(O, widok, skrot, W['tlo'], [b for k, b in W.items() if k != 'tlo' and k[0] != '_' and k not in jasno], os_, od_z=od_z)
    for k, b in W.items():
        if k in ('tlo', '_podszewka'): continue
        if k[0] != '_': dodaj(O, nazwa(inaczej.get(k, k)), f'{skrot}-{k}', b, 'pole', barwy[k], [widok], skrot, SKORA, grupa=skrot, os_=os_, nowa=nowe.get(k))
def kreska(O, pl, plik, klucz, widok, skrot, os_=None, barwa='#8A5570', nowa=None):
    """linia umowna leżąca na skórze (rurka z licz_skora.py)"""
    dodaj(O, pl, f'{skrot}-{klucz.strip("_")}', wczytaj_tk(plik)[klucz], 'tkanka', barwa, [widok], skrot, grupa=skrot, os_=os_, nowa=nowa)
# ——— mięśnie według nerwu ———
MIESIEN = '#9E554B'                                                          # ta sama barwa co NATURALNE.miesien w silnik/src/atlas.js
# odcienie grup: od jasnej ochry po ciemną śliwkę. Kładzione na barwie mięśnia z siłą MOC_B, więc mięsień zostaje mięśniem, a grupy różnią się i odcieniem, i jasnością (także w nocy). Obok siebie – w legendzie i na ciele – stoją barwy możliwie odległe
MOC_B = .54                                                                    # ta sama liczba w stanBryly() w silnik/src/atlas.js
BM = {'ochra': '#F3CE8E', 'karmin': '#BE2B4C', 'sliwka': '#43246A', 'pomarancz': '#DE9148', 'roz': '#FBBACB', 'brunat': '#3A1E10', 'oliwka': '#A8A83E', 'lila': '#B396E0', 'cegla': '#AE4630', 'lupek': '#5C6A8E', 'krem': '#FFF1D6', 'bordo': '#6A0826', 'brzoskwinia': '#F2A884', 'noc': '#231B44', 'malwa': '#A63C86'}
G6 = ('#B0563C', '#40308A', '#FBE6B0', '#F7AFC4', '#E8962E', '#6E0A30')                    # sześć grup kończyny: barwa mięśnia, fiolet, krem, róż, pomarańcz, bordo – różnią się odcieniem i jasnością
def mieszaj(a, b, k): x, y = ([int(h[i:i+2], 16) for i in (1, 3, 5)] for h in (a, b)); return '#%02X%02X%02X' % tuple(round(p*(1-k)+q*k) for p, q in zip(x, y))
def miesnie_nerwow(O, widok, spis, skrot, os_=0., krotko={}, grupy=None):
    """spis: {nerw (identyfikator z rejestru): (barwa, [bryły postaci], {część z obw_miesnie.npz: nazwa})}. Zwraca pola widoku: miesnieN, barwy, tlo – mięsień wygląda jak mięsień, a nerw przesuwa tylko odcień całej grupy; mięśnie dzielone między dwa nerwy mają dwie części.
    grupy: [(nazwa w legendzie, barwa, [nerwy])] – kilka małych nerwów pod jedną barwą i jedną pozycją legendy; dotknięty mięsień dalej wybiera swój własny nerw, a kolejne dotknięcia pozycji legendy przechodzą po nerwach grupy"""
    if grupy: B_ = {n: b for _, b, L in grupy for n in L}; spis = {n: (B_[n], *q[1:]) for n, q in spis.items()}
    from cialo import spis as SP; from pathlib import Path; z = np.load(Path(__file__).resolve().parent/'bryly/obw_miesnie.npz'); MN, BW, TL = {}, {}, {'miesien': 'brak'}; jest = {i for i, _ in SP(True)}; cale = {'zginacz-gleboki': 'zginacz-gleboki-palcow', 'zginacz-krotki-kciuka': 'zginacz-krotki-kciuka', 'glistowate-reki': 'glistowate-reki', 'glistowate-stopy': 'glistowate-stopy', 'przywodziciel-wielki': 'przywodziciel-wielki', 'grzebieniowy': 'grzebieniowy', 'zginacz-krotki-palucha': 'zginacz-krotki-palucha', 'dwubrzuscowy': 'dwubrzuscowy'}
    for n, (barwa, L, *cz) in spis.items():
        for m in L:
            if m not in jest: O.uw.append(f'mięśnie według nerwu: nie ma bryły {m}'); continue
            MN.setdefault(n, []).append(m); BW[m] = barwa; TL[m] = 'pelny'
        for k, nm in (cz[0] if cz else {}).items():
            i = f'{skrot}-{k}'; b = {x: z[f'{k}|{x}'] for x in 'vtna'}; b = dict(v=b['v'], t=b['t'].astype('u4'), n=b['n']/127., a=b['a']/255.); O.bryla(None, b['v'], b['t'], n=b['n'], a=b['a'], wl=z[f'{k}|wl'], bryla_=i, mat='miesien-tk', strona='L+P', czesc=True, zr='bp3d', grupa=skrot, paczka=skrot, tylko=[widok], nm=nm); O.B[i].update(n=mieszaj(MIESIEN, barwa, MOC_B), nazwa=nm, os=os_, kt=kotwice(b['v'], b['t'], b['n'])); MN.setdefault(n, []).append(i); TL[i] = 'pelny'
    return dict(miesnieN=MN, barwy=BW, tlo={**CICHO, **TL, 'kosc': 'pelny', 'lopatka': 'pelny', 'obojczyk': 'pelny', 'kosci_reki': 'pelny', 'kosci_nogi': 'pelny'}, naturalne=1, przez=.9, nic=[dict(id='m-'+L[0], n=nm, barwa=mieszaj(MIESIEN, b, .66), wybierz=L if len(L) > 1 else L[0]) for nm, b, L in grupy or [(krotko.get(n) or nazwa(n), b[0], [n]) for n, b in spis.items()]])
# ——— nerwy w podstawie czaszki (s. 170–172, 210–215, 222, 227–229, 238–242): odcinek od mózgowia przez kość. Podstawa czaszki (licz_czaszka.py) ma otwory wycięte wzdłuż tych samych punktów ———
DROGI = {'nerw-twarzowy': [(9.1, -77, 1505.8), (12.7, -78.5, 1506.9), (16.4, -80.3, 1508.2), (19.8, -82.5, 1509.6), (22.7, -85.6, 1511), (25.9, -87.6, 1511.3), (28.1, -85.8, 1510.8), (30, -84.6, 1509.4), (32.4, -81.8, 1507.2), (33.6, -79.5, 1503.5), (33.9, -78.9, 1499), (34.3, -79.6, 1494), (34.8, -80, 1489.5), (36.4, -80.6, 1485.4), (41, -80.8, 1482), (46, -85, 1480.4)],
    'nerw-przedsionkowo-slimakowy': [(8.6, -74.6, 1504), (12.5, -76.6, 1505), (17, -79.4, 1506.5), (21, -82.6, 1508)],
    'nerw-jezykowo-gardlowy': [(11.5, -72.5, 1501.5), (18, -76.5, 1500.5), (23.5, -80, 1498), (26.2, -82.5, 1493.5), (27, -83.2, 1488), (28.5, -82.5, 1484)],
    'nerw-bledny': [(11.5, -69.8, 1498.8), (18, -73, 1500), (24.5, -76.5, 1498.8), (28.3, -79.5, 1494), (28.6, -84, 1488)],
    'nerw-dodatkowy': [(6, -63, 1484), (11, -66, 1492), (17, -69.5, 1498.5), (24, -73.2, 1499.3), (29.5, -77, 1495.5), (32, -79, 1489), (33.5, -79.5, 1482)],
    'nerw-podjezykowy': [(8, -73.2, 1491.6), (12, -74.6, 1490.8), (16, -76.8, 1489), (21, -79.8, 1486.4), (25.5, -81, 1483)]}
# zatoka skalista dolna: w bruździe szczeliny skalisto-potylicznej, przez część przyśrodkową otworu szyjnego do żyły szyjnej (s. 222); tędy też licz_czaszka.py robi jej miejsce
SKALISTA_DOLNA = [(15.2, -90, 1512.6), (16, -84.8, 1509), (18.2, -81.8, 1505.2), (20.6, -81.2, 1501.6), (22.5, -82.5, 1498), (24.8, -84.9, 1493.6), (27.4, -86.7, 1489), (30.6, -86.2, 1484.4)]
def przeprowadz(q, k, z0, kosc=None):
    """początek głównej osi nerwu (do wysokości z0) zastępuje drogą z DROGI – tak nerw trafia w swój otwór, a dalej biegnie jak dotąd"""
    from nerwy import krzywa; c = q['krzywe'][0]; P = np.array(c['os'], float); i = int(np.flatnonzero(P[:, 2] < z0)[0]); D_ = np.array(DROGI[k], float); r = np.atleast_1d(np.array(c['r'], float)); c['os'] = np.round(krzywa(np.vstack([D_, P[i::3], P[-1:]]) if (len(P)-1-i) % 3 else np.vstack([D_, P[i::3]]), 1.5), 2).tolist()
    if kosc: c['kosc'] = [list(x) for x in kosc]
    return q
# ——— ciasne miejsca: otwór, kanał, rozstęp z delikatną obręczą, przez którą przechodzi nerw ———
OBRECZ, TETNICA, ZYLA = '#9A86F2', '#B4453F', '#5D6EA6'
def obrecz(p, n, R, r=None, spl=1., gora=(0, 0, 1), boki=48):
    """pierścień wokół osi n; spl – o ile węższy w drugą stronę niż wzdłuż „gora” (szczelina)"""
    n = np.asarray(n, float); n /= np.linalg.norm(n); g = np.asarray(gora, float); u = g-n*(g@n); u = u/np.linalg.norm(u) if np.linalg.norm(u) > .05 else np.cross(n, [1, 0, .01]); u /= np.linalg.norm(u); w = np.cross(n, u); r = r or .055*R+.22
    a = np.linspace(0, 2*np.pi, boki, endpoint=False); b = np.linspace(0, 2*np.pi, 12, endpoint=False); kr = u*np.cos(a)[:, None]+w*np.sin(a)[:, None]*spl; na_zew = u*np.cos(a)[:, None]*spl+w*np.sin(a)[:, None]; na_zew /= np.linalg.norm(na_zew, axis=1)[:, None]
    v = (np.asarray(p, float)+kr*R)[:, None]+r*(na_zew[:, None]*np.cos(b)[None, :, None]+n*np.sin(b)[None, :, None]); nn = na_zew[:, None]*np.cos(b)[None, :, None]+n*np.sin(b)[None, :, None]; i, j = np.meshgrid(np.arange(boki), np.arange(12), indexing='ij'); q = lambda i, j: (i % boki)*12+j % 12
    t = np.concatenate([np.c_[q(i, j).ravel(), q(i+1, j).ravel(), q(i+1, j+1).ravel()], np.c_[q(i, j).ravel(), q(i+1, j+1).ravel(), q(i, j+1).ravel()]]); v, nn = v.reshape(-1, 3), nn.reshape(-1, 3); f = v[t]; zw = np.einsum('ij,ij->i', np.cross(f[:, 1]-f[:, 0], f[:, 2]-f[:, 0]), nn[t[:, 0]]) < 0; t[zw] = t[zw][:, ::-1]; return dict(v=v, n=nn, t=t)
def naczynie_w(O, widok, skrot, id, nm, zyla=False, a=0., b=1., cz=0, bok='L', r=None, P=None):
    """naczynie, które przechodzi tędy razem z nerwem: rura wzdłuż osi naczynia ze zbioru wspólnego"""
    from cialo import os_naczynia; from _bryly_wspolne import rura; from nerwy import krzywa
    if P is None: P, q = os_naczynia(id, cz, bok); P = np.asarray(P, float); m = slice(int(a*(len(P)-1)), int(b*(len(P)-1))+1); q = np.broadcast_to(np.asarray(q, float), (len(P),))[m]; P = P[m]; q = q if r is None else np.full(len(P), r)
    else: P = krzywa(P, 1.5); q = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r))
    w = rura(P, q); v, t = w[0], w[1]; i = f'{skrot}-{id}'+(f'-{cz}' if cz else '')
    O.bryla(None, v, t, bryla_=i, mat='tkanka', barwa=ZYLA if zyla else TETNICA, strona='L+P', czesc=True, zr='wlasne', grupa=skrot, paczka=skrot, tylko=[widok], cichy=1); O.B[i].update(n=ZYLA if zyla else TETNICA, nazwa=nm, os=0.); return i
def tasma(O, widoki, skrot, id, nm, P, r, barwa='#E4DACB', strona='L+P'):
    """więzadło albo pasmo opony: spłaszczona rura przez punkty P; r – [(połowa grubości, połowa szerokości), …]"""
    from _bryly_wspolne import rura; from nerwy import krzywa; Q = krzywa(P, 1.5); r = np.asarray(r, float); u = np.linspace(0, 1, len(Q)); R = np.stack([np.interp(u, np.linspace(0, 1, len(r)), r[:, k]) for k in (0, 1)], 1); w = rura(Q, R); i = f'{skrot}-{id}'
    O.bryla(None, w[0], w[1], bryla_=i, mat='tkanka', barwa=barwa, strona=strona, czesc=True, zr='wlasne', grupa=skrot, paczka=skrot, tylko=list(widoki), cichy=1); O.B[i].update(n=barwa, nazwa=nm, os=0. if strona == 'L+P' else None); return i
def przejscia(O, widok, skrot, M, naczynia=(), **kw):
    """M: [(węzeł, nazwa w nici, nazwa miejsca, punkt, promień, kierunek nerwu, kadr {cel, szer, wys, az, el}, dodatki: od, spl, gora, wl – miejsce już jest w innej okolicy)]. Zwraca (nić, kadry, pola tła)"""
    NC, KD, N = [], {}, {}
    for w, n, pl, p, R, k, kd, *d in M:
        d = d[0] if d else {}; b = obrecz(p, k, R, spl=d.get('spl', 1.), gora=d.get('gora', (0, 0, 1))); i = f'{skrot}-{slug(pl)}'; O.bryla(None, b['v'], b['t'], n=b['n'], bryla_=i, mat='tkanka', barwa=OBRECZ, strona=d.get('str', 'L+P'), czesc=True, zr='wlasne', grupa=skrot, paczka=skrot, tylko=[widok]); O.B[i].update(os=0., n=OBRECZ, nazwa=pl)
        if not d.get('jest'): q = O.miejsce(pl, p, prom=R, poziom=2, strona=d.get('str', 'L+P'), od=d.get('od', [None])[0], s_=d.get('s'), widok=d.get('widok') or ([kd['az'], kd['el']] if kd else None)); q['bryly'] = [i]; q['od'] = [dict(id=slug(x)) for x in d.get('od', []) if x]
        else: c = O.pola_ciecia = getattr(O, 'pola_ciecia', {}); c.setdefault(slug(pl), [pl, []])[1].append(i)
        if kd: NC.append(dict(id=w, n=n)); KD[w] = kd
    for x in naczynia: naczynie_w(O, widok, skrot, *x[:2], **(x[2] if len(x) > 2 else {}))
    return NC, KD
