"""Tory wnętrza dróg żółciowych i przewodów trzustki (GRA.md): osie światła zgodnie z drogą wydzieliny → pok/tor_watroba.json. Źródło: te same osie, z których powstają bryły. `python3 pok_src/wt_tor.py` (po pok_src/watroba.py)"""
import json, os, pickle, sys; import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
from wt_watroba import pecherzyk; from wt_pole import krzywa, dl
W2, W3, W4 = [pickle.load(open(T3+f'/cache/pok_wt_{n}.pkl', 'rb')) for n in (2, 3, 4)]; NZ = {}
def _w(q): NZ[q['id']] = q['n']; [_w(c) for c in q.get('c', [])]
[_w(q) for q in json.load(open(T3+'/pok_dane/watroba.json'))['drzewo']]; NZ.update({'p-brodawka-dwunastnicy-wieksza': 'brodawka dwunastnicy większa', 'p-brodawka-dwunastnicy-mniejsza': 'brodawka dwunastnicy mniejsza'})
def rura(W, i): e = next(e for e in W[1] if e['i'] == i and not e.get('cz')); return np.array(e['P'], float), np.array(e['r'], float)
def tor(i, P, r, laczy, punkty, krok=4., sciana=.85, wspak=False):
    if wspak: P, r = P[::-1], r[::-1]
    l = dl(P); n = max(3, int(round(l[-1]/krok))+1); s = np.linspace(0, l[-1], n); Q = np.stack([np.interp(s, l, P[:, c]) for c in range(3)], 1); return dict(id=i, n=NZ[i], os=np.round(Q, 1).tolist(), r=np.round(np.interp(s, l, r)*sciana, 2).tolist(), laczy=laczy, punkty=[dict(s=round(a, 3), id=b, n=NZ[b]) for a, b in punkty])
def ulamek(P, x): l = dl(P); return float(l[np.argmin(np.linalg.norm(P-x, axis=1))]/l[-1])
G = lambda W, i: np.array(W[0][i]['v'], float).mean(0)
WSP, rw = rura(W2, 'p-z-przewod-zolciowy'); us = lambda i: 1-ulamek(WSP, G(W2 if i in W2[0] else W4, i)); Pp, rp = pecherzyk(); Pp_ = krzywa(Pp, 1.); rp_ = np.interp(dl(Pp_), dl(Pp)*dl(Pp_)[-1]/dl(Pp)[-1], rp); TR, rt = rura(W3, 'p-t-przewod-trzustkowy'); DD, rd = rura(W3, 'p-t-przewod-dodatkowy')
A = [tor('p-z-galaz-prawa', *rura(W2, 'p-z-galaz-prawa'), ['p-z-wewnatrzwatrobowe', 'p-z-przewod-watrobowy'], [], 3.5, wspak=True), tor('p-z-galaz-lewa', *rura(W2, 'p-z-galaz-lewa'), ['p-z-wewnatrzwatrobowe', 'p-z-przewod-watrobowy'], [], wspak=True),
     tor('p-z-przewod-watrobowy', *rura(W2, 'p-z-przewod-watrobowy'), [['p-z-galaz-prawa', 'p-z-galaz-lewa'], 'p-z-przewod-zolciowy'], [], wspak=True),
     tor('p-pecherzyk-zolciowy', Pp_, rp_, [None, 'p-z-przewod-pecherzykowy'], [(ulamek(Pp_, G(W2, i)), i) for i in ('p-pz-dno', 'p-pz-trzon', 'p-pz-szyjka', 'p-pz-fald-szyjki')], sciana=.9),
     tor('p-z-przewod-pecherzykowy', *rura(W2, 'p-z-przewod-pecherzykowy'), ['p-pecherzyk-zolciowy', 'p-z-przewod-zolciowy'], [(.5, 'p-z-zastawka')], wspak=True),
     tor('p-z-przewod-zolciowy', WSP, rw, [['p-z-przewod-watrobowy', 'p-z-przewod-pecherzykowy'], 'p-dwunastnica'], sorted([(us(i), i) for i in ('p-z-cz-naddwunastnicza', 'p-z-cz-zadwunastnicza', 'p-z-faldy-podluzne', 'p-z-cz-trzustkowa', 'p-z-cz-srodscienna', 'p-z-zwieracz-oddiego', 'p-z-uchylek-vatera')])+[(1., 'p-brodawka-dwunastnicy-wieksza')], wspak=True),
     tor('p-t-przewod-trzustkowy', TR, rt, [None, 'p-dwunastnica'], sorted([(1-ulamek(TR, DD[0]), 'p-t-przewod-dodatkowy'), (1-ulamek(TR, G(W3, 'p-t-zwieracz')), 'p-t-zwieracz')])+[(1., 'p-brodawka-dwunastnicy-wieksza')], wspak=True),
     tor('p-t-przewod-dodatkowy', DD, rd, ['p-t-przewod-trzustkowy', 'p-dwunastnica'], [(1., 'p-brodawka-dwunastnicy-mniejsza')], 3.5)]
json.dump(dict(tory=A), open(T3+'/pok/tor_watroba.json', 'w'), ensure_ascii=False, separators=(',', ':'))
for a in A: print(a['id'], len(a['os']), a['os'][0], '→', a['os'][-1], 'r', a['r'][0], a['r'][-1], [(p['s'], p['id']) for p in a['punkty']])
K = {a['id']: a for a in A}; d = lambda a, b: round(float(np.linalg.norm(np.array(K[a]['os'][-1])-K[b]['os'][0])), 1); print('styki [mm]:', d('p-z-galaz-prawa', 'p-z-przewod-watrobowy'), d('p-z-galaz-lewa', 'p-z-przewod-watrobowy'), d('p-z-przewod-watrobowy', 'p-z-przewod-zolciowy'), d('p-pecherzyk-zolciowy', 'p-z-przewod-pecherzykowy'), d('p-z-przewod-pecherzykowy', 'p-z-przewod-zolciowy'))
