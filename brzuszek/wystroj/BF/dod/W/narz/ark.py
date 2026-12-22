# arkusz w kolumnach: python3 -I ark.py WYJ.png SZER_KOLUMNY plik1 plik2 … (jedna wysokość = przycięcie do MAXH z env)
import sys,os
from PIL import Image
W=int(sys.argv[2]);MH=int(os.environ.get('MAXH','0'));I=[Image.open(f).convert('RGB') for f in sys.argv[3:]]
I=[i.resize((W,round(i.size[1]*W/i.size[0])),Image.LANCZOS) for i in I]
if MH: I=[i.crop((0,0,i.size[0],min(MH,i.size[1]))) for i in I]
H=max(i.size[1] for i in I);S=Image.new('RGB',(sum(i.size[0]+10 for i in I)-10,H),'white');x=0
for i in I: S.paste(i,(x,0));x+=i.size[0]+10
S.save(sys.argv[1]);print(S.size)
