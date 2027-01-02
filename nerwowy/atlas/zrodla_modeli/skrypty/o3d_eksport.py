import bpy,sys,json,re,numpy as np
out=sys.argv[sys.argv.index('--')+1]
data={};spis=[];i=0
for f in ('upper-limb','lower-limb'):
    bpy.ops.wm.open_mainfile(filepath='pliki/open3d/%s.blend'%f, load_ui=False, use_scripts=False); dg=bpy.context.evaluated_depsgraph_get()
    for o in bpy.data.objects:
        if o.type not in ('MESH','CURVE'): continue
        chain=[o.name]; p=o.parent
        while p: chain.append(p.name); p=p.parent
        cols=[c.name for c in o.users_collection]; chain=chain+cols
        nerw=any(re.search(r'nerve|nerves|plexus|root',c,re.I) for c in chain) and not o.name.endswith(('.j','.t','.g','.st'))
        kosc=re.match(r'^(Femur|Tibia|Humerus|Ulna|Radius|Hip bone|Sacrum|Scapula|Clavicle)',o.name)
        if not(nerw or kosc): continue
        ev=o.evaluated_get(dg); me=ev.to_mesh()
        if me is None or not len(me.polygons): continue
        n=len(me.vertices); co=np.empty(n*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3).astype(float)
        M=np.array(ev.matrix_world); w=co@M[:3,:3].T+M[:3,3]
        me.calc_loop_triangles(); t=np.empty(len(me.loop_triangles)*3,np.int32); me.loop_triangles.foreach_get('vertices',t); t=t.reshape(-1,3)
        if np.linalg.det(M[:3,:3])<0: t=t[:,::-1]
        data['v%d'%i]=w.astype(np.float32); data['t%d'%i]=t
        spis.append(dict(i=i,name=o.name,chain=chain[1:4],plik=f,kat='nerw' if nerw else 'kosc',tris=len(t),min=w.min(0).round(4).tolist(),max=w.max(0).round(4).tolist())); i+=1
np.savez_compressed(out+'/o3d_siatki.npz',**data); json.dump(spis,open(out+'/o3d_siatki.json','w'))
print(len(spis),sum(s['kat']=='nerw' for s in spis),sum(s['tris'] for s in spis if s['kat']=='nerw'))
for s in spis:
    if s['name'].split('.')[0] in ('Femur','Humerus','Hip bone','Sacrum'): print(s['name'],s['min'],s['max'])
