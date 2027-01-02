"""Miednica i krocze – nerw sromowy, splot podbrzuszny dolny (t. V, s. 120, 142–146, 290–294)."""
from _wspolne import *
from nerwy import *
O = Okolica('miednica_i_krocze', 'Miednica i krocze – nerw sromowy, splot podbrzuszny dolny', widok=dict(kr='Miednica i krocze', cel=(22, -55, 835), szer=230, wys=205, az=34, el=-6), tlo=dict(kosc=.28, kregoslup=.5, kosci_reki='brak'))
K, PN = 'gałąź brzuszna nerwu rdzeniowego', 'pień nerwu rdzeniowego'
LE, KR = dict(splot='splot-ledzwiowy'), dict(splot='splot-krzyzowy')
PSO, BIO, GR = 'ledzwiowy-wiekszy', 'biodrowy', 'gruszkowaty'
skora = lambda p, g=3.: na('skora', p, -g)
SR = (42, -36.5, 834)
q = O.nerw('nerwy skórne dolne pośladków', [(78, -25, 752), skora((76, -9, 728)), skora((82, 2, 752)), skora((88, 6, 786))], od=('nerw skórny tylny uda', .2), r=(.7, .35), poziom=3, s_='120', wlokna='c', seg='S1–S3', skora=['posladek-dolny'], **KR); O.odnoga(q, [(70, -24, 748), skora((56, -8, 724)), skora((52, 4, 744)), skora((52, 12, 776))], od=('nerw skórny tylny uda', .21), r=(.65, .35))
O.nerw('gałęzie kroczowe', [(66, -28, 742), (52, -33, 737), (38, -42, 740), (26, -55, 744), (18, -68, 746)], od=('nerw skórny tylny uda', .235), r=(.65, .35), poziom=3, s_='120', wlokna='c', seg='S1–S3', **KR)
# ——— n. sromowy (s. 142–145): dokoła kolca kulszowego i z powrotem do miednicy, w kanale sromowym na guzie kulszowym ———
q = O.nerw('nerw sromowy', [SR, (43.2, -33.5, 827), (44.2, -31, 818), (42.6, -33.5, 808), (39.5, -39, 799), (37, -46.5, 791), (34, -56, 783.5)], od=[(K, 1., 29)], r=(1.45, 1.25), poziom=2, seg='S2–S4', s_='142–145', wlokna='rcp', miesnie=['zwieracz-odbytu', 'miesnie-krocza', 'guziczny', 'biodrowo-guziczny', 'lonowo-guziczny'], widok=[165, -5], **KR)
O.odnoga(q, [na(GR, (43, -40, 843), 1.4), przesun(SR, gora=3, bok=.5)], od=(K, .78, 28), do='nerw sromowy', r=.95); O.odnoga(q, [na(GR, (41, -42.5, 847), 1.6), na(GR, (43.5, -39.5, 841), 1.2), przesun(SR, gora=1.5, bok=.8)], od=(K, .6, 27), do='nerw sromowy', r=.8)
q = O.nerw('nerwy odbytnicze dolne', [przesun(naczynie('t-odbytnicza-dolna', .35, 1), dol=1.5), przesun(naczynie('t-odbytnicza-dolna', .7, 1), dol=1.5), naczynie('t-odbytnicza-dolna', .97, 1, dol=1.5)], od=('nerw sromowy', .6), r=(.75, .35), poziom=3, s_='145', wlokna='rc', miesnie=['zwieracz-odbytu'], omin=False, **KR); O.odnoga(q, [*wzdluz('t-odbytnicza-dolna', .35, .97, 3, cz=2, dol=1.5)], od=('nerw sromowy', .68), r=(.65, .35), omin=False); O.odnoga(q, [*wzdluz('t-odbytnicza-dolna', .35, .97, 3, cz=3, dol=1.5)], od=('nerw sromowy', .75), r=(.6, .35), omin=False)
q = O.nerw('nerwy kroczowe', [(29.5, -66, 773), *wzdluz('t-kroczowa', .35, .97, 4, dol=1.8, bok=.8)], od=('nerw sromowy', 1.), r=(1., .5), poziom=3, s_='145', wlokna='rc', miesnie=['miesnie-krocza'], omin=False, **KR); O.odnoga(q, [*wzdluz('t-kroczowa', .3, .9, 3, cz=1, dol=1.5)], od=.45, r=(.5, .3), omin=False)
O.nerw('nerwy mosznowe tylne', [*wzdluz('t-kroczowa', .2, .97, 4, cz=3, bok=1.4, tyl=1)], od=('nerwy kroczowe', 1.), r=(.5, .3), poziom=3, s_='145', wlokna='c', omin=False, **KR)
O.nerw('nerw grzbietowy prącia', [*wzdluz('t-sromowa-wewnetrzna', .72, .95, 3, bok=2.2, gora=.6), *wzdluz('t-grzbietowa-pracia', .12, .98, 7, bok=2.6)], od=('nerw sromowy', 1.), r=(.95, .45), poziom=3, s_='145', wlokna='rc', omin=False, **KR)
# ——— splot guziczny (s. 145–146) ———
O.nerw('splot guziczny', [(15, -16.5, 803), (13.5, -17.5, 795)], od=[(K, 1., 30), (K, 1., 31)], r=(.6, .5), poziom=3, seg='S4–Co', s_='117, 145', wlokna='rc', omin=False, **KR)
q = O.nerw('nerwy odbytowo-guziczne', [(10, -15, 786), (6.5, -11, 779), skora((4, -4, 770), 2.5)], od=('splot guziczny', 1.), r=(.42, .3), poziom=4, s_='146', wlokna='c', omin=False, **KR); O.odnoga(q, [(12, -10, 787), skora((10, 2, 778), 2.5)], od=('splot guziczny', .8), r=(.4, .3), omin=False)
K, PN, NM, PW = 'gałąź brzuszna nerwu rdzeniowego', 'pień nerwu rdzeniowego', 'nerwy międzyżebrowe', 'pień współczulny'
U = lambda z: O.u(PW, z=z)
ZTH = {2: 1342, 3: 1326, 4: 1305, 5: 1280, 6: 1254, 7: 1229, 8: 1203, 9: 1175, 10: 1146, 11: 1113, 12: 1083}; ZL = {1: 1046, 2: 1013, 3: 979, 4: 938}; ZS = {1: 878, 2: 860, 3: 842, 4: 824}
O.nerw('nerwy podbrzuszne', [(1.6, -93, 899), (8, -84.5, 886), (17, -74.5, 872), (25, -64, 858), (29.5, -55, 846)], r=(1.15, 1.1), poziom=2, wlokna='wp', s_='290', omin=False, widok=[20, 10])
q = O.nerw('splot podbrzuszny dolny', [(29.5, -55, 846), (31.2, -62, 834), (31.4, -74, 823), (29, -87, 815)], r=(1., .55), poziom=2, wlokna='wp', s_='292', omin=False, widok=[60, 5])
for P in ([(29.5, -55, 846), (31.6, -52.5, 832), (31.6, -62, 818), (30.5, -75, 810)], [(31.6, -52.5, 832), (31.4, -58.5, 834), (31.2, -62, 834), (32, -67, 826), (31.6, -62, 818)], [(31.4, -74, 823), (31.4, -70, 815), (30.5, -75, 810), (28.5, -88, 803)], [(31.6, -52.5, 832), (30.4, -44, 822), (27, -37, 812)]): O._krzywa(q, P, .7, [], [], [], False, None, None)
for i, (p, u, Y) in enumerate((('S2', .45, (30.6, -57, 841)), ('S3', .4, (31.6, -53, 833)), ('S4', .4, (31.2, -48, 827))), 2):
    X = na_osi(O.krzywa_(K, NR[p])[0], u); O.nerw('nerwy trzewne miedniczne', [sr(X, Y)+np.array([1.5, 0, -1]), Y], od=(K, u, NR[p]), r=(.75, .6), cz=i, ozn=p, seg=p, poziom=2, wlokna='p', s_='291–292', nazwa=f'nerw trzewny miedniczny ({p})', omin=False, widok=[60, 5])
for i in (2, 3): X = na_osi(O.krzywa_(PW)[0], U(ZS[i])); Y = (30, -51, 841-(i-2)*7); O.nerw('nerwy trzewne krzyżowe', [sr(X, Y)+np.array([-1, -3, 0]), Y], od=(PW, U(ZS[i])), r=(.55, .45), cz=i, poziom=2, wlokna='w', s_='291', nazwa=f'nerw trzewny krzyżowy ({i})', omin=False)
O.pole('posladek-dolny', [((52, 18, 790), (100, 14, 790), 44)], obok=['udo-tylne', 'udo-boczne'], s_='120')
if __name__ == '__main__': O.zapisz()
