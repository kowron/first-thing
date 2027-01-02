"""żyły głowy wystające poza zewnętrzną powierzchnię skóry (właściwa strona) – wypisuje id i ile mm"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from zyly import *
W, _ = sklej(['glowa', 'klatka', 'zatoki'], druk=False); S = Pow('Skin'); out = {}
for c in W:
    if c['reg'] != 'glowa': continue
    for p, r in list(zip(c['P'], c['r']))[::3]:
        if p[2] < 1335: continue
        o = np.array([0, -72, 1545.]) if p[2] > 1540 else np.array([0, -105 if p[2] > 1440 else -85, p[2]]); u = p-o; L = np.linalg.norm(u); h = S.promien(o, u); 
        if not len(h): continue
        d = L+r-np.linalg.norm(h-o, axis=1).max()
        if d > out.get((c['i'], c['s'], c['cz']), (0,))[0]: out[c['i'], c['s'], c['cz']] = (round(float(d), 1), p.round().tolist())
for k, v in sorted(out.items(), key=lambda a: -a[1][0]): print(*k, *v)
