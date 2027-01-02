"""podgląd po sklejeniu (prawdziwa prawa strona): python3 klatka_zlozone.py out.json [regex id]"""
from klatka_nar import *
W_, u = sklej(druk=False); [print('UWAGA', x) for x in u if any(x.startswith(c+' ') for c in json.load(open(T3+'/przydzial.json'))['klatka'])]
wz_ = sys.argv[2] if len(sys.argv) > 2 else '.'
json.dump(dict(region='x', nacz=[dict(id=c['i'], cz=c['cz'], str='S', od=None, os=c['P'].ravel().tolist(), r=c['r'].tolist()) for c in W_ if c['reg'] == 'klatka' and re.search(wz_, c['i'])]), open(sys.argv[1], 'w'))
for c in W_:                                                    # gałęzie, których początek leży daleko od wierzchołka rodzica albo rodzicem jest nie to, co trzeba
    if c['reg'] == 'klatka' and c['od'] and c['rod'] == c['i'] and W_[c['od'][0]] is c: print('PĘTLA', c['i'], c['s'], c['cz'])
print('brak rodzica:', [(c['i'], c['s']) for c in W_ if c['reg'] == 'klatka' and not c['od']])
