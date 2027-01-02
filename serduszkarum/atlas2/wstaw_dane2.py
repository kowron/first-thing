import json,collections,sys
R='/home/user/first-thing/serduszkarum/data/'
db={f:json.load(open(R+f+'.json')) for f in ['mapa_tetnic','mapa_zyl','mapa_odd']}
idx={}
def walk(o):
  if isinstance(o,dict):
    if 'id' in o and 'n' in o and str(o['id'])[:2] in('t-','z-','o-','g-','gg','a-','k-'): idx.setdefault(o['id'],o)
    for v in o.values(): walk(v)
  elif isinstance(o,list):
    for v in o: walk(v)
for d in db.values(): walk(d)
print(len(idx)); poza=[];n=collections.Counter()
for f in ['Z6','KZ1','KZ2','KZ3','KO1','KO2']:
  for e in json.load(open(f'raporty/{f}_dane.json')):
    if e.get('ok') is False: n['odrz']+=1; continue
    o=idx.get(e.get('id')); p=e.get('pole'); v=e.get('ma_byc')
    if o is None or p not in('s','i','zesp') or v in(None,''): poza.append((f,e)); continue
    st=o.get(p)
    if isinstance(st,str) and not isinstance(v,str) or st is not None and type(st)!=type(v): 
      if p=='s': v=str(v)
      else: poza.append((f,'TYP',type(st).__name__,e)); continue
    if p=='zesp' and any((x.get('id') if isinstance(x,dict) else x) not in idx for x in v if isinstance(x,(dict,str)) and str(x.get('id') if isinstance(x,dict) else x)[:2] in('z-','t-','o-')): poza.append((f,'ZESP',e)); 
    if st!=v: n[f+p]+=1
    o[p]=v
print(dict(n))
for x in poza: print(json.dumps(x,ensure_ascii=False)[:600])
if '-w' in sys.argv:
  for f,d in db.items(): json.dump(d,open(R+f+'.json','w'),ensure_ascii=False,indent=1)
