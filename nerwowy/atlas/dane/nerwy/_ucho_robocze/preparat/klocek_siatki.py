"""siatki klocka: brzeg (pas z dwóch części), powierzchnia od środka, pas skóry; u – miejsce na obrazie"""
from ksztalt import *
GEO=np.load(ROB+'/klocek_geo.npz'); BRZ=np.load(ROB+'/brzeg.npz'); PX=1/12.5; ZAK=10; OBR=(2048,1648); WB=260
def siatka2(P,N,maska=None,**D):
    """siatka z tablicy punktów [i, j]"""
    n,m=P.shape[:2]; i=np.arange(n*m).reshape(n,m); a,b,c,d=i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]; t=np.concatenate([np.stack([a,b,c],-1).reshape(-1,3),np.stack([a,c,d],-1).reshape(-1,3)]); ok=np.ones(len(t),bool) if maska is None else maska.reshape(-1)[t].all(1); t=t[ok]; uz,k=np.unique(t,return_inverse=True); v=P.reshape(-1,3)[uz]; n_=N.reshape(-1,3)[uz]; return dict(v=v,t=zwrot(v,k.reshape(-1,3),n_),n=n_,**{q:w.reshape(n*m,*w.shape[2:])[uz] for q,w in D.items()})
def norm(P):
    a=np.gradient(P,axis=0); b=np.gradient(P,axis=1); n=np.cross(a,b); return n/np.maximum(np.linalg.norm(n,axis=2),1e-9)[...,None]
POD_KOSC=[]
def brzeg_siatka(ns=440,nt=12):
    POD_KOSC.clear()
    W=[]; L=OBW; tb=BRZ['tb']
    def koniec(s):
        return np.interp(np.mod(s,L),np.r_[BRZ['ss'],L],np.r_[BRZ['tk'],BRZ['tk'][0]])
    for k in range(2):
        s0,s1=k*L/2,(k+1)*L/2; s=np.linspace(s0,s1,ns//2+1); f=np.linspace(0,1,nt)**1.15; T=.36+f[None]*(koniec(s)[:,None]-.36); S_=np.repeat(s[:,None],nt,1); P=brzeg_p(S_,T); d=SRODEK-P[...,1:]; P[...,1:]+=d/np.linalg.norm(d,axis=-1)[...,None]*(.14*np.clip((T-2.5)/1.5,0,1))[...,None]; N=norm(P); N*=np.sign((N[...,1:]*(P[...,1:]-SRODEK)).sum(-1).mean()); u=np.stack([(ZAK+(S_-s0)/PX)/OBR[0],(ZAK+k*(WB+2*ZAK)+T/PX)/OBR[1]],-1); E_=nd.map_coordinates(np.concatenate([BRZ['e'],BRZ['e'][:1]]),[np.mod(S_,L)/(L/BRZ['e'].shape[0]),T/(20/(BRZ['e'].shape[1]-1))],order=1,mode='nearest'); b=siatka2(P,N,u=u,e=E_); mk=(b['e'][b['t']]<-.35).all(1); q=dict(v=b['v'],t=b['t'][mk],n=b['n'],u=b['u']); uz,i=np.unique(q['t'],return_inverse=True); POD_KOSC.append({**{e_:q[e_][uz] for e_ in 'vnu'},'t':i.reshape(-1,3)}); b['t']=b['t'][~mk]; b.pop('e'); b['koniec']=P[:,-1].copy(); W.append(b)
    for b in W:                                        # odchudzenie: obraz leży według (s, głębokość), więc wystarczy zostawić rzadszą siatkę z dala od kości
        uz,i=np.unique(b['t'],return_inverse=True); b.update({q:b[q][uz] for q in ('v','n','u')}); b['t']=i.reshape(-1,3)
    kon=np.concatenate([w_.pop('koniec')[:-1] for w_ in W]); o=len(W[0]['v']); wy={q:(np.concatenate([W[0]['t'],W[1]['t']+o]) if q=='t' else np.concatenate([W[0][q],W[1][q]])) for q in W[0]}; wy.update(koniec=kon,koniec_n=0*kon); return wy
def spod_siatka(rim=None,gladko=0.):
    """powierzchnia tkanek miękkich od środka; gladko – o ile oczek siatki rozmyć uskoki po kościach (wersja bez kości, do „trzech części”)"""
    y,z,xm,pb=GEO['gy'],GEO['gz'],GEO['xm'],GEO['pb']
    if gladko: m_=(pb<1.3).astype(float); g_=nd.gaussian_filter(xm*m_,gladko)/np.maximum(nd.gaussian_filter(m_,gladko),1e-6); w_=np.clip((-pb-.6)/2.4,0,1); w_=w_*w_*(3-2*w_); xm=xm*(1-w_)+g_*w_
    Yy,Zz=np.meshgrid(y,z,indexing='ij'); P=np.stack([xm,Yy,Zz],-1); N=norm(P); N*=-np.sign(N[...,0].mean())                     # ku środkowi głowy
    # brzeg siatki dociągnięty do brzegu wycinka: punkty tuż za nim cofają się na linię brzegu
    P2=P.copy(); m=(pb>0)&(pb<1.3); d=np.stack([Yy,Zz],-1)-SRODEK; r=np.linalg.norm(d,axis=-1); P2[...,1:][m]-=(d/r[...,None]*pb[...,None])[m]; b=siatka2(P2,N,maska=pb<1.3); import fast_simplification as fs; from scipy.spatial import cKDTree; v,t=fs.simplify(b['v'].astype('f4'),b['t'].astype('i4'),target_count=11000,agg=2); v=v.astype(float); n=b['n'][cKDTree(b['v']).query(v)[1]]; uz,i=np.unique(t,return_inverse=True); v,n,t=v[uz],n[uz],i.reshape(-1,3)
    if rim is not None: v,t,n=zszyj(v,t,n,rim['koniec'],rim['koniec_n'])
    return dict(v=v,t=zwrot(v,t,n),n=n,u=np.stack([(ZAK+(v[:,1]-y[0])/PX)/OBR[0],(2*(WB+2*ZAK)+ZAK+(v[:,2]-z[0])/PX)/OBR[1]],-1))
def brzegi(t):
    """krawędzie należące do jednego trójkąta: (trójkąt, wierzchołek a, wierzchołek b, wierzchołek naprzeciw)"""
    e=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); p=np.r_[t[:,2],t[:,0],t[:,1]]; nr=np.tile(np.arange(len(t)),3); k=np.sort(e,1); _,i,c=np.unique(k,axis=0,return_index=True,return_counts=True); i=i[c==1]; return nr[i],e[i,0],e[i,1],p[i]
def zszyj(v,t,n,L,Ln):
    """brzeg siatki dochodzi co do punktu do zamkniętej linii L (m×3): wierzchołki brzegowe przeskakują na najbliższe punkty linii, a trójkąty brzegowe dzielą się na wszystkich punktach między nimi"""
    from scipy.spatial import cKDTree; nr,a,b,p=brzegi(t); T_=cKDTree(L); w=np.unique(np.r_[a,b]); m=len(L); gdzie_=np.full(len(v),-1); gdzie_[w]=T_.query(v[w])[1]; V=np.concatenate([v,L]); N=np.concatenate([n,n[cKDTree(v).query(L)[1]]]); o=len(v); mapa=np.arange(len(v)); mapa[w]=o+gdzie_[w]; t2=mapa[t]; zost=np.ones(len(t),bool); nowe=[]
    for q,i,j,k in zip(nr,a,b,p):
        x,y=gdzie_[i],gdzie_[j]; d=(y-x)%m; krok=1 if d<=m//2 else -1; d=d if krok==1 else m-d; zost[q]=False
        c=[(x+krok*z)%m for z in range(d+1)]; nowe+=[(o+c[z],o+c[z+1],mapa[k]) for z in range(d)]
    t2=np.concatenate([t2[zost],np.array(nowe)]); t2=t2[(t2[:,0]!=t2[:,1])&(t2[:,1]!=t2[:,2])&(t2[:,0]!=t2[:,2])]; uz,i=np.unique(t2,return_inverse=True); return V[uz],i.reshape(-1,3),N[uz]
ZAKL=2.6; STARY=((-83.5,1505.5),36.,45.,2.7)
def promien_starego(y,z):
    """odległość od brzegu dawnego wycinka skóry (mm wzdłuż promienia, ujemna w środku)"""
    (cy,cz),pa,pb,w=STARY; a,b=y-cy,z-cz; r=np.hypot(a,b)+1e-9; return r-(1-6.6/36)/((np.abs(a/r)/pa)**w+(np.abs(b/r)/pb)**w)**(1/w)
def pas_skory(M,nr=7,ile=300):
    """pas skóry od równo uciętego brzegu skóry przy małżowinie do obrysu wycinka z zaokrąglonym brzegiem: równa siatka promienista, a przy małżowinie suwak trójkątów do tych samych wierzchołków, które ma jej brzeg (bez szczeliny i bez drzazg)"""
    (cy,cz)=STARY[0]; nr_,a,b,p=brzegi(M['t']); v=M['v']; r=promien_starego(v[:,1],v[:,2])+ZAKL-.45; w=np.unique(np.r_[a,b]); w=w[np.abs(r[w])<.05]; k=np.arctan2(v[w,2]-cz,v[w,1]-cy); w=w[np.argsort(k)]; k=np.sort(k); w=np.r_[w,w[0]]; P0_=v[w]; N0=M['n'][w]; a=np.r_[k,k[0]+2*np.pi]
    ka=np.linspace(a[0],a[-1],ile+1); I=lambda q: np.stack([np.interp(ka,a,q[:,j]) for j in range(q.shape[1])],1); PR,NR=I(P0_),I(N0); NR/=np.linalg.norm(NR,axis=1)[:,None]; c,s=np.cos(ka),np.sin(ka); R0_=np.hypot(PR[:,1]-cy,PR[:,2]-cz); r1=np.empty_like(ka)
    for i in range(len(ka)): x=np.linspace(R0_[i],70,500); o=obrys(cy+x*c[i],cz+x*s[i]); j=np.argmax(o>0); r1[i]=x[j-1]+(x[j]-x[j-1])*(-o[j-1])/(o[j]-o[j-1])
    f=np.r_[0,.055,np.linspace(0,1,nr)[1:]]; R=R0_[:,None]*(1-f)+(r1-.42)[:,None]*f; y,z=cy+R*c[:,None],cz+R*s[:,None]; x=skora(y,z); d=PR[:,0]-x[:,0]; d=np.r_[d[-31:-1],d,d[1:31]]; dg=nd.gaussian_filter1d(d,3.4)[30:-30]; d=d[30:-30]; m=1-f*f*(3-2*f); x=x+dg[:,None]*m[None]+(d-dg)[:,None]*np.clip(1-f*5,0,1)[None]; P=np.stack([x,y,z],-1); P[:,0]=PR
    N=norm(np.concatenate([P[-2:-1],P,P[1:2]]))[1:-1]; N*=np.sign(N[...,0].mean()); N[:,0]=NR; N[:,1]=N[:,1]*.2+NR*.8; N[:,2]=N[:,2]*.7+NR*.3; N/=np.linalg.norm(N,axis=2)[...,None]
    D=np.stack([0*c,c,s],-1); W=[P[:,1:]]; NN=[N[:,1:]]; n1=N[:,-1]; bok=D-n1*(D*n1).sum(1)[:,None]; bok/=np.linalg.norm(bok,axis=1)[:,None]; sr=P[:,-1]-n1*.42
    for q in (22,45,68,90): k=np.radians(q); n_=n1*np.cos(k)+bok*np.sin(k); W.append((sr+n_*.42)[:,None]); NN.append(n_[:,None])
    G=siatka2(np.concatenate(W,1),np.concatenate(NN,1)); kol=sum(q.shape[1] for q in W); D0=np.stack([0*a,np.cos(a),np.sin(a)],-1); m=len(a); V=np.concatenate([P0_,P0_-D0*.5-N0*.07,G['v']]); N=np.concatenate([N0,N0,G['n']]); g=lambda j: 2*m+j*kol; T=[np.stack([np.arange(m-1),np.arange(1,m),np.arange(1,m)+m],1),np.stack([np.arange(m-1),np.arange(1,m)+m,np.arange(m-1)+m],1),G['t']+2*m]; i=j=0; Z=[]          # brzeg, ukryta zakładka pod skórą, równa siatka
    while i<m-1 or j<ile:
        if j>=ile or (i<m-1 and a[i+1]<=ka[j+1]): Z.append((i,g(j),i+1)); i+=1
        else: Z.append((i,g(j),g(j+1))); j+=1
    T=np.concatenate(T+[np.array(Z)]); print('pas skóry:',m,'punktów na szwie,',len(T),'trójkątów'); return dict(v=V,t=zwrot(V,T,N),n=N)
def pasy_barwne():
    """brzeg wycinka w kilku jednobarwnych pasach (skóra, tkanka podskórna, powięź, mięsień, ślinianka) – lekka wersja na mapkę spaceru, bez malowanego obrazu; pole w daje drobne zraziki i włókna"""
    from scipy.spatial import cKDTree; rz=np.random.default_rng(3)
    def pas(d0,d1,a=0.,b=None,n=5,krok=1.,wzor=None):
        b=OBW if b is None else b; s=np.linspace(a,b,int((b-a)/krok)+1); f=np.linspace(0,1,n); T=d0(s)[:,None]*(1-f)+d1(s)[:,None]*f; P=brzeg_p(np.repeat(s[:,None],n,1),T); dd=SRODEK-P[...,1:]; P[...,1:]+=dd/np.linalg.norm(dd,axis=-1)[...,None]*(.32*np.clip((T-2.5)/1.5,0,1))[...,None]; N=norm(P); N*=np.sign((N[...,1:]*(P[...,1:]-SRODEK)).sum(-1).mean()); S_=np.repeat(s[:,None],n,1)
        if wzor: g=np.stack(np.meshgrid(np.arange(a-2,b+2,wzor),np.arange(-2,24,wzor),indexing='ij'),-1).reshape(-1,2); g=g+rz.uniform(-.42,.42,g.shape)*wzor; d,i=cKDTree(g).query(np.c_[S_.ravel(),T.ravel()],k=2); w=(.25+.5*rz.random(len(g))[i[:,0]]+.55*np.exp(-((d[:,1]-d[:,0])/.35)**2)).reshape(S_.shape)
        else: q=nd.gaussian_filter(rz.standard_normal(S_.shape),(1.,1.)); w=.35+.18*q/q.std()
        return siatka2(P,N,w=np.clip(w,0,1))
    f=lambda k: (lambda s: np.interp(np.mod(s,OBW),np.r_[BRZ['ss'],OBW],np.r_[BRZ[k],BRZ[k][0]])); po=lambda s: TL(s)+.42; tk=f('tk'); gr=lambda s: np.maximum(tk(s),po(s)+.05)
    return {'mapa-skora':pas(lambda s: 0*s+.25,SK_GR,n=3),'mapa-tluszcz':pas(SK_GR,TL,n=8,krok=.6,wzor=1.9),'mapa-powiez':pas(TL,po,n=2),'mapa-miesien-skroniowy':pas(po,gr,76,214,n=7,krok=.8,wzor=1.5),'mapa-miesien-mos':pas(po,gr,9.6,60,n=10,krok=.8,wzor=1.5),'mapa-slinianka':pas(po,gr,214,OBW+9.6,n=10,krok=.8,wzor=1.7)}
