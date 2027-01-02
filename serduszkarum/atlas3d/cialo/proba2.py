from siatki import *; from siatki import _obj; import time, swiatlo
t0=time.time(); v,t=_obj('FJ2810'); v,t=zgrzej(v,t.astype('i8')); k,l=skladowe(v,t); c=np.bincount(l); o=np.argsort(-c)[:12]; print('składowe',k,c[o],time.time()-t0)
for i in o[:12]:
    q=t[l==i]; p=v[np.unique(q)]; a,b=zwarta(v,q); print(i,len(q),'obj',round(objetosc(a-a.mean(0),b)/1e3,1),p.min(0).round(),p.max(0).round())
import json
P=json.load(open(T3+'/przydzial.json')); print({k:len(x) for k,x in P.items()}); print(P['klatka'])
