"""podgląd po sklejeniu żył klatki (+ tętnice jako tło): python3 _kpod.py out.png 'regex żył' 'regex tętnic' 'regex wyróżnionych' [dalsze opcje pokaz.py]"""
import sys, os, json, re, subprocess
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, T3+'/lib'); from zyly import *
W, u = sklej(['klatka'], druk=False); [print('UWAGA', x) for x in u]; o, wz, wt, wy = sys.argv[1:5]; N = [dict(id=c['i'], str='S', cz=0, os=c['P'].ravel().tolist(), r=c['r'].tolist()) for c in W if re.search(wz, c['i'])]
D = [dict(id='tet', str='S', cz=0, os=[x/20 for x in c['os']], r=[x/50 for x in c['r']]) for c in json.load(open(T3+'/dane3d.json'))['e'] if wt and re.search(wt, c['i'])]
f = f'{T3}/podglad/zkl/_p{os.getpid()}.json'
json.dump(dict(nacz=N+D), open(f, 'w')); W_ = ','.join(sorted({n['id'] for n in N if re.search(wy, n['id'])})) if wy else ''
q = subprocess.run(['python3', T3+'/lib/pokaz.py', '-o', o, '--tetnice', f, '--wyroznij', W_]+sys.argv[5:], capture_output=True, text=True); print(q.stdout, q.stderr[-400:]); os.remove(f)
