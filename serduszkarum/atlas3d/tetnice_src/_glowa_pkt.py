import sys; sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/t3d/lib')
from tetnice import *
np.set_printoptions(suppress=True, precision=1)
v,_=siatka('Thyroid cartilage')
for y0 in range(-122,-90,4):
    m=(v[:,0]>4)&(v[:,1]>=y0)&(v[:,1]<y0+4)
    if m.any(): i=np.argmax(np.where(m,v[:,2],-1)); print('tarcz', y0, v[i])
v,_=siatka('Hyoid bone'); m=v[:,0]>0
for y0 in range(-130,-92,5):
    q=v[m&(v[:,1]>=y0)&(v[:,1]<y0+5)]
    if len(q): print('gnyk', y0, q.min(0), q.max(0))
# SCM, digastric posterior, stylohyoid slices
for n in ['Left sternocleidomastoid','Left digastric','Left stylohyoid','Left internal jugular vein','Left middle pharyngeal constrictor','Left superior pharyngeal constrictor','Left inferior pharyngeal constrictor','Left scalenus anterior','Left longus capitis']:
    v,_=siatka(n); print(n)
    for z0 in range(1350,1500,12):
        q=v[(v[:,2]>=z0)&(v[:,2]<z0+12)]
        if len(q): print('   ',z0, q.min(0), q.max(0), q.mean(0))
for f in ['Sternocleidomastoid','Mandible']: pass
v,_=siatka('Mandible'); L=v[v[:,0]>0]
print('mandible slices')
for z0 in range(1422,1507,6):
    q=L[(L[:,2]>=z0)&(L[:,2]<z0+6)]
    if len(q):
        i=q[:,1].argmax(); j=q[:,0].argmax(); print(z0,'post',q[i],'lat',q[j],'min',q.min(0))
