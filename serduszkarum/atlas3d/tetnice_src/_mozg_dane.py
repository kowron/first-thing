"""skleja wszystkie regiony do silnik/proba/_mozg_dane3d.json (tylko do obejrzenia regionu w silniku)"""
import sys; T='/tmp/claude-0/s/560123589124/scratchpad/t3d'; sys.path[:0]=[T+'/lib',T+'/silnik']
from tetnice import *
f=T+'/silnik/proba/_mozg_dane3d.json'; W,uw=sklej(wyjscie=f,druk=False); print('uwag',len(uw),uw[:6])
for n,c in enumerate(W):
    if c['od'] and c['od'][0]==n: print('PETLA',c['i'],c['s'],c['cz'])
import widoki; widoki.main(f)
