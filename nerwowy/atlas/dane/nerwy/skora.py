"""Skóra – klocek z rozsuwanymi warstwami (t. V, s. 306–367). Rzeźba własna (_skora_robocze), powiększona dziesięć razy; naskórek, skóra właściwa, przydatki i ciałka nerwowe są w prawdziwych stosunkach, skrócona jest tylko tkanka podskórna. Drugi klocek (opuszka palca) ma wspólną z pierwszym tkankę podskórną, a przodem jest u niego ściana tylna."""
from _wspolne import *
from nerwy import *
from _bryly_wspolne import wczytaj_tk, tk, lekka
A = wczytaj_tk('skora'); C0 = np.array([262., -140., 800.]); m = lambda x, y, z: (float(C0[0]+x), float(C0[1]+y), float(C0[2]+z)); G = lambda *L: ['sk-'+q for q in L]
CIALO, RUM = '#EBC9B4', '#CF8E7C'; SKW, SKW2 = '#F0D2C2', '#D0907F'; NERW, CIALKO = '#EBD48E', '#A98BC9'; TETN, ZYLA, CHL = '#BE4A40', '#6B77A8', '#9DB58C'
NASK, PNASK = G('zrog', 'ziarn', 'kolcz', 'podst'), G('p-zrog', 'p-jasna', 'p-ziarn', 'p-kolcz', 'p-podst'); DER, PDER = G('brodawki', 'podbrodawkowa', 'siateczkowata'), G('p-brodawki', 'p-podbrodawkowa', 'p-siateczkowata'); PODSK, SPOD = G('tluszcz', 'troczki'), G('powiez', 'miesien')
WLOS = G('mieszek1', 'cebulka1', 'brodawka1', 'mieszki', 'korzenie', 'cebulki', 'brodawki-wl', 'lodygi'); GRUCZ = G('lojowe', 'przywlosowe', 'pot-cialo', 'pot-przewod', 'pot-sruba'); PGR = G('p-pot-cialo', 'p-pot-przewod', 'p-pot-sruba')
TET, ZYL, LIM = G('tet-powiez', 'tet-skorna', 'tet-podbr', 'petle'), G('zyl-podbr', 'zyl-skorna', 'klebki-nacz'), G('chl-podnask', 'chl-gleb', 'chl-podskorny'); PNACZ = G('p-petle')
RECEP = G('wolne', 'lakotki', 'kolby', 'ruffini', 'bulawkowate', 'klebki-nerw', 'zak-wlosa', 'nici', 'blaszkowate'); NER = G('nerwy'); PREC = G('p-dotykowe', 'p-lakotki', 'p-wolne', 'p-nici', 'blaszkowate-b'); WZORY = G('wzor-petla', 'wzor-wir', 'wzor-luk')
[A.pop('sk-'+k) for k in ('p-tet-podbr', 'p-zyl-podbr', 'p-nerwy')]                              # na opuszce palca niepotrzebne: widać je na klocku owłosionym
# ——— poprawki wysokości: ciałka Ruffiniego i buławkowate w warstwie podbrodawkowej (s. 364–367), splot żylny podbrodawkowy płycej niż tętnicza sieć (s. 326) ———
def kawalki(b):
    """numery punktów kolejnych osobnych części bryły"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    _, inv = np.unique(np.round(b['v'], 2), axis=0, return_inverse=True); inv = inv.ravel(); e = inv[np.asarray(b['t']).reshape(-1, 3)]; k = inv.max()+1
    l = connected_components(coo_matrix((np.ones(2*len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 2]])), (k, k)), directed=False)[1][inv]; return [np.flatnonzero(l == i) for i in np.unique(l)]
PRZESUN = [('ruffini', (-17.5, -16.3, -13), (0, 0, 8.8)), ('ruffini', (13.5, -16.2, -12.5), (0, 0, 8.3)), ('ruffini', (6, 6, -13), (.5, .5, 9)), ('bulawkowate', (-20.5, -16.6, -27.5), (-2.5, 0, 23.5)), ('bulawkowate', (3, 4, -28), (-1.5, 0, 23.7)), ('bulawkowate', (21.5, 3, -30), (0, 0, 25.8))]
for k in ('ruffini', 'bulawkowate', 'nici'): A['sk-'+k] = {**A['sk-'+k], 'v': A['sk-'+k]['v'].copy()}
CZ = {k: kawalki(A['sk-'+k]) for k in ('ruffini', 'bulawkowate', 'nici')}; ST = {k: A['sk-'+k]['v']-C0 for k in CZ}      # stare położenia: po nich rozpoznaje się, które części należą do którego ciałka
for k, c, d in PRZESUN:
    for q in (k, 'nici'):                                                                                               # razem z ciałkiem idą nitki, które do niego dochodzą
        for i in CZ[q]:
            w = ST[q][i]; srodek = (w.min(0)+w.max(0))/2
            if (np.all(np.abs(srodek-c) < (1, 1, 1.5)) if q == k else np.all((w.min(0)-.6 <= c) & (c <= w.max(0)+.6))): A['sk-'+q]['v'][i] += d
w_ = A['sk-zyl-podbr']['v']; A['sk-zyl-podbr'] = {**A['sk-zyl-podbr'], 'v': w_+np.c_[np.zeros((len(w_), 2)), 1.7*np.clip((w_[:, 2]-C0[2]+15)/8, 0, 1)]}      # sam splot w górę, gałązki w dół zostają przy głębokiej sieci
for k, ile in (('zrog', 6000), ('siateczkowata', 6000), ('tluszcz', 12000)): A['sk-szk-'+k] = lekka(A['sk-'+k], ile)      # szklany zarys klocka dla węzłów „włos”, „naczynia”, „nerwy”: przy kryciu ~0,1 pełne warstwy byłyby tylko ciężarem dla tabletu
OBRYS = lambda s, t: {**szklo(G('szk-zrog'), s*1.6), **szklo(G('szk-siateczkowata'), s*1.3), **szklo(G('szk-tluszcz'), t), **szklo(G('powiez'), .3)}
# siatki z pola odległości mają równe, drobne trójkąty także tam, gdzie powierzchnia jest gładka: uproszczenie do podanej liczby nie zmienia obrazu, a paczka i rysowanie są lżejsze
for k, ile in dict(zrog=21000, kolcz=12000, podst=13000, brodawki=16000, siateczkowata=16000, tluszcz=36000, troczki=16000, miesien=8000, mieszek1=13000, mieszki=9000, lojowe=13000, petle=17000, nerwy=11000, lakotki=7000,
    **{'p-kolcz': 20000, 'p-podst': 18000, 'p-brodawki': 21000, 'p-siateczkowata': 10000, 'p-dotykowe': 17000, 'p-petle': 17000, 'wzor-petla': 24000, 'wzor-wir': 24000, 'wzor-luk': 24000}).items():
    if ile: A['sk-'+k] = lekka(A['sk-'+k], ile)
# wzory listewek: wir stoi wyżej niż pętla i łuk, więc nazwa każdego odchodzi w bok nad sąsiadem, a nie przez niego
for k, dx, dz in (('petla', 1.5, -7), ('wir', 0, 8), ('luk', -1.5, -7)): A['sk-wzor-'+k] = {**A['sk-wzor-'+k], 'v': A['sk-wzor-'+k]['v']+[dx, 0, dz]}
WSZ = [*A]
PUSTO = dict(kosc='brak', czaszka='brak', twarz='brak', kregoslup='brak', klatka='brak', miesien='brak', narzad='brak', naczynie='brak', mozg='brak', oko='brak', skora='brak', **{q: 'brak' for q in ('nerw-*', 'galezie-*', 'galaz-*', 'zwoj-*', 'opona-*', 'lopatka', 'obojczyk', 'kosci-*')})
def tlo(*pelne, szk={}, **k): return {**PUSTO, **dict.fromkeys(WSZ, 'brak'), **dict.fromkeys(pelne, 'pelny'), **szk, **{a.replace('_', '-'): v for a, v in k.items()}}
szklo = lambda L, v: dict.fromkeys(L, v)
KLOCEK = NASK+DER+PODSK+SPOD; PRZOD = WLOS+GRUCZ+G('tet-skorna', 'zyl-skorna', 'blaszkowate', 'ruffini', 'nici'); CEL = m(0, 0, -23)
def bok(z, L, x=0): return dict.fromkeys(L, (x, 0, z))
ROZ = {**bok(26, G('zrog')), **bok(20, G('ziarn')), **bok(14.5, G('kolcz')), **bok(9, G('podst')), **bok(20, G('lodygi', 'pot-sruba')), **bok(-12, [*PODSK, *G('pot-cialo', 'blaszkowate', 'blaszkowate-b', 'bulawkowate', 'chl-podskorny', 'tet-skorna', 'zyl-skorna')]), **bok(-20, G('powiez', 'tet-powiez')), **bok(-27, G('miesien')),
    **bok(24, G('p-zrog')), **bok(18.5, G('p-jasna')), **bok(14.5, G('p-ziarn')), **bok(10, G('p-kolcz', 'p-pot-sruba')), **bok(5, G('p-podst')), **bok(-12, G('p-pot-cialo'))}
O = Okolica('skora', 'Skóra – klocek z rozsuwanymi warstwami', widok=dict(cel=CEL, szer=100, wys=79, az=26, el=20, bok='L', poziom=4, nazwa='klocek', kr='Skóra', tkanka=True, zostan=WSZ, rozsun=ROZ, rozsunNazwy=['złożone', 'rozsunięte'], rozsunStart=0,
    glebokosc=[dict(id='warstwy', n='warstwy', start=True, tlo=(tlo_start := {k: v for k, v in tlo(*KLOCEK, *[k for k in PRZOD if k not in G('mieszki', 'cebulki', 'brodawki-wl')]).items()}), podpisy=['naskórek', 'warstwa podbrodawkowa', 'warstwa siateczkowata', 'podściółka tłuszczowa', 'troczki skóry', 'powięź powierzchowna', 'łodyga włosa', 'gruczoły łojowe', 'mięsień przywłosowy', 'ciałka blaszkowate', 'mieszek włosa', 'ciało gruczołu potowego', 'cebulka włosa']),
        dict(id='wlos', n='włos i gruczoły', tlo=tlo(*WLOS, *GRUCZ, szk=OBRYS(.13, .13)), podpisy=['łodyga włosa', 'korzeń włosa', 'mieszek włosa', 'cebulka włosa', 'brodawka włosa', 'lejek mieszka włosa', 'gruczoły łojowe', 'mięsień przywłosowy', 'ciało gruczołu potowego', 'przewód potowy', 'otwór potowy']),
        dict(id='naczynia', n='naczynia', tlo=tlo(*TET, *ZYL, *LIM, szk=OBRYS(.10, .09)), podpisy=['tętnicza sieć powięziowa', 'tętnicza sieć skórna', 'tętnicza sieć podbrodawkowa', 'pętle naczyniowe brodawek', 'splot żylny podbrodawkowy', 'żylna sieć skórna', 'kłębki naczyniowe skóry', 'splot limfatyczny podskórny']),
        dict(id='nerwy', n='nerwy i ciałka', tlo=tlo(*NER, *RECEP, 'sk-blaszkowate-b', *G('mieszki', 'mieszek1', 'lodygi', 'korzenie'), szk={**OBRYS(.10, .09), **szklo(G('mieszki', 'mieszek1'), .35)}), podpisy=['ciałka blaszkowate', 'ciałka Ruffiniego', 'kolby końcowe', 'ciałka buławkowate', 'zakończenia nerwowe włosa', 'wolne zakończenia nerwowe', 'łąkotki dotykowe', 'sieć nerwowa podbrodawkowa', 'kłębki nerwowe'])],
    tel=dict(cel=CEL, szer=62, wys=92), pion=dict(cel=CEL, szer=74, wys=92)), tlo=PUSTO)
def b(pl, k, c, c2=None, nowa=True, **kw): return tk(O, pl, 'sk-'+k, A['sk-'+k], c, c2, strona='L', nowa=nowa, **kw)
# ——— naskórek ———
b('warstwa zrogowaciała', 'zrog', CIALO, RUM, poziom=3); b('warstwa zrogowaciała', 'p-zrog', '#F1D8C2', '#DDAE94', nowa=False); b('warstwa jasna', 'p-jasna', '#F4E7D2', poziom=4); b('warstwa ziarnista', 'ziarn', '#BE8E96', poziom=4); b('warstwa ziarnista', 'p-ziarn', '#CFA0A2', '#A06C7E', nowa=False)
b('warstwa kolczysta', 'kolcz', '#E3AFA2', '#CC8A84', poziom=4); b('warstwa kolczysta', 'p-kolcz', '#E9B9AA', '#CC8882', nowa=False); b('warstwa podstawna', 'podst', '#B27468', '#8E5250', poziom=4); b('warstwa podstawna', 'p-podst', '#B4766C', '#8C5052', nowa=False)
O.z_podstawy('naskórek', *NASK, *PNASK, poziom=2); O.z_podstawy('grzebienie skóry', 'sk-p-zrog', poziom=3); O.z_podstawy('opuszki palców', *WZORY, poziom=4)
# ——— skóra właściwa, tkanka podskórna, powięź ———
for p in ('', 'p-'): n_ = p == ''; b('brodawki skóry', p+'brodawki', SKW, SKW2, nowa=n_, **(dict(poziom=3) if n_ else {})); b('warstwa podbrodawkowa', p+'podbrodawkowa', SKW, SKW2, nowa=n_, **(dict(poziom=3) if n_ else {})); b('warstwa siateczkowata', p+'siateczkowata', SKW, SKW2, nowa=n_, **(dict(poziom=3) if n_ else {}))
O.z_podstawy('warstwa brodawkowa', 'sk-brodawki', 'sk-p-brodawki', poziom=3); O.z_podstawy('skóra właściwa', *DER, *PDER, poziom=2); O.z_podstawy('skóra', *NASK, *DER, *PNASK, *PDER, poziom=2)
b('podściółka tłuszczowa', 'tluszcz', '#EFC65E', '#FAEBC4', poziom=3); b('troczki skóry', 'troczki', '#F3E9DA', '#DCC5AE', poziom=4); O.z_podstawy('tkanka podskórna', *PODSK, poziom=2); b('powięź powierzchowna', 'powiez', '#EDE6DA', '#C9BEAE', mat='pasmo', poziom=4); b(None, 'miesien', '#A85347', mat='pasmo')
b(None, 'szk-zrog', CIALO, RUM); b(None, 'szk-siateczkowata', SKW, SKW2); b(None, 'szk-tluszcz', '#EFC65E', '#FAEBC4')
# ——— włos i gruczoły ———
b('mieszek włosa', 'mieszek1', '#EFD3BE', '#B9695E', poziom=3); b('mieszek włosa', 'mieszki', '#E3B4A2', '#BE7A6C', nowa=False); b('korzeń włosa', 'korzenie', '#6E4E3A', poziom=3); b('łodyga włosa', 'lodygi', '#6E4E3A', poziom=3); b('cebulka włosa', 'cebulka1', '#A5745E', '#6A4434', poziom=3); b('cebulka włosa', 'cebulki', '#A5745E', '#6A4434', nowa=False); b('brodawka włosa', 'brodawka1', '#D9776C', poziom=4); b('brodawka włosa', 'brodawki-wl', '#D9776C', nowa=False)
b('gruczoły łojowe', 'lojowe', '#F0DFA6', '#D9B25E', poziom=3); b('mięsień przywłosowy', 'przywlosowe', '#BE6156', mat='pasmo', poziom=3)
for k, pl in (('pot-cialo', 'ciało gruczołu potowego'), ('pot-przewod', 'przewód potowy')): b(pl, k, '#DDA9B4' if k == 'pot-cialo' else '#E2B9BC', '#B9738A' if k == 'pot-cialo' else None, poziom=4); b(pl, 'p-'+k, '#DDA9B4' if k == 'pot-cialo' else '#E2B9BC', '#B9738A' if k == 'pot-cialo' else None, nowa=False)
b('przewód potowy', 'pot-sruba', '#E2B9BC', nowa=False); b('przewód potowy', 'p-pot-sruba', '#D99AA2', nowa=False)
# ——— naczynia ———
for k, pl, c in (('tet-powiez', 'tętnicza sieć powięziowa', TETN), ('tet-skorna', 'tętnicza sieć skórna', TETN), ('tet-podbr', 'tętnicza sieć podbrodawkowa', TETN), ('petle', 'pętle naczyniowe brodawek', '#CB5E52'), ('zyl-podbr', 'splot żylny podbrodawkowy', ZYLA), ('zyl-skorna', 'żylna sieć skórna', ZYLA), ('klebki-nacz', 'kłębki naczyniowe skóry', '#A8506C'), ('chl-podnask', 'podnaskórkowa sieć naczyń limfatycznych włosowatych', CHL), ('chl-gleb', 'głęboka skórna sieć naczyń limfatycznych włosowatych', CHL), ('chl-podskorny', 'splot limfatyczny podskórny', CHL)): b(pl, k, c, poziom=4)
b('pętle naczyniowe brodawek', 'p-petle', '#CB5E52', nowa=False)
# ——— nerwy i ciałka końcowe ———
b('sieć nerwowa podbrodawkowa', 'nerwy', NERW, poziom=4); b('wolne zakończenia nerwowe', 'wolne', NERW, poziom=3); b('wolne zakończenia nerwowe', 'p-wolne', NERW, nowa=False); b('łąkotki dotykowe', 'lakotki', CIALKO, poziom=3); b('łąkotki dotykowe', 'p-lakotki', CIALKO, nowa=False); b('ciałka dotykowe', 'p-dotykowe', CIALKO, poziom=3); b('kolby końcowe', 'kolby', CIALKO, poziom=3); b('ciałka Ruffiniego', 'ruffini', '#C3AAD6', poziom=3); b('ciałka buławkowate', 'bulawkowate', CIALKO, poziom=4); b('kłębki nerwowe', 'klebki-nerw', '#D9B25E', poziom=4); b('zakończenia nerwowe włosa', 'zak-wlosa', NERW, poziom=3)
b('ciałka blaszkowate', 'blaszkowate', '#EFE7DC', '#B79CC4', poziom=3); b('ciałka blaszkowate', 'blaszkowate-b', '#EFE7DC', '#B79CC4', nowa=False); b(None, 'nici', NERW); b(None, 'p-nici', NERW)
for i, (k, nz) in enumerate((('wzor-petla', 'pętla'), ('wzor-wir', 'wir'), ('wzor-luk', 'łuk'))): b('dermatoglify', k, CIALO, '#C98570', poziom=2, cz=nz, ozn=nz, nazwa=f'{nz} – wzór listewek skórnych', skr=nz)
# ——— kropki napisów warstw: w połowie grubości, na przedniej ścianie klocka (zwykłe kotwice zaokrąglają się do milimetra, a warstwy naskórka są cieńsze) ———
def sciana(k, zn):
    b_ = O.B['sk-'+k]; v, n = np.asarray(b_['v'], float), np.asarray(O.PL['sk-'+k]['n'], float); w = v-C0; f = (w[:, 1]*zn > 16.6) & (n[:, 1]*zn > .7); K_ = []
    for x0 in np.linspace(-22, 22, 15):
        i = np.flatnonzero(f & (np.abs(w[:, 0]-x0) < .9))
        if len(i): z_ = w[i, 2]; j = i[np.abs(z_-(z_.min()+z_.max())/2).argmin()]; K_.append([*(round(float(q), 2) for q in v[j]), 0, 9*zn, 0])
    if len(K_) > 4: b_['kt'] = K_+([q for q in b_.get('kt') or [] if q[5] > 7][:5] if 'zrog' in k else [])
for k in ('zrog', 'ziarn', 'kolcz', 'podst', 'brodawki', 'podbrodawkowa', 'siateczkowata', 'tluszcz', 'powiez'): sciana(k, -1)
for k in ('p-zrog', 'p-jasna', 'p-ziarn', 'p-kolcz', 'p-podst', 'p-brodawki', 'p-podbrodawkowa', 'p-siateczkowata'): sciana(k, 1)
# ——— miejsca ———
for pl, p, r, poz in [('sople naskórkowe', (0, 17, -9.6), 1.4, 4), ('bruzdy międzybrodawkowe', (-2.4, 15, -1.1), 1.2, 4), ('pólka skóry', (6, -10, .4), 3, 4), ('otwór potowy', (5.2, -16.8, .1), .8, 4), ('lejek mieszka włosa', (-7, -16.4, -1.2), 1.4, 4)]: O.miejsce(pl, m(*p), prom=r, poziom=poz, strona='L')
# ——— widoki ———
O.dodaj_widok('warstwy', 'warstwy rozsunięte', rozsun=1, az=26, el=15, cel=m(0, 0, -21), szer=160, wys=138, gleb=False, tlo=tlo(*KLOCEK, *PRZOD), podpisy=['warstwa zrogowaciała', 'warstwa ziarnista', 'warstwa kolczysta', 'warstwa podstawna', 'brodawki skóry', 'warstwa siateczkowata', 'podściółka tłuszczowa', 'powięź powierzchowna', 'ciało gruczołu potowego'], tel=dict(cel=m(0, 0, -21), szer=76, wys=132))
PAL = PNASK+PDER+PODSK+SPOD+PGR+PNACZ+PREC+G('tet-skorna', 'zyl-skorna')
O.dodaj_widok('s-rzezba-skory', 'opuszka palca', rozsun=0, az=206, el=22, cel=m(0, 0, -27), szer=108, wys=86, gleb=False, tlo=tlo(*PAL), podpisy=['grzebienie skóry', 'warstwa zrogowaciała', 'bruzdy międzybrodawkowe', 'przewód potowy', 'ciałka dotykowe', 'brodawki skóry', 'podściółka tłuszczowa', 'troczki skóry', 'ciałka blaszkowate', 'ciało gruczołu potowego'], tel=dict(cel=m(0, 0, -20), szer=60, wys=90))
# sam naskórek i skóra właściwa opuszki, bez tkanki podskórnej: płytka mieści się w kadrze, więc nazwy stoją na tle, a nie na tkance
O.dodaj_widok('naskorek', 'naskórek z bliska', rozsun=0, az=196, el=14, cel=m(0, 8, -10.5), szer=62, wys=36, gleb=False, tlo=tlo(*PNASK, *PDER, *PNACZ, *[k for k in PREC if k != 'sk-blaszkowate-b'], 'sk-p-pot-sruba'), podpisy=['warstwa zrogowaciała', 'warstwa jasna', 'warstwa ziarnista', 'warstwa kolczysta', 'warstwa podstawna', 'ciałka dotykowe', 'pętle naczyniowe brodawek', 'łąkotki dotykowe', 'przewód potowy', 'sople naskórkowe', 'wolne zakończenia nerwowe'], tel=dict(cel=m(0, 8, -10.5), szer=54, wys=60), pion=dict(cel=m(0, 8, -10.5), szer=84, wys=70))
O.dodaj_widok('wzory', 'pętla, wir, łuk', az=0, el=4, cel=m(0, 0, -19.5), szer=68, wys=46, gleb=False, tlo=tlo(*WZORY), podpisy=['dermatoglify', 'opuszki palców'], tel=dict(cel=m(0, 0, -19.5), szer=66, wys=70))
if __name__ == '__main__':
    [w.update(dom=2, zewn=1) for k, w in O.B.items() if not w.get('wid')]
    # osobne paczki: na wejściu wczytuje się tylko to, co widać na klocku; opuszka palca, wzory listewek i wnętrze (włos, naczynia, nerwy) dochodzą, gdy ktoś do nich wejdzie
    START = {k for k, v in tlo_start.items() if v != 'brak'}
    for k, w in O.B.items():
        if w.get('wid'): continue
        if k in WZORY: w.update(paczka='skora-wzory', tylko=['wzory'])
        elif k.startswith('sk-p-'): w.update(paczka='skora-opuszka', tylko=['s-rzezba-skory', 'naskorek'])
        elif k not in START: w.update(paczka='skora-wnetrze')
    O.zapisz()
