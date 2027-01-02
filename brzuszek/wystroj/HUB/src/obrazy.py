# PNG z obrazy.js -> WebP (z przezroczystością). ./venv/bin/python obrazy.py
import glob, os
from PIL import Image
s = 0
for p in sorted(glob.glob('../img/*.png')):
    q = 62 if 'zorza' in p else 80 if '-tel-' in p or 'art-' in p else 76
    o = p[:-3]+'webp'; Image.open(p).convert('RGBA').save(o, 'WEBP', quality=q, alpha_quality=88, method=6); os.remove(p); n = os.path.getsize(o); s += n; print(os.path.basename(o), n//1024, 'KB')
print('razem', s//1024, 'KB')
