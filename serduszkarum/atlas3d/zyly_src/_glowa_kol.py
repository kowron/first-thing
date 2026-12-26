"""kontrola po sklejeniu: żyły głowy × tętnice (właściwe strony), żyły × żyły, załamania; python3 _glowa_kol.py [próg mm]"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from zyly import *; from scipy.spatial import cKDTree
prog = float(sys.argv[1]) if len(sys.argv) > 1 else .4; reg = os.environ.get('REG', 'glowa'); W, uw = sklej(druk=False); ID = set(json.load(open(T3+'/przydzial_zyly.json'))[reg]); [print('UWAGA', u) for u in uw if u.split()[0] in ID]
rr = lambda r, n: np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r); X, Y, I = [], [], []
for c in json.load(open(T3+'/dane3d.json'))['e']:
    P = rowno(np.array(c['os'], float).reshape(-1, 3)/20, .8); X.append(P); Y.append(rr(np.array(c['r'])/50, len(P))); I += [c['i']]*len(P)
X, Y, I = np.vstack(X), np.concatenate(Y), np.array(I); K = [(cKDTree(X[m]), np.where(m)[0]) for m in (Y >= 2.4, Y < 2.4)]; wyn = {}
Q = [(c, rowno(c['P'], .8)) for c in W]
for c, P in Q:
    if c['reg'] != reg: continue
    r = rr(c['r'], len(P))
    for k, ix in K:
        d, j = k.query(P, k=8)
        for a in range(8):
            g = r+Y[ix[j[:, a]]]-d[:, a]; b = int(g.argmax()); n = I[ix[j[b, a]]]; q = (c['i'], c['s'], c['cz'], n)
            if g[b] > prog and g[b] > wyn.get(q, (0,))[0]: wyn[q] = (g[b], P[b].round(1).tolist(), r[b])
print('── z tętnicami', len(wyn)); [print(f"{v[0]:.1f} {k[0]} {k[1]}{k[2]} × {k[3]} przy {v[1]} (r {v[2]:.1f})") for k, v in sorted(wyn.items(), key=lambda a: -a[1][0])[:70]]
A = np.vstack([P for _, P in Q]); r = np.concatenate([rr(c['r'], len(P)) for c, P in Q]); J = np.concatenate([np.full(len(P), n) for n, (_, P) in enumerate(Q)]); m = A[:, 2] > 1300; A, r, J = A[m], r[m], J[m]
p = cKDTree(A).query_pairs(9., output_type='ndarray'); a, b = p[:, 0], p[:, 1]; m = J[a] != J[b]; a, b = a[m], b[m]; g = r[a]+r[b]-np.linalg.norm(A[a]-A[b], axis=1); m = g > prog; w = {}
kon = lambda n: Q[n][1][[0, -1]]
for x, y, h in zip(a[m], b[m], g[m]):
    n1, n2 = J[x], J[y]; c1, c2 = W[n1], W[n2]
    if reg not in (c1['reg'], c2['reg']) or (c1['s'] == 'P' and c2['s'] == 'P' and c1.get('lus') and c2.get('lus')): continue
    styk = False
    for n, z, u in ((n1, n2, x), (n2, n1, y)):                                          # koniec jednej na osi drugiej = połączenie
        for e in kon(n):
            if np.linalg.norm(Q[z][1]-e, axis=1).min() < .7 and np.linalg.norm(A[u]-e) < 3+2.5*max(r[x], r[y]): styk = True
    for e in kon(n1):
        for f in kon(n2):
            if np.linalg.norm(e-f) < 2 and np.linalg.norm(A[x]-e) < 5+2.5*max(r[x], r[y]): styk = True
    if styk: continue
    k = (min(n1, n2), max(n1, n2))
    if h > w.get(k, (0,))[0]: w[k] = (h, A[x])
print('── żyły między sobą', len(w)); [print(f"{h:.1f} {W[i]['i']} {W[i]['s']}{W[i]['cz']} × {W[j]['i']} {W[j]['s']}{W[j]['cz']} przy {q.round(1).tolist()}") for (i, j), (h, q) in sorted(w.items(), key=lambda q: -q[1][0])[:60]]
