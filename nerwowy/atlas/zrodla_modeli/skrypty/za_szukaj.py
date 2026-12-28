import json,sys,re
r=json.load(open(sys.argv[1]))
rx=re.compile(sys.argv[2],re.I)
for o in sorted(r['objects'],key=lambda o:o['name']):
    if o['type']=='FONT' or o['name'].endswith(('.j','.r','.g')) and not o['name'].startswith('Spinal'): continue
    if rx.search(o['name']) and (o['type']!='MESH' or o['tris']>0):
        x=o.get('tris') if o['type']=='MESH' else 'krzywa spl=%d bev=%.4g'%(o.get('splines',0),o.get('bevel_depth',0))
        print(o['name'],'|',x,'|',o['cols'][0][:14],'|',o['parent'])
