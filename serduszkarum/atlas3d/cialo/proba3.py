import modele,time; from siatki import *
for n,a in [('pluco',('L',0)),('pluco',('P',0))]:
    t0=time.time(); v,t=getattr(modele,n)(*a); print(n,a,len(t),'obj cm3',round(objetosc(v-v.mean(0),t)/1e3),v.min(0).round(),v.max(0).round(),round(time.time()-t0,1),flush=True)
