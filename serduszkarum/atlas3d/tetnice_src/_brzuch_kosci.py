"""rzetelna kontrola „w kości” (trimesh.contains na pełnych siatkach) i wierzchołków-rodziców: python3 _brzuch_kosci.py"""
import sys; sys.path.insert(0, __file__.rsplit('/', 2)[0]+'/lib')
from tetnice import *
import trimesh
N = json.load(open(T3+'/tetnice/brzuch.json'))['nacz']; M = [trimesh.Trimesh(*siatka(f), process=False) for w in ('lumbar vertebra$', 'thoracic vertebra$', 'hip bone', '^Sacrum', '(tenth|eleventh|twelfth|ninth) rib$') for f in pliki('re:'+w)]
for c in N:
    P = np.array(c['os']).reshape(-1, 3)
    if c.get('w_kosci'): continue
    for m in M:
        if (P.max(0) < m.bounds[0]).any() or (P.min(0) > m.bounds[1]).any(): continue
        w = m.contains(P)
        if w.any(): print(c['id'], c['str'], c['cz'], 'w kości', int(w.sum()), 'pkt', P[w][0].round())
W, uw = sklej(['aorta_', 'brzuch'], druk=False)
for n, c in enumerate(W):
    x, k = n, 0
    while W[x]['od'] and k < 40: x = W[x]['od'][0]; k += 1
    if k >= 40: print('PĘTLA', c['i'], c['s'], c['cz'])
    if c['od'] and c['r'][0] > np.interp(c['od'][1], np.linspace(0, 1, len(W[c['od'][0]]['r'])), W[c['od'][0]]['r'])*1.05: print('grubsza niż rodzic w tym miejscu', c['i'], c['s'], c['cz'], c['r'][0], W[c['od'][0]]['i'], W[c['od'][0]]['cz'])
print('id:', len({c['id'] for c in N}), 'egz.:', len(N), 'pkt:', sum(len(c['r']) for c in N))
