"""Wspólne dla czterech okolic międzymózgowia: dokładniejszy podział wolumenu mózgowia. Etykiety dochodzą tylko w pamięci tego procesu; plik wolumenu i cudze okolice zostają bez zmian.

    import _miedzymozgowie as W; W.podziel()          # przed pierwszym O.z_mozgowia / O.przekroj

Po tym wywołaniu nazwy z ETYKIETY niżej działają wszędzie tam, gdzie zwykłe etykiety: O.z_mozgowia, O.przekroj(pola=…), M.srodek, M.maska. Podział według opisu i rycin 173–177 (t. IV, s. 272–282) i 180–182 (s. 288–291)."""
import hashlib
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
import mozgowie as M

WZG = ('thalamus', 'anterior nuclear complex of thalamus', 'lateral dorsal nucleus of thalamus', 'mediodorsal nucleus of thalamus', 'lateral posterior nucleus of thalamus', 'pulvinar of thalamus', 'ventral anterior nucleus of thalamus', 'ventral lateral nucleus of thalamus', 'ventral posterior lateral nucleus', 'ventral posterior medial nucleus', 'centromedian nucleus of thalamus', 'parafascicular nucleus of thalamus')
ETYKIETY = ['blaszka rdzenna wewnętrzna wzgórza', 'blaszka rdzenna zewnętrzna wzgórza', 'jądro siatkowate wzgórza', 'warstwa obwodowa wzgórza', 'jądro przednio-grzbietowe', 'jądro przednio-brzuszne', 'jądro poduszki dolne', 'jądro poduszki boczne', 'jądro poduszki przednie', 'jądro poduszki przyśrodkowe', 'jądro łukowate dodatkowe', 'pęczek wzgórzowy', 'pęczek soczewkowy', 'pole H Forela']


def _pudelko():
    m = M.maska('wzgórze', 'zona incerta', 'subthalamic nucleus', 'red nucleus'); q = np.argwhere(m); lo = np.maximum(q.min(0)-14, 0); hi = np.minimum(q.max(0)+15, m.shape); return tuple(slice(a, b) for a, b in zip(lo, hi)), lo


def podziel():
    w = M._w()
    if w.get('mm'): return
    nr = max(int(k) for k in w['n'])+1; E0 = w['E']; E = E0.copy(); P, lo = _pudelko(); e = E0[P]; n = {}; H = M.OCZKO
    def etyk(nazwa): k = nr+len(n); assert k < 255; n[nazwa] = k; return k
    [etyk(x) for x in ETYKIETY]
    m = lambda *a: np.isin(e, M.numery(*a)); lustro = lambda f, a, **k: f(np.concatenate([a[1:][::-1], a]) if lo[0] == 0 else a, **k)[-a.shape[0]:]          # przy linii środkowej liczymy razem z odbiciem
    odl = lambda a: lustro(nd.distance_transform_edt, ~a)*H; g = lambda a, s: lustro(nd.gaussian_filter, a.astype('f4'), sigma=s)
    ix = np.indices(e.shape); x, y, z = (ix[k]*H+(lo[k]*H+M.POCZ[k]-M.AC[k]) for k in range(3)); nowe = e.copy()
    cale = m(*WZG); A, S = m(WZG[1]), m(WZG[3]); L = m(WZG[2], *WZG[4:10], 'mammillothalamic tract') & (z > 0); C = m(*WZG[10:]); G = dict(A=A, S=S, L=L, C=C); D = {k: odl(g(v, 1.) > .5) for k, v in G.items()}

    # jądra przednie: jądro przednio-grzbietowe to cienka blaszka po stronie przyśrodkowo-górnej przednio-brzusznego (ryc. 175)
    a = np.stack([x[A], y[A], z[A]], 1); c = a.mean(0); u = (x-c[0])*-.80+(z-c[2])*.60; prog = np.quantile(u[A], .70); ad = A & (g(A & (u > prog), 1.4) > .5*np.maximum(g(A, 1.4), 1e-3)); nowe[A] = n['jądro przednio-brzuszne']; nowe[ad] = n['jądro przednio-grzbietowe']
    # poduszka na cztery jądra (ryc. 177): przyśrodkowe największe, boczne u góry z boku, dolne między ciałami kolankowatymi, przednie u góry z przodu
    U = m('pulvinar of thalamus'); q = np.stack([x[U], y[U], z[U]], 1); c = q.mean(0); s = q.std(0); X, Y, Z = (x-c[0])/s[0], (y-c[1])/s[1], (z-c[2])/s[2]; F = {'jądro poduszki dolne': -1.25*Z+.25*X-.95, 'jądro poduszki boczne': 1.05*X+.35*Z-.80, 'jądro poduszki przednie': 1.0*Y+1.15*Z-1.45, 'jądro poduszki przyśrodkowe': 0*X}; k = np.argmax(np.stack(list(F.values())), 0)
    for i, nz in enumerate(F): nowe[U & (k == i)] = n[nz]
    # najbardziej przyśrodkowa część jądra brzusznego tylno-przyśrodkowego
    V = m('ventral posterior medial nucleus'); r = x-.35*z; nowe[V & (r < np.quantile(r[V], .30))] = n['jądro łukowate dodatkowe']

    # blaszka rdzenna wewnętrzna: tam, gdzie stykają się dwie grupy jąder (przednie, przyśrodkowe, boczne, śródblaszkowe) – u góry z przodu obejmuje jądra przednie, dołem pośrodku jądro środkowo-pośrodkowe, z tyłu zagina się przed poduszką
    Q = np.sort(np.stack([D['A'], D['S'], D['L'], D['C']]), 0); wew = cale & (Q[1]-Q[0] < .85) & (Q[1] < 1.5) & (x > 1.6)
    wew &= g(wew, 1.) > .30; O, ile = nd.label(wew, np.ones((3, 3, 3))); wew = np.isin(O, 1+np.nonzero(np.bincount(O.ravel())[1:] > 400)[0]); nowe[wew] = n['blaszka rdzenna wewnętrzna wzgórza']
    # od boku i od przodu: blaszka rdzenna zewnętrzna, a na niej łuska jądra siatkowatego, dalej już torebka wewnętrzna
    tor = m('odnoga tylna torebki wewnętrznej', 'kolano torebki wewnętrznej', 'część nadsoczewkowa torebki wewnętrznej', 'część zasoczewkowa torebki wewnętrznej', 'odnoga przednia torebki wewnętrznej'); rdz = g(L | A | S | C, 1.3) > .5; d = odl(rdz); bok = (odl(tor) < 3.2) & (g(tor, 5.) > .13) & (z > -7.5)
    wolne = m('thalamus', 'white matter of forebrain', 'optic radiation') | tor; ze = bok & wolne & ~rdz & (d <= 1.1) & ~wew; si = bok & (wolne | ze) & ~rdz & (d > 1.1) & (d <= 2.6) & ~wew; si = g(si, .9) > .42; si &= wolne & ~rdz & (d > .8); ze &= ~si; nowe[ze] = n['blaszka rdzenna zewnętrzna wzgórza']; nowe[si] = n['jądro siatkowate wzgórza']
    # warstwa obwodowa: biała powłoka powierzchni górnej, pod dnem komory bocznej
    dw, iw = nd.distance_transform_edt(~(g(cale, 1.4) > .5), return_indices=True); dw = dw*H; gora = (ix[2]-iw[2] > .45*np.maximum(dw/H, 1)) & (dw > 0) & (dw <= 1.15) & (z > 8) & (x > 1.5); obw = gora & ~m('komora boczna', 'body of caudate', 'head of caudate', 'tail of caudate', 'third ventricle') & ~si; obw = (g(obw, 1.6) > .22) & gora & ~si; nowe[obw] = n['warstwa obwodowa wzgórza']

    # niskowzgórze (ryc. 173, 182): nad warstwą niepewną pęczek wzgórzowy (pole H₁), pod nią pęczek soczewkowy (H₂), przyśrodkowo pole H
    ZI, NS, JC = m('zona incerta'), m('subthalamic nucleus'), m('red nucleus'); luz = m('thalamus', 'white matter of forebrain', 'odnoga tylna torebki wewnętrznej', 'midbrain tegmentum', 'hypothalamus'); dz, iz = nd.distance_transform_edt(~ZI, return_indices=True); dz = dz*H; nad = ix[2]-iz[2] > .25*np.maximum(dz/H, 1); pod = ix[2]-iz[2] < -.25*np.maximum(dz/H, 1)
    h1 = luz & (dz <= 1.6) & nad & ~si; h2 = luz & (dz <= 1.7) & pod & (y > -21); dc, dn, dzi = odl(JC), odl(NS), dz; pH = luz & ~h1 & ~h2 & (y > -21) & (y < -9) & (z > -8.5) & (z < -.5) & (x > 3.2) & (x < 10.5) & (dn < 5) & (dzi < 6.5) & (dc < 6); pH = (g(pH, 1.2) > .5) & luz
    nowe[pH] = n['pole H Forela']; nowe[h1] = n['pęczek wzgórzowy']; nowe[h2] = n['pęczek soczewkowy']
    E[P] = nowe; w['E'] = E
    for nz, k_ in n.items(): w['n'][str(k_)] = dict(en=nz, pl=nz, la='', mm3=int((nowe == k_).sum()*H**3*2))
    w['mm'] = 1; M._numery.cache_clear(); stary = M.ZBIORY['wzgórze']; WN = set(ETYKIETY)-{'warstwa obwodowa wzgórza', 'pęczek wzgórzowy', 'pęczek soczewkowy', 'pole H Forela'}; M.ZBIORY['wzgórze'] = lambda t: stary(t) or t in WN
    import mozgowie_tkanka as MT; EN = {'jądro brzuszne przednie': 'ventral anterior nucleus of thalamus', 'jądro brzuszne pośrednie': 'ventral lateral nucleus of thalamus', 'jądro brzuszne tylno-boczne': 'ventral posterior lateral nucleus', 'jądro brzuszne tylno-przyśrodkowe': 'ventral posterior medial nucleus', 'jądro boczne tylne': 'lateral posterior nucleus of thalamus', 'jądro boczne grzbietowe': 'lateral dorsal nucleus of thalamus', 'jądra pośrodkowe wzgórza': 'midline nuclear complex'}
    st_ = dict(MT.TKANKI); MT.TKANKI.clear(); MT.TKANKI.update({k: (a, b, [EN.get(k, k)]) for k, (a, b, e) in st_.items() if not e and (k in EN or k in n)}); MT.TKANKI.update({k: v for k, v in st_.items() if k not in MT.TKANKI})                 # na przekroju każde jądro wzgórza ma swoją jasność
    M.PAMIEC = M.PAMIEC/f'mm-{hashlib.sha1(Path(__file__).read_bytes().split(b'def przyt'+b'nij(')[0]).hexdigest()[:10]}'          # osobna pamięć policzonych siatek: te same nazwy znaczą tu coś innego niż w cudzych okolicach


def wlokna(*a, **k): return M._zamek(('wlokna', a, tuple(sorted(k.items()))), lambda: _wlokna(*a, **k))
def _wlokna(jadra, przez, kora, ile, r=(.5, .22), rng=3, bliskosc=2.2, wysuw=1.5, unikaj=('komora boczna', 'third ventricle', 'jądro ogoniaste', 'skorupa', 'gałka blada', 'hipokamp', 'ciało migdałowate', 'claustrum', 'corpus callosum')):
    """wiązka osobnych włókien: z jądra (etykiety) przez wskazaną część torebki wewnętrznej do istoty białej tuż pod korą podanych zakrętów. Włókna rozchodzą się wachlarzem i omijają komory oraz jądra podstawne. Zwraca osie dla M.rury"""
    los = np.random.default_rng(rng); H = M.OCZKO; mm = lambda i: i*H+M.POCZ-M.AC; E = M._w()['E']; J, T = M.maska(*jadra), M.maska(*przez); B = M.maska('white matter of forebrain', 'wieniec promienisty', 'optic radiation', 'część nadsoczewkowa torebki wewnętrznej', 'część podsoczewkowa torebki wewnętrznej', 'część zasoczewkowa torebki wewnętrznej', 'torebka ostatnia')
    K = M.maska(*kora); cel = np.argwhere(B & (nd.distance_transform_edt(~K) < bliskosc/H)); cel = cel[los.permutation(len(cel))[:6000]]; W = [cel[0]]; d = np.linalg.norm(cel-W[0], axis=1)
    for _ in range(ile-1): W.append(cel[np.argmax(d*los.uniform(.8, 1., len(d)))]); d = np.minimum(d, np.linalg.norm(cel-W[-1], axis=1))                 # równomiernie po całym polu kory
    zle = nd.gaussian_filter(M.maska(*unikaj).astype('f4'), 1.); od = nd.distance_transform_edt(zle < .5).astype('f4')-nd.distance_transform_edt(zle >= .5).astype('f4'); od = nd.gaussian_filter(od, 1.5); gr = np.stack(np.gradient(od)); pr = lambda A, P: nd.map_coordinates(A, P.T, order=1, mode='nearest')
    t_, j_ = np.argwhere(T), np.argwhere(J); W_ = []; sj = j_.mean(0)
    for c in W:
        k = np.linalg.norm(t_-c, axis=1)+1.1*np.linalg.norm(t_-sj, axis=1)+los.uniform(0, 9, len(t_)); b = t_[np.argmin(k)]; s = j_[np.argmin(np.linalg.norm(j_-b, axis=1)+los.uniform(0, 5, len(j_)))]
        P = np.concatenate([np.linspace(s, b, 8)[:-1], np.linspace(b, c, 18)]).astype(float)
        for i in range(90):
            Q = P.copy(); Q[1:-1] = P[1:-1]*.4+(P[:-2]+P[2:])*.3; v = pr(od, Q); w = np.stack([pr(gr[a], Q) for a in range(3)], 1); w /= np.maximum(np.linalg.norm(w, axis=1), 1e-3)[:, None]; pcha = np.clip(v+wysuw/H, 0, 3)[:, None]*-.35; pcha[:7] = 0; Q += w*pcha; Q[0], Q[-1] = P[0], P[-1]; Q[7] = b*.6+Q[7]*.4; P = Q
        P = nd.gaussian_filter1d(np.concatenate([np.repeat(P[:1], 6, 0), P, 2*P[-1]-P[-7:-1][::-1]]), 1.7, axis=0)[6:-6]; P[:, 0] = np.maximum(P[:, 0], 1.2); W_.append((M.do_ciala(mm(P)), np.linspace(r[0], r[1], 9)))
    return W_
def peczki(os_, ile, rozstaw=(.9, .9), r=(.42, .34), rng=5):
    """kilka równoległych włókien wzdłuż jednej osi (punkty w układzie mózgowia), lekko rozsuniętych: pęczki niskowzgórza"""
    los = np.random.default_rng(rng); P = np.array(os_, float); W = []
    for i in range(ile): a = 2*np.pi*i*.618; q = np.sqrt((i+.5)/ile); o = np.array([0, np.cos(a)*q*rozstaw[0], np.sin(a)*q*rozstaw[1]]); W.append((M.do_ciala(P+o+los.normal(0, .12, P.shape)), np.linspace(r[0], r[1], 5)))
    return W
def przytnij(v, t, f, n=None, odsun=0.):
    """część siatki, na której f > 0 (f – liczba w każdym wierzchołku), z gładkim brzegiem; odsun – o ile mm podnieść ją nad powierzchnię, gdy leży na innej bryle"""
    n = M.normalne(v, t) if n is None else np.asarray(n, float); V, N, T, K = [np.asarray(v, float)], [n], [], {}; ile = [len(v)]; f = np.asarray(f, float); f = np.where(np.abs(f) < 1e-6, 1e-6, f)
    def srodek_(a, b):
        k = (min(a, b), max(a, b))
        if k not in K: a, b = k; u = f[a]/(f[a]-f[b]); V.append((V[0][a]*(1-u)+V[0][b]*u)[None]); N.append((n[a]*(1-u)+n[b]*u)[None]); K[k] = ile[0]; ile[0] += 1
        return K[k]
    for a, b, c in np.asarray(t):
        s = [f[a] > 0, f[b] > 0, f[c] > 0]; m = sum(s)
        if m == 3: T.append((a, b, c))
        elif m:
            while s != ([True, False, False] if m == 1 else [True, True, False]): a, b, c = b, c, a; s = s[1:]+s[:1]
            if m == 1: T.append((a, srodek_(a, b), srodek_(a, c)))
            else: p, q = srodek_(b, c), srodek_(a, c); T += [(a, b, p), (a, p, q)]
    V, N, T = np.concatenate(V), np.concatenate(N), np.array(T); N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]; uz = np.unique(T); m = np.zeros(len(V), 'i8'); m[uz] = np.arange(len(uz)); return V[uz]+N[uz]*odsun, m[T], N[uz]
def pole_kory(bryly, warunek, odsun=.18):
    """łata na powierzchni zakrętów wspólnej podstawy: tam, gdzie warunek(punkty) > 0; pole kory, które nie pokrywa się z granicami zakrętów"""
    from nerwy import wczytaj_bryly; B = wczytaj_bryly('mozgowie_podstawa', pelne=True); W = []; o = 0
    for b in bryly: v, t, n = przytnij(B[b]['v'], B[b]['t'], warunek(np.asarray(B[b]['v'], float)), B[b]['n'], odsun); W.append((v, t+o, n)); o += len(v)
    return tuple(np.concatenate(x) for x in zip(*W))
def bruzda(a, b, kier, na_wierzchu, ile=12):
    """oś bruzdy między dwoma zakrętami podstawy: punkty na powierzchni półkuli po kolei w kierunku kier; na_wierzchu(punkty) – liczba największa na powierzchni"""
    from nerwy import wczytaj_bryly; from scipy.spatial import cKDTree; B = wczytaj_bryly('mozgowie_podstawa', pelne=True); p, q = B[a]['v'], B[b]['v']; d, i = cKDTree(q).query(p); P = ((p+q[i])/2)[d < 1.2]; u, s = P@np.array(kier, float), na_wierzchu(P); g = np.linspace(u.min(), u.max(), ile+1)
    return np.array([P[j][np.argmax(s[j])] for x, y in zip(g[:-1], g[1:]) if len(j := np.nonzero((u >= x) & (u <= y))[0])])
def lupina(v, t, n, grub):
    """zamknięta łupina o danej grubości z kawałka powierzchni – np. jedna powierzchnia wzgórza, którą można odsunąć"""
    v, n, t = np.asarray(v, float), np.asarray(n, float), np.asarray(t); k = len(v); e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); s = {(a, b) for a, b in e.tolist()}; br = np.array([q for q in e.tolist() if (q[1], q[0]) not in s]); V = np.concatenate([v, v-n*grub]); a, b = br[:, 0], br[:, 1]
    T = np.concatenate([t, t[:, ::-1]+k, np.stack([a, a+k, b], 1), np.stack([b, a+k, b+k], 1)]); return V, T, M.normalne(V, T)*.25+np.concatenate([n, -n])*.75
def linia(etykieta, wybor, ile=14, z_od=-99.):
    """linia przez etykietę wolumenu od przodu do tyłu: na kolejnych poziomach y jeden punkt wskazany przez wybor(punkty) – brzeg blaszki, oś prążka"""
    q = np.argwhere(M.maska(etykieta))*M.OCZKO+M.POCZ-M.AC; q = q[q[:, 2] > z_od]; g = np.linspace(q[:, 1].max()-.6, q[:, 1].min()+.6, ile); return M.do_ciala(np.array([wybor(q[np.abs(q[:, 1]-y) < .8]) for y in g if (np.abs(q[:, 1]-y) < .8).any()]))
def bulka(c, r, os_=(0, 1, 0), nier=.07, rng=1, poziom=3):
    """małe jądro: elipsoida o środku c (układ ciała, lewa strona) i półosiach r = (w bok, wzdłuż os_, w górę), z lekko nierówną powierzchnią. os_ – kierunek długiej osi. Dla jąder, których nie ma w wolumenie: położenie i wymiary według opisu i ryciny"""
    import trimesh; los = np.random.default_rng(rng); m = trimesh.creation.icosphere(subdivisions=poziom); v = np.asarray(m.vertices, float); k = los.normal(0, 2.1, (5, 3)); f = los.uniform(0, 6.28, 5); s = 1+nier*np.sin(v@k.T+f).sum(1)/2.2; a = np.array(os_, float); a /= np.linalg.norm(a); b = np.cross(a, [0, 0, 1.]); b /= np.linalg.norm(b); b *= np.sign(b[0]) or 1; g = np.cross(a, b); g *= np.sign(g[2]) or 1
    P = (v*s[:, None]*np.array(r, float))@np.stack([b, a, g])+np.array(c, float); t = np.asarray(m.faces); t = t[:, ::-1] if np.einsum('ij,ij->i', P[t[:, 0]]-c, np.cross(P[t[:, 1]]-c, P[t[:, 2]]-c)).sum() < 0 else t; return P, t, M.normalne(P, t)
def zlacz(*L): o = np.cumsum([0]+[len(q[0]) for q in L]); return np.concatenate([q[0] for q in L]), np.concatenate([q[1]+k for q, k in zip(L, o)]), np.concatenate([q[2] for q in L])
def pierscien(c, rx, ry, dziura, grub=.5, n=48, falda=0.):
    """płaska błona z otworem (przepona siodła), zamknięta; falda – o ile mm brzeg leży wyżej niż środek"""
    a = np.linspace(0, 2*np.pi, n, endpoint=False); u = np.array([[np.cos(a), np.sin(a)]]).transpose(0, 2, 1)[0]; K = 5; W = []
    for s in (1, -1):
        for k in range(K): q = k/(K-1); R = np.stack([dziura+(rx-dziura)*q, dziura+(ry-dziura)*q]); W.append(np.column_stack([u*R, np.full(n, s*grub/2+falda*q*q)]))
    v = np.concatenate(W)+np.array(c, float); I = lambda k, i: k*n+i % n; T = []
    for i in range(n):
        for k in range(K-1): p, q, r, s = I(k, i), I(k+1, i), I(k+1, i+1), I(k, i+1); T += [(p, q, r), (p, r, s)]; p, q, r, s = (x+K*n for x in (p, q, r, s)); T += [(p, r, q), (p, s, r)]
        for k in (0, K-1): p, q, r, s = I(k, i), I(k, i+1), I(k+K, i+1), I(k+K, i); T += [(p, q, r), (p, r, s)] if k == 0 else [(p, r, q), (p, s, r)]
    T = np.array(T); T = T[:, ::-1] if np.einsum('ij,ij->i', v[T[:, 0]], np.cross(v[T[:, 1]], v[T[:, 2]])).sum() < 0 else T; return v, T, M.normalne(v, T)
