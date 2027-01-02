"""Móżdżek z zewnątrz (t. IV, s. 194–204, 223–224; ryc. 130–135, 147). Rzeźba: własna bryła ciała z nałożonymi szczelinami i zakrętami (_mozdzek_robocze/licz_mozdzek.py)."""
from _mozdzek import *
from _komory import posrodek_wycinek, CZWARTA
O = Okolica('mozdzek', 'Móżdżek', widok=dict(podstawa=True, tkanka=True, kr='Móżdżek', nazwa='z pniem', cel=(0, -52, 1512), szer=150, wys=99, az=148, el=30, poziom=4,
    tel=dict(cel=(0, -52, 1512), szer=112, wys=140), pion=dict(cel=(0, -52, 1512), szer=124, wys=130), niski=dict(cel=(24, -66, 1515), szer=150, wys=104),
    glebokosc=[dict(id='mozg', n='pod półkulami', tlo={'kora': .16, 'pien': 'pelny'}), dict(id='pien', n='móżdżek i pień', start=True), dict(id='sam', n='sam móżdżek', tlo={'pien': 'brak'})]), tlo={})
for k in RID:
    b = MB[k]; O.bryla(pl_(RID[k]), b['v'], b['t'], n=b['n'], a=b['a'], bryla_='mz-'+k, mat='tkanka', strona='L+P', czesc=True, poziom=3 if k not in ('jezyczek', 'przewiazka', 'smukly') else 4); O.B['mz-'+k].update(n=MZ, barwa=MZ)
b = MB['pole-konarow']; q_ = (np.c_[b['v'], b['a']], np.asarray(b['t'], int), np.c_[b['n'], 0*np.asarray(b['a'])]); xk = lambda p: p[:, 0]-X0-10.9
for id, pl, L in (('mz-konar-srodkowy', 'konar środkowy móżdżku', (xk,)), ('mz-konar-gorny', 'konar górny móżdżku', (lambda p: -xk(p), lambda p: p[:, 2]-1512.4)), ('mz-konar-dolny', 'konar dolny móżdżku', (lambda p: -xk(p), lambda p: 1512.4-p[:, 2]))):
    q = q_
    for f in L: q = W.przytnij(q[0], q[1], f(q[0]), q[2], 0.)
    kol = {'mz-konar-srodkowy': '#F7EDDE', 'mz-konar-gorny': '#DCC0A2', 'mz-konar-dolny': '#C9A893'}[id]; O.dolacz(pl, id, q[0][:, :3], q[1], n=q[2][:, :3], a=np.clip(q[0][:, 3]*1.3, 0, 1), mat='tkanka', strona='L+P', czesc=True); O.B[id].update(n=kol, barwa=kol)
KON = ['mz-konar-srodkowy', 'mz-konar-gorny', 'mz-konar-dolny']
# ——— szczeliny: ciemne dna bruzd na granicach płacików ———
v, t, n, a = caly(); C_ = (np.c_[v, a], t, np.c_[n, 0*a]); dg = np.pi/180; wsp = lambda p: (p[:, 0]-X0, *kat(p[:, 0]-X0, p[:, 1], p[:, 2])); SZ = []
def szczelina(id, f, war=None, sz=.55, dol=False):
    q = C_
    if war is not None: q = W.przytnij(q[0], q[1], war(q[0]), q[2], 0.)
    q = pas(q, f, sz)
    if len(q[1]) < 6: print('PUSTE', id); return
    i = 'ms-'+id; O.bryla(pl_(id), q[0][:, :3]+q[2][:, :3]*.05, q[1], n=q[2][:, :3], a=np.clip(q[0][:, 3], .2, 1), bryla_=i, mat='tkanka', strona='L+P', czesc=True, poziom=3); O.B[i].update(n=MZC, barwa=MZC); SZ.append(i)
gr = lambda nz: (lambda p: (lambda x, th, R: (th-granica(nz, x))*dg*R)(*wsp(p))); pk = lambda p: (lambda x, th, R: np.minimum(-robak_pol(x, th), 4-7*migdalek(x, th)))(*wsp(p)); gora = lambda p: 1+0*p[:, 0]; st = lambda g: (lambda p: (lambda x, th, R: (th-g)*dg*R)(*wsp(p))); rb = lambda p: (lambda x, th, R: robak_pol(x, th))(*wsp(p))
for id, nz, w_ in (('szczelina-przedsrodkowa', 'przedsrodkowa', lambda p: 24-np.abs(p[:, 0]-X0)), ('szczelina-zasrodkowa', 'zasrodkowa', lambda p: 24-np.abs(p[:, 0]-X0)), ('szczelina-pierwsza', 'pierwsza', gora), ('szczelina-gorna-tylna', 'gorna-tylna', gora), ('szczelina-pozioma-mozdzku', 'pozioma', pk), ('szczelina-dolna-tylna', 'dolna-tylna', pk), ('szczelina-dolna-przednia', 'dolna-przednia', pk)): szczelina(id, gr(nz), w_)
szczelina('szczelina-zapiramidowa', st(193), rb); szczelina('szczelina-druga', st(223), rb); szczelina('szczelina-tylno-boczna', st(280), rb); szczelina('szczelina-zamigdalkowa', lambda p: (lambda x, th, R: migdalek(x, th)*4)(*wsp(p)), lambda p: (lambda x, th, R: np.minimum(np.abs(x)-5.6, (300-th)))(*wsp(p)))
szczelina('bruzda-przyposrodkowa', rb, lambda p: (lambda x, th, R: np.minimum(th-45, 262-th))(*wsp(p)), sz=.45)
# ——— miejsca, powierzchnie, konar kłaczka ———
q = M.rury([(krzywa(np.array([(22, -63.6, 1500.6), (17, -63.4, 1501.4), (12, -62, 1503.4), (7.6, -60, 1505.6), (4, -58.6, 1506.4)])+[X0, 0, 0], .8), np.array([1.5, 1.3, 1.1, .9, .7]))], boki=9, krok=1.); O.bryla('konar kłaczka', q[0], q[1], n=q[2], bryla_='mz-konar-klaczka', mat='tkanka', strona='L+P', czesc=True, poziom=4); O.B['mz-konar-klaczka'].update(n='#E9D8C4', barwa='#E9D8C4')
m = lambda *k: ['mz-'+i for i in k]; O.z_podstawy('powierzchnia górna móżdżku', *m('placik-srodkowy', 'czub', 'spadzistosc', 'lisc', 'skrzydlo', 'czworoboczny', 'prosty', 'polksiezycowaty-gorny'), poziom=3); O.z_podstawy('powierzchnia dolna móżdżku', *m('guz', 'piramida', 'czopek', 'grudka', 'polksiezycowaty-dolny', 'smukly', 'dwubrzuscowy', 'migdalek', 'klaczek'), poziom=3); O.z_podstawy('zakręty móżdżku', *PL_ID.values(), poziom=4)
for pl, p, r in (('brzeg przedni móżdżku', (30, -66, 1514), 4), ('brzeg tylny móżdżku', (26, -14.5, 1510), 4), ('kąty boczne móżdżku', (52, -44, 1512), 4), ('wcięcie przednie móżdżku', (0, -62, 1522), 4), ('wcięcie tylne móżdżku', (0, -18, 1512), 4), ('dolinka móżdżku', (4.6, -40, 1497), 4), ('kłaczek dodatkowy', (31, -60, 1501.6), 2.4)): O.miejsce(pl, p, prom=r, poziom=4 if 'dodatk' in pl else 3)
# ——— pola czucia somatycznego ———
def pole(id, f, kol):
    q = W.przytnij(C_[0], C_[1], f(C_[0]), C_[2], 0.); u = np.clip(f(q[0])/1.3, 0, 1); i = 'mz-'+id; O.bryla(pl_(id), q[0][:, :3]+q[2][:, :3]*.07, q[1], n=q[2][:, :3], a=q[0][:, 3], w=u*u*(3-2*u), barwa=MZ, barwa2=kol, bryla_=i, mat='tkanka', strona='L+P', czesc=True, poziom=4); O.B[i]['n'] = MZ; return i
P1 = pole('pole-czucia-somatycznego-i-mozdzku', lambda p: (lambda x, th, R: np.minimum(np.minimum((th-58)*dg*R, (granica('gorna-tylna', x)-3-th)*dg*R), 21-.12*(th-60)*.4-np.abs(x)))(*wsp(p)), '#BE8571'); P2 = pole('pole-czucia-somatycznego-ii-mozdzku', lambda p: (lambda x, th, R: np.minimum(np.minimum((th-197)*dg*R, (262-th)*dg*R), np.minimum(20-np.abs(x), 30-0*x)))(*wsp(p)), '#967668')
# cały robak jako zamknięta bryła: zapala się dopiero po wskazaniu robaka (płaciki to tylko skorupki powierzchni)
q = robak_caly(); O.dolacz('robak móżdżku', 'mz-robak-caly', q[0], q[1], n=q[2], a=q[3], mat='tkanka', strona='L+P', czesc=True); O.B['mz-robak-caly'].update(n=MZ, barwa=MZ)
O.pola_ciecia = getattr(O, 'pola_ciecia', {}); PS = posrodek_wycinek(O, 'mz4-', CZWARTA, (-96, -8), (1462, 1550), .1); PSW = list(PS.values())          # przekrój pośrodkowy z otwartą komorą czwartą, ten sam co w okolicy komór
# ——— widoki ———
PLC = list(PL_ID.values()); BAZA = {'*': 'brak', 'mz-robak-caly': 'brak', **CISZA, **bez(*STARE, *BEZ_CIALA, *KIKUTY, *NERWY, 'rdzen-kregowy', P1, P2, *PSW), 'k-zakret-okalajacy': .003, **tak(*PLC, *SZ, *KON, 'mz-konar-klaczka')}; BEZP = {**BAZA, 'mozdzek': 'brak', 'pien': 'brak', 'kora': 'brak'}
O.widok['tlo'] = {**BAZA, 'pien': 'pelny'}
O.dodaj_widok('s-mozdzek-od-gory', 'od góry', az=172, el=60, cel=(0, -42, 1514), szer=138, wys=91, tel=dict(cel=(0, -42, 1514), szer=112, wys=130), gleb=False, tlo=BEZP)
O.dodaj_widok('s-mozdzek-od-dolu', 'od dołu', az=196, el=-46, cel=(0, -42, 1506), szer=138, wys=91, tel=dict(cel=(0, -42, 1506), szer=112, wys=130), gleb=False, tlo=BEZP)
O.dodaj_widok('s-mozdzek-od-przodu', 'od przodu', az=34, el=16, cel=(2, -52, 1511), szer=122, wys=80, tel=dict(cel=(2, -52, 1511), szer=98, wys=120), gleb=False, tlo={**BEZP, 'kc-zaslona-gorna': 'pelny', 'kc-zaslona-dolna': 'pelny', 'kc-wierzch': 'pelny'}, podpisy=['zasłona rdzeniowa górna', 'zasłona rdzeniowa dolna', 'konar środkowy móżdżku', 'konar górny móżdżku', 'kłaczek', 'migdałek móżdżku'])
PLATY_ = {'#EDC9A0': m('jezyczek', 'placik-srodkowy', 'czub', 'przewiazka', 'skrzydlo', 'czworoboczny'), '#B97F6E': m('spadzistosc', 'lisc', 'guz', 'prosty', 'polksiezycowaty-gorny', 'polksiezycowaty-dolny', 'smukly', 'dwubrzuscowy', 'migdalek'), '#7A5E52': m('piramida', 'czopek'), '#85877E': m('grudka', 'klaczek')}
PARY = {'#F0D9BC': m('jezyczek', 'przewiazka'), '#C9976F': m('placik-srodkowy', 'skrzydlo'), '#F0CDA6': m('czub', 'czworoboczny'), '#B5776A': m('spadzistosc', 'prosty'), '#EBC4B4': m('lisc', 'polksiezycowaty-gorny'), '#99685A': m('guz', 'polksiezycowaty-dolny'), '#DDB39E': m('smukly'), '#7A5E50': m('piramida', 'dwubrzuscowy'), '#D2BFAE': m('czopek', 'migdalek'), '#76776E': m('grudka', 'klaczek')}
O.dodaj_widok('s-placiki-pary', 'płaciki i pary', az=150, el=20, cel=(0, -42, 1512), szer=134, wys=88, tel=dict(cel=(0, -42, 1512), szer=110, wys=128), gleb=False, tlo=BEZP, barwy={i: k for k, L in PARY.items() for i in L})
O.dodaj_widok('s-platy-mozdzku', 'płaty', az=38, el=-26, napisow=8, podpisy=['płat przedni móżdżku', 'płat środkowy móżdżku', 'płat tylny móżdżku', 'płat grudkowo-kłaczkowy', 'szczelina pierwsza', 'szczelina tylno-boczna', 'szczelina zapiramidowa', 'szczelina pozioma móżdżku'], cel=(0, -42, 1510), szer=128, wys=84, tel=dict(cel=(0, -42, 1512), szer=104, wys=122), gleb=False, tlo=BEZP, barwy={i: k for k, L in PLATY_.items() for i in L})
O.dodaj_widok('s-mozdzek-pola-czucia', 'pola czucia', az=138, el=30, cel=(0, -42, 1512), szer=134, wys=88, tel=dict(cel=(0, -42, 1512), szer=110, wys=128), gleb=False, tlo={**BEZP, P1: 'pelny', P2: 'pelny'})
O.dodaj_widok('pole-od-dolu', 'drugie pole czucia', az=196, el=-42, cel=(0, -42, 1506), szer=138, wys=91, tel=dict(cel=(0, -42, 1506), szer=112, wys=130), gleb=False, tlo={**BEZP, P2: 'pelny'}, podpisy=[pl_('pole-czucia-somatycznego-ii-mozdzku'), 'piramida robaka', 'czopek', 'płacik dwubrzuścowy', 'migdałek móżdżku', 'płacik półksiężycowaty dolny'])
O.dodaj_widok('przekroj-robaka', 'przekrój robaka', az=274, el=3, cel=(-2, -44, 1514), szer=104, wys=69, tel=dict(cel=(-2, -44, 1514), szer=70, wys=100), bok='L', prawa='brak', gleb=False, tlo={**BEZP, **bez(*SZ), **tak(*PSW, 'polowa-srodmozgowia', 'polowa-mostu', 'polowa-rdzenia')}, podpisy=[pl_(RID[k]) for k in ('czub', 'spadzistosc', 'lisc', 'guz', 'piramida', 'czopek', 'grudka', 'placik-srodkowy', 'jezyczek')]+['drzewo życia', 'komora czwarta', 'most', 'śródmózgowie', 'rdzeń przedłużony'])
if __name__ == '__main__': zapisz_n(O)
