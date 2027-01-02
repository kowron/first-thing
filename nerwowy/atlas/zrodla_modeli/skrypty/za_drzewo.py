import json,sys,collections,re
r=json.load(open(sys.argv[1]))
cols=r['collections']
def under(o,root):
    return any(c==root or root in cols.get(c,{}).get('path',[]) for c in o['cols'])
obs=[o for o in r['objects'] if under(o,sys.argv[2])]
print(len(obs),collections.Counter(o['type'] for o in obs))
for c,v in cols.items():
    if sys.argv[2] in v['path'] or c==sys.argv[2]:
        ms=[o for o in r['objects'] if c in o['cols']]
        print('  '*(len(v['path'])-1)+c, len(ms), dict(collections.Counter(o['type'] for o in ms)))
