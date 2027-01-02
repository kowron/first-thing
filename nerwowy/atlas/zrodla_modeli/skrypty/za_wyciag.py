# zapisuje wierzchołki wybranych siatek Z-Anatomy (świat) do npz
import bpy,sys,numpy as np
src,out=sys.argv[sys.argv.index('--')+1:]
bpy.ops.wm.open_mainfile(filepath=src, load_ui=False, use_scripts=False)
names=['Femur.l','Femur.r','Tibia.l','Humerus.l','Humerus.r','Sacrum','Atlas (C1)','Axis (C2)','Mandible','Frontal bone','Occipital bone',
 'Sphenoid bone','Temporal bone.l','Temporal bone.r','Hip bone.l','Hip bone.r','Body of sternum','Sternum','Vertebra T6','Vertebra L3','Thoracic vertebra (T6)','Lumbar vertebra (L3)',
 'Scapula.l','Scapula.r','Calcaneus.l','Lens.l','Lens.r','Thalamus.l','Pons.l','Caudate nucleus.l','Putamen.l','Corpus callosum','Hypothalamus',
 'Precentral gyrus.l','Stapes.l','Malleus.l','Incus.l','Cochlea.l','Vestibule.l','Tympanic membrane.l','Parietal bone.l','Talus.l','Patella.l','Clavicle.l']
d={}
for n in names:
    o=bpy.data.objects.get(n)
    if o is None or o.type!='MESH': print('brak',n); continue
    me=o.data; co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3).astype(float)
    M=np.array(o.matrix_world); d[n]=co@M[:3,:3].T+M[:3,3]
np.savez_compressed(out,**d)
