"""Otrzewna – wspólna baza: siatki narządów (odkodowane z gotowych paczek), woksele jamy brzusznej (h = 2 mm), mapy wysokości ścian.
  node cache/ot_dekod.mjs $PWD $PWD/cache/ot miesnie-tulow podstawa pok-zoladek pok-watroba pok-grube zenskie narzady   # po zmianie sąsiadów
  python3 pok_src/ot_baza.py                                                                                            # → cache/ot/baza.pkl"""
from zol_lib import *; import json, pickle, functools
from scipy.ndimage import binary_dilation as bd, binary_erosion as be, binary_closing as bc, binary_fill_holes as bfh, label, distance_transform_edt as edt, minimum_filter, maximum_filter, median_filter
KO = T3+'/cache/ot/'; H = 2.
@functools.lru_cache(None)
def paczka(p):
    d = json.load(open(KO+p+'.json')); poz = np.fromfile(KO+p+'.poz', '<f4').reshape(-1, 3).astype(float); idx = np.fromfile(KO+p+'.idx', '<u4').astype('i8'); R = {}
    for o in d['o']: a, b = o['t']; t = idx[a:a+b].reshape(-1, 3) if b and a+b <= len(idx) else idx[a:b].reshape(-1, 3); u, t2 = np.unique(t, return_inverse=True); R[o['id'], o['str']] = (poz[u], t2.reshape(-1, 3))
    return R
def ob(p, i, st='S'):
    v, t = paczka(p)[i, st]; return zgrzej(v, t, 1e-3)
def narz(i):
    """gotowy narząd układu pokarmowego (wszystkie odcinki)"""
    L = [ob(p, k) for p in ('pok-zoladek', 'pok-grube', 'pok-watroba') for k, s in paczka(p) if k == i or re_(i, k)]; return lacz(L)
def re_(i, k): import re; return re.fullmatch(re.escape(i)+r'-\d', k) is not None
POK = ['p-przelyk', 'p-zoladek', 'p-dwunastnica', 'p-jelito-czcze', 'p-jelito-krete', 'p-jelito-slepe', 'p-okreznica-wstepujaca', 'p-okreznica-poprzeczna', 'p-okreznica-zstepujaca', 'p-okreznica-esowata', 'p-odbytnica', 'p-wyrostek-robaczkowy', 'p-watroba', 'p-pecherzyk-zolciowy', 'p-trzustka', 'p-sledziona']
S = Siatka3([-150, -232, 742], [150, 24, 1204], H)
def wok(v, t): return S.bryla(v, t)
def pary(v, t, p='S'): return v, t
if __name__ == '__main__':
    import time; t0 = time.time(); B = {}
    for i in POK:
        q = [ob(p, k) for p in ('pok-zoladek', 'pok-grube', 'pok-watroba') for k, s in paczka(p) if k == i or re_(i, k)]; B[i] = np.logical_or.reduce([wok(*x) for x in q])
    M = {}
    for i in ('przepona', 'prosty-brzucha', 'poprzeczny-brzucha', 'skosny-wewnetrzny', 'skosny-zewnetrzny', 'czworoboczny-ledzwi', 'kresa-biala', 'ledzwiowy-wiekszy', 'biodrowy', 'miedzyzebrowe-najglebsze', 'miedzyzebrowe-wewnetrzne', 'guziczny', 'biodrowo-guziczny', 'lonowo-guziczny', 'lonowo-odbytniczy', 'poprzeczny-klatki'):
        M[i] = np.logical_or.reduce([wok(*zgrzej(*x, 1e-3)) for (k, s), x in paczka('miesnie-tulow').items() if k == i])
    K = np.zeros(S.k, bool)
    for (k, s), x in paczka('podstawa').items():
        if k.startswith(('kreg-l', 'kreg-th', 'kosc-krzyz', 'kosc-mied', 'zebro', 'krazki-l', 'krazki-p', 'chrzastka-z')): K |= wok(*zgrzej(*x, 1e-3))
    for i in ('nerka', 'pecherz-moczowy'): B[i] = np.logical_or.reduce([wok(*zgrzej(*x, 1e-3)) for (k, s), x in paczka('podstawa').items() if k == i])
    for i in ('nadnercze', 'moczowod', 'prostata', 'pecherzyk-nasienny'): B[i] = np.logical_or.reduce([wok(*zgrzej(*x, 1e-3)) for (k, s), x in paczka('narzady').items() if k == i])
    B['aorta'] = wok(*wczytaj('Abdominal aorta')); B['zyla-glowna'] = np.logical_or.reduce([wok(*wczytaj(f)) for f in ('FJ3441', 'FJ3659')])
    B['skora'] = wok(*zgrzej(*paczka('podstawa')['skora', 'S'], 1e-3)); B['kosci'] = K; B['miesnie'] = M
    pickle.dump(B, open(KO+'wok.pkl', 'wb'), -1); print({k: int(v.sum()*8/1000) for k, v in B.items() if k != 'miesnie'}, {k: int(v.sum()*8/1000) for k, v in M.items()}, round(time.time()-t0, 1), 's')
