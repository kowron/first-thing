import sys,time,traceback,modele; from siatki import *
for f in sys.argv[1:]:
    t0=time.time()
    try: r=getattr(modele,f)('L'); v,t=r[:2]; print(f,len(t),'cm3',round(objetosc(v-v.mean(0),t)/1e3,1),v.min(0).round().tolist(),v.max(0).round().tolist(),r[3:] if len(r)>2 else '',round(time.time()-t0,1),flush=True)
    except Exception: print('BŁĄD',f); traceback.print_exc()
