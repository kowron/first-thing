"""Jama nosowa do okolicy „Nos i podniebienie” (t. V, s. 166, 187–196, 377): lewa połowa głowy przecięta tuż obok przegrody – ściana boczna z małżowinami i odsłoniętym kanałem podniebiennym – oraz sama przegroda.
Kości i błona śluzowa z modelu postaci; kształt trzech małżowin (zawinięta blaszka przyczepiona górnym brzegiem) i okienka nad nerwami są wymodelowane tutaj, okienka idą wzdłuż tych samych osi, którymi prowadzone są nerwy.
python3 licz_nos.py [katalog pośredni]"""
import sys, json; from pathlib import Path
D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia'), str(Path(__file__).resolve().parent)]
import numpy as np, trimesh, fast_simplification as fs, cialo as C, licz_czaszka as LC
from scipy import ndimage as nd; from skimage import measure
from _bryly_wspolne import cien, zapisz_tk; from nerwy import krzywa; from _nos_osie import OSIE
H = LC.H = .5; A0 = LC.A0 = np.array([-4., -210., 1448.]); N = LC.N = np.array([124, 254, 226]); X0 = 1.25; XP = 2.2                      # płaszczyzny cięcia: ściana boczna, przegroda
X, Y, Z = [A0[i]+H*np.arange(N[i]) for i in range(3)]; edt = lambda W: nd.distance_transform_edt(~W, sampling=H); wn = lambda W: nd.gaussian_filter(W.astype('f4'), 1.)
def bryly(kat):
    pl = Path(kat or '/nie ma')/'nos.npz'
    if pl.exists(): z = np.load(pl); return {k: z[k] for k in z.files}
    S = C.spis(True); W = {}
    for n in ('kosc-klinowa', 'kosc-sitowa', 'kosc-podniebienna', 'szczeka', 'kosc-lzowa', 'lemiesz', 'o-blona-sluzowa-jamy-nosowej', 'p-podniebienie-miekkie', 'o-nos-zewnetrzny', 'p-warga-gorna', 'o-chrzastka-przegrody-nosa', 'chrzastki-nosa', 'kosc-nosowa', 'kosc-czolowa'):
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
    f = v[t]; fn = np.cross(f[:, 1]-f[:, 0], f[:, 2]-f[:, 0]); fn /= np.maximum(np.linalg.norm(fn, axis=1), 1e-9)[:, None]; pl = (np.abs(f[:, :, 0].mean(1)-x0) < .3) & (fn[:, 0]*-bok > .8) if bok else np.zeros(len(t), bool)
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
if __name__ == '__main__':
    W = bryly(sys.argv[1] if len(sys.argv) > 1 else None); L = (X > -.7)[:, None, None]; YY = Y[None, :, None]; ZZ = Z[None, None, :]
    # ——— błona śluzowa ściany bocznej z małżowinami ———
    S = nd.binary_closing(np.pad(W['o-blona-sluzowa-jamy-nosowej'], 4), iterations=2)[4:-4, 4:-4, 4:-4] & L; sd = edt(S)-edt(~S)*(S > 0); M = malzowiny(S); sd = gladkie_min(np.where(S, -edt(~S), edt(S))-.45, M, .55)
    # jama: wszystko między płaszczyzną cięcia a zewnętrzną ścianą błony; w jej obrębie kość sitowa, podniebienna i szczęka ustępują
    ost = np.where(S.any(0), X[N[0]-1-S[::-1].argmax(0)], -9.); ost = nd.grey_closing(ost, 5); JAMA = (X[:, None, None] < ost[None]-.6)
    # tkanki miękkie nosa (od skóry do błony śluzowej), warga, podniebienie miękkie
    NZ = W['o-nos-zewnetrzny'] | W['chrzastki-nosa']; NZ = nd.binary_closing(np.pad(NZ, 8), iterations=6)[8:-8, 8:-8, 8:-8] & ~JAMA & ~W['kosc-nosowa'] & L & (YY < -166); MIEK = NZ | (W['p-warga-gorna'] & L)
    PM = W['p-podniebienie-miekkie'] & L; F1 = gladkie_min(gladkie_min(sd, nd.gaussian_filter(np.where(MIEK, -edt(~MIEK), edt(MIEK)), 1.4), .3), np.where(PM, -edt(~PM), edt(PM)), .5)
    F1 = nd.gaussian_filter(F1.astype('f4'), .95)
    okna = [lejek(OSIE['zwoj'], 3.6, .08), lejek(OSIE['podniebienny'], 1.5, .1), lejek(OSIE['kanal-skrzydlowy'], 1.3, .11)]; OK_ = okna[0] | okna[1] | okna[2]; do = np.where(OK_, -edt(~OK_), edt(OK_)); do = nd.gaussian_filter(do.astype('f4'), .8)
    sl = np.maximum(F1, -(do-.6))                                               # w błonie okienko o 0,6 mm szersze niż w kości: widać brzeg
    # ——— kość ———
    B = (W['kosc-klinowa'] | W['kosc-podniebienna'] | W['szczeka'] | W['kosc-lzowa'] | (W['kosc-sitowa'] & ~(JAMA & (ZZ < 1521.5)))) & L & ~(JAMA & (YY > -176) & (ZZ < 1520) & (ZZ > 1478) & (YY < -122)); B |= (W['kosc-sitowa'] & L & (ZZ > 1521) & (ZZ < 1524.5)); B |= rura_(OSIE['podniebienny'], 3.1) & (YY > -131.5); B = LC.domknij(B, .8)                    # boczna ściana kanału podniebiennego: w modelu kości między szczęką a wyrostkiem skrzydłowatym jest szpara
    for P in OSIE['wechowe']: B &= ~rura_(P, .55)
    B &= ~rura_(OSIE['sitowy'], .8); KB = nd.gaussian_filter(np.where(B, -edt(~B), edt(B)).astype('f4'), .8); ko = np.maximum(KB, -do)
    for P, r in ((OSIE['podniebienny'], 1.3), (OSIE['kanal-skrzydlowy'], 1.2), (OSIE['klinowo-podniebienny'], 2.)): q = rura_(P, r); ko = np.maximum(ko, -nd.gaussian_filter(np.where(q, -edt(~q), edt(q)).astype('f4'), .6))
    ciecie = lambda F, b, x0: np.maximum(F, b*(x0-X)[:, None, None]).astype('f4')
    pole = lambda F: np.clip(.5-F/(2*H), 0, 1)
    A = siatka(pole(ciecie(ko, 1, X0)), .5, 26000, 1, X0); E = siatka(pole(ciecie(sl, 1, X0)), .5, 17000, 1, X0)
    # ——— przegroda: lemiesz, blaszka pionowa i chrząstka jako jedna płyta pod błoną śluzową ———
    PR = W['lemiesz'] | W['o-chrzastka-przegrody-nosa'] | (W['kosc-sitowa'] & (np.abs(X+.7) < 1.6)[:, None, None] & (ZZ < 1523)); PR &= (np.abs(X+.7) < 3.2)[:, None, None]; c2 = PR.any(0); yy, zz = np.meshgrid(Y, Z, indexing='ij'); c2 |= measure.points_in_poly(np.c_[yy.ravel(), zz.ravel()], [(-158, 1524), (-168, 1527), (-177, 1517.5), (-185, 1508), (-190, 1502), (-194, 1497), (-197, 1489), (-193, 1482.5), (-180, 1480), (-165, 1479), (-140, 1479), (-135, 1505)]).reshape(yy.shape); c2 = nd.binary_closing(np.pad(c2, 12), iterations=10)[12:-12, 12:-12];                    # między chrząstką, lemieszem i blaszką pionową model ma szpary
    pod = nd.binary_dilation((W['szczeka'] | W['kosc-podniebienna'])[:12].any(0), iterations=1) & (Z < 1490)[None]; c2 &= ~pod; d2 = np.where(c2, -edt(~c2), edt(c2)); d2 = nd.gaussian_filter(d2, 1.2); gr = 1.5+.35*np.clip(-d2/6, 0, 1)
    fp = np.maximum(np.abs(X+.7)[:, None, None]-gr[None], d2[None]-.4); P = siatka(pole(nd.gaussian_filter(fp.astype('f4'), .6)), .5, 5000)
    KS = (W['kosc-sitowa'] | W['lemiesz']) & (ZZ > 1520.5) & (X < XP+1)[:, None, None]; KS = nd.gaussian_filter(np.where(KS, -edt(~KS), edt(KS)).astype('f4'), .7); K2 = siatka(pole(ciecie(KS, -1, XP)), .5, 3500, -1, XP)
    mm = MIEK | PM; F2 = nd.gaussian_filter(np.where(mm2 := (nd.binary_closing(np.pad(W['o-nos-zewnetrzny'] | W['chrzastki-nosa'], 8), iterations=6)[8:-8, 8:-8, 8:-8] & (YY < -166) & ~W['kosc-nosowa'] | W['p-warga-gorna'] | W['p-podniebienie-miekkie']) & (X < XP+1)[:, None, None], -edt(~mm2), edt(mm2)).astype('f4'), .7); jm = ost > 3; jm = nd.gaussian_filter(np.where(jm, -edt(~jm), edt(jm)), 2.); F2 = np.maximum(F2, -(jm[None]+.6)).astype('f4'); PMK = siatka(pole(ciecie(F2, -1, XP)), .5, 5000, -1, XP)
    # okolica węchowa: strop, małżowina górna i sąsiedni pas ściany (na przegrodzie – naprzeciw niej)
    out = {'kosc': A, 'sluzowka': E, 'przegroda': P, 'kosc-p': K2, 'miekkie-p': PMK}
    for k, b in out.items(): b['a'] = np.clip(cien(b['v'], b['n'], [(b['v'], b['t'])]+([(E['v'], E['t'])] if k == 'kosc' else [(A['v'], A['t'])] if k == 'sluzowka' else []), zasieg=20., ile=72, moc=1., od=.4)*1.15, .16, 1); print(k, len(b['t']), 'trójkątów')
    def rozdziel(b, war):
        b = rozetnij(b, war(b['v'])); q = war(b['v'][b['t']].mean(1)) > 0; r = []
        for m in (q, ~q): u, ix = np.unique(b['t'][m], return_inverse=True); r.append({**{k: b[k][u] for k in 'vnaw'}, 't': ix.reshape(-1, 3)})
        return r
    gran = lambda p, a, b: np.minimum(p[:, 2]-np.interp(p[:, 1], [-160, -150, -138, -127, -118], [1520, 1515.2, 1512.2, 1511.4, 1512.5]), np.minimum(b-p[:, 1], p[:, 1]-a))
    out['wechowa'], out['sluzowka'] = rozdziel(E, lambda p: gran(p, -158, -125.5)); out['wechowa-p'], out['przegroda'] = rozdziel(P, lambda p: gran(p, -157, -124))
    zapisz_tk('obw_nos', out, krok=.02)
