# Wolne brzegi obrazów: w 48 pasach wysokości, ile (w 1/200 szerokości) jest z lewej i z prawej do pierwszej jasnej rzeczy (kość, narząd, naczynie; ciemna szklista skóra się nie liczy).
# Kolumny podpisów mogą tam wejść (plansze3d.js sprawdza to dla każdej etykiety). python3 luz.py katalog_webp wynik.json
import sys, json, glob, os, numpy as np
from PIL import Image
W = {}
for f in sorted(glob.glob(sys.argv[1] + '/*-noc.webp')):
    n = os.path.basename(f)[:-9]
    if n.startswith('mini'): continue
    i = Image.open(f); H = 48 * 8; a = np.asarray(i.convert('RGBA').resize((200, H), Image.BILINEAR), np.float32); k = (a[..., 3] > 70) & (a[..., :3].max(2) * a[..., 3] / 255 > 80); L = []; P = []
    for b in range(48):
        c = k[b * 8:b * 8 + 8].any(0); x = np.flatnonzero(c); L.append(int(min(50, x[0] if len(x) else 50))); P.append(int(min(50, 199 - x[-1] if len(x) else 50)))
    W[n] = [L, P]
json.dump(W, open(sys.argv[2], 'w'))
