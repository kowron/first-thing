"""wyg_ark.py wynik.jpg szer kolumny plik… – arkusz z podpisami nazw plików"""
import sys, os; from PIL import Image, ImageDraw, ImageFont
w, sz, kol, f = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 14); im = []
for x in f:
    i = Image.open(x).convert('RGB'); i = i.resize((sz, round(i.size[1]*sz/i.size[0])), Image.LANCZOS); d = ImageDraw.Draw(i); t = os.path.splitext(os.path.basename(x))[0]; b = d.textbbox((0, 0), t, font=F); d.rectangle((0, i.size[1]-20, b[2]+10, i.size[1]), fill=(0, 0, 0)); d.text((5, i.size[1]-19), t, font=F, fill=(255, 255, 255)); im.append(i)
h = max(i.size[1] for i in im); o = Image.new('RGB', (sz*min(kol, len(im)), h*((len(im)+kol-1)//kol)))
for n, i in enumerate(im): o.paste(i, (sz*(n % kol), h*(n//kol)))
o.save(w, quality=86); print(w, o.size)
