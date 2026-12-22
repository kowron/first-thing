"""python3 run.py modul[,modul] wyj.json – dane motywów z tego katalogu"""
import sys, importlib, json, os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H); sys.path.insert(0,H+'/../../../gen')
import stary  # zapis tylko M O c l h v z (taki rozwija strona)
out={}
for m in sys.argv[1].split(','):
    M=importlib.import_module(m)
    for p in M.pieces():
        d=p.data(10); d.pop('h',None); d.pop('use',None); out[p.id]=d; print('%-12s %6d B %2d warstw %s'%(p.id,len(json.dumps(d,separators=(',',':'))),len(d['L']),d['b']))
json.dump(out,open(sys.argv[2],'w'),separators=(',',':'))
