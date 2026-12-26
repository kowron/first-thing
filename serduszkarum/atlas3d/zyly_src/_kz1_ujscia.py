"""kontrola Z1: (1) na którym obwodzie większej żyły uchodzi każda żyła, pod jakim kątem i na jakiej wysokości; python3 _kz1_ujscia.py u region [wzór]
(2) położenie żyły względem towarzyszącej tętnicy na całej długości: python3 _kz1_ujscia.py t region [wzór]   (właściwe strony, dane po sklejeniu)"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from zyly import *; from scipy.spatial import cKDTree; import re
tryb, reg = sys.argv[1:3]; wz = re.compile(sys.argv[3] if len(sys.argv) > 3 else '.'); W, uw = sklej(druk=False)
def opis(d, s):                                                                     # wektor → słowa (przód/tył, przyśr./bok, góra/dół), tylko składowe istotne
    d = d/max(np.linalg.norm(d), 1e-9); x = d[0]*(-1 if s == 'P' else 1); w = []
    for v, a, b in ((d[1], 'tył', 'przód'), (x if s != 'S' else d[0], 'bok' if s != 'S' else 'lewo', 'przyśr' if s != 'S' else 'prawo'), (d[2], 'góra', 'dół')):
        if abs(v) > .35: w.append((abs(v), a if v > 0 else b))
    return '+'.join(k for _, k in sorted(w, reverse=True))
if tryb == 'u':
    for n, c in enumerate(W):
        if c['reg'] != reg or not wz.search(c['i']) or (c['s'] == 'P' and c.get('lus')) or not c['od']: continue
        p = W[c['od'][0]]; Q = rowno(p['P'], 1.); P = rowno(c['P'], .7); T = cKDTree(Q); d, j = T.query(P); R = np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(p['r'])), p['r'])[j]
        k = next((i for i in range(len(P)) if d[i] > R[i]), len(P)-1); e = P[k]; v = e-Q[j[k]]; t = Q[min(len(Q)-1, j[0]+4)]-Q[max(0, j[0]-4)]; a = P[min(len(P)-1, k+6)]-P[max(0, k-1)]
        kat = np.degrees(np.arccos(np.clip(a@t/np.linalg.norm(a)/np.linalg.norm(t), -1, 1)))
        print(f"{c['i'][2:]} {c['s']}{c['cz']} → {p['i'][2:]} {p['s']}{p['cz']} @{c['od'][1]:.2f} obwód:{opis(v, c['s'])} wys z{e[2]:.0f} kąt z osią {kat:.0f}° r{c['r'][0]:.1f}/{np.interp(c['od'][1], np.linspace(0,1,len(p['r'])), p['r']):.1f}")
else:
    A = [c for c in json.load(open(T3+'/dane3d.json'))['e']]; A = [(c['i'], c['s'], c.get('cz', 0), rowno(np.array(c['os'], float).reshape(-1, 3)/20, 1.)) for c in A]
    for n, c in enumerate(W):
        if c['reg'] != reg or not wz.search(c['i']) or (c['s'] == 'P' and c.get('lus')): continue
        P = rowno(c['P'], 2.); b = None
        for i, s, cz, Q in A:                                                       # tętnica najbliższa na największej części długości
            d, j = cKDTree(Q).query(P); m = d < 14; 
            if m.sum() < max(4, .3*len(P)): continue
            w = np.median(d[m])/m.mean()
            if b is None or w < b[0]: b = (w, i, s, cz, Q, d, j, m)
        if b is None: print(f"{c['i'][2:]} {c['s']}{c['cz']}: bez tętnicy obok"); continue
        _, i, s, cz, Q, d, j, m = b; o = []
        for u in np.linspace(.05, .95, 6):
            k = int(u*(len(P)-1)); o.append(f"{'' if m[k] else '('}{opis(P[k]-Q[j[k]], c['s'])} {d[k]:.0f}{'' if m[k] else ')'}")
        print(f"{c['i'][2:]} {c['s']}{c['cz']} ‖ {i} {s}{cz} ({m.mean()*100:.0f}%): "+' | '.join(o))
