"""Nerwy międzyżebrowe, nerw podżebrowy i ich gałęzie skórne (Bochenek, t. V, s. 89–95). Nerw leży pod tętnicą, a ta pod żyłą – w bruździe żebra (s. 91)."""
from _wspolne import *
from nerwy import *
O = Okolica('tulow', 'Tułów – nerwy międzyżebrowe i podżebrowy', widok=dict(ciasno=.75, cel=(0, -90, 1165), szer=420, wys=480, az=38, el=5), tlo=dict(klatka=.22, kregoslup=.45, lopatka=.24, kosci_reki='brak', mozg='brak', twarz='brak'))
PN, NM = 'pień nerwu rdzeniowego', 'nerwy międzyżebrowe'; RZ = 'I II III IV V VI VII VIII IX X XI XII'.split()
MM = ['miedzyzebrowe-zewnetrzne', 'miedzyzebrowe-wewnetrzne', 'miedzyzebrowe-najglebsze', 'poprzeczny-klatki']; BRZ = ['skosny-zewnetrzny', 'skosny-wewnetrzny', 'poprzeczny-brzucha', 'prosty-brzucha']
def w_scianie(p): return miedzy('poprzeczny-brzucha', 'skosny-wewnetrzny', p)
KON = {7: (24, 1122), 8: (24, 1074), 9: (25, 1020), 10: (25, 966), 11: (26, 922), 12: (26, 880)}                    # gdzie dolne nerwy dochodzą do kresy białej: x, z
prosty = lambda x, z, o=.6: na('prosty-brzucha', (x, -215, z), o)
P = {1: [(26, -66, 1351.5), (44, -64, 1346), (61, -74, 1336.5), (71, -94, 1323.5), (68, -116, 1309.5), (55, -137, 1297.5), (39, -151, 1289), (27.5, -157, 1285)],
     2: [(24, -50, 1339), (44, -41.5, 1336), (68, -47, 1327.5), (87, -66, 1314.5), (94.5, -92, 1299), (88.5, -120, 1284.5), (73, -145, 1272.5), (52, -163, 1264), (29, -171.5, 1260)]}
for i in range(3, 12): P[i] = wzdluz('tt-miedzyzebrowe-tylne', .2 if i < 9 else .24, .985 if i < 10 else .8, 8, cz=i, gora=-2.4, przysr=(0, .8))
for i, z0 in ((3, None), (4, None), (5, None), (6, None)):
    K_ = wzdluz('gg-miedzyzebrowe-przednie', .8, .06, 3, cz=i, gora=-2.2); P[i] = P[i]+[przesun(k, tyl=.6) for k in K_]
for i in range(1, 12):
    f = np.array(OTWOR[f'Th{i}'], float); r0 = {1: .85, 2: 1.15}.get(i, 1.3)
    if i >= 7:                                                                # dolne: za łukiem żebrowym wchodzą między m. poprzeczny a skośny wewnętrzny brzucha i dochodzą do pochewki m. prostego
        k = P[i][-1]; x, z = KON[i]; kon = prosty(x, z, .5); bok = prosty(62, z+(14 if i < 10 else 8), -2.5); sr1 = w_scianie(sr(k, bok, w=(.62, .38))); sr2 = w_scianie(sr(k, bok, w=(.25, .75))); P[i] = P[i]+[sr1, sr2, przesun(bok, tyl=2), przesun(kon, tyl=7), kon]
    od = (PN, 1., NR[f'Th{i}']) if i > 1 else ('gałąź brzuszna nerwu rdzeniowego', .35, NR['Th1'])
    q = O.nerw(NM, P[i], od=od, r=(r0, .55), cz=i, ozn=RZ[i-1], seg=f'Th{i}', poziom=1 if i in (4, 6, 8, 10) else 2, wlokna='rcw', s_='89–95', nazwa=f'nerw międzyżebrowy {RZ[i-1]}', skr=f'n. międzyżebrowy {RZ[i-1]}', miesnie=MM if i < 7 else MM[:3]+BRZ, widok=[55, 4], seria=1)
    # gałęzie skórne: boczna w linii pachowej środkowej, przednia przy mostku albo w kresie białej (s. 92–94)
    if i > 1:
        A = O.krzywa_(NM, i)[0]; m = int(np.argmax(A[:, 0]-(A[:, 1]+95)**2*.004)); u = dlugosci(A)[m]/dlugosci(A)[-1]; s0 = na('skora', przesun(A[m], bok=30 if i > 5 else 13, dol=6), -3); g = 'gałęzie skórne boczne piersiowe' if i < 7 else 'gałęzie skórne boczne brzuszne'
        if i == 2: O.nerw('nerw międzyżebrowo-ramienny', [przesun(A[m], bok=9, dol=2, tyl=2), (117, -88, 1282), (133, -80, 1262), (146, -72, 1232), (156, -66, 1196), (162, -62, 1160)], od=(NM, u, 2), r=(.8, .4), seg='Th2', poziom=3, wlokna='c', s_='95', widok=[10, 0])
        else:
            q1 = O.nerw(g, [przesun(A[m], bok=8, dol=3), sr(przesun(A[m], bok=8, dol=3), s0), s0, na('skora', przesun(s0, przod=26, dol=9), -2.8), na('skora', przesun(s0, przod=52, dol=16), -2.8)], od=(NM, u, i), r=(.65, .35), cz=i, ozn=RZ[i-1], seg=f'Th{i}', poziom=3, wlokna='c', s_='92–93', nazwa=f"gałąź skórna boczna n. międzyżebrowego {RZ[i-1]}")
            O.odnoga(q1, [na('skora', przesun(s0, tyl=24, dol=7, przysr=9), -2.8), na('skora', przesun(s0, tyl=48, dol=12, przysr=26), -2.8)], od=.42, r=(.5, .3))
    k = np.array(O.krzywa_(NM, i)[0][-1]); s1 = na('skora', przesun(k, przod=22), -2.5) if i < 7 else na('skora', przesun(k, przod=14), -2.5)
    O.nerw('gałęzie skórne przednie nerwów międzyżebrowych', [sr(k, s1), s1, na('skora', przesun(s1, bok=20, dol=3), -2.5), na('skora', przesun(s1, bok=40, dol=4), -2.5)], od=(NM, 1., i), r=(.5, .3), cz=i, ozn=RZ[i-1], seg=f'Th{i}', poziom=3, wlokna='c', s_='94', nazwa=f"gałąź skórna przednia n. międzyżebrowego {RZ[i-1]}")
# ——— n. podżebrowy (s. 90, 94): pod XII żebrem, za nerką, przed m. czworobocznym lędźwi ———
A = os_naczynia('t-podzebrowa', 0, 'L')[0]; k = [przesun(na_osi(A, u), dol=2.6) for u in (.3, .42, .54, .66, .78, .9)]; x, z = KON[12]; bok = prosty(60, z+10, -2.5)
O.nerw('nerw podżebrowy', [(21, -57, 1060), *k, w_scianie(sr(k[-1], bok)), przesun(bok, tyl=2), przesun(prosty(x, z, .5), tyl=7), prosty(x, z, .5)], od=(PN, 1., NR['Th12']), r=(1.45, .55), seg='Th12', poziom=2, wlokna='rcw', s_='90, 94', miesnie=BRZ, widok=[50, 4])
# ——— trzydzieści jeden par i ogon koński (t. V, s. 10–14; t. IV, s. 65–66): rdzeń, korzenie i kręgi z okolicy rdzen_kregowy – widok od tyłu do otwartego kanału: prawa połowa kręgosłupa, cały rdzeń, a z każdego otworu obustronnie wychodzi para nerwów, dalej już jako gałęzie i nerwy międzyżebrowe; odcinki różnią się odcieniem ———
PARY = ['pien-nerwu-rdzeniowego', 'galaz-brzuszna-nerwu-rdzeniowego', 'galaz-grzbietowa-nerwu-rdzeniowego', 'nerwy-miedzyzebrowe', 'nerw-podzebrowy']
WN = ['nerwy-szyjne', 'nerwy-piersiowe', 'nerwy-ledzwiowe', 'nerwy-krzyzowe', 'nerw-guziczny', 'ogon-konski', 'nic-koncowa', 'stozek-rdzeniowy']
GRP = {'c': '#F3C45E', 'th': '#EBAE3F', 'l': '#E48E3E', 's': '#CF6F4C', 'co': '#A8563F'}; RDZ = [f'rd-{p.lower()}' for p in POZIOMY]+['rd-opuszka', 'nk-gora', 'nk-dol']; NRV = [f'{a}-{g}' for a in ('kb', 'kg', 'zw', 'pn') for g in GRP]
O.widok.update(nazwa='nerwy międzyżebrowe', takze=['kregi', 'rdzen-kregowy', 'rdzen-przedluzony', 'stozek-rdzeniowy', 'nic-koncowa', 'nic-opony-twardej', 'nerw-guziczny', 'pien-nerwu-rdzeniowego'])
O.dodaj_widok('s-ogon-konski', '31 par i ogon koński', az=172, el=4, cel=(0, -46, 1148), szer=300, wys=724, tkanka=True, napisow=9, nic=[dict(id='calosc', n='31 par', start=True), dict(id='szyja', n='szyjne'), dict(id='piers', n='piersiowe'), dict(id='ledz', n='lędźwiowe'), dict(id='ogon', n='ogon koński')],
    kadry=dict(calosc=dict(cel=(0, -46, 1148), szer=300, wys=724, az=172, el=4, pod=WN), szyja=dict(cel=(0, -60, 1415), szer=130, wys=150, az=158, el=6, pod=['nerwy-szyjne', 'zwoj-rdzeniowy', *PARY[:3]]), piers=dict(cel=(0, -40, 1225), szer=230, wys=235, az=162, el=6, pod=['nerwy-piersiowe', 'nerwy-miedzyzebrowe', 'zwoj-rdzeniowy', *PARY[1:3]]), ledz=dict(cel=(0, -60, 1005), szer=170, wys=170, az=160, el=4, pod=['nerwy-ledzwiowe', 'stozek-rdzeniowy', 'ogon-konski', 'nerw-podzebrowy', 'zwoj-rdzeniowy']), ogon=dict(cel=(2, -45, 925), szer=170, wys=255, az=166, el=2, pod=['ogon-konski', 'stozek-rdzeniowy', 'nic-koncowa', 'nerwy-ledzwiowe', 'nerwy-krzyzowe', 'nerw-guziczny'])),
    zostan=[*RDZ, *NRV, *[f'{a}-pol-{g}' for a in ('kr', 'kz') for g in ('szyja', 'piers', 'ledz')]],
    tlo={'*': 'brak', **dict.fromkeys(('mozg', 'kregoslup', 'klatka', 'czaszka', 'twarz', 'lopatka', 'obojczyk', 'kosc', 'kosci_reki', 'kosci_nogi', 'miesien', 'narzad', 'naczynie', 'oko', 'skora', 'rdzen-kregowy-wlasna'), 'brak'), **dict.fromkeys(PARY, 'pelny'), **dict.fromkeys([*RDZ, *NRV, *[f'{a}-pol-{g}' for a in ('kr', 'kz') for g in ('szyja', 'piers', 'ledz')]], 'pelny')},
    barwy={f'{a}-{g}': kol for g, kol in GRP.items() for a in ('kb', 'kg', 'zw', 'pn')}, tel=dict(cel=(0, -46, 1148), szer=240, wys=724), pion=dict(cel=(0, -46, 1148), szer=300, wys=724))
# ——— gałęzie skórne gałęzi grzbietowych (s. 21–23): przyśrodkowe – C4, C5 i górne piersiowe, wychodzą tuż przy linii pośrodkowej; boczne – dolne piersiowe, schodzą niżej, niż wychodzą z kręgosłupa ———
GG = 'gałąź grzbietowa nerwu rdzeniowego'
def skora_tylu(x, z): return na('skora', (x, 40, z), -2.6)
for p, z0 in (('C4', 1413), ('C5', 1396), ('Th1', 1338), ('Th2', 1317), ('Th3', 1295), ('Th4', 1270), ('Th5', 1244), ('Th6', 1216)):
    k = np.array(O.krzywa_(GG, NR[p])[0]); a = k[int(len(k)*.7)]; s1 = skora_tylu(11, z0); O.nerw('gałęzie skórne przyśrodkowe gałęzi grzbietowych', [przesun(a, tyl=5, przysr=5), sr(przesun(a, tyl=5, przysr=9), s1), s1, skora_tylu(30, z0-7), skora_tylu(54, z0-15)], od=(GG, .7, NR[p]), r=(.65, .35), cz=NR[p], ozn=p, seg=p, poziom=3, wlokna='c', s_='22', nazwa=f'gałąź skórna przyśrodkowa gałęzi grzbietowej {p}', skr=f'g. skórna przyśrodkowa {p}', widok=[175, 2], omin=False)
for i in range(7, 13):
    p = f'Th{i}'; k = np.array(O.krzywa_(GG, NR[p])[0]); a = k[-1]; dz = 30+(i-7)*4; x1 = 62+(i-7)*2.; O.nerw('gałęzie skórne boczne gałęzi grzbietowych', [przesun(a, bok=12, tyl=3, dol=9), (x1-14, a[1]+13, a[2]-dz*.7), skora_tylu(x1, a[2]-dz), skora_tylu(x1+20, a[2]-dz-14), skora_tylu(x1+36, a[2]-dz-30)], od=(GG, .95, NR[p]), r=(.8, .35), cz=NR[p], ozn=p, seg=p, poziom=3, wlokna='c', s_='22', nazwa=f'gałąź skórna boczna gałęzi grzbietowej {p}', skr=f'g. skórna boczna {p}', widok=[165, 2], omin=False)
# ——— splot krzyżowy tylny i nn. skórne środkowe pośladków (s. 23): na grzbietowej powierzchni kości krzyżowej, przez m. pośladkowy wielki na linii od kolca biodrowego tylnego górnego do końca kości guzicznej ———
KK = lambda x, z: na('kosc-krzyzowa', (x, 40, z), 1.8); PT = [KK(24, 890), KK(26, 874), KK(23, 858), KK(18, 842), KK(12, 826)]
O.nerw('splot krzyżowy tylny', PT, od=(GG, 1., NR['L5']) if O._znajdz(slug(GG), NR['L5']) else None, r=(.75, .5), poziom=4, seg='S1–Co', s_='23', wlokna='rc', rodzaj='splot', widok=[172, 5], omin=False)
for j, (z0, x1, z1) in enumerate(((886, 40, 874), (866, 34, 852), (848, 25, 830)), 1): O.nerw('nerwy skórne środkowe pośladków', [sr(KK(24, z0), skora_tylu(x1, z1)), skora_tylu(x1, z1), skora_tylu(x1+16, z1-9), skora_tylu(x1+34, z1-22)], od=('splot krzyżowy tylny', (.03, .4, .72)[j-1]), r=(.8, .35), cz=NR[f'S{j}'], ozn=f'S{j}', seg=f'S{j}', poziom=3, wlokna='c', s_='23', nazwa=f'nerw skórny środkowy pośladków (S{j})', skr=f'n. skórny środkowy pośladków S{j}', widok=[168, 5], omin=False)
# ——— widok gałęzi grzbietowych: z lewej skóra z obszarem unerwienia, z prawej głębokie mięśnie grzbietu i nerwy, które dochodzą do skóry (s. 19–23) ———
from _obwod import *
GR = wczytaj_tk('obw_grzbiet'); W = 's-galezie-grzbietowe'
dodaj(O, 'obszar skórny gałęzi grzbietowych', 'grz-obszar', GR['obszar'], 'pole', B1, [W], 'skora-gr', SKORA, grupa='skora-gr', strona='L', nowa=dict(poziom=2, rodzaj='pole', od_=['gałęzie grzbietowe nerwów rdzeniowych'], widok=[170, 3]))
skora_dokola(O, W, 'skora-gr', GR['tlo'], [GR['obszar']], strona='L')
GMM = ['biodrowo-zebrowy-ledzwi', 'biodrowo-zebrowy-klatki', 'biodrowo-zebrowy-szyi', 'najdluzszy-klatki', 'najdluzszy-szyi', 'najdluzszy-glowy', 'kolcowy-klatki', 'polkolcowy-klatki', 'polkolcowy-szyi', 'prosty-tylny-wiekszy-glowy', 'prosty-tylny-mniejszy-glowy', 'skosny-gorny-glowy', 'skosny-dolny-glowy', 'posladkowy-sredni', 'posladkowy-wielki']
O.dodaj_widok(W, 'gałęzie grzbietowe', az=172, el=3, cel=(0, -40, 1165), szer=400, wys=830, strona=0, gleb=False, poziom=4, naturalne=1, zostan=['skora-gr'], przez=.5, napisow=8,
    tlo={**CICHO, **{k: 'pelny' for k in ('kregoslup', 'klatka', 'czaszka', 'twarz', 'lopatka', 'kosc', 'skora-gr', *GMM, 'nerw-podpotyliczny', 'nerw-potyliczny-wiekszy', 'nerw-potyliczny-trzeci', 'splot-szyjny-tylny', 'galezie-skorne-*', 'nerwy-skorne-*', 'splot-krzyzowy-tylny', slug(GG))}, 'galezie-skorne-przednie-*': 'brak', 'galezie-skorne-boczne-piersiowe': 'brak', 'galezie-skorne-boczne-brzuszne': 'brak'}, tel=dict(cel=(0, -40, 1165), szer=330, wys=860))
# ——— pola Heada (s. 297–298): narząd i pasy skóry z tych samych segmentów; skóra lewej połowy tułowia odsunięta w bok na tej samej wysokości ———
W = 's-pola-heada'; H = wczytaj_tk('obw_heada'); T = wczytaj_tk('obw_trzewia'); DX = 205.; JEDNA = dict(strona='L')
PASY = [f'Th{i}' for i in range(3, 13)]+['L1']; TN = dict(zip(PASY, (S1, S4, S2, S4, S1, S4, S2, S4, S1, S4, B4)))
for k, b in H.items():
    b['v'] = b['v']+[DX, 0, 0]
    if k in PASY: dodaj(O, None, f'heada-{k.lower()}', b, 'pole', TN[k], [W], 'heada', SKORA, grupa='heada-skora', strona='L', nm=k, ile=30); O.B[f'heada-{k.lower()}']['nazwa'] = 'pola Heada'
skora_dokola(O, W, 'heada-skora', H['tlo'], [H[k] for k in PASY], strona='L')
BN = dict(serce='#A8403C', przelyk='#6F8C96', zoladek='#C4748A', watroba='#6A3324', pecherzyk='#6F8450', cienkie='#EBB49C', grube='#97996A', pecherz='#D6AC52', nerka='#76486C', jadro='#D8C0B2')     # osiem wyraźnie różnych, tkankowych barw: kropki legendy mają się dać odróżnić
for k, b in T.items(): dodaj(O, None, f'heada-n-{k}', b, 'tkanka', BN[k], [W], 'heada', grupa='heada-narzady', strona='S'); O.B[f'heada-n-{k}'].update(nazwa='pola Heada', blad=.4)
zakres = lambda a, b: PASY[PASY.index(a):PASY.index(b)+1]
for nr, (pl, a, b, N) in enumerate((('serce', 'Th3', 'Th4', ['serce']), ('przełyk', 'Th4', 'Th5', ['przelyk']), ('żołądek', 'Th6', 'Th9', ['zoladek']), ('wątroba i pęcherzyk żółciowy', 'Th8', 'Th11', ['watroba', 'pecherzyk']), ('jelito cienkie', 'Th10', 'Th12', ['cienkie']), ('jelito grube', 'Th11', 'L1', ['grube']), ('pęcherz moczowy', 'Th11', 'L1', ['pecherz']), ('nerka i jądro', 'Th10', 'L1', ['nerka', 'jadro'])), 1):
    O.S.append(dict(id='pola-heada', cz=nr, ozn=str(nr), pl='pola Heada', nazwa=f'pole Heada – {pl}', skr=pl, rodzaj='pole', poziom=2, strona='S', seg=f'{a}–{b}', s='297', bryly=[f'heada-n-{n}' for n in N]+[f'heada-{p.lower()}' for p in zakres(a, b)], od=[], krzywe=[]))
NH = [q for q in O.S if q['id'] == 'pola-heada']
O.dodaj_widok(W, 'pola Heada', az=8, el=3, cel=(98, -110, 1062), szer=520, wys=690, niski=dict(cel=(98, -110, 1038), wys=745), strona=0, nic=[dict(id=f"h-{q['cz']}", n=q['skr'], barwa=BN[q['bryly'][0].rsplit('-', 1)[1]], wybierz=f"pola-heada#{q['cz']}") for q in NH], naturalne=1, zostan=['heada-skora', 'heada-narzady'], cykl=1, nazwyBryl=1, napisow=26, wybInne={f'pola-heada#{i}': dict(inne=.25, gr='heada-narzady') for i in range(1, 9)},
    tlo={**CICHO, 'kregoslup': 'pelny', 'kosc': 'pelny', 'heada-skora': 'pelny', 'heada-narzady': 'pelny'}, tel=dict(cel=(112, -110, 1040), szer=590, wys=720))
if __name__ == '__main__': O.zapisz()
