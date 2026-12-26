"""wycinki regionu do podglądu: podglad/mozg_szyja.json, podglad/mozg_oko.json"""
import json; T='/tmp/claude-0/s/560123589124/scratchpad/t3d/'
d=json.load(open(T+'tetnice/mozg.json'))
K=('t-kregowa','rdzeniow','t-podstawna','g-oponowa','dolna-tylna'); json.dump(dict(nacz=[c for c in d['nacz'] if any(k in c['id'] for k in K)]),open(T+'podglad/mozg_szyja.json','w'))
K=('t-oczna','siatkowki','lzowa','rzeskowe','gg-miesniowe','nadoczod','sitowa','oponowa-przed','powiekowe','nadblocz','grzbietowa-nosa','szyjna-w','zatoki'); json.dump(dict(nacz=[c for c in d['nacz'] if any(k in c['id'] for k in K) and 'kregowa' not in c['id']]),open(T+'podglad/mozg_oko.json','w'))
