import sys,glob,re,os
sys.path.insert(0,sys.argv[1]); from rysuj import *
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/isa_BP3D_4.0_obj_99/'
el={}
for l in open(B+'../isa_element_parts.txt'):
    p=l.rstrip('\n').split('\t'); el.setdefault(p[1],set()).add(p[2])
def parts(*n): return [B+f+'.obj' for x in n for f in sorted(el.get(x,[]))]
bones=parts('skull','vertebral column','rib cage','bony pelvis','left humerus','right humerus','left radius','right radius','left ulna','right ulna','left femur','right femur','left scapula','right scapula','left clavicle','right clavicle','mandible')
if not bones: bones=parts('skeletal system')
allf=glob.glob('pliki/bp3d43/objs/*.obj')
def nm(p): return os.path.basename(p).split('_',3)[3]
nerv=[p for p in allf if re.search(r'nerv|ganglion|plexus|cauda|cord of|olfactory',nm(p),re.I) and not re.search('venous',nm(p),re.I)]
sin=[p for p in allf if re.search(r'sinus|falx|dura|venous',nm(p),re.I)]
nuc=[p for p in allf if re.search(r'nucleus|tract',nm(p),re.I) and p not in nerv]
g=[(bones,(150,150,140),40),(sin,(90,140,235),190),(nuc,(235,120,200),255),(nerv,(255,214,70),255)]
a=render(g,'front',(-360,360,500,1660),620,1000)
b=render(g,'side',(-260,100,1350,1650),600,500)
c=render(g,'front',(-110,110,1380,1620),600,654)
img=Image.new('RGB',(1220,1160),(16,18,24)); img.paste(a,(0,0)); img.paste(b,(620,0)); img.paste(c,(620,506)); img.save('pliki/podglad_bp3d43.png')
print(len(bones),len(nerv),len(sin),len(nuc))
