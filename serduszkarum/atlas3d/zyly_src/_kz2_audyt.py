"""kontrola Z2: dla każdej żyły regionu – początek, koniec, promienie, rodzic i co leży na obu końcach (odległość do osi innych żył); python3 _kz2_audyt.py region [regex]"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from zyly import *; from scipy.spatial import cKDTree; import re
reg = sys.argv[1]; wz = re.compile(sys.argv[2] if len(sys.argv) > 2 else '.'); W, uw = sklej(druk=False)
Q = [rowno(c['P'], .7) for c in W]; X = np.vstack(Q); J = np.concatenate([np.full(len(P), n) for n, P in enumerate(Q)]); T = cKDTree(X)
def przy(e, n, mm=1.0):
    w = {}
    for k in T.query_ball_point(e, mm):
        c = W[J[k]]
        if J[k] == n: continue
        q = c['i'].replace('z-', '', 1)+('' if c['s'] == 'L' else c['s'])+(str(c['cz']) if c['cz'] else ''); d = np.linalg.norm(X[k]-e)
        if d < w.get(q, 9): w[q] = d
    return ' '.join(f'{k}' for k, d in sorted(w.items(), key=lambda a: a[1])[:4]) or '—'
if __name__ == '__main__':
    for n, c in enumerate(W):
        if c['reg'] != reg or not wz.search(c['i']) or (c['s'] == 'P' and c.get('lus')): continue
        P = c['P']; L = np.linalg.norm(np.diff(P, axis=0), axis=1).sum(); r = np.array(c['r'])
        print(f"{c['i'][2:]} {c['s']}{c['cz']} L{L:.0f} r{r[0]:.1f}-{r[-1]:.1f} {P[0].round().astype(int).tolist()}→{P[-1].round().astype(int).tolist()} pocz:[{przy(P[0], n)}] kon:[{przy(P[-1], n)}]")
