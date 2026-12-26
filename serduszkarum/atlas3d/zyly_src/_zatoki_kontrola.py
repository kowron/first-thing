"""po zapisie: czy `sklej` nie przesuwa początków (zły rodzic), powtórzone cz, końce „w powietrzu” – python3 _zatoki_kontrola.py [próg]"""
from zatoki_nar import *; import collections
N = json.load(open(T3+'/zyly/zatoki.json'))['nacz']; d = collections.Counter((c['id'], c['str'], c['cz']) for c in N); print('powtórzone:', [k for k, v in d.items() if v > 1]); prog = float(sys.argv[1]) if len(sys.argv) > 1 else .3
O = {(c['id'], c['str'], c['cz']): np.array(c['os'][:3]) for c in N}
for (i, s, c), p in list(O.items()):
    if s == 'L': O.setdefault((i, 'P', c), p*[-1, 1, 1])
W, uw = sklej(druk=False); [print('UWAGA', u) for u in uw if any(u.startswith(i+' ') for i in {c['id'] for c in N})]; z = []
for w in W:
    if w['reg'] == 'zatoki': q = np.linalg.norm(w['P'][0]-O[w['i'], w['s'], w['cz']]); z.append((q, w['i'], w['s'], w['cz'], w['od'] and (W[w['od'][0]]['i'], W[w['od'][0]]['s'], W[w['od'][0]]['cz'])))
z = [a for a in sorted(z, key=lambda a: -a[0]) if a[0] > prog]; print('przesunięte początki:', len(z)); [print(f'{a[0]:.1f}', *a[1:]) for a in z[:40]]
