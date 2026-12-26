"""Osie wszystkich tętnic brzucha z siatek bazy -> cache/brzuch_osie.json (do wglądu i dla brzuch.py)"""
import sys, json; sys.path.insert(0, __file__.rsplit('/',2)[0]+'/lib')
from tetnice import *
W = '''FJ1932 FJ3421 FJ3078 FJ3081 FJ3432 FJ3095 FJ3117 FJ3640 FJ2562 FJ3544 FJ3420 FJ3419 FJ3430 FJ3433 FJ3444 FJ3499 FJ3594 FJ3501 FJ3596 FJ3409 FJ3557 FJ3401 FJ3546 FJ3446
FJ3644 FJ3439 FJ3437 FJ2034 FJ3414 FJ3410 FJ3590 FJ3542 FJ3534 FJ3442 FJ3494 FJ3399 FJ3428 FJ3638 FJ3656 FJ3476 FJ3576 FJ3632 FJ3636 FJ3532 FJ3617 FJ3467 FJ3472 FJ3584 FJ3586
FJ3514 FJ3515 FJ3516 FJ3517 FJ3518 FJ3519 FJ3520 FJ3619 FJ3620 FJ3621 FJ3622 FJ3623 FJ3624 FJ3625 FJ3626 FJ3458 FJ3459 FJ3460 FJ3461 FJ3462 FJ3463 FJ3473 FJ3474 FJ3475 FJ3558 FJ3559 FJ3560 FJ3561 FJ3562 FJ3563 FJ3573 FJ3574 FJ3575 FJ2049 FJ2043 FJ2053 FJ2054 FJ2045 FJ2052 FJ2042
FJ3075 FJ3076 FJ3077 FJ3091 FJ3092 FJ3093 FJ3106 FJ3107 FJ3114 FJ3115 FJ3116 FJ1874 FJ1924 FJ2386 FJ3481 FJ3581 FJ3582'''.split()
D = {}
for f in W:
    try: g = os_z_siatki(f, krok=2.5)
    except Exception as e: print(f, 'BŁĄD', e); continue
    D[f] = [dict(os=np.round(q['os'], 2).tolist(), r=np.round(q['r'], 2).tolist(), od=q['od'], dl=q['dl']) for q in g]
    print(f, PLIKI[f][0], '|', '; '.join(f"{np.round(q['os'][0]).astype(int).tolist()}→{np.round(q['os'][-1]).astype(int).tolist()} {q['dl']:.0f}mm r{np.mean(q['r']):.1f}{'<'+str(q['od'][0]) if q['od'] else ''}" for q in g[:7]), f'(+{len(g)-7})' if len(g) > 7 else '')
json.dump(D, open(T3+'/cache/brzuch_osie.json', 'w'))
