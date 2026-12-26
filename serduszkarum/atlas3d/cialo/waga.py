import json,sys,os
W=os.path.dirname(os.path.abspath(__file__))+'/wyjscie/'; s=0; kb=0
for p in ['podstawa','narzady','zenskie','miesnie-kg','miesnie-kd','miesnie-tulow','miesnie-glowa','mozg','zyly']:
    if not os.path.exists(W+p+'.json'): continue
    j=json.load(open(W+p+'.json')); L=sorted(((o['nt']*(2 if 'l' in o else 1),o['id'],o.get('str')) for o in j['ob']),reverse=True); n=sum(x[0] for x in L); s+=n; k=os.path.getsize(W+p+'.json')//1024; kb+=k
    print(p,n,k,'kB',len(L),'ob.:',', '.join(f'{b}{"" if c is None else ""} {a}' for a,b,c in L[:int(sys.argv[1]) if len(sys.argv)>1 else 12]))
print('RAZEM',s,kb,'kB')
