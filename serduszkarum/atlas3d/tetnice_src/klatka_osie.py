"""osie siatek tętnic bazy dla regionu klatka -> podglad/klatka_osie.json"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
Z = {}
def w(k, f, start=None, mg=8., krok=3.):
    try: g = os_z_siatki(f, start=start, min_gal=mg, krok=krok)
    except Exception as e: print(k, f, 'BŁĄD', e); return
    Z[k] = [dict(os=np.round(a['os'], 2).tolist(), r=np.round(a['r'], 2).tolist(), od=a['od'] and [int(x) for x in a['od']], dl=a['dl']) for a in g]
    print(f"== {k} {f} gałęzi {len(g)}")
    for j, a in enumerate(g[:9]):
        P = a['os']; ix = np.unique(np.linspace(0, len(P)-1, min(9, len(P))).astype(int)); print(f"  [{j}] dl {a['dl']:.0f} r {a['r'][0]:.2f}-{a['r'][-1]:.2f} od {a['od']}: "+' '.join('(%.0f,%.0f,%.0f)' % tuple(P[i]) for i in ix))
w('wst', 'FJ3413', (17, -120, 1236)); w('luk', 'FJ3411', (2, -125, 1284)); w('zst', 'FJ1931', (24, -62, 1298), 30); w('zst2','FJ3427',(24,-62,1282),30); w('prg', 'FJ3417', (14, -108, 1306)); w('cca', 'FJ3483', (14, -100, 1308)); w('ccaP', 'FJ3564', (-12, -112, 1330))
w('ita', 'FJ1972', (30, -103, 1350)); w('itaP', 'FJ1937', (-30, -103, 1350)); w('mp', 'FJ1979', (13, -197, 1173)); w('eps', 'FJ1971', (13, -192, 1174))
w('tarcz', 'FJ2210', (42, -100, 1358), 4, 1.5); w('pts', 'FJ2255', None, 3, 1.); w('nadl', 'FJ2251', (42, -100, 1354)); w('pop', 'FJ2257', (42, -98, 1357)); w('powsz', 'FJ2256', (60, -100, 1362)); w('dors', 'FJ2232', (56, -95, 1360))
w('pzs', 'FJ2224', (46, -100, 1348), 3, 1.); w('szgl', 'FJ2226', (49, -92, 1355)); w('imax', 'FJ1970', None, 3, 1.); w('mz1', 'FJ1973', (30, -80, 1345)); w('mz2', 'FJ1974', (20, -65, 1345)); w('podz', 'FJ1977', (12, -100, 1076)); w('podzP', 'FJ1967', (2, -100, 1076))
w('osk', 'FJ3418', (16, -75, 1300), 5, 1.5); w('osk2', 'FJ1933', (10, -76, 1310), 5, 1.5); w('prz', 'FJ1934', (10, -70, 1230), 5, 1.5); w('prz2', 'FJ3431', (10, -70, 1230), 5, 1.5)
json.dump(Z, open(T3+'/podglad/klatka_osie.json', 'w'))
