"""kontrola kd: prawdziwe kości (klasy.json liczy m. piszczelowe i strzałkowe jako kości), skóra, styki zespoleń, załamania"""
from kd_nar import *
KO = Pow(['re:^Left (hip bone|femur|tibia|fibula|patella)$', *STEP, *SRO, *CZL]); N = json.load(open(T3+'/tetnice/kd.json'))['nacz']
O = {(c['id'], c['cz']): (np.array(c['os']).reshape(-1, 3), np.array(c['r']), c) for c in N}
for k, (P, r, c) in O.items():
    if c.get('w_kosci'): continue
    d = KO.odleglosc(P); m = d < -.2; s = d-r; t = s < -1.2
    if m.any(): print('KOŚĆ', *k, f'{m.mean()*100:.0f}% najgłębiej {-d.min():.1f} przy', P[d.argmin()].round(1), 'wlz', np.round(dst(P[d.argmin()]), 1) if P[d.argmin()][2] < 30 else '')
    elif t.mean() > .25 and r[0] > 1: print('  styka', *k, f'{t.mean()*100:.0f}% wchodzi ścianą do {-s.min():.1f}')
A = np.vstack([v[0] for v in O.values()]); K = [k for k, v in O.items() for _ in v[0]]
k = np.repeat([[0, -1., .01], [0, 1., .01], [1., 0, .01]], len(A), 0); _, ir, _ = SKORA.m.ray.intersects_location(np.vstack([A]*3), k); n = np.bincount(ir, minlength=3*len(A)).reshape(3, -1); il = n.min(0); zle = {}
for i in np.where(il == 0)[0]: zle.setdefault(K[i], []).append(A[i].round().tolist())
for q, v in zle.items(): print('POZA SKÓRĄ', *q, len(v), v[len(v)//2])
_, d, _ = SKORA.najblizej(A); w = {}
for i in np.where(d < .7)[0]: w.setdefault(K[i], []).append(round(float(d[i]), 1))
print('tuż pod skórą (<0,7):', {f'{a}{b or ""}': (len(v), min(v)) for (a, b), v in w.items()})
def odl(a, b): return float(np.linalg.norm(O[b][0]-O[a][0][-1], axis=1).min())
for a, b in [(('t-kostkowa-przednia-boczna', 0), ('g-przeszywajaca', 0)), (('g-kostki-bocznej', 0), ('g-przeszywajaca', 0)), (('t-kostkowa-przednia-przysrodkowa', 0), ('g-kostki-przysrodkowej', 0)), (('g-laczaca', 0), ('t-piszczelowa-tylna', 0)), (('t-boczna-stepu', 0), ('t-lukowata', 0)), (('g-podeszwowa-gleboka', 0), ('luk-podeszwowy', 0)), (('t-gorna-przysrodkowa-kolana', 1), ('t-gorna-boczna-kolana', 1)), (('t-dolna-przysrodkowa-kolana', 1), ('t-dolna-boczna-kolana', 1)), (('t-zstepujaca-kolana', 0), ('t-gorna-przysrodkowa-kolana', 1)), (('t-okalajaca-udo-boczna', 0), ('t-gorna-boczna-kolana', 0)), (('tt-przeszywajace', 31), ('t-gorna-boczna-kolana', 0)), (('t-strzalkowa--gg-pietowe', 3), ('t-piszczelowa-tylna--gg-pietowe', 3)), (('t-okalajaca-udo-boczna', 2), ('t-okalajaca-udo-przysrodkowa', 2)), (('tt-przeszywajace', 11), ('t-okalajaca-udo-przysrodkowa', 2)), (('g-zatoki-stepu', 0), ('t-piszczelowa-tylna', 0)), (('t-podeszwowa-przysrodkowa--g-gleboka', 1), ('tt-podeszwowe-srodstopia', 1))]: print('styk %.1f' % odl(a, b), a, b)
