# obrazy w rzędzie o wspólnej wysokości: python3 -I rzad.py WYJ.png WYS plik…
import sys
from PIL import Image
H=int(sys.argv[2]);I=[Image.open(f).convert('RGB') for f in sys.argv[3:]];I=[i.resize((round(i.size[0]*H/i.size[1]),H),Image.LANCZOS) for i in I]
S=Image.new('RGB',(sum(i.size[0]+8 for i in I)-8,H),'white');x=0
for i in I: S.paste(i,(x,0));x+=i.size[0]+8
S.save(sys.argv[1]);print(S.size)
