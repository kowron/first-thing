"""Region „usta” – pola wokselowe głowy: jedno ciągłe światło (nos, jama ustna z przedsionkiem, gardło, krtań) i bryły, które w nie wystają (język, podniebienie miękkie, łuki, migdałki, wał trąbkowy, dziąsła, wargi).
python3 pok_src/us_pola.py → cache/us_pola.pkl (słownik nazwa → (v, t)) + cache/us_pola.npz (pola potrzebne dalej). Współrzędne: X = x − M (M = −0,65: płaszczyzna pośrodkowa głowy); prawa strona z lustra."""
import sys, os, time, pickle, re as re_; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nar_p import *; from scipy.ndimage import gaussian_filter as gf
M = -.65; LU = 2*M; H = .5; t0 = time.time()
def tik(*a): print(f'{time.time()-t0:5.1f}s', *a, flush=True)
ODD = {}
def zodd(id_, s='S'):
    f = 'k' if ('krtan' in id_ or 'naglos' in id_ or 'grusz' in id_ or 'jezykowo' in id_ or 'nalewk' in id_) else 'g'
    if f not in ODD: ODD[f] = json.load(open(f'{T3}/cache/us_odd{f}.json'))
    q = ODD[f][id_+'|'+s]; return np.array(q['v'], 'f8').reshape(-1, 3), np.array(q['t'], 'i8').reshape(-1, 3)
def li(z, *w): a = np.array(sorted(w), float); return np.interp(z, a[:, 0], a[:, 1])
S = Siatka3((M-36, -207, 1381), (M+36, -84, 1527), H); ox, oy, oz = [a.astype('f4') for a in S.osie()]; AX = np.abs(ox-M)[:, None, None]; Y = oy[None, :, None]; Z = oz[None, None, :]
def przytnij_(lo, hi): return tuple(slice(max(0, int((a-c)/H)-1), min(n, int((b-c)/H)+3)) for a, b, c, n in zip(lo, hi, S.x0, S.k))
def bry(v, t, gl=.6):
    """SDF siatki (tylko w jej pudełku + 6 mm, dalej duża liczba)"""
    lo, hi = v.min(0)-6, v.max(0)+6; o = przytnij_(lo, hi); k = [q.stop-q.start for q in o]; P_ = Siatka3([S.x0[i]+o[i].start*H for i in range(3)], [0, 0, 0], H); P_.k = tuple(k); B = P_.bryla(v, t); F = np.full(S.k, 9., 'f4'); q = P_.odl(B).astype('f4'); F[o] = gf(np.clip(q, -9, 9), gl) if gl else q; return F
def kap(P, r, k=0., lus=1):
    """SDF łańcucha kapsuł w układzie X (lustro przez |X|); poza otoczeniem 9"""
    P = np.array(P, float); r = np.broadcast_to(np.array(r, float), (len(P),)); R = r.max()+5; o = przytnij_(P.min(0)*[1, 1, 1]+[M, 0, 0]-R, P.max(0)+[M, 0, 0]+R); F = np.full(S.k, 9., 'f4')
    if lus: o = (slice(0, S.k[0]), o[1], o[2])
    x = (AX if lus else (ox-M)[:, None, None])[o[0]]; y, z = Y[:, o[1]], Z[..., o[2]]; Q = np.full((x.shape[0], y.shape[1], z.shape[2]), 9., 'f4')
    for a, b, ra, rb in zip(P[:-1], P[1:], r[:-1], r[1:]):
        d = b-a; dd = max(d@d, 1e-9); u = np.clip(((x-a[0])*d[0]+(y-a[1])*d[1]+(z-a[2])*d[2])/dd, 0, 1); q = np.sqrt((x-a[0]-u*d[0])**2+(y-a[1]-u*d[1])**2+(z-a[2]-u*d[2])**2)-(ra+(rb-ra)*u); Q = np.minimum(Q, q) if not k else gmin(Q, q, k)
    F[o] = Q; return F
def fald(E, W, r, n=5):
    """fałd: płytka między brzegiem wolnym E a ścianą W (łamane o tej samej liczbie punktów), grubość 2r (na brzegu) → 2,2r przy ścianie"""
    E = np.array(E, float); W = rown(np.array(W, float), len(E)); r = np.broadcast_to(np.array(r, float), (len(E),)); F = None
    for u in np.linspace(0, 1, n): q = kap(E+(W-E)*u, r*(1+.15*u)); F = q if F is None else gmin(F, q, .8)
    return F
def elip(c, rad, osie=None):
    c = np.array(c, float); A = np.eye(3) if osie is None else np.array(osie, float); x = AX-c[0]; y = Y-c[1]; z = Z-c[2]; q = [(x*A[i, 0]+y*A[i, 1]+z*A[i, 2])/rad[i] for i in range(3)]; return ((np.sqrt(q[0]**2+q[1]**2+q[2]**2)-1)*min(rad)).astype('f4')
mi = np.minimum; mx = np.maximum
def kraw(P): P = np.array(P, float); return krzywa(P, 1.5)
# ——————————————————————————————— krzywe wspólne (X, y, z) – używa ich też geometria
LUK1 = [(5.5, -111.5, 1468.6), (10., -113, 1467.4), (13.4, -115.6, 1463.2), (14.9, -118.6, 1457.5), (15.3, -121.4, 1452), (15., -123.4, 1445)]; LUK1W = [(6., -112, 1471), (13.5, -113.6, 1470.6), (18.6, -116, 1465), (19.6, -119, 1458), (19., -122, 1451), (18., -124, 1444)]
LUK2 = [(3.4, -107.5, 1467), (6.6, -106.2, 1466.2), (9.4, -104.6, 1461.8), (10.9, -102.8, 1454.5), (11.8, -101, 1446), (12.4, -99.2, 1437), (12.6, -97.4, 1427)]; LUK2W = [(5., -108, 1470), (9., -107, 1470.4), (15., -105, 1465), (17.6, -103, 1455), (17.4, -100.6, 1446), (16.6, -98.4, 1437), (15.4, -96.4, 1427)]
UVU = [(0, -108.8, 1467.6), (0, -106.8, 1462.6), (0, -105.7, 1457.6), (0, -105.2, 1453.8)]; UVR = [3.6, 3.1, 2.4, 1.4]
MIG_C = np.array([15.3, -109.8, 1454.4]); u_ = np.array([.05, .42, -.9]); u_ /= np.linalg.norm(u_); w_ = np.array([1, 0, 0])-u_*u_[0]; w_ /= np.linalg.norm(w_); MIG_O = [u_, w_, np.cross(u_, w_)]; MIG_R = (9.6, 4.9, 5.2)
WAL = [(12.8, -113.6, 1494.2), (11.9, -111., 1496.2), (11., -108.6, 1494.8), (10.6, -107.3, 1490.4), (11., -106.6, 1485.)]; WALR = [1.5, 2.2, 2.4, 2.3, 1.8]; FTG = [(11., -106.6, 1485.), (11.6, -105., 1477), (12.8, -102.6, 1467), (13.8, -100.8, 1456), (14.4, -99, 1446)]; FTGR = [2., 1.5, 1.2, 1., .6]
WPR = [(12.8, -113.6, 1494.2), (12.2, -115.6, 1491.4), (12.2, -116.4, 1487.4)]; FTP = [(12.2, -116.4, 1487.4), (12.2, -117, 1482), (11.8, -117, 1477.4)]; FDZ = [(12.6, -109.6, 1486.4), (11.2, -109., 1482.4), (8.8, -109.6, 1477.6)]; TRB = [(11., -111.8, 1490.2), (16.5, -109.6, 1493.2), (22, -106.5, 1496.6)]
FEP = [(6.6, -108.9, 1434.2), (9.2, -106.6, 1434.4), (12.4, -104.6, 1435.2), (15.8, -102.6, 1436.6)]; FEPR = [.9, 1.15, 1.15, .9]          # fałd gardłowo-nagłośniowy
RYM = np.array([(0, -96.4, 1410.6), (1.7, -95.6, 1412.4), (3.4, -96.2, 1414.4), (4.5, -98.1, 1417), (5.6, -100.4, 1420.2), (6.6, -102.6, 1423.4), (7.3, -104.9, 1426.8), (7.5, -107., 1430.2), (6.9, -108.3, 1432.8), (5.3, -109.2, 1435.4), (2.9, -110.2, 1437.6), (0, -110.5, 1438.2)])          # brzeg wejścia do krtani: od fałdu międzynalewkowego przez fałd nalewkowo-nagłośniowy do nagłośni (X, y, z)
TYL = lambda z: li(z, (1510, -110), (1500, -102.4), (1480, -99.6), (1460, -96.2), (1440, -93.2), (1415, -90.8), (1385, -88.9))
def ytyl(X, z):
    """tylna ściana światła gardła na wysokości z (część ustna i nosowa)"""
    a = float(np.interp(z, [1458, 1465, 1470, 1476, 1490], [16.6, 15.4, 13.6, 12.8, 13.4])); p = -118. if z < 1470 else -120.; q = float(TYL(z))-.9; return p+(q-p)*(.5+.5*(1-min(abs(X)/a, .999)**2)**(1/2.2))
PAS = [(x, ytyl(x, 1469.5)+.55, 1469.5) for x in (0, 3., 6., 9., 11.4)]; PASR = [2.1, 2.05, 1.9, 1.5, .8]          # wał Passavanta
STROP = lambda y: np.interp(y, [-126, -118, -108, -101, -98], [1505, 1505, 1501.5, 1492, 1484])
ADE = [[(x0*f, y, z) for (y, z), f in zip(((-110.8, 1501.2), (-106.8, 1499.2), (-103.6, 1494.8), (-101.7, 1489.4), (-100.9, 1484.2)), (.8, 1, 1.05, 1, .85))] for x0 in (0., 3.5, 6.9, 10.)]
PIN = [(-181, 0), (-176, 5.), (-172, 11.5), (-168, 14.5), (-160, 19.8), (-150, 24.), (-141, 25.6), (-134, 25.), (-130, 21.5), (-126, 18.8), (-122, 17.6), (-118, 16.6), (-112, 15.6)]          # środek łuku zębowego: granica przedsionka i jamy ustnej właściwej
ZR = lambda x: 1456.8-.0032*np.abs(x)**2          # linia szpary ustnej (z na wargach)
def siatka_(F, wg=.7, prog=.03, poziom=0.):
    v, t = S.pow(gf(F, .5), poziom); k, l = skladowe(v, t); c = np.bincount(l, minlength=k); v, t = zwarta(v, t[c[l] >= prog*c.max()]); return (wygladz(v, t, wg) if wg else v), t
ZEBY = lambda ktore: 're:(Left|Right) %s .*(incisor|canine|molar) tooth$' % ktore
if __name__ == '__main__':
    W = {}; Pl = {}
    J0 = bry(*baza_('Tongue', 1.2, .8)); GU = bry(*baza_('Gingiva of upper jaw', 1.4, .6)); GL = bry(*baza_('Gingiva of lower jaw', 1.4, .6)); TG = bry(*baza_(ZEBY('upper'), 1.2, 0), gl=.35); TD = bry(*baza_(ZEBY('lower'), 1.2, 0), gl=.35); tik('język, dziąsła, zęby')
    KP = bry(*baza_(['Left palatine bone', 'Right palatine bone', 'Left maxilla', 'Right maxilla'], 1.4, 0), gl=.35); NAG = bry(*zodd('o-naglosnia')); tik('kości, nagłośnia')
    # ——— język z rzeźbą: bruzda pośrodkowa, graniczna, otwór ślepy (krzywe na powierzchni liczone z siatki)
    zJ = Pw(*baza_('Tongue', 1.2, .8)); pr = []      # profil pośrodkowy grzbietu od wierzchołka po nasadę
    for a in np.linspace(200, -28, 90): d = np.array([0, np.cos(np.radians(a)), np.sin(np.radians(a))]); q = zJ.rzut((M, -138, 1452), d); pr.append(q[-1]) if len(q) else None
    pr = np.array(pr); pr = rowno(pr[np.argmin(pr[:, 1]):], .5); pr[:, 0] = M; L_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pr, axis=0), axis=1))]; print('profil języka', round(L_[-1], 1), pr[0].round(1), pr[-1].round(1)); LG = L_[-1]*.655          # bruzda graniczna: 2/3 długości
    na = lambda s: np.array([np.interp(s, L_, pr[:, k]) for k in range(3)]); wierz = na(LG); print('otwór ślepy', wierz.round(1))
    def poprz(s, X_):          # punkt na powierzchni języka: s wzdłuż profilu, X w bok
        p = na(s); t_ = na(min(s+1, L_[-1]))-na(max(s-1, 0)); t_ /= np.linalg.norm(t_); n = np.array([0, -t_[2], t_[1]]); n = n if n@(p-[M, -138, 1448]) > 0 else -n; q = zJ.rzut(p+np.array([X_, 0, 0])+n*14, -n); return q[0] if len(q) else zJ.naj(p+np.array([X_, 0, 0]))[0][0]
    BG = np.array([poprz(LG-a*.62-.010*a*a, a) for a in np.linspace(0, 17.4, 14)]); BPO = np.array([poprz(s, 0) for s in np.linspace(9, LG-6, 24)]); OKO = np.array([poprz(LG-a*.62-.010*a*a-3.9-.03*a, a) for a in (0, 4.1, 8.1, 11.9, 15.2)]); sx = lambda P: np.c_[P[:, 0]-M, P[:, 1:]]
    J = mx(J0, -kap(sx(BPO)+[0, 0, .25], .62)); J = mx(J, -kap(sx(BG), [.55]*9+[.45, .4, .3, .2, .1])); J = mx(J, -kap(sx(np.array([wierz+[0, .4, .5], wierz+[0, -2.2, -2.6]])), [1.35, .7])); yl = li(oz, (1430, -117.4), (1434, -116.6), (1438, -114.8), (1442, -112.8), (1447, -110.4), (1449, -100))[None, None]; J = mx(J, gf((Y-yl)*np.where(Z < 1449, 1, 0)-np.where(Z < 1449, 0, 9), .8))          # dołki nagłośniowe: nasada odsunięta od nagłośni
    Pl.update(profil=pr, LG=LG, bg=BG, bpo=BPO, oko=OKO, oslepy=wierz); tik('język')
    # ——— podniebienie miękkie z języczkiem
    a = AX[..., 0]; SP = np.full(S.k, 9., 'f4'); o = przytnij_((-99, -134, 1448), (99, -98, 1484)); yy, zz = Y[:, o[1]][0], Z[..., o[2]][0]
    for i in range(S.k[0]):
        x = float(AX[i, 0, 0])
        if x > 20.5: continue
        wz_ = np.sqrt(np.clip((np.array([16.6, 18.8, 19.6, 18.2, 15.6])-x)/2.6, 0, 1)); d = .013*x*x; K = np.array([(-129.6, 1477.3-.5*d), (-122.5, 1475.7-.8*d), (-115.5, 1472.3-.8*d), (-110.8, 1469.2-.55*d), (-107.6-.05*x, 1467.2-.25*d)]); r = np.array([2.3, 2.7, 2.9, 2.6, 1.7])*(1 if x < 13 else 1+.05*(x-13))*wz_-1.2*(wz_ <= 0); q = np.full((yy.shape[0], zz.shape[1]), 9., 'f4')
        for A_, B_, ra, rb in zip(K[:-1], K[1:], r[:-1], r[1:]): e = B_-A_; u = np.clip(((yy-A_[0])*e[0]+(zz-A_[1])*e[1])/(e@e), 0, 1); q = mi(q, np.hypot(yy-A_[0]-u*e[0], zz-A_[1]-u*e[1])-(ra+(rb-ra)*u))
        SP[i, o[1], o[2]] = q
    SP = gf(SP, (.8, .5, .5)); UV = kap(UVU, UVR, .8); SP = gmin(SP, UV, 1.6); tik('podniebienie miękkie')
    A1 = fald(kraw(LUK1), rown(kraw(LUK1W), len(kraw(LUK1))), 1.25); A2 = fald(kraw(LUK2), rown(kraw(LUK2W), len(kraw(LUK2))), 1.3); tik('łuki')
    # ——— migdałek: elipsoida z dołkami
    MG = elip(MIG_C, MIG_R, MIG_O); rng = np.random.default_rng(4); DOL = []; KIER = []
    for i in range(90):
        f1, f2 = rng.uniform(-.82, .82), rng.uniform(-.8, .8)
        if f1*f1+f2*f2 > .8: continue
        n = u_*f1*MIG_R[0]+MIG_O[2]*f2*MIG_R[2]-w_*MIG_R[1]*np.sqrt(max(1-f1*f1-f2*f2, .05)); p = MIG_C+n
        if all(np.linalg.norm(p-q) > 2.8 for q in DOL): DOL.append(p)
    for p in DOL: k_ = MIG_O[2]*.75+u_*rng.uniform(-.45, .45); KIER.append(k_); MG = mx(MG, -kap([p-k_*1.5, p+k_*1.5], .62)); MG = mx(MG, -kap([p+w_*.2-k_*.8, p+w_*2.4, p+w_*.2+k_*.8], .55))
    MG = MG+.18*np.sin(1.9*Y+1.1*Z)*np.sin(1.6*Z-.8*Y); print('dołki', len(DOL)); Pl['dolki'] = np.array(DOL); Pl['dolkik'] = np.array(KIER); FT = fald(kraw([(11.9, -114.6, 1462.4), (10.7, -113.6, 1457.6), (10.7, -113.2, 1451.4), (11.4, -113.4, 1447.5)]), kraw([(14., -116.2, 1463.6), (14.7, -118.2, 1457.6), (15., -120.6, 1451.4), (14.8, -122, 1446.6)]), .6); tik('migdałek')
    # ——— część nosowa: wał, fałdy, ujście, zachyłek, migdałek gardłowy
    WT = kap(WAL, WALR, 1.); FG = kap(FTG, FTGR, .6); WP = kap(WPR, [1.4, 1.15, .95], .5); FP = kap(FTP, [.95, .8, .5], .4); FD = kap(FDZ, [1.9, 1.7, 1.], .6); AD = None
    for l in ADE: q = kap(kraw(l), [1.7]+[1.95]*(len(kraw(l))-2)+[1.]); AD = q if AD is None else mi(AD, q)          # listewki poprzedzielane bruzdami
    AD = mi(AD, mi(*[kap([(x0*.8, -109.4, 1503.2), (x0, -105.4, 1501.2), (x0*1.05, -101.8, 1496.2), (x0, -99.8, 1489.8), (x0*.85, -99, 1484.6)], 1.75) for x0 in (3.3, 8.2)])); AD = mx(AD, -kap([(0, -101.6, 1488.6), (0, -99, 1489.4)], [1.3, .8])); UJ = kap(TRB, [2.7, 1.7, .9], .5); WT_, FD_ = WT, FD; przesun = lambda P, r, k=0.: mi(kap(P, r, k), mi(kap([(x+1.7, y, z) for x, y, z in P], r, k), kap([(x+3.6, y, z) for x, y, z in P], r, k))); WT, FG, WP, FP, FD = przesun(WAL, WALR, 1.), przesun(FTG, FTGR, .6), przesun(WPR, [1.6, 1.35, 1.05], .5), przesun(FTP, [1.05, .9, .6], .4), przesun(FDZ, [1.7, 1.5, .9], .6); PV = kap(PAS, PASR, .5); PE = kap(FEP, FEPR, .4); PE = mi(PE, kap([(x, y-1.6, z-.7) for x, y, z in FEP], FEPR, .4));          # wypukłości sięgają w bok do ściany – bez szpar za fałdami
    ZG = elip((12.4, -102.9, 1492.4), (5.2, 2.4, 7.8)); tik('część nosowa')
    # ——— światło gardła
    szg = li(oz, (1381, 5.), (1384, 5.5), (1392, 9.5), (1405, 13.5), (1420, 15.5), (1436, 16.2), (1450, 16.6), (1458, 16.6), (1465, 15.4), (1470, 13.6), (1476, 12.8), (1490, 13.4), (1500, 11.5), (1508, 7))[None, None]; tl = (TYL(oz)-.9)[None, None]
    pz = li(oz, (1384, -92.5), (1400, -93.6), (1412, -95.2), (1424, -104), (1430, -108), (1434, -112), (1440, -118), (1466, -118), (1470, -118), (1476, -120), (1480, -124.6), (1512, -124.6))[None, None]; pz = pz-8.*np.clip((AX-7.6)/2.6, 0, 1)*li(oz, (1394, 0), (1402, .75), (1412, 1), (1426, 1), (1433, .3), (1438, 0))[None, None]          # zachyłki gruszkowate otwarte ku tyłowi do gardła
    sg = np.clip((Y-pz)/np.maximum(tl-pz, .5), 0, 1); ksz = np.where((Z > 1439) & (Z < 1512), np.power(np.clip(1-np.abs(np.clip(2*sg-1, 0, 1))**2.2, 0, 1), .5), np.power(np.clip(1-np.abs(2*sg-1)**2.6, 0, 1), .42)); G = mx(mx(AX-szg*ksz, pz-Y), Y-tl)
    G = mx(G, (Z-STROP(oy)[None, :, None])*np.where(Y > -126, 1, 0)); G = mi(G, ZG); KC = bry(*baza_(['Sphenoid bone', 'Occipital bone', 'Atlas'], 1.6, 0), gl=.35); G = mx(G, np.where(Z > 1462, np.where((Z > 1480) & (AX > 7), .5, 1.2)-KC, -9)); G = gf(G, .8); tik('gardło')
    import shapely; rp = shapely.Polygon(np.vstack([RYM[:, [0, 2]], RYM[::-1][1:-1, [0, 2]]*[-1, 1]])).buffer(-1.15).buffer(.6); gx, gz = np.meshgrid(ox-M, oz, indexing='ij'); pp = shapely.points(np.c_[gx.ravel(), gz.ravel()]); dr = (np.where(shapely.contains(rp, pp), -1, 1)*shapely.distance(rp.exterior, pp)).reshape(gx.shape)[:, None, :]; WEJ = mx(dr, mx(pz-9.-Y, Y-(pz+2.2))).astype('f4'); G = mi(G, gf(WEJ, .5)); tik('wejście do krtani')
    # ——— jama ustna właściwa: do środka od łuku zębowego, pod podniebieniem, nad dnem
    an = li(oy, *PIN)[None, :, None]; dno = li(oy, (-181, 1450), (-166, 1446), (-162, 1442.5), (-158, 1441.6), (-150, 1443), (-140, 1446), (-130, 1449), (-124, 1447), (-118, 1440))[None, :, None]+.012*np.clip(AX-6, 0, 30)**2; dach = li(oy, (-181, 1466), (-172, 1474), (-164, 1475.6), (-146, 1475), (-128, 1474.8), (-120, 1474), (-110, 1470), (-106, 1468))[None, :, None]-.004*AX**2
    UW = mx(mx(mx(AX-an, dno-Z), Z-dach), mx(-181-Y, Y+112)); DS = mi(mi(GU, GL), mi(TG, TD))
    PM = np.where((AX > an-1.5) & (Y < -133), 1, 0)          # przedsionek: szczelina na zewnątrz od dziąseł i zębów
    zd = li(oy, (-190, 1440), (-181, 1440.4), (-170, 1441), (-150, 1444), (-133, 1449))[None, :, None]; zg = li(oy, (-190, 1474), (-181, 1474.4), (-165, 1474.6), (-150, 1473.6), (-133, 1472))[None, :, None]; PR = mx(mx(mx(DS-1.5, an-1.-AX), mx(zd-Z, Z-zg)), Y+133.5)
    SZ = mx(mx(np.abs(Z-ZR(ox-M)[:, None, None]).astype('f4')-.55, mx(AX-24.5, Y+176.5)), -(187.4-.022*AX**2)-Y); PRZ = mi(PR, SZ); UW2 = mi(UW, PRZ); tik('jama ustna')
    BR = mi(mi(J, SP), mi(mi(A1, A2), mi(MG, FT))); PELNE = mi(BR, DS)-.15          # to, co wystaje do światła
    SPEW = mi(gmin(UW, G, 1.6), PRZ); L1 = mx(SPEW, -PELNE); L1 = mx(L1, -mi(mi(mi(WT, FG), mi(mi(WP, FP), mi(FD, AD))), mi(PV, PE))); L1 = mi(L1, mx(UJ, -mi(FD_, WT_)+.2)); L1 = mx(L1, -NAG+.1)
    KR = bry(*zodd('swiatlo-krtani')); GRU = mi(bry(*zodd('o-zachylek-gruszkowaty', 'L')), bry(*zodd('o-zachylek-gruszkowaty', 'P'))); DOLN = mi(bry(*zodd('o-dolek-naglosniowy', 'L')), bry(*zodd('o-dolek-naglosniowy', 'P'))); NO = mi(bry(*zodd('swiatlo-nosa', 'L'), gl=.35), bry(*zodd('swiatlo-nosa', 'P'), gl=.35)); NO = mx(NO, Y+123.6); FJ = bry(*zodd('o-fald-jezykowo-naglosniowy-posrodkowy')); FJ = mi(FJ, mi(bry(*zodd('o-faldy-jezykowo-naglosniowe-boczne', 'L')), bry(*zodd('o-faldy-jezykowo-naglosniowe-boczne', 'P'))))
    L1 = mi(L1, mx(mi(KR, mi(GRU, DOLN)), -mi(NAG, FJ)+.1)); FJ = mi(fald([(0, -119.5, 1438.4), (0, -116., 1437.), (0, -112.6, 1437.2)], [(0, -120, 1430.5), (0, -116, 1430), (0, -112, 1430)], .75, 7), fald([(6.2, -119.4, 1438.6), (7., -115.4, 1437), (7., -111.4, 1436.4)], [(6.6, -119, 1430.5), (7.2, -115, 1430), (7.2, -111, 1430)], .95, 7)); DNO = mx(mx(Z-1431.4, Y+111.), AX-8); L1 = mx(L1, -gmin(FJ, DNO, 1.5)); L1 = mi(L1, NO)          # fałdy językowo-nagłośniowe i dno dołków
    tik('jedno światło')
    W['swiatlo'] = siatka_(L1, .5, .02); tik('siatka światła', len(W['swiatlo'][1]))
    # ——— siatki brył (z zapasem .12, żeby nie było szpar przy świetle)
    bez = lambda F, *Q: mx(F, -mi(*Q)) if len(Q) > 1 else mx(F, -Q[0])
    W['jezyk'] = siatka_(J, .4); W['podn-miekkie'] = siatka_(SP-.1, .6); W['luk1'] = siatka_(mx(A1-.1, -(MG-.1)), .5, .2); W['luk2'] = siatka_(mx(A2-.1, -(MG-.1)), .5, .2); W['migdalek'] = siatka_(MG-.1, .2, .2); W['fald-trojkatny'] = siatka_(FT-.1, .4, .2)
    W['wal'] = siatka_(WT-.1, .5, .2); W['fald-tg'] = siatka_(FG-.1, .4, .2); W['warga-p'] = siatka_(WP-.1, .4, .2); W['fald-tp'] = siatka_(FP-.1, .4, .2); W['fald-dzw'] = siatka_(FD-.1, .5, .2); W['adenoid'] = siatka_(mx(AD-.1, Z-1507), .4); W['jezyczek'] = siatka_(mx(UV-.32, Z-1466.), .5); tik('bryły')
    # podniebienie twarde: dolna powierzchnia z(X, y) z dziąsła bazy, ku tyłowi do rozcięgna; rzeźba: szew, fałdy poprzeczne, brodawka przysieczna
    bP = li(oy, *PIN)-6.3; bP = np.where(oy > -131, np.interp(oy, [-131, -128.5], [np.interp(-131, oy, li(oy, *PIN)-6.3), 15.5]), bP); zd_ = np.full(S.k[:2], np.nan)
    for i in range(S.k[0]):
        c = GU[i]; q = (c < 0) & (oz[None] > 1462.5) & (oz[None] < 1477); j = np.argmax(q, 1); ok = q.any(1); jj = np.maximum(j, 1); f1, f0 = np.take_along_axis(c, jj[:, None], 1)[:, 0], np.take_along_axis(c, jj[:, None]-1, 1)[:, 0]; zd_[i] = np.where(ok, oz[jj]-H*np.clip(f1/np.minimum(f1-f0, -1e-3), 0, 1), np.nan)
    X_ = np.abs(ox-M)[:, None]; tylne = 1475.-.0104*X_**2; w = np.clip((oy[None]+149)/9, 0, 1); w = w*w*(3-2*w); zk = np.where(np.isnan(zd_), tylne, zd_); zk = .5*(zk+zk[::-1]); zk = gf(zk*(1-w)+tylne*w, 1.4)
    rz = .55*np.exp(-(X_/.75)**2)*np.clip((oy[None]+168)/3, 0, 1)*np.clip((-150-oy[None])/5, 0, 1)-.3*np.exp(-(X_/.8)**2)*np.clip((oy[None]+152)/5, 0, 1)*np.clip((-131-oy[None])/3, 0, 1)
    yF = lambda k, x: (-165.4, -161.6, -157.8, -153.6)[k]+.030*(x-5)**2+.55*np.sin(x*1.15+k*1.7); dF = (9.4, 12.2, 13.2, 10.)
    for k in range(4): rz = rz+.75*np.exp(-((oy[None]-yF(k, X_))/.75)**2)*np.clip((X_-1.1)/.9, 0, 1)*np.clip((dF[k]-X_)/2.2, 0, 1)
    rz = rz+1.25*np.clip(1-((X_/2.1)**2+((oy[None]+168.6)/3.3)**2), 0, 1)**.6; zp = zk-rz
    Pl.update(podn=dict(ox=ox, oy=oy, z=zp, b=bP), faldy=[[(x, yF(k, x)) for x in np.linspace(1.3, dF[k]-.6, 12)] for k in range(4)])
    ZP = zp[..., None]; bb = bP[None, :, None]; PT = mx(mx(ZP-Z, Z-(ZP+1.9+.02*AX)), mx(AX-bb, mx(-171.6-Y, Y+127.6))*.8); W['podn-twarde'] = siatka_(PT, .25, .3); tik('podniebienie twarde')
    for k in ('g', 'd'):          # dziąsła: skorupa 2 mm bez zębów; górne bez podniebienia i bez pokrywy od strony kości
        Q = {'g': GU, 'd': GL}[k]; T_ = {'g': TG, 'd': TD}[k]; F = mx(Q, -Q-2.1); F = mx(F, -T_+.1); F = mx(F, (Z-1476.3) if k == 'g' else (1436.5-Z))
        if k == 'g': F = mx(F, -mx(mx(AX-bb-.2, -171.4-Y), 1466.5-Z))
        W['dziaslo-'+k] = siatka_(F, .3, .1); from scipy.ndimage import distance_transform_edt as edt_; tl2 = edt_(~(T_ < 0).any(2))*H; an2 = np.abs(ox-M)[:, None]-li(oy, *PIN)[None]; tlo2 = tl2 > 3.2; wsr = tlo2 & (an2 < 0) & (oy[None] > (-176 if k == 'g' else -171)); d1, d2 = edt_(~wsr)*H, edt_(~(tlo2 & ~wsr))*H; wn = gf(np.repeat(((d1-d2)*.5)[..., None], S.k[2], 2).astype('f4'), .9); F2 = F          # obie powierzchnie dziąsła: dwie połowy tej samej skorupy, granica w połowie szerokości zębów
        W['dz-zew-'+k] = siatka_(mx(F2, -wn), .5, .05); W['dz-wew-'+k] = siatka_(mx(F2, wn), .5, .05)
    # jamy (wypełnienia wybieranych pozycji) i warstwy ściany gardła
    PION = mx(Y+111.5, 1444-Z); W['j-usta'] = siatka_(mi(mx(mx(L1, PION), UW-.25), mx(PR-.25, -DS+.2)), .5, .05); W['j-wlasciwa'] = siatka_(mx(mx(L1, PION), UW-.25), .5, .1); W['j-przedsionek'] = siatka_(mx(mx(PR-.25, -DS+.2), 0*Y-9), .4, .1); W['j-policzkowa'] = siatka_(mx(mx(PR-.35, -DS+.1), mx(-164-Y, -AX)), .4, .2)
    GARD = mx(mx(L1, -PION), mx(Y+0*Z+84, -123.8-Y)); GARD = mx(GARD, -mx(KR, -Y-140)); W['j-gardlo'] = siatka_(GARD, .5, .1); zn = 1470.; W['g-nosowa'] = siatka_(mx(GARD, 1469.5+.55*np.clip(-104-Y, 0, 30)-Z), .5, .1); W['g-ustna'] = siatka_(mx(GARD, mx(Z-(1469.3+.55*np.clip(-104-Y, 0, 30)), 1437.4-Z)), .5, .2); W['g-krtaniowa'] = siatka_(mx(GARD, Z-1437.2), .5, .1); tik('jamy')
    yk = (li(oz, (1384, -90.5), (1412, -94), (1424, -100), (1437, -104.5), (1466, -106.5), (1471, -112), (1480, -120.5), (1512, -121))[None, None]); OTW = yk-Y          # ściana tylna i boczne; z przodu trzy otwory
    o = przytnij_((-99, -130, 1381), (99, -84, 1512)); P_ = Siatka3([0, 0, 0], [1, 1, 1], H); P_.k = G[o].shape; GG = np.full(S.k, 9., 'f4'); GG[o] = gf(P_.odl(mi(G, GRU)[o] < 0).astype('f4'), 1.); G = GG          # prawdziwa odległość od światła gardła
    GORA = mx(1385-Z, Z-np.maximum(STROP(oy)[None, :, None], np.where(AX > 5.5, 1498.5, 0))-3.2); GORA = gf(GORA.astype('f4'), .8)
    sk = lambda a, b, *q: siatka_(mx(mx(mx(G-b, -(G-a)), OTW), GORA if not q else mx(GORA, q[0])), .7, .1)
    W['gardlo'] = sk(1.25, 2.2); W['w-sluzowa'] = sk(.1, 1.); W['w-wloknista'] = sk(1., 2.); W['bl-podstawna'] = sk(1.05, 2.3, 1486.5-Z); W['w-sprezysta'] = sk(1.05, 2.1, Z-1452); tik('ściana gardła')
    pickle.dump(dict(W=W, Pl=Pl), open(T3+'/cache/us_pola.pkl', 'wb')); np.savez_compressed(T3+'/cache/us_pola.npz', J=J.astype('f2'), SP=SP.astype('f2'), GU=GU.astype('f2'), GL=GL.astype('f2'), TG=TG.astype('f2'), TD=TD.astype('f2'), L1=L1.astype('f2'), KP=KP.astype('f2'), PRZ=PRZ.astype('f2'), UW=UW.astype('f2'), GG=GG.astype('f2'), FJ=mi(FJ, mi(GRU, 9)).astype('f2') if 0 else FJ.astype('f2'), DOLN=DOLN.astype('f2')); tik('zapis', {k: len(v[1]) for k, v in W.items()})
