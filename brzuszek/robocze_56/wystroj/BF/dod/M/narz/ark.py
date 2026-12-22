import sys
from PIL import Image
o, h = sys.argv[1], int(sys.argv[2])
I = []
for f in sys.argv[3:]:
    i = Image.open(f).convert('RGB')
    I.append(i.resize((round(i.width * h / i.height), h), Image.LANCZOS))
W = Image.new('RGB', (sum(i.width + 12 for i in I), h), '#888')
x = 0
for i in I:
    W.paste(i, (x, 0))
    x += i.width + 12
W.save(o)
