# składa wycinki z gwiozdy.js: python3 -I gwiozdy.py WYJ.png [kolumn] [rozmiar]
import sys,json
from PIL import Image,ImageDraw
o=sys.argv[1];n=int(sys.argv[2]) if len(sys.argv)>2 else 6;z=int(sys.argv[3]) if len(sys.argv)>3 else 300
T=json.load(open(o.replace('.png','.json')));R=(len(T)+n-1)//n
S=Image.new('RGB',(n*z,R*(z+16)),'white');d=ImageDraw.Draw(S)
for i,(k,f,c) in enumerate(T):
    a=Image.open(f).convert('RGB');a.thumbnail((z-6,z-4));x=i%n*z;y=i//n*(z+16);S.paste(a,(x+3,y+14));d.text((x+4,y+1),k,fill='black')
S.save(o);print(S.size)
