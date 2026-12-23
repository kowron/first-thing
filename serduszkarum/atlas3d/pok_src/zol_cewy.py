"""Osie i przekroje cew: przełyk (zwężenia, wygięcia), dwunastnica (części), jelito krezkowe (pętle, brzeg krezkowy); wspólny opis: dict(P, T, A, B, s, R[n,m], kat)"""
from zol_lib import *; import pickle
from zol_brzuch import WPU, PYL
KAT = lambda m: np.linspace(0, 2*np.pi, m, endpoint=False)
def _cewa(P, A, B, R, kat): return dict(P=P, T=norma(np.gradient(P, axis=0)), A=A, B=B, s=dl(P), R=R, kat=kat)
def siatka_cewy(C, a=0., b=None, od=0., co=1, konce=True, kula=0.):
    """zamknięta bryła odcinka cewy od s=a do s=b; od – odsunięcie na zewnątrz; kula – zaokrąglenie końców [mm]"""
    b = C['s'][-1] if b is None else b; i = np.where((C['s'] >= a-1e-6) & (C['s'] <= b+1e-6))[0][::co]; R = C['R'][i]+od
    if kula: u = np.minimum(C['s'][i]-C['s'][i[0]], C['s'][i[-1]]-C['s'][i]); R = R*np.sqrt(np.clip(1-(1-np.clip(u/kula, 0, 1))**2, .02, 1))[:, None]
    return cewa(C['P'][i], C['A'][i], C['B'][i], R, C['kat'], konce)[1]
def cewa_lekka(C, a, b, m=12, ds=(4., 8.6), k=.40):
    """odcinek cewy od razu lekki: pierścienie gęściej na zgięciach, rzadziej na prostej"""
    s = C['s']; P = C['P']; K = np.linalg.norm(np.cross(np.gradient(P, axis=0), np.gradient(np.gradient(P, axis=0), axis=0)), axis=1)/np.maximum(np.linalg.norm(np.gradient(P, axis=0), axis=1), 1e-6)**3; K = g1(K, 2.); kr = np.clip(k/np.maximum(K, 1e-4), *ds); w = np.r_[0, np.cumsum(np.diff(s)/kr[:-1])]; wa, wb = np.interp([a, b], s, w); n = max(3, int(np.ceil(wb-wa))+1); q = np.interp(np.linspace(wa, wb, n), w, s); f = lambda X: np.stack([np.interp(q, s, X[:, j]) for j in range(X.shape[1])], 1); T = norma(f(norma(np.gradient(P, axis=0)))); A = f(C['A']); A = norma(A-T*(A*T).sum(1)[:, None]); return cewa(f(P), A, np.cross(T, A), np.stack([np.interp(q, s, C['R'][:, j]) for j in range(C['R'].shape[1])], 1) if m == 0 else np.interp(q, s, C['R'].mean(1)), C['kat'] if m == 0 else KAT(m))[1]
def lata(C, a, b, od=.35, co=1):
    i = np.where((C['s'] >= a-1e-6) & (C['s'] <= b+1e-6))[0][::co]; k = np.r_[C['kat'], C['kat'][:1]+2*np.pi]; R = np.concatenate([C['R'][i], C['R'][i][:, :1]], 1); return na_zewn(*lata_cewy(C['P'][i], C['A'][i], C['B'][i], R, k, od), C['P'])
def lata2(C, a, b, od=.5, ds=6., m=14):
    """lekka łatka na odcinku cewy (pierścienie co ds, równe brzegi)"""
    s = C['s']; a, b = max(a, s[0]), min(b, s[-1]); q = np.linspace(a, b, max(2, int(np.ceil((b-a)/ds))+1)); f = lambda X: np.stack([np.interp(q, s, X[:, j]) for j in range(X.shape[1])], 1); T = norma(f(norma(np.gradient(C['P'], axis=0)))); A = f(C['A']); A = norma(A-T*(A*T).sum(1)[:, None]); k = np.linspace(0, 2*np.pi, m+1); K0 = np.r_[C['kat'], 2*np.pi]; R0 = f(C['R']); R0 = np.concatenate([R0, R0[:, :1]], 1); R = np.stack([np.interp(k, K0, x) for x in R0]); return na_zewn(*lata_cewy(f(C['P']), A, np.cross(T, A), R, k, od), C['P'])
def punkt_na(C, s, k, od=0.):
    """punkt na powierzchni cewy: odległość s, kąt k [rad], z interpolacją"""
    f = lambda X: np.array([np.interp(s, C['s'], X[:, j]) for j in range(3)]); A, B, P = norma(f(C['A'])), norma(f(C['B'])), f(C['P']); m = len(C['kat']); r = np.interp(s, C['s'], C['R'][:, int(round(k/(2*np.pi)*m)) % m]); return P+(A*np.cos(k)+B*np.sin(k))*(r+od), A*np.cos(k)+B*np.sin(k)
# ——— przełyk
Z_ZW = (1389., 1277., 1147.)      # zwężenia: górne (C6), środkowe (rozdwojenie tchawicy), dolne (3 cm nad wpustem)
ROZWOR = 1139.                    # rozwór przełykowy przepony
def przelyk(krok=2.5, m=24):
    v, t = wczytaj('Esophagus'); zz = np.arange(1124, 1389, 6.); C = []
    for z in zz: q = v[np.abs(v[:, 2]-z) < 7]; C.append([(q[:, 0].min()+q[:, 0].max())/2, (q[:, 1].min()+q[:, 1].max())/2, z])
    C = np.array(C); C[:, 0] = g1(C[:, 0], 2.); C[:, 1] = g1(C[:, 1], 2.)
    C[:, 0] += np.interp(C[:, 2], [1240, 1262, 1300, 1322, 1348, 1390], [0, -1.5, -.6, 2.5, 5.2, 4.2])      # u góry na lewo spod tchawicy, na Th4 pośrodkowo (s. 158)
    P = np.vstack([WPU+[1.5, -1.5, -3.5], WPU, C[1:], [4.6, -90., 1393]])[::-1]; P = rowno(krzywa(P, 1.), krok); T, A, B = ramki(P, [0, -1., 0]); kat = KAT(m); z = P[:, 2]
    a = np.interp(z, [1112, 1120, 1132, 1139, Z_ZW[2], 1156, 1172, 1195, 1240, 1262, Z_ZW[1], 1292, 1320, 1360, 1380, Z_ZW[0], 1393], [9.2, 8.6, 8.2, 7.6, 6.6, 8.6, 11.2, 10.2, 9.4, 8.9, 6.9, 8.9, 9.6, 9.8, 8.8, 7., 7.2])      # półszerokość (na boki)
    b = np.interp(z, [1112, 1120, 1132, 1139, Z_ZW[2], 1156, 1172, 1195, 1240, 1262, Z_ZW[1], 1292, 1320, 1360, 1380, Z_ZW[0], 1393], [8.4, 7.2, 6.2, 6.2, 5.8, 7.4, 9.0, 7.6, 6.2, 5.8, 4.8, 5.4, 4.9, 4.7, 4.7, 4.6, 4.8]); a, b = g1(a, 1.6), g1(b, 1.6)      # półgłębokość
    c, s = np.cos(kat), np.sin(kat); R = 1/((np.abs(c)[None]/b[:, None])**2.4+(np.abs(s)[None]/a[:, None])**2.4)**(1/2.4); return _cewa(P, A, B, R, kat)
# ——— dwunastnica
# dwunastnica bazy ma w osi 19 cm (Bochenek 25–30), odległości z książki pomniejszone w tej samej proporcji (ok. 0,7)
DW = dict(opuszka=(0, 24), gorna=(0, 44), zg_gorne=(32, 54), zstep=(46, 94), zg_dolne=(88, 116), pozioma=(110, 151), wstep=(151, 999), brodawka=84., mniejsza=59.)
def dwunastnica(krok=2., m=28):
    f = T3+'/cache/pok_zol_dwun.npz'
    if os.path.exists(f): P = np.load(f)['P']
    else:
        from skimage.graph import route_through_array as rta; from scipy.ndimage import distance_transform_edt as edt
        v, t = wczytaj('Duodenum'); S = Siatka3(v.min(0)-6, v.max(0)+6, 1.); D = edt(S.bryla(v, t)); K = np.where(D > 0, 1/(D+.3)**2.2, 60.); k = lambda p: tuple(np.round((np.array(p)-S.x0)/S.h).astype(int)); p, _ = rta(K, k(PYL+[-3, 0, .5]), k([20, -139, 1021.]), fully_connected=True, geometric=True); P = np.array(p)*S.h+S.x0; P = g1(rowno(P, 1.), 5, axis=0, mode='nearest'); np.savez(f, P=P)
    P = np.vstack([PYL+[.6, 0, -.2], P[5:]]); L = dl(P); P = rowno(krzywa(P[L < L[-1]-24][::6].tolist()+ZGD[:4], 1.), krok); L = dl(P); r = np.interp(L, [0, 4, 10, 17, 26, 36, 46, 80, 110, 130, 150, 175, L[-1]], [8.6, 11.2, 14.8, 15.2, 13.6, 12.6, 12.6, 13.2, 13.2, 12.8, 12.2, 11.6, 11.2]); T, A, B = ramki(P, [0, -1., .3]); return P, r, T, A, B, KAT(m)
ZGD = [(9.5, -139.6, 1024.5), (15., -139.6, 1029.5), (22.5, -139.3, 1030.), (28.2, -139., 1024.5), (29.2, -138.4, 1015.5)]      # zgięcie dwunastniczo-jelitowe: łuk o promieniu większym niż cewa
def dwun(krok=2., m=28): P, r, T, A, B, kat = dwunastnica(krok, m); w = 1+.025*np.sin(dl(P)/5.2)*np.clip((dl(P)-26)/20, 0, 1); return _cewa(P, A, B, np.repeat((r*w)[:, None], m, 1), kat)
# ——— jelito krezkowe
def nasada():
    """nasada krezki: od lewego obwodu L2 (zgięcie dwunastniczo-jelitowe) do prawego dołu biodrowego; tuż przed aortą, żyłą główną i m. lędźwiowym"""
    return rowno(krzywa([(21, -134, 1024), (12, -137, 1004), (2, -137, 986), (-14, -133, 966), (-32, -126, 947), (-52, -117, 932), (-70, -112, 921)], 1.), 2.)
def jelito(krok=2., m=14):
    P = np.load(T3+'/cache/pok_zol_petle.npz')['P']; P = rowno(np.vstack([krzywa([(25.8, -139.2, 1027.4)]+ZGD[3:]+P[dl(P) > 24][:3].tolist(), 1.), P[dl(P) > 24][3:]]), krok); L = dl(P); u = L/L[-1]; N = nasada(); T = norma(np.gradient(P, axis=0)); K = np.stack([np.interp(np.clip(u*1.02-.01, 0, 1), np.linspace(0, 1, len(N)), N[:, k]) for k in range(3)], 1)-P
    A, B = ku(P, T, K, 9); r = np.interp(u, [0, .003, .012, .1, .4, .6, 1], [10.6, 10.8, 12.0, 12.0, 11.5, 10.9, 10.0]); r = r*(1+.030*np.sin(L/6.1+1.7*np.sin(L/47.))+.02*np.sin(L/17.)); return _cewa(P, A, B, np.repeat(r[:, None], m, 1), KAT(m)), .4*L[-1]      # A = kierunek ku krezce (brzeg krezkowy = kąt 0, wolny = π)
def krezka(C, ile=16, co=2, sig=40.):
    """płat krezki od nasady do brzegu krezkowego: przy nasadzie gładki, ku jelitu coraz mocniej pofałdowany, bo przyczep jelitowy jest wielokrotnie dłuższy (s. 256)"""
    i = np.arange(0, len(C['P']), co); ds = C['s'][i[1]]-C['s'][0]; N = nasada(); u = C['s'][i]/C['s'][-1]; R0 = np.stack([np.interp(u, np.linspace(0, 1, len(N)), N[:, k]) for k in range(3)], 1); M = C['P'][i]+C['A'][i]*(C['R'][i, 0][:, None]-.6); W = []
    for w in np.linspace(0, 1, ile): s = sig*(1-w)/ds; W.append(R0*(1-w)+(g1(M, s, axis=0, mode='nearest') if s > .3 else M)*w)
    return np.stack(W, 1)
def kat_ku(C, s, d):
    """kąt na obwodzie cewy zwrócony w kierunku d"""
    j = int(np.argmin(np.abs(C['s']-s))); d = np.asarray(d, float); return float(np.arctan2(C['B'][j]@d, C['A'][j]@d))
