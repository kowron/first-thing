"""zderzenia żył brzucha z tętnicami (z prawdziwym lustrem) i żył między sobą: python3 _brzuch_kolizje.py [próg mm]"""
import sys, os, json; TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU+'/../lib')
from zyly import *; from scipy.ndimage import gaussian_filter1d as gf
A = lambda *a: np.array(a, float); OS = {}; exec(open(TU+'/_brzuch_narz.py').read()); prog = float(sys.argv[1]) if len(sys.argv) > 1 else .8
X, Q, I = [], [], []
for i, s, cz, P, r in wszystkie_tetnice(): G = rowno(P, .8); X.append(G); Q.append(np.interp(np.linspace(0, 1, len(G)), np.linspace(0, 1, len(r)), r)); I += [f'{i} {s}{cz}']*len(G)
X, Q = np.vstack(X), np.concatenate(Q); K = cKDTree(X); N = json.load(open(T3+'/zyly/brzuch.json'))['nacz']; Z = {}
for c in N:
    P = np.array(c['os']).reshape(-1, 3); G = rowno(P, 1.); r = np.interp(np.linspace(0, 1, len(G)), np.linspace(0, 1, len(c['r'])), c['r'])
    for p, q, L in zip(G, r, K.query_ball_point(G, r+10)):
        for j in L:
            g = q+Q[j]-np.linalg.norm(p-X[j])
            if g > prog and g > Z.get((c['id'], c['str'], c['cz'], I[j]), (0,))[0]: Z[c['id'], c['str'], c['cz'], I[j]] = (round(float(g), 1), p.round(1).tolist(), X[j].round(1).tolist(), round(float(q), 1), round(float(Q[j]), 1))
for k, v in sorted(Z.items(), key=lambda a: -a[1][0])[:int(sys.argv[2]) if len(sys.argv) > 2 else 60]: print(*k, *v)
print('zderzeń z tętnicami >', prog, 'mm:', len(Z))
