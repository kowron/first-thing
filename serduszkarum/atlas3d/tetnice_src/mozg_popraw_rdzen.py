"""Łatka modelu rdzenia w cialo/modele.py: rdzeń kręgowy biegł przez trzony kręgów; tu oś = środek KANAŁU kręgowego (zmierzony z siatek kręgów, ten sam co tetnice_src/mozg_rdzen.py).
python3 tetnice_src/mozg_popraw_rdzen.py <katalog cialo>   → podmienia początek funkcji rdzen(); potem: python3 <cialo>/buduj.py mozg"""
import sys
f = sys.argv[1].rstrip('/')+'/modele.py'; s = open(f).read(); a = s.index('def rdzen(s):'); b = s.index('    S = Siatka3([-10, -110, 1016]', a); c = s.index('\ndef ', a+5)
if 'KANAL = [' in s[a:c]: sys.exit('łatka już jest')
nowe = '''def rdzen(s):
    """rdzeń kręgowy w kanale kręgowym: od rdzenia przedłużonego do L1/L2, ze zgrubieniami, stożkiem i ogonem końskim"""
    KANAL = [(1468, -58.6), (1450, -62), (1435, -65), (1420, -67), (1405, -68), (1390, -67.6), (1375, -64.5), (1360, -60.5), (1345, -56), (1330, -50), (1315, -43.5), (1300, -38.5), (1285, -35), (1270, -32.5), (1255, -31), (1240, -29.7), (1225, -29.5), (1210, -29.8), (1195, -31.5), (1180, -33.5), (1165, -35.5), (1150, -38.5), (1135, -41.5), (1120, -47), (1105, -50.5), (1090, -55.5), (1075, -59.5), (1060, -64.5), (1045, -69.5), (1030, -73), (1012, -73.5), (995, -72), (980, -69), (965, -65), (950, -59), (935, -52)]      # (z, y) środka kanału, zmierzone z siatek kręgów
    P = [(0., y, float(z)) for z, y in KANAL if z > 1018]; C = [('', y, float(z), 0.) for z, y in KANAL]
    os_ = krzywa(np.array(P), 1.); z = os_[:, 2]; a = np.interp(z, [1022, 1035, 1055, 1085, 1130, 1250, 1335, 1365, 1390, 1415, 1450, 1470], [.6, 2.4, 4.8, 5.3, 4.4, 4.2, 5.0, 6.6, 6.9, 6.3, 5.8, 6.4]); b = a*.78
'''
r = s[b:c].replace('(0, -34, 915), (0, -14, 885)', '(0, -42, 915), (0, -27, 893)').replace('kon = int(rng.integers(3, len(Q)+1))', 'kon = int(rng.integers(5, len(Q)+1))'); r = r.replace('Siatka3([-10, -110, 1016], [10, -10, 1474], 1.)', 'Siatka3([-10, -90, 1016], [10, -18, 1474], 1.)')
open(f, 'w').write(s[:a]+nowe+r+s[c:]); print('podmienione', f)
