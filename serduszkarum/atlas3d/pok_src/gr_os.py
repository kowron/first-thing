"""Oś jelita grubego: dno jelita ślepego → okrężnica → odbytnica → odbyt (mm). Odcinki pionowe i poprzeczny według bazy (tam kończą się gałązki naczyń atlasu), esica własna: podwójna pętla omijająca pętle jelita krętego, pęcherz i kości.
  python3 pok_src/gr_os.py [--od-nowa]  → cache/pok_gr_osie.npz (P – punkty co 2 mm, w – węzły s: konce odcinków)"""
from zol_lib import *
from scipy.ndimage import distance_transform_edt as edt
PLIK = T3+'/cache/pok_gr_osie.npz'
def przeszkody(lo, hi, h=2.):
    """odległość od przeszkód (na zewnątrz dodatnia, wewnątrz ujemna)"""
    S = Siatka3(np.array(lo, float), np.array(hi, float), h); V = None
    for n in ('Urinary bladder', 'Sacrum', 'Left hip bone', 'Right hip bone', 'Prostate', 'Left psoas major', 'Fifth lumbar vertebra'):
        v, t = wczytaj(n); q = S.bryla(v, t) > 0; V = q if V is None else V | q
    n = V.shape; X = np.stack(np.meshgrid(*[S.x0[k]+S.h*np.arange(n[k]) for k in range(3)], indexing='ij'), -1); P = rowno(np.load(T3+'/cache/pok_zol_petle.npz')['P'], 2.); d = cKDTree(P).query(X.reshape(-1, 3))[0].reshape(n)-11.6
    D = np.minimum(edt(~V)*h-edt(V)*h, d); return S, gf(D, .6)
def esica():
    """relaksacja osi: sprężysty łańcuch o stałych końcach, odpychany od przeszkód"""
    K = [(94, -108, 940), (95, -108, 920), (90, -112, 896), (78, -115, 874), (60, -113, 858), (40, -104, 850), (18, -96, 850), (-6, -91, 853), (-26, -84, 860), (-34, -71, 869), (-26, -57, 877), (-12, -51, 874), (-3, -46, 862), (2, -38, 848)]
    S, D = przeszkody((-90, -160, 800), (130, 0, 975)); G = np.stack(np.gradient(D, S.h), -1); P = rowno(krzywa(K, 1.), 4.); n = len(P); P0 = P.copy(); r = np.interp(np.linspace(0, 1, n), [0, .4, 1], [18, 15.5, 16.])
    for it in range(1400):
        d = probka(S, D, P); g = np.stack([probka(S, G[..., k], P) for k in range(3)], 1); f = np.clip(r-d, 0, 6)[:, None]*g*.12; L = np.zeros_like(P); L[1:-1] = (P[:-2]+P[2:])/2-P[1:-1]; L2 = np.zeros_like(P); L2[1:-1] = L[1:-1]-(np.roll(L, 1, 0)[1:-1]+np.roll(L, -1, 0)[1:-1])/2
        P[2:-2] += (f+.12*L+.35*L2+.0015*(P0-P))[2:-2]
        if it % 60 == 59: P = rowno(P, dl(P)[-1]/(n-1))[:n]; P[-1] = P0[-1]
    d = probka(S, D, P); print('esica', round(dl(P)[-1]), 'mm; luz', (d-r).min().round(1), np.percentile(d-r, [10, 50]).round(1)); return P
def ogon(P, w, gotowe=False):
    """dolna część odbytnicy: część kroczowa załamana względem miednicznej o ok. 60° (s. 287)"""
    if gotowe: return P, w
    s = dl(P); i = int(np.argmin(abs(s-(w[6]+16)))); T_ = [(1.2, -31.6, 829), (1, -29.2, 818), (.5, -30.4, 807), (0, -35, 796.5), (0, -40.2, 788), (0, -43.2, 782.6), (0, -41.6, 777.4), (0, -36.4, 770), (0, -27.4, 757.2)]
    C = krzywa(np.vstack([P[max(0, i-24):i+1:6], T_]), .5); k = np.array([1, 2, 1])/4.
    for _ in range(26): C[1:-1] = C[:-2]*.25+C[1:-1]*.5+C[2:]*.25
    Q = np.vstack([P[:max(0, i-24)], rowno(C, 1.)]); s = dl(Q); w = w.copy(); w[7] = s[np.argmin(np.linalg.norm(Q-np.array(T_[5], float), axis=1))]; w[8] = s[-1]; np.savez(PLIK, P=Q, w=w, v60=1); return Q, w
def osie():
    if os.path.exists(PLIK) and '--od-nowa' not in sys.argv: z = np.load(PLIK); return ogon(z['P'], z['w'], 'v60' in z.files)
    O = np.load(T3+'/cache/pok_gr_os.npz'); A, T_, D, B = O['ascending'], O['transverse'], O['descending'], O['rectum']; E = esica()
    kon = krzywa([(-88, -119, 870), (-91.5, -117, 880), (-94.5, -115, 892), (-95.5, -113.5, 907)], 1.); A = A[(A[:, 2] > 909) & (A[:, 2] < 1027)]; T_ = T_[(T_[:, 0] > -66) & (T_[:, 0] < 66)]; T_ = T_-np.array([0, 0, 1.])*5*np.exp(-((T_[:, 0]-0)/36)**2)[:, None]
    D = D[(D[:, 2] < 1022) & (D[:, 2] > 946)]; zp = [(-81, -120, 1040), (-73.5, -128, 1045)]; zl = [(79, -128, 1050), (90, -117, 1055), (95.5, -107, 1048), (92, -107, 1035)]      # zgięcia: prawe niżej i łagodniejsze, lewe wyżej, dalej z tyłu i ostre
    R_ = [(1.5, -33.5, 838), (2, -30.5, 826), (1.5, -31, 814), (.5, -33.5, 802), (0, -37, 792), (0, -39.6, 783.5), (0, -38.5, 777), (0, -34.5, 768), (0, -30, 757.5)]      # odbytnica: zgięcie krzyżowe ku tyłowi, kroczowe ku przodowi, potem w dół i ku tyłowi
    Q = [kon[::6], A[::5], zp, T_[::5], zl, D[::5], E[2:-1:2], R_]; w = []; W = np.vstack(Q); C = krzywa(W, .5); s = dl(C); C = np.stack([g1(rowno(C, .5)[:, k], 8, mode='nearest') for k in range(3)], 1); C[0], C[-1] = W[0], W[-1]
    P = rowno(C, 1.); s = dl(P); zn = lambda p: float(s[np.argmin(np.linalg.norm(P-np.array(p, float), axis=1))])
    w = [zn((-96, -113, 924)), zn((-90, -113, 1010)), zn((-66, -143, 1037)), zn((64, -143, 1034)), zn((90, -110, 1012)), zn(D[np.argmin(abs(D[:, 2]-950))]), zn((-3, -46, 862)), zn((0, -39.6, 783.5)), s[-1]]
    np.savez(PLIK, P=P, w=np.array(w)); return P, np.array(w)
if __name__ == '__main__':
    P, w = osie(); print('dł.', round(dl(P)[-1]), 'węzły', w.round()); [print(n, round(b-a)) for n, a, b in zip(('ślepe', 'wst', 'zg pr', 'poprz', 'zg l', 'zst', 'esica', 'miedn', 'krocz'), np.r_[0, w[:-1]], w)]
    s = dl(P); T = norma(np.gradient(P, axis=0)); k = np.linalg.norm(np.gradient(T, axis=0), axis=1); print('promień krzywizny min co 40 mm', [(int(a), round(float(1/k[(s >= a) & (s < a+40)].max()), 1)) for a in np.arange(0, s[-1], 40)])
