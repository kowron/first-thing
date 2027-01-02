import sys; sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/t3d/lib')
from zyly import *
import trimesh
v,t=siatka('Tentorium cerebelli'); v=v*[-1,1,1]
print('namiot',v.min(0),v.max(0),len(v))
# krawędź: skrajne punkty wg kąta wokół (0,-50)
a=np.degrees(np.arctan2(v[:,0],v[:,1]+45)); d=np.hypot(v[:,0],v[:,1]+45)
for k in range(0,181,8):
    m=np.abs(a-k)<4
    if m.any(): i=np.where(m)[0]; j=i[d[i].argmax()]; j2=i[d[i].argmin()]; print(k,'zewn',v[j].round(1),'wewn',v[j2].round(1))
for r in ['klatka','brzuch']:
    N=json.load(open(f'{T3}/zyly/{r}.json'))['nacz']; import collections
    C=collections.Counter((c['id'],c['str']) for c in N); print(r,dict(C))
N=json.load(open(f'{T3}/zyly/klatka.json'))['nacz']
for c in N:
    if 'grzbietowe' in c['id'] or 'ledzwiow' in c['id']: P=np.array(c['os']).reshape(-1,3); print(c['id'],c['str'],c['cz'],c['od'],P[0].round(1),P[len(P)//2].round(1),P[-1].round(1),c['r'][0],c['r'][-1])
