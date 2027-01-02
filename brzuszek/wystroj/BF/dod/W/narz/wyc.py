# wycinki 1:1 obok siebie: python3 -I wyc.py WYJ.png plik:x,y,x2,y2 …  (współrzędne w pikselach zrzutu; bez = całość)
import sys
from PIL import Image
I=[]
for a in sys.argv[2:]:
    f,_,c=a.partition(':');i=Image.open(f).convert('RGB')
    if c: i=i.crop(tuple(int(x) for x in c.split(',')))
    I.append(i)
S=Image.new('RGB',(sum(i.size[0]+10 for i in I)-10,max(i.size[1] for i in I)),'white');x=0
for i in I: S.paste(i,(x,0));x+=i.size[0]+10
S.save(sys.argv[1]);print(S.size)
