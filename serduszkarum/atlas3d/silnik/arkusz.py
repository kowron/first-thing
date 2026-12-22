"""python3 silnik/arkusz.py wynik.jpg kolumny szerokość plik… – składa zrzuty w jeden arkusz do oglądania (z nazwami)."""
import sys, os
from PIL import Image, ImageDraw, ImageFont
out, kol, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); L = sys.argv[4:]; I = []
for f in L:
    im = Image.open(f).convert('RGB'); im = im.resize((w, round(im.height*w/im.width)), Image.LANCZOS); d = ImageDraw.Draw(im); t = os.path.basename(f).rsplit('.', 1)[0]; F = ImageFont.load_default(15); b = d.textbbox((0, 0), t, font=F); d.rectangle((0, im.height-20, b[2]+10, im.height), fill=(255, 220, 60)); d.text((5, im.height-19), t, fill=(0, 0, 0), font=F); I.append(im)
R = [I[i:i+kol] for i in range(0, len(I), kol)]; H = sum(max(i.height for i in r)+4 for r in R); A = Image.new('RGB', (kol*(w+4), H), (120, 120, 120)); y = 0
for r in R:
    for j, i in enumerate(r): A.paste(i, (j*(w+4), y))
    y += max(i.height for i in r)+4
A.save(out, quality=88); print(out, A.size)
