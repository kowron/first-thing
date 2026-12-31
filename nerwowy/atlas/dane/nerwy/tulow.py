"""Nerwy międzyżebrowe, nerw podżebrowy i ich gałęzie skórne (Bochenek, t. V, s. 89–95). Nerw leży pod tętnicą, a ta pod żyłą – w bruździe żebra (s. 91)."""
from _wspolne import *
from nerwy import *
O = Okolica('tulow', 'Tułów – nerwy międzyżebrowe i podżebrowy', widok=dict(cel=(0, -90, 1165), szer=420, wys=480, az=38, el=5), tlo=dict(klatka=.22, kregoslup=.45, lopatka=.24, kosci_reki='brak', mozg='brak', twarz='brak'))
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
# ——— trzydzieści jeden par i ogon koński (t. V, s. 10–14; t. IV, s. 65–66): rdzeń, korzenie i kręgi z okolicy rdzen_kregowy – prawa połowa kręgosłupa, przed nią cały rdzeń z nerwami, każdy odcinek w swoim odcieniu ———
GRP = {'c': '#DDB184', 'th': '#CDBD8E', 'l': '#D39C8C', 's': '#A99AB8', 'co': '#8C8699'}; RDZ = [f'rd-{p.lower()}' for p in POZIOMY]+['rd-opuszka', 'nk-gora', 'nk-dol']; NRV = [f'{a}-{g}' for a in ('kb', 'kg', 'zw', 'pn') for g in GRP]
O.widok.update(nazwa='nerwy międzyżebrowe', takze=['kregi', 'rdzen-kregowy', 'rdzen-przedluzony', 'stozek-rdzeniowy', 'nic-koncowa', 'nic-opony-twardej', 'nerw-guziczny', 'pien-nerwu-rdzeniowego'])
O.dodaj_widok('s-ogon-konski', '31 par i ogon koński', az=112, el=4, cel=(8, -46, 1148), szer=560, wys=724, tkanka=True, gleb=False, zostan=[*RDZ, *NRV, *[f'{a}-pol-{g}' for a in ('kr', 'kz') for g in ('szyja', 'piers', 'ledz')]],
    tlo={'*': 'brak', **dict.fromkeys(('mozg', 'kregoslup', 'klatka', 'czaszka', 'twarz', 'lopatka', 'obojczyk', 'kosc', 'kosci_reki', 'kosci_nogi', 'miesien', 'narzad', 'naczynie', 'oko', 'skora', 'rdzen-kregowy-wlasna'), 'brak'), **dict.fromkeys([*RDZ, *NRV, *[f'{a}-pol-{g}' for a in ('kr', 'kz') for g in ('szyja', 'piers', 'ledz')]], 'pelny')},
    barwy={f'{a}-{g}': kol for g, kol in GRP.items() for a in ('kb', 'kg', 'zw', 'pn')}, tel=dict(cel=(8, -46, 1148), szer=240, wys=724), pion=dict(cel=(8, -46, 1148), szer=400, wys=724))
if __name__ == '__main__': O.zapisz()
