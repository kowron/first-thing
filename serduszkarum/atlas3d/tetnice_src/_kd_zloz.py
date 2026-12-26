"""Dane robocze silnika: gotowe regiony z T3/tetnice + brakujące id z bazy (proba) -> silnik/proba/dane3d.json z kierunkami patrzenia"""
import sys, os, json, shutil; S = '/tmp/claude-0/s/560123589124/scratchpad/t3d'; sys.path.insert(0, S+'/lib'); sys.path.insert(0, S+'/silnik')
import tetnice as M; from tetnice import *
P0 = S+'/silnik/proba'; R0 = P0+'/kd_t'; shutil.rmtree(R0, ignore_errors=True); os.makedirs(R0+'/tetnice'); jest = set()
for f in sorted(os.listdir(S+'/tetnice')):
    if f.endswith('.json') and not f.startswith('_'):
        try: d = json.load(open(S+'/tetnice/'+f))
        except Exception: continue
        jest |= {c['id'] for c in d['nacz']}; shutil.copy(S+'/tetnice/'+f, R0+'/tetnice/'+f); print(f, len(d['nacz']))
pr = json.load(open(P0+'/tetnice/_proba.json')); pr['nacz'] = [c for c in pr['nacz'] if c['id'] not in jest and c['cz'] == 0]; json.dump(pr, open(R0+'/tetnice/_proba.json', 'w')); print('z próby', len(pr['nacz']))
M.T3 = R0; W, uw = M.sklej(wyjscie=P0+'/kd_t/dane3d.json', druk=False); print('uwag', len(uw)); import widoki; widoki.main(P0+'/kd_t/dane3d.json')
