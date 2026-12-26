"""osie żył bazy (klatka) → wydruk skrócony; python3 klatka_osie.py"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from zyly import *
def w(n, start=None, mg=8.):
    try: G = os_z_siatki(n, start=start, min_gal=mg)
    except Exception as e: print(n, 'BŁĄD', e); return
    for k, g in enumerate(G[:6]):
        P = g['os']; j = np.unique(np.linspace(0, len(P)-1, min(len(P), 12)).round().astype(int)); print(n, k, f"dl={g['dl']:.0f} r={g['r'].min():.1f}–{g['r'].max():.1f}", ' '.join(f"({P[i][0]:.0f},{P[i][1]:.0f},{P[i][2]:.0f}|{g['r'][i]:.1f})" for i in j))
w('Superior vena cava', (-15, -115, 1270)); w('Right brachiocephalic vein', (-17, -118, 1298)); w('Left brachiocephalic vein', (-17, -118, 1300)); w('Right internal jugular vein', (-26, -118, 1340)); w('Left internal jugular vein', (24, -118, 1337)); w('Right subclavian vein', (-25, -115, 1345)); w('Left subclavian vein', (22, -115, 1345))
w('Azygos vein', (-15, -110, 1290)); w('Hemiazygos vein', (-16, -60, 1170)); w('Accessory hemiazygos vein', (-15, -60, 1199)); w('Ascending lumbar vein'); w('Right ascending lumbar vein', (12, -80, 1073)); w('Left ascending lumbar vein', (-7, -100, 1080))
w('Left superior intercostal vein', (22, -60, 1298)); w('Right superior intercostal vein', (-10, -60, 1280)); w('Right internal thoracic vein', (-12, -119, 1330)); w('Left subcostal vein', (22, -70, 1070)); w('Right subcostal vein', (-11, -70, 1070))
w('Inferior vena cava', (-15, -115, 1191))
for f in ['Coronary sinus', 'Great cardiac vein']: w(f, (-6, -100, 1205) if f[0] == 'C' else (45, -85, 1215))
w('FJ2665', (46, -130, 1253)); w('Middle cardiac vein', (2, -108, 1207)); w('FJ2701', (45, -91, 1201)); w('FJ2703', (45, -83, 1217)); w('Small cardiac vein', (-5, -114, 1204)); w('FJ2724', (-10, -150, 1241)); w('Anterior cardiac vein'); w('Right marginal vein')
