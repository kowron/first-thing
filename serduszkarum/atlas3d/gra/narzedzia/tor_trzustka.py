"""tor_trzustka.py → gra/tory/tor_trzustka.json i gra/tory/tor_slinianki.json: osie przewodów [mm atlasu] zgodnie z prądem wydzieliny, z pok/tor_watroba.json, pok/tor_zeby.json i dopływów z pok/watroba.json.
Świadome skrócenie (ślinianki): przewód zaczyna się dopiero w połowie drogi od gruczołu, a jego pierwsze 7 mm zwęża się tak, jak zwężają się przewody śródgruczołowe (w naturze kilkanaście kolejnych podziałów)."""
import json, os; import numpy as np
T3 = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); rd = lambda f: json.load(open(T3+'/pok/'+f)); W = {t['id']: t for t in rd('tor_watroba.json')['tory']}; Z = {t['id']: t for t in rd('tor_zeby.json')['tory']}; E = rd('watroba.json')['e']
dl = lambda P: np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; A = lambda t: (np.array(t['os'], float), np.array(t['r'], float))
def out(i, n, P, r, **k): return {'id': i, 'n': n, 'os': np.round(P, 2).tolist(), 'r': np.round(r, 3).tolist(), 'dl': round(float(dl(P)[-1]), 1), **k}
P, r = A(W['p-t-przewod-trzustkowy']); l = dl(P); Pd, rd_ = A(W['p-t-przewod-dodatkowy'])
# dopływy: gdzie dochodzą do przewodu głównego i z której strony (jodełka, pod kątem ostrym, z obu stron)
dop = []
for e in E:
    if e['i'] != 'p-t-doplywy': continue
    try: Q = np.array(e['os'], float).reshape(-1, 3)/20
    except Exception as x: continue
    a, b = Q[0], Q[-1]; da, db = np.linalg.norm(P-a, axis=1).min(), np.linalg.norm(P-b, axis=1).min(); k, d = (a, b) if da < db else (b, a); j = int(np.argmin(np.linalg.norm(P-k, axis=1))); v = d-k
    if min(da, db) > 5 or np.linalg.norm(v) < .5: continue
    dop.append({'mm': round(float(l[j]), 1), 'kier': (v/np.linalg.norm(v)).round(3).tolist(), 'dl': round(float(np.linalg.norm(v)), 1)})
dop.sort(key=lambda q: q['mm']); jd = int(np.argmin(np.linalg.norm(P-Pd[0], axis=1))); vd = Pd[2]-Pd[0]
json.dump({'opis': 'mm atlasu, kolejność zgodna z prądem soku (ogon → brodawka)', 'tory': [out('p-t-przewod-trzustkowy', 'przewód trzustkowy', P, r, doplywy=dop, dodatkowy={'mm': round(float(l[jd]), 1), 'kier': (vd/np.linalg.norm(vd)).round(3).tolist(), 'r': round(float(rd_[0]), 2)}), out('p-t-przewod-dodatkowy', 'przewód trzustkowy dodatkowy', Pd, rd_)]}, open(T3+'/gra/tory/tor_trzustka.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('dopływy', len(dop), [d['mm'] for d in dop], 'dodatkowy', l[jd])
def slin(i, n, od, r0, gl_):
    P, r = A(Z[i]); l = dl(P); L = l[-1]; s = np.linspace(od*L, L, max(8, int((1-od)*L/1.5))); Q = np.stack([np.interp(s, l, P[:, c]) for c in range(3)], 1); q = np.interp(s, l, r); d = s-s[0]; t = np.clip(d/gl_, 0, 1); t = t*t*(3-2*t); return out(i, n, Q, np.exp(np.log(r0)*(1-t)+np.log(np.maximum(q, .30))*t), punkty=[p for p in Z[i]['punkty'] if p['s'] == 1.0])
json.dump({'opis': 'mm atlasu, kolejność zgodna z prądem śliny (gruczoł → brodawka)', 'tory': [slin('p-sl-przewod-przyuszniczy', 'przewód ślinianki przyusznej', .56, .34, 7), slin('p-sl-przewod-podszczekowy', 'przewód ślinianki podszczękowej', .48, .34, 7), slin('p-sl-przewod-podj-wiekszy', 'przewód podjęzykowy większy', 0, .30, 4)]}, open(T3+'/gra/tory/tor_slinianki.json', 'w'), ensure_ascii=False, separators=(',', ':'))
for f in ('tor_trzustka', 'tor_slinianki'): print(f, [(t['id'], t['dl'], t['r'][0], t['r'][-1]) for t in json.load(open(T3+'/gra/tory/'+f+'.json'))['tory']])
