"""Komora czwarta i jej strop (t. IV, s. 130–132, 140–144, 197, 225–230; ryc. 91, 92, 98, 133, 148). Komora: własna bryła ciała. Blaszki stropu to cienkie błony zdjęte z jej tylnej ściany, dno należy do okolicy dołu równoległobocznego."""
from _mozdzek import *
from _komory import posrodek4, dno, splot, DNO, obraz_czwartej, wczytaj_tk, tk, MOZDZEK
import trimesh
O = Okolica('komora_czwarta', 'Komora czwarta', widok=dict(podstawa=True, tkanka=True, kr='Komora czwarta', nazwa='w przekroju', cel=(-2, -60, 1511), szer=112, wys=74, az=276, el=4, poziom=4, bok='L', prawa='brak',
    tel=dict(cel=(-2, -58, 1511), szer=86, wys=104), pion=dict(cel=(-2, -58, 1511), szer=100, wys=100),
    glebokosc=[dict(id='przekroj', n='przekrój', start=True), dict(id='komora', n='sama komora w pniu', tlo={**bez(*PL_ID.values(), *('k4-'+k for k in MOZDZEK))})]), tlo={})
KW = wczytaj_bryly('mozgowie_podstawa', pelne=True)['komora-czwarta']; m_ = trimesh.Trimesh(np.asarray(KW['v'], float), np.asarray(KW['t'], int), process=True); m_ = m_ if m_.volume > 0 else trimesh.Trimesh(m_.vertices, m_.faces[:, ::-1]); m_ = m_.subdivide(); v, t = np.asarray(m_.vertices), np.asarray(m_.faces); v = M.wygladz(v, t, 3, .3); n = M.normalne(v, t); x, y, z = (lambda p: (p[:, 0]-X0, p[:, 1], p[:, 2]))(v)
WODA, GL = '#7FBACF', '#5593AF'
def czesc(q, *F):
    for f in F: q = W.przytnij(q[0], q[1], f(q[0]), q[2], 0.)
    return q
TYL = czesc((np.c_[v, n[:, 1]*.92+n[:, 2]*-.1], t, np.c_[n, 0*x]), lambda p: p[:, 3]-.06)                       # tylna ściana komory: z niej są zdjęte blaszki stropu
wx = lambda p: np.abs(p[:, 0]-X0); gz = lambda p, L, V: np.interp(p[:, 2], L, V)
def blona(pl, id, F, kol, ods=.28, nowa=True, strona='S', poziom=3, wl=None, kol2=None):
    q = czesc(TYL, *F); P = q[0][:, :3]+q[2][:, :3]*ods; kw = dict(w=wl(P), barwa=kol, barwa2=kol2) if wl is not None else {}; p = dict(n=q[2][:, :3], mat='tkanka', strona=strona, czesc=True, **kw)
    if nowa: O.bryla(pl, P, q[1], bryla_=id, poziom=poziom, **p)
    else: O.dolacz(pl, id, P, q[1], **p)
    O.B[id].update(n=kol, **({} if wl is not None else {'barwa': kol})); return id
ZG = blona('zasłona rdzeniowa górna', 'kc-zaslona-gorna', [lambda p: p[:, 2]-1516.9, lambda p: gz(p, [1516, 1519, 1523, 1530], [6.4, 5.6, 3.8, 2.6])-wx(p)], '#EFE0CC', nowa=False)
ZD = blona('zasłona rdzeniowa dolna', 'kc-zaslona-dolna', [lambda p: gz(np.c_[p[:, :2], wx(p)], [0, 3, 5, 8, 11, 14], [1511.6, 1511, 1508.8, 1506.3, 1505.1, 1504.3])-p[:, 2], lambda p: p[:, 2]-gz(np.c_[p[:, :2], wx(p)], [0, 3, 8, 14], [1507.4, 1506.6, 1504.6, 1503.4]), lambda p: wx(p)-1.2], '#E6D3BE')
CZ = wczytaj_tk('komory_czwarta'); tk(O, 'tkanka naczyniówkowa komory czwartej', 'kc-tkanka-lewa', CZ['t-tkanka-lewa'], '#D9AFA2', strona='S', nowa=True, poziom=3, mk=1.3); tk(O, 'tkanka naczyniówkowa komory czwartej', 'kc-tkanka-prawa', CZ['t-tkanka-prawa'], '#D9AFA2', strona='S', nowa=False, mk=1.3); TN, TP = 'kc-tkanka-lewa', 'kc-tkanka-prawa'; O.pola_ciecia.pop('tkanka-naczyniowkowa-komory-czwartej', None); O.S[-1]['bryly'] = [TN, TP]
q = M.rury([(krzywa(np.array([(-5.4, -57.6, 1516.8), (-3, -54, 1516.7), (0, -52.7, 1516.6), (3, -54, 1516.7), (5.4, -57.6, 1516.8)])+[X0, 0, 0], .7), np.array([.16, .3, .36, .3, .16]))], boki=8, krok=.8); O.bryla('wierzch', q[0], q[1], n=q[2], bryla_='kc-wierzch', mat='tkanka', strona='S', czesc=True, poziom=3); O.B['kc-wierzch'].update(n='#E8D7C2', barwa='#E8D7C2')
q = M.rury([(krzywa(np.array([(0, -70.4, 1527), (0, -69.6, 1529.4), (0, -69, 1531.6)])+[X0, 0, 0], .6), np.array([.45, .5, .35]))], boki=7, krok=.8); O.dolacz('wędzidełko zasłony rdzeniowej górnej', 'kc-wedzidelko', q[0], q[1], n=q[2], mat='tkanka', strona='S', czesc=True); O.B['kc-wedzidelko'].update(n='#EADAC6', barwa='#EADAC6')
# ——— splot: litera T o podwójnej nóżce, na końcach koszyczki wystające przez otwory boczne (kosmki: _komory_robocze/licz_splot.py) ———
splot(O, 'splot naczyniówkowy komory czwartej', 'kc-splot', 'czwarta'); splot(O, 'koszyczek Bochdaleka', 'kc-koszyczek', 'koszyczek', nowa=True, poziom=4)
# ——— odlew komory z wydzielonymi zachyłkami ———
CALA = (np.c_[v, 0*x], t, np.c_[n, 0*x]); bok = lambda p: np.minimum(wx(p)-7.6, 1507.6-p[:, 2]); wie = lambda p: np.minimum(p[:, 1]+60.4, p[:, 2]-1513.6)
def odlew(pl, id, F, kol, nowa=False, ods=0., **kw):
    q = czesc(CALA, *F); p = dict(n=q[2][:, :3], mat='tkanka', strona='S', czesc=True); P = q[0][:, :3]+q[2][:, :3]*ods
    if nowa: O.bryla(pl, P, q[1], bryla_=id, **p, **kw)
    else: O.dolacz(pl, id, P, q[1], **p)
    O.B[id].update(n=kol, barwa=kol); return id
OD = [odlew('komora czwarta', 'kc-odlew', [lambda p: -bok(p), lambda p: -wie(p)], WODA), odlew('zachyłek boczny komory czwartej', 'kc-zachylek-boczny', [bok], GL), odlew('zachyłek wierzchu', 'kc-zachylek-wierzchu', [wie], GL)]
def dolacz_rure(pl, id, P, r, kol, strona='S'): q = M.rury([(krzywa(np.array(P, float)+[X0, 0, 0], .7), np.array(r))], boki=9, krok=.8); O.dolacz(pl, id, q[0], q[1], n=q[2], mat='tkanka', strona=strona, czesc=True); O.B[id].update(n=kol, barwa=kol); return id
OD += [dolacz_rure('wodociąg mózgu', 'kc-wodociag', [(0, -73, 1528), (0, -74.4, 1533), (0, -76.6, 1539), (0, -78, 1544)], [1.1, .85, .8, .9], GL), dolacz_rure('otwory boczne komory czwartej', 'kc-otwor-boczny', [(13, -66.2, 1501), (15.4, -67.8, 1500.4), (17, -68.8, 1500)], [1.5, 1.3, 1.1], '#3F7E9C', 'L+P'), dolacz_rure('otwór pośrodkowy komory czwartej', 'kc-otwor-srodkowy', [(0, -54.6, 1494.4), (0, -52, 1493), (0, -49.6, 1492)], [1.4, 1.2, .95], '#3F7E9C')]
OD.append(dolacz_rure('kanał środkowy rdzenia przedłużonego', 'kc-kanal', [(0, -59, 1494.4), (0, -59.2, 1487), (0, -58.6, 1478)], [.7, .5, .45], GL))
for id, p, r in (('komora-arancjusza', (0, -58.4, 1495), 1.4), ('opona-miekka-mozgowia', (4, -60.6, 1502.6), 1.2), ('blaszka-naczyniowkowo-nablonkowa', (6, -60.6, 1503.6), 1.2), ('zachylek-pozazasuwkowy', (0, -56.4, 1493), 1.4)): O.miejsce(pl_(id), p, prom=r, poziom=4)
# grudka i kłaczki z listkami: tu móżdżek jest zdjęty, więc widać je ze wszystkich stron
for pl, id, st_, k in (('grudka', 'kc-grudka', 'S', 'grudka'), ('kłaczek', 'kc-klaczek', 'L+P', 'klaczek'), ('konar kłaczka', 'kc-konar-klaczka', 'L+P', 'konar-klaczka')): tk(O, pl, id, CZ[k], '#E9D8C4' if 'konar' in id else MZ, strona=st_, nowa=False)
PP = posrodek4(O, 'k4-'); DN = dno(O, 'kd-', wspolny=True); O.obraz(obraz_czwartej(), .18); DNW = list(DN.values()); PPW = list(PP.values())
# ——— widoki ———
STR = [ZG, ZD, TN, TP, 'kc-wierzch', 'kc-wedzidelko', 'kc-splot', 'kc-koszyczek', 'kc-grudka', 'kc-klaczek', 'kc-konar-klaczka']; PLC = list(PL_ID.values()); P0 = {'*': 'brak', **CISZA, **bez(*STARE, *BEZ_CIALA, *KIKUTY, *NERWY, 'rdzen-kregowy', *PLC, *STR, *OD, *PPW, *DNW), 'k-zakret-okalajacy': .003}
O.widok['takze'] = [*RID.values(), 'drzewo-zycia', 'mozdzek', 'srodmozgowie', 'splot-naczyniowkowy-komory-czwartej', *map(slug, DNO.values())]; O.widok['tlo'] = {**P0, **tak(*PLC, *PPW, 'polowa-srodmozgowia', 'polowa-mostu', 'polowa-rdzenia', 'kc-splot', TN)}
O.dodaj_widok('s-komora-czwarta-strop', 'strop od tyłu', az=168, el=14, cel=(0, -64, 1510), szer=64, wys=42, tel=dict(cel=(0, -64, 1508), szer=58, wys=66), prawa=1, bok=None, gleb=False, tlo={**P0, 'pien': 'pelny', **tak(ZG, ZD, TN, 'kc-wierzch', 'kc-wedzidelko', 'kc-splot', 'kc-koszyczek', 'kc-grudka', 'kc-klaczek', 'kc-konar-klaczka', 'tasma-komory-czwartej', *DNW)})
O.dodaj_widok('s-komora-czwarta-zachylki-otwory', 'zachyłki i otwory', az=138, el=12, cel=(0, -62, 1508), szer=86, wys=57, tel=dict(cel=(0, -62, 1508), szer=58, wys=80), prawa=1, bok=None, gleb=False, tlo={**P0, 'mozdzek': .13, 'pien': .22, **tak(*OD)}, podpisy=['zachyłek boczny komory czwartej', 'zachyłek wierzchu', 'otwór pośrodkowy komory czwartej', 'otwory boczne komory czwartej', 'komora czwarta', 'wodociąg mózgu', 'kanał środkowy rdzenia przedłużonego', 'komora Arancjusza', 'zachyłek pozazasuwkowy', 'móżdżek'])
O.dodaj_widok('s-splot-komory-czwartej', 'splot', az=174, el=2, cel=(0, -64, 1501), szer=66, wys=36, tel=dict(cel=(0, -64, 1504), szer=58, wys=60), prawa=1, bok=None, gleb=False, tlo={**P0, 'pien': 'pelny', **dict.fromkeys((TN, TP), .42), **tak('kc-splot', 'kc-koszyczek', ZD, 'kc-klaczek', 'kc-grudka', 'kc-konar-klaczka', 'kc-wierzch', ZG, *DNW)})
# dno bez stropu: cokolwiek z dna wybrane z listy otwiera ten widok, bo na przekroju pośrodkowym dno stoi bokiem
O.dodaj_widok('dno', 'dno', az=170, el=20, cel=(0, -65, 1511), szer=70, wys=46, tel=dict(cel=(0, -65, 1511), szer=40, wys=66), prawa=1, bok=None, gleb=False, tlo={**P0, 'pien': 'pelny', **tak(*DNW, 'tasma-komory-czwartej')}, podpisy=[*DNO.values(), 'dół równoległoboczny', 'zasuwka', 'taśma komory czwartej'])
O.widok['blizej'] = 9; O.widok['widokWyb'] = dict.fromkeys(('dol-rownolegloboczny', 'zasuwka', *map(slug, DNO.values())), ['dno'])
if __name__ == '__main__': zapisz_n(O)
