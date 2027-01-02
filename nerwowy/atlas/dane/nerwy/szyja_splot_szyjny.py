"""Szyja – splot szyjny, nerw dodatkowy i kark (t. V, s. 18–36, 238–239)."""
from _wspolne import *
from nerwy import *
O = Okolica('szyja_splot_szyjny', 'Szyja – splot szyjny, nerw dodatkowy i kark', widok=dict(kr='Szyja i kark', cel=(26, -84, 1412), szer=210, wys=215, az=62, el=4, bok='L'), tlo=dict(mozg=.16, twarz=.2))
SPL = dict(splot='splot-szyjny'); K = 'gałąź brzuszna nerwu rdzeniowego'; PN = 'pień nerwu rdzeniowego'
# ——— gałęzie brzuszne C1–C4 i pętle splotu (s. 23–26): przed mięśniami pochyłym środkowym i dźwigaczem łopatki ———
P1, P2, P3, P4 = (32.5, -77.5, 1463), (33, -77, 1452), (34, -79, 1437), (33.5, -81.5, 1423)
# ——— gałęzie skórne: wychodzą spod tylnego brzegu m. mostkowo-obojczykowo-sutkowego (s. 26–29) ———
M = O.z_modelu
from _obwod import przeprowadz
# ——— pętla szyjna (s. 30–32): gałąź górna odchodzi od łuku n. podjęzykowego ———
AN = (25.5, -108.5, 1384)
for p, P, r in (('C1', [(25, -58, 1477), (31.5, -65, 1474), (33, -73, 1469), P1], 1.05), ('C2', [(22, -65.5, 1461), (29, -73, 1456), P2], 1.35), ('C3', [(23, -74, 1441), (30, -78, 1438.5), P3], 1.45), ('C4', [(22.5, -76.5, 1426), (29, -80.5, 1424), P4], 1.5)):
    O.nerw(K, P, od=(PN, 1., NR[p]), r=(r, r*.95), cz=NR[p], ozn=p, skr=p, seg=p, wlokna='rcw', poziom=2, nazwa=f'gałąź brzuszna {p} – korzeń splotu szyjnego', s_='23–26, 36', w_kosci=[(0, .5)] if p == 'C1' else [], **SPL)
PS = 'pętle splotu szyjnego'
for nr, (a, b, p, r) in enumerate((('C1', 'C2', (35.5, -78.5, 1457.5), 1.05), ('C2', 'C3', (37.5, -78.5, 1444.5), 1.15), ('C3', 'C4', (38, -81, 1430), 1.2)), 1):
    O.nerw(PS, [p], od=(K, 1., NR[a]), do=(K, 1., NR[b]), r=r, cz=nr, ozn=f'{a}–{b}', skr=f'pętla {a}–{b}', nazwa=f'pętla splotu szyjnego {a}–{b}', poziom=2, seg=f'{a}–{b}', s_='23–26', wlokna='rcw', styk='proste', styk_do='proste', omin=False, **SPL)
O.nerw('gałąź łącząca splotu szyjnego ze splotem ramiennym', [(34.5, -83.5, 1411), (36, -86, 1396)], od=(K, 1., 4), do=(K, .75, 5), r=.8, poziom=3, seg='C4–C5', s_='26, 36', wlokna='rcw', styk='proste', skr='C4–C5', la='~ramus communicans ad plexum brachialem', omin=False, **SPL)
M('nerw potyliczny mniejszy', ['Left lesser occipital nerve'], start=(31, -67, 1451), od=(PS, None, 2), r=(.95, .4), poziom=3, wlokna='c', seg='C2–C3', s_='28', widok=[120, 5], **SPL, omin=True)
M('nerw uszny wielki', ['Trunk of left great auricular nerve'], start=(33, -75, 1428), koniec=(47, -103, 1459), od=(PS, None, 3), r=(1.2, .55), poziom=2, wlokna='c', seg='C3', s_='28', widok=[85, 5], **SPL)
M('nerw poprzeczny szyi', ['Left transverse cervical nerve'], start=(34, -75, 1427), od=(PS, None, 3), r=(.95, .4), poziom=3, wlokna='c', seg='C3', s_='28–29', widok=[60, 5], **SPL)
M('nerwy nadobojczykowe', ['Left supraclavicular nerve'], start=(32, -80, 1422), od=(K, 1., 4), r=(1.15, .45), poziom=2, wlokna='c', seg='C3–C4', s_='29', widok=[50, 10], **SPL)
# ——— gałęzie grzbietowe do głowy (s. 20–21) ———
O.nerw('nerw podpotyliczny', [(19, -50, 1481.5), (20.5, -43, 1479), (19, -36, 1474)], od=(PN, .7, 1), r=(1., .5), poziom=3, seg='C1', s_='20–21', wlokna='r', miesnie=['prosty-tylny-wiekszy-glowy', 'prosty-tylny-mniejszy-glowy', 'skosny-gorny-glowy', 'skosny-dolny-glowy', 'polkolcowy-glowy'], widok=[165, 5], omin=False)
O.nerw('nerw potyliczny większy', [(21, -53, 1459), (23.5, -44, 1455.5), (18, -36, 1462), (14, -29.5, 1476), (15, -20, 1493), (20, -5, 1509), na('skora', (24, 12, 1535), -3), na('skora', (27, 12, 1565), -3), na('skora', (28, -4, 1597), -3)], od=(PN, .7, 2), r=(1.35, .5), poziom=2, seg='C2', s_='21', wlokna='rc', miesnie=['skosny-dolny-glowy', 'polkolcowy-glowy', 'platowaty-glowy'], widok=[170, 5])
O.nerw('gałąź górna pętli szyjnej', [(24, -106.5, 1441), (25.5, -106.5, 1425), (25.3, -108, 1405), AN], od=('nerw podjęzykowy', None), r=(.8, .7), poziom=3, seg='C1–C2', s_='30–31', wlokna='r', miesnie=['lopatkowo-gnykowy', 'mostkowo-gnykowy', 'mostkowo-tarczowy'], widok=[60, 0], **SPL)
O.nerw('gałąź dolna pętli szyjnej', [(37, -88, 1425), (37, -99, 1408), (33, -107.5, 1392), AN], od=(PS, None, 3), do=('gałąź górna pętli szyjnej', 1.), r=(.8, .7), poziom=3, seg='C2–C3', s_='31–32', wlokna='r', miesnie=['lopatkowo-gnykowy', 'mostkowo-gnykowy', 'mostkowo-tarczowy'], widok=[60, 0], **SPL)
# ——— n. dodatkowy (s. 238–239) ———
przeprowadz(M('nerw dodatkowy', ['Trunk of left accessory nerve'], start=(6, -63, 1484), koniec=(49, -59, 1370), r=(1.05, .65), poziom=2, wlokna='r', seg='XI', s_='238–239', miesnie=['mostkowo-obojczykowo-sutkowy', 'czworoboczny-zstepujaca', 'czworoboczny-poprzeczna', 'czworoboczny-wstepujaca'], widok=[95, 5], skr='n. dodatkowy (XI)'), 'nerw-dodatkowy', 1480)
O.nerw('pętla szyjna', [(26.5, -109.5, 1379), (30, -109, 1382)], od=('gałąź górna pętli szyjnej', .82), do=('gałąź dolna pętli szyjnej', .8), r=(.75, .7), poziom=2, seg='C1–C3', s_='30–32', wlokna='r', miesnie=['lopatkowo-gnykowy', 'mostkowo-gnykowy', 'mostkowo-tarczowy'], widok=[60, 0], omin=False, **SPL)
# ——— gałęzie krótkie do mięśni głębokich szyi (s. 30): odchodzą od gałęzi brzusznych, zanim te połączą się w pętle ———
q = O.nerw('gałęzie krótkie splotu szyjnego', [(24, -72, 1458), (18, -80, 1456)], od=(K, .55, NR['C2']), r=(.6, .4), poziom=3, seg='C1–C4', s_='30', wlokna='r', miesnie=['prosty-przedni-glowy', 'prosty-boczny-glowy', 'dlugi-glowy', 'dlugi-szyi', 'dzwigacz-lopatki', 'pochyly-przedni', 'pochyly-srodkowy', 'pochyly-tylny'], widok=[40, 0], **SPL)
O.odnoga(q, [(26, -72, 1476), (19, -80, 1481)], od=(K, .5, NR['C1']), r=(.5, .35)); O.odnoga(q, [(24, -82, 1438), (16, -88, 1434)], od=(K, .6, NR['C3']), r=(.55, .35)); O.odnoga(q, [(34, -70, 1436), (38, -60, 1428)], od=(K, .75, NR['C3']), r=(.6, .4)); O.odnoga(q, [(31, -76, 1420), (33, -72, 1410)], od=(K, .8, NR['C4']), r=(.6, .4))
# ——— n. potyliczny trzeci i splot szyjny tylny (s. 21) ———
O.nerw('nerw potyliczny trzeci', [(24.5, -58, 1441), (25, -47, 1441), (18, -37, 1447), (11, -29, 1459), (9, -18, 1475), na('skora', (10, 2, 1492), -3), na('skora', (12, 14, 1512), -3), na('skora', (14, 22, 1530), -3)], od=(PN, .7, NR['C3']), r=(.95, .4), poziom=3, seg='C3', s_='21', wlokna='rc', widok=[170, 4])
q = O.nerw('splot szyjny tylny', [(26, -40, 1469)], od=('nerw podpotyliczny', .55), do=('nerw potyliczny większy', .17), r=(.45, .4), poziom=4, seg='C1–C3', s_='21', wlokna='rc', styk='proste', styk_do='proste', omin=False, widok=[165, 5])
O.odnoga(q, [(26.5, -42, 1449)], od=('nerw potyliczny większy', .12), do=('nerw potyliczny trzeci', .28), r=(.45, .4), styk='proste', styk_do='proste', omin=False)
O.miejsce('trójkąt podpotyliczny', (21, -36, 1474), prom=9, poziom=4, od='nerw podpotyliczny', s_='21', widok=[165, 5])
if __name__ == '__main__': O.zapisz()
