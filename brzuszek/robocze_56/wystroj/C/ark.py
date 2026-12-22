# arkusz: python3 ark.py OUT.png WYS plik plik … ('/' = nowy wiersz)
import sys
from PIL import Image
out,H=sys.argv[1],int(sys.argv[2]);rows=[[]]
for a in sys.argv[3:]:
    if a=='/': rows.append([]);continue
    i=Image.open(a).convert('RGB');rows[-1].append(i.resize((max(1,int(i.size[0]*H/i.size[1])),H),Image.LANCZOS))
W=max(sum(i.size[0]+8 for i in r) for r in rows);S=Image.new('RGB',(W,len(rows)*(H+8)),'white')
for y,r in enumerate(rows):
    x=0
    for i in r:S.paste(i,(x,y*(H+8)));x+=i.size[0]+8
S.save(out);print(out,S.size)
