"""Lista kontrolna regionu usta do raportu: python3 pok_src/us_raport.py → wydruk w markdown (struktura – strona – jak pokazana)"""
import json, os; T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = json.load(open(T3+'/pok/usta.json')); W = {}
for k, n in (('b', 'bryła/łatka'), ('e', 'linia'), ('pk', 'punkt')):
    for c in D[k]: W.setdefault(c['i'], set()).add(n)
def pot(n): return [n['id']]+[x for c in n.get('c', []) for x in pot(c)]
def w(n, g=0):
    j = ' + '.join(sorted(W.get(n['id'], []))) or ('grupa: podświetla części' if any(x in W for x in pot(n)[1:]) else 'BRAK'); print('  '*g+f"- {n.get('n', n['id'][2:])}{' ('+n['la']+')' if n.get('la') else ''} – s. {n.get('s','')} – {j}")
    for c in n.get('c', []): w(c, g+1)
for n in json.load(open(T3+'/pok_dane/usta.json'))['wezly']: w(n)
