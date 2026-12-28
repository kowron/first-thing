"""Przekroje surowych etykiet wolumenu, z podpisami – do sprawdzania podziału z ../_miedzymozgowie.py. Przykład: import _miedzymozgowie as W; W.podziel(); odswiez(); ark([ciecie('y', y, 0, 28, -14, 18, k=12) for y in (-6, -14, -22, -30)], '/tmp/x.png', 2)"""
import sys; from pathlib import Path; TU=Path(__file__).resolve().parent; sys.path[:0]=[str(TU.parents[2]/'narzedzia'),str(TU.parent)]
import numpy as np, mozgowie as M
from PIL import Image, ImageDraw
import colorsys
E=M._w()['E']; et=M.etykiety()
def kol(k):
    r=np.random.default_rng(k*7+3); h=r.random(); return tuple(int(255*x) for x in colorsys.hsv_to_rgb(h,.35+.4*r.random(),.65+.33*r.random()))
def ciecie(os_,mm,x0,x1,y0,y1,k=14,podpis=True):
    # os_: 'y' czołowe: x poziomo, z pionowo ; 'z': x,y ; 'x': y,z
    A=M.AC; P=M.POCZ; i=lambda v,a:int(round((v+A[a]-P[a])/.5))
    if os_=='y': S=E[i(x0,0):i(x1,0), i(mm,1), i(y0,2):i(y1,2)]
    elif os_=='z': S=E[i(x0,0):i(x1,0), i(y0,1):i(y1,1), i(mm,2)]
    else: S=E[i(mm,0), i(x0,1):i(x1,1), i(y0,2):i(y1,2)]
    S=S.T[::-1]
    lut=np.array([kol(j) for j in range(256)],'u1'); lut[0]=255
    im=Image.fromarray(lut[S]).resize((S.shape[1]*k,S.shape[0]*k),0); d=ImageDraw.Draw(im)
    for j in np.unique(S):
        if j==0 or not podpis: continue
        q=np.argwhere(S==j)
        if len(q)<8: continue
        c=q[np.argmin(((q-q.mean(0))**2).sum(1))]; t=et[int(j)]['en']; t=t.replace(' nucleus of thalamus','').replace(' of thalamus','')[:22]
        d.text((c[1]*k-20,c[0]*k),t,fill=(0,0,0))
    d.text((4,4),f'{os_}={mm}',fill=(200,0,0))
    return im
def ark(L,o,kol=3):
    w=max(i.width for i in L); h=max(i.height for i in L); W=Image.new('RGB',(w*min(kol,len(L)),h*((len(L)+kol-1)//kol)),'white')
    for n,i in enumerate(L): W.paste(i,((n%kol)*w,(n//kol)*h))
    W.save(o); print(o,W.size)
def odswiez():
    global E, et; E=M._w()['E']; et=M.etykiety()
