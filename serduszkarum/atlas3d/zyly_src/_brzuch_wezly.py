"""kontrola węzłów: początki dalej niż 0,3 mm od rodzica"""
import json, numpy as np, os
N = json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../zyly/brzuch.json'))['nacz']; V = [(c, np.array(c['os']).reshape(-1, 3)) for c in N]; z = 0
def D(P, p): A, B = P[:-1], P[1:]; u = np.clip(((p-A)*(B-A)).sum(1)/np.maximum(((B-A)**2).sum(1), 1e-9), 0, 1); return np.linalg.norm(A+(B-A)*u[:, None]-p, axis=1).min()
for c, P in V:
    b = [(D(Q, P[0]), d['id'], d['cz']) for d, Q in V if d is not c and d['id'] == c['od'] and d.get('plec', c.get('plec')) == c.get('plec', d.get('plec')) and d['str'] in (c['str'], 'S')]
    if b and min(b)[0] > .3: z += 1; print(c['id'], c['str'], c['cz'], round(min(b)[0], 1), min(b)[1:])
print('niedoczepionych', z, 'egz.', len(N), 'punktów', sum(len(P) for _, P in V))
