import json,re
h=open('/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/out/N/site/index.html',encoding='utf8').read()
def wyj(z):
    i=h.index(z);i=h.index('{',i);d=0;q=False;j=i
    while j<len(h):
        c=h[j]
        if q:
            if c=='\\': j+=1
            elif c=='"': q=False
        elif c=='"': q=True
        elif c=='{': d+=1
        elif c=='}':
            d-=1
            if not d: break
        j+=1
    return json.loads(h[i:j+1].replace('<\\/','</'))
N=wyj('NTD={"ch"')
json.dump(N,open('/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/N/robocze/ntd.json','w'),ensure_ascii=False)
print(N.keys())
for i,c in enumerate(N['ch']): print(i+1,c['id'],'|',c.get('t'),'|',c.get('sub') or c.get('s'),'|',len(c['secs']),[k for k in c if k not in('secs',)])
c=N['ch'][0];print({k:(v if k!='secs' else '') for k,v in c.items()});print(c['secs'][0].keys())
