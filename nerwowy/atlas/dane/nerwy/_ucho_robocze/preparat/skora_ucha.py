"""SKÓRA MAŁŻOWINY I BOKU GŁOWY z jednej siatki: bez szczelin między nazwanymi częściami; wejście do przewodu przechodzi płynnie w przewód"""
import sys; sys.argv=['x']
from siec import *; import malzowina as Z, pickle; from widocznosc import *; from klocek_siatki import promien_starego,ZAKL; import fast_simplification as fs; from scipy.spatial import cKDTree; from scipy.sparse import coo_matrix
def czesci2(v,t,n,L,NZ,D):
    """podział na nazwane części bez szczelin: trójkąt z dwiema nazwami rozcina się raz, po linii wspólnej dla obu sąsiadek; z trzema – na trzy pola wokół środka"""
    et=L.argmax(1); T3=et[t]; X=[np.asarray(v,float)]; A=np.concatenate([v,n,D],1); N_=[A]; ile=len(v); wyn=[[] for _ in NZ]; ta=np.sort(T3,1); jeden=(ta[:,0]==ta[:,2]); dwa=((ta[:,0]==ta[:,1])!=(ta[:,1]==ta[:,2]))&~jeden; trzy=~jeden&~dwa
    for k in range(len(NZ)): wyn[k].append(t[jeden&(T3[:,0]==k)])
    pam={}; nowe=[]
    def pkt(i,j):
        nonlocal ile
        kl=(min(i,j),max(i,j))
        if kl not in pam: i,j=kl; a,b=et[i],et[j]; g0,g1=L[i,a]-L[i,b],L[j,a]-L[j,b]; f=np.clip(g0/max(g0-g1,1e-12),.02,.98); nowe.append(A[i]*(1-f)+A[j]*f); pam[kl]=ile; ile+=1
        return pam[kl]
    for a,b,c in t[dwa]:
        while et[a]==et[b] or et[a]==et[c]: a,b,c=b,c,a                 # a – wierzchołek z inną nazwą
        p,q=pkt(a,b),pkt(a,c); wyn[et[a]].append(np.array([[a,p,q]])); wyn[et[b]].append(np.array([[p,b,c],[p,c,q]]))
    for a,b,c in t[trzy]:
        s=ile; nowe.append(A[[a,b,c]].mean(0)); ile+=1; p=[pkt(a,b),pkt(b,c),pkt(c,a)]
        for k,i in enumerate((a,b,c)): wyn[et[i]].append(np.array([[i,p[k],s],[i,s,p[k-1]]]))
    A=np.concatenate([A,np.array(nowe)]) if nowe else A; W={}
    for k,q in enumerate(NZ):
        tt=np.concatenate(wyn[k])
        if len(tt): uz,i=np.unique(tt,return_inverse=True); x=A[uz]; W[q]=dict(v=x[:,:3],t=i.reshape(-1,3),n=x[:,3:6]/np.maximum(np.linalg.norm(x[:,3:6],axis=1),1e-9)[:,None],D=x[:,6:])
    return W
def bez_wysp(t,L,NZ,wolno=('malzowina-tyl','skora-skroniowa','przewod-chrzestny-skora')):
    """nazwana część małżowiny to jeden kawałek: oderwane wysepki (np. dół trójkątny na skórze za uchem) dostają nazwę swojego otoczenia"""
    from scipy.sparse.csgraph import connected_components
    L=np.array(L); e=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]])
    for _ in range(5):
        et=L.argmax(1); m=et[e[:,0]]==et[e[:,1]]; _,k=connected_components(coo_matrix((np.ones(m.sum()),(e[m,0],e[m,1])),shape=(len(L),)*2),directed=False); ile=np.bincount(k); zm=0
        for q,nz in enumerate(NZ):
            K=np.unique(k[et==q])
            if nz in wolno or len(K)<2: continue
            w=(et==q)&(k!=K[np.argmax(ile[K])]); L[w,q]=0; zm+=w.sum()
        if not zm: break
    return L
if __name__=='__main__':
    W=np.load(ROB+'/malz_pole.npz'); d=W['d']; S=Siec((Z.GX[0],Z.GX[-1]+1e-6),(Z.GY[0],Z.GY[-1]+1e-6),(Z.GZ[0],Z.GZ[-1]+1e-6),Z.K); S.ks=d.shape; S.o=[Z.GX,Z.GY,Z.GZ]; ILE=int(os.environ.get('ILE_M','38000'))
    v,t,n=S.siatka(nd.gaussian_filter(d,.55)); vb=Z.do_ciala(v); log('pełna',len(t))
    rn=lambda q: (lambda m: m/np.linalg.norm(m,axis=1)[:,None])((q/[Z.WASKO,1,1])@Z.OSIE)
    c=vb[t].mean(1); w=(promien_starego(c[:,1],c[:,2])<-ZAKL+1.6)&(c[:,0]>54.4); R=scena([(vb,t)]); w[w]=widoczne(R,vb,t[w],ile=96,kier=lambda D:D[:,0]>-.25); w=poszerz(t,w,len(vb),3)&(c[:,0]>54.4); v1,t1=wez(v,t,w); log('widoczne',len(t1))
    v2,t2=fs.simplify(v1.astype('f4'),t1.astype('i4'),target_count=ILE,agg=3); v2=v2.astype(float); g=nd.gaussian_filter(d,.9); GR=np.gradient(g); nl=np.stack([S.nad(q,v2) for q in GR],1); nl/=np.maximum(np.linalg.norm(nl,axis=1),1e-9)[:,None]; t2=zwrot(v2,t2,nl); vb=Z.do_ciala(v2); nb=rn(nl); log('uproszczone',len(t2))
    # barwa (rumień) z poprzedniej wersji, nazwy części: najbliższa dawna część, wygładzona granica
    M=wczytaj_tk('malzowina'); NZ=[k for k in M if k.startswith('malzowina-') and k!='malzowina-chrzastka']+['przewod-chrzestny-skora','skora-skroniowa']; ov=np.concatenate([M[k]['v'] for k in NZ]); on=np.concatenate([M[k]['n'] for k in NZ]); ow=np.concatenate([M[k]['w'] for k in NZ]); ol=np.concatenate([np.full(len(M[k]['v']),i) for i,k in enumerate(NZ)])
    q,i=cKDTree(np.c_[ov,on*1.6]).query(np.c_[vb,nb*1.6],k=6); wg=1/(q+.05); wr=(ow[i]*wg).sum(1)/wg.sum(1); L=np.stack([((ol[i]==k)*wg).sum(1) for k in range(len(NZ))],1); L/=L.sum(1)[:,None]
    e=np.concatenate([t2[:,[0,1]],t2[:,[1,2]],t2[:,[2,0]]]); G=coo_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(len(vb),)*2).tocsr(); G.data[:]=1; st=np.maximum(np.asarray(G.sum(1)).ravel(),1)
    for _ in range(7): L=.4*L+.6*(G@L)/st[:,None]
    for _ in range(3): wr=.4*wr+.6*(G@wr)/st
    L+=np.random.default_rng(1).uniform(0,1e-6,L.shape)
    # równe cięcie na zakładce z pasem skóry i w głębi przewodu
    f=np.minimum(-(promien_starego(vb[:,1],vb[:,2])+ZAKL-.45),vb[:,0]-55.6); q=przytnij(np.c_[vb,wr,L],t2,f,np.c_[nb,0*wr,0*L],0.); X=np.asarray(q[0]); vb,wr,L=X[:,:3],X[:,3],X[:,4:]; t2=np.asarray(q[1]); nb=np.asarray(q[2])[:,:3]; nb/=np.maximum(np.linalg.norm(nb,axis=1),1e-9)[:,None]
    pickle.dump(dict(v=vb,t=t2,n=nb,w=wr,L=L,NZ=NZ),open(ROB+'/malz2.pkl','wb')); C=czesci2(vb,t2,nb,L,NZ,np.c_[wr]); log({k:len(w['t']) for k,w in C.items()},'razem',sum(len(w['t']) for w in C.values()))
