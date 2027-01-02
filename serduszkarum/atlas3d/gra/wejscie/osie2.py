#!/usr/bin/env python3
"""gra/wejscie/osie2.json – jak osie.json (cały przewód), a do tego narządy rozdziału 16 dla wersji 2 gry: trafianie maskotką i lądowanie w ich wnętrzu. python3 -I gra/wejscie/osie2.py
Pola dodatkowe: b=1 narząd miąższowy (oś = kilka punktów środka bryły z atlasu, bez linii na ekranie), w=1 wąski przewód (wygrywa z narządem, przed którym leży), c=1 tylko dla karty narządu i powrotu z gry (nie trafia się w niego z ekranu)."""
import json, os, math
D = os.path.dirname(os.path.abspath(__file__)); T = os.path.dirname(D)+'/tory/'; W = json.load(open(D+'/osie.json', encoding='utf8')); tor = {}
for f in ('watroba', 'trzustka', 'slinianki'):
    for t in json.load(open(f'{T}tor_{f}.json', encoding='utf8'))['tory']: tor[t['id']] = t
def prob(P, R, krok):
    d = [0]
    for a, b in zip(P, P[1:]): d.append(d[-1]+math.dist(a, b))
    N = max(2, round(d[-1]/krok)); q = []; k = 0
    for j in range(N+1):
        s = d[-1]*j/N
        while k < len(d)-2 and d[k+1] < s: k += 1
        u = (s-d[k])/max(1e-9, d[k+1]-d[k]); q += [round(a+(b-a)*u, 1) for a, b in zip(P[k], P[k+1])]+[round(R[k]+(R[k+1]-R[k])*u, 1)]
    return q, round(d[-1])
for i, n, krok, pole in [('p-z-przewod-zolciowy', 'przewód żółciowy wspólny', 7, 'w'), ('p-z-przewod-watrobowy', 'przewód wątrobowy wspólny', 7, 'w'), ('p-z-przewod-pecherzykowy', 'przewód pęcherzykowy', 7, 'w'), ('p-pecherzyk-zolciowy', 'pęcherzyk żółciowy', 8, 'w'),
                         ('p-t-przewod-trzustkowy', 'przewód trzustkowy', 9, 'c'), ('p-t-przewod-dodatkowy', 'przewód trzustkowy dodatkowy', 6, 'c'), ('p-sl-przewod-przyuszniczy', 'przewód ślinianki przyusznej', 6, 'c'), ('p-sl-przewod-podszczekowy', 'przewód ślinianki podszczękowej', 6, 'c'), ('p-sl-przewod-podj-wiekszy', 'przewód podjęzykowy większy', 6, 'c')]:
    p, dl = prob(tor[i]['os'], tor[i]['r'], krok); W.append({'id': i, 'n': n, 'dl': dl, 'p': p, pole: 1})
# środki brył: przekroje wzdłuż osi x z siatek atlasu (cache/w2/osrodki.py; ślinianki: cache/pok_zb_slin.pkl); promień = połowa wysokości przekroju, najwyżej 34 mm
B = {'p-watroba': ('wątroba', [[-84, -114, 1106, 34], [-62, -122, 1112, 34], [-37, -130, 1119, 32], [-5, -147, 1124, 28], [26, -160, 1126, 24], [54, -178, 1118, 14]]), 'p-trzustka': ('trzustka', [[-44, -125, 1032, 17], [-24, -127, 1036, 17], [-3, -131, 1042, 14], [19, -126, 1053, 11], [40, -113, 1060, 10], [62, -103, 1067, 8]])}
for i, (n, q) in B.items(): W.append({'id': i, 'n': n, 'dl': 100, 'p': [x for c in q for x in c], 'b': 1})
for i, n, q in (('p-sl-przyuszna', 'ślinianka przyuszna', [[50, -96, 1488, 11], [47, -97, 1475, 9], [47, -97, 1456, 7]]), ('p-sl-podszczekowa', 'ślinianka podszczękowa', [[24, -132, 1446, 8], [27, -126, 1438, 9], [29, -119, 1431, 7]]), ('p-sl-podjezykowa', 'ślinianka podjęzykowa', [[8, -158, 1446, 4], [12, -151, 1448, 5], [17, -143, 1451, 4]])):
    for z in (1, -1): W.append({'id': i, 'n': n, 'dl': 30, 'p': [x for a, b, c, r in q for x in (a*z, b, c, r)], 'b': 1, **({'w': 1} if 'pod' in i else {})})
json.dump(W, open(D+'/osie2.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':')); print(len(W), 'pozycji', os.path.getsize(D+'/osie2.json')//1024, 'KB')
m = json.load(open(os.path.dirname(os.path.dirname(D))+'/mapa_pok.json', encoding='utf8')); I = set()
def ch(n): I.add(n['id']); [ch(c) for c in n.get('c', [])]
ch(m['drzewo']); print('brak w atlasie:', [t['id'] for t in W if t['id'] not in I])
