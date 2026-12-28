import re,zipfile,os,collections
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/'
zi={os.path.basename(n)[:-4] for n in zipfile.ZipFile(B+'isa_BP3D_4.0_obj_99.zip').namelist() if n.endswith('.obj')}
zp={os.path.basename(n)[:-4] for n in zipfile.ZipFile(B+'partof_BP3D_4.0_obj_99.zip').namelist() if n.endswith('.obj')}
print('isa obj',len(zi),'partof obj',len(zp),'union',len(zi|zp),'partof-only',len(zp-zi))
names={};el=collections.defaultdict(set)
for f in ('isa','partof'):
    for l in open(B+f+'_element_parts.txt',encoding='utf8'):
        p=l.rstrip('\n').split('\t')
        if len(p)>=3 and p[0].startswith('FMA'): el[p[1]].add(p[2])
rx=re.compile(r'nerv|ganglion|plexus|sinus|cochle|vestibul|semicirc|ossicle|malleus|incus|stapes|tympan|auditory|ear\b|nucleus|nuclei|tract|peduncle|lemniscus|fascicul|dura|falx|tentorium|cerebell|olfactory|optic|tongue|taste|lacrim|cauda|sympath|commissure|capsule|colliculus|brain|cortex|gyrus',re.I)
sel=sorted(n for n in el if rx.search(n))
print(len(sel))
for n in sel: print(f'{n}\t{",".join(sorted(el[n])[:4])}{"…" if len(el[n])>4 else ""} [{len(el[n])}]')
