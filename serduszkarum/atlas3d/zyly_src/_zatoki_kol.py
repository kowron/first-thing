"""zderzenia żył regionu zatoki z tętnicami (po sklejeniu, wszystkie tętnice): python3 _zatoki_kol.py [próg]"""
from zatoki_nar import *; W, u = sklej(druk=False); prog = float(sys.argv[1]) if len(sys.argv) > 1 else .8; z = {}
for c in W:
    if c['reg'] != 'zatoki' or c.get('lus'): continue
    P = rowno(c['P'], 1.); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(c['r'])), c['r'])
    for p, q, L in zip(P, r, TK.query_ball_point(P, r+13)):
        if not L: continue
        L = np.array(L); g = TR[L]+q-np.linalg.norm(p-TX[L], axis=1); k = int(g.argmax()); key = (c['i'], c['s'], c['cz'], TI[L[k]])
        if g[k] > prog and g[k] > z.get(key, (0,))[0]: z[key] = (g[k], p.round().tolist())
for k, v in sorted(z.items(), key=lambda a: -a[1][0])[:60]: print(f'{v[0]:.1f}', *k, v[1])
print(len(z))
