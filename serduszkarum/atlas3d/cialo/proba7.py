from siatki import *
def prz(n,os_,x,d=2.5):
    v,t=wczytaj(n); q=v[abs(v[:,os_]-x)<d]; return q
v,t=wczytaj('Left hip bone')
q=v[(v[:,2]>905)&(v[:,2]<945)&(v[:,0]>90)]; print('ASIS',q[q[:,1].argmin()].round(1)); q=v[(v[:,0]<34)&(v[:,2]>795)]; print('guzek łonowy',q[np.argmin(q[:,1])].round(1), 'góra spojenia',v[v[:,0]<8][v[v[:,0]<8][:,2].argmax()].round(1))
i=v[:,2].argmax(); print('szczyt grzebienia',v[i].round(1)); q=v[(v[:,2]>900)]; print('PSIS',q[q[:,1].argmax()].round(1))
for a in (-120,-100,-80,-60,-40,-20): q=v[abs(v[:,1]-a)<4]; j=q[:,2].argmax(); print(' grzebień y',a,q[j].round(1))
v,t=wczytaj('Left humerus')
for z in (1300,1285,1270,1255,1240,1225,1210): q=v[abs(v[:,2]-z)<4]; print('ramienna z',z,q.min(0).round(),q.max(0).round())
for n in ['Sixth thoracic vertebra','Seventh thoracic vertebra','Ninth thoracic vertebra','Twelfth thoracic vertebra','Second lumbar vertebra','Fourth lumbar vertebra','Fifth lumbar vertebra','Sacrum']:
    v,t=wczytaj(n); i=v[:,1].argmax(); print(n,'wyrostek kolczysty',v[i].round(1))
v,t=wczytaj('Left scapula'); print('kąt dolny łopatki',v[v[:,2].argmin()].round(1))
for n in ['Left tenth rib','Left eleventh rib','Left twelfth rib','Left ninth rib','Left seventh costal cartilage']: v,t=wczytaj(n); i=v[:,1].argmin(); print(n,'przód',v[i].round(1),'najniżej',v[v[:,2].argmin()].round(1),'boczne',v[v[:,0].argmax()].round(1))
v,t=wczytaj('Left external oblique'); S=scena(v,t)
print('skośny zewn. zakres',v.min(0).round(),v.max(0).round())
for z in (840,880,920,960,1000,1040,1080,1120):
    r=[]
    for th in (5,20,35,50,65,80,95,110,125,140):
        d=np.array([[np.sin(np.radians(th)),-np.cos(np.radians(th)),0]],'f4'); h=S.run(np.array([[0,-100,z]],'f4'),d,query='DISTANCE')[0]; r.append(int(h) if h<1e4 else -1)
    print(z,r)
v,t=wczytaj('Linea alba'); print('linea alba',v.min(0).round(),v.max(0).round())
v,t=wczytaj('Left teres major'); print('teres major',v.min(0).round(),v.max(0).round(), 'koniec boczny',v[v[:,0].argmax()].round())
v,t=wczytaj('Left psoas major')
for z in (960,985,1010,1035): q=v[abs(v[:,2]-z)<4]; print('psoas',z,q.min(0).round(),q.max(0).round())
for n in ['Second lumbar vertebra','Third lumbar vertebra','Fourth lumbar vertebra']: v,t=wczytaj(n); print(n,'wyr. poprzeczny',v[v[:,0].argmax()].round())
