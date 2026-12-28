import sys,glob,os,json,re,numpy as np
sys.path.insert(0,sys.argv[1]); from rysuj import render
from PIL import Image
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/'
el={}
for f in ('isa','partof'):
    for l in open(B+f+'_element_parts.txt'):
        p=l.rstrip('\n').split('\t'); el.setdefault(p[1],set()).add(p[2])
def p40(n): return [B+'isa_BP3D_4.0_obj_99/%s.obj'%f for f in sorted(el[n])]
def p43(rx): return [p for p in glob.glob('pliki/bp3d43/objs/*.obj') if re.search(rx,os.path.basename(p))]
J=json.load(open('pliki/w_ukladzie_bp3d/ucho_openear_alpha_prawe.json')); D=np.load('pliki/w_ukladzie_bp3d/ucho_openear_alpha_prawe.npz')
col=dict(Carotis=(220,60,60),Facial_Nerve=(255,210,60),Cochleo_Vestibular_Nerve=(255,170,40),Chorda_Tympani=(250,250,150),External_Auditory_Canal=(200,160,130),
  Incus=(120,230,230),Malleus=(240,240,240),Stapes=(120,240,120),Scala_Tympani=(230,110,220),Scala_Vestibuli=(160,100,240),Round_Window=(255,0,0),Tympanic_Membrane=(180,220,180))
ear=[([(D['v%d'%o['i']].astype(float),D['t%d'%o['i']])],col[o['name']],255) for o in J]
ctx=[(p40('right temporal bone'),(150,150,140),50),(p43('_Right external ear|_Right auricle') or p40('external ear'),(200,170,150),50),(p43('_Trunk of right facial nerve|_Right vestibulocochlear'),(255,240,150),110),(p40('right internal carotid artery') if 'right internal carotid artery' in el else p43('right internal carotid'),(160,40,40),110),(p43('_Right sigmoid sinus'),(60,90,170),110)]
g=ctx+ear
a=render(g,'front',(-90,10,1465,1565),600,600)
def top(files):
    out=[]
    for f,c,al in files:
        L=[]
        for p in f:
            if isinstance(p,tuple): V,T=p
            else:
                from rysuj import load; V,T=load(p)
            L.append((V[:,[0,2,1]]*np.array([1,-1,1]),T))   # widok z góry: x w prawo, przód na dole
        out.append((L,c,al))
    return out
t=render(top(g),'front',(-90,10,-135,-35),600,600)
def side(files):
    out=[]
    for f,c,al in files:
        L=[]
        for p in f:
            if isinstance(p,tuple): V,T=p
            else:
                from rysuj import load; V,T=load(p)
            L.append((V*np.array([-1,1,1]),T))
        out.append((L,c,al))
    return out
s=render(side(g),'side',(-135,-35,1465,1565),600,600)
img=Image.new('RGB',(1800,600),(16,18,24)); img.paste(a,(0,0)); img.paste(t,(600,0)); img.paste(s,(1200,0)); img.save('pliki/openear/ucho_w_czaszce.png')
