import sys,glob,re,os,json,numpy as np
sys.path.insert(0,sys.argv[1]); from rysuj import *
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/isa_BP3D_4.0_obj_99/'
el={}
for f in('isa','partof'):
    for l in open(B+'../'+f+'_element_parts.txt'):
        p=l.rstrip('\n').split('\t'); el.setdefault(p[1],set()).add(p[2])
def parts(*n): return [B+f+'.obj' for x in n for f in sorted(el.get(x,[]))]
bones=parts('skeletal system') or parts('skull','vertebral column','rib cage','bony pelvis','left femur','right femur','left tibia','right tibia','left humerus','right humerus','left radius','right radius','left ulna','right ulna','left scapula','right scapula')
J=json.load(open('pliki/z-anatomy/w_ukladzie_bp3d/za_bp3d.json')); D=np.load('pliki/z-anatomy/w_ukladzie_bp3d/za_bp3d.npz')
def z(f): return [(D['v%d'%o['i']].astype(float),D['t%d'%o['i']]) for o in J if f(o)]
nerv=z(lambda o:o['kat']=='nerw' and o['typ']=='CURVE')
sin=z(lambda o:o['kat']=='zatoka')
core=z(lambda o:o['kat']=='nerw' and o['typ']=='MESH' and re.search('tract|nucleus|horn|fascicul|ganglia|ganglion|dura|olive|pyramid',o['name'],re.I))
g=[(bones,(150,150,140),45),(core,(235,120,200),170),(sin,(90,140,235),255),(nerv,(255,214,70),255)]
a=render(g,'front',(-420,420,-90,1660),640,1340)
b=render(g,'side',(-300,200,-90,1660),383,1340)
c=render(g,'front',(-130,130,850,1200),520,700)
d=render(g,'side',(-190,90,1350,1660),520,569)
img=Image.new('RGB',(1563,1340),(16,18,24)); img.paste(a,(0,0)); img.paste(b,(640,0)); img.paste(c,(1035,0)); img.paste(d,(1035,710)); img.save('pliki/podglad_za_na_ciele.png')
print(len(bones),len(nerv),len(sin),len(core))
