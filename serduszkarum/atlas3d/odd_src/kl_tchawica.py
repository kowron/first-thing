"""Bryły tchawicy i oskrzeli głównych (przekrój podkowy z płaską ścianą tylną) oraz drobne bryły: węzły chłonne, więzadło płucne, grono."""
from kl_rury import *
def ramka(P):
    """osie lokalne wzdłuż krzywej: t (styczna), b (ku przodowi), n (w bok)"""
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; f = np.array([0, -1., 0]); B = f-T*(T@f)[:, None]; B /= np.linalg.norm(B, axis=1)[:, None]; return T, B, np.cross(T, B)
def podkowa(P, r, a0=128, a1=None, m=26, splaszcz=.62):
    """promienie przekroju: kąt liczony od przodu; |a| < a0 – łuk, dalej płaska ściana tylna. Zwraca (punkty [n,m,3], czy_tył[m])"""
    A = np.radians(np.linspace(-a0, a0, m)) if a1 is None else np.radians(np.linspace(a0, 360-a0, m)); T, B, N = ramka(P); k = np.cos(np.radians(a0)); c, s = np.cos(A), np.sin(A)
    rr = np.ones(m) if a1 is None else np.minimum(1, (abs(k)-.06*np.cos(np.linspace(-np.pi/2, np.pi/2, m)))/np.maximum(np.abs(c), 1e-6)); r = np.broadcast_to(r, len(P))
    return P[:, None]+r[:, None, None]*rr[None, :, None]*(c[None, :, None]*B[:, None]+s[None, :, None]*N[:, None])
def plyta(U, V):
    """zamknięta płyta między powierzchnią zewnętrzną U i wewnętrzną V (te same siatki n×m)"""
    n, m = U.shape[:2]; v = np.concatenate([U.reshape(-1, 3), V.reshape(-1, 3)]); I = np.arange(n*m).reshape(n, m); q = n*m; F = []
    a, b, c, d = I[:-1, :-1].ravel(), I[1:, :-1].ravel(), I[1:, 1:].ravel(), I[:-1, 1:].ravel(); F += [np.c_[a, b, c], np.c_[a, c, d], np.c_[a, c, b]+q, np.c_[a, d, c]+q]
    br = np.r_[I[0, :], I[1:, -1], I[-1, -2::-1], I[-2:0:-1, 0]]; x, y = br, np.roll(br, -1); F += [np.c_[x, y, y+q], np.c_[x, y+q, x+q]]; t = np.concatenate(F)
    from siatki import objetosc
    if objetosc(v-v.mean(0), t) < 0: t = t[:, ::-1]
    return v, t
def lacz(L):
    V, T, q = [], [], 0
    for v, t in L: V.append(v); T.append(t+q); q += len(v)
    return np.concatenate(V), np.concatenate(T)
def odcinek(P, r, a, b, krok): Q, rr = tnij(P, np.broadcast_to(r, len(P)).astype(float), a, b); n = max(2, int(round(dl(Q)[-1]/krok))+1); l = dl(Q); q = np.linspace(0, l[-1], n); return np.stack([np.interp(q, l, Q[:, k]) for k in range(3)], 1), np.interp(q, l, rr)
def pierscienie(P, r, ile, od=0., do=1., wys=.62, gr=1.5, a0=128, m=17, pierwszy=None):
    """podkowiaste chrząstki: zaokrąglone brzegi, zwężone końce"""
    L = []; ds = (do-od)/ile
    for i in range(ile):
        c = od+(i+.5)*ds; h = ds*wys/2*(1+.10*np.sin(i*2.3)); A = a0*(1+.03*np.sin(i*1.7)); Q, rr = odcinek(P, r, max(od, c-h), min(do, c+h), dl(P)[-1]*2*h/3); n = len(Q); w = np.sin(np.linspace(0.18, np.pi-.18, n))**.45
        U = podkowa(Q, rr+gr*w, A, m=m); V = podkowa(Q, rr-.15, A, m=m); L.append(plyta(U, V))
    return lacz(L)
def rurka(P, r, boki=10):
    v, t = rura(P, r, boki); n = len(v); v = np.vstack([v, P[:1], P[-1:]]); k = boki; e = n-k; a = np.arange(k); b = (a+1) % k; t = np.vstack([t, np.c_[b, a, np.full(k, n)], np.c_[e+a, e+b, np.full(k, n+1)]]); return v.astype(float), t.astype('i8')
def elipsoida(c, a, kier=(0, 0, 1), n=1):
    import trimesh; m = trimesh.creation.icosphere(subdivisions=n); k = np.array(kier, float); k /= np.linalg.norm(k); x = np.cross(k, [.3, .8, .2]); x /= np.linalg.norm(x); y = np.cross(k, x); return np.array(c, float)+m.vertices@np.diag(a)@np.stack([x, y, k]), np.array(m.faces, 'i8')
CZOL_T = [0, .986, .1676, -134.4]      # cięcie czołowe przez całe światło tchawicy (oś idzie w dół i ku tyłowi) i oba oskrzela główne
def swiatlo_tch(R):
    """jedna zamknięta bryła światła tchawicy i początku oskrzeli (powietrze w przekrojach; płaska ściana tylna)"""
    from siatki import Siatka3, gmin, wygladz; from scipy.spatial import cKDTree; from scipy.ndimage import gaussian_filter as gf
    S = Siatka3((-62, -116, 1232), (74, -56, 1402), 1.); X = S.punkty(); q = X.reshape(-1, 3); F = np.full(len(q), 50.)
    for i, o in (('o-tchawica', 1.3), ('o-oskrzele-glowne-prawe', 1.7), ('o-oskrzele-glowne-lewe', 1.7), ('o-op-gorne-prawe', 1.2), ('o-op-dolne-prawe', 1.5), ('o-op-gorne-lewe', 1.3), ('o-op-dolne-lewe', 1.3)):
        c = next(c for c in R.L if c['i'] == i and c['cz'] == 0); P, r = c['P'], c['r']; l = dl(P); u = np.linspace(0, l[-1], int(l[-1]/.6)+2); K = np.stack([np.interp(u, l, P[:, k]) for k in range(3)], 1); rr = np.interp(u, l, r); T, B, N = ramka(K); d, j = cKDTree(K).query(q); e = q-K[j]; w_ = rr[j]-o; f = np.maximum(d-w_, -(e*B[j]).sum(1)-.64*w_); kon = np.where(j == 0, -(e*T[0]).sum(1), np.where(j == len(K)-1, (e*T[-1]).sum(1), -9.)); F = gmin(F, np.maximum(f, kon), 1.2)
    F = gf(F.reshape(S.k).astype('f4'), .6); v, t = S.pow(F); return wygladz(v, t, .6), t
def tchawica(R):
    """id obiektu -> dict(v, t, i, s, bar, …)"""
    W = {}; P, r = next((c['P'], c['r']) for c in R.L if c['i'] == 'o-tchawica'); r = r+.5
    def d(ob, vt, i, bar, s='S', **k): W[ob, s] = dict(v=np.asarray(vt[0], float), t=np.asarray(vt[1], 'i8'), i=i, s=s, bar=bar, **k)
    pas = lambda a, b, dr, gr, krok=3., a0=128, m=22, tyl=False: (lambda Q, q: plyta(podkowa(Q, q+dr+gr, a0, 1 if tyl else None, m), podkowa(Q, q+dr, a0, 1 if tyl else None, m)))(*odcinek(P, r, a, b, krok))
    d('o-chrzastki-tchawicze', pierscienie(P, r, 18, .015, .975), 'o-chrzastki-tchawicze', 'chrzastka', p=2, widok=[25, 5])
    d('o-wiezadla-obraczkowe', pas(.0, .985, -.1, .75, 5.5, 128, 18), 'o-wiezadla-obraczkowe', 'wiezadlo', p=2, widok=[25, 5])
    d('o-sciana-bloniasta', pas(.0, .985, -.2, .9, 3., 128, 10, True), 'o-sciana-bloniasta', 'blona', p=2, widok=[180, 5])
    L = []
    for u in np.linspace(.03, .96, 28): Q, q = odcinek(P, r, u, u+.017, 1.); L.append(plyta(podkowa(Q, q-.35, 124, 1, 8), podkowa(Q, q-1.25, 124, 1, 8)))
    d('o-miesien-tchawiczy', lacz(L), 'o-miesien-tchawiczy', 'miesien', p=3, widok=[180, 5], sc=dict(szklo=['o-sciana-bloniasta', 'o-gruczoly-tchawicze', 'przelyk']))
    def cala(a, b, dr, gr, krok=5.5): Q, q = odcinek(P, r, a, b, krok); k = [np.concatenate([podkowa(Q, q+x, 128, None, 18), podkowa(Q, q+x, 128, 1, 8)[:, 1:]], 1) for x in (dr+gr, dr)]; return plyta(*k)
    d('o-blona-sluzowa-tchawicy', cala(.0, .985, -1.9, .5, 5.5), 'o-blona-sluzowa-tchawicy', 'sluzowka', p=4, widok=[20, 12], sc=dict(tnij=CZOL_T, widok=[16, 10], ukryj=['o-miesien-tchawiczy', 'o-gruczoly-tchawicze']))
    d('o-blona-wloknista-tchawicy', cala(.42, .66, 1.7, .35), 'o-blona-wloknista-tchawicy', 'blona', p=4, lt=1, widok=[25, 5]); d('o-blona-zewnetrzna-tchawicy', cala(.66, .9, 2.3, .5), 'o-blona-zewnetrzna-tchawicy', 'blona', p=4, lt=1, widok=[25, 5])
    rng = np.random.default_rng(4); L = []
    for u in np.linspace(.04, .95, 30):
        Q, q = odcinek(P, r, u, u+.01, 1.); G = podkowa(Q, q+.9, 128, 1, 9)[0]
        for j in rng.choice(np.arange(1, 8), 2, False): L.append(elipsoida(G[j]+rng.normal(0, .4, 3), (.55, .55, .8), n=0))
    d('o-gruczoly-tchawicze', lacz(L), 'o-gruczoly-tchawicze', 'obszar', p=4, lt=1, widok=[180, 5])
    zw = float(np.interp(-1325, -P[:, 2], dl(P)/dl(P)[-1])); d('o-czesc-szyjna', cala(.0, zw, 2.0, .3), 'o-czesc-szyjna', 'obszar', p=2, lt=1, widok=[20, 5]); d('o-czesc-piersiowa', cala(zw, .985, 2.0, .3), 'o-czesc-piersiowa', 'obszar', p=2, lt=1, widok=[20, 5])
    G = []
    for i, st, ile, do in (('o-oskrzele-glowne-prawe', 'P', 5, 1.), ('o-oskrzele-glowne-lewe', 'L', 11, 1.)):
        Q, q = next((c['P'], c['r']) for c in R.L if c['i'] == i); a = (12. if st == 'P' else 13.5)/dl(Q)[-1]; q = q+.3; d(i+'-chrzastki', pierscienie(Q, q, ile, a, .97, .6, 1.2, 128, 13), i, 'chrzastka', st, p=2, widok=[0, 5])
        X, x = odcinek(Q, q, .0, min(.55, a+.12), 4.); G.append(plyta(np.concatenate([podkowa(X, x+1.9, 128, None, 18), podkowa(X, x+1.9, 128, 1, 8)[:, 1:]], 1), np.concatenate([podkowa(X, x+1.6, 128, None, 18), podkowa(X, x+1.6, 128, 1, 8)[:, 1:]], 1)))
    d('o-rozdwojenie-tchawicy', lacz([cala(.89, .985, 2.0, .3, 5.)]+G), 'o-rozdwojenie-tchawicy', 'obszar', p=2, lt=1, widok=[0, 5])
    # ostroga: strzałkowa listewka między wejściami do oskrzeli, nieco w lewo; ku ścianie przedniej i tylnej rozszerza się w trójkąty (s. 72, 75)
    y = np.linspace(-93.5, -76, 15); w = np.linspace(-1, 1, 15); z_ = 1288.2+3.0*np.abs(w)**2.2; sp = 1+.75*np.clip((np.abs(w)-.45)/.55, 0, 1)**1.5
    def lis(g): return np.stack([np.stack([.8+u*sp*k, y, z_-np.abs(u)**1.25*v-g*(1-.35*abs(u))], 1) for u in np.linspace(-1, 1, 11) for k, v in (((5.4, 6.2) if u < 0 else (6.2, 5.2)),)], 1)
    d('o-ostroga-tchawicy', plyta(lis(0.), lis(1.7)), 'o-ostroga-tchawicy', 'chrzastka', p=3, lt=1, widok=[0, 10], sc=dict(tnij=CZOL_T, widok=[0, 12], mm=46, ukryj=['o-miesien-tchawiczy', 'o-gruczoly-tchawicze', 'o-blona-sluzowa-tchawicy', 'o-rozdwojenie-tchawicy']))
    return W
def wezly(R):
    """węzły chłonne przy drogach oddechowych (s. 125–127)"""
    W = {}; rng = np.random.default_rng(8); q = lambda i: next((c['P'], c['r']) for c in R.L if c['i'] == i and c['cz'] == 0)
    def d(i, L, **k):
        G = [elipsoida(c, np.array([a*.72, a*.8, a])*(1+rng.normal(0, .07, 3)), kier, 1) for c, a, kier in L]; W[i, 'S'] = dict(zip('vt', lacz(G)), i=i, s='S', bar='wezel', p=3, **k)
    P, r = q('o-tchawica'); ax = lambda z: np.array([np.interp(z, P[::-1, 2], P[::-1, k]) for k in (0, 1)]+[z])
    d('o-wezly-tchawicze', [(ax(z)+[s*(13.6+.6*np.sin(z)), 1.5+2*np.cos(z*.7), 0], 2.9+.5*np.sin(z*3), (0, .1*s, 1)) for s in (1, -1) for z in np.arange(1312, 1380, 11.)+(0 if s > 0 else 4)], widok=[35, 5])
    d('o-wezly-tchawiczo-oskrzelowe-gorne', [((s*x, y, z), a, (s*.7, 0, -.5)) for s in (1, -1) for x, y, z, a in ((16.5, -84, 1302, 4.0), (15.5, -77, 1305, 3.2), (21.5, -81, 1295, 3.6), (17.5, -91, 1299, 2.9))], widok=[0, 8])
    d('o-wezly-tchawiczo-oskrzelowe-dolne', [((1, -82, 1277), 4.3, (1, 0, 0)), ((-6.5, -80, 1269.5), 3.8, (.5, 0, 1)), ((9, -80, 1270), 4.0, (.7, 0, -1)), ((1, -77, 1267), 3.6, (1, 0, 0)), ((1, -88, 1273), 2.8, (0, 1, 0))], widok=[0, 0])
    def kat(i, u, k): P, r = q(i); j = min(len(P)-1, int(u*(len(P)-1))); v = np.array(k, float); T = np.gradient(P, axis=0)[j]; T /= np.linalg.norm(T); v -= T*(v@T); v /= np.linalg.norm(v); return P[j]+v*(r[j]+3.2), T
    d('o-wezly-oskrzelowo-plucne', [(c, a, T) for (c, T), a in [(kat(i, u, k), a) for i, u, k, a in (('o-op-gorne-prawe', .5, (0, 0, -1), 3.8), ('o-op-gorne-prawe', .8, (0, .4, 1), 3.2), ('o-op-dolne-prawe', .42, (-1, .2, 0), 3.8), ('o-op-srodkowe', .8, (0, -.2, -1), 3.4), ('o-op-dolne-prawe', .62, (1, .6, 0), 3.2), ('o-op-dolne-prawe', .8, (-1, .5, 0), 3.0), ('o-op-gorne-lewe', .5, (1, .3, -.6), 3.7), ('o-galaz-gorna-l', .6, (-1, .3, 0), 3.2), ('o-galaz-dolna-l', .5, (.2, -.6, -1), 3.4), ('o-op-dolne-lewe', .35, (-1, .3, -.2), 3.6), ('o-op-dolne-lewe', .75, (1, .4, 0), 3.2), ('o-oskrzele-glowne-lewe', .85, (0, -.2, -1), 3.6))]], widok=[0, 5])
    d('o-wezly-plucne', [(c, 1.9+.4*np.sin(j*2.), T) for j, (c, T) in enumerate(kat(i, u, k) for i, u, k in (('o-os1-p', .4, (-1, 0, 0)), ('o-os2-p', .4, (0, 0, 1)), ('o-os3-p', .35, (0, 0, -1)), ('o-os4-p', .35, (0, 0, 1)), ('o-os5-p', .4, (1, 0, 0)), ('o-os6-p', .35, (0, 0, 1)), ('o-os8-p', .35, (0, 0, 1)), ('o-os9-p', .35, (0, 1, 0)), ('o-os10-p', .4, (1, 0, 0)), ('o-os1-l', .4, (1, 0, 0)), ('o-os2-l', .45, (1, 0, 0)), ('o-os3-l', .4, (0, 0, 1)), ('o-os4-l', .4, (0, 0, 1)), ('o-os5-l', .3, (-1, 0, 0)), ('o-os6-l', .4, (0, 0, -1)), ('o-os8-l', .35, (0, 0, 1)), ('o-os9-l', .35, (1, 0, 0)), ('o-os10-l', .35, (-1, 0, 0))))], widok=[0, 5])
    d('o-wezly-wiezadla-plucnego', [((s*x, y, z), 1.9, (0, 0, 1)) for s, L in ((1, ((29, -73, 1207), (28, -72, 1194), (27, -72, 1181))), (-1, ((17, -72, 1206), (18, -71, 1194), (18, -71, 1183)))) for x, y, z in L], widok=[150, 0])
    return W
