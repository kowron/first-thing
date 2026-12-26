"""osie żył kończyny górnej z siatek bazy → cache/kg_zyly_osie.json"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from zyly import *
Z = dict(pach='FJ2217', odlok='FJ2218', odprom='FJ2220', ram='FJ2313', posrprz='FJ2234', posrlok='FJ2235', podob='FJ3486', pbocz='FJ2233', prom='FJ2244', lok='FJ2260', gsr='FJ2228', lg='FJ2229', lp='FJ2249', okp='FJ2213', podl='FJ2247', pgrz='FJ2254')
ST = dict(pach=(75,-105,1335), odlok=(151,-70,1237), odprom=(107,-110,1327), ram=(150,-90,1235), posrprz=(200,-90,1014), posrlok=(183,-80,1064), podob=(20,-115,1340), pbocz=(130,-108,1315), prom=(216,-88,1026), lok=(214,-86,1023), gsr=(260,-115,792), lg=(240,-130,819), lp=(240,-130,821), okp=(150,-80,1290), podl=(130,-100,1312), pgrz=(130,-100,1295))
W = {}
for k, f in Z.items():
    g = os_z_siatki(f, start=ST[k]); W[k] = [dict(os=a['os'].round(1).tolist(), r=a['r'].round(2).tolist()) for a in g]
    print(k, [(len(a['os']), round(a['dl'])) for a in g][:8])
    P = g[0]['os']; n = max(1, len(P)//9); print('   ', ' '.join('(%d,%d,%d)r%.1f' % (*p, r) for p, r in zip(P[::n], g[0]['r'][::n])))
json.dump(W, open(T3+'/cache/kg_zyly_osie.json', 'w'))
