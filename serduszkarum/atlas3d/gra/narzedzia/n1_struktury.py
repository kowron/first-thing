# n1_struktury.py [--pokaz] – sprawdza, czy przy każdej kuleczce ma co świecić: struktury karty (tresc2/struktury_kart.json) a struktury jej świata (tresc/podpisy.json)
import json,os,sys
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R=json.load(open(D+'/tresc/rozmieszczenie_tematy2.json'))['swiaty']; P=json.load(open(D+'/tresc/podpisy.json')); S=json.load(open(D+'/tresc2/struktury_kart.json')); ids=list(P['st'])
K={k['id']:k for x in 'ABCDEFGH' for k in json.load(open(f'{D}/tresc2/karty_{x}.json'))}
def klucze(kl):
    c=kl.split('|'); a=[c[0]]
    if len(c)>2 and c[2]: a+=[c[0]+'-'+c[2],c[0]+':'+c[2],c[0]+'|'+c[2]]
    return a
w={}
for kl,z in R.items():
    have=set()
    for n in set(P['m'])|set(P['z']):
        if n==kl.split('|')[0] or n in klucze(kl) or n.startswith(kl.split('|')[0]+'|') or n==kl:
            for t in ('m','z'):
                for r in P[t].get(n,[]): have.add(ids[r[0]])
    for m in z['miejsca']:
        for c in m['karty']: w[c[0]]=(kl,c[1],have)
zle=0
for i,(kl,s,have) in w.items():
    a=[x for x in S.get(i,[]) if x in have]
    if not a:
        zle+=1; print(i,'|',K[i]['t'],'|',kl,round(s),'| ma:',S.get(i),'| w świecie:',' '.join(sorted(have)) if '--pokaz' in sys.argv else len(have))
print('kart bez świecącej struktury w swoim świecie:',zle,'z',len(w)); print(sorted(set(P['m'])|set(P['z'])) if '--swiaty' in sys.argv else '')
