import collections,re,os,json
P='baza/'
el=collections.defaultdict(set)   # koncept -> pliki
nm={}
for l in open(P+'isa_element_parts.txt').read().split('\n')[1:]:
    a=l.split('\t')
    if len(a)==3: el[a[1]].add(a[2]); nm[a[1]]=a[0]
fn={}
for f in os.listdir(P+'isa_BP3D_4.0_obj_99'):
    s=open(P+'isa_BP3D_4.0_obj_99/'+f).read(700); m=re.search(r'English name : (.*)',s); b=re.search(r'Bounds\(mm\): \(([^)]*)\)-\(([^)]*)\)',s); v=re.search(r'Volume\(cm3\): ([\d.]+)',s)
    fn[f[:-4]]=(m.group(1) if m else '?',[float(x) for x in b.group(1).split(',')]+[float(x) for x in b.group(2).split(',')],float(v.group(1)) if v else 0,os.path.getsize(P+'isa_BP3D_4.0_obj_99/'+f))
json.dump(fn,open('pliki.json','w'))
for k in ['artery','arterial tree','vein','bone organ','muscle organ','skin','cartilage organ','nerve','organ','viscus','segment of artery','arterial trunk','long bone','cartilage','tooth','lobular organ','solid organ','ligament organ']: print(k,len(el.get(k,())),sum(fn[x][3] for x in el.get(k,()) if x in fn)//10**6,'MB')
allf=set(fn); 
A=set().union(*[v for k,v in el.items() if re.search(r'arter|aorta',k)]); print('tętnicze pliki',len(A)); 
B=set().union(*[v for k,v in el.items() if re.search(r'\bbone\b|vertebra|\brib\b|sacrum|coccyx|sternum|mandible|maxilla|phalanx|calcaneus|talus|patella|femur|tibia|fibula|scapula|clavicle|humerus|radius$|ulna$|navicular|cuboid|cuneiform|hamate|lunate|scaphoid|capitate|trapezi|pisiform|triquetral|metacarpal|metatarsal',k) and not re.search('arter|vein|muscle|nerve',k)])
B={b for b in B if not re.search(r'trapezius|tibialis|fibularis|peroneus|iliotibial|cuneiform cartilage',fn[b][0],re.I)}      # mięśnie, które baza dopisuje do pojęć kostnych (poprawka SKŁADANIA)
print('kości',len(B)); S=sorted(allf-A-B,key=lambda f:-fn[f][2]); print([(fn[f][0],round(fn[f][2])) for f in S[:90]])
json.dump({'A':sorted(A),'B':sorted(B-A)},open('klasy.json','w'))
