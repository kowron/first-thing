"""KLOCEK BOKU GŁOWY: brzeg wycinka z warstwami, powierzchnia od środka (mięsień skroniowy, ślinianka, mięsień mostkowo-obojczykowo-sutkowy), pas skóry – siatki i malowany obraz"""
import sys,os; ARG=sys.argv[1:]; sys.argv=['x']
from kosc import *; from malarz import *; from PIL import Image; import io
Q0=np.load(f'{ROB}/kosc_{H}.npz'); E,E0=Q0['E'],Q0['E0']; PXM=12.5; px=1/PXM                          # pikseli na mm
NS_,NT_=690,140; ss=np.arange(NS_)/NS_*OBW; tt=np.linspace(0,20,NT_); SS_,TT_=np.meshgrid(ss,tt,indexing='ij'); e=S.nad(E,brzeg_p(SS_,TT_).reshape(-1,3)).reshape(SS_.shape); j=np.argmax(e<0,1); jest=(e<0).any(1); i=np.arange(NS_); e0,e1=e[i,np.maximum(j-1,0)],e[i,j]; tb=np.where(jest,tt[np.maximum(j-1,0)]+(tt[1]-tt[0])*np.clip(e0/np.maximum(e0-e1,1e-6),0,1),99.); wyg=nd.gaussian_filter1d(np.where(jest,tb,0),2.,mode='wrap')/np.maximum(nd.gaussian_filter1d(jest.astype(float),2.,mode='wrap'),1e-3); tb=np.where(jest,wyg,99.)
# ——— od środka: powierzchnia x(y, z) ———
GT=rbf([(-120,1470,16),(-108,1470,16.4),(-96,1470,16.8),(-84,1470,15.6),(-72,1470,14.6),(-60,1470,13.4),(-50,1470,12.2),(-120,1484,16.4),(-108,1484,17.4),(-96,1484,18.6),(-88,1484,17.2),(-76,1484,13),(-62,1484,12.4),(-50,1484,11.6),(-120,1498,16.4),(-108,1498,17),(-100,1498,16.6),(-90,1498,14),(-76,1498,10),(-62,1498,8),(-50,1498,7),(-118,1510,15.6),(-104,1510,15.6),(-97,1510,14.6),(-90,1512,11.4),(-118,1518,14),(-104,1518,12),(-70,1512,9),(-50,1512,8.5),(-118,1540,13),(-84,1545,12),(-50,1540,12),(-84,1458,15),(-100,1458,16)],.6)
hx_=.55; gy_,gz_=np.arange(-116,-49,hx_),np.arange(1463,1548,hx_); YY,ZZ=np.meshgrid(gy_,gz_,indexing='ij'); q=np.zeros((E.shape[1],E.shape[2]),'f4'); wn=E0<0; ost=E.shape[0]-1-np.argmax(wn[::-1],0); xl=np.where(wn.any(0),S.o[0][ost],-99); xp=np.where(wn.any(0),S.o[0][np.argmax(wn,0)],-99); wgl=(nd.distance_transform_edt(np.pad(wn.any(0),1,mode='edge'))[1:-1,1:-1]*H); pr_=lambda F: nd.map_coordinates(F.astype('f4'),[(YY-S.o[1][0])/H,(ZZ-S.o[2][0])/H],order=0,mode='nearest'); xl,xp,wgl=pr_(xl),pr_(xp),pr_(wgl)
rn=np.random.default_rng(8); gl=GT(YY,ZZ); gy,gz=grad(YY,ZZ); gg=np.sqrt(1+gy**2+gz**2); fal=nd.gaussian_filter(rn.standard_normal(YY.shape),5.); fal/=fal.std(); fal2=nd.gaussian_filter(rn.standard_normal(YY.shape),2.5); fal2/=fal2.std(); parot=gst(-84,-90,YY)*gst(1504,1498,ZZ); xs=sk_(YY,ZZ)-(gl+(.35+.45*parot)*fal+.30*parot*fal2)*gg
w_=gst(1.6,4.2,wgl); srodek_=np.maximum(xp+.9,.45*xl+.55*xp); kon=np.where(xl>0,(xl-.45)*w_+srodek_*(1-w_),-99); xm=np.maximum(xs,kon); xm=np.where(xm>xs,nd.gaussian_filter(xm,1.1),xm)          # pod samym brzegiem kości powierzchnia mięśnia wchodzi w jej głąb – bez szczeliny
                         # przy kości tkanka przylega do jej bocznej powierzchni
t_=(sk_(YY,ZZ)-xm)/gg; from scipy.interpolate import RegularGridInterpolator as RGI_; fx=RGI_((gy_,gz_),xm,bounds_error=False,fill_value=None); T_=np.linspace(4,24,161); S__,T__=np.meshgrid(ss,T_,indexing='ij'); q_=brzeg_p(S__,T__); r_=q_[...,0]-fx(q_[...,1:]); j=np.argmax(r_<0,1); i=np.arange(len(ss)); r0_,r1_=r_[i,np.maximum(j-1,0)],r_[i,j]; tk=T_[np.maximum(j-1,0)]+(T_[1]-T_[0])*np.clip(r0_/np.maximum(r0_-r1_,1e-6),0,1); tk=nd.gaussian_filter1d(tk,1.5,mode='wrap'); np.savez(ROB+'/brzeg.npz',ss=ss,tb=tb,tk=tk,e=e); print('koniec tkanek miękkich na brzegu',tk[tb>50].min().round(1),tk[tb>50].max().round(1)); pb=obrys(YY,ZZ)+UKOS*t_                                       # za brzegiem wycinka (dodatnie) powierzchni nie ma
print('od środka',YY.shape,'głębokość',t_[pb<0].min().round(1),t_[pb<0].max().round(1))
# ——— malowanie brzegu ———
LS=OBW; B=Plotno(LS,20.8,px,5,okres=True); s,t=B.X,B.Y; g1,g2=SK_GR(s).astype('f4'),TL(s).astype('f4'); fs=B.szum(6.)*.16+B.szum(2.2)*.10; g1=g1+.5*fs; g2=g2+fs*1.8; pc=np.cos(2*np.pi*(s/OBW))      # dół: s≈0, tył: 69, góra: 138, przód: 207
gora=gst(64,82,s)*gst(214,204,s)                                   # część z mięśniem skroniowym i łuską
wz=kl(gst(178,190,s)*gst(214,206,s)*.95+gst(92,80,s)*gora*.6)      # z przodu włókna mięśnia skroniowego idą wzdłuż brzegu
b,h=B.miesien(1.05,(1.,1.15),wz); B.kol=b; B.h=h
b2,h2=B.miesien(1.25,(1.1,1.),0.,('#9E4940','#78302A')); m=gst(8,14,s)*gst(70,62,s); B.klad(m,b2,h2)                       # tył i dół: mięsień mostkowo-obojczykowo-sutkowy
b3,h3=B.gruczol(1.5); m=np.maximum(gst(214,219,s),gst(7.5,3,s)); m=np.where(s>200,gst(214,219,s+.8*fs*4),gst(9,6,s+.8*fs*3)); B.klad(m,b3,h3)               # przód i dół: ślinianka przyuszna
bt,ht=B.tluszcz(1.8); war=gst(-.07,.07,8.4-s+1.3*B.szum(3.6)+.5*B.szum(1.2))*gst(4.6,6.6,s+1.0*B.szum(2.6)); B.klad(war*.9,bt,ht)                    # cienki klin tłuszczu między ślinianką a mięśniem
bp,hp=B.powiez(); pg=(.30+.30*gora)*(1+.30*B.szum(3.)+.12*B.szum(1.)); m=gst(g2-.04,g2+.04,t)*gst(g2+pg+.04,g2+pg-.04,t); B.klad(gst(g2+pg+.05,g2+pg-.03,t),bp,hp)                  # powięź
B.klad(gst(g2+.05,g2-.05,t),bt,ht)                                                                                                                            # tkanka podskórna
bs,hs_=B.skora(t,g1,1.,lambda x: gst(40,62,x)*gst(196,176,x)*.9+.10); B.klad(gst(g1+.05,g1-.05,t),bs,hs_)
ek=nd.map_coordinates(np.concatenate([e,e[:1]]),[B.X/(OBW/NS_),B.Y/(20/(NT_-1))],order=1,mode='nearest'); ok=gst(.40,.27,ek); B.klad(ok*.75,'#DFCDB8',.58)                                            # okostna przy kości
for q_ in [(187.6,4.7,.98,'t',1.,0),(191.2,4.9,1.10,'z',1.45,.5),(195.4,4.0,.40,'n',1.,0),(261.5,9.8,1.55,'t',1.,0),(267.6,10.6,2.05,'z',1.4,-.35),(255.6,11.4,.85,'n',1.15,.3),(16.6,4.5,1.25,'z',1.7,.12),(25.2,4.9,.62,'n',1.1,0),(52.6,3.9,.50,'t',1.,0),(121,4.4,.46,'t',1.,0),(123.0,4.55,.42,'z',1.5,.2),(151,4.1,.42,'t',1.,0)]: B.naczynie(*q_)
B.kol*=(1-.16*np.exp(-t/.16))[...,None]
# ——— malowanie powierzchni od środka: (y, z) ———
SY,SZ=gy_[-1]-gy_[0],gz_[-1]-gz_[0]; D=Plotno(SY,SZ,px,9); y,z=D.X+gy_[0],D.Y+gz_[0]
def obroc(P,kat):
    """pomocnicze płótno z włóknami biegnącymi pod kątem (stopnie od osi y)"""
    return P
class Wlokna(Plotno):
    pass
def wlokna(D,kat,ziarno,barwy):
    """mięsień widziany z boku: pęczki biegnące pod kątem kat(y, z) (stopnie, 0 – ku tyłowi, 90 – w górę), policzone jako szum rozciągnięty wzdłuż włókien"""
    r=np.random.default_rng(ziarno); a=r.standard_normal(D.ks).astype('f4'); c,s_=np.cos(np.radians(kat)),np.sin(np.radians(kat)); W=[]
    for sz_,dl,kr_ in ((.9,40,1.6),(2.2,90,2.5),(5.,150,5.)):
        f=nd.gaussian_filter(r.standard_normal(D.ks).astype('f4'),sz_); w=np.zeros(D.ks,'f4'); ii,jj=np.meshgrid(np.arange(D.ks[0]),np.arange(D.ks[1]),indexing='ij'); n=0
        for k in np.arange(-dl,dl+.1,kr_): w+=nd.map_coordinates(f,[ii+c*k,jj+s_*k],order=1,mode='mirror'); n+=1
        W.append((w-w.mean())/w.std())
    f1,f2,f3=W; b=miks(barwy[0],barwy[1],kl(.40+.20*f1+.20*f2+.16*f3)); b=miks(b,'#BE7768',kl((f2-.8)*.7)*.45); b=miks(b,'#D9B7A2',kl((f1+f3-2.6)*1.0)*.50); b=miks(b,'#66261F',kl((-f2-1.0)*.8)*.45); return b*(1+.02*r.standard_normal(D.ks).astype('f4')[...,None]),nd.gaussian_filter(kl(.46+.05*f1+.11*f2+.11*f3),.8)
kat_sk=90+np.degrees(np.arctan2(-(y+104),z-1494))*1.0                                      # mięsień skroniowy: wachlarz zbiegający się ku dołowi i do przodu
b,h=wlokna(D,kat_sk,21,('#A04A42','#78302A')); D.kol=b; D.h=h; bf,hf=D.powiez(); of=gst(-80,-66,y+.9*D.szum(5.))*gst(1500,1512,z); D.klad(of*.93,miks(bf,'#D8B9A2',kl(.3+.2*D.szum(1.2))),hf)
bm,hm=wlokna(D,np.full(D.ks,118.),22,('#9C473E','#742E28')); lin=(y+80)+.42*(1482-z); m=gst(-1.2,1.2,lin+1.1*D.szum(3.))*gst(1502,1494,z+.9*D.szum(3.)); D.klad(m,bm,hm); D.klad(m*gst(1488,1499,z+D.szum(2.))*.85,bf,hf)                      # przyczep ścięgnisty na wyrostku
bg,hg=D.gruczol(1.9); m2=gst(1.0,-1.4,lin+1.1*D.szum(3.))*gst(1506,1500,z+1.2*D.szum(3.)); D.klad(m2,bg,hg); bt,ht=D.tluszcz(1.9); pas=np.exp(-((lin-.1+1.1*D.szum(3.))/1.3)**2)*gst(1500,1492,z); D.klad(kl(pas*1.15)*.95,bt,ht)
D.klad(gst(1499,1503,z+1.2*D.szum(3.))*gst(1512,1507,z+1.2*D.szum(3.))*gst(-84,-92,y+D.szum(4.))*.95,bt,ht)
# ——— obraz: brzeg w dwóch pasach, pod nim powierzchnia od środka ———
SZ_A,ZAK=2048,10; n1=B.ks[0]//2; WY=max(2*(B.ks[1]+2*ZAK),0)+D.ks[1]+2*ZAK+4; print('obraz: brzeg',B.ks,'od środka',D.ks,'wysokość',WY)
def pas_(k0,k1): i=np.arange(k0-ZAK,k1+ZAK)%B.ks[0]; f=lambda A: np.pad(A[i],[(0,0),(ZAK,ZAK)]+([(0,0)] if A.ndim==3 else []),mode='edge'); return f(B.kol),f(B.h)
np.savez(ROB+'/klocek_obraz.npz',b_kol=B.kol.astype('f4'),b_h=B.h.astype('f4'),d_kol=D.kol.astype('f4'),d_h=D.h.astype('f4'),OBW=OBW); np.savez(ROB+'/klocek_geo.npz',xm=xm,pb=pb,gy=gy_,gz=gz_,t=t_,xl=xl)
im=lambda K,h: Image.fromarray((np.clip(K*(1+.35*(h[...,None]-.5)),0,1).transpose(1,0,2)[::-1]*255).astype('u1')); im(B.kol,B.h).save(ROB+'/brzeg.png'); im(D.kol,D.h).save(ROB+'/srodek.png'); log('namalowane')
