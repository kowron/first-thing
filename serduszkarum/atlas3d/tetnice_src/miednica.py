"""Region „miednica”: t. biodrowa wspólna i wewnętrzna ze wszystkimi gałęziami, t. krzyżowa pośrodkowa (22 id). Wynik: tetnice/miednica.json
Punkty zmierzone na przekrojach (tetnice_src/kd_przekroj.py) i mapach kości; osie prącia, nasieniowodu i moczowodu: _mie_osie.py -> cache/mie_osie.json.
Płeć: plec='m' (nasieniowód, prącie, moszna; cz 0–9…), plec='k' (macica, pochwa, łechtaczka, wargi; cz 11…)."""
import sys, json, os; sys.path.insert(0, __file__.rsplit('/', 2)[0]+'/lib')
from tetnice import *
R = Region('miednica'); A = lambda *a: np.array(a, float); OSI = {k: np.array(v) for k, v in json.load(open(T3+'/cache/mie_osie.json')).items()}
import trimesh; from scipy.spatial import cKDTree
def _najblizej(s, P):
    """szybki najbliższy punkt siatki: drzewo kd na środkach i wierzchołkach trójkątów + dokładny rzut na kandydatów (zamiast wolnego trimesh.nearest)"""
    P = np.atleast_2d(np.array(P, float))
    if not hasattr(s, 'kd'):
        V, F = s.m.vertices, s.m.faces; a, b, c = (np.asarray(V[F[:, k]]) for k in range(3)); L = [(a*x+b*y+c*z) for x, y, z in ((1, 1, 1), (4, 1, 1), (1, 4, 1), (1, 1, 4), (0, 1, 1), (1, 0, 1), (1, 1, 0))]; L = [q/w for q, w in zip(L, (3, 6, 6, 6, 2, 2, 2))]; s.kd = cKDTree(np.vstack(L)); s.nf = len(F); s.tr = np.asarray(s.m.triangles)
    _, i = s.kd.query(P, k=24); f = i % s.nf; X = np.repeat(P, 24, axis=0); q = trimesh.triangles.closest_point(s.tr[f.ravel()], X); d = np.linalg.norm(q-X, axis=1).reshape(-1, 24); j = d.argmin(1); r = np.arange(len(P)); return q.reshape(-1, 24, 3)[r, j], d[r, j], np.asarray(s.m.face_normals)[f[r, j]]
Pow.najblizej = _najblizej
def jedn(v): v = np.array(v, float); return v/max(np.linalg.norm(v), 1e-9)
def dl(P): return np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
def wez(P, u):                                                     # punkt osi w ułamku długości u
    d = dl(P); return np.array([np.interp(u*d[-1], d, P[:, k]) for k in range(3)])
def odc(P, a, b, krok=4.): d = dl(P); s = np.linspace(a*d[-1], b*d[-1], max(2, int(abs(b-a)*d[-1]/krok)+1)); return np.stack([np.interp(s, d, P[:, k]) for k in range(3)], 1)
def fala(P, amp, dlug=22., faza=0., krok=3.):
    """lekko falisty przebieg: przesunięcia w poprzek osi, zero na końcach"""
    P = rowno(P, krok); d = dl(P); T = np.gradient(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]
    n = np.cross(T, [.3, .8, .5]); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; b = np.cross(T, n); w = np.minimum(1, np.minimum(d, d[-1]-d)/(dlug*.7))
    return P+(amp*w*np.sin(2*np.pi*d/dlug+faza))[:, None]*n+(amp*.6*w*np.sin(2*np.pi*d/(dlug*1.6)+faza*1.7+1))[:, None]*b
def zgiecie(P):
    T = np.diff(P, axis=0); T = T/np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; return float(np.degrees(np.arccos(np.clip(np.einsum('ij,ij->i', T[1:], T[:-1]), -1, 1))).max()) if len(P) > 2 else 0.
_RAD = {}
nr = id
def D(id, P, r, wezel=None, **k):
    """dodaj + zwróć zapisane wierzchołki; wezel = (P_rodzica, ułamek | punkt): początek dokładnie w wierzchołku tamtej osi"""
    P = np.array(P, float); k_ = [q for q in range(len(P)) if q == 0 or np.linalg.norm(P[q]-P[q-1]) > .3]; P = P[k_]
    if len(P) > 2 and dl(P)[-1]/(len(P)-1) > 2.6: P = gladz(rowno(krzywa(P, .8), 1.), None, 2.2 if dl(P)[-1] > 25 else 1.5)      # punkty kontrolne -> miękka krzywa (bez kolanek)
    if wezel is not None:
        Q, u = wezel; rq = _RAD[nr(Q)][1] if nr(Q) in _RAD else None; Q = np.array(Q); m = np.arange(1, len(Q)-1) if len(Q) > 2 else np.arange(len(Q)); j = m[np.argmin(np.linalg.norm(Q[m]-(wez(Q, u) if np.isscalar(u) else np.array(u)), axis=1))]
        P = P+(Q[j]-P[0])*(np.clip(1-dl(P)/max(5., 3*np.linalg.norm(Q[j]-P[0])), 0, 1)**2)[:, None]
        P = rowno(P, 1.2) if len(P) > 2 else P; d_ = dl(P); zl_ = np.where((np.linalg.norm(P-P[0], axis=1) < .66*d_)&(d_ < min(16., d_[-1]*.6))&(d_ > 1))[0]
        if len(zl_): P = np.vstack([P[:1], P[zl_.max()+1:]])                      # bez cofania się tuż za odejściem
        if rq is not None: r = np.minimum(np.atleast_1d(r), rq[j]*.95)
    krok = k.get('krok') or min(4., max(1.2, float(np.atleast_1d(r)[0])*1.6)); P = rowno(krzywa(P, krok/2), krok/3)          # łagodzenie załamań: wygładza tylko tam, gdzie oś łamie się ostrzej niż 48°
    P_ = P
    for u0 in (0, .15, .25, .35, .5):                                             # gdy samo wygładzanie nie wystarcza – pomija coraz dłuższy początek (zawrót przy odejściu)
        P = P_ if u0 == 0 else rowno(np.vstack([P_[:1], odc(P_, u0, 1., 1.)]), krok/3)
        for _ in range(14):
            if zgiecie(rowno(P, krok)) < 48: break
            P = gladz(P, None, 1.6)
        if zgiecie(rowno(P, krok)) < 54: break
    R.dodaj(id, rowno(P, krok), r, gladka=False, **k); W = np.array(R.n[-1]['os']).reshape(-1, 3); _RAD[nr(W)] = (W, np.array(R.n[-1]['r']))
    if wezel is not None and np.linalg.norm(W[0]-Q[j]) > .02: print('węzeł nie trafił', id, k.get('cz'))
    return W
_P = {}
def S(*n, lekko=0):
    if n not in _P: _P[n] = Pow(list(n), lekko=lekko)
    return _P[n]
Z = np.load(T3+'/cialo/zenskie.npz')
def Siec(v, t):
    s = Pow.__new__(Pow); s.m = trimesh.Trimesh(np.asarray(v, float), np.asarray(t), process=False); return s
def ZEN(n): return Siec(Z[n+'_v'], Z[n+'_t'])
def na(P, M, odst=1.):
    """rzut punktów na powierzchnię narządu z odstępem"""
    P = np.atleast_2d(np.array(P, float)); p, d, n = M.najblizej(P); return p+n*odst
def lan(M, P, r, odst=None, krok=3., **k):
    """przebieg po powierzchni narządu przez rzuty punktów; dojście do narządu miękkie (bez kolanka)"""
    Q = rowno(krzywa(P, 2.), krok); X = na(Q, M, odst if odst is not None else float(np.atleast_1d(r).max())+.25); d0 = float(np.linalg.norm(Q[0]-X[0])); w = np.clip(dl(Q)/max(3., d0*1.5), 0, 1)[:, None]; w = w*w*(3-2*w); return gladz(Q*(1-w)+X*w, None, 1.)
def odsun(P, przesz, r, zapas=.35, od_pocz=5.):
    """odsuwa oś od innych naczyń (lista osi z R) tak, by ściany się nie przenikały; początku nie rusza"""
    P = rowno(np.array(P, float), 1.5); d0 = dl(P); w = np.clip((d0-od_pocz)/4, 0, 1)
    for _ in range(12):
        ruch = np.zeros_like(P)
        for Q, rq in przesz:
            Qg = rowno(Q, .8); rg = np.interp(np.linspace(0, 1, len(Qg)), np.linspace(0, 1, len(rq)), rq); d, i = cKDTree(Qg).query(P); b = rg[i]+r+zapas-d; m = b > 0; k = (P-Qg[i])/np.maximum(d, 1e-6)[:, None]; ruch[m] += (k*b[:, None])[m]
        if np.abs(ruch*w[:, None]).max() < .05: break
        P = P+ruch*w[:, None]; P = gladz(P, None, 1.5)
    return P
def przecisnij(P, bryly, ile=40):
    """oś przeciskana między bryłami: [(Pow, odstęp)]; końce zostają"""
    P = rowno(krzywa(P, 1.), 1.6); a, b = P[0].copy(), P[-1].copy()
    for _ in range(ile):
        ruch = np.zeros_like(P)
        for M, o in bryly:
            p, d, n = M.najblizej(P); s = d*np.sign(np.einsum('ij,ij->i', P-p, n)+1e-9); m = (s < o) & (s > -6); ruch[m] += n[m]*((o-s[m])*.45)[:, None]
        ruch[0] = ruch[-1] = 0
        if np.abs(ruch).max() < .05: break
        P = gladz(P+ruch, None, 1.); P[0], P[-1] = a, b
    return P
def osie(f, *ids): return [(np.array(c['os']).reshape(-1, 3), np.array(c['r'])) for c in json.load(open(f'{T3}/tetnice/{f}.json'))['nacz'] if c['id'] in ids and c['str'] != 'P']
def moje(*W): return [_RAD[nr(w)] for w in W]
def ob(P, M, odst, rusz=lambda p: True): return po_powierzchni(rowno(krzywa(P, 1.5), 2.5), M, odst, 4)
HIP = S('Left hip bone'); KRZ = S('Sacrum'); KREG = S('re:^(Fourth|Fifth) lumbar vertebra$', 'Sacrum', 're:^Intervertebral disk')
def przod(x, z, odst=1.6):
    q = KREG.promien((x, -250, z), (0, 1, 0)); return A(x, q[0][1]-odst, z)

# ================================================================ t. biodrowa wspólna (lewa i prawa osobno: aorta leży w lewo od środka)
KON = A(33, -94, 902); KP = KON*[-1, 1, 1]; AO = A(5.6, -124, 948.2)
L_ = D('t-biodrowa-wspolna', [AO, (9.3, -121.8, 943.3), (14, -117, 936), (19, -111.8, 928.7), (24, -106.2, 920.6), (28.8, -100, 911.4), KON], (5.3, 5.1, 4.9), lustro=False, widok=[0, 5], p=1)
P_ = D('t-biodrowa-wspolna', [AO, (1.2, -123.6, 944), (-5, -121.8, 938), (-11.5, -118.6, 931.3), (-18, -114, 923.7), (-24.5, -107.6, 915.4), (-29.6, -100.6, 908), KP], (5.3, 5.1, 4.9), strona='P', lustro=False, widok=[0, 5], p=1)

# ================================================================ t. biodrowa wewnętrzna: pień (4–5 cm, za moczowodem), pień przedni (cz 0) i tylny (cz 1)
BW = D('t-biodrowa-wewnetrzna', [KON, (33.2, -89.5, 893.8), (33.6, -81.5, 885), (34.6, -72, 877), (37, -64.5, 868), (39.8, -58.5, 858.5), (42, -52, 848.5), (43.3, -45.5, 839)], (3.9, 3.7, 3.5, 2.9, 2.4), p=1, widok=[-25, 8])
ROZ = BW[int(np.argmin(np.linalg.norm(BW-A(34.8, -71, 876), axis=1)))]
BT = D('t-biodrowa-wewnetrzna', [ROZ, (37, -65, 872.5), (40.5, -59.8, 868.5), (44.6, -55, 864.8)], (3.1, 2.7), cz=1, od='t-biodrowa-wewnetrzna', wezel=(BW, ROZ), p=1)

# ---------------------------------------------------------------- t. pośladkowa górna: otwór nadgruszkowy (dach z=866, m. gruszkowaty z<864), potem między mm. pośladkowymi
PG = D('t-posladkowa-gorna', [BT[-1], (49, -50.6, 862.8), (55, -45.6, 862.3), (61.5, -40.3, 863.2), (67, -35.6, 866)], (2.55, 2.4), wezel=(BT, 1.), widok=[150, 8], p=1)
GN, GD, GM = S('Left gluteus minimus'), S('Left gluteus medius'), S('Left gluteus maximus')
def miedzy(x, z, a, b, zap):
    """środek szczeliny między tylną ścianą a i przednią b (kierunek y)"""
    q, w = a.promien((x, 200, z), (0, -1, 0)), b.promien((x, -250, z), (0, 1, 0)); return A(x, (q[0][1]+w[0][1])/2 if len(q) and len(w) else zap, z)
G1 = [PG[-1], (71.5, -37.5, 870.5), (76.5, -44, 875)]
gl = D('t-posladkowa-gorna', ob(G1+[miedzy(83, 881, GN, GD, -48), miedzy(91, 891, GN, GD, -50), miedzy(99, 903, GN, GD, -53.5), miedzy(107, 913, GN, GD, -61), (114, -68, 918), (121, -73.5, 918), (127, -82, 913), (130.5, -93, 906)], HIP, 1.7), (1.75, 1.4, 1.1, .6), cz=1, od='t-posladkowa-gorna', wezel=(PG, 1.), p=2)
gd = D('t-posladkowa-gorna', [gl[4], miedzy(82, 874, GN, GD, -47.5), miedzy(91, 866.5, GN, GD, -47.5), miedzy(101, 858, GN, GD, -48), miedzy(111, 849.5, GN, GD, -50.5), miedzy(119, 843, GN, GD, -55), (125.5, -63.5, 839), (129.8, -73, 839), (131, -84, 841)], (1.35, 1.1, .6), cz=2, od='t-posladkowa-gorna', wezel=(gl, .28), p=2)
D('t-posladkowa-gorna', [gd[7], miedzy(96, 851, S('Left piriformis'), GD, -49), (97.5, -52.5, 846), (97.2, -56, 841.5)], (.7, .4), cz=3, od='t-posladkowa-gorna', wezel=(gd, .42), p=4)          # t. sklepienia panewki
for n, (u, PP) in enumerate([(.42, [(98, 878), (107, 871), (115, 866)]), (.62, [(103, 894), (112, 889), (119, 887)]), (.3, [(88, 893), (90, 905), (93, 914)])]):
    D('t-posladkowa-gorna', [wez(gl, u)]+[miedzy(x, z, GN, GD, -52)+A(0, 1.2, 0) for x, z in PP], (.75, .38), cz=4+n, od='t-posladkowa-gorna', wezel=(gl, u), p=4)
gp = D('t-posladkowa-gorna', [PG[-1], (68.6, -28, 869), (69.5, -20.5, 873.5), miedzy(74, 879.5, GD, GM, -14.5), miedzy(81.5, 885, GD, GM, -15), miedzy(89, 889, GD, GM, -17), miedzy(96, 891, GD, GM, -20)], (1.6, 1.2, .55), cz=7, od='t-posladkowa-gorna', wezel=(PG, 1.), p=2)
for n, (u, PP) in enumerate([(.42, [(70.5, -14.5, 884), (68, -12.5, 893), (66.5, -12, 902)]), (.5, [(82, -12.5, 877), (91, -13.5, 871), (100, -17, 866)]), (.36, [(66, -12.5, 872), (59, -9.5, 875), (52.5, -7, 880)]), (.72, [(85, -16, 896), (87.5, -18, 903), (88.5, -19.5, 910)])]):
    D('t-posladkowa-gorna', [wez(gp, u)]+[A(*q) for q in PP], (.9, .7, .38), cz=8+n, od='t-posladkowa-gorna', wezel=(gp, u), p=3)

# ---------------------------------------------------------------- t. biodrowo-lędźwiowa: wstecz, ku górze i bocznie, za naczyniami biodrowymi; gałąź lędźwiowa i biodrowa
BL = D('t-biodrowo-ledzwiowa', [wez(BT, .5), (41, -60.6, 872), (39.6, -62, 879), (39.2, -64.4, 887), (40, -65.4, 894), (43, -64.8, 900.5), (47.5, -63.6, 905.5)], (1.15, 1.), wezel=(BT, .5), widok=[-10, 25], p=2)
ln = D('t-biodrowo-ledzwiowa', [wez(BL, .82), (41, -63.8, 906), (38.8, -62, 913), (36, -61.5, 920), (34, -65, 927), (33.4, -69, 934), (34.4, -71, 942), (36, -71, 950)], (.8, .45), cz=1, od='t-biodrowo-ledzwiowa', wezel=(BL, .82), p=3)
D('t-biodrowo-ledzwiowa', [ln[len(ln)//2], (32.5, -57.5, 923.5), (29.5, -53.5, 924.8), (25.5, -50.5, 924.5), (20.5, -48.5, 923)], (.5, .36), cz=2, od='t-biodrowo-ledzwiowa', wezel=(ln, .47), p=4, w_kosci=True)           # g. rdzeniowa
gb = D('t-biodrowo-ledzwiowa', ob([BL[-1], (55, -64.5, 907.5), (63, -65.5, 911), (71, -66.5, 918), (79, -67.5, 927), (87, -66, 937), (94, -60.8, 947.4)], HIP, 1.6), (.95, .7, .42), cz=3, od='t-biodrowo-ledzwiowa', wezel=(BL, 1.), p=2)
for n, (u, PP) in enumerate([(.3, [(70, -70.5, 906), (81, -76, 901), (92, -82.5, 897), (102, -89, 896)]), (.52, [(82, -74, 915), (92, -80, 912), (102, -88, 911), (110, -96, 913)]), (.42, [(75, -75, 923), (82, -86, 928), (91, -97, 931)])]):
    D('t-biodrowo-ledzwiowa', ob([wez(gb, u)]+PP, HIP, 1.4 if n < 2 else 9.), (.65, .5, .38), cz=4+n, od='t-biodrowo-ledzwiowa', wezel=(gb, u), p=3)

# ---------------------------------------------------------------- tt. krzyżowe boczne (górna: I otwór; dolna: wzdłuż otworów, przed m. gruszkowatym) + gałęzie rdzeniowe i grzbietowe
O1, O2, O3, O4 = A(19.5, -45, 881.5), A(17.5, -27, 870.5), A(15, -14, 859), A(15.3, -13, 840)           # otwory krzyżowe przednie
kg_ = D('tt-krzyzowe-boczne', np.vstack([ob([wez(BT, .64), (39.4, -58.6, 872), (36, -59.8, 877.4), (32, -61.6, 881.5), (28, -62, 884), (24, -61.4, 885.2), (21.4, -58, 884.4)], KRZ, 1.5), [(19.8, -51, 882.4), O1]]), (1., .75), cz=1, wezel=(BT, .64), widok=[-8, 20], p=2)
kd_ = D('tt-krzyzowe-boczne', [wez(BT, .82), (39, -53.6, 866), (33, -49, 868.4), (27.5, -44, 872), (24.8, -35, 868.5), (22.6, -27.5, 862), (21, -21.5, 853), (20.3, -18.6, 844), (15, -14.8, 835.5), (10.4, -13.2, 828), (8.4, -13.4, 818), (6.5, -14, 810)], (1.15, .95, .5), cz=2, wezel=(BT, .82), p=2)
for n, (O_, tyl, u) in enumerate([(O1, [(18.6, -34, 877.6), (18.4, -24, 875), (20, -16, 873.5)], None), (O2, [(16.8, -18, 867.5), (16.5, -6, 862.5), (18, 0.5, 861)], .43), (O3, [(14.6, -7, 859), (14.6, 0, 859), (17, 4, 858)], .58), (O4, [(15, -7, 839.6), (14.8, -1, 839.4), (17, 2.5, 838.5)], .73)]):
    if u is None: Q = [kg_[-1]]+tyl; w = (kg_, 1.)
    else: w = (kd_, u); Q = [wez(kd_, u), O_*[1, 1, 1]+A(.8, 0, 0)]+tyl
    g = D('tt-krzyzowe-boczne', Q, (.6, .38), cz=3+n, od='tt-krzyzowe-boczne', wezel=w, w_kosci=True, p=3)
    D('tt-krzyzowe-boczne', [g[len(g)//2], g[len(g)//2]+A(-4, 3, 1), g[len(g)//2]+A(-8, 4.5, 3), g[len(g)//2]+A(-11, 5, 7)], (.42, .35), cz=7+n, od='tt-krzyzowe-boczne', wezel=(g, .5), w_kosci=True, p=4)
D('tt-krzyzowe-boczne', [wez(kg_, .62), (25.6, -55, 880), (26, -47, 875), wez(kd_, .34)], (.5, .5), cz=11, od='tt-krzyzowe-boczne', wezel=(kg_, .62), p=4)                   # zespolenie zstępujące

# ================================================================ t. krzyżowa pośrodkowa, t. lędźwiowa najniższa, gg. krzyżowe
KP_ = D('t-krzyzowa-posrodkowa', [(5.5, -124.2, 952.5), (4.6, -114.5, 949.5)]+[przod(x, z, 1.5) for x, z in [(2.6, 943), (1.2, 935), (.3, 926), (1.2, 917), (1.4, 909), (-.2, 901.5)]]+[(-.6, -87.2, 897.5), (-.3, -83, 893.5)]+[przod(x, z, 1.7) for x, z in [(.8, 888), (1.2, 882), (.6, 875), (-.8, 867), (-1., 859), (.6, 850), (1., 841), (-.4, 831), (-.7, 820), (.5, 809), (.5, 799), (0, 790)]]+[(0, -20.5, 784.5)], (1.15, 1., .8, .5), strona='S', wezel=None, widok=[0, 12], p=2)
LN = D('t-ledzwiowa-najnizsza', [wez(KP_, .165), (6, -98.6, 928.8), (13, -94.5, 929), (19.5, -86, 929.5), (25.4, -77, 929.6), (29.6, -71, 928), (32, -64, 925.5)], (.8, .5), wezel=(KP_, .165), widok=[20, 15], p=2)
D('t-ledzwiowa-najnizsza', [LN[-1], (32.4, -57, 923.8), (32.6, -49, 921.8), (33, -41, 920), (34, -33, 917.5)], (.45, .36), cz=1, od='t-ledzwiowa-najnizsza', wezel=(LN, 1.), p=4)                       # g. grzbietowa
D('t-ledzwiowa-najnizsza', [wez(LN, .9), (29, -62, 926), (25, -56.5, 926.5), (20, -53.5, 927)], (.42, .35), cz=2, od='t-ledzwiowa-najnizsza', wezel=(LN, .9), p=4)                              # g. rdzeniowa
for n, (z, PP, r) in enumerate([(890, [(5, 889.5), (10.5, 887.5), (16, 885.5), (21, 885.2)], .55), (875, [(5.5, 875.2), (11, 874.8), (17, 875), (22.5, 874)], .52), (863, [(5, 864.2), (9.5, 865.6), (14.5, 866), (19.5, 863.5)], .48), (847, [(5, 847.8), (10, 848.5), (15, 848.5), (19, 848)], .45), (831, [(4.5, 830), (9.5, 829), (14, 828.5)], .42)]):
    k = int(np.argmin(np.abs(KP_[:, 2]-z)*1.+(KP_[:, 1] < -90)*50)); D('t-krzyzowa-posrodkowa--gg-krzyzowe', [KP_[k]]+[przod(x, zz, 1.3) for x, zz in PP], (r, .36), cz=n+1, wezel=(KP_, KP_[k]), p=3, widok=[0, 12])

# ================================================================ t. zasłonowa
ZA = D('t-zaslonowa', [wez(BW, .72), (47.4, -61, 852), (53.2, -65.4, 846), (55, -71.6, 837.5), (52.6, -79, 830), (49, -85.4, 822.6), (45, -91.4, 815.2), (42.2, -96.6, 807.6), (41, -99.6, 802), (41, -102, 797.4)], (1.5, 1.4, 1.25), wezel=(BW, .72), widok=[-60, 12], p=1)
c0, t0, n0 = A(39, -82, 0), A(.52, .854, 0), A(.854, -.52, 0); ot = lambda u, z, s=2.6: c0+t0*u+n0*s+A(0, 0, z)
zp = D('t-zaslonowa', [ZA[-1], ot(-22.5, 792.5, 3.6), ot(-23.5, 787.5, 3.2), ot(-20, 782.6, 3), ot(-13, 779.6), ot(-5, 777.6), ot(2, 777)], (.95, .55), cz=1, od='t-zaslonowa', wezel=(ZA, 1.), p=2)
zt = D('t-zaslonowa', [ZA[-1], ot(-10, 797.8, 4), ot(-1, 798.4, 3.5), ot(8, 796.4, 3.4), ot(15.5, 792, 3), ot(18.6, 786, 3), ot(15.5, 780, 3), ot(9, 777.4, 2.8), zp[-1]], (1.1, .55), cz=2, od='t-zaslonowa', wezel=(ZA, 1.), p=2)
D('t-zaslonowa', [wez(zt, .42), (56.5, -80, 793.4), (61.5, -80, 798), (64.6, -79.5, 803), (66.6, -79.3, 808)], (.6, .36), cz=3, od='t-zaslonowa', wezel=(zt, .42), p=4, w_kosci=True)                         # g. panewkowa + t. więzadła głowy
LO = S('Left hip bone')
gz = D('t-zaslonowa', ob([wez(ZA, .8), (39, -99, 811.5), (33, -106, 811), (25, -110, 806.5), (16, -109, 800), (7.5, -107, 795), (2, -106, 793)], LO, 1.1), (.7, .4), cz=4, od='t-zaslonowa', wezel=(ZA, .8), p=3)                        # g. łonowa
D('t-zaslonowa', ob([wez(ZA, .1), (49.5, -60, 855), (55.5, -62, 861), (58, -69, 867), (62, -76, 873)], HIP, 1.2), (.6, .38), cz=5, od='t-zaslonowa', wezel=(ZA, .1), p=4)       # g. biodrowa
for n, (u, PP) in enumerate([(.3, [(27, -111, 781), (28, -114, 772), (30, -115, 762)]), (.62, [(33, -101, 775), (37, -104, 767), (40, -105, 758)])]): D('t-zaslonowa', [wez(zp, u)]+[A(*q) for q in PP], (.6, .36), cz=6+n, od='t-zaslonowa', wezel=(zp, u), p=4)
for n, (u, PP) in enumerate([(.55, [(59, -74, 789), (66, -72, 787), (73, -69, 786)]), (.78, [(54, -73, 775), (57, -72, 768), (59, -70, 761)])]): D('t-zaslonowa', [wez(zt, u)]+[A(*q) for q in PP], (.6, .36), cz=8+n, od='t-zaslonowa', wezel=(zt, u), p=4)

# ================================================================ t. pępkowa i tt. pęcherzowe
PEC = S('Urinary bladder')
PE = D('t-pepkowa', [wez(BW, .6), (42, -68.5, 858.5), (45.4, -76.5, 848), (46.6, -85.5, 838.5), (43.6, -94.5, 832.8), (38, -102.5, 831), (32, -108.5, 831.6)], (1.5, 1.35, 1.15, .75), wezel=(BW, .6), widok=[-35, 15], p=2)
def gal_pec(cz, u, PP, r, roz, **k):
    g = D('gg-pecherzowe-gorne', fala(lan(PEC, [wez(PE, u)]+[A(*q) for q in PP], r), .7, 11., cz, 2.), r, cz=cz, wezel=(PE, u), **k)
    for m, (v, QQ) in enumerate(roz): D('gg-pecherzowe-gorne', fala(lan(PEC, [wez(g, v)]+[A(*q) for q in QQ], .45), .5, 9., cz+m, 2.), (.5, .36), cz=cz*10+m, od='gg-pecherzowe-gorne', wezel=(g, v), p=4)
gal_pec(1, .8, [(35, -99, 827), (27, -100, 820), (18, -104, 820), (9, -108, 819), (2, -112, 816)], (.95, .7, .4), [(.45, [(24, -93, 823), (17, -90, 826), (9, -89, 828)]), (.55, [(18, -108, 812), (12, -114, 806), (6, -118, 800)])], widok=[20, 40], p=2)
gal_pec(2, .54, [(39, -81, 832), (32, -80, 820), (24, -78, 824), (15, -76, 827.5), (6, -76, 828.5)], (.9, .65, .4), [(.36, [(32, -84, 812), (30, -88, 804), (25, -91, 798)]), (.55, [(22, -70, 824), (14, -65, 824), (6, -62, 822)]), (.68, [(17, -84, 827), (10, -84, 829)])], p=2)
D('gg-pecherzowe-gorne', [wez(PE, .34), (42.5, -70.5, 848), (40.7, -66.5, 841), (39.6, -65.4, 834)], (.45, .35), cz=3, wezel=(PE, .34), p=4)                                               # do moczowodu

PD = D('t-pecherzowa-dolna', [wez(BW, .9), (44.6, -52.6, 835.5), (44.8, -59.4, 828.5), (42.6, -66.4, 823.6), (37.6, -70, 819.6), (33.4, -69, 815), (31.5, -67, 812)], (.85, .7), wezel=(BW, .9), widok=[-40, 15], p=2)
D('t-pecherzowa-dolna', fala(lan(PEC, [PD[-1], (28, -70, 807), (22, -70, 800), (15, -70, 797), (7, -71, 796)], (.5,)), .5, 9., 1, 2.), (.6, .38), cz=1, od='t-pecherzowa-dolna', wezel=(PD, 1.), p=3)
PRO = S('Prostate')
gs = D('t-pecherzowa-dolna', [PD[-1], (28.5, -70.5, 803.5)]+list(na([(16, -76, 790), (16, -83, 784), (14, -90, 779), (8, -95, 777)], PRO, .9)), (.65, .38), cz=2, od='t-pecherzowa-dolna', wezel=(PD, 1.), plec='m', p=3)
D('t-pecherzowa-dolna', [wez(gs, .45)]+list(na([(15, -72, 781), (12, -68, 777), (6, -66, 775)], PRO, .8)), (.45, .36), cz=3, od='t-pecherzowa-dolna', wezel=(gs, .45), plec='m', p=4)
D('t-pecherzowa-dolna', [PD[-1]]+list(na([(22, -61, 813), (15, -60, 811)], S('Left seminal vesicle'), .8)), (.45, .36), cz=4, od='t-pecherzowa-dolna', wezel=(PD, 1.), plec='m', p=4)
POCH = ZEN('pochwa_S')
D('t-pecherzowa-dolna', [PD[-1], (27, -66.5, 803), (21, -67.5, 793)]+list(na([(16, -70, 784), (14, -76, 776), (8, -81, 770)], POCH, 1.)), (.6, .38), cz=11, od='t-pecherzowa-dolna', wezel=(PD, 1.), plec='k', p=3)

# ================================================================ t. nasieniowodu (m) / t. maciczna (k)
NAS = OSI['nasieniowod']; iN = lambda p: int(np.argmin(np.linalg.norm(NAS-A(*p), axis=1)))
i0 = iN((34, -70, 836)); TN = D('t-nasieniowodu-t-maciczna', [wez(BW, .78), (43.8, -61, 848), (42.8, -69, 841.5), (38.5, -73.5, 837.6), NAS[i0]+A(1.2, 0, -2.2)], (.6, .55), plec='m', wezel=(BW, .78), widok=[-30, 25], p=2)
bocz = lambda q, o: q+np.cross(np.gradient(q, axis=0)/np.maximum(np.linalg.norm(np.gradient(q, axis=0), axis=1), 1e-9)[:, None], A(.2, .3, .9))*o
z1 = NAS[i0::-4]; D('t-nasieniowodu-t-maciczna', np.vstack([TN[-1:], fala(bocz(z1, -1.9)[1:], .4, 9., 0, 2.)]), (.5, .36), cz=1, od='t-nasieniowodu-t-maciczna', wezel=(TN, 1.), plec='m', p=3)
z2 = NAS[i0::4]; D('t-nasieniowodu-t-maciczna', odsun(np.vstack([TN[-1:], fala(bocz(z2, 2.)[1:], .5, 14., 0, 2.5)]), osie('kd', 't-biodrowa-zewnetrzna')+osie('brzuch', 't-jadrowa-t-jajnikowa')+moje(PE), .45, od_pocz=1.), (.5, .36), cz=2, od='t-nasieniowodu-t-maciczna', wezel=(TN, 1.), plec='m', p=3)

MA = D('t-nasieniowodu-t-maciczna', [wez(BW, .79), (44, -56, 843.5), (45.2, -61, 836.5), (44, -66, 831.4), (40, -70, 830.8), (34.6, -71, 832), (28, -69.8, 830.5), (21.5, -69.5, 828.6), (16.8, -70.2, 830), (15.2, -71.2, 834.5)], (1.45, 1.35, 1.2), cz=11, plec='k', wezel=(BW, .79), widok=[0, 25], p=1)
kraw = krzywa([(15.2, -71.2, 834.5), (16.6, -77.5, 839.5), (20.6, -85.6, 844), (25, -92, 848.5), (28, -96.5, 853.5), (28.6, -100.5, 858.5), (27, -103, 862.8)], 1.); kd2 = dl(kraw); kg2 = np.minimum(1, kd2/6)*np.minimum(1, (kd2[-1]-kd2)/5)
t2 = np.gradient(kraw, axis=0); t2 /= np.linalg.norm(t2, axis=1)[:, None]; n1 = A(1, 0, 0)-t2*t2[:, :1]; n1 /= np.linalg.norm(n1, axis=1)[:, None]; n2 = np.cross(t2, n1); fz = 2*np.pi*kd2/10.5                # silnie wężowaty przebieg wzdłuż brzegu macicy
MW = D('t-nasieniowodu-t-maciczna', kraw+n1*((np.sin(fz)*2.5+.8)*kg2)[:, None]+n2*(np.sin(fz/2+.6)*1.5*kg2)[:, None], (1.2, .85), cz=12, od='t-nasieniowodu-t-maciczna', plec='k', wezel=(MA, 1.), krok=.8, p=1)
D('t-nasieniowodu-t-maciczna', [MW[-1], (30.5, -93.5, 859.5), (35.5, -85.5, 855.5), (40, -77.5, 849.5), (44, -70.2, 842.4)], (.75, .7), cz=13, od='t-nasieniowodu-t-maciczna', plec='k', wezel=(MW, 1.), p=2)                    # g. jajnikowa
gj = D('t-nasieniowodu-t-maciczna', [MW[-1], (29.5, -98.5, 863.8), (33.5, -90, 862.8), (38, -80.5, 863), (42, -71, 863), (46.5, -63.5, 858), (50, -58.5, 851.5)], (.7, .4), cz=14, od='t-nasieniowodu-t-maciczna', plec='k', wezel=(MW, 1.), p=2)          # g. jajowodowa
for n, (u, P1) in enumerate([(.3, (31.5, -93, 866.5)), (.5, (38.3, -78, 867.2)), (.7, (44.2, -66.5, 864.5))]): D('t-nasieniowodu-t-maciczna', [wez(gj, u), (wez(gj, u)+A(*P1))/2+A(0, .8, 0), P1], (.42, .35), cz=41+n, od='t-nasieniowodu-t-maciczna', plec='k', wezel=(gj, u), p=4)
TP = D('t-nasieniowodu-t-maciczna', [wez(MA, .66), (26, -67.5, 824), (20.5, -63.5, 816), (18.2, -61.8, 806), (17.6, -64.5, 795), (17, -69.5, 783.5), (15.6, -76, 771)], (.85, .6, .42), cz=15, od='t-nasieniowodu-t-maciczna', plec='k', wezel=(MA, .66), p=2)    # t. pochwowa
SZ = ZEN('szyjka-macicy_S')
for n, (u, PP, M) in enumerate([(.5, [(10, -65, 804), (4, -67, 801)], POCH), (.68, [(11, -72, 789), (4, -74, 787)], POCH), (.6, [(12, -53, 797), (5, -51, 795)], POCH), (.8, [(11, -61, 778), (4, -59, 777)], POCH), (.33, [(12, -66, 817), (6, -69, 815)], SZ)]):
    D('t-nasieniowodu-t-maciczna', lan(M, [wez(TP, u)]+[A(*q) for q in PP], .45, krok=2.), (.5, .36), cz=21+n, od='t-nasieniowodu-t-maciczna', plec='k', wezel=(TP, u), p=4)
MAC = Siec(np.vstack([Z['macica-trzon_S_v'], Z['szyjka-macicy_S_v']]), np.vstack([Z['macica-trzon_S_t'], Z['szyjka-macicy_S_t']+len(Z['macica-trzon_S_v'])])); osM = krzywa([(0, -70, 836), (0, -79, 844), (0, -89, 850), (0, -99, 855.5), (0, -106, 859.5)], 1.); a_ = jedn(osM[-1]-osM[0]); nM = np.cross(A(1, 0, 0), a_)
for m in range(6):                                                             # gg. maciczne: 6 z przodu, 6 z tyłu; najwyższa = g. dna
    u = .06+m*.175; c = wez(osM, min(1., .04+m*.19)); st = wez(MW, u)
    for s in (1, -1):
        Q = [st]
        for x in np.linspace(.78, [.05, .2, .1, .26, .06, .14][m] if s > 0 else [.16, .05, .24, .08, .2, .04][m], 5):
            p = c+A(x*(st[0]-3.2), 0, 0)+a_*np.sin(x*4+m)*1.1; k_ = nM*s if m < 5 else jedn(a_+nM*s*.45); p = p if m < 5 else A(p[0], *(osM[-1]+nM*s*2.5)[1:]); h = MAC.promien(p+k_*60, -k_); h = [q for q in h if (q-p) @ k_ > 1.5]; Q.append(h[0]+k_*.75 if len(h) else na(p+k_*9, MAC, .8)[0])
        D('t-nasieniowodu-t-maciczna', gladz(rowno(krzywa(Q, 1.5), 2.), None, .9), (.6, .36), cz=31+m*2+(s < 0) if m*2 < 9 else 61+(s < 0), od='t-nasieniowodu-t-maciczna', plec='k', wezel=(MW, u), krok=1.6, p=3)

# ================================================================ t. odbytnicza środkowa (na przeponie miednicy do bańki odbytnicy)
OD = S('Rectum')
OS_ = D('t-odbytnicza-srodkowa', [wez(BW, .93), (41.2, -44, 832), (37, -40.5, 826), (32.5, -37.5, 821.5)]+list(na([(27.5, -36, 818)], OD, 1.2)), (.95, .75), wezel=(BW, .93), widok=[-40, 25], p=2)
for n, (PP, r) in enumerate([([(27, -46, 816), (22, -54, 815), (14, -59, 815)], .6), ([(26, -28, 814), (20, -20, 811), (12, -15, 809)], .6), ([(26, -37, 808), (21, -38, 798), (17.5, -41, 786)], .55)]):
    D('t-odbytnicza-srodkowa', fala(lan(OD, [OS_[-1]]+[A(*q) for q in PP], .5), .5, 9., n, 2.), (r, .36), cz=1+n, od='t-odbytnicza-srodkowa', wezel=(OS_, 1.), p=3)

# ================================================================ t. pośladkowa dolna: otwór podgruszkowy, między guzem kulszowym a krętarzem wielkim
PDL = D('t-posladkowa-dolna', [BW[-1], (45.8, -38.8, 836), (49.6, -31.8, 831), (53, -26.6, 824.4), (60, -22, 816), (67, -20.8, 806.5), (73, -22.6, 796.5), (77.5, -27.5, 785), (80, -34.6, 771), (80.6, -41, 755), (80, -46.4, 740), (76.5, -55, 722), (72.5, -62.8, 702), (69.5, -65.5, 684)], (2.05, 1.9, 1.5, .9, .5), wezel=(BW, 1.), widok=[165, 5], p=1)
for n, (u, PP, r) in enumerate([(.27, [(66, -15.5, 818), (74, -10.5, 820), (84, -9.5, 821), (94, -11, 820)], .85), (.33, [(69, -14.5, 803), (75, -10, 795), (82, -10, 787), (90, -13, 779)], .85), (.24, [(56, -14.5, 814), (51, -8, 807), (46, -5.5, 798)], .7), (.42, [(74, -20.5, 784), (70, -18.5, 773), (66, -20, 761)], .7)]):
    g = D('t-posladkowa-dolna', [wez(PDL, u)]+[A(*q) for q in PP], (r, .4), cz=1+n, od='t-posladkowa-dolna', wezel=(PDL, u), p=3)
    if n < 2: D('t-posladkowa-dolna', [wez(g, .5), wez(g, .5)+A(5, 3.5, 6-n*2), wez(g, .5)+A(11, 6, 10-n*3)], (.5, .36), cz=11+n, od='t-posladkowa-dolna', wezel=(g, .5), p=4)
D('t-posladkowa-dolna', [wez(PDL, .52), (86, -37, 768), (94, -41.5, 761.5), (103, -47.5, 754), (112.5, -53, 747.5)], (.95, .6), cz=5, od='t-posladkowa-dolna', wezel=(PDL, .52), p=2)               # g. krętarzowa: zespolenie krzyżowe
D('t-posladkowa-dolna', [wez(PDL, .56), (84.5, -42, 757), (85, -49.5, 738), (84.5, -60, 716), (83.5, -67.6, 694), (83, -70.6, 668), (82.4, -70.8, 640)], (.55, .36), cz=6, od='t-posladkowa-dolna', wezel=(PDL, .56), p=3)   # t. towarzysząca n. kulszowemu
D('t-posladkowa-dolna', [wez(PDL, .2), (60.5, -17.5, 829), (64, -13, 840), (65.5, -11, 852), (65.5, -12.3, 866)], (.6, .4), cz=7, od='t-posladkowa-dolna', wezel=(PDL, .2), p=3)                        # g. wstępująca ↔ g. powierzchowna t. pośladkowej górnej
D('t-posladkowa-dolna', [wez(PDL, .4), (84, -31.5, 789), (91, -37, 791), (98, -43.5, 795)], (.55, .36), cz=8, od='t-posladkowa-dolna', wezel=(PDL, .4), p=4)                                               # g. stawowa

# ================================================================ t. sromowa wewnętrzna: za kolcem kulszowym, przez otwór kulszowy mniejszy, kanał sromowy, przepona moczowo-płciowa
LEW = [S(n) for n in ('Left iliococcygeus', 'Left pubococcygeus', 'Left puborectalis', 'Left coccygeus')]
SR = przecisnij([BW[-1], (43.2, -41, 832.8), (44.4, -34.8, 827.2), (45.2, -30.4, 822.2), (45.6, -29.2, 817.2), (45.8, -31.4, 811), (44.6, -36.4, 804), (42.8, -42.6, 797), (40.4, -49, 790), (37.2, -55.6, 784), (33, -62.6, 779), (28, -70, 775.4), (22.6, -77.4, 774), (18.4, -83, 775.4)], [(HIP, 1.4), (S('Left obturator internus'), 1.1), (S('Corpus cavernosum of penis'), 1.1)]+[(M, 1.1) for M in LEW]); SR = D('t-sromowa-wewnetrzna', gladz(rowno(np.vstack([SR[:-1], krzywa([SR[-1], (12.6, -90.2, 776.3), (7.4, -96.8, 775.2), (3.3, -101.8, 773.6)], 1.5)]), 1.6), None, 1.6), (1.35, 1.3, 1.2, 1.05), wezel=(BW, 1.), widok=[-60, -12], p=1)
uS = lambda p: float(dl(SR)[np.argmin(np.linalg.norm(SR-A(*p), axis=1))]/dl(SR)[-1])
u = uS((44, -46, 793))
for n, (du, PP) in enumerate([(-.025, [(39, -34, 787), (30, -26.5, 777), (20, -22, 769.5), (11, -18, 765)]), (.01, [(37.5, -39, 781), (27, -34.5, 771), (17, -32, 763), (9.5, -31, 758)]), (.05, [(35, -46, 777), (25, -44, 768), (16, -43.5, 762.5), (8, -45, 760)])]):
    g = D('t-odbytnicza-dolna', [wez(SR, u+du)]+[A(*q) for q in PP], (.75, .42), cz=1+n, wezel=(SR, u+du), widok=[150, -25], p=2)
    D('t-odbytnicza-dolna', [wez(g, .62), wez(g, .62)+A(-4, [4, -2, -3][n], 3), wez(g, .62)+A(-8, [5, -3, -4][n], 7.5)], (.45, .36), cz=11+n, od='t-odbytnicza-dolna', wezel=(g, .62), p=4)
uk = uS((33, -65, 777.8))
KR = D('t-kroczowa', [wez(SR, uk), (29.2, -67.8, 772.4), (24.2, -72.2, 766), (20.4, -79.4, 760), (17, -87.6, 756), (13.6, -96, 754), (11, -105, 753.4), (10, -113, 753)], (.95, .8, .65), wezel=(SR, uk), widok=[0, -70], p=2)
D('t-kroczowa', [wez(KR, .3), (18.5, -73, 757.5), (11.5, -69, 757.5), (4, -67, 758)], (.5, .36), cz=1, od='t-kroczowa', wezel=(KR, .3), p=4)                             # do m. poprzecznego krocza
D('t-kroczowa', [wez(KR, .55), (20.5, -92, 755.5), (20, -100, 757)], (.42, .35), cz=2, od='t-kroczowa', wezel=(KR, .55), p=4)
mo = D('t-kroczowa', [KR[-1], (9.8, -121, 752.8), (10.2, -129, 748.4), (11, -133.6, 737), (12.6, -135.6, 724), (14.4, -139, 710), (16, -147, 700)], (.65, .38), cz=3, od='t-kroczowa', wezel=(KR, 1.), plec='m', p=2)       # gg. mosznowe tylne
D('t-kroczowa', [wez(mo, .12), (7, -126, 750), (4.4, -132.6, 740), (3.2, -135.4, 724), (3, -141, 708)], (.5, .36), cz=4, od='t-kroczowa', wezel=(mo, .12), plec='m', p=3)
D('t-kroczowa', [wez(mo, .5), (16.6, -136.5, 722), (21, -140, 711)], (.45, .36), cz=5, od='t-kroczowa', wezel=(mo, .5), plec='m', p=4)
wa = D('t-kroczowa', [KR[-1], (9.6, -121, 754.5), (9.4, -129, 757), (9.2, -138, 761.4), (9, -147, 767), (9.5, -155, 774)], (.62, .38), cz=11, od='t-kroczowa', wezel=(KR, 1.), plec='k', p=2)                                      # gg. wargowe tylne
D('t-kroczowa', [wez(wa, .1), (6.4, -119.5, 755), (5, -127, 757.4), (4.4, -135, 761)], (.45, .36), cz=12, od='t-kroczowa', wezel=(wa, .1), plec='k', p=3)
D('t-kroczowa', [wez(wa, .3), (13, -128, 758.5), (15, -136, 764)], (.42, .36), cz=13, od='t-kroczowa', wezel=(wa, .3), plec='k', p=4)

# ---------------------------------------------------------------- narządy erekcyjne: mężczyzna
GAB, JAM = OSI['gabczaste'], OSI['jamiste']; uo = uS((19, -81, 774)); CJ = S('Corpus cavernosum of penis')
OP = D('t-opuszki-pracia', [wez(SR, uo), (14.6, -82.6, 770), (10, -84, 766.4), (6.6, -86.4, 762.6)], (1., .85), wezel=(SR, uo), plec='m', widok=[-20, -30], p=2)
for n, PP in enumerate([[(5, -80.5, 760.5), (3.5, -77.5, 758.5)], [(4.6, -91, 759.5), (3.6, -97.5, 759.5), (3.2, -104, 760.5)], [(8, -90, 758), (7.6, -95, 757)]]): D('t-opuszki-pracia', [OP[-1]]+[A(*q) for q in PP], (.6, .38), cz=1+n, od='t-opuszki-pracia', wezel=(OP, 1.), plec='m', p=3)
uc = uS((7.6, -96.6, 773.4)); k0 = int(np.argmin(np.linalg.norm(GAB-A(-1, -118, 766), axis=1)))
D('t-cewki-moczowej', [wez(SR, uc), (6, -101, 769), (4.4, -107.5, 766.4)]+[q+A(3.6, .4, .4) for q in GAB[k0:-1:2]]+[(4, -190, 717)], (.75, .6, .4), wezel=(SR, uc), plec='m', widok=[60, 0], p=2)
j0 = int(np.argmin(np.linalg.norm(JAM-A(8, -108, 773), axis=1)))
GL = D('t-gleboka-pracia', [wez(SR, .985), (6.2, -103.4, 771.6)]+list(JAM[j0:-3:2])+[JAM[-3]], (1.05, .9, .5), wezel=(SR, .985), plec='m', widok=[60, 5], p=2)
D('t-gleboka-pracia', [wez(GL, .045), (10.4, -100.5, 771), (13, -91.5, 769.4), (17.5, -83.6, 767.4), (22.6, -76, 766.2)], (.6, .38), cz=1, od='t-gleboka-pracia', wezel=(GL, .045), plec='m', p=3)
for n, u in enumerate([.3, .45, .6, .75, .88]):                                              # tt. ślimakowate: króciutkie, kręte
    p = wez(GL, u); T_ = jedn(wez(GL, u+.02)-p); q = jedn(np.cross(T_, A(1, 0, 0))); s = 1 if n % 2 else -1; D('t-gleboka-pracia', [p, p+T_*2+q*s*1.6+A(.8, 0, 0), p+T_*3.4+q*s*3+A(-.6, 0, 0), p+T_*5.4+q*s*3.8+A(.6, 0, 0)], (.42, .35), cz=2+n, od='t-gleboka-pracia', wezel=(GL, u), plec='m', p=4)
grz = [SR[-1], (2.7, -105.6, 775.6), (3.1, -110.8, 780), (3.4, -117.5, 784.6), (3.4, -125, 787.4), (3.4, -134, 788.6), (3.4, -145, 789), (3.4, -155, 788.4), (3.4, -164, 786), (3.4, -172.5, 780.4), (3.4, -180, 772.6), (3.4, -186, 763), (3.4, -190.6, 753), (3.6, -194.6, 742.5), (3.4, -198, 737)]
GR = np.array(ob(grz, CJ, 1.3)); GR[:14] = gladz(GR[:22], None, 2.4)[:14]; GR = D('t-grzbietowa-pracia', GR, (1.05, .9, .7, .5), wezel=(SR, 1.), plec='m', widok=[20, 35], p=2)
for n, u in enumerate(np.linspace(.34, .86, 9)):                                             # tt. okalające prącie (8–10)
    p = wez(GR, u); T_ = jedn(wez(GR, u+.02)-wez(GR, u-.02)); g = jedn(np.cross(T_, A(1, 0, 0))); g = g if g @ (p-JAM[np.argmin(np.linalg.norm(JAM-p, axis=1))]) > 0 else -g; c = JAM[np.argmin(np.linalg.norm(JAM-p, axis=1))]+A(-2.5, 0, 0)
    Q = [p]+[c+(A(1, 0, 0)*np.cos(a)+g*np.sin(a))*13+T_*w for a, w in zip(np.radians([50, 25, 0, -28, -52]), [1.2, 2.2, 3.4, 4.8, 6.2])]; Q[1:] = list(na(Q[1:], CJ, .8)); D('t-grzbietowa-pracia', gladz(rowno(krzywa(Q, 1.), 1.6), None, .8), (.45, .36), cz=1+n, od='t-grzbietowa-pracia', wezel=(GR, u), plec='m', krok=1.4, p=4)
ZO = S('Glans penis'); D('t-grzbietowa-pracia', [GR[-1]]+list(na([(6.5, -199, 733), (10, -196.5, 727), (13, -191.5, 721)], ZO, .7)), (.5, .36), cz=11, od='t-grzbietowa-pracia', wezel=(GR, 1.), plec='m', p=4)
D('t-grzbietowa-pracia', [GR[-1]]+list(na([(1.6, -200.5, 735.5), (0, -201, 735)], ZO, .7)), (.5, .5), cz=12, od='t-grzbietowa-pracia', wezel=(GR, 1.), plec='m', p=4)            # łuk zespalający w koronie żołędzi

# ---------------------------------------------------------------- narządy erekcyjne: kobieta (te same id, słabsze i krótsze)
OK = D('t-opuszki-pracia', [wez(SR, uo), (17.4, -84, 768.6), (16.4, -89, 763), (15, -95, 759.4)], (.85, .6), cz=21, wezel=(SR, uo), plec='k', widok=[-10, -40], p=2)
for n, PP in enumerate([[(13.4, -101, 758.6), (10, -107, 759.4), (6.4, -112, 761)], [(13.4, -90.5, 757.6), (12.8, -86, 755.6)], [(13, -97, 763), (10.4, -101, 765)]]): D('t-opuszki-pracia', [OK[-1]]+[A(*q) for q in PP], (.5, .36), cz=22+n, od='t-opuszki-pracia', wezel=(OK, 1.), plec='k', p=3)
D('t-cewki-moczowej', [wez(SR, uc), (5.4, -100.6, 768.8), (3.8, -104, 765.6), (2.4, -106.8, 761.4)], (.5, .36), cz=21, wezel=(SR, uc), plec='k', widok=[0, -30], p=3)
GK = D('t-gleboka-pracia', [wez(SR, .985), (5.4, -106, 769.6), (4, -111.6, 771), (3, -117.6, 771.6), (2.7, -122.6, 769.6), (2.6, -126, 766)], (.6, .36), cz=21, wezel=(SR, .985), plec='k', widok=[30, 0], p=2)
D('t-gleboka-pracia', [wez(GK, .12), (9.8, -97, 769.4), (13.8, -88.6, 767.8), (18.6, -80.6, 766.6)], (.45, .35), cz=22, od='t-gleboka-pracia', wezel=(GK, .12), plec='k', p=3)
D('t-grzbietowa-pracia', [SR[-1], (3.6, -106.4, 774.2), (3, -112.4, 777), (2.6, -118.6, 777), (2.4, -124.6, 774), (2.2, -128.6, 769)], (.6, .36), cz=21, wezel=(SR, 1.), plec='k', widok=[25, 25], p=2)

if __name__ == '__main__':
    from k3_odsun import odsun, kikuty                                                          # KONTROLA-3: naczynia, które się przenikały
    odsun(R, ('tt-krzyzowe-boczne', 'L', 2), [('brzuch', 't-odbytnicza-gorna', 'S', 1), (None, 'tt-krzyzowe-boczne', 'L', 11)], .3)
    odsun(R, ('t-krzyzowa-posrodkowa', 'S', 0), [('brzuch', 't-odbytnicza-gorna', 'S', 1)], .3)
    odsun(R, ('t-pecherzowa-dolna', 'L', 11), [(None, 't-nasieniowodu-t-maciczna', 'L', 15)], .3)
    kikuty(R)
    R.zapisz()
