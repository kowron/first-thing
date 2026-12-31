"""Splot ramienny, jama pachowa i bark (t. V, s. 36–47)."""
from _wspolne import *
from nerwy import *
O = Okolica('splot_ramienny', 'Splot ramienny, jama pachowa i bark', widok=dict(kr='Splot ramienny', cel=(104, -88, 1338), szer=330, wys=330, az=10, el=4, strona=1, wyborTu=1, tel=dict(cel=(108, -88, 1338), szer=250, wys=330)), tlo=dict(obojczyk=.42, mozg=.16, twarz=.13))
# ——— korzenie: gałęzie brzuszne C5–Th1, między mięśniami pochyłym przednim i środkowym (s. 36–38) ———
W_G, W_S, W_D = (42, -87.5, 1371), (41, -87, 1364.5), (41, -84.5, 1355.5)             # miejsca, gdzie powstają pnie
KORZ = {'C5': ([(23, -81, 1406.5), (30, -85, 1393.5), (36.5, -87, 1381), W_G], 1.75), 'C6': ([(23.5, -82, 1392.5), (30.5, -85, 1384.5), (36.5, -86.5, 1377), W_G], 1.95),
        'C7': ([(24, -80.8, 1379), (32, -84.5, 1371.5), W_S], 2.1), 'C8': ([(23, -76.5, 1367.5), (31, -81, 1361.5), W_D], 1.95), 'Th1': ([(23, -73.2, 1353.4), (30, -79, 1353), W_D], 1.6)}
K = 'gałąź brzuszna nerwu rdzeniowego'
SPL = dict(splot='splot-ramienny')
# ——— części i pęczki (s. 36, 38): za obojczykiem, potem wokół t. pachowej – boczny z boku, przyśrodkowy przyśrodkowo, tylny z tyłu ———
PB, PT, PP = tuple(na('obojczyk', (85, -95, 1333), 3.4)), (85, -91.2, 1336.4), (80, -93.5, 1332.8)
CP, CT = 'część przednia pni splotu ramiennego', 'część tylna pni splotu ramiennego'
for p, (P, r) in KORZ.items():
    O.nerw('gałąź brzuszna nerwu rdzeniowego', P, od=('pień nerwu rdzeniowego', 1., NR[p]), r=(r, r*1.02), cz=NR[p], ozn=p, skr=p, seg=p, wlokna='rcw', poziom=2 if p != 'Th1' else 2, nazwa=f'gałąź brzuszna {p} – korzeń splotu ramiennego', s_='36, 38', splot='splot-ramienny')
# ——— pnie (s. 36, 38): górny i środkowy powyżej t. podobojczykowej, dolny za nią, na I żebrze ———
O.nerw('pień górny splotu ramiennego', [W_G, (49, -91, 1364), (57, -94, 1358)], od=[(K, 1., 5), (K, 1., 6)], r=2.5, poziom=2, seg='C5–C6', wlokna='rcw', s_='36, 38', splot='splot-ramienny')
O.nerw('pień środkowy splotu ramiennego', [W_S, (48.5, -90, 1359), (57.5, -92.5, 1354.5)], od=[(K, 1., 7)], r=2.2, poziom=2, seg='C7', wlokna='rcw', s_='36, 38', splot='splot-ramienny')
O.nerw('pień dolny splotu ramiennego', [W_D, (48.5, -86.5, 1353), (57, -89.5, 1349.5)], od=[(K, 1., 8), (K, 1., 9)], r=2.3, poziom=2, seg='C8–Th1', wlokna='rcw', s_='36, 38', splot='splot-ramienny')
for nr, (pn, a, kon, q) in enumerate((('pień górny splotu ramiennego', (70, -97.5, 1350.5), PB, 'C5–C6'), ('pień środkowy splotu ramiennego', (70, -96, 1348), PB, 'C7'), ('pień dolny splotu ramiennego', (69, -91.5, 1342.5), PP, 'C8–Th1')), 1):
    O.nerw('część przednia pni splotu ramiennego', [a, kon], od=[(pn, 1.)], r=1.75, cz=nr, poziom=3, seg=q, s_='36', nazwa=f"część przednia {('pnia górnego', 'pnia środkowego', 'pnia dolnego')[nr-1]}", **SPL)
for nr, (pn, a, q) in enumerate((('pień górny splotu ramiennego', (70, -93, 1348.5), 'C5–C6'), ('pień środkowy splotu ramiennego', (70, -91.5, 1346), 'C7'), ('pień dolny splotu ramiennego', (70, -89.5, 1343.5), 'C8–Th1')), 1):
    O.nerw('część tylna pni splotu ramiennego', [a, PT], od=[(pn, 1.)], r=1.6, cz=nr, poziom=3, seg=q, s_='36', nazwa=f"część tylna {('pnia górnego', 'pnia środkowego', 'pnia dolnego')[nr-1]}", **SPL)
O.nerw('pęczek boczny splotu ramiennego', [PB, (100, -96, 1334.5), (117, -93.5, 1328.5), (133, -93.5, 1315)], od=[(CP, 1., 1), (CP, 1., 2)], r=(2.4, 2.3), poziom=2, seg='C5–C7', s_='36, 38', wlokna='rcw', **SPL)
O.nerw('pęczek tylny splotu ramiennego', [PT, (101, -88.5, 1329.5), (117, -85.5, 1322), (131, -84.5, 1307)], od=[(CT, 1., 1), (CT, 1., 2), (CT, 1., 3)], r=(2.5, 2.6), poziom=2, seg='C5–Th1', s_='36, 38', wlokna='rcw', **SPL)
O.nerw('pęczek przyśrodkowy splotu ramiennego', [PP, (96, -92, 1321.5), (111, -91, 1314), (127, -90, 1302)], od=[(CP, 1., 3)], r=(2.3, 2.2), poziom=2, seg='C8–Th1', s_='36, 38', wlokna='rcw', **SPL)
# ——— nerwy krótkie (s. 40–46) ———
O.nerw('nerw grzbietowy łopatki', [(27, -80, 1391), (38, -73, 1383), (50, -60, 1370), (58, -47, 1353), *wzdluz('t-poprzeczna-szyi--g-gleboka', .4, .85, 5, przysr=1.5, przod=1)], od=(K, .55, 5), r=(1.05, .6), poziom=3, seg='C5', s_='42', wlokna='r', miesnie=['dzwigacz-lopatki', 'rownolegloboczny-mniejszy', 'rownolegloboczny-wiekszy'], **SPL)
q = O.nerw('nerw piersiowy długi', [(33, -82.5, 1382), (44, -81.5, 1369), (57, -83, 1358), (70, -84.5, 1349), na('zebaty-przedni', (91, -80, 1326), 1.4), na('zebaty-przedni', (106, -78, 1295), 1.4), na('zebaty-przedni', (119, -78, 1262), 1.4), na('zebaty-przedni', (130, -80, 1225), 1.4), na('zebaty-przedni', (134, -84, 1190), 1.4), na('zebaty-przedni', (133, -88, 1160), 1.4)], od=(K, .8, 6), r=(1.15, .5), poziom=3, seg='C5–C7', s_='42', wlokna='r', miesnie=['zebaty-przedni'], **SPL)
O.odnoga(q, [(31, -83, 1392), (39, -81.5, 1376)], od=(K, .6, 5), do='nerw piersiowy długi', r=.8); O.odnoga(q, [(37, -83.5, 1369.5), (46, -81.5, 1366)], od=(K, .75, 7), do='nerw piersiowy długi', r=.8)
O.nerw('nerw podobojczykowy', [(56, -98, 1354), (59, -104, 1347), na('podobojczykowy', (68, -112, 1338), -.5)], od=('pień górny splotu ramiennego', .45), r=(.7, .4), poziom=4, seg='C5', s_='42–43', wlokna='r', miesnie=['podobojczykowy'], **SPL)
q = O.nerw('nerw nadłopatkowy', [(59, -91, 1360), (72, -84, 1351), (88, -73, 1339), (103, -63.5, 1328), (111, -57.5, 1322.8), (121, -50, 1320.5), (132, -46.5, 1318.5), (138, -43.5, 1311), (133, -40.5, 1300), (124, -34, 1289)], od=('pień górny splotu ramiennego', .55), r=(1.4, .6), poziom=3, seg='C5–C6', s_='43–44', wlokna='rc', miesnie=['nadgrzebieniowy', 'podgrzebieniowy'], widok=[165, 25], **SPL)
O.odnoga(q, [(116, -47, 1323), (108, -40, 1324), (98, -34, 1326)], od=.6, r=(.7, .4)); O.odnoga(q, [(135, -36, 1304), (142, -34, 1298)], od=.86, r=(.65, .4))
q = O.nerw('nerw piersiowy boczny', [(96, -103, 1332), (99, -112, 1322), (100, -122, 1308), (104, -132, 1288)], od=('pęczek boczny splotu ramiennego', .12), r=(1.05, .45), poziom=3, seg='C5–C7', s_='44', wlokna='r', miesnie=['piersiowy-wiekszy-obojczykowa', 'piersiowy-wiekszy-mostkowa'], **SPL); O.odnoga(q, [(92, -118, 1312), (84, -132, 1290)], od=.45, r=(.6, .4))
q = O.nerw('nerw piersiowy przyśrodkowy', [(108, -98.5, 1310), (111, -108, 1299), (112, -118, 1283), (113, -130, 1262)], od=('pęczek przyśrodkowy splotu ramiennego', .3), r=(.95, .45), poziom=3, seg='C8–Th1', s_='44', wlokna='r', miesnie=['piersiowy-mniejszy', 'piersiowy-wiekszy-mostkowa', 'piersiowy-wiekszy-brzuszna'], **SPL); O.odnoga(q, [(120, -116, 1284), (131, -120, 1262)], od=.6, r=(.5, .35))
O.nerw('nerw podłopatkowy górny', [(111, -82, 1318), na('podlopatkowy', (113, -74, 1303), .8), na('podlopatkowy', (109, -66, 1288), .3)], od=('pęczek tylny splotu ramiennego', .42), r=(.8, .45), poziom=4, seg='C5–C6', s_='44', wlokna='r', miesnie=['podlopatkowy'], **SPL)
O.nerw('nerw podłopatkowy dolny', [(131, -80, 1300), na('podlopatkowy', (130, -73, 1284), .9), (134, -66, 1268), na('obly-wiekszy', (138, -56, 1252), .3)], od=('pęczek tylny splotu ramiennego', .82), r=(.85, .45), poziom=4, seg='C5–C6', s_='44', wlokna='r', miesnie=['podlopatkowy', 'obly-wiekszy'], **SPL)
O.nerw('nerw piersiowo-grzbietowy', [(127, -81.5, 1303), (131, -75.5, 1284), *wzdluz('t-piersiowo-grzbietowa', .08, .98, 5, przysr=2.6, przod=.5)], od=('pęczek tylny splotu ramiennego', .72), r=(1.15, .5), poziom=3, seg='C6–C8', s_='44–45', wlokna='r', miesnie=['najszerszy-grzbietu'], **SPL)
q = O.nerw('nerw pachowy', [(137, -82, 1296), (147, -74, 1292.5), (157, -66.5, 1292.5), (168, -60.5, 1292), (179, -59, 1293.5), (190, -64, 1297.5), (197.5, -75, 1301.5), (196.5, -88, 1303), (188, -98, 1303)], od=('pęczek tylny splotu ramiennego', 1.), r=(1.85, .8), poziom=2, seg='C5–C6', s_='45–46', wlokna='rc', miesnie=['naramienny-obojczykowa', 'naramienny-barkowa', 'naramienny-grzebieniowa', 'obly-mniejszy'], widok=[150, 5], skora=['ramie-boczne'], **SPL)
O.odnoga(q, [(166, -56, 1296), (160, -52, 1300), na('obly-mniejszy', (152, -48, 1301), 0)], od=.38, r=(.7, .4)); O.odnoga(q, [(192, -56, 1289), (199, -54, 1275), (204, -57, 1260)], od=.58, r=(.8, .4))
O.nerw('nerw skórny boczny ramienia', [(183, -49, 1284), (189, -36, 1270), na('skora', (201, -30, 1252), -2.5), na('skora', (214, -38, 1222), -2.5), na('skora', (218, -50, 1190), -2.5)], od=('nerw pachowy', .45), r=(.95, .45), poziom=3, seg='C5–C6', s_='46', wlokna='c', skora=['ramie-boczne'], **SPL)
# ——— n. pośrodkowy (s. 51–61) ———
O.nerw('korzeń boczny nerwu pośrodkowego', [(138.5, -94.3, 1301), (143, -92.6, 1284)], od=('pęczek boczny splotu ramiennego', 1.), r=1.6, poziom=3, seg='C6–C7', s_='51', wlokna='rc', **SPL)
O.nerw('korzeń przyśrodkowy nerwu pośrodkowego', [(133.5, -94, 1297), (143, -92.6, 1284)], od=('pęczek przyśrodkowy splotu ramiennego', .9), r=1.6, poziom=3, seg='C8–Th1', s_='51', wlokna='rc', **SPL)
# ——— pole skóry (s. 46, 85–88) ———
O.pole('ramie-boczne', [((222, -70, 1290), (226, -72, 1185), 36)], obok=['ramie-tylne', 'ramie-przysrodkowe', 'przedramie-boczne'], s_='46')
O.karta('nerw pachowy', skad='pęczek tylny splotu ramiennego', porusza='m. naramienny, m. obły mniejszy', czuje='skóra nad m. naramiennym', uszkodzenie='prawie nie da się odwieść ramienia', strony='45–46',
        droga=['przed m. podłopatkowym', 'razem z tętnicą okalającą ramię tylną mija otwór czworoboczny', 'okrąża kość ramienną na szyjce chirurgicznej'])
# ——— ciasne miejsca, przez które idą nerwy (s. 38, 43, 45, 73, 62, 55–56) ———
from _obwod import *
W = 's-przejscia-konczyny-gornej'; N0 = 'naramienny-obojczykowa'
NC, KD = przejscia(O, W, 'prz-kg', [
    ('pochyle', 'mięśnie pochyłe', 'szczelina tylna mięśni pochyłych', (37, -86, 1373), 15, (.82, -.35, -.45), dict(cel=(42, -90, 1372), szer=96, wys=74, az=72, el=10, tlo={'obojczyk': 'brak', 'lopatka': 'brak'}, pod=['szczelina-tylna-miesni-pochylych', 'pien-gorny-splotu-ramiennego', 'pien-srodkowy-splotu-ramiennego', 'pien-dolny-splotu-ramiennego']), dict(od=['splot ramienny'], spl=.36, s='38')),
    ('lopatka', 'wcięcie łopatki', 'wcięcie łopatki', (107, -60.4, 1326.2), 4.6, (.77, .54, -.33), dict(cel=(108, -58, 1325), szer=66, wys=50, az=196, el=50, tlo={'obojczyk': 'brak', 'klatka': 'brak'}, pod=['wciecie-lopatki', 'nerw-nadlopatkowy']), dict(od=['nerw nadłopatkowy'], s='43')),
    ('czworo', 'otwór czworoboczny', 'otwór czworoboczny', (171, -60, 1291.5), 9, (.95, .3, 0), dict(cel=(170, -56, 1284), szer=112, wys=86, az=158, el=-14, pod=['otwor-czworoboczny', 'nerw-pachowy', 'nerw-promieniowy']), dict(od=['nerw pachowy'], spl=.8, s='45')),
    ('promieniowy', 'bruzda n. promieniowego', 'bruzda nerwu promieniowego', pkt('bruzda-nerwu-promieniowego'), 6.5, (.45, .18, -.87), dict(cel=(193, -62, 1155), szer=150, wys=135, az=168, el=4, pod=['bruzda-nerwu-promieniowego', 'nerw-promieniowy']), dict(jest=1)),
    ('lokciowy', 'bruzda n. łokciowego', 'bruzda nerwu łokciowego', pkt('bruzda-nerwu-lokciowego'), 5, (.05, -.22, -.97), dict(cel=(200, -62, 1040), szer=110, wys=84, az=196, el=6, pod=['bruzda-nerwu-lokciowego', 'nerw-lokciowy']), dict(jest=1)),
    ('nadgarstek', 'kanał nadgarstka', 'kanał nadgarstka', pkt('kanal-nadgarstka'), 11, (.13, -.18, -.97), dict(cel=(254, -132, 788), szer=100, wys=78, az=-14, el=-24, pod=['kanal-nadgarstka', 'nerw-posrodkowy', 'nerw-lokciowy']), dict(jest=1, spl=.5, gora=(1, .25, 0)))],
    [('t-podobojczykowa', 'tętnica podobojczykowa', dict(b=.8)), ('t-okalajaca-ramie-tylna', 'tętnica okalająca ramię tylna', dict(b=.75)), ('t-gleboka-ramienia', 'tętnica głęboka ramienia', {}),
     ('t-nadlopatkowa', 'tętnica nadłopatkowa', dict(P=[(63, -100, 1353), (78, -92, 1348), (88, -80, 1343), (99, -68.5, 1337.5), (106.5, -60, 1333.5), (114, -52.5, 1326), (124, -48.5, 1318), (133, -46, 1312)], r=(1.5, 1.3)))])
tasma(O, [W], 'prz-kg', 'wiezadlo-poprzeczne', 'więzadło poprzeczne łopatki górne', [(100.5, -50.8, 1323.6), (104.6, -56.5, 1330.2), (107.6, -63, 1332.2), (110.5, -70, 1331.6)], [(.5, 2.4), (.45, 1.7), (.45, 1.7), (.5, 2.6)])
KM = ['pochyly-przedni', 'pochyly-srodkowy', 'pochyly-tylny', 'obly-mniejszy', 'obly-wiekszy', 'trojglowy-ramienia-dluga', 'odwracacz', 'nawrotny-obly-ramienna', 'nawrotny-obly-lokciowa', 'kruczo-ramienny', 'troczek-zginaczy']
O.widok['nazwa'] = 'splot'
PRZEZ = {'szczelina-tylna-miesni-pochylych': ['pien-gorny-splotu-ramiennego', 'pien-srodkowy-splotu-ramiennego', 'pien-dolny-splotu-ramiennego'], 'wciecie-lopatki': ['nerw-nadlopatkowy'], 'otwor-czworoboczny': ['nerw-pachowy'], 'bruzda-nerwu-promieniowego': ['nerw-promieniowy'], 'bruzda-nerwu-lokciowego': ['nerw-lokciowy'], 'kanal-nadgarstka': ['nerw-posrodkowy']}
TE = ['galaz-brzuszna-nerwu-rdzeniowego', 'pien-*-splotu-ramiennego', 'peczek-*-splotu-ramiennego', 'korzen-*-nerwu-posrodkowego', 'nerw-nadlopatkowy', 'nerw-pachowy', 'nerw-miesniowo-skorny', 'nerw-posrodkowy', 'nerw-lokciowy', 'nerw-promieniowy', 'galaz-gleboka-nerwu-promieniowego', *PRZEZ]
O.dodaj_widok(W, 'ciasne miejsca', az=150, el=4, cel=(150, -85, 1085), szer=330, wys=690, strona=0, bok='L', naturalne=1, miejsca=PRZEZ, zostan=['prz-kg'], nic=[dict(id='calosc', n='całość', start=True), *NC], kadry={'calosc': dict(cel=(150, -85, 1085), szer=330, wys=690, az=150, el=4), **KD},
    tlo={**CICHO, **{k: 'pelny' for k in (*TE, 'kregoslup', 'klatka', 'lopatka', 'obojczyk', 'kosci_reki', 'kosc-ramienna', 'kosc-promieniowa', 'kosc-lokciowa', 'prz-kg', *KM)}}, napisow=9, podpisy=[rejestry()[x]['pl'] for x in PRZEZ])
if __name__ == '__main__': O.zapisz()
