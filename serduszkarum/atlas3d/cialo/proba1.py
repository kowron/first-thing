from siatki import *; import time
t0=time.time()
for n,dl,sk in [('Left femur',4,4),('Left radius',3,4),('Left scapula',9,1.2),('Left second metacarpal bone',1.5,1.5)]:
    v,t=wczytaj(n); t1=time.time(); v2,t2=ladna(v,t,dl,sk); print(n,len(t),len(t2),'V',objetosc(v,t)/1e3,objetosc(v2,t2)/1e3,'przesunięcie pierwotnych',np.percentile(np.linalg.norm(v2[:len(v)]-v,axis=1),[50,95,100]).round(2),round(time.time()-t1,2))
    r=uprosc([(v2,t2,1500,.3)])[0]; print('   uproszczona',len(r[1]),round(time.time()-t1,2))
print(time.time()-t0)
