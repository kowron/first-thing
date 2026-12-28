import csv,glob,os,re
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/isa_BP3D_4.0_obj_99/'
old={os.path.basename(f)[:-4] for f in glob.glob(B+'*.obj')}
rows=list(csv.DictReader(open('pliki/bp3d43/repo/MANIFEST.csv')))
new=[r for r in rows if r['fj_id'] not in old]
print('4.3:',len(rows),'4.0:',len(old),'wspólne:',len(old&{r['fj_id'] for r in rows}),'nowe:',len(new))
rx=re.compile(r'nerv|ganglion|plexus|cochle|semicirc|malleus|incus|stapes|tympan|auditory tube|labyrinth|venous|sinus|falx|dura|arachnoid|nucleus|nuclei|tract|sympath|cauda|spinal|olfactory|optic|chiasm|brachium|colliculus|peduncle|cerebell|medulla|pons|midbrain|hypothal|mammill|thalam|ventricle|commissure|fornix|hippocamp|gyrus|lobule|cortex|sulcus|cuneus|insula|uncus|amygdal|putamen|pallidus|claustr|septum pellucid|stria|habenul|pineal|hypophys|pituitary|capsule|pyramid|olive|substantia|tegment|tectum|lemnisc|fascicul|commissur|eye|retina|sclera|cornea|lacrim|conjunct|auric|ear\b|tongue|taste|skin of', re.I)
sel=[r for r in new if rx.search(r['name'])]
print('nowe z listy zainteresowań:',len(sel),'ściany razem:',sum(int(r['faces']) for r in sel),'bajty:',sum(int(r['bytes']) for r in sel))
open('pliki/bp3d43/nowe_w_4.3.tsv','w').write(''.join('%s\t%s\t%s\t%s\t%s\t%s\n'%(r['fj_id'],r['bp_id'],r['fma_id'],r['name'],r['faces'],r['bytes']) for r in new))
open('pliki/bp3d43/do_pobrania.tsv','w').write(''.join('%s\t%s\t%s\t%s\n'%(r['fj_id'],r['bp_id'],r['fma_id'],r['name']) for r in sel))
other=sorted({r['name'] for r in new if not rx.search(r['name'])})
print('pozostałe nowe (nazwy):',len(other)); print('; '.join(other)[:5000])
