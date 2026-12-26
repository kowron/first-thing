"""python3 gen/run.py MODUŁ[,MODUŁ] -> proby/<moduł>.json (dane do podglądu)"""
import sys, importlib, json, os, time
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
out={}
K=int(os.environ.get('K','10'))
for m in sys.argv[1].split(','):
    t=time.time(); M=importlib.import_module(m); 
    for p in M.pieces():
        d=p.data(K); out[p.id]=d; print('%-16s %6d B  %3d warstw  %s  %.1fs'%(p.id,len(json.dumps(d,separators=(',',':'))),len(d['L']),d['b'],time.time()-t))
json.dump(out,open(os.path.join(H,'..','proby',sys.argv[2] if len(sys.argv)>2 else 'p.json'),'w'),separators=(',',':'))
