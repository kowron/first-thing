"""osie miednicy z podziałem na płeć do podglądu: podglad/mie_m.json, podglad/mie_k.json"""
import json, sys; T='/tmp/claude-0/s/560123589124/scratchpad/t3d/'
d = json.load(open(T+'tetnice/miednica.json'))
for p in 'mk': json.dump(dict(nacz=[c for c in d['nacz'] if c.get('plec', p) == p]), open(T+f'podglad/mie_{p}.json', 'w'))
