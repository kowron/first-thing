"""KONTROLA-2: przenikanie rur różnych naczyń (po sklejeniu), kąty między kolejnymi odcinkami, odległość od brył; python3 _k2_kol.py kg|klatka [próg]"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
from scipy.spatial import cKDTree
W_, u = sklej(druk=False); rg = sys.argv[1]; prog = float(sys.argv[2]) if len(sys.argv) > 2 else .5
Q, I, RR = [], [], []
for n, c in enumerate(W_):
    if c.get('lus'): continue
    P = rowno(c['P'], 1.); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(c['r'])), c['r']); Q.append(P); RR.append(r); I += [(n, k) for k in range(len(P))]
A = np.vstack(Q); r = np.concatenate(RR); I = np.array(I); T = cKDTree(A); wyn = {}
par = T.query_pairs(9., output_type='ndarray'); a, b = par[:, 0], par[:, 1]; m = I[a, 0] != I[b, 0]; a, b = a[m], b[m]; d = np.linalg.norm(A[a]-A[b], axis=1); g = r[a]+r[b]-d; m = g > prog; 
for x, y, h in zip(a[m], b[m], g[m]):
    n1, n2 = I[x, 0], I[y, 0]; c1, c2 = W_[n1], W_[n2]
    if c1['reg'] != rg and c2['reg'] != rg: continue
    if c1['od'] and c1['od'][0] == n2 and I[x, 1] < 4+3*c2['r'].max() or c2['od'] and c2['od'][0] == n1 and I[y, 1] < 4+3*c1['r'].max(): continue
    if c1['od'] and c2['od'] and c1['od'][0] == c2['od'][0] and max(I[x, 1], I[y, 1]) < 3+2*W_[c1['od'][0]]['r'].max(): continue
    k = (min(n1, n2), max(n1, n2))
    if k not in wyn or h > wyn[k][0]: wyn[k] = (h, A[x], min(r[x], r[y]), I[x, 1], I[y, 1])
for (n1, n2), (h, p, rm, i1, i2) in sorted(wyn.items(), key=lambda q: -q[1][0]/q[1][2]): c1, c2 = W_[n1], W_[n2]; print(f"{h:.1f} (mniejsze r {rm:.2f}) {c1['i']} {c1['s']}{c1['cz']} [{i1} mm] × {c2['i']} {c2['s']}{c2['cz']} [{i2} mm] przy {p.round(1)}")
