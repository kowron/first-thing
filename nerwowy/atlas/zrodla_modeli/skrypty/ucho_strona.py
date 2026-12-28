import numpy as np,glob,os
from scipy.spatial import cKDTree
src=open('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli/skrypty/ucho.py').read()
exec(src[src.index('def ply'):src.index("D='pliki")])
M={os.path.basename(p)[:-4]:ply(p) for p in sorted(glob.glob('pliki/openear/ALPHA/*.ply'))}
c=lambda n:M[n][0].mean(0)
coch=c('Scala_Tympani'); sv=M['Scala_Vestibuli'][0]; canals=sv[cKDTree(M['Scala_Tympani'][0]).query(sv)[0]>3].mean(0)
F=M['Facial_Nerve'][0]; CV=cKDTree(M['Cochleo_Vestibular_Nerve'][0]); d=CV.query(F)[0]; far=F[d>np.quantile(d,0.97)].mean(0)
a=coch-canals; l=c('External_Auditory_Canal')-coch; s=canals-far
for v in (a,l,s): v/=np.linalg.norm(v)
det=np.linalg.det(np.stack([l,a,s]))
print('przód',a.round(2),'bok',l.round(2),'góra',s.round(2),'wyznacznik',round(float(det),2),'->','PRAWE' if det>0 else 'LEWE')
print('kontrola: tętnica szyjna od przewodu w stronę przodu:',round(float((c('Carotis')-canals)@a),1),'mm; kąty l-a',round(float(l@a),2),'l-s',round(float(l@s),2),'a-s',round(float(a@s),2))
