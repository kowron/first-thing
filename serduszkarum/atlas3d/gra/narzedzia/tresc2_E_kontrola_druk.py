import json,sys
d=json.load(open('tresc2/karty_E.json',encoding='utf-8'))
a,b=int(sys.argv[1]),int(sys.argv[2])
for c in d[a:b]:
    print('=====',c['id'],'| zr',c['zr'],'| str',c.get('str'),'| zast',c.get('zast'))
    for k in ('t','la','en','kr','wi','klin','punkty','tab','swiat','polacz','miejsce'):
        v=c.get(k)
        if not v: continue
        if k=='punkty': print('PUNKTY:'); [print(' -',p) for p in v]
        else: print(k.upper()+':',v if isinstance(v,str) else json.dumps(v,ensure_ascii=False))
