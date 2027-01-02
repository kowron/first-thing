"""kontrola miednicy: prawdziwe kości, przenikanie się naczyń (także z kd i brzuch), skóra, styki z sąsiadami"""
import sys; sys.path.insert(0, __file__.rsplit('/', 2)[0]+'/lib')
from tetnice import *
from scipy.spatial import cKDTree
KO = {n: Pow(w) for n, w in dict(miednica=['Left hip bone'], krzyz=['Sacrum'], L=['re:^(Fourth|Fifth) lumbar vertebra$'], udo=['Left femur']).items()}
def wcz(f): return [(c['id'], c['cz'], c['str'], c.get('plec'), rowno(np.array(c['os']).reshape(-1, 3), .8), c['r'], c) for c in json.load(open(f'{T3}/tetnice/{f}.json'))['nacz']]
N = wcz('miednica')
for i, z, s, p, P, r, c in N:
    if c.get('w_kosci') or s == 'P': continue
    for n, K in KO.items():
        if (P.min(0) > K.m.bounds[1]+1).any() or (P.max(0) < K.m.bounds[0]-1).any(): continue
        d = K.odleglosc(P); m = d < -.2
        if m.any(): print('KOŚĆ', i, z, p or '', n, f'{m.mean()*100:.0f}% do {-d.min():.1f} przy', P[d.argmin()].round(1).tolist())
        elif (d-np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r)).min() < -1: print('  ścianą w kość', i, z, n, round(float(d.min()), 1), P[d.argmin()].round(1).tolist())
def rr(r, n): return np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r)
W = [w for w in N if w[2] != 'P']+[(i, z, s, p, P, r, c) for f in ('kd', 'brzuch') for i, z, s, p, P, r, c in wcz(f) if s != 'P' and (P.min(0) < [130, 0, 960]).all() and P[:, 2].max() > 690]
T = [cKDTree(w[4]) for w in W]; R_ = [rr(w[5], len(w[4])) for w in W]; ile = len([w for w in N if w[2] != 'P']); w_ = []
for a in range(ile):
    for b in range(a+1, len(W)):
        A, B = W[a], W[b]
        if A[3] and B[3] and A[3] != B[3]: continue
        d, j = T[b].query(A[4]); e = d-R_[a]-R_[b][j]
        styk = [np.linalg.norm(A[4]-B[4][0], axis=1).min() < 1.2, np.linalg.norm(B[4]-A[4][0], axis=1).min() < 1.2, np.linalg.norm(A[4]-B[4][-1], axis=1).min() < 1.2, np.linalg.norm(B[4]-A[4][-1], axis=1).min() < 1.2]
        m = np.ones(len(d), bool); q = np.arange(len(d)); pr = lambda P, x: np.linalg.norm(P-x, axis=1) > 5.5
        for s_, x in zip(styk, (B[4][0], A[4][0], B[4][-1], A[4][-1])):
            if s_: m &= pr(A[4], x)
        if m.any() and e[m].min() < -.25: k = np.where(m)[0][e[m].argmin()]; w_.append((e[k], A[0], A[1], B[0], B[1], A[3] or B[3] or '', A[4][k].round().tolist()))
for x in sorted(w_, key=lambda x: x[0])[:45]: print('przenikanie %.1f' % x[0], *x[1:])
if len(sys.argv) > 1:
    SK = Pow('Skin'); 
    for i, z, s, p, P, r, c in N:
        if s != 'P' and P[:, 2].min() < 790:
            _, d, _ = SK.najblizej(P[::3]); d.min() < 1 and print('skóra blisko', i, z, p, round(float(d.min()), 1), P[::3][d.argmin()].round().tolist())
