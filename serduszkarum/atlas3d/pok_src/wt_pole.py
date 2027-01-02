"""Region „watroba”: pole wokselowe wątroby (h = 1,25 mm) i sąsiadów → cache/pok_wt_pole.npz. Wspólne narzędzia siatek (z cialo/siatki.py, odd_src/kl_pluca.py, kl_tchawica.py)."""
import os, sys, numpy as np
for z in ('OMP_NUM_THREADS', 'OPENBLAS_NUM_THREADS', 'NUMBA_NUM_THREADS'): os.environ.setdefault(z, '1')
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); [sys.path.insert(0, T3+'/'+x) for x in ('odd_src', 'cialo', 'lib')]
from siatki import *; from baza import siatka, Pow, rura
from kl_pluca import siec, probka, przytnij, bez_wysp, brzeg_gladki, izolinie, gladkie
from kl_tchawica import plyta, lacz, rurka, elipsoida, tnij, dl, ramka
from scipy.ndimage import gaussian_filter as gf, gaussian_filter1d as gf1, distance_transform_edt as edt
from scipy.spatial import cKDTree
LO, HI, H = np.array([-122., -208, 1020]), np.array([102., -36, 1194]), 1.25
S = Siatka3(LO, HI, H); X, Y, Z = np.meshgrid(*S.osie(), indexing='ij', sparse=True); PL = T3+'/cache/pok_wt_pole.npz'
SASIEDZI = dict(zgd=['Inferior vena cava'], pech=['Gallbladder'], nerka=['Right kidney'], nadn=['Right adrenal gland'], dwun=['Duodenum'], zol=['Stomach'], przel=['Esophagus'], okr=['Transverse colon', 'Ascending colon'], przep=['Diaphragm'], sled=['Spleen'], og=['Caudate lobe of liver'], serce=['Wall of ventricle', 'Wall of right atrium'], trz=['Parenchyma of pancreas'])
def bw(*x): return np.logical_or.reduce([S.bryla(*wczytaj(f)) for y in x for f in pliki(y)])
def pole():
    """surowe pola: odległości ze znakiem (− wewnątrz)"""
    if os.path.exists(PL): return dict(np.load(PL))
    W = {}
    B = bw('re:^Hepatovenous segment', 'Caudate lobe of liver'); D = S.odl(B); D = S.odl(D < 2.4)+2.4; W['w0'] = np.clip(D, -90, 90).astype('f2')      # domknięcie szwów między segmentami bazy
    W['lewy0'] = np.clip(S.odl(bw('re:^Hepatovenous segment (II|III)$')), -90, 90).astype('f2'); W['czw0'] = np.clip(S.odl(bw('Hepatovenous segment IV')), -90, 90).astype('f2')
    for k, n in SASIEDZI.items(): W[k] = np.clip(S.odl(bw(*n)), -90, 90).astype('f2')
    np.savez(PL, **W); return W
if __name__ == '__main__':
    import time; t0 = time.time(); W = pole(); print(round(time.time()-t0), 's', S.k); B = W['w0'] < 0; print('objętość cm3', B.sum()*H**3/1000)
    for k in SASIEDZI: q = W[k][B]; print(k, 'min odległość', round(float(q.min()), 1), 'wspólna objętość cm3', round(float((q < 0).sum()*H**3/1000), 1), 'pole styku (<3 mm) cm3', round(float(((q < 3)).sum()*H**3/1000), 1))
