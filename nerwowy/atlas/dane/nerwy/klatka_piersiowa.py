"""Klatka piersiowa – nerw przeponowy, nerwy trzewne, nerwy i splot sercowy (t. V, s. 32–36, 272–285)."""
from _wspolne import *
from nerwy import *
O = Okolica('klatka_piersiowa', 'Klatka piersiowa – nerw przeponowy, nerwy trzewne, nerwy i splot sercowy', widok=dict(cel=(4, -96, 1255), szer=300, wys=330, az=14, el=4), tlo=dict(klatka=.16, lopatka=.24, kosci_reki=.2, mozg=.16, twarz=.13))
SPL = dict(splot='splot-szyjny'); K = 'gałąź brzuszna nerwu rdzeniowego'; PN = 'pień nerwu rdzeniowego'
# ——— n. przeponowy (s. 32–36): na m. pochyłym przednim, między t. a ż. podobojczykową, przed korzeniem płuca, z t. osierdziowo-przeponową ———
szL = [(31.5, -87.5, 1412), (32.5, -92, 1398), (33.8, -94.8, 1383), (34, -97.8, 1369), (34, -100.5, 1356), (33.2, -106, 1344), (33, -114, 1329)]
q = O.nerw('nerw przeponowy', [*szL, *wzdluz('t-osierdziowo-przeponowa', .05, .94, 9, bok=2.4, przod=(0, .8)), na('przepona', (80, -138, 1166), 1.)], od=(K, .8, 4), r=(1.15, .85), poziom=1, seg='C3–C5', s_='32–36', wlokna='rcw', miesnie=['przepona'], widok=[25, 3], omin=False, **SPL)
O.prawa(q, [*[odbicie(np.array(p, float)) for p in szL[:4]], (-33, -101.5, 1356), (-32.5, -109, 1344), (-34, -116, 1329), *wzdluz('t-osierdziowo-przeponowa', .06, .93, 7, str_='P', bok=-2.4), na('przepona', (-41, -132, 1186), 1.)], od=(K, .8, 4), omin=False)
O.odnoga(q, [(31.5, -90.5, 1392), (33.2, -94, 1386)], od=(K, .55, 5), do='nerw przeponowy', r=.6, omin=False)
q2 = O.nerw('gałęzie przeponowo-brzuszne', [na('przepona', (74, -152, 1172), 1.), na('przepona', (62, -166, 1174), 1.)], od=('nerw przeponowy', .985), r=(.65, .35), poziom=4, seg='C3–C5', s_='34', wlokna='rc', strona='L', omin=False)
O.odnoga(q2, [na('przepona', (92, -134, 1158), 1.), na('przepona', (104, -124, 1140), 1.)], od=('nerw przeponowy', .985), r=(.6, .35), omin=False); O.odnoga(q2, [na('przepona', (76, -124, 1168), 1.), na('przepona', (64, -108, 1160), 1.)], od=('nerw przeponowy', .985), r=(.6, .35), omin=False)
K, PN, NM, PW = 'gałąź brzuszna nerwu rdzeniowego', 'pień nerwu rdzeniowego', 'nerwy międzyżebrowe', 'pień współczulny'
U = lambda z: O.u(PW, z=z)
# ——— nerwy trzewne piersiowe (s. 280): po trzonach kręgów, przez odnogi przepony do zwojów splotu trzewnego ———
ZTL, ZTP = [(20.5, -110.5, 1089.5), (17.6, -117, 1082), (14, -122, 1074)], [(-5.2, -118.5, 1090), (-2.8, -122, 1083), (0, -124.5, 1074)]
ZAL, ZAP = [(19, -113.5, 1057.5), (18, -115.8, 1054), (16.6, -118, 1050.5)], [(-4.2, -124.5, 1056), (-3.8, -126, 1052), (-3, -127, 1048)]
# ——— nerwy sercowe szyjne i splot sercowy (s. 272–273, 281–282) ———
SPG, SGL = (20.5, -108.5, 1283.5), (4.5, -99, 1288)
q = O.nerw('nerw trzewny większy', [(18, -51, 1238), (17, -51.5, 1212), (17.6, -56.5, 1186), (18.8, -63.5, 1160), (19.6, -71.5, 1132), (20.2, -83, 1108), (21.5, -98, 1096), ZTL[0]], od=(PW, U(1254)), r=(.95, 1.35), poziom=2, wlokna='w', seg='Th6–Th9', s_='280', omin=True, widok=[50, 3])
O.prawa(q, [*[odbicie(np.array(p, float)) for p in ((18, -51, 1238), (17, -51.5, 1212), (17.6, -56.5, 1186), (18.8, -63.5, 1160), (19.6, -71.5, 1132), (20, -82, 1110))], (-16, -91, 1101), (-8.5, -98.5, 1095), (-2.4, -107.5, 1091), ZTP[0]], od=(PW, U(1254)))
for z in (1229, 1203, 1175): X = na_osi(O.krzywa_(PW)[0], U(z)); T = O.krzywa_('nerw trzewny większy')[0]; ut = O.u('nerw trzewny większy', z=z-15); O.odnoga(q, [sr(X, na_osi(T, ut))+np.array([.6, -.6, -1.5])], od=(PW, U(z)), do=('nerw trzewny większy', ut), r=.8); O.prawa(q, [odbicie(sr(X, na_osi(T, ut))+np.array([.6, -.6, -1.5]))], od=(PW, U(z)), do=('nerw trzewny większy', ut), r=.8, para=len(q['krzywe'])-1)
q = O.nerw('nerw trzewny mniejszy', [(21.6, -66.5, 1126), (21.6, -77.5, 1104), (21.5, -92, 1085), (21, -105, 1069), ZAL[0]], od=(PW, U(1146)), r=(.8, .95), poziom=2, wlokna='w', seg='Th10–Th11', s_='280', widok=[50, 3]); O.prawa(q, [*[odbicie(np.array(p, float)) for p in ((21.6, -66.5, 1126), (21.6, -77.5, 1104))], (-17, -91, 1086), (-8, -98, 1074), (-2, -108.5, 1064), (-3.2, -118, 1060), ZAP[0]], od=(PW, U(1146)))
q = O.nerw('nerw trzewny najniższy', [(23, -80, 1071), (23.4, -93, 1058), (24.5, -104, 1048.5), (27.5, -110.5, 1043.8)], od=(PW, U(1083)), r=(.65, .55), poziom=3, wlokna='w', seg='Th12', s_='280', omin=False)
q = O.nerw('nerw sercowy szyjny górny', [(18.6, -95.8, 1441), (17, -97.4, 1412), (16.4, -99, 1380), (18.6, -98.6, 1352), (21.4, -101.4, 1326), (28.6, -108, 1309), (27, -111.5, 1294), SPG], od=(PW, U(1459)), r=(.7, .5), poziom=3, wlokna='w', s_='272', omin=False)
O.prawa(q, [(-19.6, -95.8, 1441), (-18, -97.6, 1412), (-17.6, -99.4, 1380), (-17, -100.8, 1352), (-11, -100.4, 1326), (-3.5, -99.8, 1304), SGL], od=(PW, U(1459)), omin=False)
q = O.nerw('nerw sercowy szyjny środkowy', [(17.6, -96.5, 1378), (18.8, -95.2, 1352), (17.6, -94.6, 1324), (12, -96, 1302), SGL], od=(PW, U(1396)), r=(.75, .5), poziom=3, wlokna='w', s_='273', omin=False); O.prawa(q, [(-19.2, -96, 1378), (-16.4, -95.6, 1350), (-13.6, -96.6, 1326), (-6, -97.8, 1303), SGL], od=(PW, U(1396)), omin=False)
q = O.nerw('nerw sercowy szyjny dolny', [(18.4, -84.5, 1345), (15.4, -89.6, 1326), (11.4, -93.4, 1304), SGL], od=(PW, U(1357)), r=(.7, .5), poziom=3, wlokna='w', s_='273', omin=False); O.prawa(q, [(-19.4, -84.5, 1345), (-15.4, -90, 1326), (-9.4, -94.4, 1304), SGL], od=(PW, U(1357)), omin=False)
q = O.nerw('splot sercowy', [(9.5, -97, 1293), SGL, (1, -103, 1281), (3, -108, 1274)], r=(.8, .6), poziom=2, strona='S', wlokna='wp', s_='281–282', omin=False, widok=[15, 5], uw='położenie orientacyjne: przebieg gałęzi w głębokiej części splotu nie jest w źródle opisany punkt po punkcie', pewnosc='średnia')
for P in ([SGL, (9, -103.5, 1284.5), (14.5, -107, 1284), SPG], [(1, -103, 1281), (8, -106, 1280.5), (14.5, -107, 1284)], [SPG, (24, -112, 1277), (30, -118, 1268)], [SGL, (-3, -99.5, 1284), (-10, -99, 1279)], [(14.5, -107, 1284), (12, -110.5, 1275), (14, -115, 1266)]): O._krzywa(q, P, .65, [], [], [], False, None, None, str_='S')
if __name__ == '__main__': O.zapisz()
