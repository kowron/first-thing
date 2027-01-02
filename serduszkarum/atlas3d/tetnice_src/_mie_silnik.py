"""dane robocze silnika ze wszystkich gotowych regionów -> silnik/proba/mie_t/dane3d.json (do prób regionu miednica)"""
import sys; S='/tmp/claude-0/s/560123589124/scratchpad/t3d'; sys.path[:0]=[S+'/lib', S+'/silnik']
from tetnice import *; W, uw = sklej(wyjscie=S+'/silnik/proba/mie_t/dane3d.json', druk=False)
for u in uw: print('UWAGA', u)
import widoki; widoki.main(S+'/silnik/proba/mie_t/dane3d.json')
