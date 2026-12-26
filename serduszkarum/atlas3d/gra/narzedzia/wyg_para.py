"""wyg_para.py wynik.jpg szer nazwa… – pary przed (góra) / po (dół) z podglad/wyg/przed i /po"""
import sys, os; from PIL import Image, ImageDraw, ImageFont
D='/'.join(os.path.abspath(__file__).split('/')[:-2])+'/podglad/wyg/'; w, sz, N = sys.argv[1], int(sys.argv[2]), sys.argv[3:]; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 17); kol=5; W=[]
for n in N:
    P=[]
    for k,t in (('przed','przed'),('po','po')):
        i=Image.open(f'{D}{k}/{n}.jpg').convert('RGB'); i=i.resize((sz, round(i.size[1]*sz/i.size[0])), Image.LANCZOS); d=ImageDraw.Draw(i); s=f'{n[4:]} – {t}'; b=d.textbbox((0,0),s,font=F); d.rectangle((0,i.size[1]-26,b[2]+14,i.size[1]),fill=(40,20,50) if k=='przed' else (20,90,60)); d.text((7,i.size[1]-24),s,font=F,fill='white'); P.append(i)
    c=Image.new('RGB',(sz,2*P[0].size[1]+8),(255,255,255)); c.paste(P[0],(0,0)); c.paste(P[1],(0,P[0].size[1]+2)); W.append(c)
h=W[0].size[1]+8; r=(len(W)+kol-1)//kol; o=Image.new('RGB',(kol*(sz+6),r*h),(255,255,255))
for j,c in enumerate(W): o.paste(c,((j%kol)*(sz+6),(j//kol)*h))
o.save(w,quality=88); print(w,o.size)
