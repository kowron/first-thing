#!/usr/bin/env python3
"""gra/panel/mapa16.json: osie przewodów rozdziału 16 (rzadziej, z ułamkiem długości) i obrysy narządów na mapę gry (rzut od przodu x, −z z brył atlasu; policzone w cache/w2/sylwetki.py). python3 -I gra/narzedzia/mapa16.py"""
import json, math, os
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T3 = os.path.dirname(D); tor = {}
for f in ('watroba', 'trzustka', 'slinianki'):   # trzustka po wątrobie: ma cały przewód trzustkowy
    for t in json.load(open(f'{D}/tory/tor_{f}.json'))['tory']: tor[t['id']] = t
W = {}
for i, t in tor.items():
    P = t['os']; d = [0]
    for a, b in zip(P, P[1:]): d.append(d[-1]+math.dist(a, b))
    n = max(3, min(18, round(d[-1]/6))); q = []; k = 0
    for j in range(n+1):
        s = d[-1]*j/n
        while k < len(d)-2 and d[k+1] < s: k += 1
        u = (s-d[k])/max(1e-9, d[k+1]-d[k]); q.append([round(a+(b-a)*u, 1) for a, b in zip(P[k], P[k+1])]+[round(j/n, 3)])
    W[i] = q
S = json.load(open(T3+'/cache/w2/sylwetki.json')); kolo = lambda x, y, r, n=9, ry=None, o=0: [[round(x+r*math.cos(2*math.pi*(i+o)/n), 1), round(y+(ry or r)*math.sin(2*math.pi*(i+o)/n), 1)] for i in range(n)]
x, _, z, _ = W['p-sl-przewod-przyuszniczy'][0]
O = {k: [v] for k, v in S.items()}; O['przyuszna'] = [[[x+dx, -z+dy] for dx, dy in ((-3, -9), (4, -17), (12, -19), (17, -12), (17, 2), (14, 16), (10, 27), (4, 29), (0, 20), (-1, 8))]]
O['wyspy'] = [kolo(a, b, 4.2) for a, b in ((60, -1062), (44, -1058), (27, -1050), (5, -1043), (-20, -1042), (-36, -1030))]
O['hepatocyt'] = [kolo(-82+13.2*a+6.6*(b % 2), -1118+11.4*b, 7.0, 6, None, .5) for b in range(3) for a in range(3)]
O['hepatocyt'] = [[[round(p[0], 1), round(p[1], 1)] for p in q] for q in O['hepatocyt']]; O['przyuszna'] = [[[round(a, 1), round(b, 1)] for a, b in O['przyuszna'][0]]]
json.dump({'tory': W, 'obrysy': O}, open(D+'/panel/mapa16.json', 'w'), separators=(',', ':')); print({k: len(v) for k, v in W.items()}, os.path.getsize(D+'/panel/mapa16.json'), 'B')
