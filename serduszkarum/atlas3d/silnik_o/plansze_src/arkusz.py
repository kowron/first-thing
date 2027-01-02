# arkusz podglądu: python3 arkusz.py out.png motyw kolumny plik.WxH.raw …
import sys, re, numpy as np
from PIL import Image
o, m, kol, L = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4:]
I = []
for f in L:
    w, h = map(int, re.search(r'\.(\d+)x(\d+)\.raw$', f).groups()); I.append(Image.fromarray(np.fromfile(f, np.uint8).reshape(h, w, 4), 'RGBA'))
kol = min(kol, len(I)); W = []; r = []
for i in I:
    r.append(i)
    if len(r) == kol: W.append(r); r = []
if r: W.append(r)
sz = max(sum(i.width + 8 for i in q) for q in W); wy = sum(max(i.height for i in q) + 8 for q in W); t = Image.new('RGBA', (sz, wy), (34, 25, 22, 255) if m == 'noc' else (250, 243, 229, 255)); y = 0
for q in W:
    x = 0
    for i in q: t.alpha_composite(i, (x, y)); x += i.width + 8
    y += max(i.height for i in q) + 8
t.convert('RGB').save(o)
