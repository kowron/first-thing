"""NACZYNIA I NERWY PREPARATU: nerwy VII i VIII w prawdziwym przewodzie słuchowym wewnętrznym, nerw twarzowy aż do ślinianki, tętnica szyjna, zatoka esowata z opuszką, tętnica oponowa środkowa"""
from ksztalt import *; U=wczytaj_bryly('ucho',pelne=True); W0=wczytaj_tk('ucho_tkanka'); N={}
S_nad=lambda g,F,p: g.nad(F,p)
def ramka(P):
    T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]; a=np.cross(T[0],[0,0,1.]); a/=np.linalg.norm(a); A=[a]
    for i in range(1,len(P)): a=A[-1]-T[i]*(A[-1]@T[i]); A.append(a/np.linalg.norm(a))
    A=np.array(A); return T,A,np.cross(T,A)
def pusta(P,r,gr=.22,boki=24,konce=(1,1),gl=2.6,falo=0.,spl=None):
    """naczynie z widoczną ścianą na przeciętych końcach: gr – grubość ściany jako część promienia, gl – jak głęboko widać światło; spl(s) – (kierunek, ułamek) spłaszczenia. w: 0 ściana, 1 światło"""
    P=np.asarray(P,float); r=np.broadcast_to(np.asarray(r,float),(len(P),)); T,A,B=ramka(P); f=np.linspace(0,2*np.pi,boki,endpoint=False); c,s=np.cos(f),np.sin(f); d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; rn=np.random.default_rng(5); fa=nd.gaussian_filter(rn.standard_normal((len(P),boki)),(5,2),mode=('nearest','wrap')); fa=fa/fa.std()*falo; V,NN,WW,TT,o=[],[],[],[],0
    def pier(i0,rr,w,zn=1):
        nonlocal o
        K=A[i0][:,None]*c[None,:,None]+B[i0][:,None]*s[None,:,None]
        if spl is not None: k,u=spl; k=np.asarray(k,float)/np.linalg.norm(k); k=k[None]-T[i0]*(T[i0]@k)[:,None]; k/=np.linalg.norm(k,axis=1)[:,None]; K=K-(K*k[:,None]).sum(-1,keepdims=True)*k[:,None]*(1-u)
        v=P[i0][:,None]+K*(rr*(1+fa[i0]*(w<.5)))[...,None]; n=K/np.linalg.norm(K,axis=2)[...,None]*zn; m=len(i0); q=np.arange(m-1)[:,None]*boki; k_=np.arange(boki)[None]; k2=(k_+1)%boki; t=np.concatenate([np.stack([q+k_,q+k2,q+boki+k_],-1).reshape(-1,3),np.stack([q+k2,q+boki+k2,q+boki+k_],-1).reshape(-1,3)]); V.append(v.reshape(-1,3)); NN.append(n.reshape(-1,3)); WW.append(np.full(m*boki,w)); TT.append(zwrot(v.reshape(-1,3),t,n.reshape(-1,3))+o); o+=m*boki; return v
    i=np.arange(len(P)); pier(i,r[:,None]*np.ones(boki)[None],0.)
    for kon,k in ((0,konce[0]),(-1,konce[1])):
        if not k: continue
        j=i[d<=gl] if kon==0 else i[d[-1]-d<=gl][::-1]; j=j if len(j)>2 else (i[:3] if kon==0 else i[-3:][::-1]); g=np.linspace(0,1,len(j)); a=pier(j,(r[j]*(1-gr))[:,None]*np.ones(boki)[None]*(1-.10*g[:,None]),1.,-1)
        # pierścień ściany i dno światła
        e=j[0]; z=-T[e] if kon==0 else T[e]; K=A[e][None]*c[:,None]+B[e][None]*s[:,None]
        if spl is not None: k_=np.asarray(spl[0],float); k_=k_/np.linalg.norm(k_); k_=k_-T[e]*(T[e]@k_); k_/=np.linalg.norm(k_); K=K-np.outer(K@k_,k_)*(1-spl[1])
        v=np.r_[P[e]+K*(r[e]*(1+fa[e]))[:,None] if np.ndim(fa[e]) else P[e]+K*r[e],P[e]+K*r[e]*(1-gr)]; n=np.tile(z,(2*boki,1)); q=np.arange(boki); q2=(q+1)%boki; t=np.r_[np.c_[q,q2,boki+q],np.c_[q2,boki+q2,boki+q]]; V.append(v); NN.append(n); WW.append(np.full(2*boki,.12)); TT.append(zwrot(v,t,n)+o); o+=2*boki
        v=np.r_[a[-1],P[j[-1]][None]]; n=np.tile(z,(boki+1,1)); t=np.c_[q,q2,np.full(boki,boki)]; V.append(v); NN.append(n); WW.append(np.r_[np.ones(boki),1.]); TT.append(zwrot(v,t,n)+o); o+=boki+1
    v=np.concatenate(V); ob_=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; return dict(v=v,t=np.concatenate(TT),n=np.concatenate(NN),w=np.concatenate(WW),mm=np.stack([np.tile(f,len(v)//boki+1)[:len(v)]/(2*np.pi),np.r_[np.repeat(ob_,boki),np.zeros(len(v)-len(P)*boki)]],1),s=np.r_[np.repeat(np.arange(len(P)),boki),np.full(len(v)-len(P)*boki,-1)])
def peczek(P,r,ile,rw,ziarno,skret=.9,boki=8):
    """wiązka włókienek skręconych wokół osi"""
    rng=np.random.default_rng(ziarno); T,A,B=ramka(np.asarray(P,float)); L=[]; s=np.linspace(0,1,len(P)); r=np.broadcast_to(r,(len(P),))
    for i in range(ile): f=2*np.pi*i/max(1,ile-(ile>5))+rng.uniform(-.2,.2)+s*skret; q=0 if ile>5 and i==ile-1 else rng.uniform(.80,.98); g=np.interp(s,[0,.02,1],[1,1,1]); L.append(rura(P+(A*np.cos(f)[:,None]+B*np.sin(f)[:,None])*(q*np.maximum(r-rw*.9,0))[:,None],rw*rng.uniform(.88,1.12)*(r/r.max()),boki))
    return zloz(*L)
def wiazka(P,R,n,gl=.15,skret=1.1,boki=None,od=0.):
    """nerw jako wiązka pęczków: powierzchnia pożłobiona wzdłuż biegu (n – ile pęczków na obwodzie, gl – głębokość rowków), z płaskim przeciętym początkiem; w – rowki i środki pęczków na przekroju"""
    P=np.asarray(P,float); boki=boki or n*5; T,A,B=ramka(P); s=np.linspace(0,1,len(P)); f=np.linspace(0,2*np.pi,boki,endpoint=False); R=np.broadcast_to(np.asarray(R,float),(len(P),)); fz=n*(f[None]+skret*s[:,None]+.10*np.sin(s*9+od)[:,None])/2+od; c=np.abs(np.cos(fz)); q=1-gl*(1-c**.65); K=A[:,None]*np.cos(f)[None,:,None]+B[:,None]*np.sin(f)[None,:,None]; V=P[:,None]+K*(R[:,None]*q)[...,None]
    Vp=np.concatenate([V[:,-1:],V,V[:,:1]],1); a=np.gradient(V,axis=0); b=(Vp[:,2:]-Vp[:,:-2]); N_=np.cross(a,b); N_/=np.maximum(np.linalg.norm(N_,axis=2),1e-9)[...,None]; N_*=np.sign((N_*K).sum(-1).mean()); i=np.arange(len(P)-1)[:,None]*boki; k=np.arange(boki)[None]; k2=(k+1)%boki; t=np.concatenate([np.stack([i+k,i+k2,i+boki+k2],-1).reshape(-1,3),np.stack([i+k,i+boki+k2,i+boki+k],-1).reshape(-1,3)]); v=V.reshape(-1,3); nn=N_.reshape(-1,3); w=((1-c)**1.5*.8).reshape(-1); t=zwrot(v,t,nn); o=len(v)
    # przecięty początek: dwa pierścienie i środek, lekko wypukły
    L,NN,WW=[V[0]],[np.tile(-T[0],(boki,1))],[w[:boki]]
    for u,h in ((.62,.10),(.25,.16)): L.append(P[0]+K[0]*(R[0]*u*(1-gl*.5*(1-c[0])))[:,None]-T[0]*h*R[0]); NN.append(np.tile(-T[0],(boki,1))); WW.append(np.clip(.15+.5*np.abs(np.sin(n*(f+u*3)/2+u*5)),0,1))
    L.append((P[0]-T[0]*.17*R[0])[None]); NN.append(-T[0][None]); WW.append(np.array([.2])); k=np.arange(boki); k2=(k+1)%boki; tt=np.concatenate([np.concatenate([np.c_[j*boki+k,j*boki+k2,(j+1)*boki+k2],np.c_[j*boki+k,(j+1)*boki+k2,(j+1)*boki+k]]) for j in (0,1)]+[np.c_[2*boki+k,2*boki+k2,np.full(boki,3*boki)]]); vc=np.concatenate(L); nc=np.concatenate(NN); tt=zwrot(vc,tt,nc); return dict(v=np.concatenate([v,vc]),t=np.concatenate([t,tt+o]),n=np.concatenate([nn,nc]),w=np.concatenate([w,np.concatenate(WW)]))
def zlacz(*L):
    """kilka brył z polami v, t, n, w w jedną (w brakujące = 0)"""
    o=0; T_=[]
    for b in L: T_.append(np.asarray(b['t'])+o); o+=len(b['v'])
    return dict(v=np.concatenate([b['v'] for b in L]),t=np.concatenate(T_),n=np.concatenate([b['n'] for b in L]),w=np.concatenate([b.get('w',np.zeros(len(b['v']))) for b in L]))
jako=lambda q: dict(zip('vtn',q))
# ——— przewód słuchowy wewnętrzny: cztery pnie w czterech ćwiartkach; oś zmierzona na prawdziwym nerwie z tomografii ———
OS=np.array([(1.5,-74.6,1510.9),(5.5,-76.0,1510.8),(10,-77.7,1510.6),(14,-79.2,1510.4),(17,-80.0,1510.4),(20,-81.0,1510.4),(22.4,-81.8,1510.2)])
def pien(dy,dz,zb,koniec):
    """pień w ćwiartce (dy, dz) przewodu; ku mózgowiu zbiega się z sąsiadami (zb – ile z odsunięcia zostaje), na dnie wchodzi w swoje pole"""
    k=np.array([zb,zb*1.02,zb*1.1,.75,.9,1,1]); return linia(np.r_[OS+np.c_[0*k,dy*k,dz*k],koniec],.6)
SLI=pien(-1.05,-1.15,.62,[(23.0,-84.0,1509.0),(23.05,-85.2,1508.95)]); PG=pien(1.05,1.0,.62,[(24.4,-81.4,1511.0),(26.4,-81.6,1510.9)]); PD=pien(1.1,-1.1,.62,[(24.2,-80.9,1508.5),(26.0,-81.6,1507.9)]); SIN=linia([(20.6,-80.0,1509.0),(22.6,-79.3,1508.2),(25.2,-78.7,1507.4),(27.4,-78.6,1507.1)],.3)
rr=lambda L,a,b: np.interp(np.linspace(0,1,len(L)),[0,.55,.86,1],[a,a,b,b*.62])
N['nerw-slimakowy']=wiazka(SLI,rr(SLI,1.34,1.14),9,.14); N['nerw-przedsionkowy']=zlacz(wiazka(PG,rr(PG,1.06,.84),7,.14,.9,od=1.),wiazka(PD,rr(PD,1.02,.74),7,.14,.8,od=2.),jako(rura(SIN,.20,8)))
VII=pien(-1.15,1.35,.95,[(23.0,-83.6,1512.0),(24.3,-85.8,1511.9),(25.5,-87.5,1511.5)]); f7=U['nerw-twarzowy']; ZEJ=linia([(35.6,-79.4,1493.2),(35.9,-79.9,1490.6),(36.8,-80.9,1487.2),(38.9,-83.0,1483.9),(41.9,-86.0,1481.8),(45.2,-88.9,1480.9)],.6); G1=linia([(44.4,-88.2,1481.1),(47.2,-91.0,1482.2),(50.4,-94.4,1484.0)],.6); G2=linia([(44.4,-88.2,1481.1),(47.4,-90.4,1479.4),(50.6,-93.2,1476.6)],.6)
fv,ft=np.asarray(f7['v'],float),np.asarray(f7['t']); N['nerw-twarzowy']=zlacz(wiazka(VII,np.interp(np.linspace(0,1,len(VII)),[0,.6,.9,1],[.95,.93,.78,.72]),6,.13,1.2,od=.5),jako((fv,ft,normalne(fv,zwrot(fv,ft,normalne(fv,ft)))))); N['nerw-twarzowy-zewn']=jako(zloz(rura(ZEJ,np.linspace(1.18,1.05,len(ZEJ)),14),rura(G1,np.linspace(.82,.60,len(G1)),10),rura(G2,np.linspace(.78,.56,len(G2)),10))); N['nerw-posredni']=jako(rura(pien(.05,1.25,1.0,[(23.0,-83.0,1511.6),(24.2,-85.2,1511.6),(25.3,-86.9,1511.4)]),.26,8))
# ——— tętnica szyjna wewnętrzna: przez kanał, z przeciętymi końcami ———
ICA=linia([(22.8,-90.6,1471.5),(22.2,-89.6,1479),(21.2,-88.3,1487),(20.5,-87.7,1494),(20.4,-87.3,1499),(19.4,-87.8,1502.8),(16.4,-89.2,1505.1),(12,-91.1,1505.8),(8,-92.6,1505.8),(4.2,-93.6,1505.9),(.4,-94.1,1506.7)],.75); N['tetnica-szyjna']=pusta(ICA,np.interp(np.linspace(0,1,len(ICA)),[0,.3,.6,1],[3.05,3.05,3.0,2.75]),.24,falo=.018)
# ——— zatoka esowata → opuszka → żyła szyjna wewnętrzna ———
Z_=np.array([(51.4,-53.0,1513.4,3.3),(50.6,-58.5,1512.6,3.35),(49.4,-63.6,1509.6,3.4),(47.6,-67.0,1504.4,3.4),(43.6,-68.4,1499.6,3.3),(37.2,-68.6,1496.8,3.15),(30.8,-68.7,1495.7,3.0),(25.8,-69.9,1495.1,2.9),(22.2,-72.9,1494.9,2.95),(21.3,-76.2,1494.8,3.2),(21.8,-78.4,1493.0,3.5),(22.8,-79.3,1489.8,3.65),(24.0,-79.6,1486,3.6),(25.2,-79.3,1480,3.5),(26.2,-78.8,1473,3.4)]); ZE=linia(Z_,.8); zy=pusta(ZE[:,:3],ZE[:,3],.13,falo=.022,gl=3.); from scipy.spatial import cKDTree
def czesc(b,L,przed):
    """dzieli rurę na odcinki według najbliższego punktu osi: przed – granice (numery punktów)"""
    q0=b['s'][b['t']]; q=np.where((q0<0).any(1),cKDTree(L).query(b['v'][b['t']].mean(1))[1],q0.min(1)); k=np.searchsorted(przed,q,side='right'); W=[]
    for i in range(len(przed)+1): t=b['t'][k==i]; uz,j=np.unique(t,return_inverse=True); W.append({e:(j.reshape(-1,3) if e=='t' else np.asarray(b[e])[uz]) for e in b if e!='s'})
    return W
gdzie=lambda p: int(np.argmin(np.linalg.norm(ZE[:,:3]-np.array(p,float),axis=1))); N['zatoka-esowata'],N['opuszka'],N['zyla-szyjna']=czesc(zy,ZE[:,:3],[gdzie((22.4,-73.2,1497.2)),gdzie((23.4,-79.5,1488.4))])
# ——— tętnica oponowa środkowa: w rowkach łuski ———
Hh=float(os.environ.get('H','.25')); xi=np.load(f"{ROB}/kosc_skl_{Hh}.npz")['xi']; Sy=np.linspace(-122,-44,xi.shape[0]+1)[:-1];  XI=lambda y,z: nd.map_coordinates(xi,[(np.asarray(y)+122)/Hh,(np.asarray(z)-1462)/Hh],order=1); L=[]
for P in OPONOWA:
    q=linia([(y,z,0,r) for y,z,r in P],.5); x=XI(q[:,0],q[:,1])-.10*q[:,3]; p=np.c_[x,q[:,0],q[:,1]]; gl=skora(p[:,1],p[:,2])-p[:,0]; ok=obrys(p[:,1],p[:,2])+UKOS*gl/1.08<.25; p,rq=p[ok],q[ok,3]
    if len(p)>4: L.append(rura(p,rq*.92,10))
N['oponowa']=jako(zloz(*L))
# ——— więzadła kosteczek i wyrostek przedni młoteczka (te same co w spacerze) ———
for q in ('wiezadlo-przednie-mloteczka','wiezadlo-boczne-mloteczka','wiezadlo-tylne-kowadelka'): v,t=np.asarray(U[q]['v'],float),np.asarray(U[q]['t']); t=zwrot(v,t,normalne(v,t)); N[q]=dict(v=v,t=t,n=normalne(v,t))
# ——— trąbka słuchowa: w kości otwarta rynna wyścielona błoną śluzową, dalej krótki odcinek chrzęstny przecięty w poprzek ———
os_=np.array([(29,-91.6,1505),(25.4,-96.2,1502.9),(19.75,-103.4,1497.6),(14.26,-110.4,1491.4)]); kt=os_[2]-os_[1]; kt/=np.linalg.norm(kt); cz=os_[2]+kt*1.6; pocz=os_[1]+kt*1.1            # kierunek trąbki, miejsce cięcia, brzeg kości
a,b=np.minimum(os_[1],cz)-7,np.maximum(os_[0],cz)+6; g=Grid((a[0],b[0]),(a[1],b[1]),(a[2],b[2]),.15); x,y,z=g.os3(); lum=nd.gaussian_filter(swiatlo_trabki(g),1.2).astype('f4'); wz_=lambda p: ((x-p[0])*kt[0]+(y-p[1])*kt[1]+(z-p[2])*kt[2]).astype('f4'); kon_,pcz=wz_(cz),-wz_(pocz)
up=np.array([0,0,1.])-kt*kt[2]; up/=np.linalg.norm(up); me=np.cross(kt,up); me*=-np.sign(me[0]); s_=wz_(pocz); ax=[pocz[i]+s_*kt[i] for i in range(3)]; U_=(x-ax[0])*up[0]+(y-ax[1])*up[1]+(z-ax[2])*up[2]; M_=(x-ax[0])*me[0]+(y-ax[1])*me[1]+(z-ax[2])*me[2]; kat=np.degrees(np.arctan2(U_,M_)).astype('f4')                    # 0 – ku środkowi głowy, 90 – w górę
fal=(np.sin(x*2.1+y*1.3)+np.sin(z*2.6-y*1.9))*.09; hak=np.abs((kat-52+180)%360-180)-112; R_=np.maximum(np.hypot(U_,M_),.6)             # haczyk chrząstki: ściana przyśrodkowa i sklepienie zachodzące na bok
chz=smax(smax(np.abs(lum-.78-.5*fal)-.50-.16*np.clip(-hak/110,0,1),hak*R_*.0174,.35),smax(kon_,pcz+.6*fal,.1),.12); bl=smax(smax(np.abs(lum-.42)-.26,-(hak*R_*.0174+.55),.25),smax(kon_,pcz+.9,.1),.12); bl=smax(bl,-(chz-.02),.05)
for nz,F,il in (('trabka-chrzastka',chz,3200),('trabka-blona',bl,1800)): v,t,n=siatka_z(g,F,il,najw='duze'); N[nz]=dict(v=v,t=t,n=n)
v,t,n=siatka_z(g,lum-.02,5200); f=np.minimum(-S_nad(g,kon_,v)-.01,-okno(*v.T)); jm=g.bryla(U['jama-bebenkowa']['v'],U['jama-bebenkowa']['t'],2.); f=np.minimum(f,S_nad(g,jm,v)-.02); q=przytnij(v,t,f,n,0.); N['trabka-sluzowka']=dict(v=np.asarray(q[0]),t=np.asarray(q[1])[:,::-1],n=-np.asarray(q[2])/np.maximum(np.linalg.norm(q[2],axis=1),1e-9)[:,None])
[print(k,len(w['t']),np.round(w['v'].min(0),1),np.round(w['v'].max(0),1)) for k,w in N.items()]; print('razem',sum(len(w['t']) for w in N.values()))
if __name__=='__main__':
    import pickle; pickle.dump(N,open(ROB+'/rurki.pkl','wb')); log('rurki')
    np.savez(ROB+'/osie.npz',ica=np.c_[ICA,np.interp(np.linspace(0,1,len(ICA)),[0,.3,.6,1],[3.05,3.05,3.0,2.75])],zyla=ZE,pwewn=linia(OS[2:],.25))
