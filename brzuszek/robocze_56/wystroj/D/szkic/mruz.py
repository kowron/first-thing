# próba „zmrużonych oczu”: python3 mruz.py WYJŚCIE.png plik1.png plik2.png … – każdy ekran pomniejszony do 120 px szerokości, rozmyty, potem powiększony 3× (obok wersja nierozmyta i szara)
import sys
from PIL import Image,ImageFilter,ImageDraw,ImageOps
out=sys.argv[1];F=sys.argv[2:];cell=[]
for f in F:
    crop=None
    if '@' in f: f,c=f.split('@');crop=tuple(int(v) for v in c.split(','))
    i=Image.open(f).convert('RGB')
    if crop:i=i.crop(crop)
    w=120;h=round(i.size[1]*w/i.size[0]);h=min(h,260);s=i.resize((w,round(i.size[1]*w/i.size[0])),Image.LANCZOS).crop((0,0,w,h))
    b=s.filter(ImageFilter.GaussianBlur(1.6));g=ImageOps.autocontrast(ImageOps.grayscale(s.filter(ImageFilter.GaussianBlur(2.4)))).convert('RGB')
    T=Image.new('RGB',(3*w*2+20,h*2+16),'white')
    for n,q in enumerate((s,b,g)):T.paste(q.resize((w*2,h*2),Image.BICUBIC),(n*(w*2+10),16))
    ImageDraw.Draw(T).text((2,2),f.split('/')[-1],fill='black');cell.append(T)
cols=3 if len(cell)>2 else len(cell);rows=[cell[i:i+cols] for i in range(0,len(cell),cols)]
W=max(sum(c.size[0]+14 for c in r) for r in rows);H=sum(max(c.size[1] for c in r)+10 for r in rows);S=Image.new('RGB',(W,H),'white');y=0
for r in rows:
    x=0
    for c in r:S.paste(c,(x,y));x+=c.size[0]+14
    y+=max(c.size[1] for c in r)+10
S.save(out);print(out,S.size)
