import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
N = dict(podob='FJ3479', pach='FJ2216', piersbark='FJ2252', barkowa='FJ2211', piersiowa='FJ2330', pboczna='FJ1976', naram='FJ2230', okalP='FJ2212', okalT1='FJ2240', okalT2='FJ2239', podlop='FJ2246', okalL='FJ2221', piersgrz='FJ2253', ram='FJ2219', gleb='FJ2225', plg='FJ2374', pp='FJ2261', ps='FJ2331', pld='FJ2215', wprom='FJ2243', mwst='FJ2245', wlokT='FJ2241', prom='FJ2242', lok='FJ2258', wlokP='FJ2259', mwsp='FJ2223', mprz='FJ2214', lpow='FJ2248', kc1='FJ2338', kc2='FJ2339', grzl='FJ2236', lgl='FJ2227', gsr='FJ2348', grzp='FJ2231', dsr='FJ2237', wsk='FJ2314', wsk2='FJ2332', dw4='FJ2337', dw3='FJ2317', dw1='FJ2315', dw2='FJ2316', dp5='FJ2336', dp4='FJ2335', dp3='FJ2334', dp2='FJ2333', gp='FJ2318')
if __name__ == '__main__':
    W = {}
    for k, f in N.items():
        try: g = os_z_siatki(f)
        except Exception as e: print(k, 'BŁĄD', e); continue
        W[k] = [dict(os=np.round(a['os'], 2).tolist(), r=np.round(a['r'], 2).tolist(), od=a['od'] and [int(a['od'][0]), int(a['od'][1])], dl=a['dl']) for a in g]
        print('==', k, PLIKI[f][0], len(g))
        for i, a in enumerate(g[:16]):
            P = a['os']; ix = np.unique(np.linspace(0, len(P)-1, min(len(P), 8 if a['dl'] > 40 else 4)).round().astype(int)); print('  ', i, 'dl %.0f r %.2f od %s' % (a['dl'], np.median(a['r']), a['od']), ' '.join('(%d,%d,%d)' % tuple(P[j].round()) for j in ix))
    json.dump(W, open(T3+'/podglad/kg_osie.json', 'w'))
