#!/usr/bin/env python3
"""gra/wejscie/osie.json – osie światła całego przewodu w układzie atlasu (mm), rzadziej niż w gra/tory: do trafiania maskotką i świecenia przewodu. python3 -I gra/wejscie/osie.py"""
import json, os, math
D = os.path.dirname(os.path.abspath(__file__)); T = os.path.dirname(D)+'/tory/'
tor = {}
for f in ('tor_zoladek', 'tor_usta', 'tor_jelita'):       # później wczytane są nowsze (jelita: czcze i kręte)
    for t in json.load(open(T+f+'.json', encoding='utf8'))['tory']: tor.setdefault(t['id'], {})[f] = t
def w(i, f): return tor[i][f]
# id toru, plik, nazwa pod palcem, narząd w atlasie, krok (mm)
L = [('p-jama-ustna', 'tor_usta', 'jama ustna', 9), ('p-gardlo', 'tor_usta', 'gardło', 8), ('p-przelyk', 'tor_zoladek', 'przełyk', 12), ('p-zoladek', 'tor_zoladek', 'żołądek', 9), ('p-dwunastnica', 'tor_zoladek', 'dwunastnica', 8), ('p-jelito-czcze', 'tor_jelita', 'jelito czcze', 9), ('p-jelito-krete', 'tor_jelita', 'jelito kręte', 9), ('p-jelito-slepe', 'tor_jelita', 'jelito ślepe (kątnica)', 9), ('p-wyrostek-robaczkowy', 'tor_jelita', 'wyrostek robaczkowy', 7), ('p-okreznica-wstepujaca', 'tor_jelita', 'okrężnica wstępująca', 11), ('p-okreznica-poprzeczna', 'tor_jelita', 'okrężnica poprzeczna', 11), ('p-okreznica-zstepujaca', 'tor_jelita', 'okrężnica zstępująca', 11), ('p-okreznica-esowata', 'tor_jelita', 'okrężnica esowata (esica)', 10), ('p-odbytnica', 'tor_jelita', 'odbytnica', 7)]
W = []
for i, f, n, krok in L:
    t = w(i, f); P, R = t['os'], t['r']; d = [0]
    for a, b in zip(P, P[1:]): d.append(d[-1]+math.dist(a, b))
    N = max(2, round(d[-1]/krok)); q = []; k = 0
    for j in range(N+1):
        s = d[-1]*j/N
        while k < len(d)-2 and d[k+1] < s: k += 1
        u = (s-d[k])/max(1e-9, d[k+1]-d[k]); q.append([round(a+(b-a)*u, 1) for a, b in zip(P[k], P[k+1])]+[round(R[k]+(R[k+1]-R[k])*u, 1)])
    W.append(dict(id=i, n=n, dl=round(d[-1]), p=[x for c in q for x in c]))
json.dump(W, open(D+'/osie.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':')); print(len(W), 'torów', sum(len(t['p'])//4 for t in W), 'punktów', os.path.getsize(D+'/osie.json')//1024, 'KB')
m = json.load(open(os.path.dirname(os.path.dirname(D))+'/mapa_pok.json', encoding='utf8')); I = set()
def ch(n): I.add(n['id']); [ch(c) for c in n.get('c', [])]
ch(m['drzewo']); print('brak w atlasie:', [t['id'] for t in W if t['id'] not in I])
