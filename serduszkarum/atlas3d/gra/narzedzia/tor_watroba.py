"""tor_watroba.py → gra/tory/tor_watroba.json: osie dróg żółciowych [mm atlasu] zgodnie z prądem żółci (wątroba → brodawka), z pok/tor_watroba.json i gałęzi śródwątrobowych z pok/watroba.json.
Świadome skrócenie: od gałęzi prawej do przewodu międzypłacikowego jest w modelu 20 mm (światło zwęża się od 1,2 do 0,11 mm); w naturze to kilkanaście kolejnych podziałów."""
import json, os; import numpy as np
T3 = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); tw = {t['id']: t for t in json.load(open(T3+'/pok/tor_watroba.json'))['tory']}; D = json.load(open(T3+'/pok/watroba.json'))['e']
dl = lambda P: np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; A = lambda i: (np.array(tw[i]['os'], float), np.array(tw[i]['r'], float))
galezie = [(np.array(e['os'], float).reshape(-1, 3)/20, np.array(e['r'], float)/80) for e in D if e['i'] == 'p-z-wewnatrzwatrobowe']; prom = lambda e: e
# gałąź, która odchodzi od gałęzi prawej blisko jej końca i biegnie w głąb płata prawego
P, r = next(g for g in galezie if np.linalg.norm(g[0][0]-[-29.4, -146.3, 1107]) < .3); l = dl(P); DL = 20.; s = np.arange(0, DL+.01, 1.25); W = np.stack([np.interp(s, l, P[:, c]) for c in range(3)], 1)
rw = np.interp(s, [0, 5, 11, 16, 20], [1.22, .95, .55, .25, .112])
GP, gr = A('p-z-galaz-prawa'); j = int(np.argmin(np.linalg.norm(GP-W[0], axis=1))); pr = np.vstack([W[::-1], GP[j+1:]]); rp = np.r_[rw[::-1], gr[j+1:]]
wat, rwat = A('p-z-przewod-watrobowy'); zol, rz = A('p-z-przewod-zolciowy'); rz = rz.copy(); rz[-3:] = [1.75, 1.95, 1.25]     # bańka i ujście
pe, rpe = A('p-pecherzyk-zolciowy'); pp, rpp = A('p-z-przewod-pecherzykowy'); tr, rt = A('p-t-przewod-trzustkowy'); le, rl = A('p-z-galaz-lewa')
# odnogi widoczne po drodze: punkty, w których od naszej gałęzi odchodzą następne
od = []
for Q, q in galezie:
    d = np.linalg.norm(W-Q[0], axis=1)
    if np.linalg.norm(Q[0]-W[0]) > 3 and d.min() < 2.2 and len(Q) > 3: k = Q[min(3, len(Q)-1)]-Q[0]; od.append({'x': Q[0].round(2).tolist(), 'kier': (k/np.linalg.norm(k)).round(3).tolist(), 'r': round(float(q[0]), 2)})
Z = lambda i, n, P, r, **k: {'id': i, 'n': n, 'os': np.round(P, 2).tolist(), 'r': np.round(r, 3).tolist(), 'dl': round(float(dl(P)[-1]), 1), **k}
out = {'opis': 'mm atlasu, kolejność zgodna z prądem żółci', 'tory': [Z('p-z-wewnatrzwatrobowe', 'przewody żółciowe wewnątrzwątrobowe i gałąź prawa', pr, rp, odnogi=od), Z('p-z-przewod-watrobowy', 'przewód wątrobowy wspólny', wat, rwat), Z('p-z-przewod-zolciowy', 'przewód żółciowy wspólny', zol, rz, punkty=tw['p-z-przewod-zolciowy']['punkty']),
  Z('p-pecherzyk-zolciowy', 'pęcherzyk żółciowy', pe, rpe, punkty=tw['p-pecherzyk-zolciowy']['punkty']), Z('p-z-przewod-pecherzykowy', 'przewód pęcherzykowy', pp, rpp), Z('p-z-galaz-lewa', 'przewód wątrobowy lewy', le[::-1][:6], rl[::-1][:6]), Z('p-t-przewod-trzustkowy', 'przewód trzustkowy – ostatni odcinek', tr[-6:], rt[-6:])]}
json.dump(out, open(T3+'/gra/tory/tor_watroba.json', 'w'), ensure_ascii=False, separators=(',', ':')); print([(t['id'], t['dl'], t['r'][0], t['r'][-1]) for t in out['tory']], 'odnogi', od)
