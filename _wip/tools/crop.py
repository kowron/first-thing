import sys
from PIL import Image
# usage: crop.py in.png out_prefix y0 height [scale]
src, pref, y0, h = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
scale = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
im = Image.open(src)
W, H = im.size
y1 = min(H, y0 + h)
c = im.crop((0, y0, W, y1))
if scale != 1.0:
    c = c.resize((int(c.width * scale), int(c.height * scale)), Image.LANCZOS)
out = f"{pref}-{y0}.png"
c.save(out)
print(out, c.size)
