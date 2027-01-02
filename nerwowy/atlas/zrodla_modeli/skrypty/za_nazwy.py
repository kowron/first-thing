import json,sys,collections,re
r=json.load(open(sys.argv[1]))
cols=r['collections']
obs=[o for o in r['objects'] if sys.argv[2] in o['cols']]
for o in sorted(obs,key=lambda o:(o['parent'] or '',o['name'])):
    if o['type']=='FONT': continue
    x=''
    if o['type']=='MESH': x=f"t={o['tris']} mods={','.join(o['mods'])}"
    if o['type']=='CURVE': x=f"bevel={o['bevel_depth']:.4g} obj={o['bevel_obj']} spl={o['splines']} pts={o['pts']}"
    print(o['name'],'|',o['type'][0],'|',o['parent'],'|',x)
