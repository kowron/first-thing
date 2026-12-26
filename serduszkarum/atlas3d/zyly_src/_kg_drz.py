import sys;sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/t3d/lib')
from zyly import *
p=json.load(open(T3+'/przydzial_zyly.json'))['kg']
for i in p:
    a=TT[i]; print(f"{i} | {a['n']} | {a['la']} | od={a['od']} gr={a['gr']} u={a['u']} s={a['s']} zesp={a['zesp']}\n   {a['i']}")
