"""kontrola Z2: stosunki żył do tętnic, mięśni i kości na kolejnych poziomach (liczby do porównania z książką)"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from zyly import *; from scipy.spatial import cKDTree
W, _ = sklej(druk=False); Z = {(c['i'], c['s'], c['cz']): (rowno(c['P'], .7), c) for c in W}; T = {(c['i'], c['s'], c.get('cz', 0)): rowno(np.array(c['os'], float).reshape(-1, 3)/20, .7) for c in json.load(open(T3+'/dane3d.json'))['e']}
z = lambda i, s='L', cz=0: Z['z-'+i, s, cz][0]
def t(i, s='L', cz=0): return T[('t-'+i if ('t-'+i, s, cz) in T else i), s, cz]
def zpoz(V, A, L, nazwa):
    print('·', nazwa); 
    for h in L:
        a = A[np.abs(A[:, 2]-h).argmin()]; v = V[np.abs(V[:, 2]-h).argmin()]
        if abs(a[2]-h) < 2 and abs(v[2]-h) < 2: print(f'   z={h}: żyła bocznie {abs(v[0])-abs(a[0]):+.1f}, do przodu {a[1]-v[1]:+.1f}, odl {np.linalg.norm(a-v):.1f}')
def najbl(V, A, nazwa, n=6):
    print('·', nazwa); d, j = cKDTree(A).query(V)
    for k in np.linspace(0, len(V)-1, n).astype(int): w = V[k]-A[j[k]]; print(f'   {V[k].round().astype(int).tolist()} bocznie {w[0]*np.sign(V[k][0] or 1):+.1f} przód {-w[1]:+.1f} góra {w[2]:+.1f} odl {d[k]:.1f}')
if __name__ == '__main__':
    print([k for k in T if k[0].startswith('t-szyjna') and k[2] == 0])
    zpoz(z('szyjna-wewnetrzna'), t('szyjna-wspolna'), range(1350, 1425, 12), 'IJV × CCA (bocznie)'); zpoz(z('szyjna-wewnetrzna'), t('szyjna-wewnetrzna'), range(1425, 1496, 12), 'IJV × ICA (tylno-bocznie)')
    zpoz(z('szyjna-wewnetrzna-prawa', 'P'), t('szyjna-wspolna-prawa', 'P') if ('t-szyjna-wspolna-prawa', 'P', 0) in T else t('szyjna-wspolna-prawa', 'S'), range(1350, 1425, 12), 'IJV P × CCA P')
    najbl(z('twarzowa'), t('twarzowa'), 'ż. twarzowa × t. twarzowa (ku tyłowi)', 9); zpoz(z('zazuchwowa'), t('szyjna-zewnetrzna'), range(1435, 1510, 10), 'zażuchwowa × ECA (bocznie)')
    najbl(z('jezykowa'), t('szyjna-zewnetrzna'), 'ż. językowa × ECA (od przodu)', 7); najbl(z('tarczowe-gorne', cz=1), t('szyjna-wspolna'), 'tarczowe górne × CCA'); najbl(z('tarczowe-gorne', cz=2), t('szyjna-wspolna'), 'tarczowe górne2 × CCA')
    zpoz(z('skroniowe-powierzchowne'), t('skroniowa-powierzchowna'), range(1510, 1546, 8), 'skroniowa pow. × tętnica (z tyłu)')
    najbl(z('podobojczykowa'), t('podobojczykowa'), 'podobojczykowa × tętnica (przód, przyśr., w dół)', 6); najbl(z('pachowa'), t('pachowa'), 'pachowa × tętnica (przyśr., przód)', 6)
    najbl(z('kregowa'), t('kregowa'), 'kręgowa × t. kręgowa', 12); najbl(z('ramienne', cz=0), t('ramienna'), 'ramienna przyśr.', 5); najbl(z('ramienne', cz=1), t('ramienna'), 'ramienna boczna', 5)
    najbl(z('szyjna-gleboka'), t('szyjna-gleboka'), 'szyjna głęboka × tętnica', 7); najbl(z('oczna-gorna'), t('oczna'), 'oczna górna × t. oczna', 9)
    M = lambda *n: siatka(*n)[0]
    from baza import szukaj
    print(szukaj('sternocleid')[:4] if szukaj('sternocleid') else '', szukaj('scalenus|scalene')[:8], szukaj('optic nerve|superior rectus')[:6])
