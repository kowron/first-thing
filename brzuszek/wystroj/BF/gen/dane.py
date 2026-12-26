"""zbiera dane do strony: gotowe motywy (proby/wszystko.json) + łączniki -> proby/strona.json"""
import sys,json,os
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
import m_lacz
W=json.load(open(H+'/../proby/wszystko.json'));out={}
BIORE='watroba grube petle wiadro_t wiadro wiadro_f paproc lisc nerka pisanka_j ksiazka zolc'.split()
for k in BIORE: out[k]=W[k]
for p in m_lacz.pieces():
    d=p.data(10); d.pop('h',None); out[p.id]=d
for k,v in out.items(): v.pop('use',None); print('%-12s %6d'%(k,len(json.dumps(v,separators=(',',':')))),v['b'])
json.dump(out,open(H+'/../proby/strona.json','w'),separators=(',',':')); print('razem',os.path.getsize(H+'/../proby/strona.json')//1024,'KB')
