"""jark.py wynik.jpg szer kolumny plik… – arkusz zrzutów"""
import sys; from PIL import Image
w, sz, kol, f = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]; im = [Image.open(x).convert('RGB') for x in f]; im = [i.resize((sz, round(i.size[1]*sz/i.size[0]))) for i in im]; h = max(i.size[1] for i in im); o = Image.new('RGB', (sz*min(kol, len(im)), h*((len(im)+kol-1)//kol)))
for n, i in enumerate(im): o.paste(i, (sz*(n % kol), h*(n//kol)))
o.save(w, quality=86)
