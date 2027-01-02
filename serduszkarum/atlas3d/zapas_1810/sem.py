import json,collections,re,sys
w=json.load(open('cache/odkr/wid_p.json')); d=json.load(open('dane3d_pok.json')); m=json.load(open('mapa_pok.json'))['drzewo']; sc=d['sc']
N={};K=[]
def f(n,p,g,r):
    r=n.get('r') or r; N[n['id']]=dict(n=n['n'],typ=n.get('typ'),r=r,p=p,g=g,c=[c['id'] for c in n.get('c',[])]); K.append(n['id']); [f(c,n['id'],g+1,r) for c in n.get('c',[])]
f(m,None,0,'pok')
body={b['i'] for b in d['b'] if not b.get('lt')}
kind={}
for b in d['b']: kind.setdefault(b['i'],'LT' if b.get('lt') else 'BR')
for b in d['pk']: kind.setdefault(b['i'],'PK')
for b in d['e']: kind.setdefault(b['i'],'LIN' if b.get('l') else 'RURA')
def anc(i):
    while i: yield i; i=N[i]['p']
def sem(i):
    for a in anc(i):
        if a in sc:
            s=sc[a]; u=set(s.get('ukryj') or []); 
            B=[x for x in anc(i) if x in body and x!=i]
            return a, 'otw' if any(x in u for x in B) else 'pok' if s.get('pokaz') else 'cie' if s.get('tnij') else 'zew'
    return None,'brak'
if __name__=='__main__':
    S=set(sys.argv[1].split(','))
    for i in K:
        if N[i]['r'] in S: a,s=sem(i); print('  '*N[i]['g']+i[2:],'|',N[i]['n'],'|',N[i]['typ'],kind.get(i,'-'),s,'' if a==i else '<'+str(a)[2:],'wid',w['wid'].get(i))
