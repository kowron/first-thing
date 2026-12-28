import bpy,sys,json,collections,numpy as np
src,out=sys.argv[sys.argv.index('--')+1:]
bpy.ops.wm.open_mainfile(filepath=src, load_ui=False, use_scripts=False)
res={'objects':[],'collections':{},'units':(bpy.context.scene.unit_settings.system,bpy.context.scene.unit_settings.scale_length)}
for o in bpy.data.objects:
    d=dict(name=o.name,type=o.type,cols=[c.name for c in o.users_collection],parent=o.parent.name if o.parent else None,
           loc=list(o.matrix_world.translation),data=o.data.name if o.data else None)
    if o.type=='MESH':
        me=o.data
        d['verts']=len(me.vertices); d['tris']=sum(len(p.vertices)-2 for p in me.polygons)
        d['mods']=[m.type for m in o.modifiers]
        if len(me.vertices):
            co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
            M=np.array(o.matrix_world); w=co@M[:3,:3].T+M[:3,3]
            d['min']=w.min(0).tolist(); d['max']=w.max(0).tolist()
    elif o.type=='CURVE':
        c=o.data
        d['bevel_depth']=c.bevel_depth; d['bevel_obj']=c.bevel_object.name if c.bevel_object else None
        d['splines']=len(c.splines); d['pts']=sum(len(s.points) or len(s.bezier_points) for s in c.splines)
        d['stypes']=list({s.type for s in c.splines}); d['res']=[c.resolution_u,c.bevel_resolution]
        pts=[]
        for s in c.splines:
            for p in (s.bezier_points if s.type=='BEZIER' else s.points): pts.append(list(p.co)[:3])
        if pts:
            co=np.array(pts); M=np.array(o.matrix_world); w=co@M[:3,:3].T+M[:3,3]
            d['min']=w.min(0).tolist(); d['max']=w.max(0).tolist()
        d['mods']=[m.type for m in o.modifiers]
    res['objects'].append(d)
def walk(c,path):
    res['collections'][c.name]=dict(path=path,n=len(c.objects))
    for ch in c.children: walk(ch,path+[c.name])
for s in bpy.data.scenes: walk(s.collection,[])
json.dump(res,open(out,'w'))
print(len(res['objects']),collections.Counter(o['type'] for o in res['objects']),res['units'])
for k,v in res['collections'].items():
    if len(v['path'])<=2: print('  '*len(v['path']),k,v['n'])
