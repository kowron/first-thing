"""Błędnik (t. V, s. 439–481): kostny z prawdziwej ściany, a gdy zrobi się szklany – pełny błoniasty w środku; pola zmysłowe z nerwami; ślimak przecięty wzdłuż osi. Kształty kostne te same co w spacerze po uchu."""
from _wspolne import *
from nerwy import *
from _bryly_wspolne import wczytaj_tk, tk, plaster, czesci, przytnij, zwrot, BLEDNIK_KOSTNY
W, B = wczytaj_tk('ucho_tkanka'), wczytaj_tk('blednik'); OE = 'openear'; SL = wczytaj_bryly('ucho', pelne=True)
KOSC, KOSC2, BLON, BLON2, ZMY, NERW = '#F1E8D6', '#C2A07C', '#AFC4CB', '#C2ABA6', '#CE7468', '#EBDCA8'
KOSTNE = BLEDNIK_KOSTNY
# bańki, osklepek i zakręt podstawny: nazwane części tej samej ściany
BAS, OSS = np.array([23.01, -84.63, 1508.9]), np.array([.12, -.993, .019])
def dziel(k, nowe, f):
    b = W[k]; g = f(b['v']); q = czesci(b['v'], b['t'], b['n'], {**g, k: -np.max(list(g.values()), 0)}, **{e: b[e] for e in 'aw'}); W.update(q)
for k, pl in (('przedni', 'przednia'), ('tylny', 'tylna'), ('boczny', 'boczna')): c = B['banka-'+k]['v'].mean(0); dziel('blednik-kanal-'+k, 1, lambda v: {'blednik-banka-'+pl: 1.55-np.linalg.norm(v-c, axis=1)})
dziel('blednik-slimak', 2, lambda v: {'blednik-osklepek': (v-BAS)@OSS-2.15, 'blednik-zakret-podstawny': .95-(v-BAS)@OSS})
BLONY = ['bl-'+q for q in B if q.startswith(('przewod-', 'banka-', 'lagiewk', 'woreczek', 'worek', 'srodchlonki'))]; POLA = ['bl-'+q for q in B if q.startswith(('plamka', 'grzebien', 'osklepek', 'narzad'))]; NERWY = ['bl-'+q for q in B if q.startswith(('nerw', 'zwoj', 'wlokna'))]+['nerw-vii', 'nerw-viii-slimakowy', 'nerw-viii-przedsionkowy']; WEWN = ['bl-blaszka-kostna', 'bl-wrzecionko']; WSZ = KOSTNE+BLONY+POLA+NERWY+WEWN+['bl-schody-bebenka', 'bl-schody-przedsionka']
PUSTO = dict(**{'przewod-sluchowy-wewnetrzny': 'brak'}, kosc='brak', czaszka='brak', twarz='brak', kregoslup='brak', klatka='brak', miesien='brak', narzad='brak', naczynie='brak', mozg='brak', oko='brak', skora='brak', **{q: 'brak' for q in ('nerw-*', 'galezie-*', 'galaz-*', 'zwoj-*', 'opona-*', 'ucho-kosc', 'tetnica-szyjna')})
def tlo(*pelne, **k): return {**PUSTO, **dict.fromkeys(WSZ, 'brak'), **dict.fromkeys(pelne, 'pelny'), **{a.replace('__', '|').replace('_', '-').replace('|', '_'): v for a, v in k.items()}}
def szklo(L, v): return {q: v for q in L}
C = (27.2, -81.2, 1510)
O = Okolica('blednik', 'Błędnik', widok=dict(cel=C, szer=23, wys=16.5, az=62, el=14, bok='L', prawa='brak', poziom=4, nazwa='błędnik', kr='Błędnik', tkanka=True, zostan=KOSTNE+BLONY, takze=['przedsionek', 'slimak'],
    glebokosc=[dict(id='kostny', n='kostny', start=True, tlo={**tlo(*KOSTNE, 'strzemiaczko', 'nerw-viii-slimakowy', 'nerw-viii-przedsionkowy')}, podpisy=['przedsionek', 'ślimak', 'kanał półkolisty przedni', 'kanał półkolisty tylny', 'kanał półkolisty boczny', 'odnoga wspólna kanałów półkolistych', 'okienko przedsionka', 'okienko ślimaka', 'bańka kostna przednia', 'bańka kostna boczna', 'bańka kostna tylna']),
        dict(id='bloniasty', n='błoniasty', tlo={**tlo(*BLONY, 'strzemiaczko'), **szklo(KOSTNE, .3)}, podpisy=['łagiewka', 'woreczek', 'przewód ślimakowy', 'przewód półkolisty przedni', 'przewód półkolisty tylny', 'przewód półkolisty boczny', 'worek śródchłonki', 'przewód śródchłonki', 'przewód łączący', 'bańka błoniasta']),
        dict(id='zmysly', n='zmysły i nerwy', tlo={**tlo(*POLA, *[q for q in NERWY if q != 'nerw-vii'], 'bl-blaszka-kostna'), **szklo(KOSTNE, .18), **szklo(BLONY, .26)}, podpisy=['plamka łagiewki', 'plamka woreczka', 'grzebień bańkowy', 'narząd spiralny', 'nerw łagiewkowy', 'nerw woreczkowy', 'nerw bańkowy przedni', 'nerw bańkowy tylny', 'zwój przedsionkowy', 'zwój spiralny'])],
    tel=dict(cel=C, szer=19, wys=30), pion=dict(cel=C, szer=22, wys=26)), tlo=PUSTO)
def b(pl, k, c, c2=None, nowa=True, **kw): return tk(O, pl, 'bl-'+k, B[k], c, c2, nowa=nowa, **kw)
# ——— błędnik kostny ———
for k, pl, p in (('slimak', 'ślimak', 2), ('przedsionek', 'przedsionek', 2), ('kanal-przedni', 'kanał półkolisty przedni', 3), ('kanal-tylny', 'kanał półkolisty tylny', 3), ('kanal-boczny', 'kanał półkolisty boczny', 3), ('odnoga-wspolna', 'odnoga wspólna kanałów półkolistych', 3)): tk(O, pl, 'blednik-'+k, W['blednik-'+k], KOSC, KOSC2, zr=OE, poziom=p)
b('wrzecionko', 'wrzecionko', '#E9DBC0', '#BFA17E', poziom=3); b('blaszka spiralna kostna', 'blaszka-kostna', '#EFE3CA', '#BFA17E', poziom=3)
for k, pl, c in (('schody-przedsionka', 'schody przedsionka', '#E9D6A8'), ('schody-bebenka', 'schody bębenka', '#D9C3B4')): q = SL[k]; tk(O, pl, 'bl-'+k, dict(v=q['v'], t=q['t'], n=q['n']) if q['n'] is not None else (q['v'], q['t']), c, zr=OE, poziom=3)
for k, pl in (('przednia', 'bańka kostna przednia'), ('tylna', 'bańka kostna tylna'), ('boczna', 'bańka kostna boczna')): tk(O, pl, 'blednik-banka-'+k, W['blednik-banka-'+k], KOSC, KOSC2, zr=OE, poziom=4)
tk(O, 'osklepek ślimaka', 'blednik-osklepek', W['blednik-osklepek'], KOSC, KOSC2, zr=OE, poziom=4); tk(O, 'zakręt podstawny ślimaka', 'blednik-zakret-podstawny', W['blednik-zakret-podstawny'], KOSC, KOSC2, zr=OE, poziom=4); q = SL['wodociag-przedsionka']; tk(O, 'wodociąg przedsionka', 'blednik-wodociag', (q['v'], q['t']), KOSC, zr=OE, poziom=4)
[O.S[i]['bryly'].extend(L) for i, L in ((next(i for i, x in enumerate(O.S) if x['id'] == a), L) for a, L in (('slimak', ['blednik-osklepek', 'blednik-zakret-podstawny']), ('kanal-polkolisty-przedni', ['blednik-banka-przednia']), ('kanal-polkolisty-tylny', ['blednik-banka-tylna']), ('kanal-polkolisty-boczny', ['blednik-banka-boczna'])))]
# ——— błędnik błoniasty ———
b('łagiewka', 'lagiewka', BLON, BLON2, poziom=3); b('woreczek', 'woreczek', BLON, BLON2, poziom=3); b('przewód ślimakowy', 'przewod-slimakowy', '#9DB9C6', BLON2, poziom=2)
for k in ('przedni', 'tylny', 'boczny'): b('przewód półkolisty '+k, 'przewod-'+k, BLON, BLON2, poziom=4); b('bańka błoniasta', 'banka-'+k, '#B9CBCF', BLON2, nowa=k == 'przedni', poziom=4)
b('przewód łączący', 'przewod-laczacy', BLON, BLON2, poziom=4); b('przewód łagiewkowo-woreczkowy', 'lagiewkowo-woreczkowy', BLON, BLON2, poziom=4); b('przewód śródchłonki', 'srodchlonki-zatoka', BLON, BLON2, poziom=4); b('worek śródchłonki', 'worek-srodchlonki', BLON, BLON2, poziom=4)
# ——— pola zmysłowe i nerwy ———
b('plamka łagiewki', 'plamka-lagiewki', ZMY, poziom=4); b('plamka woreczka', 'plamka-woreczka', ZMY, poziom=4); b('narząd spiralny', 'narzad-spiralny', ZMY, poziom=3)
for k in ('przedni', 'tylny', 'boczny'): b('grzebień bańkowy', 'grzebien-'+k, ZMY, nowa=k == 'przedni', poziom=4); b('osklepek grzebienia bańkowego', 'osklepek-'+k, '#EBDCC6', nowa=k == 'przedni', poziom=4)
for k, pl in (('nerw-lagiewkowy', 'nerw łagiewkowy'), ('nerw-woreczkowy', 'nerw woreczkowy'), ('nerw-bankowy-przedni', 'nerw bańkowy przedni'), ('nerw-bankowy-boczny', 'nerw bańkowy boczny'), ('nerw-bankowy-tylny', 'nerw bańkowy tylny'), ('zwoj-przedsionkowy', 'zwój przedsionkowy'), ('zwoj-spiralny', 'zwój spiralny'), ('wlokna-slimakowe', 'część ślimakowa nerwu przedsionkowo-ślimakowego')): b(pl, k, '#E0B870' if k.startswith('zwoj') else NERW, nowa=False)
# ——— miejsca ———
for pl, p, r, poz in [('zachyłek kulisty', (26.6, -82.6, 1507.6), .8, 4), ('zachyłek eliptyczny', (27.2, -80.6, 1510.2), .8, 4), ('grzebień przedsionka', (26.6, -81.7, 1509.1), .6, 4), ('odnoga bańkowa kanału półkolistego', (29.2, -82.9, 1511.8), .7, 4), ('odnoga pojedyncza kanału półkolistego', (29.6, -78.6, 1509.3), .7, 4), ('podstawa ślimaka', (24.2, -82.4, 1508.6), 1.2, 4), ('szpara osklepka', (22.7, -87.0, 1509.5), .5, 4), ('kanalik ślimaka', (25.6, -82.0, 1503.9), .6, 4), ('otwór słuchowy wewnętrzny', (15.4, -76.6, 1505.8), 2.4, 3), ('dno przewodu słuchowego wewnętrznego', (22.4, -81.2, 1508.4), 1.4, 4), ('wyniosłość łukowata', (29.6, -80.4, 1517.6), 1.2, 4)]: O.miejsce(pl, p, prom=r, poziom=poz)
# ——— ślimak przecięty wzdłuż osi wrzecionka ———
import io; from PIL import Image
Q = np.load(Path(__file__).parent/'bryly/slimak_przekroj.npz'); ks_ = tuple(Q['ks']); nn_ = np.cross(Q['u'], Q['v']); nn_ = nn_ if nn_[0] > 0 else -nn_
plaster(O, 'slimak', Q['p0'], Q['u'], Q['v'], np.asarray(Image.open(io.BytesIO(Q['zdj'].tobytes())), 'f4')/255, {str(n): np.unpackbits(Q[f'm{i}'])[:ks_[0]*ks_[1]].reshape(ks_).astype(bool) for i, n in enumerate(Q['nazwy'])}, float(Q['px']), normalna=nn_, spod=True)
tyl_ = {}
for i, k in enumerate(('blednik-slimak', 'blednik-osklepek', 'blednik-zakret-podstawny')): b_ = W[k]; f_ = -(b_['v']-Q['p0'])@nn_-.02; g_ = przytnij(np.c_[b_['v'], b_['a'], b_['w']], b_['t'], f_, np.c_[b_['n'], 0*b_['a'], 0*b_['w']], 0.); tyl_[k] = dict(v=g_[0][:, :3], a=g_[0][:, 3], w=g_[0][:, 4], n=g_[2][:, :3], t=g_[1])
o_ = np.cumsum([0]+[len(x['v']) for x in tyl_.values()]); tk(O, 'ślimak', 'bl-slimak-tyl', dict(t=np.concatenate([x['t']+d for x, d in zip(tyl_.values(), o_)]), **{e: np.concatenate([x[e] for x in tyl_.values()]) for e in 'vnaw'}), KOSC, KOSC2, nowa=False, zr=OE); WSZ.append('bl-slimak-tyl')
for k_, w_ in O.B.items():                                      # części kostne leżą na wspólnej kracie punktów: bez tego przy dużym zbliżeniu widać włosowe szpary na stykach
    if k_.startswith('blednik-') or k_ == 'bl-slimak-tyl': w_['krata'] = 1
SR_ = Q['p0']+Q['u']*ks_[0]*Q['px']*.5+Q['v']*ks_[1]*Q['px']*.5
O.dodaj_widok('slimak', 'ślimak przecięty', az=80, el=7, cel=[round(float(x), 2) for x in SR_], szer=13.6, wys=10.6, gleb=False, ciecie=dict(n=[round(float(x), 4) for x in nn_], d=round(-float(nn_@Q['p0'])-26, 3)), plyta=1, tkanka=True, tlo=tlo('bl-slimak-tyl', 'nerw-viii-slimakowy', 'nerw-viii-przedsionkowy'), podpisy=['schody przedsionka', 'schody bębenka', 'przewód ślimakowy', 'narząd spiralny', 'blaszka spiralna kostna', 'wrzecionko', 'zwój spiralny', 'część ślimakowa nerwu przedsionkowo-ślimakowego'], tel=dict(cel=[round(float(x), 2) for x in SR_], szer=9.6, wys=15))
# ——— trzy płaszczyzny kanałów: krążki z cienkiego szkła przez środki pętli ———
import json; OSIE = {'przedni': ((29.6, -80.0, 1513.5), (.88, .34, -.33), '#D0705F'), 'tylny': ((30.5, -76.5, 1508.3), (-.52, .83, -.22), '#6F9E68'), 'boczny': ((31.4, -80.8, 1509.8), (0, -.36, -.93), '#6A80BE')}
for k, (c, n, bar) in OSIE.items():
    n = np.array(n, float); n /= np.linalg.norm(n); a = np.cross(n, [0, 0, 1.]) if abs(n[2]) < .8 else np.cross(n, [1., 0, 0]); a /= np.linalg.norm(a); b_ = np.cross(n, a); f = np.linspace(0, 2*np.pi, 64, endpoint=False); R_ = np.outer(np.cos(f), a)+np.outer(np.sin(f), b_); v = np.r_[[np.array(c)+n*.04], np.array(c)+n*.04+R_*5.2, [np.array(c)-n*.04], np.array(c)-n*.04+R_*5.2]; i = np.arange(64); j = (i+1) % 64; t_ = np.r_[np.c_[0*i, 1+i, 1+j], np.c_[0*i+65, 66+j, 66+i], np.c_[1+i, 66+i, 66+j], np.c_[1+i, 66+j, 1+j]]; O.dolacz('kanał półkolisty '+k, 'bl-plaszczyzna-'+k, v, t_, mat='tkanka', strona='L+P', czesc=True, zr='wlasne'); O.B['bl-plaszczyzna-'+k].update(n=bar); WSZ.append('bl-plaszczyzna-'+k)
PLA = ['bl-plaszczyzna-'+k for k in OSIE]+['bl-slimak-tyl']; O.dodaj_widok('plaszczyzny', 'trzy płaszczyzny', az=36, el=40, cel=(30, -80, 1510.6), szer=21, wys=15.5, gleb=False, tlo={**tlo(*KOSTNE), **{q: .5 for q in PLA[:3]}, 'bl-slimak-tyl': 'brak'}, podpisy=['kanał półkolisty przedni', 'kanał półkolisty tylny', 'kanał półkolisty boczny', 'odnoga wspólna kanałów półkolistych', 'przedsionek', 'ślimak'])
O.dodaj_widok('pola', 'plamki i grzebienie', az=64, el=22, cel=(28.2, -81.2, 1509.6), szer=12.4, wys=9.2, gleb=False, tlo={**tlo(*[q for q in POLA if q != 'bl-narzad-spiralny'], *[q for q in NERWY if q not in ('nerw-vii', 'nerw-viii-slimakowy', 'nerw-viii-przedsionkowy', 'bl-wlokna-slimakowe', 'bl-zwoj-spiralny')]), **szklo(KOSTNE, .14), **szklo(BLONY, .30)}, podpisy=['plamka łagiewki', 'plamka woreczka', 'grzebień bańkowy', 'osklepek grzebienia bańkowego', 'nerw łagiewkowy', 'nerw woreczkowy', 'nerw bańkowy przedni', 'nerw bańkowy boczny', 'nerw bańkowy tylny'], tel=dict(cel=(28.2, -81.2, 1509.2), szer=9.6, wys=14.5))
O.dodaj_widok('dno', 'dno przewodu słuch.', az=222, el=12, cel=(24.2, -80.2, 1508.2), szer=24, wys=17, gleb=False, tlo={**tlo(*POLA, *NERWY, 'bl-blaszka-kostna'), **szklo(KOSTNE, .3), **szklo(BLONY, .3)}, podpisy=['nerw twarzowy', 'zwój przedsionkowy', 'część ślimakowa nerwu przedsionkowo-ślimakowego', 'nerw przedsionkowo-ślimakowy', 'nerw łagiewkowy', 'nerw bańkowy tylny', 'dno przewodu słuchowego wewnętrznego', 'nerw woreczkowy'])
for q in O.widok['glebokosc']: q['tlo'].update(dict.fromkeys(PLA, 'brak'))
for w_ in O.widok['widoki']:
    if w_['id'] in ('slimak', 'dno', 'pola'): w_['tlo'].update(dict.fromkeys(PLA[:3] if w_['id'] == 'slimak' else PLA, 'brak'))
if __name__ == '__main__':
    [w.update(dom=2) for k, w in O.B.items() if not w.get('wid') and k not in KOSTNE]; [O.B[k].update(cale=1) for k in KOSTNE]; O.zapisz()
