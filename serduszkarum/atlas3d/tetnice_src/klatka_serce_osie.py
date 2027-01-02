"""osie siatek tt. wieńcowych bazy -> podglad/klatka_serce.json"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
F = 'FJ2723 FJ2737 FJ2631 FJ2649 FJ2650 FJ2651 FJ2652 FJ2653 FJ2654 FJ2643 FJ2644 FJ2648 FJ2639 FJ2635 FJ2636 FJ2634 FJ2640 FJ2633 FJ2638 FJ2637 FJ2642 FJ2677 FJ2671 FJ2673 FJ2714 FJ2716 FJ2719 FJ2717 FJ2718 FJ2715 FJ2722 FJ2721 FJ2720 FJ2645 FJ2632 FJ2646 FJ2647 FJ2641 FJ2674 FJ2667 FJ2675 FJ2668 FJ2672 FJ2670 FJ2676 FJ2699 FJ2693 FJ2694 FJ2695 FJ2697 FJ2696 FJ2692 FJ2698 FJ2700 FJ2735 FJ2736 FJ2732 FJ2734 FJ2733 FJ2655'.split()
Z = {}
for f in F:
    v, _ = siatka(f); start = None
    try: g = os_z_siatki(f, start=start, min_gal=4, krok=1.5)
    except Exception as e: print(f, 'BŁĄD', e); continue
    Z[f] = [dict(os=np.round(a['os'], 2).tolist(), r=np.round(a['r'], 2).tolist(), dl=a['dl']) for a in g]
    print(f, PLIKI[f][0].replace('anterior', 'ant').replace('coronary artery', '').replace('branch', 'br'), len(g))
    for j, a in enumerate(g[:4]):
        P = a['os']; ix = np.unique(np.linspace(0, len(P)-1, min(11 if a['dl'] > 60 else 5, len(P))).astype(int)); print(f"  [{j}] dl {a['dl']:.0f} r {a['r'][0]:.2f}-{a['r'][-1]:.2f}: "+' '.join('(%.0f,%.0f,%.0f)' % tuple(P[i]) for i in ix))
json.dump(Z, open(T3+'/podglad/klatka_serce.json', 'w'))
