"""BŁONA BĘBENKOWA: malowany obraz obu stron (zewnętrzna: rękojeść młoteczka prześwitująca przez błonę, wyrostek boczny, fałdy, część wiotka, stożek świetlny, promieniste i okrężne włókna; wewnętrzna: błona śluzowa) i siatka z położeniem na obrazie"""
import sys; sys.argv=['x']
from siec import *; from malarz import rgb,miks,kl,gst; from PIL import Image; import pickle
SZ,PXM_=512,44.; W=wczytaj_tk('ucho_tkanka'); b=W['blona-bebenkowa']; c=b['v'].mean(0); n=np.linalg.svd(b['v']-c,full_matrices=False)[2][2]; n=n*np.sign(n[0]); e1=np.array([0,-1.,0]); e1-=n*(e1@n); e1/=np.linalg.norm(e1); e2=np.cross(n,e1); e2*=np.sign(e2[2])          # płaszczyzna błony: n – ku przewodowi, e1 – ku przodowi, e2 – w górę
r=np.random.default_rng(6)
g=(np.arange(SZ)+.5-SZ/2)/PXM_; U,V=[a.astype('f4') for a in np.meshgrid(g,g,indexing='ij')]             # U – ku przodowi, V – w górę (mm)
def szum(mm): a=nd.gaussian_filter(r.standard_normal((SZ,SZ)).astype('f4'),mm*PXM_/2.2); return a/a.std()
import fast_simplification as fs; v0,n0=np.asarray(b['v'],float),np.asarray(b['n']); v,t=fs.simplify(v0.astype('f4'),np.asarray(b['t']).astype('i4'),target_count=4200,agg=3); v=v.astype(float); t=t.astype(int); from scipy.spatial import cKDTree; b={'n':n0[cKDTree(v0).query(v)[1]],'a':np.ones(len(v))}; q=np.c_[(v-c)@e1,(v-c)@e2]
# obrys błony: największy promień w każdym kierunku
f=np.arctan2(q[:,1],q[:,0]); R=np.hypot(q[:,0],q[:,1]); kub=np.linspace(-np.pi,np.pi,181); kr=np.array([R[np.abs((f-k+np.pi)%(2*np.pi)-np.pi)<.05].max() for k in kub]); kr=nd.gaussian_filter1d(kr,1.2,mode='wrap'); F=np.arctan2(V,U); br=np.interp(F,kub,kr)-np.hypot(U,V)                       # odległość od brzegu (mm, dodatnia w środku)
PEP,WB=np.array([.72,-1.95]),np.array([1.98,3.12])                       # pępek błony i wyrostek boczny młoteczka (zmierzone na młoteczku)
def odc(A,B): A,B=np.asarray(A,float),np.asarray(B,float); d=B-A; s=np.clip(((U-A[0])*d[0]+(V-A[1])*d[1])/(d@d),0,1); return np.hypot(U-A[0]-s*d[0],V-A[1]-s*d[1]),s,((U-A[0])*d[1]-(V-A[1])*d[0])/np.linalg.norm(d)
def krzywa(P,w): from scipy.spatial import cKDTree; L=linia([(x,y,0,0) for x,y in P],.04)[:,:2]; d,i=cKDTree(L).query(np.c_[U.ravel(),V.ravel()]); return d.reshape(U.shape),(i/len(L)).reshape(U.shape)
rad=np.hypot(U-PEP[0],V-PEP[1]); fi=np.arctan2(V-PEP[1],U-PEP[0])
wl=np.interp(fi.ravel(),np.linspace(-np.pi,np.pi,721),nd.gaussian_filter1d(r.standard_normal(721),1.1,mode='wrap')).reshape(fi.shape).astype('f4'); wl=wl/wl.std(); ok_=np.interp(br.ravel(),np.linspace(-1,6,500),nd.gaussian_filter1d(r.standard_normal(500),1.6)).reshape(br.shape).astype('f4'); ok_=ok_/ok_.std()
def strona(zewn):
    b_=miks('#D8D5D0','#C9BFB7',kl(gst(1.6,.1,br)*.8+.10*szum(.9))); b_=miks(b_,'#CFA99C',kl(.34*gst(-.2,-2.4,U)*gst(1.0,3.4,V)+.26*gst(-2.0,-4.2,V)+.10*szum(1.4))); h=np.full(U.shape,.5,'f4')
    b_=b_*(1+.012*wl*gst(.3,1.6,rad)*gst(.1,.7,br)+.010*ok_*gst(2.4,.6,br))[...,None]; h+=.020*wl*gst(.3,1.6,rad)+.02*ok_*gst(2.2,.6,br)
    if zewn:                                              # prześwitujące: odnoga długa kowadełka, wzgórek, nisza okienka ślimaka
        d,s,_=odc((-.75,2.9),(-1.25,.55)); b_=miks(b_,'#E6D8C0',gst(.42,.12,d)*.34*(1-.4*s)); b_=miks(b_,'#A98A80',np.exp(-(((U+2.1)/.62)**2+((V+1.5)/.55)**2))*.26); b_=miks(b_,'#E2C9BA',np.exp(-(((U+.9)/1.5)**2+((V+.4)/1.3)**2))*.22)
    # część wiotka nad fałdami
    pf=krzywa([(3.7,2.1),(2.9,2.75),(1.98,3.12)],1); tf=krzywa([(1.98,3.12),(.9,3.35),(-.3,3.5),(-1.6,3.3),(-2.6,2.9)],1); lin=np.where(U>WB[0],V-(3.12-.20*(U-1.98)-.24*(U-1.98)**2),V-(3.12+.27*(1.98-U)-.068*(1.98-U)**2)); wi=gst(-.10,.25,lin); b_=miks(b_,'#D9A898',wi*.78); b_=miks(b_,'#E3BCAD',wi*kl(.3+.25*szum(.5))*.6)
    for d,s in (pf,tf): b_=miks(b_,'#EFE6D8',np.exp(-(d/.10)**2)*(1-.55*np.abs(2*s-1))*.75); h+=.12*np.exp(-(d/.13)**2)
    # rękojeść młoteczka i wyrostek boczny
    d,s,bok=odc(PEP,WB); sz=.20+.13*s; m=gst(sz+.09,sz-.07,d); b_=miks(b_,'#E9DABD',m*(.80 if zewn else .35)); b_=miks(b_,'#F5ECD8',np.exp(-((bok-.03)/.09)**2)*m*.6); h+=.20*np.sqrt(kl(1-(d/(sz+.05))**2)); dp=rad; b_=miks(b_,'#EDE1C9',gst(.44,.20,dp)*.6); h-=.10*np.exp(-(dp/.9)**2)
    dw=np.hypot(U-WB[0],V-WB[1]); b_=miks(b_,'#F6EFE1',gst(.44,.24,dw)*.9); h+=.26*np.sqrt(kl(1-(dw/.46)**2))
    # naczynia: wzdłuż rękojeści i promieniste od obwodu
    for x,a in ((.30,.55),(.42,.3),(-.33,.3)): b_=miks(b_,'#B9685B',np.exp(-((bok-x-.03*np.sin(s*17)-.02*szum(.35))/.030)**2)*gst(.02,.2,s)*gst(1.02,.9,s)*(d<.7)*a)
    for k in range(26):
        a0=r.uniform(-np.pi,np.pi); dl=r.uniform(.5,1.7); x=((fi-a0+np.pi)%(2*np.pi)-np.pi)*rad+.05*np.sin(rad*r.uniform(3,6)+r.uniform(0,6)); b_=miks(b_,'#BE7466',np.exp(-(x/.026)**2)*gst(dl,.15,br)*.42*(1-wi*.4))
    pz=gst(.62,.34,br)*gst(.35,-.1,lin); b_=miks(b_,'#EEE6D8',pz*.9); h+=.16*pz; b_=miks(b_,'#C59A8C',gst(.10,-.08,br)*.7)
    if zewn:                                              # stożek świetlny: wierzchołek w pępku, podstawa z przodu i u dołu
        k=np.array([.56,-.83]); k/=np.linalg.norm(k); w=(U-PEP[0])*k[0]+(V-PEP[1])*k[1]; p=(U-PEP[0])*k[1]-(V-PEP[1])*k[0]; sz=.06+.36*np.clip(w,0,3); st=gst(sz+.16,sz-.10,np.abs(p))*gst(.05,.35,w)*gst(2.75,2.2,w); b_=miks(b_,'#FFFEFB',kl(st*(.80+.10*wl))*.88)
        b_=miks(b_,'#F7F5F0',np.exp(-(((U+1.6)/1.3)**2+((V-1.6)/1.5)**2))*.20)
    else: b_=miks(b_,'#D3A598',kl(.30+.10*szum(1.)))
    return np.clip(b_,0,1),np.clip(h,0,1)
fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); fc=v[t].mean(1); zw=(fn@n)*1.
# siatka ma zgodne ze sobą normalne: strona zewnętrzna patrzy ku przewodowi
zn=np.sign((np.asarray(b['n'])[t].mean(1)*fn).sum(1)); zew=(zw*zn)>0; W_=[]
for m,x0 in ((zew,0),(~zew,SZ+24)): tt=t[m]; uz,i=np.unique(tt,return_inverse=True); W_.append(dict(v=v[uz],t=i.reshape(-1,3),n=np.asarray(b['n'])[uz],a=np.asarray(b['a'])[uz],pix=np.c_[q[uz,0]*PXM_+SZ/2+x0,q[uz,1]*PXM_+SZ/2]))
o=len(W_[0]['v']); S_={k:(np.concatenate([W_[0]['t'],W_[1]['t']+o]) if k=='t' else np.concatenate([W_[0][k],W_[1][k]])) for k in W_[0]}
A,hA=strona(True); C_,hC=strona(False); im=np.concatenate([A,np.repeat(A[-1:],12,0),np.repeat(C_[:1],12,0),C_],0); hi=np.concatenate([hA,np.repeat(hA[-1:],12,0),np.repeat(hC[:1],12,0),hC],0); pickle.dump(dict(siatka=S_,kol=im.astype('f4'),h=hi.astype('f4')),open(ROB+'/blona.pkl','wb'))
Image.fromarray((im*(.9+.2*hi[...,None])).clip(0,1).transpose(1,0,2)[::-1].__mul__(255).astype('u1')).save(ROB+'/blona.png'); log('błona',im.shape,len(S_['t']),'zewn',zew.sum())
