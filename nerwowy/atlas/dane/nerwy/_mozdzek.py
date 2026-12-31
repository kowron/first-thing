"""Wspólne dla móżdżku i komory czwartej: płaciki z bryly/mozdzek.npz, przekrój pośrodkowy robaka z drzewem życia, barwy."""
from _naczynia import *
import sys as _s; _s.path.insert(0, str(Path(__file__).with_name('_mozdzek_robocze')))
from licz_mozdzek import kat, granica, migdalek, robak_pol, klaczek_sdf, GR, PLACIKI_R, PLACIKI_P
MZ = '#CFA9A0'; MZC = '#8C665B'; BIEL = '#F2E6D5'; from _pien import KIKUTY, NERWY
RID = {'jezyczek': 'jezyczek-mozdzku', 'placik-srodkowy': 'placik-srodkowy', 'czub': 'czub', 'spadzistosc': 'spadzistosc', 'lisc': 'lisc-robaka', 'guz': 'guz-robaka', 'piramida': 'piramida-robaka', 'czopek': 'czopek', 'grudka': 'grudka', 'przewiazka': 'przewiazka-jezyczka', 'skrzydlo': 'skrzydlo-placika-srodkowego', 'czworoboczny': 'placik-czworoboczny', 'prosty': 'placik-prosty', 'polksiezycowaty-gorny': 'placik-polksiezycowaty-gorny', 'polksiezycowaty-dolny': 'placik-polksiezycowaty-dolny', 'smukly': 'placik-smukly', 'dwubrzuscowy': 'placik-dwubrzuscowy', 'migdalek': 'migdalek-mozdzku', 'klaczek': 'klaczek'}
_z = np.load(Path(__file__).with_name('bryly')/'mozdzek.npz'); MB = {k: {q: _z[f'{k}|{q}'] for q in 'vtna'} for k in {q.split('|')[0] for q in _z.files}}; PL_ID = {k: 'mz-'+k for k in RID}; WSZ_MZ = [*PL_ID.values(), 'mz-pole-konarow']; ROBAK = ['mz-'+k for k in PLACIKI_R]
PRZ_ID = ['mp-dno', 'mp-biel', *(f'mp-{w}-{k}' for w in ('ziarnista', 'drobinowa') for k in PLACIKI_R)]
def przekroj_robaka(O):
    """bryły przekroju pośrodkowego (lewa połowa, widziana od środka): drzewo życia, dwie warstwy kory pod nazwami płacików, dno szczelin"""
    Z = np.load(Path(__file__).with_name('bryly')/'mozdzek_przekroj.npz'); n_ = lambda v: np.tile([-1., 0, 0], (len(v), 1))
    for id in PRZ_ID:
        k = id[3:]
        if k+'|v' not in Z.files: continue
        v, t = Z[k+'|v'], Z[k+'|t']; pl, kol = ('drzewo życia', BIEL) if k == 'biel' else ('móżdżek', '#5E4038') if k == 'dno' else (pl_(RID[k.split('-', 1)[1]]), '#AD8071' if k.startswith('zia') else '#CBA698'); O.dolacz(pl, id, v, t, n=n_(v), mat='tkanka', strona='S', czesc=True); O.B[id].update(n=kol, barwa=kol, **({'cichy': 1} if k == 'dno' or k.startswith('zia') else {}))
def caly(z_konarami=False):
    """cała lewa połowa jako jedna siatka z zacienieniem: (v, t, n, a)"""
    V, T, N_, A, o = [], [], [], [], 0
    for k in [*PL_ID, *(['pole-konarow'] if z_konarami else [])]: b = MB[k]; V.append(np.asarray(b['v'], float)); N_.append(np.asarray(b['n'], float)); A.append(np.asarray(b['a'], float)); T.append(np.asarray(b['t'], int)+o); o += len(V[-1])
    return np.concatenate(V), np.concatenate(T), np.concatenate(N_), np.concatenate(A)
def pas(q, f, sz):
    """pas o połowie szerokości sz wokół f = 0 na siatce q = (v z zacienieniem, t, n)"""
    a = W.przytnij(q[0], q[1], f(q[0])+sz, q[2], 0.); return W.przytnij(a[0], a[1], sz-f(a[0]), a[2], 0.)
