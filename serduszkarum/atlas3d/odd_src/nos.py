"""Nos zewnętrzny, jama nosowa (światło jako pole odległości), małżowiny, przewody, zatoki, gardło. Paczka odd-glowa."""
from nar_g import *
import nar_g, trimesh, shapely
from shapely.geometry import Polygon, LineString, Point
from shapely.ops import unary_union
from scipy.ndimage import gaussian_filter as gf
P = Paczka('odd-glowa'); M = -.65; LU = 2*M; UP = np.array([0, 0, 1.])
BOCZ = dict(tnij=[1, 0, 0, -1.6], ukryj=['o-lemiesz', 'o-blaszka-pionowa', 'o-chrzastka-przegrody-nosa', 'o-wyrostek-tylny', 'o-czesc-bloniasta', 'o-przewod-wspolny', 'o-blaszka-sitowa', 'lemiesz', 'kosc-sitowa', 'malzowina-dolna'])
CZASZKA = ['kosc-czolowa', 'kosc-ciemieniowa', 'kosc-potyliczna', 'kosc-skroniowa', 'kosc-klinowa', 'kosc-sitowa', 'kosc-lzowa', 'kosc-nosowa', 'szczeka', 'kosc-podniebienna', 'kosc-jarzmowa', 'zuchwa', 'zeby-gorne', 'zeby-dolne', 'malzowina-dolna', 'lemiesz']
MN = ['o-m-podluzny-nosa', 'o-czesc-poprzeczna-mn', 'o-czesc-skrzydlowa-mn', 'o-obnizacz-przegrody', 'o-dzwigacz-wargi-skrzydla', 'o-nos-zewnetrzny']
ZSC = dict(szklo=CZASZKA, ukryj=MN); CZOL = dict(tnij=[0, 1, 0, 148.], ukryj=MN)          # zatoki w szklistej czaszce; przekrój czołowy przez środek małżowin
PRZEG = dict(tnij=[-1, 0, 0, 1.6], ukryj=['kosc-sitowa', 'lemiesz', 'o-przewod-wspolny']); WB, WS = [-90, 4], [90, 4]        # ściana boczna (lewa, widziana od środka) i przegroda (jej strona lewa)
def X(v): return v[..., 0]-M
def li(z, *w): a = np.array(sorted(w), float); return np.interp(z, a[:, 0], a[:, 1])
def zN(S, k, pr): n = normalne(*S); tr = cKDTree(S[0]); return lambda q: pr-n[tr.query(q)[1]]@(np.array(k, float)/np.linalg.norm(k))
def obsz(id_, st, S, *F, cel=260, d=.3, bar='obszar', lt=1, gr=0., prog=.12, **k):
    v, t = tnij(*S, *F)
    if not len(t): print('PUSTY OBSZAR', id_); return
    k_, l = skladowe(v, t); c = np.bincount(l, minlength=k_); v, t = zwarta(v, t[c[l] >= prog*c.max()]); v = odsun(v, t, d)
    if gr: v, t = grubo(v, t, gr)
    P.bryla(id_, st, v, t, bar, cel=cel, l=LU, bl=.15, lt=lt, **k)
def drz(nazwy, krok, lo, hi):
    """drzewo punktów kości przycięte do pudełka (szybkie odległości)"""
    W_ = np.concatenate([baza_(n_, 1.2, .5)[0] if krok >= 1.2 else zagesc(*baza_(n_, 1.2, .5), krok)[0] for n_ in nazwy if pliki(n_)]); return cKDTree(W_[np.all((W_ > np.array(lo)-3) & (W_ < np.array(hi)+3), 1)])
def odl_(tr, p, gr=2.5): return np.minimum(tr.query(p, distance_upper_bound=gr)[0], 9.)
def lin(id_, st, Q, r=.5, **k): P.linia(id_, st, Q, r, l=LU, **k)
# ---------------------------------------------------------------- skóra nosa
z_ = np.load(T3+'/odd_src/_skora_nos.npz'); SK = (z_['v'].astype('f8'), z_['t'].astype('i8')); SK = zgrzej(*SK, 1e-3); SK = zagesc(*SK, 1.3)[:2]; zS = Pw(*SK); SNN = normalne(*SK); trS = cKDTree(SK[0])
def ns(x_, z__, nad=.35): q = zS.rzut((M+x_, -262, z__), (0, 1, 0)); return q[0]+[0, -nad, 0]
def naskore(pts, nad=.35, krok=1.): Q = krzywa([ns(*p) for p in pts], krok); p, _, n = zS.naj(Q); return p+n*nad
def pod(v, gl_=1.4):
    """chowa wystające fragmenty pod skórę (co najmniej gl_ mm głęboko)"""
    d, i = trS.query(v); g = np.einsum('ij,ij->i', SK[0][i]-v, SNN[i]); m = (d < 14) & (g < gl_); r = v.copy(); r[m] -= SNN[i][m]*np.clip(gl_-g[m], 0, 2.4)[:, None]; return r
def cofnij(v): q = np.clip((-176-v[:, 1])/30, 0, 1); return v+np.stack([0*q, 4.4*q, 1.6*q], 1)
obrys = Polygon([(0, 1534), (5, 1530), (7.5, 1520), (11, 1510), (15.2, 1500), (17.6, 1492), (18.4, 1484), (16.6, 1478), (10, 1475.4), (4, 1474.4), (0, 1474.2)])      # nos w rzucie od przodu (połowa)
def w_ob(pl): return lambda q: np.where(shapely.contains_xy(pl, np.abs(X(q)), q[:, 2]), -1, 1)*shapely.distance(pl.exterior, shapely.points(np.abs(X(q)), q[:, 2]))
NZ = lambda q: np.maximum(w_ob(obrys)(q), q[:, 1]+166)
obsz('o-nos-zewnetrzny', 'S', SK, NZ, cel=1500, bar='sluzowka', d=.0, gr=.5, lt=0, p=1, widok=[35, 5]); obsz('o-warstwa-skorna-zewnetrzna', 'S', SK, NZ, cel=700, widok=[35, 5])
tip = ns(0, 1488, 0); nas = ns(0, 1529, 0); ala = ns(14, 1484, 0)
F_ala = lambda q: np.maximum.reduce([w_ob(Polygon([(8.5, 1493.5), (13, 1494.5), (17, 1491), (18.2, 1484), (16.6, 1478.2), (11, 1475.8), (8.6, 1480)]))(q), q[:, 1]+166])
obsz('o-grzbiet-nosa', 'S', SK, NZ, lambda q: np.abs(X(q))-3.4, lambda q: 1492.5-q[:, 2], cel=260, widok=[20, 10]); obsz('o-powierzchnie-boczne-nosa', 'LP', SK, NZ, lambda q: 3.6-X(q), lambda q: 1494.6-q[:, 2], cel=260, widok=[60, 5]); obsz('o-skrzydla-nosa', 'LP', SK, NZ, F_ala, lambda q: -X(q), cel=240, widok=[60, 0])
obsz('o-koniec-nosa', 'S', SK, NZ, kula(tip, 8.2), lambda q: q[:, 2]-1492.3, cel=200, widok=[20, 0]); obsz('o-nasada-nosa', 'S', SK, kula(nas, 7.2), cel=160, widok=[20, 10]); obsz('o-podstawa-nosa', 'S', SK, NZ, lambda q: q[:, 2]-1482.5, zN(SK, (0, -.35, -1), .45), cel=260, widok=[0, -45])
lin('o-brzegi-boczne-nosa', 'LP', naskore([(6.5, 1528), (9.6, 1517), (13.4, 1506), (17.4, 1494.5), (18.8, 1486)]), .5, widok=[55, 5]); lin('o-rowek-skrzydlowy', 'LP', naskore([(8.4, 1484), (8.8, 1490), (12, 1494.6), (16, 1493.6)]), .5, widok=[55, 5]); lin('o-bruzda-nosowo-skrzydlowa', 'LP', naskore([(16.6, 1494), (18.6, 1488), (17.8, 1480.6), (15.4, 1477)]), .5, widok=[55, 0]); lin('o-bruzda-nosowo-wargowa', 'LP', naskore([(18.8, 1487), (23, 1479), (27.5, 1469), (30, 1459)]), .55, widok=[40, 0])
nz = np.array([[M+7.4+2.9*np.cos(a)-1.3*np.sin(a)*-1, -191.4+5.4*np.sin(a), 0] for a in np.linspace(0, 2*np.pi, 41)]); nz[:, 2] = 1474.2+(-186-nz[:, 1])*.36; nz[-1] = nz[0]; lin('o-nozdrza-przednie', 'LP', nz, .55, p=2, widok=[0, -55]); nzs = nz[:-1].mean(0); print('nozdrze', nzs.round(1), 'czubek', tip.round(1), 'nasada', nas.round(1))
rng = np.random.default_rng(5)
for i in range(9): a = nz[int(i*4.4)]; b = nzs+[0, 0, 3.4]; lin('o-wlosy-nozdrzy', 'LP', krzywa([a+(nzs-a)*.05+[0, 0, 1.2], a+(b-a)*.35+[0, 0, .2], a+(b-a)*.62+[0, 0, -1.1]], .5), .12, p=4, widok=[0, -55])
# ---------------------------------------------------------------- szkielet nosa
def poc(S, F, gr=.4): v, t = tnij(*S, F); return v, t
KN = baza_('Left nasal bone', 1.2, .7); P.bryla('o-kosci-nosowe', 'LP', *KN, 'kosc', cel=420, l=LU, p=2, widok=[35, 10]); KS = {s: baza_(s+' maxilla', 1.4, .6) for s in ('Left', 'Right')}; SZ = KS['Left']
obsz('o-wyrostek-czolowy-szczeki', 'LP', SZ, lambda q: np.maximum.reduce([1503-q[:, 2], X(q)-19, q[:, 1]+155]), cel=300, bar='kosc', widok=[45, 5], gr=.5)
kn = SZ[0][(np.abs(X(SZ[0])) < 2.6) & (SZ[0][:, 2] > 1474) & (SZ[0][:, 2] < 1492)]; kn = kn[np.argmin(kn[:, 1])]; print('kolec', kn.round(1)); obsz('o-kolec-nosowy-przedni', 'S', polacz(SZ, KS['Right']), kula(kn+[0, 1.5, 0], 4.4), cel=160, bar='kosc', widok=[40, 0], gr=.4)
zSZ, zKN = Pw(*SZ), Pw(*KN); wn = []
for zz in np.arange(kn[2]+1., 1509, 1.5):
    for xx in np.arange(.4, 20, .25):
        q = zSZ.rzut((M+xx, -230, zz), (0, 1, 0))
        if len(q) and q[0][1] < -158: wn.append(q[0]); break
wn = np.array(wn); gw = krzywa(np.vstack([kn+[.6, 0, .4], wn[1::3], wn[-1:]]), .8); lin('o-wciecie-nosowe', 'LP', gw+[0, -.5, 0], .55, widok=[30, 5]); dk = []
for xx in np.arange(7.5, .3, -1.):
    L = [zKN.rzut((M+xx, -230, zz), (0, 1, 0)) for zz in np.arange(1496, 1520, .5)]; L = [q[0] for q in L if len(q)]
    if L: dk.append(L[0])
lw = krzywa(np.vstack([gw[::6], np.array(dk)[::2], [[M, dk[-1][1]-.3, dk[-1][2]+.3]]]), .8); lin('o-otwor-gruszkowaty', 'S', rowno(np.vstack([lw, (lw*[-1, 1, 1]+[LU, 0, 0])[::-1]]), 1.)+[0, -.7, 0], .6, p=2, widok=[0, 5]); print('otwór gruszkowaty', gw[0].round(1), gw[-1].round(1), dk[-1])
def zarys(S, os_=(1, 2)):
    v, t = S; w = v[:, os_]; T_ = [Polygon(w[f]) for f in t]; u = unary_union([q.buffer(.02) for q in T_ if q.area > 1e-5]); u = max(u.geoms, key=lambda g: g.area) if u.geom_type != 'Polygon' else u; return np.array(u.exterior.coords)
def odc(R_, a, b, kr=None):
    """część obrysu R_ od punktu a do b (krótsza albo przechodząca najbliżej punktu kr)"""
    i, j = (int(np.argmin(np.linalg.norm(R_-c, axis=1))) for c in (a, b)); n = len(R_)-1; A_ = R_[[(i+k) % n for k in range((j-i) % n+1)]]; B_ = R_[[(i-k) % n for k in range((i-j) % n+1)]]; dl = lambda q: np.linalg.norm(np.diff(q, axis=0), axis=1).sum() if len(q) > 1 else 0; dk_ = lambda q: np.linalg.norm(q-kr, axis=1).min(); return min((A_, B_), key=dl if kr is None else dk_)
def na3(S, L, x_, os_=(1, 2)): tr = cKDTree(S[0][:, os_]); q = np.zeros((len(L), 3)); q[:, os_[0]], q[:, os_[1]] = L[:, 0], L[:, 1]; k_ = [i for i in range(3) if i not in os_][0]; q[:, k_] = [S[0][tr.query_ball_point(p, 1.2) or [tr.query(p)[1]], k_].mean() for p in L] if x_ is None else x_; return q
PC = baza_('Septal nasal cartilage', .9, .4); PC = (cofnij(PC[0]), PC[1]); P.bryla('o-chrzastka-przegrody-nosa', 'S', *PC, 'chrzastka', cel=700, p=2, widok=WS, sc=PRZEG); P.b.append(dict(i='o-czesc-chrzestna', s='S', pak=P.pak, ob='o-chrzastka-przegrody-nosa', bar='chrzastka', widok=WS, sc=PRZEG))
R_ = zarys(PC); sr = R_.mean(0); kr = lambda k: R_[np.argmax((R_-sr)@np.array(k, float))]; Kg, Kp, Kd, Kt = kr((-.05, 1.)), kr((-1., .25)), kr((-.15, -1.)), kr((1., -.05)); print('kąty', Kg.round(1), Kp.round(1), Kd.round(1), Kt.round(1))
for id_, a, b, s_ in (('tylno-gorny', Kg, Kt, (1, .6)), ('tylno-dolny', Kt, Kd, (.6, -1)), ('przednio-gorny', Kg, Kp, (-1, .6)), ('przednio-dolny', Kp, Kd, (-1, -.8))): L = odc(R_, a, b, (a+b)/2+np.array(s_)*1.5); lin('o-cpn-brzeg-'+id_, 'S', gl_ if False else na3(PC, rown(krzywa(rown(L, max(5, len(L)//5)), .8), max(8, int(np.linalg.norm(a-b)))), M), .5, widok=WS, sc=PRZEG)
for id_, a in (('przedni', Kp), ('gorny', Kg), ('dolny', Kd), ('tylny', Kt)): P.punkt('o-cpn-kat-'+id_, 'S', (M, *a), (1, 0, 0), 1.3, widok=WS, sc=PRZEG)
P.bryla('o-wyrostek-tylny', 'S', *tasma(krzywa([(M, *Kt)-np.array([0, 2.5, -.3]), (M, Kt[0]+5, Kt[1]-.4), (M, Kt[0]+14, Kt[1]+1.6)], .7), (1, 0, 0), [5.5, 3.6, 1.2], [1.4, 1.2, .8]), 'chrzastka', cel=160, p=3, widok=WS, sc=PRZEG)
CB = baza_('Left lateral nasal cartilage', .8, .4); CB = (pod(cofnij(CB[0])), CB[1]); P.bryla('o-chrzastka-boczna-nosa', 'LP', *CB, 'chrzastka', cel=480, l=LU, p=2, widok=[55, 5]); SW = baza_('Left major alar cartilage', .7, .4); SW = (pod(cofnij(SW[0])), SW[1]); P.bryla('o-chrzastka-skrzydlowa-wieksza', 'LP', *SW, 'chrzastka', cel=700, l=LU, p=2, widok=[45, -5])
RB = zarys(CB); sr = RB.mean(0); kr = lambda k: RB[np.argmax((RB-sr)@np.array(k, float))]; b1, b2, b3 = kr((-.1, 1.)), kr((-1., -.5)), kr((1., -.45))
for id_, a, b in (('gorny', b1, b3), ('dolny', b3, b2), ('przysrodkowy', b1, b2)): L = odc(RB, a, b, (a+b)/2+((a+b)/2-sr)*.6); q = na3(CB, rown(krzywa(rown(L, 7), .8), max(8, int(np.linalg.norm(a-b)))), None); p_, _, n_ = Pw(*CB).naj(q); lin('o-cbn-brzeg-'+id_, 'LP', p_+n_*.2, .45, widok=[60, 5])
sx = float(SW[0][:, 0].min()); obsz('o-odnoga-boczna', 'LP', SW, lambda q: 4.3-X(q), cel=300, widok=[60, 0]); obsz('o-odnoga-przysrodkowa', 'LP', SW, lambda q: X(q)-4.1, cel=260, widok=[10, -45])
ik = trimesh.creation.icosphere(2, 1.); mn = [ik.vertices*r+pod(np.array([c_]), 2.6)[0] for r, c_ in (((1.9, 2.3, 1.2), (12.2, -184.5, 1488.5)), ((1.5, 1.8, 1.), (14., -181, 1486.2)), ((1.2, 1.5, .9), (14.2, -180.2, 1483.4)))]; P.bryla('o-chrzastki-skrzydlowe-mniejsze', 'LP', *polacz(*[(m, np.array(ik.faces, 'i8')) for m in mn]), 'chrzastka', cel=360, l=LU, p=3, widok=[65, 0])
P.bryla('o-chrzastka-przylemieszowa', 'LP', *tasma(krzywa([(M+1.9, Kd[0]+1.5, Kd[1]+1.4), (M+1.9, Kd[0]+7, Kd[1]+1.2), (M+1.8, Kd[0]+13, Kd[1]+2.4)], .7), (1, 0, 0), [1.6, 2.2, 1.2], 1.), 'chrzastka', cel=140, l=LU, p=3, widok=WS, sc=PRZEG)
bw = plachta([[ns(8, 1488.5, -2.2), ns(12.5, 1491.5, -2.2), ns(16., 1489.5, -2.2)], [ns(9.6, 1482.5, -2.), ns(13.4, 1485.5, -2.), ns(17., 1484., -2.)], [ns(10.6, 1477.6, -1.8), ns(13.6, 1478.4, -1.8), ns(16.2, 1479.4, -1.8)]], .5, 1.3); P.bryla('o-blona-wloknista-nosa', 'LP', *bw, 'blona', cel=240, l=LU, p=3, widok=[60, 0])
# mięśnie: pod skórą
def mn_(id_, pts, szer, gr=(.35, 1.1, 1.2, 1.1, .35), **k): Q = naskore(pts, -1.7, .9); P.bryla(id_, 'LP', *tasma(Q, zS.naj(Q)[2], szer, gr, 10), 'miesien', cel=260, l=LU, p=3, widok=[50, 5], **k)
mn_('o-m-podluzny-nosa', [(2.6, 1537), (2.8, 1528), (3., 1518), (2.8, 1508)], [6., 5., 4.6, 3.4]); mn_('o-czesc-poprzeczna-mn', [(17, 1488), (13.6, 1496), (8, 1502), (.6, 1504)], [4., 6., 8., 9.5]); mn_('o-czesc-skrzydlowa-mn', [(15., 1473), (15.6, 1478), (14.6, 1484)], [5.5, 5., 4.]); mn_('o-obnizacz-przegrody', [(4.6, 1470.5), (3.4, 1474.5), (1.6, 1478.5)], [3.4, 2.8, 2.]); mn_('o-dzwigacz-wargi-skrzydla', [(8.6, 1524), (12, 1512), (17., 1499), (20.4, 1485), (22, 1471)], [3., 4., 4.4, 4.8, 5.])
# ---------------------------------------------------------------- światło jamy nosowej (połowa lewa: X > 0)
h = .5; S3 = Siatka3((M-1., -207, 1462), (M+18, -95, 1531), h); Q = S3.punkty(); QX, y, z = Q[..., 0]-M, Q[..., 1], Q[..., 2]; y1, z1 = y[0], z[0]
fl = li(y1, (-207, 1477.2), (-199, 1476.4), (-184, 1476.6), (-179, 1480.6), (-172, 1480.4), (-150, 1479.8), (-128, 1479.6), (-95, 1479.6)); ro_ = li(y1, (-207, 1480), (-202, 1488), (-195, 1494.2), (-186, 1503), (-177, 1513), (-168, 1519.5), (-158, 1523.2), (-135, 1523.4), (-129.5, 1518), (-125.5, 1511), (-123, 1505.5), (-95, 1504))
W = li(z1, (1476, 11.5), (1479.6, 11), (1482, 13.), (1488, 14.4), (1496, 14.2), (1502, 13.), (1506, 11.6), (1508.6, 8.6), (1513, 7.8), (1516, 6.2), (1519, 4.9), (1522, 3.7), (1525, 3.)); fy = li(y1, (-207, .1), (-203.5, .42), (-199, .7), (-190, .86), (-184, .74), (-181, .6), (-176, .62), (-169, .86), (-163, 1.), (-95, 1.)); W = W*fy
W = np.where(y1 > -131, np.minimum(W, li(y1, (-131, 14), (-126, 12.5), (-95, 12.5))), W); sep = np.where(y1 < -112, 1.45, -3.)
def el(a, b, k=1.): return gmin(a, b, k)
SEP = sep[None]-QX; kr_ = np.maximum.reduce([QX-W[None], fl[None]-z, z-ro_[None], -(y+206.5)])       # obwiednia
PUD = ((M-1, -207, 1462), (M+18, -95, 1531)); KO = drz(('Left maxilla', 'Left palatine bone', 'Left lacrimal bone', 'Left nasal bone', 'Sphenoid bone'), .7, *PUD); m_ = kr_ < 1.2; dK = np.full(kr_.shape, 9.); dK[m_] = odl_(KO, Q[m_]); dK[(QX < 2.6) | (y > -122) | ((z < 1482.5) & (QX < 6))] = 9.; kr_ = np.maximum(kr_, .85-dK); KO2 = drz(('Frontal bone', 'Left nasal bone', 'Right nasal bone'), .7, *PUD); d2_ = np.full(kr_.shape, 9.); d2_[m_] = odl_(KO2, Q[m_]); kr_ = np.maximum(kr_, .8-d2_)
tyl = lambda zz: li(zz, (1510, -110), (1500, -102), (1480, -99), (1460, -95), (1440, -92), (1415, -90), (1385, -88.5))
podn = li(y1, (-207, 1470), (-129, 1479.6), (-120, 1477.5), (-111, 1472.5), (-103, 1465), (-95, 1463)); kr_ = np.maximum(kr_, np.maximum(podn[None]-z, y-tyl(z)))
KRB = kr_; kr_ = np.maximum(kr_, SEP)          # KRB = bez granicy przegrody
# małżowiny: przekrój w płaszczyźnie (X, z), przeciągnięty wzdłuż y
def malz(pkt, yz, r, sk):
    """pkt: łamana (X, z) względem zawieszenia; yz: [(y, dz, skala)] – przebieg; r: grubość"""
    a = np.array(sorted(yz), float); s = np.interp(y1[:, 0], a[:, 0], a[:, 2]); dz = np.interp(y1[:, 0], a[:, 0], a[:, 1]); F = np.full(QX.shape, 9.); K = np.array(pkt, float)
    for j in range(QX.shape[1]):
        yy = y1[j, 0]
        if yy < a[0, 0]-2 or yy > a[-1, 0]+2: continue
        s_ = max(s[j], .05); w_ = K.copy(); w_[:, 0] = K[0, 0]+(K[:, 0]-K[0, 0])*s_; w_[:, 1] = K[0, 1]+dz[j]+(K[:, 1]-K[0, 1])*s_; q = np.stack([QX[:, j], z[:, j]], -1); d = np.full(q.shape[:-1], 99.)
        for A_, B_ in zip(w_[:-1], w_[1:]): e = B_-A_; u = np.clip(((q-A_)@e)/(e@e), 0, 1); d = np.minimum(d, np.linalg.norm(q-A_-u[..., None]*e, axis=-1))
        kon = max(0, a[0, 0]-yy, yy-a[-1, 0]); F[:, j] = np.hypot(d, kon*1.3)-r*(.55+.45*min(1, s_*1.2))
    return F
MD = malz([(15.6, 1496.2), (11, 1497.4), (7.6, 1495.6), (6.0, 1491.6), (6.3, 1487.8), (8.6, 1485.6)], [(-169.5, -3.2, .35), (-165, -1.4, .8), (-157, 0, 1.), (-143, .4, .98), (-134, -.6, .75), (-129.5, -2.2, .3)], 1.75, 1)
MS = malz([(9.4, 1510.4), (6.6, 1509.6), (5.0, 1505.6), (4.9, 1501.4), (6.6, 1498.8), (8.6, 1499.6)], [(-166, 1.6, .45), (-161, 2.4, .85), (-152, 1.4, 1.), (-140, -.6, .95), (-131, -3., .7), (-126.5, -4.6, .3)], 1.35, 1)
MG = malz([(8.4, 1517.6), (5.6, 1517.2), (4.1, 1514.8), (4.6, 1512.2), (6.2, 1511.8)], [(-147.5, 1.6, .3), (-143, 1., .85), (-136, 0, 1.), (-130, -2., .7), (-127, -3.4, .3)], 1.05, 1)
puszka = np.linalg.norm((np.stack([QX, y, z], -1)-[13.4, -148.5, 1505.2])/[3.4, 6.6, 3.5], axis=-1)*3.4-3.4; hacz = [(12.9, -160.5, 1508.5), (12.6, -158.2, 1502.6), (12.7, -152.4, 1499.3), (13.0, -144.5, 1498.7), (13.4, -139.5, 1499.6)]; HAC = kapsula([np.array(p_)+[M, 0, 0] for p_ in hacz], [.8, 1.15, 1.2, 1.1, .7], .5)(Q)
LUM = np.maximum.reduce([kr_, -gmin(MD, MS, .4), -MG, -puszka, -HAC]); LUM = gf(LUM, .9)
def pow_(id_, st, F, bar, cel, sm=.7, wg=.6, **k):
    v, t = S3.pow(gf(np.maximum(F, 0*F-50), sm))
    if not len(t): print('PUSTE', id_); return
    k_, l = skladowe(v, t); c = np.bincount(l, minlength=k_); v, t = zwarta(v, t[c[l] >= .2*c.max()]); P.bryla(id_, st, wygladz(v, t, wg), t, bar, cel=cel, l=LU, bl=.25, **k)
lm = S3.pow(LUM); k_, l_ = skladowe(*lm); lm = zwarta(lm[0], lm[1][l_ == np.argmax(np.bincount(l_))]); lm = (wygladz(*lm, .7), lm[1][:, ::-1])          # ściana widziana od środka
bs = tnij(*lm, lambda q: 2.1-X(q), lambda q: 1477.6-q[:, 2], lambda q: q[:, 1]+123); bs = (bs[0]-normalne(*bs)*.4, bs[1]); P.bryla('o-blona-sluzowa-jamy-nosowej', 'LP', *grubo(*bs, .7), 'sluzowka', cel=4600, l=LU, bl=.15, p=2, lt=0, widok=WB, sc=BOCZ); BEZ = dict(BOCZ, ukryj=BOCZ['ukryj']+['o-przewod-dolny', 'o-przewod-srodkowy', 'o-przewod-gorny', 'o-przedsionek-przewodu-srodkowego', 'o-zachylek-przedni', 'o-grobla-nosa', 'o-gruczoly-nosowe', 'o-malzowina-srodkowa', 'o-malzowina-dolna', 'o-blona-sluzowa-jamy-nosowej'], pokaz=['sciana-pod-malzowinami'])
LB = gf(np.maximum.reduce([kr_, -puszka, -HAC]), .9); lb = S3.pow(LB); lb = (wygladz(*lb, .7), lb[1][:, ::-1]); b2 = tnij(*lb, lambda q: 3.4-X(q), lambda q: 1477.6-q[:, 2], lambda q: q[:, 1]+124, lambda q: -172-q[:, 1]); P.bryla('sciana-pod-malzowinami', 'LP', *grubo(b2[0]-normalne(*b2)*.4, b2[1], .7), 'sluzowka', cel=2200, l=LU, bl=.15); P.b = [b for b in P.b if b['i'] != 'sciana-pod-malzowinami']
ls_ = S3.pow(gf(np.maximum.reduce([KRB, 1.0-QX, -puszka, -HAC, y+123.6]), .8)); k_, l_ = skladowe(*ls_); ls_ = zwarta(ls_[0], ls_[1][l_ == np.argmax(np.bincount(l_))]); P.bryla('swiatlo-nosa', 'LP', wygladz(*ls_, .6), ls_[1], 'jama', cel=2400, l=LU, bl=.2); P.b = [b for b in P.b if b['i'] != 'swiatlo-nosa']          # powietrze: silnik wycina nim dziurę w przekroju i rysuje ścianę pod małżowinami
yo = lambda a, b: np.maximum(a-y, y-b); wz = lambda F, a, b: np.maximum(F, yo(a, b))
pow_('o-malzowina-dolna', 'LP', np.maximum(MD, QX-15.), 'sluzowka', 900, p=2, lt=0, widok=WB, sc=BOCZ); pow_('o-malzowina-srodkowa', 'LP', np.maximum(MS, QX-9.6), 'sluzowka', 900, p=2, lt=0, widok=WB, sc=BOCZ); pow_('o-malzowina-gorna', 'LP', np.maximum(MG, QX-8.6), 'sluzowka', 500, p=2, lt=0, widok=WB, sc=BOCZ)
ds = np.interp(y1[:, 0], [-169.5, -157, -143, -129.5], [1493, 1496.4, 1496.6, 1494])[None, :, None]; PD = np.maximum.reduce([LUM, z-ds, yo(-170, -131), 6.2-QX]); pow_('o-przewod-dolny', 'LP', PD, 'przewod', 900, p=2, lt=0, widok=WB, sc=BOCZ)
ms = np.interp(y1[:, 0], [-166, -152, -140, -127], [1511.5, 1510.5, 1508.8, 1505])[None, :, None]; PS = np.maximum.reduce([LUM, z-ms, ds+1.-z, yo(-167, -128), 5.2-QX]); pow_('o-przewod-srodkowy', 'LP', PS, 'przewod', 900, p=2, lt=0, widok=WB, sc=BOCZ)
mg = np.interp(y1[:, 0], [-147, -136, -127], [1517.5, 1516.5, 1513])[None, :, None]; PG = np.maximum.reduce([LUM, z-mg, ms+.4-z, yo(-148, -127.5), 3.9-QX]); pow_('o-przewod-gorny', 'LP', PG, 'przewod', 420, p=2, lt=0, widok=WB, sc=BOCZ)
pow_('o-zachylek-klinowo-sitowy', 'LP', np.maximum.reduce([LUM, mg-.4-z, yo(-134.5, -122), 2.6-QX]), 'przewod', 300, p=2, lt=0, widok=WB, sc=BOCZ); pow_('o-rowek-wechowy', 'LP', np.maximum.reduce([LUM, 1512.5-z, yo(-162, -135), QX-4.4, 2.6-QX]), 'obszar', 300, p=3, lt=0, widok=WB, sc=BOCZ)
pow_('o-przewod-wspolny', 'LP', np.maximum.reduce([LUM, QX-4.4, yo(-172, -131.5), z-1522]), 'przewod', 900, p=2, lt=0, widok=[-62, 12], sc=dict(BOCZ, tnij=[1, 0, 0, -.6], ukryj=[i for i in BOCZ['ukryj'] if i != 'o-przewod-wspolny'])); pow_('o-przewod-nosowo-gardlowy', 'LP', np.maximum.reduce([LUM, yo(-130.5, -124.5), z-1507., 2.6-QX]), 'przewod', 420, p=2, lt=0, widok=WB, sc=BOCZ)
pow_('o-grobla-nosa', 'LP', np.maximum.reduce([LUM, yo(-176, -167.5), np.abs(z-1500.5+(y+171)*.2)-5.5, 3.-QX]), 'przewod', 260, p=3, lt=0, widok=WB, sc=BOCZ); pow_('o-przedsionek-przewodu-srodkowego', 'LP', np.maximum.reduce([LUM, yo(-168.5, -161.5), np.abs(z-1501.5)-4.5, 4.6-QX]), 'przewod', 240, p=3, lt=0, widok=WB, sc=BOCZ); pow_('o-zachylek-przedni', 'LP', np.maximum.reduce([LUM, yo(-165.5, -156), 1505.6-z, z-ms, 5.4-QX]), 'przewod', 220, p=3, lt=0, widok=WB, sc=BEZ)
VP = np.maximum.reduce([LUM, y+181.5, 2.6-QX]); pow_('o-przedsionek-nosa', 'LP', VP, 'przewod', 560, p=2, lt=0, widok=WB, sc=BOCZ); pow_('o-zachylek-wierzcholka-nosa', 'LP', np.maximum(VP, y+199.6), 'obszar', 200, p=3, lt=0, widok=WB, sc=BOCZ); pow_('o-rowek-nosowo-gardlowy', 'LP', np.maximum.reduce([LUM, yo(-129.5, -126), np.abs(z-1492.)-10, 10.4-QX]), 'obszar', 200, p=3, lt=0, widok=WB, sc=BOCZ)
obsz('o-warstwa-skorna-wewnetrzna', 'LP', lm, lambda q: q[:, 1]+182, lambda q: 1.5-X(q), cel=300, widok=WB, sc=BOCZ)
def przekroj(a, n, F=LUM, r=30):
    """zarys światła w płaszczyźnie (punkt a, normalna n) -> zamknięta łamana (największa składowa)"""
    m = trimesh.Trimesh(*S3.pow(F), process=False).section(n, a); L = [np.array(q) for q in m.discrete]; return max(L, key=lambda q: np.linalg.norm(np.diff(q, axis=0), axis=1).sum())
lin('o-prog-nosa', 'LP', gf(rowno(przekroj((0, -181.5, 1490), (0, 1, 0)), .8), (1, 0)), .5, p=3, widok=WB, sc=BOCZ); a_ = np.linspace(0, 2*np.pi, 49); sg_ = lambda c_: np.sign(c_)*np.abs(c_)**.62; L = np.stack([M+6.5+5.0*sg_(np.cos(a_)), np.full(49, -124.8), 1492.2+11.9*sg_(np.sin(a_))], 1); lin('o-nozdrza-tylne', 'LP', L, .6, p=1, widok=[180, 5], sc=dict(tnij=[0, -1, 0, -122.]))
# części małżowin i ścian
def os_m(pk, yz, i): a = np.array(sorted(yz), float); ys = np.linspace(a[0, 0], a[-1, 0], 30); K = np.array(pk, float); s = np.interp(ys, a[:, 0], a[:, 2]); dz = np.interp(ys, a[:, 0], a[:, 1]); return np.stack([M+K[0, 0]+(K[i, 0]-K[0, 0])*s, ys, K[0, 1]+dz+(K[i, 1]-K[0, 1])*s], 1)
PMD = [(15.6, 1496.2), (11, 1497.4), (7.6, 1495.6), (6.0, 1491.6), (6.3, 1487.8), (8.6, 1485.6)]; YMD = [(-169.5, -3.2, .35), (-165, -1.4, .8), (-157, 0, 1.), (-143, .4, .98), (-134, -.6, .75), (-129.5, -2.2, .3)]; PMS = [(9.4, 1510.4), (6.6, 1509.6), (5.0, 1505.6), (4.9, 1501.4), (6.6, 1498.8), (8.6, 1499.6)]; YMS = [(-166, 1.6, .45), (-161, 2.4, .85), (-152, 1.4, 1.), (-140, -.6, .95), (-131, -3., .7), (-126.5, -4.6, .3)]
bd = os_m(PMD, YMD, 4); bm = os_m(PMS, YMS, 4); lin('o-md-wolny-brzeg', 'LP', bd+[-.9, 0, -1.6], .5, p=3, widok=WB, sc=BOCZ); P.punkt('o-md-koniec-przedni', 'LP', bd[0]+[-2., -1.4, 1.5], (-1, 0, 0), 1.7, l=LU, widok=WB, sc=BOCZ); P.punkt('o-md-koniec-tylny', 'LP', bd[-1]+[-2., 1.2, 1.5], (-1, 0, 0), 1.7, l=LU, widok=WB, sc=BOCZ)
lin('o-ms-brzeg-dolny', 'LP', bm[4:]+[-.8, 0, -1.2], .5, p=3, widok=WB, sc=BOCZ); mp = os_m(PMS, YMS, 3)[0]; mz = os_m(PMS, YMS, 0)[0]; lin('o-ms-brzeg-przedni', 'LP', krzywa([mz+[-1.6, -1.6, 1.], (mz+mp)/2+[-1.8, -2.4, 0], bm[4]+[-.8, -.8, -1.]], .7), .5, p=3, widok=WB, sc=BOCZ); P.punkt('o-ms-koniec-tylny', 'LP', bm[-1]+[-1.8, 1., .8], (-1, 0, 0), 1.6, l=LU, widok=WB, sc=BOCZ)
pow_('o-puszka-sitowa', 'LP', np.maximum(puszka, QX-14.6), 'sluzowka', 380, p=3, lt=0, widok=WB, sc=BEZ); H = krzywa([np.array(p_)+[M, 0, 0] for p_ in hacz], .8); P.bryla('o-wyrostek-haczykowaty', 'LP', *tasma(H, (1, 0, 0), [2.2, 2.9, 2.9, 2.6, 1.5], [1.5, 1.7, 1.8, 1.6, 1.]), 'sluzowka', cel=260, l=LU, p=3, lt=0, widok=WB, sc=BEZ)
zBl = Pw(lb[0], lb[1])
def nasc(L, nad=.35, wyg=1.2):
    W_ = []
    for p_ in L: q = zBl.rzut((M+4.2, p_[1], p_[2]), (1, 0, 0)); W_.append([q[0][0]-nad if len(q) else p_[0], p_[1], p_[2]])
    W_ = np.array(W_); W_[:, 0] = gf(W_[:, 0], wyg, mode='nearest'); return W_
rz = krzywa([np.array(p_)+[M, 0, 0] for p_ in [(11.6, -157.4, 1508.8), (11.4, -156.2, 1504.4), (11.4, -151.8, 1501.4), (11.6, -145.4, 1500.5), (12., -140.6, 1501.6)]], .8); lin('o-rozwor-polksiezycowaty', 'LP', nasc(rz), [.5, .8, .9, .8, .5], p=2, widok=WB, sc=BEZ); P.bryla('o-lejek-sitowy', 'LP', *tasma(rz+[1.7, .1, -.3], (1, .2, 0), [1.6, 2.2, 2.4, 2.2, 1.4], 2.2, 10), 'przewod', cel=260, l=LU, p=3, lt=0, widok=[-70, 15], sc=BEZ)
zB = Pw(*lb); prz = lambda y_, z__: zB.naj((M+12, y_, z__))[0][0]
for id_, p_, r in (('o-ciemiaczko-przednie', (-152.5, 1497.2), 1.9), ('o-ciemiaczko-tylne', (-138.6, 1504.), 2.2)): q = prz(*p_); obsz(id_, 'LP', lb, kula(q, r*1.5), cel=90, d=.2, widok=WB, sc=BEZ)
q = prz(-148., 1501.); L = [(M+13.4, *c_) for c_ in [(-157, 1504), (-155, 1498), (-147, 1496.4), (-138, 1498), (-136, 1504), (-141, 1508.6), (-150, 1509.4), (-157, 1504)]]; lin('o-rozwor-szczekowy', 'LP', nasc(krzywa(L, .8), .3), .4, p=3, widok=WB, sc=BEZ)
nl = wczytaj('Left nasolacrimal duct'); ld = nl[0][np.argmin(nl[0][:, 2])]; dol = zB.naj((M+13.5, -160.5, 1490.5))[0][0]; P.bryla('o-przewod-nosowo-lzowy', 'LP', *tasma(rowno(krzywa([(M+14.6, -161.2, 1517), (M+14.4, -160.4, 1508), (M+14.6, -158.6, 1498), dol+[.8, .2, .8]], .8), .9), (0, 1, 0), [4.4, 3.4, 3., 2.8], [3.8, 3., 2.8, 2.6], 12), 'przewod', cel=300, l=LU, w='o-otwor-nosowo-lzowy', p=2, lt=0, widok=WB, sc=BEZ); P.punkt('o-otwor-nosowo-lzowy', 'LP', dol+[-.5, 0, 0], (-1, 0, 0), 1.6, l=LU, widok=WB, sc=BEZ); P.bryla('o-fald-lzowy', 'LP', *tasma(krzywa([dol+[-.3, -2., -.4], dol+[-.5, 0, -1.7], dol+[-.3, 2., -.6]], .5), (1, 0, 0), [1., 1.8, 1.], .9), 'sluzowka', cel=100, l=LU, p=4, lt=0, widok=WB, sc=BEZ)
P.punkt('o-otwor-klinowo-podniebienny', 'LP', (M+11.6, -128.4, 1505.4), (-1, 0, 0), 2.4, l=LU, widok=WB, sc=BOCZ)
obsz('o-okolica-wechowa', 'LP', lm, lambda q: 1514.4-q[:, 2], lambda q: np.maximum(q[:, 1]+129, -160-q[:, 1]), cel=420, prog=.02, widok=WB, sc=BOCZ); obsz('o-okolica-oddechowa', 'LP', lm, lambda q: q[:, 2]-1513.8, lambda q: np.maximum(q[:, 1]+124, -180.5-q[:, 1]), lambda q: 2.2-X(q), cel=1500, widok=WB, sc=BOCZ)
dMD = kapsula(os_m(PMD, YMD, 3)[3:-3], 3.6); obsz('o-sploty-jamiste', 'LP', lm, dMD, cel=360, widok=WB, sc=BOCZ); zb = [prz(yy, zz) for yy, zz in ((-160, 1484.5), (-154, 1483.6), (-147, 1484.6), (-140, 1484), (-157, 1488), (-150, 1487.6), (-143, 1488))]
P.bryla('o-gruczoly-nosowe', 'LP', *polacz(*[(ik.vertices*.75+q+[.4, 0, 0], np.array(ik.faces, 'i8')) for q in zb]), 'gruczol', cel=700, l=LU, p=4, lt=0, widok=WB, sc=dict(BOCZ, ukryj=BOCZ['ukryj']+['o-malzowina-dolna', 'o-blona-sluzowa-jamy-nosowej'], pokaz=['sciana-pod-malzowinami'])); obsz('o-nablonek-oddechowy', 'LP', lm, lambda q: np.linalg.norm(q-prz(-134, 1490)-[-1, 0, 0], axis=1)-4.4, cel=120, d=.5, widok=WB, sc=BOCZ); obsz('o-blaszka-wlasciwa-nosa', 'LP', lm, lambda q: np.linalg.norm(q-prz(-134, 1484.5)-[-1, 0, 0], axis=1)-3.6, cel=120, d=.35, widok=WB, sc=BOCZ)
# ---------------------------------------------------------------- ściany kostne, przegroda
PO = {s: baza_(s+' palatine bone', 1.2, .5) for s in ('Left', 'Right')}; SIT = baza_('Ethmoid', 1.1, .4); LEM = baza_('Vomer', 1., .5); G_ = [0, 60]
obsz('o-wyrostek-podniebienny-szczeki', 'LP', SZ, lambda q: np.maximum.reduce([q[:, 2]-1484.5, 1474-q[:, 2], X(q)-14, -171-q[:, 1], .2-X(q)]), cel=300, bar='kosc', gr=.5, widok=[25, 48], sc=ZSC); obsz('o-blaszka-pozioma', 'LP', PO['Left'], lambda q: np.maximum.reduce([q[:, 2]-1484, X(q)-13.5, 0-X(q)]), cel=240, bar='kosc', gr=.5, widok=[35, 48], sc=ZSC)
lin('o-przewody-przysieczne', 'LP', krzywa([(M+2.4, -167., 1481.4), (M+1.8, -168.2, 1477), (M+.7, -169.4, 1472.4)], .7), .8, p=3, widok=WS, sc=PRZEG)
gora = lambda a, b: (lambda q: np.maximum(a-q[:, 1], q[:, 1]-b)); dach = zN((lm[0], lm[1]), (0, 0, -1), .3)
obsz('o-czesc-czolowo-nosowa', 'LP', lm, gora(-184, -160), lambda q: 1503-q[:, 2], zN(lm, (0, .75, -.6), .45), cel=200, widok=WB, sc=BOCZ); obsz('o-czesc-sitowa', 'LP', lm, gora(-160, -134), lambda q: 1519-q[:, 2], cel=200, widok=WB, sc=BOCZ); obsz('o-czesc-klinowa', 'LP', lm, gora(-134, -112), lambda q: 1502.6-q[:, 2], zN(lm, (0, -.8, -.6), .3), cel=200, widok=WB, sc=BOCZ)
obsz('o-blaszka-sitowa', 'S', SIT, lambda q: np.maximum.reduce([np.abs(X(q))-6., 1520.5-q[:, 2], q[:, 2]-1527.5, q[:, 1]+129]), lambda q: np.maximum(1.2-np.abs(X(q)), q[:, 2]-1526) if False else q[:, 2]*0-1, cel=380, bar='kosc', gr=.4, widok=[25, 48], sc=ZSC)
P.bryla('o-lemiesz', 'S', *LEM, 'kosc', cel=700, p=2, widok=WS, sc=PRZEG); BP = tnij(*SIT, lambda q: np.maximum.reduce([np.abs(X(q))-2.3, q[:, 2]-1523.6])); k_, l_ = skladowe(*BP); BP = zwarta(BP[0], BP[1][np.bincount(l_)[l_] > .05*len(BP[1])]); P.bryla('o-blaszka-pionowa', 'S', *BP, 'kosc', cel=600, p=2, widok=WS, sc=PRZEG)
def plyta(pl, x_, gr, id_, bar, cel=200, **k):
    pl = max(pl.geoms, key=lambda g: g.area) if hasattr(pl, 'geoms') else pl; S = Siatka3((x_-gr-1.2, *(np.array(pl.bounds[:2])-2)), (x_+gr+1.2, *(np.array(pl.bounds[2:])+2)), .35); q = S.punkty(); g2 = q[0][..., 1:]; pp = shapely.points(g2.reshape(-1, 2)); d2 = (np.where(shapely.contains(pl, pp), -1, 1)*shapely.distance(pl.exterior, pp)).reshape(g2.shape[:2])[None]; v, t = S.pow(gf(np.maximum(d2, np.abs(q[..., 0]-x_)-gr/2), .8)); P.bryla(id_, 'S', v, t, bar, cel=cel, **k)
yb = [np.array([Kp[0]-.5, Kp[1]-3.0]), Kp+[2, -1.], (Kp+Kd)/2+[.6, -.6], Kd+[-.6, -.6], np.array([Kd[0]-2, 1478.8]), np.array([-190., 1477.6]), np.array([-197., 1478.6])]; plyta(shapely.MultiPoint(yb).convex_hull.difference(Polygon(R_).buffer(.3)).buffer(-.2).buffer(.2), M, 2.2, 'o-czesc-bloniasta', 'sluzowka', p=2, lt=0, widok=WS, sc=PRZEG)
P.bryla('o-grzebien-przegrody', 'LP', *tasma(krzywa([(M+1.3, -168, 1484.6), (M+1.7, -156, 1489), (M+1.7, -143, 1494.5), (M+1.3, -132, 1500)], .9), (1, 0, 0), [1.4, 2.4, 2.4, 1.2], [1., 1.9, 1.9, .8]), 'sluzowka', cel=180, l=LU, p=3, lt=0, widok=WS, sc=PRZEG); P.bryla('o-narzad-przylemieszowy', 'LP', *tasma(krzywa([(M+1.9, -171.5, 1486), (M+1.9, -167.5, 1486.6), (M+1.8, -163.5, 1487.8)], .6), (1, 0, 0), [1.2, 1.5, .8], .9), 'obszar', cel=120, l=LU, p=4, lt=0, widok=WS, sc=PRZEG)
# ---------------------------------------------------------------- zatoki: wypełnienie prawdziwych jam kości
def zatoka(id_, lo, hi, F, zr, seed, cel, od=.9, st='LP', h_=.6, sm=1.2, **k):
    S = Siatka3(lo, hi, h_); q = S.punkty(); tr = cKDTree(np.concatenate([zagesc(*s_, .7)[0] for s_ in zr])); f = F(q); m = f < 2; d = np.full(f.shape, 9.); d[m] = tr.query(q[m])[0]; g = gf(np.maximum(f, od-d), sm*.7)
    from scipy.ndimage import label; L, _ = label(g < 0); i = tuple(np.round((np.array(seed)-S.x0)/S.h).astype(int)); w_ = L[i] or np.argmax(np.bincount(L.ravel())[1:])+1; g = np.where((L == w_) | (g > 0), g, 1.); v, t = S.pow(gf(g, .8)); print(id_, 'cm3', round(objetosc(v, t)/1000, 2)); P.bryla(id_, st, wygladz(v, t, 1.), t, 'zatoka', cel=cel, l=LU, bl=.3, p=2, lt=0, **k); return v
OP = dict(ukryj=['o-nos-zewnetrzny']); elp = lambda c_, r_: (lambda q: (np.linalg.norm((q-np.array(c_))/np.array(r_), axis=-1)-1)*min(r_)); ZW = [30, 8]
from scipy.ndimage import binary_closing, binary_fill_holes, generate_binary_structure, iterate_structure
S = Siatka3((M+11, -176, 1470), (M+48, -120, 1522), .7); B_ = S.bryla(*SZ) | S.bryla(*PO['Left']); B_ = binary_closing(np.pad(B_, 10), iterate_structure(generate_binary_structure(3, 1), 7))[10:-10, 10:-10, 10:-10]
for os__ in (1, 2, 0): B_ = np.stack([binary_fill_holes(np.take(B_, i_, os__)) for i_ in range(B_.shape[os__])], os__)
q = S.punkty(); xx, yy, zz = q[..., 0]-M, q[..., 1], q[..., 2]; sd = gf(S.odl(B_), 1.6); pir = np.maximum.reduce([14.7-xx, xx-37., np.linalg.norm(np.stack([(yy+148)/21.5, (zz-1493.5)/16.5], -1), axis=-1)*16.5-16.5+(xx-15)*.32, 1478.2-zz, zz-1508.5-(xx-20)*.05]); g = gf(np.maximum(pir, sd+1.3), 1.5); v, t = S.pow(g); k_, l_ = skladowe(v, t); v, t = zwarta(v, t[l_ == np.argmax(np.bincount(l_))]); print('zatoka szczękowa cm3', round(objetosc(v, t)/1000, 2), v.min(0).round(1), v.max(0).round(1)); P.bryla('o-zatoka-szczekowa', 'LP', wygladz(v, t, 1.5), t, 'zatoka', cel=900, l=LU, bl=.3, p=2, lt=0, widok=ZW, sc=ZSC)
CZ = baza_('Frontal bone', 2., .8); czF = lambda q: np.maximum.reduce([elp((M+9.5, -172, 1541), (10.5, 9, 13.5))(q), .9-(q[..., 0]-M)]); pc = CZ[0]; mcz = (np.abs(X(pc)-9) < 3) & (np.abs(pc[:, 2]-1541) < 3); print('kość czołowa przy X=9,z=1541: y', np.sort(pc[mcz][:, 1])[[0, -1]] if mcz.any() else None)
prz_cz = lambda q, w: np.interp(q[..., 2], KZ[:, 0], KZ[:, w]); KZ = []; zCZ = Pw(*CZ)
for zz in np.arange(1524, 1562, 3.): r_ = zCZ.rzut((M+9, -230, zz), (0, 1, 0)); KZ += [(zz, r_[0][1], r_[1][1] if len(r_) > 1 else r_[0][1]+6)] if len(r_) else []
KZ = np.array(KZ); print('czołowa ściany', KZ.round(1).tolist()); S = Siatka3((M, -192, 1509), (M+24, -150, 1560), .6); q = S.punkty(); xx, yy, zz = q[..., 0]-M, q[..., 1], q[..., 2]; pf = np.interp(zz, KZ[:, 0], gf(KZ[:, 1], 1.))+2.0+(xx/24)**2*5; gz_ = 6.4*np.clip(1-((zz-1536)/16)**2, .05, 1)+.6; f = np.maximum.reduce([np.linalg.norm(np.stack([(xx-9.6)/9.4, (zz-1538)/14.5], -1), axis=-1)*9.4-9.4, pf-yy, yy-pf-gz_, .8-xx]); lej = kapsula([(M+9., -168., 1533.5), (M+9., -162.6, 1525), (M+9.6, -160.4, 1519), (M+10.8, -160.4, 1512.5)], [2.6, 2., 1.4, 1.2], .5)(q); f = gmin(gf(f, 1.6), lej, 1.5); v, t = S.pow(gf(f, .8)); P.bryla('o-zatoka-czolowa', 'LP', wygladz(v, t, 1.), t, 'zatoka', cel=600, l=LU, p=2, lt=0, widok=ZW, sc=ZSC)
KL = baza_('Sphenoid bone', 1.6, .7); klF = lambda q: np.maximum.reduce([elp((M+7.5, -112, 1515), (9.5, 13, 9.5))(q), .9-(q[..., 0]-M), 1505.2-q[..., 2], -124.4-q[..., 1]]); zatoka('o-zatoka-klinowa', (M, -128, 1502), (M+19, -96, 1528), klF, [KL], (M+6, -114, 1515), 560, od=.7, widok=[60, 10], sc=BOCZ)
NAS = np.array([(10.4, -160.2, 1517.2), (12.8, -157.2, 1510.8), (9.8, -155.2, 1521.), (12.6, -151.6, 1516.4), (10.6, -149., 1521.4), (13.2, -147.8, 1510.2), (10.6, -142., 1518.4), (13., -139.8, 1510.6), (10.2, -135.2, 1521.), (12.6, -132.8, 1514.8), (10.6, -128.6, 1519.2), (12.6, -127.8, 1510.8)]); PRO = np.array([3.6, 3.4, 3.3, 4.2, 3.4, 4.2, 4.9, 4.4, 3.8, 4.4, 3.4, 3.2])*1.2      # środki i promienie komórek; granica grup = otwór sitowy przedni (y ≈ −144,5)
SL_ = Siatka3((M+4, -167, 1501), (M+19, -121, 1528), .4); q = SL_.punkty(); xx, yy, zz = q[..., 0]-M, q[..., 1], q[..., 2]; BL = np.maximum.reduce([xx-li(zz, (1502, 15.6), (1508, 16.2), (1516, 14.6), (1524, 12.4)), li(zz, (1502, 9.9), (1509, 9.7), (1513, 8.7), (1518, 7.0), (1524, 5.2))-xx, zz-1524.4]); PQ = np.stack([xx-NAS[:, 0][:, None, None, None], yy-NAS[:, 1][:, None, None, None], zz-NAS[:, 2][:, None, None, None]], -1); DN = np.linalg.norm(PQ, axis=-1)-PRO[:, None, None, None]
def kom(id_, nr, **k):
    B_ = []
    for i in nr: r_ = np.min(np.where(np.arange(len(NAS))[:, None, None, None] == i, 99, DN), axis=0); B_.append(SL_.pow(gf(np.maximum.reduce([BL+.35, DN[i], (DN[i]-r_)/2+.12]), 1.1)))
    v, t = polacz(*[(wygladz(v, t, .4), t) for v, t in B_]); P.bryla(id_, 'LP', v, t, 'zatoka', cel=1500, l=LU, bl=.25, p=2, lt=0, **k)
kom('o-komorki-sitowe-przednie', range(6), widok=[62, 8], sc=ZSC); kom('o-komorki-sitowe-tylne', range(6, 12), widok=[62, 8], sc=ZSC)
for id_, p_, r, k in (('o-otwor-zatoki-szczekowej', (13.4, -144.5, 1501.2), 1.7, BEZ), ('o-ujscie-zatoki-czolowej', (11.2, -160.6, 1511.6), 1.5, BEZ), ('o-otwor-komorek-sitowych-tylnych', (8.2, -138., 1513.2), 1.4, dict(BOCZ, ukryj=BOCZ['ukryj']+['o-malzowina-gorna'])), ('o-otwor-zatoki-klinowej', (3.6, -124.8, 1514.4), 1.5, BOCZ)): P.punkt(id_, 'LP', nasc([np.array(p_)+[M, 0, 0]], .3)[0] if id_ in ('o-otwor-zatoki-szczekowej', 'o-ujscie-zatoki-czolowej') else np.array(p_)+[M, 0, 0], (-1, 0, 0) if 'klin' not in id_ else (0, -1, 0), r, l=LU, widok=WB, sc=k)
lin('o-otwor-zatoki-szczekowej', 'LP', krzywa([(M+12.6, -144.8, 1500.9), (M+14.6, -145, 1501.2), (M+17.4, -146, 1500.6)], .6), .8, p=3, widok=ZW)
# ---------------------------------------------------------------- gardło
SG = Siatka3((M-19, -130, 1384), (M+19, -86, 1508), .7); q = SG.punkty(); xx, yy, zz = np.abs(q[..., 0]-M), q[..., 1], q[..., 2]
tl_ = tyl(zz)-.6; prz_ = li(zz, (1384, -92.5), (1400, -93.6), (1412, -95.2), (1424, -104), (1437, -108.4), (1448, -106.5), (1462, -103.5), (1467, -104), (1476, -118), (1480, -124.3), (1510, -124.3)); szg = li(zz, (1384, 5.5), (1392, 9.5), (1405, 13.5), (1420, 15.5), (1436, 15), (1450, 13), (1464, 11.8), (1475, 12.5), (1490, 13.5), (1500, 11.5), (1508, 7)); sg = np.clip((yy-prz_)/np.maximum(tl_-prz_, .5), 0, 1); wsz = szg*np.power(np.clip(1-np.abs(2*np.clip(sg, 0, 1)-1)**2.6, 0, 1), .42); G0 = np.maximum.reduce([xx-wsz, prz_-yy, yy-tl_])
KG_ = drz(('Sphenoid bone', 'Occipital bone', 'Atlas', 'Left palatine bone', 'Right palatine bone'), .8, (M-19, -130, 1440), (M+19, -86, 1508)); mg_ = (G0 < 1.5) & (zz > 1440); dg_ = np.full(G0.shape, 9.); dg_[mg_] = odl_(KG_, q[mg_]); G0 = np.maximum(G0, 1.0-dg_)
stropg = np.interp(yy, [-126, -118, -108, -101], [1505, 1505, 1501.5, 1492]); G0 = np.maximum(G0, zz-stropg); dpod = np.interp(yy, [-128, -120, -111, -104, -101], [1479.6, 1477.6, 1472.6, 1466, 1463])
from krtan_dist import kr_dist
def gard(id_, F, cel, **k): v, t = SG.pow(gf(F, 1.1)); k_, l_ = skladowe(v, t); v, t = zwarta(v, t[l_ == np.argmax(np.bincount(l_))]); P.bryla(id_, 'S', wygladz(v, t, 1.2), t, 'przewod', cel=cel, bl=.3, p=1, lt=0, **k)
GS = dict(tnij=[1, 0, 0, .65]); gard('o-czesc-nosowa-gardla', np.maximum(G0, dpod-zz), 700, widok=[-90, 5], sc=GS); gard('o-czesc-ustna-gardla', np.maximum.reduce([G0, zz-np.minimum(dpod-1.5, 1467), 1437.5-zz]), 600, widok=[-90, 5], sc=GS); gard('o-czesc-krtaniowa-gardla', np.maximum.reduce([G0, zz-1436.8, .8-kr_dist(q, G0)]), 900, widok=[180, 10], sc=GS)
tr_ = np.array([M+11.6, -114.5, 1490.]); a = np.linspace(0, 2*np.pi, 33); lin('o-ujscie-gardlowe-trabki', 'LP', np.stack([tr_[0]-.6+.5*np.cos(a), tr_[1]+2.6*np.cos(a)+.7*np.sin(a), tr_[2]+3.6*np.sin(a)], 1), .6, p=2, widok=WB, sc=GS)
# ---------------------------------------------------------------- naczynia i nerwy
D3 = json.load(open(T3+'/dane3d.json'))['e']
def tet(id_t, id_o, **k):
    for e in D3:
        if e['i'] == id_t: P.linia(id_o, e['s'], np.array(e['os'], float).reshape(-1, 3)/20, np.array(e['r'], float)/50, kol='t', **k)
def nerw(id_, pts, r, **k): lin(id_, 'LP', rowno(krzywa(pts, .8), .9), r, kol='n', **k)
JN, NZW = 'o-naczynia-jamy-nosowej', 'o-naczynia-nosa-zewnetrznego'; kw = dict(p=3, widok=WB, sc=dict(BOCZ, szklo=['o-blona-sluzowa-jamy-nosowej']))
for i in ('t-klinowo-podniebienna', 'tt-nosowe-tylne-boczne', 'tt-nosowe-tylne-przegrody', 't-sitowa-przednia', 't-sitowa-tylna'): tet(i, JN, **kw)
for i in ('t-grzbietowa-nosa', 't-katowa'): tet(i, NZW, p=3, widok=[40, 5])
nerw(JN, [(M+11.2, -127.5, 1505), (M+5, -127, 1507.6), (M+2, -130, 1505.4), (M+1.9, -146, 1494), (M+1.9, -160, 1484.6), (M+1.9, -166.6, 1481.6)], [.55, .5, .45, .4, .35], **kw); nerw(JN, [(M+11.4, -128.2, 1503.6), (M+11, -134, 1499.4), (M+9.8, -146, 1497.8), (M+9.4, -158, 1496.6)], [.5, .4, .3], **kw)
for i in range(7): a = -156+i*3.7; nerw(JN, [(M+2.3, a, 1524.6), (M+2., a+.6, 1520.6), (M+1.9, a+(i-3)*.5+.8, 1515.4)], [.35, .28, .18], **kw)      # nn. węchowe (nici)
nerw(NZW, [ns(3.6, 1504, -1.), ns(5.2, 1497, -1.), ns(4.6, 1490, -1.)], [.45, .35, .25], p=3, widok=[40, 5])
if __name__ == '__main__':
    print(P.zapisz()); json.dump(P.dane(), open(T3+'/odd_src/_nos.json', 'w'), ensure_ascii=False); print('obiektów', len(P.O), 'rur', len(P.e), 'punktów', len(P.pk)); c = (M, -150, 1500)
    if '-v' in sys.argv: raise SystemExit
    BX = dict(tnij_=((1, 0, 0), -1.6)); NIE = 'lemiesz|pionowa|przegrody|wyrostek-t|bloniasta|sciana-pod|wspolny|poziom|podnieb|okolica|sitowa$|blaszka-s|czesc-[ksc]|warstwa|sploty|nablonek|blaszka-w|naczynia|wlosy|przedsionek|przylem|nozdrza-p|zachylek|rowek|grobla|przewod-[dsgn]|lejek|przysiecz'
    podglad(P, T3+'/podglad/odd/no1.png', [(-90, 3, *c, 100)], bez=NIE+'|haczyk|puszka|polks|ciem|rozwor|otwor-|ujscie-z', **BX, bok=760)
    podglad(P, T3+'/podglad/odd/no2.png', [(-90, 3, *c, 60)], bez=NIE+'|malzowina|blona-sl|ms-|md-', **BX, bok=760) if False else podglad([P], T3+'/podglad/odd/no2.png', [(-90, 3, *c, 62), (60, 12, *c, 80)], tylko='zatoka|komorki|sciana-pod|haczyk|puszka|polks|ciem|rozwor|otwor-(z|n|k)|ujscie-z|fald-lz|lzowy|malzowina-gorna', bok=760)
    podglad(P, T3+'/podglad/odd/no3.png', [(0, 0, M, -150, 1506, 84), (40, 8, M, -160, 1500, 84), (90, 3, *c, 100)], tylko='^o-(zatoka|komorki|malz|lemi|blaszka-pi|chrz|kosci|m-pod|czesc-(po|skrz|blon)|obniz|dzwig|blona-w|nozdrza-p)', bok=640)
