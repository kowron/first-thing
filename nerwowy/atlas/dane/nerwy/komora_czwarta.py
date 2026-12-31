"""Komora czwarta i jej strop (t. IV, s. 130–132, 140–144, 197, 225–230; ryc. 91, 92, 98, 133, 148). Komora: własna bryła ciała. Blaszki stropu to cienkie błony zdjęte z jej tylnej ściany, dno należy do okolicy dołu równoległobocznego."""
from _mozdzek import *
import trimesh
O = Okolica('komora_czwarta', 'Komora czwarta', widok=dict(podstawa=True, tkanka=True, kr='Komora czwarta', nazwa='w przekroju', cel=(-2, -60, 1511), szer=112, wys=74, az=276, el=4, poziom=4, bok='L', prawa='brak',
    tel=dict(cel=(-2, -58, 1512), szer=66, wys=92), pion=dict(cel=(-2, -58, 1511), szer=100, wys=100),
    glebokosc=[dict(id='przekroj', n='przekrój', start=True), dict(id='komora', n='sama komora w pniu', tlo={**bez(*PL_ID.values(), *PRZ_ID)})]), tlo={})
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
ZD = blona('zasłona rdzeniowa dolna', 'kc-zaslona-dolna', [lambda p: 1514.6-p[:, 2], lambda p: p[:, 2]-gz(np.c_[p[:, :2], wx(p)], [0, 3, 8, 14], [1507.4, 1506.6, 1504.6, 1503.4]), lambda p: wx(p)-1.2], '#E6D3BE')
fal = lambda P: np.clip(.5+.5*np.sin(P[:, 0]*3.1+np.sin(P[:, 2]*1.7)*1.4)*np.sin(P[:, 2]*2.3+P[:, 0]), 0, 1)
dolne = lambda p: gz(np.c_[p[:, :2], wx(p)], [0, 3, 8, 14], [1507.8, 1507, 1505, 1503.8])-p[:, 2]; dziura = lambda p: np.hypot((p[:, 0]-X0)/1.5, (p[:, 2]-1494.2)/1.9)*1.6-1.6
TN = blona('tkanka naczyniówkowa komory czwartej', 'kc-tkanka-lewa', [dolne, dziura, lambda p: p[:, 0]-X0+1.2], '#D9A79C', wl=fal, kol2='#C4857B'); TP = blona('tkanka naczyniówkowa komory czwartej', 'kc-tkanka-prawa', [dolne, dziura, lambda p: X0-1.2-p[:, 0]], '#D9A79C', nowa=False, wl=fal, kol2='#C4857B'); O.pola_ciecia.pop('tkanka-naczyniowkowa-komory-czwartej', None); O.S[-1]['bryly'] = [TN, TP]
q = M.rury([(krzywa(np.array([(-5.4, -57.6, 1516.8), (-3, -54, 1516.7), (0, -52.7, 1516.6), (3, -54, 1516.7), (5.4, -57.6, 1516.8)])+[X0, 0, 0], .7), np.array([.35, .55, .6, .55, .35]))], boki=8, krok=.8); O.bryla('wierzch', q[0], q[1], n=q[2], bryla_='kc-wierzch', mat='tkanka', strona='S', czesc=True, poziom=3); O.B['kc-wierzch'].update(n='#D8C2AC', barwa='#D8C2AC')
q = M.rury([(krzywa(np.array([(0, -70.4, 1527), (0, -69.6, 1529.4), (0, -69, 1531.6)])+[X0, 0, 0], .6), np.array([.45, .5, .35]))], boki=7, krok=.8); O.dolacz('wędzidełko zasłony rdzeniowej górnej', 'kc-wedzidelko', q[0], q[1], n=q[2], mat='tkanka', strona='S', czesc=True); O.B['kc-wedzidelko'].update(n='#EADAC6', barwa='#EADAC6')
# ——— splot: litera T o podwójnej nóżce, na końcach koszyczki wystające przez otwory boczne ———
los = np.random.default_rng(11); from scipy.spatial import cKDTree as _T; tt_ = _T(TYL[0][:, [0, 2]])
def na_scianie(P): P = np.array(P, float)+[X0, 0, 0]; j = tt_.query(P[:, [0, 2]], k=4)[1]; P[:, 1] = TYL[0][j][:, :, 1].mean(1)+.1; return P
RAM = na_scianie([(1.3, 0, 1505.4), (3.4, 0, 1505), (6, 0, 1504.2), (8.6, 0, 1503.2), (11, 0, 1502), (13, 0, 1501)]); NOG = na_scianie([(1.4, 0, 1505), (1.5, 0, 1502.4), (1.5, 0, 1499.6), (1.4, 0, 1497), (1.3, 0, 1495.4)])
def kosmki(P_, ile, r, roz): P_ = krzywa(P_, .5); return W.zlacz(*[W.bulka(P_[los.integers(len(P_))]+los.normal(0, 1, 3)*roz, tuple(r*los.uniform(.55, 1.6, 3)), tuple(los.normal(0, 1, 3)+[0, 0, .01]), nier=.4, rng=int(los.integers(1e6)), poziom=1) for _ in range(ile)])
q = W.zlacz(kosmki(RAM, 95, .42, [.45, .35, .5]), kosmki(NOG, 62, .38, [.32, .3, .5])); O.dolacz('splot naczyniówkowy komory czwartej', 'kc-splot', q[0], q[1], n=q[2], mat='tkanka', strona='L+P', czesc=True); O.B['kc-splot'].update(n='#A65C54', barwa='#A65C54')
q = kosmki(np.array([(13.2, -66.4, 1500.8), (15, -67.6, 1500.2), (17, -68.6, 1499.8)])+[X0, 0, 0], 55, .5, [.5, .55, .55]); O.bryla('koszyczek Bochdaleka', q[0], q[1], n=q[2], bryla_='kc-koszyczek', mat='tkanka', strona='L+P', czesc=True, poziom=4); O.B['kc-koszyczek'].update(n='#B56A5F', barwa='#B56A5F')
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
# grudka i kłaczki jako zamknięte bryły: tu móżdżek jest zdjęty, więc widać je ze wszystkich stron
lg_ = np.random.default_rng(4); q = W.zlacz(*[W.bulka((X0+lg_.normal(0, .22), -59+1.5*np.cos(a_), 1509+2.9*np.sin(a_)), (3.9-.7*abs(np.sin(a_))+lg_.normal(0, .25), 2.5, 1.05+lg_.uniform(-.12, .2)), (lg_.normal(0, .08), np.cos(a_), np.sin(a_)), nier=.12, rng=i, poziom=2) for i, a_ in enumerate(np.linspace(-1.7, 1.4, 8))]); O.dolacz('grudka', 'kc-grudka', q[0], q[1], n=q[2], mat='tkanka', strona='S', czesc=True); O.B['kc-grudka'].update(n=MZ, barwa=MZ)
q = W.zlacz(*[W.bulka((X0+22+4.2*np.sin(f_)+lg_.normal(0, .15)+2.6*r_, -65.4-1.3*np.cos(f_)*0-.3*r_, 1500+2.5*np.sin(f_*1.4)*.6+(.8-r_)*1.4), (.95+lg_.uniform(-.1, .2), 2.1+lg_.uniform(-.4, .3), 1.7+lg_.uniform(-.4, .3)), (.5*np.sin(f_), 1, .3*np.cos(f_)), nier=.12, rng=int(20+9*f_+3*r_), poziom=2) for r_ in (0, .8) for f_ in np.linspace(-1.1, 1.2, 6)]); O.dolacz('kłaczek', 'kc-klaczek', q[0], q[1], n=q[2], mat='tkanka', strona='L+P', czesc=True); O.B['kc-klaczek'].update(n=MZ, barwa=MZ)
JAMA = odlew('komora czwarta', 'kc-jama', [lambda p: p[:, 0]-X0-.02], '#5A3E36'); O.B['kc-jama'].update(cichy=1)
przekroj_robaka(O)
# ——— widoki ———
STR = [ZG, ZD, TN, TP, 'kc-wierzch', 'kc-wedzidelko', 'kc-splot', 'kc-koszyczek', 'kc-grudka', 'kc-klaczek']; PLC = list(PL_ID.values()); P0 = {'*': 'brak', **CISZA, **bez(*STARE, *BEZ_CIALA, *KIKUTY, *NERWY, 'rdzen-kregowy', *PLC, *PRZ_ID, *STR, *OD, 'kc-jama'), 'k-zakret-okalajacy': .003}
O.widok['takze'] = [*RID.values(), 'drzewo-zycia', 'mozdzek', 'srodmozgowie', 'splot-naczyniowkowy-komory-czwartej']; O.widok['tlo'] = {**P0, **tak(*PLC, *PRZ_ID, 'polowa-srodmozgowia', 'polowa-mostu', 'polowa-rdzenia', ZG, 'kc-wierzch', 'kc-splot', 'kc-wedzidelko', 'kc-jama', TN)}
O.dodaj_widok('s-komora-czwarta-strop', 'strop od tyłu', az=168, el=14, cel=(0, -64, 1510), szer=64, wys=42, tel=dict(cel=(0, -64, 1510), szer=42, wys=60), prawa=1, bok=None, gleb=False, tlo={**P0, 'pien': 'pelny', **tak(ZG, ZD, TN, 'kc-wierzch', 'kc-wedzidelko', 'kc-splot', 'kc-koszyczek', 'kc-grudka', 'kc-klaczek', 'mz-konar-klaczka', 'tasma-komory-czwartej')})
O.dodaj_widok('s-komora-czwarta-zachylki-otwory', 'zachyłki i otwory', az=138, el=12, cel=(0, -62, 1508), szer=86, wys=57, tel=dict(cel=(0, -62, 1508), szer=58, wys=80), prawa=1, bok=None, gleb=False, tlo={**P0, 'mozdzek': .13, 'pien': .22, **tak(*OD)}, podpisy=['zachyłek boczny komory czwartej', 'zachyłek wierzchu', 'otwór pośrodkowy komory czwartej', 'otwory boczne komory czwartej', 'komora czwarta', 'wodociąg mózgu', 'kanał środkowy rdzenia przedłużonego', 'komora Arancjusza', 'zachyłek pozazasuwkowy', 'móżdżek'])
O.dodaj_widok('s-splot-komory-czwartej', 'splot', az=174, el=2, cel=(0, -64, 1501), szer=50, wys=33, tel=dict(cel=(0, -64, 1501), szer=38, wys=44), prawa=1, bok=None, gleb=False, tlo={**P0, 'pien': 'pelny', **tak('kc-splot', 'kc-koszyczek', TN, TP, ZD, 'kc-klaczek', 'kc-grudka', 'kc-wierzch', ZG)})
if __name__ == '__main__': zapisz_n(O)
