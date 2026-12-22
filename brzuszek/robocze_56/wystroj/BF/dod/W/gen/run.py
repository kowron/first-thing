"""python3 dod/W/gen/run.py -> dod/W/gen/motywy_w.json (motywy części W; na stronę trafiają w zapisie zwartym przez narz/zrob.py)"""
import sys,os,json,importlib,time
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);sys.path.insert(0,H+'/../../../gen')
import stary
out={}
MOD=(sys.argv[1] if len(sys.argv)>1 else 'm_wnacz,m_wdno').split(',')
F=H+'/motywy_w.json'
if os.path.exists(F): out=json.load(open(F))
for m in MOD:
    t=time.time();M=importlib.import_module(m)
    for p in M.pieces():
        d=p.data(10);d.pop('h',None);out[p.id]={'b':d['b'],'L':d['L']};print('%-12s %6d B  %2d warstw %s %.1fs'%(p.id,len(json.dumps(out[p.id],separators=(',',':'))),len(d['L']),d['b'],time.time()-t))
json.dump(out,open(F,'w'),separators=(',',':'))
