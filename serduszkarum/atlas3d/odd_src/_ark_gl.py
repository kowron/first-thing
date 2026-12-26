"""python3 odd_src/_ark_gl.py KATALOG arkusz kolumny x0,y0,x1,y1 szer id… → podglad/KATALOG/arkusz.jpg z podpisami"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
K = '/tmp/claude-0/s/560123589124/scratchpad/t3d/podglad/'+sys.argv[1]+'/'; kol = int(sys.argv[3]); box = tuple(map(int, sys.argv[4].split(','))); sz = int(sys.argv[5]); n = sys.argv[6:]; wy = int(sz*(box[3]-box[1])/(box[2]-box[0]))
im = Image.new('RGB', (sz*kol, (wy+18)*((len(n)+kol-1)//kol)), 'white'); d = ImageDraw.Draw(im); f = ImageFont.load_default(15)
for i, x in enumerate(n):
    p = (i % kol*sz, i//kol*(wy+18)); d.text((p[0]+4, p[1]), x, fill='black', font=f)
    if os.path.exists(K+x+'.jpg'): q = Image.open(K+x+'.jpg').convert('RGB'); im.paste(q.crop(box).resize((sz, wy), Image.LANCZOS), (p[0], p[1]+18))
im.save(K+sys.argv[2]+'.jpg', quality=85)
