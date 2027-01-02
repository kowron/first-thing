"""kontrola po sklejeniu: żyły regionów miednica/kd × tętnice i między sobą, skóra; python3 _mk_kol.py [próg mm] [region]"""
from mk_nar_z import *
prog = float(sys.argv[1]) if len(sys.argv) > 1 else .5; reg = sys.argv[2] if len(sys.argv) > 2 else 'kd'
W, uw = sklej(druk=False); [print('UWAGA', u) for u in uw if any(u.split()[0] == c['i'] for c in W if c['reg'] == reg)]
Q = [(c, rowno(c['P'], 1.)) for c in W]; wyn = []
for c, P in Q:
    if c['reg'] != reg or c.get('lus'): continue
    r = rr(c['r'], len(P)); z = {}; pl = KPL[c['k'].get('plec')]
    for i, L in enumerate(TK.query_ball_point(P, r+13.5)):
        J = np.array(L, int); J = J[TPL[J]*pl != 2] if len(J) else J
        if not len(J): continue
        g = TR[J]+r[i]-np.linalg.norm(P[i]-TX[J], axis=1); k = int(g.argmax()); n = str(TI[J[k]])
        if g[k] > prog and g[k] > z.get(n, (0,))[0]: z[n] = (g[k], P[i], TR[J[k]], r[i])
    wyn += [(v[0], c['i'], c['s'], c['cz'], n, v[1], v[2], v[3]) for n, v in z.items()]
print('── z tętnicami', len(wyn)); [print(f"{a[0]:.1f} {a[1]} {a[2]}{a[3]} × {a[4]} przy {a[5].round().tolist()} (t {a[6]:.1f}, ż {a[7]:.1f})") for a in sorted(wyn, key=lambda a: -a[0])[:45]]
A = np.vstack([P for _, P in Q]); r = np.concatenate([rr(c['r'], len(P)) for c, P in Q]); I = np.concatenate([np.full(len(P), n) for n, (_, P) in enumerate(Q)]); K = np.concatenate([np.arange(len(P)) for _, P in Q]); KK_ = np.concatenate([np.arange(len(P))[::-1] for _, P in Q])
p = cKDTree(A).query_pairs(11., output_type='ndarray'); a, b = p[:, 0], p[:, 1]; m = I[a] != I[b]; a, b = a[m], b[m]; g = r[a]+r[b]-np.linalg.norm(A[a]-A[b], axis=1); m = g > prog; w = {}
for x, y, h in zip(a[m], b[m], g[m]):
    n1, n2 = I[x], I[y]; c1, c2 = W[n1], W[n2]
    if reg not in (c1['reg'], c2['reg']) or c1.get('lus') and c2.get('lus') or c1['i'] == c2['i'] and 'splot' in c1['i'] or {c1['k'].get('plec'), c2['k'].get('plec')} == {'m', 'k'}: continue
    if min(K[x], KK_[x]) < 4+2.5*c2['r'].max() or min(K[y], KK_[y]) < 4+2.5*c1['r'].max(): continue
    k = (min(n1, n2), max(n1, n2))
    if h > w.get(k, (0,))[0]: w[k] = (h, A[x], K[x], K[y])
print('── żyły między sobą', len(w)); [print(f"{h:.1f} {W[i]['i']} {W[i]['s']}{W[i]['cz']} × {W[j]['i']} {W[j]['s']}{W[j]['cz']} przy {q.round().tolist()} [{a_}/{b_} mm]") for (i, j), (h, q, a_, b_) in sorted(w.items(), key=lambda q: -q[1][0])[:35]]
S = skora_(); B = S.m.bounds; print('── skóra (głębokość ściany < 0,3 mm)')
for c, P in Q:
    if c['reg'] != reg or c['s'] != 'L' or c['i'] in ('z-grzbietowe-powierzchowne-pracia', 'z-grzbietowa-pracia', 'z-mosznowe-tylne', 'z-dzwigacza-jadra'): continue
    q, d, n = skora(P); g = d-rr(c['r'], len(P)); g = np.where(abs(d) > 25, 9, g); i = int(g.argmin())
    if g[i] < .3: print(f"{c['i']} {c['cz']} {g[i]:.1f} przy {P[i].round().tolist()} ({(g < .3).mean()*100:.0f}%)")
