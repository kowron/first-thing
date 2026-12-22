# próba „zmrużonych oczu”: pomniejsz i rozmyj, żeby wyłapać przypadkowe twarze: python3 zmruz.py OUT.png plik[:x0,y0,x1,y1] …
import sys
from PIL import Image,ImageFilter
out=sys.argv[1];R=[]
for a in sys.argv[2:]:
    f,_,c=a.partition(':');i=Image.open(f).convert('RGB')
    if c:i=i.crop([int(v) for v in c.split(',')])
    h=360;b=i.resize((int(i.size[0]*h/i.size[1]),h),Image.LANCZOS);s=b.resize((b.size[0]//7,h//7),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.8)).resize(b.size,Image.BICUBIC)
    m=b.resize((b.size[0]//4,h//4),Image.LANCZOS);R+=[b,s,m]
W=sum(i.size[0]+6 for i in R);S=Image.new('RGB',(W,360),'white');x=0
for i in R:S.paste(i,(x,0));x+=i.size[0]+6
S.save(out);print(out,S.size)
