import sys; sys.path.insert(0,'odd_src')
from kl_pluca import *; import kl_rury as R, pickle, time
S,W=pole(); X,Y,Z=np.meshgrid(*S.osie(),indexing='ij'); G={}; t0=time.time(); D=R.drzewa()
for n,z in (('L',1),('P',-1)):
    P=podzial(X,Y,Z,z); B=W['pl'+n]
    for i,F in P.items():
        v,t=siec(S,np.maximum(B,F+.45)); G[i]=(v,t); q=np.concatenate([g['os'] for g in D[i.replace('o-s','o-os')]]); fp=podzial(q[:,0],q[:,1],q[:,2],z); wl=np.array([min(fp,key=lambda k:fp[k][j]) for j in range(len(q))]); u,c=np.unique(wl,return_counts=True)
        print(i,round(objetosc(v-v.mean(0),t)/1000),'cm3',len(t),'oskrzele w segmentach',{a.split('-')[1]:round(b/len(q),2) for a,b in zip(u,c)})
pickle.dump(G,open(T3+'/cache/odd_kl_seg.pkl','wb')); print(time.time()-t0)
