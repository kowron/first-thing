import sys
from PIL import Image
out=sys.argv[1]; names=sys.argv[2:]
ims=[Image.open(n+'.png').convert('RGB') for n in names]
h=max(i.height for i in ims)
W=sum(i.width for i in ims)+10*(len(ims)-1)
c=Image.new('RGB',(W,h),(0,0,0)); x=0
for i in ims: c.paste(i,(x,0)); x+=i.width+10
if W>2200: c=c.resize((2200,int(h*2200/W)))
c.save(out)
