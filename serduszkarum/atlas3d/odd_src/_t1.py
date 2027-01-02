import sys; sys.path.insert(0,'odd_src')
from kl_pole import *; import kl_rury as R
A=['','First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth','Ninth','Tenth','Eleventh','Twelfth']
print(sorted({q[0] for q in PLIKI.values() if 'costal cartilage' in q[0].lower() or ' rib' in q[0].lower()})[:60])
for i in range(1,13):
    o=[]
    for n in (f'Left {A[i].lower()} rib', f'Left {A[i].lower()} costal cartilage'):
        try: v,_=wczytaj(n)
        except KeyError: o.append('brak '+n); continue
        if 'costal' in n: m=v[v[:,0]<v[:,0].min()+4].mean(0); M=v[v[:,0]>v[:,0].max()-4].mean(0); o.append(('chrz mostk',m.round().astype(int).tolist(),'bocz',M.round().astype(int).tolist()))
        else:
            ax=v[(np.abs(v[:,1]+90)<8)&(v[:,0]>60)]; sc=v[(np.abs(v[:,0]-75)<5)&(v[:,1]>-50)]; mc=v[(np.abs(v[:,0]-75)<5)&(v[:,1]<-110)]
            f=lambda q: (q.min(0).round().astype(int).tolist(),q.max(0).round().astype(int).tolist()) if len(q) else None
            o.append(('pacha',f(ax),'lopatk',f(sc),'sutk',f(mc)))
    print(i,o)
for n in ['Second thoracic vertebra','Third thoracic vertebra','Fourth thoracic vertebra','Fifth thoracic vertebra','Tenth thoracic vertebra','Twelfth thoracic vertebra','Manubrium','Body of sternum','Xiphoid process','Left clavicle','Left scapula','Diaphragm','Liver','Left nipple']:
    try: v,_=wczytaj(n); p=v[v[:,1].argmax()]; print(n,v.min(0).round(),v.max(0).round(),'najtylniejszy',p.round())
    except KeyError: print('brak',n)
W=R.drzewa(); D={}
for s in 'pl':
    for i in range(1,11): D[s,i]=np.concatenate([g['os'] for g in W[f'o-os{i}-{s}']])
for s,z in (('p',-1),('l',1)):
    for i in range(1,11):
        q=D[s,i]; f=fsk(q[:,0],q[:,1],q[:,2],z); print(s,i,'sk',f.min().round(),np.median(f).round(),f.max().round(),'poz',np.median(fpoz(*q.T)).round(), 'z',q[:,2].min().round(),q[:,2].max().round(),'y',q[:,1].min().round(),q[:,1].max().round())
from sklearn.svm import LinearSVC
