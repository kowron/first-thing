"""Pola wokselowe klatki (h = 2 mm): płuca, płaty, odległości od ściany, przepony, śródpiersia i kręgów – zapis w cache/odd_kl_pole.npz"""
import os, sys, numpy as np
for z in ('OMP_NUM_THREADS', 'OPENBLAS_NUM_THREADS', 'NUMBA_NUM_THREADS'): os.environ.setdefault(z, '1')
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, T3+'/cialo'); sys.path.insert(0, T3+'/lib')
from siatki import *; import modele
from scipy.ndimage import gaussian_filter as gf, distance_transform_edt as edt
PL = T3+'/cache/odd_kl_pole.npz'
def pole():
    if os.path.exists(PL):
        z = np.load(PL); S = Siatka3(z['x0'], z['x0']+(np.array(z['ks'])-1)*float(z['h'])-1e-6, float(z['h'])); W = dict(z)
        # w bazie brak chrząstek VIII–X: wnętrze klatki cofa się tam od przodu schodkami – zastąpione łagodnym skosem
        a, X, Y, Z = W['wn'].astype('f4'), *np.meshgrid(*S.osie(), indexing='ij', sparse=True); w = np.clip((1138-Z)/22., 0, 1)*np.clip((-92-Y)/18., 0, 1); w = w*w*(3-2*w); W['wn'] = a*(1-w)+w*gf(a, (2., 2., 9.)); return S, W
    K = modele._klatka(); S = K['S']; w = lambda *x: np.logical_or.reduce([S.bryla(*wczytaj(f)) for y in x for f in pliki(y)])
    kreg = w('re:thoracic vertebra$', 're:^(First|Second) lumbar vertebra$', 're:^(Sixth|Seventh) cervical vertebra$', 're:^Intervertebral dis')
    o = lambda B: np.clip(S.odl(B), -60, 120).astype('f2'); W = dict(x0=S.x0, h=S.h, ks=np.array(S.k), kreg=o(kreg), sciana=o(K['sciana'] & ~kreg), przep=o(K['przep']), srod=o(K['srod']), wn=K['D'].astype('f2'))
    for n, z in (('L', 1), ('P', -1)): W['pl'+n] = np.clip(modele._caly(z)[1], -60, 120).astype('f2')
    np.savez(PL, **W); return S, W
def szczeliny(S, z):
    """funkcje szczelin: sk > 0 nad szczeliną skośną, poz > 0 nad poziomą (takie same jak w cialo/modele.py: pluco)"""
    X, Y, Z = np.meshgrid(*S.osie(), indexing='ij', sparse=True); return fsk(X, Y, Z, z), fpoz(X, Y, Z)
_d = np.array([-170., -190.]); _d /= np.linalg.norm(_d); _nn = np.array([-_d[1], _d[0]]); _nn = _nn if _nn[1] > 0 else -_nn
def fsk(X, Y, Z, z): return (Y+20)*_nn[0]+(Z-1290)*_nn[1]+3*np.sin(Y/23.)*np.cos(X/31.)-((X*z-60)/60)**2*4
def fpoz(X, Y, Z): return Z-1192-(Y+110)*.05+2.5*np.sin(X/19.)
if __name__ == '__main__':
    S, W = pole(); print(S.k, S.x0, S.h)
    X, Y, Z = np.meshgrid(*S.osie(), indexing='ij')
    for n, z in (('L', 1), ('P', -1)):
        B = W['pl'+n] < 0; sk = fsk(X, Y, Z, z); po = fpoz(X, Y, Z); PLT = {1: sk > 0, 3: sk <= 0} if z > 0 else {1: (sk > 0) & (po > 0), 2: (sk > 0) & (po <= 0), 3: sk <= 0}
        for k, m in PLT.items():
            q = B & m; print(n, k, 'cm3', round(q.sum()*S.h**3/1000), [(int(a[q].min()), int(a[q].max())) for a in (X, Y, Z)])
        for zz in range(1120, 1370, 20):
            q = B & (np.abs(Z-zz) < 1.1); 
            if q.any(): print(n, zz, 'x', int(X[q].min()), int(X[q].max()), 'y', int(Y[q].min()), int(Y[q].max()), 'x przy najbardziej przednim', int(X[q][Y[q].argmin()]))
