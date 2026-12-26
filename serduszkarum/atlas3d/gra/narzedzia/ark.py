import sys; from PIL import Image
o, n, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); L = sys.argv[4:]; I = [Image.open(x).convert('RGB') for x in L]; I = [i.resize((w, round(i.height*w/i.width)), Image.LANCZOS) for i in I]; h = max(i.height for i in I); A = Image.new('RGB', (w*n+4*(n-1), (h+4)*((len(I)+n-1)//n)), 'white')
for k, i in enumerate(I): A.paste(i, ((k % n)*(w+4), (k//n)*(h+4)))
A.save(o, quality=90)
