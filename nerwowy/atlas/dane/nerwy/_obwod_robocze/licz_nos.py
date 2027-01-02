"""Jama nosowa do okolicy „Nos i podniebienie” (t. V, s. 166, 187–196, 377): lewa połowa głowy przecięta tuż obok przegrody – ściana boczna z małżowinami i odsłoniętym kanałem podniebiennym – oraz sama przegroda.
Kości i błona śluzowa z modelu postaci; kształt trzech małżowin (zawinięta blaszka przyczepiona górnym brzegiem) i okienka nad nerwami są wymodelowane tutaj, okienka idą wzdłuż tych samych osi, którymi prowadzone są nerwy.
python3 licz_nos.py [katalog pośredni]"""
import sys, json; from pathlib import Path
D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia'), str(Path(__file__).resolve().parent)]
import numpy as np, trimesh, fast_simplification as fs, cialo as C, licz_czaszka as LC
from scipy import ndimage as nd; from skimage import measure
from _bryly_wspolne import cien, zapisz_tk; from nerwy import krzywa; from _nos_osie import OSIE; from malarz_ciecia import Ciecie, wielokaty, trojkaty, zapisz_obraz, miks, kl, gst
H = LC.H = .5; A0 = LC.A0 = np.array([-4., -210., 1448.]); N = LC.N = np.array([124, 254, 226]); X0 = 1.25; XP = 2.2                      # płaszczyzny cięcia: ściana boczna, przegroda
X, Y, Z = [A0[i]+H*np.arange(N[i]) for i in range(3)]; edt = lambda W: nd.distance_transform_edt(~W, sampling=H); wn = lambda W: nd.gaussian_filter(W.astype('f4'), 1.)
def bryly(kat):
    pl = Path(kat or '/nie ma')/'nos.npz'
    if pl.exists(): z = np.load(pl); return {k: z[k] for k in z.files}
    S = C.spis(True); W = {}
    for n in ('kosc-klinowa', 'kosc-sitowa', 'kosc-podniebienna', 'szczeka', 'kosc-lzowa', 'lemiesz', 'o-blona-sluzowa-jamy-nosowej', 'p-podniebienie-miekkie', 'o-nos-zewnetrzny', 'p-warga-gorna', 'o-chrzastka-przegrody-nosa', 'chrzastki-nosa', 'kosc-nosowa', 'kosc-czolowa', 'kosc-potyliczna', 'zeby-gorne'):
        W[n] = np.zeros(N, bool)
        for s in [s for i, s in S if i == n]: v, t, *_ = C._jedna(n, s); W[n] |= LC.wypelnij(np.asarray(v, float), np.asarray(t))
    if kat: np.savez_compressed(pl, **W)
    return W
def siatka(F, poz, ile, bok=0, x0=None, okruch=60, ao=26., war=None):
    """pole F → bryła z normalnymi i zacienieniem; bok=+1: przecięta płaszczyzną x=x0, zostaje część boczna (−1: przyśrodkowa); w=1 na powierzchni cięcia"""
    F = F.copy(); i = (x0-A0[0])/H if bok else None
    if bok: F = np.minimum(F, np.clip((bok*(X-x0)/H+.5), 0, 1)[:, None, None]) if poz == .5 else F
    F = np.pad(F, 1); v, t, _, _ = measure.marching_cubes(F, poz); v = (v-1)*H+A0; t = t[:, ::-1] if np.einsum('ij,ij->i', v[t[:, 0]], np.cross(v[t[:, 1]], v[t[:, 2]])).sum() < 0 else t
    m = trimesh.Trimesh(v, t, process=False); cz = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(t)); n_ = np.bincount(cz); t = t[np.isin(cz, np.flatnonzero(n_ > okruch))]
    v, t = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=ile, agg=5); v = v.astype(float); uz, ix = np.unique(t, return_inverse=True); v, t = v[uz], ix.reshape(-1, 3)
    # na przecięciu ostra krawędź: ściana cięcia ma własne wierzchołki i jedną normalną
    f = v[t]; fn = np.cross(f[:, 1]-f[:, 0], f[:, 2]-f[:, 0]); fn /= np.maximum(np.linalg.norm(fn, axis=1), 1e-9)[:, None]; pl = (np.abs(f[:, :, 0].mean(1)-x0) < .14) & (fn[:, 0]*-bok > .93) if bok else np.zeros(len(t), bool)
    G = nd.gaussian_filter(F, .9); g = np.stack([nd.map_coordinates(nd.gaussian_filter(F, .9, order=[int(k == i) for k in range(3)]), ((v-A0)/H+1).T, order=1, mode='nearest') for i in range(3)], 1); n = np.zeros((len(v), 3)); np.add.at(n, t[~pl].ravel(), np.repeat(fn[~pl], 3, 0)); q = np.linalg.norm(n, axis=1) > 1e-6; n[~q] = -g[~q]; n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
    if pl.any(): u, ix = np.unique(t[pl], return_inverse=True); w0 = len(v); v = np.vstack([v, np.c_[np.full(len(u), x0), v[u][:, 1:]]]); n = np.vstack([n, np.tile([-bok, 0, 0], (len(u), 1))]); t = np.vstack([t[~pl], ix.reshape(-1, 3)+w0]); w = np.r_[np.zeros(w0), np.ones(len(u))]; uz, ix = np.unique(t, return_inverse=True); v, n, w, t = v[uz], n[uz], w[uz], ix.reshape(-1, 3)
    else: w = np.zeros(len(v))
    return dict(v=v, t=t, n=n, w=w)
def rura_(P, r):
    """przestrzeń wokół łamanej P w promieniu r"""
    W = np.zeros(N, bool); Q = krzywa(np.array(P, float), .5)
    for q in Q:
        lo = np.maximum(0, np.floor((q-r-A0)/H).astype(int)); hi = np.minimum(N, np.ceil((q+r-A0)/H).astype(int)+1); a, b, c = [slice(lo[i], hi[i]) for i in range(3)]; W[a, b, c] |= (X[a]-q[0])[:, None, None]**2+(Y[b]-q[1])[None, :, None]**2+(Z[c]-q[2])[None, None, :]**2 <= r*r
    return W
def lejek(P, r, k=.22, xd=None):
    """okienko nad nerwem: wszystko przyśrodkowo od osi P w promieniu r+k·(głębokość) – od strony widza szersze, więc światło sięga dna"""
    Q = krzywa(np.array(P, float), .5); W = np.zeros(N, bool); yy, zz = np.meshgrid(Y, Z, indexing='ij'); d = np.full(yy.shape+(len(Q),), 1e9, 'f4')
    for i, q in enumerate(Q): d[..., i] = np.hypot(yy-q[1], zz-q[2])
    for ix, x in enumerate(X):
        gl = np.maximum(0, Q[:, 0]-x); ok = x < Q[:, 0]+r*.7
        if ok.any(): W[ix] = ((d-(r+k*gl)[None, None]) < 0)[..., ok].any(-1)
    return W
# trzy małżowiny: (y od przodu do tyłu, wysokość przyczepu z przodu, w szczycie i z tyłu, wysięg, zwis, grubość)
MALZ = [((-172, -131), (1493.5, 1498.5, 1494.5), 6.6, 9.5, 1.5), ((-164, -124.5), (1509, 1513.5, 1506.5), 5.2, 10, 1.35), ((-149, -126), (1517.5, 1520.3, 1514.5), 3.6, 5.6, 1.1)]
def malzowiny(S):
    """zawinięta blaszka: w każdym przekroju czołowym łamana od ściany w bok przyśrodkowo i w dół, zwężająca się ku obu końcom"""
    W = np.full(N, 9., 'f4'); xx, zz = np.meshgrid(X, Z, indexing='ij'); og = lambda a: np.r_[a]
    for (ya, yb), (z0, z1, z2), wy, zw, gr in MALZ:
        U = (Y-ya)/(yb-ya); ZA = (z0*(1-U)+z2*U)+(z1-(z0+z2)/2)*4*U*(1-U); XW = np.full(len(Y), np.nan)
        for iy in np.flatnonzero((U > 0) & (U < 1)): kol = np.flatnonzero(S[:, iy, int((ZA[iy]-1.5-A0[2])/H)] & (X > wy+1.5)); XW[iy] = X[kol[0]]+.6 if len(kol) else np.nan
        XW = np.interp(Y, Y[~np.isnan(XW)], XW[~np.isnan(XW)]); XW = nd.gaussian_filter1d(nd.median_filter(XW, 21), 5)
        for iy, y in enumerate(Y):
            u = U[iy]
            if not 0 < u < 1: continue
            s = min(1., (np.sin(np.pi*u**.8))**.55*1.04); za = ZA[iy]; xw = XW[iy]
            P = np.array([(xw, za), (xw-.45*wy*s, za+.6*s), (xw-.92*wy*s, za-1.6*s), (xw-1.05*wy*s, za-.5*zw*s), (xw-.92*wy*s, za-.88*zw*s), (xw-.55*wy*s, za-zw*s), (xw-.3*wy*s, za-.8*zw*s)]); P[:, 0] = np.maximum(P[:, 0], X0+1.35*gr+1.)
            K = krzywa(np.c_[P[:, 0], np.zeros(len(P)), P[:, 1]], .4)[:, [0, 2]]; gg = gr*(.75+.55*np.sin(np.pi*np.linspace(0, 1, len(K))**.8))*(.55+.45*s)
            W[:, iy] = np.minimum(W[:, iy], (np.hypot(xx[..., None]-K[:, 0], zz[..., None]-K[:, 1])-gg).min(-1))
    return W
def rozetnij(b, g):
    """dzieli trójkąty, przez które przechodzi granica g=0, żeby brzeg pola był gładki"""
    v, n, a, w, t = b['v'], b['n'], b['a'], b['w'], b['t']; s = g > 0; mix = s[t].any(1) & ~s[t].all(1); T = [t[~mix]]; nowe = {}; V, Q = [], len(v)
    def pkt(i, j):
        k = (min(i, j), max(i, j))
        if k not in nowe: nowe[k] = Q+len(V); V.append((k[0], k[1], g[k[0]]/(g[k[0]]-g[k[1]])))
        return nowe[k]
    for tr in t[mix]:
        i = int(np.flatnonzero(s[tr] == (s[tr].sum() == 1))[0]); a0, b0, c0 = np.roll(tr, -i); p, q = pkt(a0, b0), pkt(a0, c0); T.append(np.array([(a0, p, q), (p, b0, c0), (p, c0, q)]))
    I = np.array([x[:2] for x in V], int).reshape(-1, 2); u = np.array([x[2] for x in V])[:, None]; L = lambda A: np.concatenate([A, A[I[:, 0]]*(1-u.reshape(-1, *[1]*(A.ndim-1)))+A[I[:, 1]]*u.reshape(-1, *[1]*(A.ndim-1))]); n = L(n); return dict(v=L(v), n=n/np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None], a=L(a), w=L(w), t=np.concatenate(T))
gladkie_min = lambda a, b, k: -k*np.logaddexp(-a/k, -b/k)
# obrys preparatu (y, z): u góry i z tyłu głowa jest równo odcięta
OBRYS = [(-214, 1512), (-203, 1537), (-186, 1547.5), (-166, 1550), (-145, 1549), (-126, 1545.5), (-110, 1538.5), (-98.5, 1528), (-92.5, 1515), (-92.5, 1503), (-97, 1490), (-99, 1474), (-99, 1445), (-150, 1430), (-214, 1430), (-222, 1470)]
def obrys():
    from scipy.interpolate import splprep, splev; q = np.array(OBRYS+OBRYS[:1], float).T; c = np.array(splev(np.linspace(0, 1, 500), splprep(q, s=0, per=True)[0])).T; yy, zz = np.meshgrid(Y, Z, indexing='ij'); w = measure.points_in_poly(np.c_[yy.ravel(), zz.ravel()], c).reshape(yy.shape); w = np.pad(w, 1, mode='edge'); return nd.gaussian_filter((edt(w)-edt(~w)).astype('f4'), 1.6)[1:-1, 1:-1]
dd = lambda W, g=.8: nd.gaussian_filter(np.where(W, -edt(~W), edt(W)).astype('f4'), g)                                # pole odległości: ujemne w środku
PX = .09; Y0, Z0, Y1, Z1 = -211., 1450., -88., 1551.                     # malowane płaszczyzny
def nad(F, x, R=2, P=None):
    """pole F w płaszczyźnie x, na kratce obrazu"""
    i = (x-A0[0])/H; a = int(i); u = i-a; G = F[a]*(1-u)+F[a+1]*u; return nd.map_coordinates(G.astype('f4'), [(P.X+Y0-A0[1])/H, (P.Y+Z0-A0[2])/H], order=R, mode='nearest')
def maluj(x0, ko, mi, zeb, W, ziarno):
    """powierzchnia cięcia w płaszczyźnie x0: ko – kość, mi – błona śluzowa i tkanki miękkie, zeb – zęby (pola odległości)"""
    P = Ciecie(Y1-Y0, Z1-Z0, PX, ziarno); y, z = P.X+Y0, P.Y+Z0; k, m, q = [nad(F, x0, 3, P) for F in (ko, mi, zeb)]; K, M, T = k < 0, m < 0, q < 0; m_ = M & ~K; PUST = ~(K | M | T)
    zew = nd.label(PUST)[0]; zew = (zew == zew[2, P.ks[1]//2]) & ((y < -187.5) | (z > 1479)); zew |= (y < -168) & (z > 1530) & PUST; bl = PUST & ~zew; dz = nd.distance_transform_edt(~zew).astype('f4')*PX if zew.any() else np.full(P.ks, 99.); db = nd.distance_transform_edt(~bl).astype('f4')*PX
    P.kol[:] = (.80, .60, .52)
    bt, ht = P.tluszcz(1.3); P.klad(np.ones(P.ks), miks(bt, '#D9A88C', np.full(P.ks, .42, 'f4')), ht*.7+.15)               # luźna tkanka pod skórą nosa
    bm, hm = P.miesien(.85, (1., 1.5), .55); warga = gst(1481, 1478, z)*(y < -180); czolo = gst(1531, 1536, z)*gst(2.6, 3.1, dz)*(y < -160); P.klad(np.maximum(warga, czolo), bm, hm)
    bg, hg = P.gruczol(1.15); P.klad(warga*gst(3.3, 2.5, db+.35*P.szum(1.6)), bg, hg); podn = gst(-137, -134, y)*(z < 1486); P.klad(podn, bg, hg); P.klad(podn*gst(-.25, .25, .6*np.sin((db-1.2)*2.)+.5*P.szum(2.))*gst(1.5, 2.1, db), bm, hm)
    ch = nad(dd(W['chrzastki-nosa'] | W['o-chrzastka-przegrody-nosa'], .7), x0, 3, P); P.klad(gst(-.15, -.45, ch)*(y < -178)*gst(1.5, 1.8, dz), *P.chrzastka())
    P.klad(gst(1.05, .8, db+.08*P.szum(1.5))*(dz > .9), *P.sluzowka(db)); gs = 1.45+.35*P.szum(9.)*.4; P.klad(gst(gs+.05, gs-.05, dz), *P.skora(dz, gs, .35))
    P.klad(gst(.06, -.06, k), *P.kosc(K, .95)); oz = gst(.32, .1, np.abs(k))*M; P.klad(oz*.5, '#E2C9B4', .56)                                      # okostna
    P.klad(gst(.45, .1, q)*K*.8, '#9C6A52', .3); P.klad(gst(.05, -.05, q), *P.zab(T, gst(1467.5, 1466.3, z+.12*(y+175))))
    P.kol *= (1-.22*np.exp(-np.where(PUST, 0, nd.distance_transform_edt(~PUST)*PX)/.10))[..., None]; P.kol = np.clip(P.kol, 0, 1)
    return P, -np.minimum(np.minimum(k, m), q)
def naczynka(P, start, ziarno, dl=34.):
    """delikatna, rozgałęziona sieć naczyń w błonie śluzowej – maska 0–1"""
    from PIL import Image, ImageDraw; r = np.random.default_rng(ziarno); I = Image.new('L', (P.ks[0]*2, P.ks[1]*2)); d = ImageDraw.Draw(I)
    def g(p, a, w, l, n):
        for _ in range(int(l/.5)):
            a += r.normal(0, .16); q = p+.5*np.array([np.cos(a), np.sin(a)]); d.line([*(p*2/P.px), *(q*2/P.px)], fill=int(255*min(1, .35+w*2)), width=max(1, int(round(w*2/P.px)))); p = q; w *= .985
            if n and r.random() < .5/5.: g(p, a+r.choice([-1, 1])*r.uniform(.35, .9), w*.68, l*r.uniform(.35, .65), n-1)
    for (y, z), a in start: g(np.array([y-Y0, z-Z0]), a, r.uniform(.24, .36), dl*r.uniform(.7, 1.1), 3)
    return nd.gaussian_filter(np.asarray(I.resize(P.ks[:2], Image.BOX), 'f4').T/255, .7)
def na_obrazie(R, v2): return np.c_[R[0]+(v2[:, 0]-Y0)*R[2], R[1]+(v2[:, 1]-Z0)*R[3]]
def plyta(U, x, n, R):
    """płaska, malowana powierzchnia cięcia w płaszczyźnie x (n – w którą stronę patrzy)"""
    v2, t = trojkaty(wielokaty(U+.18, Y0, Z0, PX)); v = np.c_[np.full(len(v2), x), v2]; return dict(v=v, t=t, n=np.tile([n, 0., 0.], (len(v), 1)), u=np.clip(na_obrazie(R, v2), 0, 1))
def bez_ciecia(b): t = b['t'][~(b['w'][b['t']] > .5).all(1)]; uz, ix = np.unique(t, return_inverse=True); return {**{k: b[k][uz] for k in 'vnw'}, 't': ix.reshape(-1, 3)}
if __name__ == '__main__':
    W = bryly(sys.argv[1] if len(sys.argv) > 1 else None); L = (X > -.7)[:, None, None]; YY = Y[None, :, None]; ZZ = Z[None, None, :]; OBR = obrys(); GR = np.maximum(OBR[None], (X-43)[:, None, None])
    # ——— błona śluzowa ściany bocznej z małżowinami ———
    S = nd.binary_closing(np.pad(W['o-blona-sluzowa-jamy-nosowej'], 4), iterations=2)[4:-4, 4:-4, 4:-4] & L; sd = edt(S)-edt(~S)*(S > 0); M = malzowiny(S); sd = gladkie_min(np.where(S, -edt(~S), edt(S))-.45, M, .55)
    # jama: wszystko między płaszczyzną cięcia a zewnętrzną ścianą błony; w jej obrębie kość sitowa, podniebienna i szczęka ustępują
    ost = np.where(S.any(0), X[N[0]-1-S[::-1].argmax(0)], -9.); ost = nd.grey_closing(ost, 5); JAMA = (X[:, None, None] < ost[None]-.6)
    # tkanki miękkie: nos od skóry do błony śluzowej, skóra i mięsień przed kością nosową i czołową, warga, podniebienie miękkie
    NZ = W['o-nos-zewnetrzny'] | W['chrzastki-nosa']; NZ = nd.binary_closing(np.pad(NZ, 8), iterations=6)[8:-8, 8:-8, 8:-8] & (YY < -166)
    CZ = (W['kosc-czolowa'] | W['kosc-nosowa']) & (X < 15)[:, None, None]; prz = np.where(CZ.any(1), Y[CZ.argmax(1)], 999.); CZ = (edt(CZ) < 4.9+.9*np.clip((X-8)/8, -1, 0)[:, None, None]) & (YY < prz[:, None, :]+1) & (ZZ > 1513) & (X < 14)[:, None, None]; CZ = nd.binary_closing(np.pad(CZ | (NZ & (ZZ > 1500)), 12), iterations=9)[12:-12, 12:-12, 12:-12] & (YY < -166)
    MK = (NZ | CZ) & ~JAMA; KN = W['kosc-nosowa'] | W['kosc-czolowa']; MIEK = MK & ~KN & L | (W['p-warga-gorna'] & L); PM = W['p-podniebienie-miekkie'] & L
    F1 = gladkie_min(gladkie_min(sd, dd(MIEK, 1.4), .3), np.where(PM, -edt(~PM), edt(PM)), .5); F1 = nd.gaussian_filter(F1.astype('f4'), .95)
    okna = [lejek(OSIE['zwoj'], 3.6, .08), lejek(OSIE['podniebienny'], 1.5, .1), lejek(OSIE['kanal-skrzydlowy'], 1.3, .11)]; OK_ = okna[0] | okna[1] | okna[2]; do = dd(OK_)
    sl = np.maximum(F1, -(do-.6))                                               # w błonie okienko o 0,6 mm szersze niż w kości: widać brzeg
    # ——— kość ———
    B0 = W['kosc-klinowa'] | W['kosc-podniebienna'] | W['szczeka'] | W['kosc-lzowa'] | W['kosc-czolowa'] | W['kosc-nosowa'] | W['kosc-potyliczna']; B0 = LC.domknij(B0, 1.1)                    # szwy między kośćmi modelu są za szerokie
    # zatoki: klinowa pod siodłem, czołowa nad nasadą nosa – wszędzie zostaje ściana kości
    gl = edt(~B0) ; kan = np.minimum(np.minimum(edt(okna[2] | okna[0]), edt(rura_(OSIE['kanal-skrzydlowy'], 1.))), edt(rura_([(12, -115.5, 1531.6), (17, -124, 1527.2)], 2.2))); el = lambda s, r: np.sqrt(((X-s[0])/r[0])[:, None, None]**2+((YY-s[1])/r[1])**2+((ZZ-s[2])/r[2])**2)-1
    fal = nd.gaussian_filter(np.random.default_rng(4).standard_normal(N).astype('f4'), 5.); fal *= .5/fal.std(); ZK = np.maximum(np.maximum(1.5-gl, 1.5-kan), el((7, -114.5, 1519), (11.5, 14, 9.5))*7)+fal; ZC = np.maximum(2.-gl+.8*fal, el((6, -167, 1533), (13, 9, 11))*7+fal); ZAT = nd.gaussian_filter(np.minimum(ZK, ZC).astype('f4'), 1.5)
    B = (B0 | (W['kosc-sitowa'] & ~(JAMA & (ZZ < 1521.5)))) & L & ~(JAMA & (YY > -176) & (ZZ < 1520) & (ZZ > 1478) & (YY < -122)); B |= (W['kosc-sitowa'] & L & (ZZ > 1521) & (ZZ < 1524.5)); B |= rura_(OSIE['podniebienny'], 3.1) & (YY > -131.5); B = LC.domknij(B, .8)                    # boczna ściana kanału podniebiennego: w modelu kości między szczęką a wyrostkiem skrzydłowatym jest szpara
    for P in OSIE['wechowe']: B &= ~rura_(P, .55)
    B &= ~rura_(OSIE['sitowy'], .8); KB = np.maximum(dd(B), -ZAT); ko = np.maximum(KB, -do)
    for P, r in ((OSIE['podniebienny'], 1.3), (OSIE['kanal-skrzydlowy'], 1.2), (OSIE['klinowo-podniebienny'], 2.)): ko = np.maximum(ko, -dd(rura_(P, r), .6))
    ko, sl = np.maximum(ko, GR), np.maximum(sl, GR); zb = nd.gaussian_filter(np.where(W['zeby-gorne'], -edt(~W['zeby-gorne']), edt(W['zeby-gorne'])).astype('f4'), .6)
    ciecie = lambda F, b, x0: np.maximum(F, b*(x0-X)[:, None, None]).astype('f4'); pole = lambda F: np.clip(.5-F/(2*H), 0, 1)
    A = bez_ciecia(siatka(pole(ciecie(ko, 1, X0)), .5, 34000, 1, X0)); E = bez_ciecia(siatka(pole(ciecie(sl, 1, X0)), .5, 17000, 1, X0)); A['w'] = np.clip(1.2-(np.abs(nd.map_coordinates(ZAT, ((A['v']-A0)/H).T, order=1)))/.8, 0, 1)*(nd.map_coordinates(gl.astype('f4'), ((A['v']-A0)/H).T, order=1) > 1.); E['w'] *= 0
    P1, U1 = maluj(X0, ko, sl, zb, W, 11)
    # ——— przegroda: lemiesz, blaszka pionowa i chrząstka jako jedna płyta pod błoną śluzową ———
    PR = W['lemiesz'] | W['o-chrzastka-przegrody-nosa'] | (W['kosc-sitowa'] & (np.abs(X+.7) < 1.6)[:, None, None] & (ZZ < 1523)); PR &= (np.abs(X+.7) < 3.2)[:, None, None]; c2 = PR.any(0); yy, zz = np.meshgrid(Y, Z, indexing='ij'); c2 |= measure.points_in_poly(np.c_[yy.ravel(), zz.ravel()], [(-158, 1524), (-168, 1527), (-177, 1517.5), (-185, 1508), (-190, 1502), (-194, 1497), (-197, 1489), (-193, 1482.5), (-180, 1480), (-165, 1479), (-140, 1479), (-135, 1505)]).reshape(yy.shape); c2 = nd.binary_closing(np.pad(c2, 12), iterations=10)[12:-12, 12:-12]                    # między chrząstką, lemieszem i blaszką pionową model ma szpary
    pod = nd.binary_dilation((W['szczeka'] | W['kosc-podniebienna'])[:12].any(0), iterations=1) & (Z < 1490)[None]; c2 &= ~pod; d2 = np.where(c2, -edt(~c2), edt(c2)); d2 = nd.gaussian_filter(d2, 1.2); gr = 1.5+.35*np.clip(-d2/6, 0, 1)
    fp = np.maximum(np.maximum(np.abs(X+.7)[:, None, None]-gr[None], d2[None]-.9), GR); P = siatka(pole(nd.gaussian_filter(fp.astype('f4'), .6)), .5, 5000)
    # druga połowa głowy do widoku przegrody: odbicie lewej (bez okienek), od płaszczyzny XP w prawo
    i0 = int(round((-.5-A0[0])/H)); i1 = int(np.ceil((XP-A0[0])/H))+2; lus = lambda F: np.concatenate([F[i0+1:][::-1], F[i0:i1]]); x_l = -.5-H*(N[0]-1-i0)
    B2 = LC.domknij((B0 | (W['kosc-sitowa'] & (ZZ > 1520.5)) | (W['lemiesz'] & (ZZ > 1500))) & ~(JAMA & (ZZ < 1520) & (ZZ > 1482) & (YY > -176) & (YY < -122)), .8)
    for P_ in OSIE['wechowe']: B2 &= ~rura_(P_, .55)
    K2 = np.maximum(np.maximum(dd(B2), -ZAT), GR); JM = dd((ost > 3)[None]*np.ones((3, 1, 1), bool), 1.5)[1]; blo = np.maximum(np.abs(JM)[None]*np.ones((N[0], 1, 1), 'f4')-1.0, (X-9)[:, None, None])                    # na stropie i dnie jamy cienki pas błony
    SK = nd.gaussian_filter(gladkie_min(gladkie_min(np.where(S, -edt(~S), edt(S))-.45, dd((NZ | CZ) & ~JAMA & ~KN | W['p-warga-gorna'], 1.2), .3), np.where(W['p-podniebienie-miekkie'], -edt(~W['p-podniebienie-miekkie']), edt(W['p-podniebienie-miekkie'])), .4).astype('f4'), .9); SK = np.maximum(np.minimum(SK, np.maximum(blo, K2*-1-1.2)), GR)
    def prawa(F, ile):
        G = np.maximum(lus(F), np.maximum((x_l+H*np.arange(N[0]-1-i0+i1-i0)-XP)[:, None, None], 0*F[:1]-9)).astype('f4'); a0 = A0; x_ = X; globals().update(A0=np.array([x_l, a0[1], a0[2]]), X=x_l+H*np.arange(len(G))); b = bez_ciecia(siatka(pole(G), .5, ile, -1, XP)); globals().update(A0=a0, X=x_); f = b['v'][b['t']].mean(1); nd_ = nd.map_coordinates(d2.astype('f4'), [(f[:, 1]-A0[1])/H, (f[:, 2]-A0[2])/H], order=1); t = b['t'][~((nd_ < -2.5) & (f[:, 0] < 1))]; uz, ix = np.unique(t, return_inverse=True); b = {**{k: b[k][uz] for k in 'vnw'}, 't': ix.reshape(-1, 3)}; q = np.c_[np.where(b['v'][:, 0] < -.5, -1.-b['v'][:, 0], b['v'][:, 0]), b['v'][:, 1:]]; b['w'] = np.clip(1.2-np.abs(nd.map_coordinates(ZAT, ((q-A0)/H).T, order=1))/.8, 0, 1)*(nd.map_coordinates(gl.astype('f4'), ((q-A0)/H).T, order=1) > 1.) if ile > 15000 else 0*b['w']; return b
    KP, MP = prawa(K2, 26000), prawa(SK, 9000); P2, U2 = maluj(XP, K2, SK, zb, W, 12)
    # ——— malowana błona przegrody: naczynia, a u góry żółtawa okolica węchowa ———
    gran = lambda p, a, b: np.minimum(p[:, 2]-np.interp(p[:, 1], [-160, -150, -138, -127, -118], [1520, 1515.2, 1512.2, 1511.4, 1512.5]), np.minimum(b-p[:, 1], p[:, 1]-a))
    P3 = Ciecie(Y1-Y0, Z1-Z0, PX, 13); y, z = P3.X+Y0, P3.Y+Z0; b = miks('#CB8D80', '#B8766B', kl(.45+.16*P3.szum(9.)+.10*P3.szum(2.4)+.06*P3.szum(.5))); q = gran(np.stack([0*y, y, z], -1).reshape(-1, 3), -157, -124).reshape(y.shape); b = miks(b, '#D8AE7E', gst(-.8, 1.4, q+.5*P3.szum(3.))*.85)
    na = naczynka(P3, [((-122, 1509), 2.9), ((-124, 1507), 3.4), ((-125, 1503), 3.7), ((-122.5, 1511), 3.05), ((-162, 1517), -2.1), ((-166, 1515), -1.9), ((-171, 1481), 1.9), ((-178, 1482), 1.5), ((-150, 1481), 1.1), ((-190, 1488), .3), ((-139, 1519), -1.9)], 5); b = miks(b, '#94403B', na*.62); b = miks(b, '#E3B5A6', kl(P3.szum(1.1)-1.3)*.22)
    P3.kol = np.clip(b, 0, 1); P3.h = (.5+.10*P3.szum(2.2)*.5+.035*P3.szum(.45)+.16*na).astype('f4')
    c0, c1 = int(30/PX), int(78/PX); Z_ = P3.Y[0, c0]-PX/2; P3.kol, P3.h, P3.ks = P3.kol[:, c0:c1], P3.h[:, c0:c1], (P3.ks[0], c1-c0)                    # tylko pas przegrody
    R = zapisz_obraz(D/'bryly/obw_nos_obraz.webp', [P1, P2, P3]); R3 = (R[2][0], R[2][1]-Z_*R[2][3], *R[2][2:])
    # okolica węchowa: strop, małżowina górna i sąsiedni pas ściany (na przegrodzie – naprzeciw niej)
    out = {'kosc': A, 'sluzowka': E, 'przegroda': P, 'kosc-p': KP, 'miekkie-p': MP}
    for k, b in out.items(): b['a'] = np.clip(cien(b['v'], b['n'], [(b['v'], b['t'])]+([(E['v'], E['t'])] if k == 'kosc' else [(A['v'], A['t'])] if k == 'sluzowka' else [(P['v'], P['t']), (MP['v'], MP['t'])] if k == 'kosc-p' else [(P['v'], P['t']), (KP['v'], KP['t'])] if k == 'miekkie-p' else []), zasieg=20., ile=72, moc=1., od=.4)*1.15, .16, 1); print(k, len(b['t']), 'trójkątów')
    def rozdziel(b, war):
        b = rozetnij(b, war(b['v'])); q = war(b['v'][b['t']].mean(1)) > 0; r = []
        for m in (q, ~q): u, ix = np.unique(b['t'][m], return_inverse=True); r.append({**{k: b[k][u] for k in 'vnaw'}, 't': ix.reshape(-1, 3)})
        return r
    out['wechowa'], out['sluzowka'] = rozdziel(E, lambda p: gran(p, -158, -125.5)); out['wechowa-p'], out['przegroda'] = rozdziel(P, lambda p: gran(p, -157, -124))
    for k in ('wechowa-p', 'przegroda'): out[k]['u'] = np.clip(na_obrazie(R3, out[k]['v'][:, 1:]), 0, 1); del out[k]['w']
    out['ciecie'], out['ciecie-p'] = plyta(U1, X0-.06, -1., R[0]), plyta(U2, XP+.06, 1., R[1])
    for k, st, x0, zn in (('zeby', 'L', X0, 1), ('zeby-p', 'P', XP, -1)):                              # zęby z modelu, przycięte do płaszczyzny
        q = [C._jedna('zeby-gorne', z)[:2] for z in ('LP' if st == 'P' else 'L')]; m = trimesh.util.concatenate([trimesh.Trimesh(np.asarray(v, float), np.asarray(t), process=False) for v, t in q]); m.merge_vertices(merge_norm=True, merge_tex=True, digits_vertex=2); m = trimesh.intersections.slice_mesh_plane(m, [zn, 0, 0], [x0, 0, 0]); m.process(); n = np.asarray(m.vertex_normals); v = np.asarray(m.vertices); out[k] = dict(v=v, t=np.asarray(m.faces), n=n, a=np.clip(cien(v, n, [(v, m.faces), (out['kosc' if st == 'L' else 'kosc-p']['v'], out['kosc' if st == 'L' else 'kosc-p']['t'])], zasieg=12., ile=48, od=.3)*1.15, .3, 1)); print(k, len(m.faces))
    zapisz_tk('obw_nos', out, krok=.02)
