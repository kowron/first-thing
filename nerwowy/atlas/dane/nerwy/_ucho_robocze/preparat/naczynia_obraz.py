"""ściana tętnicy i żyły: malowany obraz rozwinięty z walca [obwód, długość]; przydanka jaśniejszymi płatami, delikatne prążki wzdłuż i w poprzek, drobne naczynia ściany"""
import sys; sys.argv=['x']
from uklad import ROB; from malarz import *; from PIL import Image; PXN=1/11.
def sciana(obw,dl,typ,z):
    D=Plotno(obw,dl,PXN,z,okres=True); k={'t':('#B4564C','#98403A','#D9AE9C','#7E2B27'),'z':('#74809F','#59658C','#B3B8C6','#474F78')}[typ]
    b=miks(k[0],k[1],kl(.42+.16*D.szum(3.2)+.12*D.szum(1.1)+.05*D.szum(.35))); pop=D.szum(.24,9.); wz=D.szum(1.9,.16); wz2=D.szum(.8,.12); b=b*(1+.020*pop+.022*wz2)[...,None]
    pl=kl(gst(.1,1.7,D.szum(4.2)+.55*wz+.25*D.szum(1.2)))*(.36 if typ=='t' else .30); b=miks(b,k[2],pl); b=miks(b,k[2],kl((wz2-1.2)*.5)*.22)
    r=D.szum(2.6)+.35*D.szum(.9); zy=np.exp(-(r/.050)**2)*kl(.25+.6*gst(-.6,1.,D.szum(4.))); b=miks(b,k[3],zy*.50); r2=D.szum(1.5)+.3*D.szum(.6); b=miks(b,k[3],np.exp(-(r2/.045)**2)*gst(.2,1.3,D.szum(3.))*.32)
    h=.5+.05*wz+.05*wz2+.03*pop+.10*pl+.08*zy; return np.clip(b,0,1),np.clip(nd.gaussian_filter(h,.8,mode=('wrap','nearest')),0,1)
O_=np.load(ROB+'/osie.npz'); dl=lambda a: np.linalg.norm(np.diff(a[:,:3],axis=0),axis=1).sum(); L1,L2=dl(O_['ica']),dl(O_['zyla']); print('długości',L1.round(1),L2.round(1))
a,ha=sciana(18.8,L1,'t',11); b,hb=sciana(20.6,L2,'z',12); np.savez(ROB+'/naczynia.npz',a=a.astype('f4'),ha=ha.astype('f4'),b=b.astype('f4'),hb=hb.astype('f4'),L=[L1,L2]); print(a.shape,b.shape)
W=max(a.shape[1],b.shape[1]); I=np.ones((a.shape[0]+b.shape[0]+10,W,3)); I[:a.shape[0],:a.shape[1]]=a*(.8+.4*ha[...,None]); I[a.shape[0]+10:,:b.shape[1]]=b*(.8+.4*hb[...,None]); Image.fromarray((np.clip(I,0,1)*255).astype('u1')).save(ROB+'/naczynia.png')
