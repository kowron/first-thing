# arkusz: python3 ark.py OUT.png WYS plik… (obok siebie, ta sama wysokość)
import sys
from PIL import Image
out,H=sys.argv[1],int(sys.argv[2]); ims=[Image.open(f).convert('RGB') for f in sys.argv[3:]]
ims=[i.resize((max(1,round(i.width*H/i.height)),H),Image.LANCZOS) for i in ims]
W=sum(i.width for i in ims)+24*(len(ims)+1); c=Image.new('RGB',(W,H+48),(236,236,232)); x=24
for i in ims: c.paste(i,(x,24)); x+=i.width+24
c.save(out); print(out,c.size)
