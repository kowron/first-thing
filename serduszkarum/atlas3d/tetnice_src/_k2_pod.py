"""podgląd po sklejeniu z wielu regionów (KONTROLA-2): python3 _k2_pod.py out.json 'regex regionów' 'regex id' ['regex niebieskich/wyróżnionych']"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
W_, u = sklej(druk=False); o, rg, wz = sys.argv[1], sys.argv[2], sys.argv[3]; bez = sys.argv[4] if len(sys.argv) > 4 else '^$'
json.dump(dict(region='x', nacz=[dict(id=c['i'], cz=c['cz'], str='S', od=None, os=c['P'].ravel().tolist(), r=c['r'].tolist()) for c in W_ if re.search(rg, c['reg']) and re.search(wz, c['i']) and not re.search(bez, c['i'])]), open(o, 'w'))
for x in u: print('UWAGA', x)
