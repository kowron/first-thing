"""kontrola: zygzaki, wyjście poza skórę, przenikanie przez grube naczynia, prawdziwe wnikanie w kość (bez m. czworobocznego)"""
from klatka_nar import *
N = json.load(open(T3+'/tetnice/klatka.json'))['nacz']+json.load(open(T3+'/tetnice/kg.json'))['nacz']+json.load(open(T3+'/tetnice/glowa.json'))['nacz']
SK = Pow(['Skin'], lekko=60000); KO = Pow(['re:^(Left|Right) (first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth) rib$', 're:(thoracic|cervical) vertebra$', 're:^First lumbar vertebra', 're:costal cartilage$', 'Manubrium', 'Body of sternum', 'Xiphoid process', 're:^(Left|Right) (scapula|clavicle)$', 'Atlas', 'Axis', 'Cricoid cartilage', 'Thyroid cartilage', 'Trachea'], lekko=9000)
O = [(c['id'], c['str'], c['cz'], np.array(c['os']).reshape(-1, 3), np.array(c['r']), c) for c in N]
GR = [o for o in O if o[4].max() > 2.2]
for i, s, cz, P, r, c in O[:len(json.load(open(T3+'/tetnice/klatka.json'))['nacz'])]:
    Q = rowno(P, 3.); T = np.diff(Q, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; k = np.degrees(np.arccos(np.clip((T[1:]*T[:-1]).sum(1), -1, 1))); w = []
    if len(k) and k.max() > 42: w.append(f'zygzak {k.max():.0f}° przy {Q[int(k.argmax())+1].round()}')
    L = np.linalg.norm(P[-1]-P[0]); d = luk(P)[-1]
    if d > 2.2*L and d > 25: w.append(f'długość {d:.0f} przy odległości {L:.0f}')
    sk = SK.odleglosc(P[1::2]); 
    if sk.min() < .8: w.append(f'skóra: {sk.min():.1f} przy {P[1::2][int(sk.argmin())].round()}')
    if not c.get('w_kosci'):
        ko = KO.odleglosc(P[1:]); m = ko < -.4
        if m.any(): w.append(f'kość: {m.sum()} pkt, do {-ko.min():.1f} mm przy {P[1:][int(ko.argmin())].round()}')
    for j, s2, cz2, P2, r2, c2 in GR:
        if j == i or TT[i]['od'] == j or TT[j]['od'] == i or c['od'] == j or (s2 != 'S' and s2 != s and not (c2.get('lustro', True) and c2['str'] == 'L')) : continue
        A = P2*([-1, 1, 1] if s == 'P' and s2 == 'L' and c2.get('lustro', True) else [1, 1, 1]); D = np.linalg.norm(P[4:, None]-A[None], axis=2)
        if not len(D): continue
        g = D-r2[None]-r[4:, None]*.5; 
        if g.min() < -.4: a, b = np.unravel_index(g.argmin(), g.shape); w.append(f'przez {j} {s2}{cz2 or ""} {-g.min():.1f} mm przy {P[4+a].round()}')
    if w: print(i, s+str(cz or ''), '|', '; '.join(w))
