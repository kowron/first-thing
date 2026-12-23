"""prawdziwe kolizje po sklejeniu: żyły regionu × tętnice (dane3d.json, właściwe strony) i żyły × żyły; python3 _kkol.py [próg mm] [region]"""
from klatka_nar_z import *
prog = float(sys.argv[1]) if len(sys.argv) > 1 else .5; reg = sys.argv[2] if len(sys.argv) > 2 else 'klatka'
W, uw = sklej(druk=False); [print('UWAGA', u) for u in uw if any(u.split()[0] == c['i'] for c in W if c['reg'] == reg)]
Q = [(c, rowno(c['P'], 1.)) for c in W]; wyn = []
for c, P in Q:
    if c['reg'] != reg or c.get('lus'): continue
    r = rr(c['r'], len(P)); z = {}
    for i, L in enumerate(TK.query_ball_point(P, r+13.5)):
        J = np.array(L, int)
        if not len(J): continue
        g = TR[J]+r[i]-np.linalg.norm(P[i]-TX[J], axis=1); k = int(g.argmax()); n = str(TI[J[k]])
        if g[k] > prog and g[k] > z.get(n, (0,))[0]: z[n] = (g[k], P[i], TR[J[k]], r[i])
    wyn += [(v[0], c['i'], c['s'], c['cz'], n, v[1], v[2], v[3]) for n, v in z.items()]
print('── z tętnicami'); [print(f"{a[0]:.1f} {a[1]} {a[2]}{a[3]} × {a[4]} przy {a[5].round().tolist()} (r tęt {a[6]:.1f}, żyły {a[7]:.1f})") for a in sorted(wyn, key=lambda a: -a[0])]
A = np.vstack([P for _, P in Q]); r = np.concatenate([rr(c['r'], len(P)) for c, P in Q]); I = np.concatenate([np.full(len(P), n) for n, (_, P) in enumerate(Q)]); K = np.concatenate([np.arange(len(P)) for _, P in Q])
p = cKDTree(A).query_pairs(12., output_type='ndarray'); a, b = p[:, 0], p[:, 1]; m = I[a] != I[b]; a, b = a[m], b[m]; g = r[a]+r[b]-np.linalg.norm(A[a]-A[b], axis=1); m = g > prog; w = {}
for x, y, h in zip(a[m], b[m], g[m]):
    n1, n2 = I[x], I[y]; c1, c2 = W[n1], W[n2]
    if reg not in (c1['reg'], c2['reg']) or c1.get('lus') and c2.get('lus'): continue
    if c1['od'] and c1['od'][0] == n2 and K[x] < 4+2.5*c2['r'].max() or c2['od'] and c2['od'][0] == n1 and K[y] < 4+2.5*c1['r'].max(): continue
    if c1['od'] and c2['od'] and c1['od'][0] == c2['od'][0] and max(K[x], K[y]) < 4+2*W[c1['od'][0]]['r'].max(): continue
    k = (min(n1, n2), max(n1, n2))
    if h > w.get(k, (0,))[0]: w[k] = (h, A[x], K[x], K[y])
print('── żyły między sobą'); [print(f"{h:.1f} {W[i]['i']} {W[i]['s']}{W[i]['cz']} × {W[j]['i']} {W[j]['s']}{W[j]['cz']} przy {q.round().tolist()} [{a_}/{b_} mm]") for (i, j), (h, q, a_, b_) in sorted(w.items(), key=lambda q: -q[1][0])]
