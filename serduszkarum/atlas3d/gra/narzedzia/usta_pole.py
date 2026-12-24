"""GRA, SWIAT-USTA 1/2: zamknięta sala jamy ustnej z gardłem jako pole wokselowe (ujemne = światło) z pól atlasu (cache/us_pola.npz, zęby z cache/pok_zb_zeby.pkl).
Zmiany postawy względem atlasu (usta w atlasie są zwarte): żuchwa opuszczona o ALFA wokół stawu, język cofnięty i przygładzony w dół (widać okolicę podjęzykową), przedsionek lekko wydęty, wargi zwarte, nagłośnia wyjęta (osobna, ruchoma bryła).
python3 gra/narzedzia/usta_pole.py → cache/su_pole.npz"""
import sys, os, time, pickle; T3 = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, T3+'/pok_src')
import us_pola as U; from us_pola import *; from scipy.ndimage import map_coordinates as mc_, distance_transform_edt as edt
from scipy.interpolate import RegularGridInterpolator
G = Siatka3((M-44, -203, 1378), (M+44, -84, 1500), H); gx, gy, gz = [a.astype('f4') for a in G.osie()]; X = np.abs(gx-M)[:, None, None]; Xz = (gx-M)[:, None, None]; Yg = gy[None, :, None]; Zg = gz[None, None]; K = G.k
ALFA = np.radians(8.2); PST = (-96., 1489.)
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1)); smax = lambda a, b, k: -gmin(-a, -b, k)
def probkuj(F, x, y, z, poza=9.): return mc_(np.asarray(F, 'f4'), [np.broadcast_to(np.asarray((x+M-S.x0[0])/H, 'f4'), K), np.broadcast_to(np.asarray((y-S.x0[1])/H, 'f4'), K), np.broadcast_to(np.asarray((z-S.x0[2])/H, 'f4'), K)], order=1, mode='constant', cval=poza)
def odwroc(y, z, w):          # punkt świata gry → położenie spoczynkowe żuchwy (atlas)
    a = ALFA*w; dy = y-PST[0]; dz = z-PST[1]; return PST[0]+dy*np.cos(a)+dz*np.sin(a), PST[1]+dz*np.cos(a)-dy*np.sin(a)
def otworz(P, w=1.):          # położenie spoczynkowe → świat gry
    P = np.array(P, float); a = ALFA*w; dy = P[..., 1]-PST[0]; dz = P[..., 2]-PST[1]; Q = P.copy(); Q[..., 1] = PST[0]+dy*np.cos(a)-dz*np.sin(a); Q[..., 2] = PST[1]+dz*np.cos(a)+dy*np.sin(a); return Q
WS = lambda y: sm(-108, -128, y)
COF = lambda y: 17.5*sm(-124, -166, y); OBN = lambda y: 3.6*sm(-104, -122, y)*sm(-150, -132, y)
def kapG(P, r, k=0.): 
    P = np.array(P, float); r = np.broadcast_to(np.array(r, float), (len(P),)); Q = np.full(K, 9., 'f4')
    for a, b, ra, rb in zip(P[:-1], P[1:], r[:-1], r[1:]):
        R = max(ra, rb)+5; lo = np.minimum(a, b)-R; hi = np.maximum(a, b)+R; ox = [i for i in range(K[0]) if lo[0] <= X[i, 0, 0] <= hi[0]]; o = (slice(min(ox), max(ox)+1), slice(max(0, int((lo[1]-G.x0[1])/H)), int((hi[1]-G.x0[1])/H)+2), slice(max(0, int((lo[2]-G.x0[2])/H)), int((hi[2]-G.x0[2])/H)+2))
        x, y, z = X[o[0]], Yg[:, o[1]], Zg[..., o[2]]; d = b-a; u = np.clip(((x-a[0])*d[0]+(y-a[1])*d[1]+(z-a[2])*d[2])/max(d@d, 1e-9), 0, 1); q = np.sqrt((x-a[0]-u*d[0])**2+(y-a[1]-u*d[1])**2+(z-a[2]-u*d[2])**2)-(ra+(rb-ra)*u); Q[o] = np.minimum(Q[o], q) if not k else gmin(Q[o], q, k)
    return Q
YB = lambda x: np.interp(x, [0, 7, 12, 16, 20], [-116.0, -115.2, -110.8, -107.8, -106.5])          # poziom brzegu dołków (przednia ściana gardła)
GLD = lambda x: np.interp(x, [0, 1.5, 3.6, 4.8, 14.2], [3.8, 4.2, 4.5, 4.4, 0.])          # głębokość dołków [mm]; ku bokom łagodna pochylnia (ok. 44°), którą się wychodzi
PZD = lambda z: sm(1439.4, 1434.4, z)*sm(1416.2, 1421.5, z)          # przód: stroma nasada języka; tył: grzbiet, z którego wyrasta liść nagłośni
def dolki(L):
    """Dołki nagłośniowe, celowo szersze i głębsze niż w atlasie (24.12, trzecie zgłoszenie użytkownika: „nagłośni nie ma w języku”): nasada języka urywa się stromo, za nią dwa dołki rozdzielone fałdem językowo-nagłośniowym pośrodkowym, dopiero za nimi, nisko, liść nagłośni (usta_siatka.py). Bochenek III 110, 142."""
    # nasada języka opada stromiej niż w atlasie (do 5,4 mm głębiej, guzki migdałka zostają), więc już z grzbietu języka widać rów i stojącą za nim nagłośnię
    ile = 5.4*sm(1459.5, 1446.5, Zg)*sm(1432., 1438., Zg)*sm(-102., -112., Yg)*sm(13., 7.5, X); ii, _, kk = np.meshgrid(*[np.arange(n, dtype='f4') for n in K], indexing='ij'); L = mc_(L, [ii, np.arange(K[1], dtype='f4')[None, :, None]+ile/H, kk], order=1, mode='nearest').astype('f4'); del ii, kk
    x2, z2 = np.meshgrid(np.abs(gx-M), gz, indexing='ij'); yF = YB(x2)-GLD(x2)*PZD(z2); yF = yF+.30*np.sin(1.05*x2+.7*z2)*np.sin(.95*z2-.45*x2+1.)*PZD(z2)*sm(13.5, 9, x2); g1, g2 = np.gradient(yF, H); nm = np.sqrt(1+np.clip(g1**2+g2**2, 0, 9))[:, None]
    TR = (yF[:, None]-Yg)/nm; TR = smax(smax(TR, Yg+107., 1.), Zg-1440.6, 1.); TR = smax(TR, (1416.6+(Yg+119.3)*.56-Zg)*.87, 1.2); TR = smax(TR, X-15.4, 1.2); L = gmin(L, TR, .9)
    yV = np.interp(gz, [1404, 1408, 1417.5, 1420.5], [-111., -112., -116.2, -117.4])[None, None]; VE = smax(smax(smax((yV-Yg)*.9, Yg+109., .8), X-4.5, 1.2), np.abs(Zg-1413.2)-7.6, 1.); L = gmin(L, VE, .9)          # przednia ściana przedsionka krtani przechodzi gładko w tylną powierzchnię nagłośni
    pb = lambda P: mc_(L, ((np.asarray(P, float)+[M, 0, 0]-G.x0)/H).T, order=1, mode='nearest')
    def nad(x, z, h):          # punkt na podłodze (przednia ściana) pod osią, h mm nad nią
        yy_ = np.arange(-98., -124., -.1) if x > 10 else np.arange(-106., -124., -.1); q = pb(np.stack([yy_*0+x, yy_, yy_*0+z], 1)) < 0; i = np.argmax(q); k = np.argmax(~q[i:]); return (x, yy_[i+k]+h, z)
    # fałd językowo-nagłośniowy pośrodkowy: cienki grzebień na samym dnie; boczne: niskie wały na pochylni
    L = smax(L, -kapG([(0, -118.2, 1436.4), (0, -118.0, 1433.6), (0, -118.3, 1429.), (0, -118.4, 1425.), (0, -118.0, 1421.8), (0, -116.8, 1419.2)], [.5, .85, 1.0, 1.1, 1.2, 1.0], .6), .9)
    L = smax(L, -kapG([nad(10.4-.16*i, zz, -.45) for i, zz in enumerate(np.arange(1435.5, 1419.5, -2.))], [.6, .9, 1.05, 1.1, 1.1, 1.1, 1.0, .8], .6), 1.0)
    # fałd gardłowo-nagłośniowy: od ściany bocznej do brzegu nagłośni, oddziela dołek od zachyłka gruszkowatego
    L = smax(L, -kapG([nad(16.4-8.2*u, 1433.-12.2*u**.9, -.45) for u in np.linspace(0, 1, 8)], [1.3, 1.35, 1.4, 1.35, 1.3, 1.2, 1.1, .9], .7), 1.2)
    # fałd nalewkowo-nagłośniowy: od wierzchołka chrząstki nalewkowatej do brzegu bocznego nagłośni (Bochenek III 142), coraz niższy
    return smax(L, -kapG([(6.6, -102.6, 1422.8), (7.1, -105.4, 1422.6), (7.6, -108.4, 1422.), (7.8, -111.2, 1421.), (7.6, -113.8, 1419.2), (7.0, -116., 1416.8)], [2.3, 2.0, 1.65, 1.35, 1.15, 1.0], .8), 1.4)
if __name__ == '__main__':
    N = np.load(T3+'/cache/us_pola.npz'); Pl = pickle.load(open(T3+'/cache/us_pola.pkl', 'rb'))['Pl']; w = WS(Yg); yq, zq = odwroc(Yg, Zg, w); tik('start', K)
    # ——— zęby (korony i korzenie z guzkami) i dziąsła
    Zb = pickle.load(open(T3+'/cache/pok_zb_zeby.pkl', 'rb')); TG = np.full(S.k, 9., 'f4'); TD = TG.copy(); RG = TG.copy(); RD_ = TG.copy(); HNg = np.full(S.k, -9., 'f4'); HNd = HNg.copy(); Dg = np.full(S.k, 99., 'f4'); Dd = Dg.copy()
    for k_, d in Zb.items():
        if k_[0] == 'm': continue
        v = np.concatenate([d['k'][0], d['r'][0]]); t = np.concatenate([d['k'][1], d['r'][1]+len(d['k'][0])]); kor = bry(*d['r'], gl=.35); f = np.minimum(bry(*d['k'], gl=.35), kor); ax3 = d['R'][2]; hh = (ox[:, None, None]-d['o'][0])*ax3[0]+(oy[None, :, None]-d['o'][1])*ax3[1]+(oz[None, None]-d['o'][2])*ax3[2]; kor = np.maximum(kor-1.15, hh-.35); pp = np.sqrt((ox[:, None, None]-d['o'][0])**2+(oy[None, :, None]-d['o'][1])**2+0*oz[None, None])
        if k_[0] == 'g': TG = np.minimum(TG, f); RG = np.minimum(RG, kor); HNg = np.where(pp < Dg, hh, HNg); Dg = np.minimum(Dg, pp)
        else: TD = np.minimum(TD, f); RD_ = np.minimum(RD_, kor); HNd = np.where(pp < Dd, hh, HNd); Dd = np.minimum(Dd, pp)
    TG = np.minimum(TG, TG[::-1]); TD = np.minimum(TD, TD[::-1]); RG = np.minimum(RG, RG[::-1]); RD_ = np.minimum(RD_, RD_[::-1]); tik('zęby'); HNg = np.where(ox[:, None, None] < M, HNg[::-1], HNg); HNd = np.where(ox[:, None, None] < M, HNd[::-1], HNd); Dg = np.minimum(Dg, Dg[::-1]); Dd = np.minimum(Dd, Dd[::-1]); f4 = lambda k: N[k].astype('f4')
    GU, GL, J, SP, L1 = f4('GU'), f4('GL'), f4('J'), f4('SP'), f4('L1'); GU = gmin(np.minimum(GU, GU[::-1]), RG, 1.2); GL = gmin(np.minimum(GL, GL[::-1]), RD_, 1.2); GU = smax(GU, gf(np.where(Dg < 13, HNg-.55-.10*np.clip(Dg-3, 0, 9), -9), .7)*np.where(AX[:, 0]+0*oy[None] > 0, 1, 1)[..., None], .8); GL = smax(GL, gf(np.where(Dd < 13, HNd-.55-.10*np.clip(Dd-3, 0, 9), -9), .7), .8)
    gU = probkuj(GU, X, Yg, Zg); gL = probkuj(GL, X, yq, zq); tU = probkuj(TG, X, Yg, Zg); tL = probkuj(TD, X, yq, zq); tik('dziąsła')
    # ——— język: cofnięty, obniżony; boki przedłużone w dół (bez nawisu)
    BG = Pl['bg']; bgx, bgy = np.abs(BG[:, 0]-M), BG[:, 1]; yj, zj = yq, zq+1.2*sm(-104, -118, yq); JJ = probkuj(J, X, yj, zj, 9.); x2, y2 = np.meshgrid(np.abs(gx-M), gy, indexing='ij')
    # trzon języka: własna postawa (cofnięty, wierzchołek uniesiony), szerokość z łuku zębów dolnych; mm: grzbiet, półszerokość, opad ku brzegom
    PR_ = np.array([(-158, 1446, 5.), (-157, 1451.5, 9.), (-155.4, 1454.4, 11.), (-152.6, 1456.8, 12.8), (-148.6, 1458.4, 14.2), (-144, 1459.6, 15.6), (-137, 1461.2, 17.8), (-130, 1461.9, 18.4), (-124, 1461.3, 17.6), (-118, 1459.4, 16.6), (-108, 1454, 15.5)]); from scipy.interpolate import PchipInterpolator as Pc
    gr = Pc(PR_[:, 0], PR_[:, 1])(np.clip(gy, -158, -108))[None]; hw = Pc(PR_[:, 0], PR_[:, 2])(np.clip(gy, -158, -108))[None]; u = np.clip(x2/hw, 0, 1.6); HT = gr-7.5*(1-np.power(np.clip(1-np.clip(u, 0, 1)**2.5, 0, 1), 1/2.2))-7*np.clip(u-1, 0, 1)*hw/6-np.clip(-158-y2, 0, 9)*4
    HT = HT+.55*np.exp(-((x2-6.5)/4.5)**2)*sm(-156, -146, y2); yg2 = np.interp(x2, bgx, bgy, right=bgy[-1]-3); HT = HT-.75*np.exp(-(x2/.85)**2)*sm(-155, -150, y2)*sm(-123, -127, y2)-1.0*np.exp(-((y2-yg2)/.9)**2)*sm(18, 15, x2)-1.5*np.exp(-((y2+121.8)/1.2)**2-(x2/1.1)**2); HT = gf(HT, .6)
    g1, g2 = np.gradient(HT, H); lj = ((Zg-HT[..., None])/np.sqrt(1+np.clip(g1**2+g2**2, 0, 9))[..., None]).astype('f4'); w_1 = sm(-114, -122, Yg); tJ = np.where(w_1 > 0, lj*w_1+JJ*(1-w_1), JJ)
    dno = np.interp(yq[0, :, :], [-176, -168, -162, -156, -148, -140, -128], [1443.5, 1443.4, 1444.2, 1446, 1450.5, 1454.0, 1456])[None]+.010*np.clip(X-7, 0, 40)**2; dD = (zq-dno); tik('język')
    podj = np.minimum(kapG(otworz([(2.4, -168.2, 1443.6), (2.3, -167.4, 1445.0)]), [1.7, 1.05], .6), kapG(otworz([(3.4, -166.6, 1443.4), (8.6, -161.6, 1444.8), (13.4, -154.5, 1448.6)]), [1.2, 1.5, 1.2], .8)); wedz = kapG([(0, -164.4, 1433.6), (0, -160.4, 1436.2), (0, -158.2, 1442.0), (0, -156.4, 1448.0), (0, -155.2, 1452)], [.55, 1.0, 1.0, .8, .4], .5)
    # rzeźba języka: brodawki liściaste na brzegach, migdałek językowy na nasadzie
    lisc = .62*np.cos(2*np.pi*(Yg+.25*Zg)/2.35)*sm(12.2, 14.6, X)*sm(-137.5, -134, Yg)*sm(-124.5, -127, Yg)*sm(1444, 1449, Zg)*(np.abs(tJ) < 2.5); tJ = tJ-lisc; rng = np.random.default_rng(5); PJ = []; v, t = S.pow(gf(J, .6)); v = v[(np.abs(v[:, 0]-M) < 17) & (v[:, 1] > -124) & (v[:, 1] < -101) & (v[:, 2] > 1436)]; rng.shuffle(v)
    for p in v:
        a = p[1]-np.interp(abs(p[0]-M), bgx, bgy); 
        if a > 2.6 and p[1] < -96 and all((p-q)@(p-q) > 3.7**2 for q in PJ): PJ.append(p)
    PJ = np.array(PJ); gal = np.full(K, 9., 'f4'); tik('guzki migdałka językowego', len(PJ))
    for p in PJ:
        w1 = WS(p[1]); q = otworz(p, w1)-[0, 0, 1.2*float(sm(-104, -118, p[1]))]; r = rng.uniform(1.75, 2.25); lo = [int((q[i]-5-G.x0[i])/H) for i in range(3)]; o = tuple(slice(max(0, l), l+21) for l in lo); d = np.sqrt((Xz[o[0]]+M-q[0])**2+(Yg[:, o[1]]-q[1])**2+((Zg[..., o[2]]-q[2]))**2); gal[o] = np.minimum(gal[o], d-r)
    tJ = gmin(tJ, gal+.75, 1.3)
    # ——— podniebienie twarde (rzeźba z atlasu, wyraźniejsza), miękkie, łuki, migdałki
    P_ = Pl['podn']; zp = gf(P_['z'], .5); zg_ = gf(P_['z'], 4); f = RegularGridInterpolator((P_['ox']-M, P_['oy']), zg_, bounds_error=False, fill_value=None); xx, yy = np.meshgrid(gx-M, gy, indexing='ij'); ZP = f(np.stack([np.clip(xx, -35, 35), yy], -1)).astype('f4'); ZP = .5*(ZP+ZP[::-1]); dP = np.where(True, ZP[..., None]-Zg, 0)          # ujemne = powyżej sklepienia, tkanka
    sP = probkuj(SP, X, Yg, Zg); A1 = fald(kraw(LUK1), rown(kraw(LUK1W), len(kraw(LUK1))), 1.25); l2, l2w = [(*[q for q in Q_ if q[2] > 1442],) for Q_ in (LUK2, LUK2W)]; A2 = fald(kraw(l2), rown(kraw(l2w), len(kraw(l2))), 1.3);          # dolna część łuku podniebienno-gardłowego powstaje niżej, na ścianie gardła gry (zanika w niej, bez uciętego końca)
    MG = elip(MIG_C, MIG_R, MIG_O); KR_ = []; rng = np.random.default_rng(12)
    for i in range(400):
        f1, f2 = rng.uniform(-.72, .72), rng.uniform(-.66, .66)
        if f1*f1+f2*f2 > .55: continue
        n = u_*f1*MIG_R[0]+MIG_O[2]*f2*MIG_R[2]-w_*MIG_R[1]*np.sqrt(max(1-f1*f1-f2*f2, .05)); p = MIG_C+n
        if all(np.linalg.norm(p-q) > 3.3 for q in KR_): KR_.append(p)
    for p in KR_: MG = smax(MG, -kap([p-w_*.6, p+w_*.6, p+w_*2.6], [1.15, .8, .55]), .7)
    MG = MG+.22*np.sin(1.3*Y+.9*Z)*np.sin(1.2*Z-.8*Y); boki = gmin(gmin(A1, A2, 1.), MG, .5); bK = probkuj(boki, X, Yg, Zg); KR_ = np.array(KR_); print('krypty', len(KR_)); tik('podniebienie, łuki, migdałki')
    # ——— skorupa zewnętrzna: policzki i wargi, odsunięte od łuku zębowego
    PI = np.array(PIN); an = np.interp(gy, PI[:, 0], PI[:, 1], left=-1, right=PI[-1, 1]); wn = (np.abs(gx-M)[:, None] < an[None]) & (gy[None] < -112); D2 = (edt(~wn)-edt(wn))*H; D2 = gf(np.where(wn, -edt(wn), edt(~wn))*H, 1.2)[..., None]
    zl = 1452.6; sz = gf(np.interp(gy, [-190, -178, -160, -145, -135, -129, -122, -112], [8.6, 11.4, 12.4, 12.4, 10.0, 4.8, 2.2, 1.0]), 3)[None, :, None]; zz = np.exp(-((Zg-zl-3.6)/2.6)**2)+np.exp(-((Zg-zl+3.6)/2.6)**2); sz = sz-1.6*zz*sm(-172, -181, Yg)
    zgw = np.interp(gy, [-190, -181, -165, -150, -133, -124, -112], [1467.5, 1470.5, 1473.6, 1473.6, 1472, 1474, 1473])[None, :, None]; zdw = np.interp(yq[0], [-190, -181, -170, -150, -133, -120], [1443.5, 1441.4, 1441.4, 1444, 1449, 1444])[None]
    P0 = smax(smax(D2-sz, Zg-zgw-6*sm(4, -2, D2), 3.2), zdw-3*sm(1, -5, D2)-zq, 3.2); P0 = smax(P0, -9999-Yg*0, .1); sl = kapG([(0, -188.6, zl), (12, -186.0, zl-.3), (20.5, -178.5, zl-1.2)], [1.5, 1.4, .9], .5); P0 = gmin(P0, sl, .9); tik('policzki, wargi')
    dD = dD+16*sm(-4.5, -1., D2); mie = gmin(gL, dD, 2.2);          # dno jamy ustnej tylko wewnątrz łuku zębów
    mie = gmin(mie, tJ, 1.5); mie = gmin(mie, np.minimum(podj, wedz), 1.1); gora = gmin(gU, np.where(D2 < 3, dP, 9.), 1.4); x_, y_, sg_ = np.abs(xx), yy, np.sign(xx); rug = np.zeros_like(ZP)
    for k_, (y0_, dl_, am_) in enumerate([(-170.2, 8.0, .75), (-167.4, 11.0, .95), (-164.7, 12.5, .85), (-161.6, 14.0, 1.0), (-158.9, 12.0, .8), (-155.8, 13.0, .9), (-152.6, 9.5, .7), (-149.8, 7.0, .45)]): yf_ = y0_+.026*(x_-3)**2+.55*np.sin(x_*.9+k_*1.9+sg_*.8)+.4*np.sin(x_*2.3+k_*2.7+sg_*1.7); rug += am_*(.72+.28*np.sin(x_*1.6+k_+sg_))*np.exp(-((y_-yf_)/(.52+.10*np.sin(x_+k_)))**2)*np.clip((x_-1.1-.5*(k_ % 2))/1.0, 0, 1)*np.clip((dl_+1.2*sg_*np.sin(k_*2.1)-x_)/2.4, 0, 1)
    rug += .55*np.exp(-(x_/.62)**2)*np.clip((y_+167)/3, 0, 1)*np.clip((-134-y_)/8, 0, 1)+1.2*np.clip(1-((x_/1.9)**2+((y_+172.2)/2.9)**2), 0, 1)**.6; rug = 0          # fałdy poprzeczne i szew rysuje cieniowanie (usta-material.js), tu sklepienie gładkie
    gora = gmin(gora, sP, 2.0); PEL = np.minimum(gmin(mie, bK, 1.0), gmin(gora, bK, 1.0))
    brp = kapG([(35.6, -140.6, 1465.6), (39, -140.2, 1466.2)], [1.05, 1.9], .5); wp = np.minimum(kapG([(0, -181.6, 1466.4), (0, -186.4, 1464.4)], [.5, .8]), kapG(otworz([(0, -178.6, 1444.6), (0, -184.6, 1446.6)]), [.5, .8])); PEL = gmin(PEL, np.minimum(brp, wp), 1.2)
    SAL = smax(smax(P0, -PEL, .7), Yg+106-6*sm(1466, 1456, Zg), 1.); SAL = np.where(Yg > -98, 9., SAL); tik('sala')
    # ——— gardło z atlasu: nagłośnia wyjęta, światło lekko rozwarte, krtań zamknięta fałdami, początek przełyku
    NAG = bry(*zodd('o-naglosnia'), gl=.4); L1 = np.minimum(L1, np.maximum(NAG-.45, 0*Z+Y+99)); L1 = np.where((Y < -124.2) & (Z > 1478), 9., L1); gl_ = np.array(U.ODD['k']['o-wargi-glosowe|L']['v']).reshape(-1, 3); print('fałdy głosowe z', gl_[:, 2].min(), gl_[:, 2].max(), gl_[:, 1].min(), gl_[:, 1].max(), 'nagłośnia', zodd('o-naglosnia')[0].min(0), zodd('o-naglosnia')[0].max(0)); zgl = gl_[:, 2].max()+.3
    # fałd gardłowo-nagłośniowy w atlasie dochodzi do nagłośni; tu nagłośnia jest osobną, ruchomą bryłą, więc zostawał z niego wolny, ucięty wałek w powietrzu: wycinamy go (światło jak tuż nad i pod nim), a niżej kładziemy jako niski wał NA ścianie
    F_ = kap(FEP, FEPR); ka, kb = [int(round((q-S.x0[2])/H)) for q in (1430., 1440.)]; t_ = np.clip((Z-1430.)/10., 0, 1); wz = L1[:, :, ka:ka+1]*(1-t_)+L1[:, :, kb:kb+1]*t_; L1 = np.where((F_ < 1.6) & (Z > 1430) & (Z < 1440), np.minimum(L1, wz), L1)
    L1 = np.maximum(L1, np.where((Y < -97.5) & (Z < 1424), zgl-Z, -9)); Lg = probkuj(L1, Xz, Yg, Zg); Lg = Lg-1.15*sm(1440, 1426, Zg)*sm(-101, -97, Yg)-.5*sm(1440, 1426, Zg); GAR = np.where(Yg < -127, 9., Lg)
    PP = [(1.6, -94., 1405), (3.4, -92.8, 1398), (5.2, -92.4, 1390), (6.0, -92.6, 1384), (6.2, -92.2, 1377)]; PR = [4.4, 4.0, 3.7, 3.8, 4.0]; Q = np.full(K, 9., 'f4')
    for a, b, ra, rb in zip(PP[:-1], PP[1:], PR[:-1], PR[1:]): a, b = np.array(a), np.array(b); d = b-a; u = np.clip(((Xz-a[0])*d[0]+(Yg-a[1])*d[1]+(Zg-a[2])*d[2])/(d@d), 0, 1); Q = gmin(Q, np.sqrt((Xz-a[0]-u*d[0])**2+(Yg-a[1]-u*d[1])**2+(Zg-a[2]-u*d[2])**2)-(ra+(rb-ra)*u), .8)
    Qo = np.full(K, 9., 'f4')
    for a, b in zip(PP[:-1], PP[1:]): a, b = np.array(a), np.array(b); d = b-a; u = np.clip(((Xz-a[0])*d[0]+(Yg-a[1])*d[1]+(Zg-a[2])*d[2])/(d@d), 0, 1); Qo = np.minimum(Qo, np.sqrt((Xz-a[0]-u*d[0])**2+(Yg-a[1]-u*d[1])**2+(Zg-a[2]-u*d[2])**2)) if a[2] < 1404.9 else np.sqrt((Xz-a[0]-u*d[0])**2+(Yg-a[1]-u*d[1])**2+(Zg-a[2]-u*d[2])**2)
    GAR = smax(GAR, np.where(Zg < 1409, Qo-3.9-15*sm(1392, 1408, Zg), -9.), 1.5); GAR = gmin(GAR, Q, 1.8);          # lejek ku zwieraczowi górnemu
    # ——— struktury na ścianach gardła: zawsze wyrastają ze ściany i w niej zanikają
    pb = lambda P: mc_(GAR, ((np.asarray(P, float)+[M, 0, 0]-G.x0)/H).T, order=1, mode='nearest')
    def sciana_(o, d, r0, r1=30.):          # pierwszy punkt tkanki na promieniu o + t·d
        t = np.arange(r0, r1, .1); q = pb(np.asarray(o)+t[:, None]*np.asarray(d)); i = np.argmax(q > 0); return t[i] if q[i] > 0 else r1
    lk = kraw(LUK2); lz = lk[::-1, 2]; A2d = []; A2z = []          # łuk podniebienno-gardłowy: od 1445 mm w dół po ścianie bocznej, wystaje coraz mniej i ok. 1418 mm wtapia się w ścianę
    for zz in np.arange(1446., 1412., -1.5):
        e = np.array([np.interp(zz, lz, lk[::-1, k]) for k in (0, 1)]); R = sciana_([0, e[1]-2.4, zz], [1., 0, 0], 4.) if zz > 1440 else (lambda t, q: t[np.nonzero(q < 0)[0][-1]])(np.arange(4., 20., .1), pb([[q_, e[1]-2.4, zz] for q_ in np.arange(4., 20., .1)]))          # ściana boczna tuż przed łukiem (dół migdałkowy i niżej); poniżej 1440 najdalsze światło, bo bliżej osi stoją już fałdy nalewkowo-nagłośniowe
        if zz > 1440: wy0 = max(R-e[0], 0)
        wy = wy0*float(sm(1417, 1440, zz)); A2d.append((R-wy+1.3, e[1], zz)); A2z.append((R-wy*.3+3.4, e[1]+.4, zz))
    print('łuk podniebienno-gardłowy: wystaje', round(wy0, 1), 'mm na 1440, 0 na 1417'); A2b = gmin(kapG(A2d, 1.3, .8), kapG(A2z, 2.6, .8), 1.4)
    zc = 1421.2+7.*sm(-109.8, -103.6, Yg); GAR = gmin(GAR, smax(smax((zc-Zg)*.8, np.abs(X-7.4)-2.8, .9), np.abs(Yg+107.2)-3.4, .9), .9)          # przedni koniec fałdu nalewkowo-nagłośniowego opada łagodnie do nasady nagłośni (jest osobną bryłą), zamiast kończyć się uciętym guzem
    PELt = np.minimum(tJ, sP)+.7*np.clip(1436-Zg, 0, 40); PELt = np.minimum(PELt, bK); GAR = smax(GAR, -PELt, .7); GAR = smax(GAR, -A2b, 1.4); L = gmin(SAL, GAR, 1.2); L = np.where(Yg < -200, 9., L); L = dolki(L); L = gf(L, .75)
    from skimage.measure import label as lab_; tk = lab_(L >= 0); ile_ = np.bincount(tk.ravel()); wys = (tk > 0) & (tk != 1+np.argmax(ile_[1:])); print('oderwane kawałki tkanki usunięte:', int((ile_[1:] > 0).sum()-1), int(wys.sum()), 'wokseli'); L = np.where(wys, -.4, L); tik('gardło')
    zeby = np.minimum(tU, tL); np.savez_compressed(T3+'/cache/su_pole.npz', L=L.astype('f2'), zeby=zeby.astype('f2'), J=tJ.astype('f2'), GL=gL.astype('f2'), GU=gU.astype('f2'), SP=sP.astype('f2'), BK=bK.astype('f2'), dP=dP.astype('f2'), D2=D2.astype('f2'), x0=G.x0, krypty=KR_, NAGl=np.zeros(1), mig=np.array([MIG_C, u_, w_, MIG_O[2]]), oko=Pl['oko'], bg=BG, oslepy=Pl['oslepy'], PJ=PJ); tik('zapis')
