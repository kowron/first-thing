"""osie tętnic kończyny dolnej z siatek bazy -> podglad/kd_osie.json (nazwy plików bazy bywają pomylone – klucz mówi, co to naprawdę jest)"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
N = dict(bw='FJ3464', bz='FJ3466', nd='FJ3511', ud='FJ2074', npow='FJ3529', gu='FJ2094', gu2='FJ2090', okr='FJ2091', obst='FJ2063', ob='FJ2078', zk='FJ2069', pk='FJ2086', gpk='FJ2083', gbk='FJ2080', sk='FJ2084', dpk='FJ2077', dbk='FJ2076', pp='FJ2065', wst='FJ2066', pt='FJ2087', strz='FJ2093', dpst='FJ2073', bst='FJ2081', luk='FJ2067', gpod='FJ2068', pdb='FJ2079', pdp='FJ2082', pdpow='FJ2089', lp='FJ2085', psr='FJ2096', ppal='FJ2092', pwl='FJ2095', dig='FJ2072', dpf='FJ2064')
if __name__ == '__main__':
    W = {}
    for k, f in N.items():
        try: g = os_z_siatki(f)
        except Exception as e: print(k, 'BŁĄD', e); continue
        W[k] = [dict(os=np.round(a['os'], 2).tolist(), r=np.round(a['r'], 2).tolist(), od=a['od'] and [int(a['od'][0]), int(a['od'][1])], dl=a['dl']) for a in g]
        print('==', k, PLIKI[f][0], len(g))
        for i, a in enumerate(g[:16]):
            P = a['os']; ix = np.unique(np.linspace(0, len(P)-1, min(len(P), 10 if a['dl'] > 60 else 4)).round().astype(int)); print('  ', i, 'dl %.0f r %.2f od %s' % (a['dl'], np.median(a['r']), a['od']), ' '.join('(%d,%d,%d)' % tuple(P[j].round()) for j in ix))
    json.dump(W, open(T3+'/podglad/kd_osie.json', 'w'))
