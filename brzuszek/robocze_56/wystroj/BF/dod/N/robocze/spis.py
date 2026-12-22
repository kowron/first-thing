"""tnie długi zrzut całej listy na kolumny: python3 spis.py WEJ.png WYJ.png [od] [wysokość kolumny] [ile]"""
import sys
from PIL import Image
I = Image.open(sys.argv[1]).convert('RGB'); W, H = I.size
y0, h, n = (int(v) for v in (sys.argv[3:] + ['560', '2300', '4'][len(sys.argv) - 3:]))
S = Image.new('RGB', (n * (W + 16), h), 'white')
for i in range(n):
    if y0 + i * h < H: S.paste(I.crop((0, y0 + i * h, W, min(H, y0 + (i + 1) * h))), (i * (W + 16), 0))
S.save(sys.argv[2]); print(I.size, S.size)
