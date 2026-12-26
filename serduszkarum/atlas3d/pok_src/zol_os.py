"""oś jelita krezkowego: 53 odcinki bazy w kolejności → jedna krzywa ze środków przekrojów → cache/pz_os.npz (python3 pok_src/zol_os.py)"""
import sys, os
for z in ('OMP_NUM_THREADS','OPENBLAS_NUM_THREADS','NUMBA_NUM_THREADS'): os.environ[z]='1'
sys.path.insert(0,'lib'); sys.path.insert(0,'cialo')
from siatki import *
from scipy.ndimage import distance_transform_edt as edt, binary_dilation as dyl, gaussian_filter1d as g1
from skimage.graph import route_through_array as rta
r=lambda a,b:[f'FJ{i}' for i in range(a,b+1)]
KOL=['FJ2606','FJ2617']+r(2622,2628)+r(2607,2611)+['FJ2613','FJ2612']+r(2614,2616)+r(2618,2621)+['FJ2574','FJ2585','FJ2596']+r(2600,2605)+r(2575,2584)+r(2586,2595)+['FJ2597','FJ2598','FJ2599']
assert len(set(KOL))==len(KOL), 'dup'
M=[wczytaj(f) for f in KOL]; h=1.
lo=np.min([v.min(0) for v,_ in M],0)-6; hi=np.max([v.max(0) for v,_ in M],0)+6; S=Siatka3(lo,hi,h)
def okno(L):
    a=np.min([M[i][0].min(0) for i in L],0)-5; b=np.max([M[i][0].max(0) for i in L],0)+5; return tuple(slice(max(0,int((x-l)/h)),int((y-l)/h)+2) for x,y,l in zip(a,b,lo))
B=[]
for v,t in M:
    m=S.bryla(v,t); B.append(m)
print('woksele', [round(b.sum()*h**3/1000,1) for b in B][:6], 'cm3')
szew=[]
for i in range(len(M)-1):
    w=okno([i,i+1]); a,b=B[i][w],B[i+1][w]; da,db=dyl(a,iterations=2),dyl(b,iterations=2); u=da|db; D=edt(u); nak=da&db; D=np.where(nak,D,0); k=np.unravel_index(np.argmax(D),D.shape); szew.append((np.array([s.start for s in w])+k, D.max()))
print('głębokość szwów', np.round([x[1] for x in szew],1))
P=[]; R=[]
pocz=np.round((np.array([20,-139,1021.])-lo)/h).astype(int); 
def krok(i,a,b):
    w=okno([i]); of=np.array([s.start for s in w]); q=B[i][w]; q=dyl(q,iterations=3)
    if i: q|=dyl(B[i-1][w],iterations=1)
    D=edt(q); K=np.where(D>0,1/(D+.3)**2.2,60.)
    a=np.clip(a-of,0,np.array(q.shape)-1); b=np.clip(b-of,0,np.array(q.shape)-1); p,_=rta(K,a,b,fully_connected=True,geometric=True); p=np.array(p); Di=edt(B[i][w]); return p+of, Di[tuple(p.T)]
a=pocz
for i in range(len(M)):
    if i<len(M)-1: b=szew[i][0]
    else:
        v=M[i][0]; b=np.round((np.array([-74,-111,924.])-lo)/h).astype(int)
    p,r_=krok(i,a,b); P.append(p); R.append(r_); a=b
Q=np.concatenate([p[:-1] for p in P]+[P[-1][-1:]]).astype(float)*h+lo; rr=np.concatenate([r_[:-1] for r_ in R]+[R[-1][-1:]])
seg=np.concatenate([np.full(len(p)-1,i) for i,p in enumerate(P)]+[[len(P)-1]])
s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]; keep=np.r_[True,np.diff(s)>1e-6]; Q,rr,seg,s=Q[keep],rr[keep],seg[keep],s[keep]
n=int(s[-1]/1.); u=np.linspace(0,s[-1],n); Q=np.stack([np.interp(u,s,Q[:,k]) for k in range(3)],1); rr=np.interp(u,s,rr); seg=seg[np.searchsorted(s,u).clip(0,len(seg)-1)]
Q2=g1(Q,3.5,axis=0,mode='nearest'); Q2[0],Q2[-1]=Q[0],Q[-1]
L=np.linalg.norm(np.diff(Q2,axis=0),axis=1).sum(); print('długość',round(L),'mm; r',np.round(np.percentile(rr,[5,25,50,75,95]),1)); jj=[('jej' in PLIKI[f][0]) for f in KOL]; print('czcze w bazie', round(sum(np.linalg.norm(np.diff(Q2,axis=0),axis=1)[np.array(jj)[seg[:-1]]])))
np.savez('cache/pz_os.npz',P=Q2,r=rr,seg=seg)
