"""kontrola żył skórnych regionu kg: głębokość osi pod zewnętrzną skórą i prześwit nad żyłą; ostrzega, gdy żyła wystaje; oraz styki końców łączących"""
from kg_nar_z import *
D = json.load(open(T3+'/zyly/kg.json'))['nacz']; SKOR = 'z-odpromieniowa z-odpromieniowa-dodatkowa z-posrodkowa-odpromieniowa z-odpromieniowa-kciuka z-luk-grzbietowy-srodrecza z-grzbietowe-srodrecza z-miedzyglowowe-reki z-splot-otoczki z-piersiowo-nabrzuszne z-odlokciowa z-posrodkowa-lokcia z-posrodkowa-przedramienia z-posrodkowa-odlokciowa z-odlokciowa-tylna-przedramienia z-odlokciowa-palca-malego'.split()
for i in SKOR:
    G, W = [], []
    for c in D:
        if c['id'] != i: continue
        P = oska(c)*([-1, 1, 1] if c['str'] == 'P' else [1, 1, 1]); _, g, _ = skora(P); r = np.array(c['r']); G += list(g); W += [(round(float(a-b), 1), c['str'], c['cz'], p.round().tolist()) for a, b, p in zip(g, r, P) if a-b < .1]
    print(i, 'głębokość osi: mediana %.1f, 10–90%% %.1f–%.1f, najmniej %.1f' % (np.median(G), *np.percentile(G, [10, 90]), min(G)), 'WYSTAJE' if W else '', sorted(W)[:4])
for c in D:
    P = oska(c); _, g, _ = skora(P*([-1, 1, 1] if c['str'] == 'P' else [1, 1, 1]))
    if c['id'] not in SKOR and P[:, 2].max() < 1330 and g.min() < c['r'][-1]: print('głęboka za płytko', c['id'], c['str'], c['cz'], P[int(g.argmin())].round().tolist(), round(float(g.min()), 1))
