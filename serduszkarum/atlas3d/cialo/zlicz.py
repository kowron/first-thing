import sys,os,json,time; sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/t3d/lib')
from baza import *
from baza import _obj
from multiprocessing import Pool
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/isa_BP3D_4.0_obj_99/'
def f(x):
    nv=nf=0
    for l in open(B+x+'.obj','rb'):
        if l[:2]==b'v ': nv+=1
        elif l[:2]==b'f ': nf+=1
    return x,nv,nf
if __name__=='__main__':
    t=time.time()
    with Pool(4) as p: r=p.map(f,sorted(PLIKI),chunksize=20)
    d={x:[a,b] for x,a,b in r}; json.dump(d,open('/tmp/claude-0/s/560123589124/scratchpad/t3d/cialo/liczby.json','w')); print(time.time()-t, sum(b for a,b in d.values()))
    for n in ['Left femur','Left tibia','Mandible','Frontal bone','Sphenoid bone','Ethmoid','Left scapula','Left hip bone','Sacrum','Atlas','Left talus','Left calcaneus','Left first metacarpal bone','Skin','Wall of ventricle','Left kidney','Stomach','Spleen','Diaphragm','Left sartorius','Left biceps femoris','Left deltoid','Left superior frontal gyrus','Tongue','Lip','External ear','Left sixth rib','Left lung','Left external oblique','Trachea','Left soleus','Left gastrocnemius','Left radius','Left palatine bone']:
        for x in pliki(n): print(n,x,PLIKI[x][0],d[x],end=' | ')
        print()
