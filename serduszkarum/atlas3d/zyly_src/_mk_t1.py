from mk_nar_z import *
S=KUD
def spr(p):
    d=S.odleglosc([p])[0]; v=np.linalg.norm(TX-np.array(p),axis=1)-TR; j=np.argsort(v)[:400]; W={}
    for i in j: W.setdefault(TI[i],round(float(v[i]),1))
    print(p,'kość',round(float(d),1),{k:W[k] for k in list(W)[:4]})
print('lewa: zlanie i ż. biodrowa wspólna')
for p in [(34,-78,889),(31,-77,889),(32,-74,884),(28,-78,892),(26,-80,895),(22,-83,902),(15,-90,911),(5,-98,922),(0,-107,930),(-8,-108,934),(44,-74,878),(46,-78,866),(48,-86,850),(48,-98,838),(48,-110,829)]: spr(p)
print('prawa')
for p in [(-31,-77,889),(-33,-80,897),(-32,-86,906),(-30,-92,914),(-26,-100,925)]: spr(p)
print('wewn.')
for p in [(30,-66,876),(32,-56,866),(36,-47,852),(40,-42,840),(28,-60,872)]: spr(p)
for i,s in (('t-biodrowa-wspolna','L'),('t-biodrowa-wspolna','P'),('t-biodrowa-wewnetrzna','L')):
    print(i,s,tet(i,0,s)[0].round().astype(int).tolist())
print('krz pośr',tet('t-krzyzowa-posrodkowa')[0][::8].round().astype(int).tolist())
print('udowa skóra/przekrój: brzeg krawieckiego'); v,_=siatka('Left sartorius')
for z in (450,500,550,600,650,700,750): q=v[abs(v[:,2]-z)<4]; print(z,'krawiecki x',q[:,0].min().round(),q[:,0].max().round(),'y',q[:,1].min().round(),q[:,1].max().round(), 'p.przyśr', q[q[:,0].argmin()].round().tolist())
for z in (0,60,150,250,330,372,412,450,500,550,600,650,700,750,790):
    P=np.array(json.load(open(T3+'/cache/mk_zyly_osie.json'))['odp'][0]['os']); p=P[abs(P[:,2]-z).argmin()]; q,d,n=skora(p); print('odp',z,p.round().tolist(),'pod skórą',d.round(1),n.round(2).tolist())
for z in (0,30,100,200,300,360,400):
    P=np.array(json.load(open(T3+'/cache/mk_zyly_osie.json'))['ods'][0]['os']); p=P[abs(P[:,2]-z).argmin()]; q,d,n=skora(p); print('ods',z,p.round().tolist(),'pod skórą',d.round(1),n.round(2).tolist())
