"""python3 narz/domark.py KATALOG świat WYJ – telefon (dwa kawałki 1:1) i komputer obok siebie"""
import sys, os
from PIL import Image
K, w, o = sys.argv[1:4]; y0 = int(sys.argv[4]) if len(sys.argv) > 4 else 1080
if os.path.exists(K + '/tel_%s.png' % w):
    a = Image.open(K + '/tel_%s.png' % w).convert('RGB'); S = Image.new('RGB', (780 * 2 + 10, 1900), 'white')
    S.paste(a.crop((0, y0, 780, y0 + 1900)), (0, 0)); S.paste(a.crop((0, y0 + 1900, 780, y0 + 3800)), (790, 0)); S.save(o + '.png')
if os.path.exists(K + '/kom_%s.png' % w):
    b = Image.open(K + '/kom_%s.png' % w).convert('RGB'); b.crop((0, 600, 1600, 2100)).save(o + 'k.png')
