"""Osie żył brzucha z siatek bazy -> cache/brzuch_zyly_osie.json (do wglądu i dla zyly_src/brzuch.py)"""
import sys, json; sys.path.insert(0, __file__.rsplit('/', 2)[0]+'/lib')
from zyly import *
W = '''FJ1853 FJ3441 FJ3659 FJ3647 FJ3641 FJ3443 FJ3657 FJ3500 FJ3595 FJ3597 FJ3502 FJ3415 FJ3438 FJ3440 FJ3495 FJ3400 FJ3429 FJ3591 FJ3543 FJ3545 FJ3655 FJ3646 FJ3639 FJ3477 FJ3478 FJ3577 FJ3578 FJ3480 FJ3580 FJ3533 FJ3618 FJ3447 FJ3448 FJ3449 FJ3450 FJ3451 FJ3452
FJ3631 FJ3635 FJ2414 FJ2415 FJ2416 FJ3083 FJ3084 FJ3085 FJ3086 FJ1867 FJ3097 FJ3098 FJ3099 FJ3100 FJ3101 FJ3118 FJ3119 FJ3120 FJ3121 FJ3102 FJ3122 FJ2404 FJ2405 FJ1893 FJ1913 FJ3073 FJ3074 FJ3111 FJ3112 FJ3113 FJ3124 FJ1914 FJ3125 FJ3126 FJ3127 FJ3128'''.split()
D = {}; ST = {'FJ2414': (-14, -118, 1163), 'FJ2415': (-11, -121, 1163), 'FJ2416': (-21, -114, 1155)}                        # początek przy ż. głównej dolnej
for f in W:
    try: g = os_z_siatki(f, krok=2.5, start=ST.get(f))
    except Exception as e: print(f, 'BŁĄD', e); continue
    D[f] = [dict(os=np.round(q['os'], 2).tolist(), r=np.round(q['r'], 2).tolist(), od=q['od'], dl=q['dl']) for q in g]
    print(f, PLIKI[f][0], '|', '; '.join(f"{np.round(q['os'][0]).astype(int).tolist()}→{np.round(q['os'][-1]).astype(int).tolist()} {q['dl']:.0f}mm r{np.mean(q['r']):.1f}{'<'+str(q['od'][0]) if q['od'] else ''}" for q in g[:7]), f'(+{len(g)-7})' if len(g) > 7 else '')
json.dump(D, open(T3+'/cache/brzuch_zyly_osie.json', 'w'))
