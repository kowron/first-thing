from siatki import *
def b(n,f=lambda v:np.ones(len(v),bool)):
    v,t=wczytaj(n); m=f(v); q=v[m]; print(n,len(q),q.min(0).round(1).tolist(),q.max(0).round(1).tolist())
b('Tentorium cerebelli'); b('Left zygomatic bone'); b('Left temporal bone'); b('Sphenoid bone'); b('Mandible'); b('Left maxilla')
v,t=wczytaj('Mandible'); 
for y in range(-175,-70,8):
    q=v[(abs(v[:,1]-y)<3)&(v[:,0]>0)]
    if len(q): i=q[:,2].argmin(); j=q[:,2].argmax(); k=q[:,0].argmax(); print('żuchwa y',y,'dół',q[i].round(),'góra',q[j].round(),'bok',q[k].round())
z=np.concatenate([wczytaj('Left zygomatic bone')[0],wczytaj('Left temporal bone')[0]])
for y in range(-160,-60,8):
    q=z[(abs(z[:,1]-y)<3)&(z[:,2]>1455)&(z[:,2]<1525)&(z[:,0]>42)]
    if len(q): i=q[:,0].argmax(); m=q[q[:,0]>q[:,0].max()-7]; print('łuk y',y,'najbardziej bocznie',q[i].round(),'z łuku',m[:,2].min().round(),m[:,2].max().round(),'x',m[:,0].min().round())
v,t=wczytaj('Sphenoid bone')
for zz in range(1445,1500,8):
    q=v[(abs(v[:,2]-zz)<3)&(v[:,0]>4)&(v[:,1]>-140)]
    if len(q): print('klinowa z',zz,'x',q[:,0].min().round(),q[:,0].max().round(),'y',q[:,1].min().round(),q[:,1].max().round())
b('Left palatine bone')
