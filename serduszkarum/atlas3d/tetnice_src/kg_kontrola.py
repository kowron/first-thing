"""kontrola kg: czy osie leżą pod skórą, styki zespoleń łokcia i ręki"""
from kg_nar import *
SK = S('Skin'); N = [c for c in json.load(open(T3+'/tetnice/kg.json'))['nacz']]; O = {(c['id'], c['cz'], c['str']): np.array(c['os']).reshape(-1, 3) for c in N}
P = np.vstack(list(O.values())); K = [k for k, v in O.items() for _ in v]
k = np.repeat([[0, -1., 0], [0, 1., 0], [1., 0, .01]], len(P), 0); _, ir, _ = SK.m.ray.intersects_location(np.vstack([P]*3), k); il = np.bincount(ir, minlength=3*len(P)).reshape(3, -1).min(0)
zle = {}
for i in np.where(il == 0)[0]: zle.setdefault(K[i], []).append(P[i].round().tolist())
print('poza skórą:', {k: (len(v), v[0]) for k, v in zle.items()} or 'nic')
def odl(a, ca, b, cb): A, B_ = O[(a, ca, 'L')], O[(b, cb, 'L')]; return np.linalg.norm(A[-1]-B_, axis=1).min().round(1)
for a in [('t-poboczna-promieniowa', 1, 't-wsteczna-promieniowa', 0), ('t-poboczna-promieniowa', 0, 't-wsteczna-promieniowa', 1), ('t-poboczna-lokciowa-dolna', 0, 't-wsteczna-lokciowa', 1), ('t-poboczna-lokciowa-gorna', 0, 't-wsteczna-lokciowa', 0), ('t-poboczna-srodkowa', 0, 't-miedzykostna-wsteczna', 0), ('t-poboczna-lokciowa-dolna', 1, 't-poboczna-srodkowa', 0), ('g-dloniowa-powierzchowna', 0, 'luk-dloniowy-powierzchowny', 0), ('g-dloniowa-gleboka', 0, 'luk-dloniowy-gleboki', 0), ('t-okalajaca-ramie-przednia', 1, 't-okalajaca-ramie-tylna', 0), ('tt-dloniowe-srodrecza', 1, 'tt-dloniowe-wspolne-palcow', 1), ('luk-dloniowy-gleboki--gg-przeszywajace', 2, 'tt-grzbietowe-srodrecza', 2), ('t-miedzykostna-tylna', 0, 't-lokciowa--g-grzbietowa-nadgarstka', 0), ('t-miedzykostna-przednia', 0, 't-promieniowa--g-grzbietowa-nadgarstka', 0)]: print('styk', a, odl(*a), 'mm')
