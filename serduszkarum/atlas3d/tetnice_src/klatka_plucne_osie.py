"""osie tt. płucnych segmentowych z siatek bazy -> podglad/klatka_plucne.json: {strona: [{f, rod, os, r}]}; rod = nr naczynia, od którego gałąź odchodzi (−1 = tętnica płucna)"""
from klatka_nar import *
SEG = dict(P='FJ2973 FJ2967 FJ2978 FJ3018 FJ2970 FJ2975 FJ2974 FJ2982 FJ2990 FJ2988 FJ2991 FJ2997 FJ3001 FJ3002 FJ3005 FJ3008 FJ3013'.split(), L='FJ2915 FJ2911 FJ2902 FJ2906 FJ2898 FJ2896 FJ2888 FJ2894 FJ2883 FJ2884 FJ2921 FJ2922 FJ2881 FJ2919'.split())
PNIE = dict(P=[(11.5, -103.5, 1280.3), (-1, -97, 1276), (-15.5, -93, 1271), (-28.5, -90, 1265), (-38.8, -86.5, 1257.8), (-46.5, -80.5, 1248.5), (-52, -74, 1237)], L=[(31, -113.5, 1283), (34.5, -101.5, 1282.5), (39.5, -89.5, 1279.5), (46.5, -79.5, 1273.5), (54.5, -71.8, 1264.5), (61.5, -67, 1253), (67, -64.5, 1240.5)])
W = {}
for s, F in SEG.items():
    pien = krzywa(PNIE[s], 2.); N = []; F = list(F); G = {f: siatka(f)[0].astype(float) for f in F}
    while F:
        A = [(pien, -1)]+[(n['os'], i) for i, n in enumerate(N)]
        def odl(v): return min((float(np.linalg.norm(v[:, None]-a[None], axis=2).min()), i) for a, i in A)
        f = min(F, key=lambda f: odl(G[f])[0]); F.remove(f); d, i = odl(G[f]); a = [x for x, j in A if j == i][0]; v = G[f]; st = v[np.linalg.norm(v[:, None]-a[None], axis=2).min(1).argmin()]
        g = os_z_siatki(f, start=st, krok=4)[0]; N.append(dict(f=f, rod=i, os=g['os'], r=g['r'])); print(s, len(N)-1, f, PLIKI[f][0], 'rodzic', i, 'odstęp %.1f' % d, 'L %.0f' % g['dl'], 'r %.1f→%.1f' % (g['r'][0], g['r'][-1]), g['os'][0].round(), g['os'][-1].round())
    W[s] = [dict(n, os=n['os'].round(2).tolist(), r=np.round(n['r'], 2).tolist()) for n in N]
json.dump(dict(pnie=PNIE, seg=W), open(T3+'/podglad/klatka_plucne.json', 'w'))
