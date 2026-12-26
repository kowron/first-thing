"""osie żył płucnych z siatek segmentowych bazy -> podglad/zkl/plucne.json: {żyła: {pien, seg:[{f, rod, os, r}]}}; rod = nr naczynia, do którego gałąź uchodzi (−1 = pień żyły płucnej)"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from zyly import *
SEG = {'z-plucna-gorna-prawa': 'FJ3031 FJ3042 FJ3053 FJ3064 FJ3067 FJ3021 FJ3027 FJ3028 FJ3069 FJ3070 FJ3022 FJ3023 FJ3025 FJ3026 FJ3032 FJ3033 FJ3030 FJ3034 FJ3035 FJ3036 FJ3037 FJ3038 FJ3039',
       'z-plucna-dolna-prawa': 'FJ3050 FJ3051 FJ3063 FJ3065 FJ3054 FJ3055 FJ3041 FJ3043 FJ3057 FJ3047 FJ3048 FJ3049 FJ3056 FJ3059 FJ3060 FJ3061 FJ3062',
       'z-plucna-gorna-lewa': 'FJ2936 FJ2947 FJ2958 FJ2961 FJ2962 FJ2926 FJ2927 FJ2928 FJ2930 FJ2931 FJ2932 FJ2934 FJ2935 FJ2937 FJ2938',
       'z-plucna-dolna-lewa': 'FJ2939 FJ2940 FJ2943 FJ2944 FJ2945 FJ2946 FJ2948 FJ2949 FJ2951 FJ2952 FJ2953 FJ2954 FJ2956 FJ2957 FJ2959 FJ2960'}
PNIE = {'z-plucna-gorna-prawa': ('FJ3020', (-14, -90, 1238)), 'z-plucna-dolna-prawa': ('FJ3040', (-6, -80, 1222)), 'z-plucna-gorna-lewa': ('FJ2933', (34, -88, 1255)), 'z-plucna-dolna-lewa': ('FJ2955', (34, -88, 1232))}
W = {}
for i, F in SEG.items():
    F = F.split(); f0, st = PNIE[i]; G0 = os_z_siatki(f0, start=st, krok=3.); print(i, 'PIEŃ', f0, [(g['os'].round().tolist()[::3], g['r'].round(1).tolist()[::3], round(g['dl'])) for g in G0[:3]])
    if i == 'z-plucna-gorna-lewa': print('   FJ2925', [(g['os'].round().tolist()[::3], g['r'].round(1).tolist()[::3]) for g in os_z_siatki('FJ2925', start=(35, -88, 1255), krok=3.)[:2]]); F.append('FJ2925')
    if i == 'z-plucna-dolna-lewa': print('   FJ2950', [(g['os'].round().tolist()[::3], g['r'].round(1).tolist()[::3]) for g in os_z_siatki('FJ2950', start=(40, -82, 1222), krok=3.)[:2]]); F.append('FJ2950')
    pien = G0[0]['os']; N = []; G = {f: siatka(f)[0].astype(float) for f in F}
    while F:
        A = [(pien, -1)]+[(n['os'], k) for k, n in enumerate(N)]
        def odl(v): return min((float(np.linalg.norm(v[:, None]-a[None], axis=2).min()), k) for a, k in A)
        f = min(F, key=lambda f: odl(G[f])[0]); F.remove(f); d, k = odl(G[f]); a = [x for x, j in A if j == k][0]; v = G[f]; s = v[np.linalg.norm(v[:, None]-a[None], axis=2).min(1).argmin()]
        for q, g in enumerate(os_z_siatki(f, start=s, krok=4)[:2]):
            if q and (g['dl'] < 14 or g['od'] is None): continue
            N.append(dict(f=f, rod=k if not q else len(N)-1, os=g['os'], r=g['r'])); print(' ', len(N)-1, f, 'q%d' % q, PLIKI[f][0][:34], 'rodzic', N[-1]['rod'], 'odstęp %.1f' % d, 'L %.0f' % g['dl'], 'r %.1f→%.1f' % (g['r'][0], g['r'][-1]), g['os'][0].round(), g['os'][-1].round())
    W[i] = dict(pien=pien.round(2).tolist(), seg=[dict(n, os=n['os'].round(2).tolist(), r=np.round(n['r'], 2).tolist()) for n in N])
json.dump(W, open(T3+'/podglad/zkl/plucne.json', 'w'))
