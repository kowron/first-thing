# eksport wybranych obiektów Z-Anatomy (po modyfikatorach, krzywe jako rurki) do npz + spis json
import bpy,sys,json,re,numpy as np
src,outdir=sys.argv[sys.argv.index('--')+1:]
bpy.ops.wm.open_mainfile(filepath=src, load_ui=False, use_scripts=False)
NERV='7: Nervous system & Sense organs'
ucho=re.compile(r'cochlea|vestibule|semicircular|^cochlear nerve$|tympanic|auditory tube|malleus|incus|stapes',re.I)   # ucho: możliwe pochodzenie z modeli NC
kontrola=re.compile(r'^(Femoral artery|Popliteal artery|Brachial artery|Radial artery|Ulnar artery|Abdominal aorta|Thoracic aorta|Internal carotid artery|Basilar artery|(Long head of )?biceps.*|Sartorius muscle|Gracilis muscle|Gluteus maximus muscle|Soleus muscle|Rectus femoris muscle|Tibialis anterior muscle|Psoas major( muscle)?|Sternocleidomastoid( muscle)?|Deltoid.*|Brachioradialis( muscle)?|Flexor carpi ulnaris.*|Rectus abdominis( muscle)?|Trapezius.*|Latissimus dorsi( muscle)?|Liver|Left kidney|Kidney|Spleen|Heart|Trachea)(\.[lr])?$')
sel=[]
for o in bpy.data.objects:
    if o.type not in ('MESH','CURVE') or o.name.endswith(('.j','.t','.g','.st')): continue
    cols=[c.name for c in o.users_collection]
    kat=None
    if NERV in cols and not ucho.search(o.name): kat='nerw'
    elif '5: Cardiovascular system' in cols and re.search(r'sinus|venous plexus|confluence',o.name,re.I) and not re.search('coronary',o.name,re.I): kat='zatoka'
    elif '1: Skeletal system' in cols and o.type=='MESH' and not ucho.search(o.name): kat='kosc'
    elif kontrola.match(o.name): kat='kontrola'
    if kat: sel.append((o,kat))
for o,k in sel:
    if o.type=='CURVE': o.data.bevel_resolution=1; o.data.resolution_u=min(o.data.resolution_u,8)
    for m in o.modifiers:
        if m.type=='SUBSURF': m.levels=min(m.levels,1)
dg=bpy.context.evaluated_depsgraph_get()
data={};spis=[]
for i,(o,kat) in enumerate(sel):
    try:
        ev=o.evaluated_get(dg); me=ev.to_mesh()
    except Exception as e: print('BŁĄD',o.name,e); continue
    if me is None or not len(me.polygons): continue
    n=len(me.vertices); co=np.empty(n*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3).astype(float)
    M=np.array(ev.matrix_world); w=co@M[:3,:3].T+M[:3,3]
    me.calc_loop_triangles(); t=np.empty(len(me.loop_triangles)*3,np.int32); me.loop_triangles.foreach_get('vertices',t); t=t.reshape(-1,3)
    if np.linalg.det(M[:3,:3])<0: t=t[:,::-1]
    data['v%d'%i]=w.astype(np.float32); data['t%d'%i]=t
    par=o.parent.name if o.parent else None
    spis.append(dict(i=i,name=o.name,kat=kat,typ=o.type,parent=par,tris=len(t),min=w.min(0).tolist(),max=w.max(0).tolist()))
    ev.to_mesh_clear()
np.savez_compressed(outdir+'/za_siatki.npz',**data); json.dump(spis,open(outdir+'/za_siatki.json','w'))
import collections
print(collections.Counter(s['kat'] for s in spis), {k:sum(s['tris'] for s in spis if s['kat']==k) for k in ('nerw','zatoka','kosc','kontrola')})
