"""Małżowina uszna i okolica skroniowa – rzeźba własna, od zera (z opisu, bez cudzych siatek). Ucho lewe.

Układ małżowiny (mm): X – do tyłu, Y – w górę, Z – na bok; zero przy wejściu do przewodu. do_ciala() ustawia ją na głowie: odchylenie od głowy, długa oś lekko do tyłu.
Powierzchnia przednia to mapa wysokości rozpięta na narysowanych liniach (dno muszli, grzbiet grobelki, dno czółenka…), a to, co zawinięte (obrąbek, skrawek, przeciwskrawek), dochodzi jako wałki. Wszystko razem jest jedną bryłą wokseli, więc przejścia są miękkie jak skóra.
"""
import sys; from pathlib import Path
import numpy as np
from scipy.interpolate import RBFInterpolator, CubicSpline
from scipy.spatial import cKDTree
import scipy.ndimage as nd
K = .35; GX, GY, GZ = np.arange(-38, 50, K), np.arange(-49, 53, K), np.arange(-38, 15.5, K)
WEJSCIE = np.array([69.6, -88.5, 1503.2])                                   # zero układu małżowiny w układzie ciała
ODCH, POCH, PRZ = np.radians(27), np.radians(9), np.radians(5)              # odchylenie od głowy, pochylenie długiej osi do tyłu, dół małżowiny bliżej głowy
def _osie():
    X = np.array([np.sin(ODCH), np.cos(ODCH), 0]); Z = np.array([np.cos(ODCH), -np.sin(ODCH), 0]); Y = np.array([0, 0, 1.])
    c, s = np.cos(POCH), np.sin(POCH); X, Y = X*c-Y*s, Y*c+X*s                 # góra małżowiny do tyłu
    c, s = np.cos(PRZ), np.sin(PRZ); return np.array([X, Y*c+Z*s, Z*c-Y*s])
OSIE = _osie()
WASKO = .93                                                                 # długość prawie dwa razy większa od szerokości
def do_ciala(p): return (np.asarray(p, float)*[WASKO, 1, 1])@OSIE+WEJSCIE
def z_ciala(p): return (np.asarray(p, float)-WEJSCIE)@OSIE.T/[WASKO, 1, 1]

def gladka(P, krok=.5, w=2):
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P[:, :w], axis=0), axis=1)+1e-6)]; return CubicSpline(d, P)(np.linspace(0, d[-1], max(3, int(d[-1]/krok))))
# ——— linie rzeźby: (X, Y, Z[, promień]) ———
OBRABEK = gladka([(9.5, .6, -6.4, .9), (6.5, 1.5, -4.9, 1.3), (3.2, 2.9, -2.6, 1.7), (.0, 5.2, .2, 2.0), (-3.0, 8.6, 2.6, 2.25), (-4.8, 13.6, 4.0, 2.4), (-4.7, 20, 4.6, 2.5), (-2.2, 27, 5.1, 2.6), (3.6, 32.4, 5.6, 2.75), (10.8, 34.2, 6.2, 2.85), (18.2, 31.8, 6.9, 2.8), (23.6, 25.4, 7.5, 2.65), (25.7, 17, 7.7, 2.45), (25.3, 8, 7.2, 2.3), (23.0, -1, 6.0, 2.15), (19.9, -9.0, 4.6, 1.9), (17.0, -14.8, 3.2, 1.5), (14.6, -19.4, 2.0, 1.0)])
TRZON = gladka([(8.6, -10.6, 4.2), (12.4, -8.6, 4.9), (15.4, -4.8, 5.6), (17.2, .5, 6.2), (17.6, 6, 6.4), (16.6, 11.2, 6.0), (14.6, 15.4, 5.4)])
ODN_G = gladka([(14.6, 15.4, 5.4), (13.4, 19.6, 4.9), (12.2, 24, 4.2), (11.4, 28.2, 3.4)]); ODN_D = gladka([(14.6, 15.4, 5.4), (10.6, 17.3, 5.0), (6, 18.2, 4.3), (1.4, 18.6, 3.0), (-2.6, 18.8, 1.6)])
PLATEK = gladka([(18.2, -12.6), (15.4, -19), (11.4, -24.4), (6.4, -27.6), (1.2, -27.4), (-2.8, -24.2), (-5.2, -19.4), (-6.8, -14)])
def punkty():
    """punkty wysokości powierzchni przedniej"""
    P = []; dod = lambda L, z=None: P.extend([(x, y, (q[0] if z is None else z)) for x, y, *q in np.atleast_2d(L)])
    dod(TRZON[::3]); dod(ODN_G[::3]); dod(ODN_D[::3])
    n = lambda L, d: np.c_[L[:, :2]+d*np.c_[np.gradient(L[:, 1]), -np.gradient(L[:, 0])]/np.linalg.norm(np.c_[np.gradient(L[:, 1]), -np.gradient(L[:, 0])], axis=1)[:, None], L[:, 2]]     # linia odsunięta w prawo od kierunku biegu
    # grobelka: zaokrąglony grzbiet, od strony muszli stromo w dół
    q = n(TRZON, -1.9); q[:, 2] -= 1.1; dod(q[2::4]); q = n(TRZON, 1.9); q[:, 2] -= .7; dod(q[::4])
    q = n(TRZON, -4.4)[4:]; q[:, 2] = -3.6; dod(q[::4]); q = n(TRZON, -6.6)[6:]; q[:, 2] = -6.9; dod(q[::4])
    q = n(ODN_D, -1.5); q[:, 2] -= .8; dod(q[4::4]); q = n(ODN_D, -3.4); q[:, 2] = -2.6; dod(q[6::4]); q = n(ODN_D, -5.6); q[:, 2] = -5.6; dod(q[7::4])          # ściana łódki muszli
    q = n(ODN_D, 1.5); q[:, 2] -= 1.0; dod(q[6::4]); q = n(ODN_G, -1.8); q[:, 2] -= .7; dod(q[6::4]); q = n(ODN_G, 1.9); q[:, 2] -= .7; dod(q[::4])
    dod([(9.4, 21.6, 1.6), (6.4, 22.8, .7), (3.2, 23.6, -.1), (.2, 23.4, -.5), (6.8, 26.2, 1.0), (3.4, 27.0, .3), (9.2, 25.6, 2.0), (-1.4, 21.6, -.4), (7.6, 29.4, 1.7)])                                     # dół trójkątny
    # czółenko: między grobelką a obrąbkiem
    dod(gladka([(11.6, 31.0, 2.3), (17, 28.4, 2.2), (20.6, 23, 1.7), (21.9, 16, 1.5), (21.7, 9, 1.5), (20.2, 1.8, 1.7), (17.6, -5.2, 2.2), (14.6, -11.2, 2.7)])[::4])
    # dno muszli: łódka nad odnogą obrąbka, jama pod nią
    dod([(10.6, 9.6, -7.6), (7, 11.4, -7.9), (3, 12.2, -7.4), (-.4, 12.4, -6.0), (4.6, 8.0, -7.6), (9.4, 5.4, -7.6), (11.6, 2, -7.9), (.6, 9.4, -5.6)])
    dod([(9.4, -2.6, -9.0), (5.2, -3.6, -10.2), (1.4, -3.4, -11.4), (7.2, -6.6, -8.6), (3.2, -7.6, -9.0), (-.6, -6.6, -9.6), (10.6, -5.6, -7.0), (-2.6, -1.4, -12.4), (-1, 1.6, -11.0), (3.6, -1, -10.6), (-4.8, -3.2, -12.4), (-4.2, 1.6, -11)])
    # brzeg muszli od dołu: przeciwskrawek, wcięcie
    dod([(6.6, -10.8, -3.2), (3.4, -10.8, -4.8), (1.0, -10.8, -4.0), (.2, -13.4, -2.4), (-.6, -15.6, -.3), (-.4, -12, -4.6), (-.8, -17.4, 1.7), (-4.4, -15.8, 1.3), (4.4, -14.2, 1.6), (8.8, -13.8, 3.2), (12.6, -13.2, 3.2)])
    # płatek: miękki, lekko wypukły
    dod([(12, -17.6, 3.2), (8.4, -18.4, 3.5), (4.4, -19, 3.4), (.4, -19.6, 3.0), (-3.4, -19, 2.4), (9.6, -23, 3.0), (5, -24.4, 3.0), (.8, -24.4, 2.7), (-2.6, -23, 2.0), (5, -28.6, 1.6), (13.6, -21, 2.2), (-6.4, -16, 1.6)])
    # przed skrawkiem i przed odnogą obrąbka
    dod([(-10, -2, 1.6), (-10, 6, 1.6), (-9.4, -10, 1.6), (-10, 14, 1.8), (-10, 22, 2.0), (-7.4, 3.4, .6)])
    # pod obrąbkiem mapa idzie dalej płasko, wałek leży na niej
    o = OBRABEK[34:]; dod(np.c_[o[:, :2], o[:, 2]-1.9*np.clip(o[:, 3]/2.2, .3, 1.2)][::5])
    return np.array(P)
def wysokosc():
    P = punkty(); f = RBFInterpolator(P[:, :2], P[:, 2], kernel='thin_plate_spline', smoothing=.35); X, Y = np.meshgrid(GX, GY, indexing='ij'); return f(np.c_[X.ravel(), Y.ravel()]).reshape(X.shape)
def smin(a, b, k): h = np.clip(.5+.5*(b-a)/k, 0, 1); return b*(1-h)+a*h-k*h*(1-h)
def smax(a, b, k): return -smin(-a, -b, k)
def walek(L, P, sp=1., obr=None):
    """odległość od wałka o zmiennym promieniu wzdłuż L; sp < 1 – spłaszczony w Z"""
    T = L[:, :3]*[1, 1, 1/sp]; d, i = cKDTree(T).query(P*[1, 1, 1/sp], workers=-1); return d-L[i, 3]
def obrys():
    i = np.hypot(*(OBRABEK[:, :2]-PLATEK[0]).T).argmin(); return np.concatenate([OBRABEK[22:i, :2], PLATEK, gladka([(-6.8, -14), (-8.4, -8), (-8.6, 0), (-7.4, 6), (-3.6, 9.4)])[1:]])
def odl_w_planie(L):
    from skimage.draw import polygon2mask; q = np.c_[(L[:, 0]-GX[0])/K, (L[:, 1]-GY[0])/K]; m = polygon2mask((len(GX), len(GY)), q); return nd.gaussian_filter((nd.distance_transform_edt(~m)-nd.distance_transform_edt(m))*K, .66/K)
def skora_glowy(Yb, Zb):
    """x skóry głowy w miejscu (y, z) ciała: gładka, wymierzona punktami (bez rzeźby)"""
    y = np.arange(-130, -40, 10); W = {1570: (62, 66, 69, 70.5, 73.5, 75, 76, 77, 77), 1550: (63, 65.5, 68, 70, 72.5, 74.5, 76, 77, 76.5), 1530: (63, 65.5, 67, 68.5, 69.6, 71, 72.4, 73.4, 74), 1510: (64.5, 66, 67.6, 68.2, 67.6, 67, 67.4, 68.4, 69), 1490: (64, 65.4, 65.8, 65.6, 62.6, 61, 61.4, 61, 59.6), 1470: (61, 61.4, 60.8, 59.6, 57, 56.4, 56.4, 55.6, 52), 1450: (57, 57, 56, 54.6, 53, 53, 52, 49.4, 45)}
    P = np.array([(a, z) for z in W for a in y], float); f = RBFInterpolator(P/10, np.array([v for z in W for v in W[z]], float), smoothing=.5, kernel='thin_plate_spline'); return f(np.c_[np.ravel(Yb), np.ravel(Zb)]/10).reshape(np.shape(Yb))
def pole():
    F = wysokosc(); X, Y, Z = np.meshgrid(GX, GY, GZ, indexing='ij'); s = X.shape; rng = np.random.default_rng(5); P = np.c_[X.ravel(), Y.ravel(), Z.ravel()]; P0 = P; P = P+np.stack([sum(a*nd.zoom((lambda q: q/q.std())(nd.gaussian_filter(rng.normal(size=tuple(n//4+2 for n in s)), L/K/4)), 4, order=1)[:s[0], :s[1], :s[2]] for a, L in ((.42, 4.5), (.16, 2.0))).ravel() for _ in range(3)], 1).reshape(-1, 3)*[1, 1, .8]           # żywa skóra nie jest równa: łagodne odkształcenie całej rzeźby
    F = nd.gaussian_filter(F, .66/K); g = np.sqrt(1+sum(q**2 for q in np.gradient(F, K))); 
    dpl = np.clip((-Y[..., 0]-11)/5, 0, 1); dpl = dpl*dpl*(3-2*dpl); T = 2.7+1.3*dpl                                                        # płatek grubszy
    tyl = nd.gaussian_filter(np.minimum(nd.gaussian_filter(F, 2.6/K)-T+.4, F-T*np.minimum(g, 2.6)*.9), 1.3/K)-.2; gt = np.sqrt(1+sum(q**2 for q in np.gradient(tyl, K))); ob = odl_w_planie(obrys())
    pl = np.maximum((Z-F[..., None])/g[..., None], (tyl[..., None]-Z)/gt[..., None]); pl = smax(pl, np.broadcast_to((ob-.3)[..., None], s), 2.2)
    he = walek(OBRABEK, P, .92).reshape(s)
    h2 = OBRABEK[16:].copy(); h2[:, 2] -= 2.3*np.clip(h2[:, 3]/2.4, 0, 1); h2[:, 3] *= .86; he = smin(he, walek(h2, P, .92).reshape(s), 2.4); d = smin(pl, he, 2.6)
    # zawinięcie obrąbka: wałek nachodzi na czółenko i zostawia pod sobą rowek
    ro = OBRABEK[38:-34].copy(); c = np.array([9.5, 9.]); w = c-ro[:, :2]; w /= np.linalg.norm(w, axis=1)[:, None]; ro[:, :2] += w*2.9; ro[:, 2] -= 1.9; ro[:, 3] = 1.25*np.clip(np.minimum(np.arange(len(ro)), np.arange(len(ro))[::-1])/14, 0, 1)
    d = smax(d, -walek(ro, P).reshape(s), 1.0)
    # skrawek: płatek odchylony do tyłu nad wejściem do przewodu; przeciwskrawek naprzeciw
    sk = np.array([(-6.8, 2.6, .8, 1.7), (-5.4, .8, 2.3, 1.9), (-3.7, -1.4, 3.5, 2.0), (-3.0, -3.7, 3.7, 2.0), (-3.7, -6.0, 2.9, 1.9), (-4.9, -8.4, 1.6, 1.8), (-5.0, -10.8, .5, 1.6), (-3.6, -13.4, -.4, 1.4), (-1.4, -14.8, -.9, 1.1)]); sk = gladka(sk, .4); pd = gladka([(-9.0, 1.6, -.6, 2.2), (-7.0, -1, .8, 2.7), (-6.6, -4.2, .9, 2.8), (-8.0, -8.4, -.4, 2.3)], .4)
    d = smin(d, smin(walek(sk, P).reshape(s), walek(pd, P).reshape(s), 2.4), 1.6)
    pk = gladka([(1.2, -14.4, -.6, 1.2), (2.8, -13.2, .7, 1.7), (5.0, -12.1, 2.3, 2.1), (7.4, -11.5, 2.9, 2.0), (10.6, -10.5, 2.9, 1.5), (13.6, -8, 3.2, 1.0)], .4); d = smin(d, walek(pk, P).reshape(s), 2.4)
    # głowa
    B = do_ciala(P); g0 = skora_glowy(*np.meshgrid(np.arange(-160, -20, 2.), np.arange(1430, 1590, 2.), indexing='ij')); from scipy.interpolate import RegularGridInterpolator as RG; f = RG((np.arange(-160, -20, 2.), np.arange(1430, 1590, 2.)), g0); hx = (B[:, 0]-f(np.clip(B[:, 1:], [-160, 1430], [-22.1, 1588]))).reshape(s)*.985
    wn = np.clip((ob+2.5)/5, 0, 1); wn = wn*wn*(3-2*wn); gl = np.maximum(hx, np.where(wn[..., None] > .995, -99, (Z-(tyl+1.0)[..., None])/g[..., None]-6*wn[..., None]))               # pod muszlą głowa cofa się pod jej dno
    d = smin(d, gl, 5.)
    # przewód słuchowy: lej z jamy muszli
    cialo = d; d = smax(d, -walek(kanal(), P).reshape(s), 1.6)
    sr = F-1.35*np.minimum(g, 2.6); gs = np.sqrt(1+sum(q**2 for q in np.gradient(sr, K))); bl = smax(np.abs(Z-sr[..., None])/gs[..., None]-.58, np.broadcast_to((ob+.1)[..., None], s), .6)-.95                # szkielet chrzęstny: płytka równej grubości w środku fałdu skóry
    d0 = smin(smin(smin(bl, he, 2.6), smin(walek(sk, P).reshape(s), walek(pd, P).reshape(s), 3.4)-.35, 2.4), walek(pk, P).reshape(s), 2.4)
    return dict(d=d, F=F, ob=ob, hx=hx, blat=d0)
KONIEC = np.array([[56.4, -86.2, 1501.5], [54, -87.2, 1501.2], [51, -88.2, 1501.2]])                # boczny koniec przewodu z modelu ucha (ucho.npz): tu łączy się z muszlą
def kanal():
    """oś i promień przewodu od jamy muszli do modelu ucha (układ małżowiny)"""
    k = z_ciala(KONIEC); return gladka([(.6, -2.4, -7.0, 3.2), (-1.3, -2.2, -10, 3.9), (*(k[0]*.55+np.array([-1.5, -2.2, -10])*.45), 4.0), (*k[0], 4.95), (*k[1], 4.6), (*k[2], 3.6)], .4, 3)
def siatka(d, poz=0.):
    from skimage.measure import marching_cubes; L, _ = nd.label(d < poz); d = np.where((L > 0) & (L != np.bincount(L.ravel())[1:].argmax()+1), .3, d); v, t, n, _ = marching_cubes(d.astype('f4'), poz, spacing=(K,)*3); return v+[GX[0], GY[0], GZ[0]], t[:, ::-1]
