"""Karty części oka – wyłącznie z rejestrów (dane/rejestr_*.json) i listy scen. python3 oko/karty.py → oko/dane/oko-karty.json i oko/dane/spis.json

Co widać w oku, mówi oko/dane/struktury.json (identyfikator → gdzie w bryle). Karta: pl, la, skr (krótki napis), poz (poziom z rejestru), r (należy do), cz (części), wym (wymiary), czyn (czynność), zaop (co zaopatruje), unerw (nerwy), przy (przyczepy), s (strona Bochenka).
Pole `uwaga` rejestru jest dla budujących, dlatego na kartę nie idzie."""
import glob, json
from pathlib import Path
D = Path(__file__).parent/'dane'; A = Path(__file__).parent.parent/'dane'; R = {}
for f in sorted(glob.glob(str(A/'rejestr_*.json'))):
    for s in json.load(open(f))['struktury']: R[s['id']] = s
W = json.load(open(D/'struktury.json')); Z = json.load(open(A/'sceny_oko.json')); O = next(o for o in Z['okolice3d'] if o['id'] == 'o-galka-oczna'); V = [w for w in Z['widoki'] if w['okolica'] == O['id']]
M = next(o for o in Z['okolice3d'] if o['id'] == 'o-miesnie-oka'); V += [w for w in Z['widoki'] if w['okolica'] == M['id']]
scena = list(dict.fromkeys([*O['struktury'], *M['struktury'], *(i for w in V for i in w['struktury'])])); obce = [i for i in W if i not in R or i not in scena]
if obce: raise SystemExit(f'struktury spoza rejestru albo sceny: {obce}')
lista = lambda x: [] if not x else x if isinstance(x, list) else [x]; nazwa = lambda i: R[i]['pl'] if i in R else i; K = {}
for i in W:
    s = R[i]; cz = lista(s.get('czesci')) or sorted((x for x in scena if R[x].get('rodzic') == i), key=lambda x: R[x].get('kolej', 0))
    k = dict(pl=s['pl'], la=s.get('la'), skr=s.get('skr'), r=s.get('rodzic'), cz=cz, wym=s.get('wymiar'), czyn=s.get('czynnosc'), zaop=[nazwa(x) for x in lista(s.get('zaopatruje'))], unerw=lista(s.get('unerwienie')), przy=lista(s.get('przyczepy')), s=s['strona'], nr=scena.index(i), poz=s['poziom']); K[i] = {a: b for a, b in k.items() if b not in (None, [], '')}
N = {i: R[i]['pl'] for k in K.values() for i in [*k.get('cz', []), *k.get('unerw', []), *lista(k.get('r'))] if i not in K and i in R}                            # nazwy, do których karta tylko się odwołuje
(D/'oko-karty.json').write_text(json.dumps(dict(karty=K, nazwy=N), ensure_ascii=False, separators=(',', ':')))
(D/'spis.json').write_text(json.dumps(dict(id=O['id'], n=O['tytul'], la=R['galka-oczna']['la'], ok=[[O['id'], O['tytul'], R['galka-oczna']['la'], 'warstwy'], [M['id'], M['tytul'], R['oczodol'].get('la'), 'miesnie']], st=[[i, R[i]['pl'], R[i].get('la'), [x for x in [*lista(R[i].get('inne_pl')), *lista(R[i].get('inne_la'))] if isinstance(x, str)], R[i]['poziom']] for i in sorted(K, key=lambda i: (R[i]['poziom'], i))]), ensure_ascii=False, separators=(',', ':')))
print('karty', len(K))
for o in (O, M): wl = [i for i in o['struktury'] if i not in W]; print(f"  okolica {o['id']}: {len(o['struktury']) - len(wl)} z {len(o['struktury'])}" + (', brakuje: ' + ', '.join(wl) if wl else ''))
for w in V: x = [i for i in w['struktury'] if i not in W]; print(f"  widok {w['id']}: {len(w['struktury']) - len(x)} z {len(w['struktury'])}" + (', brakuje: ' + ', '.join(x) if x else ''))
