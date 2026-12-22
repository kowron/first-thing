# powiększenia obok siebie: python3 -I lupa.py WYJ.png ILE_RAZY plik:x,y,x2,y2 …
import sys
from PIL import Image
k = float(sys.argv[2])
I = []
for a in sys.argv[3:]:
    f, _, c = a.partition(':')
    i = Image.open(f).convert('RGB')
    if c:
        i = i.crop(tuple(int(x) for x in c.split(',')))
    I.append(i.resize((round(i.size[0] * k), round(i.size[1] * k)), Image.LANCZOS))
S = Image.new('RGB', (sum(i.size[0] + 10 for i in I) - 10, max(i.size[1] for i in I)), 'white')
x = 0
for i in I:
    S.paste(i, (x, 0))
    x += i.size[0] + 10
S.save(sys.argv[1])
print(S.size)
