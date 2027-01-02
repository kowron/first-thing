import numpy as np,json,glob,os,re
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/'
el={}
for f in ('isa','partof'):
    for l in open(B+f+'_element_parts.txt'):
        p=l.rstrip('\n').split('\t'); el.setdefault(p[1],set()).add(p[2])
def V(paths):
    out=[]
    for p in paths:
        for l in open(p):
            if l.startswith('v '): out.append(l.split()[1:4])
    return np.array(out,float)
def bp(n): return V([B+'isa_BP3D_4.0_obj_99/%s.obj'%f for f in el[n]])
def bp43(n): return V([p for p in glob.glob('pliki/bp3d43/objs/*.obj') if p.endswith('_'+n+'.obj')])
J=json.load(open('pliki/w_ukladzie_bp3d/allen2020.json')); D=np.load('pliki/w_ukladzie_bp3d/allen2020.npz')
def al(*n): return np.vstack([D['v%d'%o['i']] for o in J if o['name'] in n])
C=lambda P:(P.min(0)+P.max(0))/2
pairs=[('corpus callosum',('corpus callosum',),bp('corpus callosum')),('thalamus',('thalamus','mediodorsal nucleus of thalamus','pulvinar of thalamus','ventral lateral nucleus of thalamus','ventral anterior nucleus of thalamus','ventral posterior lateral nucleus'),np.vstack([bp('left thalamus'),bp('right thalamus')])),
 ('putamen',('putamen',),np.vstack([bp('left putamen'),bp('right putamen')])),('hippocampus',('head of hippocampus','body of hippocampus','tail of hippocampus'),np.vstack([bp('left hippocampus'),bp('right hippocampus')])),
 ('fourth ventricle',('fourth ventricle',),bp('fourth ventricle')),('pons',('basilar part of pons','pontine tegmentum'),bp('pons')),('optic tract',('optic tract',),np.vstack([bp('left optic tract'),bp('right optic tract')])),
 ('anterior commissure',('anterior commissure',),bp('anterior commissure'))]
for n,an,ex in [('red nucleus',('red nucleus',),'red nucleus'),('subthalamic nucleus',('subthalamic nucleus',),'subthalamic nucleus')]:
    Q=V([p for p in glob.glob('pliki/bp3d43/objs/*.obj') if re.search('_(Left|Right) '+ex+r'\.obj$',p)])
    if len(Q): pairs.append((n+' (4.3)',an,Q))
for name,an,Q in pairs:
    P=al(*an); d=C(P)-C(Q)
    print(f'{name:28s} różnica środków (x,y,z) {d.round(1)}  |d|={np.linalg.norm(d):.1f} mm; rozmiary Allen {np.ptp(P,axis=0).round(0)} BP3D {np.ptp(Q,axis=0).round(0)}')
