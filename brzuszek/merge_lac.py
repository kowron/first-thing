import json,sys,re
pok=json.load(open('work/lacina_pok.json')); mp=json.load(open('work/lacina_mp.json'))
W={w['id']:w for w in pok['worlds']+mp['worlds']}
META=[('ustna','Jama ustna i gardło','tooth','w','zęby, język, podniebienie, gardło','Ściana przewodu pokarmowego, jama ustna, zęby, ślinianki, język, podniebienie i gardło.'),
('przewod','Przełyk, żołądek, jelita','stomach','t','od przełyku po odbytnicę','Przełyk, żołądek, jelito cienkie i jelito grube.'),
('gruczoly','Wątroba, trzustka, otrzewna','liver','k','wielkie gruczoły i otrzewna','Wątroba z drogami żółciowymi, trzustka i otrzewna.'),
('moczowy','Układ moczowy','kidney','s','nerka i drogi moczowe','Nerka, jej osłonki i naczynia, moczowód, pęcherz moczowy i cewka moczowa.'),
('plciowy','Narządy płciowe','sexes','m','męskie i żeńskie','Narządy płciowe męskie i żeńskie, krocze i dno miednicy.')]
out={'worlds':[]}
for wid,name,icon,col,h,lead in META:
    w=W[wid]; secs=w['sections']
    if wid=='gruczoly':   # kolejność ćwiczeń: wątroba, trzustka, na końcu otrzewna
        otr=[s for s in secs if 'trzewn' in s['name'].lower() or s['id'].startswith('otrz')]
        secs=[s for s in secs if s not in otr]+otr
    out['worlds'].append({'id':wid,'name':name,'icon':icon,'color':col,'h':h,'lead':lead,'sections':secs})
json.dump(out,open('data/lacina.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
for w in out['worlds']: print(w['id'],len(w['sections']),sum(len(s['items']) for s in w['sections']),[s['name'] for s in w['sections']] if w['id']=='gruczoly' else '')
# świat „Na preparatach” (bajers)
import os
pp='../bajers_brz/out/lacina_prep.json'
if os.path.exists(pp):
    pw=json.load(open(pp))['world']
    for s in pw['sections']:
        s['items']=[i for i in s['items'] if i['pl']!='wędzidełko zastawki okrężnicy']   # polska nazwa z dopiskiem spoza Bochenka
    out['worlds'].append(pw)
    json.dump(out,open('data/lacina.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print('preparaty',len(pw['sections']),sum(len(s['items']) for s in pw['sections']))
