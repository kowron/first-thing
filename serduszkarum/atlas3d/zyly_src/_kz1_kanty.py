"""kontrola Z2: najostrzejsze załamania osi (kąt na odcinku ok. 3 promieni) i skoki promienia; python3 _kz2_kanty.py [próg stopni]"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from zyly import *
W, uw = sklej(druk=False); pr = float(sys.argv[1]) if len(sys.argv) > 1 else 55; w = []
for c in W:
    if c['reg'] not in ('brzuch', 'klatka', 'miednica', 'kd') or (c['s'] == 'P' and c.get('lus')): continue
    r = float(np.max(c['r'])); k = max(.9, r*1.1); P = rowno(c['P'], k)
    if len(P) < 5: continue
    v = np.diff(P, axis=0); v /= np.maximum(np.linalg.norm(v, axis=1), 1e-9)[:, None]; a = np.degrees(np.arccos(np.clip((v[1:]*v[:-1]).sum(1), -1, 1))); j = int(a.argmax())
    if a[j] > pr: w.append((a[j], c['i'], c['s'], c['cz'], r, P[j+1].round().astype(int).tolist()))
for x in sorted(w, reverse=True): print(f'{x[0]:.0f}° {x[1]} {x[2]}{x[3]} r{x[4]:.1f} {x[5]}')
