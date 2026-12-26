"""SWIAT-JELITA: gra/tory/tor_zoladek.json + pok/tor_grube.json → gra/tory/tor_jelita.json (jelito cienkie, grube, wyrostek; rzędy fałdów półksiężycowatych, miejsce zastawki)."""
import json, os, numpy as np
T3 = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); Z = {t['id']: t for t in json.load(open(T3+'/gra/tory/tor_zoladek.json'))['tory']}; G = {t['id']: t for t in json.load(open(T3+'/pok/tor_grube.json'))['tory']}
dl = lambda P: np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; o1 = lambda P: [[round(float(x), 2) for x in p] for p in P]; r1 = lambda r: [round(float(x), 2) for x in r]
def tor(i, n, P, r, **k): P = np.array(P, float); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r); return dict(id=i, n=n, os=o1(P), r=r1(r), dl=round(float(dl(P)[-1]), 1), **k)
D = Z['p-dwunastnica']; C, K = Z['p-jelito-czcze'], Z['p-jelito-krete']
# czcze zaczyna się dokładnie końcem dwunastnicy (zgięcie dwunastniczo-czcze); promień zbiega gładko
PC = [D['os'][-1]]+C['os'][2:]; rC = [D['r'][-1]]+C['r'][2:]
S, A = G['p-jelito-slepe'], G['p-okreznica-wstepujaca']; os_g = np.array(S['os']+A['os'][1:]); e = np.array(K['os'][-1]); i = int(np.argmin(np.linalg.norm(os_g-e, axis=1))); c = os_g[i]; R = (S['r']+A['r'][1:])[i]
d = c-e; d -= np.dot(d, (os_g[i+1]-os_g[i-1])/np.linalg.norm(os_g[i+1]-os_g[i-1]))*(os_g[i+1]-os_g[i-1])/np.linalg.norm(os_g[i+1]-os_g[i-1]); W = np.linalg.norm(d); d /= W; print('oś grube', c, 'r', R, 'odległość końca krętego od osi', W)
# koniec krętego dochodzi prostopadle do ściany okrężnicy i wchodzi brodawką 4 mm w światło
wej = c-d*(R-1.6); PK = K['os'][:-1]+[(e-d*2).tolist() if False else e.tolist()]+[(e+(wej-e)*t).tolist() for t in (.35, .7, 1.)]; rK = K['r']+[K['r'][-1]*.96, K['r'][-1]*.9, K['r'][-1]*.8]
# reszta dwunastnicy (od zgięcia dolnego, gdzie kończy się odcinek wzorcowy żołądka: od = 0,61)
sD = dl(np.array(D['os'])); sD = sD/sD[-1]; os61 = [np.interp(.61, sD, np.array(D['os'])[:, k]) for k in range(3)]; m = sD > .62; PD = [os61]+[p for p, j in zip(D['os'], m) if j]; rD = [float(np.interp(.61, sD, D['r']))]+[r for r, j in zip(D['r'], m) if j]
tory = [tor('p-dwunastnica-dalsza', 'dwunastnica od zgięcia dolnego', PD, rD, od=.61), tor('p-jelito-czcze', 'jelito czcze', PC, rC), tor('p-jelito-krete', 'jelito kręte', PK, rK)]
for t in ('p-jelito-slepe', 'p-okreznica-wstepujaca', 'p-okreznica-poprzeczna', 'p-okreznica-zstepujaca', 'p-okreznica-esowata', 'p-odbytnica'):
    q = G[t]; f = [p['s'] for p in q.get('punkty', []) if p['id'] == 'p-faldy-polksiezycowate']; rz = []
    for s in f:
        if not rz or s < rz[-1][-1]: rz.append([])
        rz[-1].append(s)
    tory.append(tor(t, q['n'], q['os'], q['r'], punkty=[p for p in q.get('punkty', []) if p['id'] != 'p-faldy-polksiezycowate'], **({'faldy': rz} if rz else {}))); print(t, tory[-1]['dl'], [len(x) for x in rz])
Y = G['p-wyrostek-robaczkowy']; tory.append(tor('p-wyrostek-robaczkowy', Y['n'], Y['os'], [1.9]*len(Y['os']), punkty=Y['punkty'], uwaga='światło w modelu 1 mm; w grze 1,9 mm (żywe światło ma kilka milimetrów)'))
json.dump(dict(v=1, zastawka=dict(x=[round(float(v), 2) for v in wej], os=[round(float(v), 4) for v in d], r=round(float(R), 2)), koniec_dwunastnicy=dict(os=D['os'][-6:], r=D['r'][-6:]), tory=tory), open(T3+'/gra/tory/tor_jelita.json', 'w'), ensure_ascii=False, separators=(',', ':')); print({t['id']: (t['dl'], len(t['os'])) for t in tory})
