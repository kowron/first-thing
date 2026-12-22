import sys;sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/W/gen')
from koronka import ramka
h='<!doctype html><meta charset=utf-8><style>body{margin:0;padding:30px;background:#e4f0ee;font:14px sans-serif}.c{position:relative;isolation:isolate;margin:24px;padding:16px;display:inline-block;vertical-align:top;}'
i=0
for (r1,r2,st) in ((30,10,10),(30,10,6.6666667),(44,14,10)):
    S,W,s=ramka(r1,r2,st);print(r1,r2,st,S,W,len(s))
    h+='.k%d{border-radius:%gpx %gpx %gpx %gpx}.k%d:before{content:"";position:absolute;z-index:-2;inset:-6px;background:#8cc3d2;-webkit-mask-box-image:url("data:image/svg+xml,%s") %d fill/%dpx/0 round;mask-border:url("data:image/svg+xml,%s") %d fill/%dpx/0 round}'%(i,r1,r2,r1,r2,i,s,S,S,s,S,S);h+='.k%d:after{content:"";position:absolute;z-index:-1;inset:0;border-radius:inherit;background:#e6f4f7}'%i;i+=1
h+='</style>'
for i in range(3): h+='<div class="c k%d" style="width:320px;height:100px">koronka %d</div><div class="c k%d" style="width:233px;height:171px">koronka</div>'%(i,i,i)
open(sys.argv[1],'w').write(h)
