"""Pień współczulny ze zwojami (Bochenek, t. V, s. 250–258, 266–268, 278, 285, 290). Gałęzie łączące: plik galezie_laczace.py."""
from _wspolne import *
from nerwy import *
O = Okolica('uklad_autonomiczny', 'Układ autonomiczny – pień współczulny', widok=dict(kr='Układ autonomiczny', cel=(0, -85, 1150), szer=300, wys=800, az=20, el=2), tlo=dict(klatka=.16, kregoslup=.34, lopatka=.2, kosci_reki='brak', mozg='brak', twarz='brak'))
K, PN, NM, PW = 'gałąź brzuszna nerwu rdzeniowego', 'pień nerwu rdzeniowego', 'nerwy międzyżebrowe', 'pień współczulny'
kk = lambda x, y, z: na('kosc-krzyzowa', (x, y, z), 1.7)
U = lambda z: O.u(PW, z=z)
ZTH = {2: 1342, 3: 1326, 4: 1305, 5: 1280, 6: 1254, 7: 1229, 8: 1203, 9: 1175, 10: 1146, 11: 1113, 12: 1083}; ZL = {1: 1046, 2: 1013, 3: 979, 4: 938}; ZS = {1: 878, 2: 860, 3: 842, 4: 824}
# ——— pień współczulny (s. 256–258, 266, 278, 285, 290): przed m. długim głowy i szyi, na głowach żeber, z boku trzonów lędźwiowych, przyśrodkowo od otworów krzyżowych ———
q = O.nerw(PW, [(23.8, -93.6, 1487), (21.9, -94, 1476), (20.4, -92.8, 1462), (21.6, -93, 1447), (21, -93.6, 1430), (20.5, -93.6, 1412), (20, -92, 1397), (21.2, -89.8, 1383), (23.4, -84.8, 1371), (22, -80.6, 1358), (21, -75, 1344), (20.8, -66.5, 1330), (20.2, -59.5, 1307), (20.8, -51.5, 1282), (20.2, -48.6, 1255), (19.8, -45.2, 1230), (20.2, -47, 1204), (21.6, -53.2, 1176), (21.8, -58.6, 1147), (22.5, -62.6, 1114), (22.4, -70.5, 1083), (20.8, -85, 1062), (20.2, -97, 1042), (20, -104.5, 1018), (19.4, -107.5, 995), (20.2, -104.5, 970), (22.6, -98, 945), (23, -88.5, 922), (21.5, -76.5, 902),
     kk(17, -70, 887), kk(14.5, -52, 874), kk(13, -38, 861), kk(12, -30, 848), kk(10.5, -26, 835), kk(8.5, -24, 820), kk(6, -24, 806), (2.6, -21.5, 793), (.2, -23.5, 786)], r=(1.35, 1.25, 1.2, 1.25, .75), poziom=1, wlokna='w', s_='256–258', widok=[28, 2])
O.zwoj('zwój szyjny górny', PW, U(1472), 27, 2.6, poziom=2, wlokna='w', s_='258, 267', widok=[70, 0]); O.zwoj('zwój szyjny środkowy', PW, U(1397), 9, 2., poziom=2, wlokna='w', s_='258, 268', widok=[50, 0]); O.zwoj('zwój kręgowy', PW, U(1384), 6, 1.7, poziom=3, wlokna='w', s_='258, 268'); O.zwoj('zwój szyjno-piersiowy', PW, U(1358.5), 17, 3., poziom=2, wlokna='w', s_='258, 267', widok=[50, 0])
for i, z in ZTH.items(): O.zwoj('zwoje piersiowe', PW, U(z), 8.5, 2.05, poziom=2, wlokna='w', cz=i, s_='258, 278', nazwa=f'zwój piersiowy {i}', skr=f'zw. piersiowy {i}', seria=1)
for i, z in ZL.items(): O.zwoj('zwoje lędźwiowe', PW, U(z), 12, 2.2, poziom=2, wlokna='w', cz=i, s_='258, 285', nazwa=f'zwój lędźwiowy {i}', skr=f'zw. lędźwiowy {i}', seria=1)
for i, z in ZS.items(): O.zwoj('zwoje krzyżowe', PW, U(z), 8, 1.75, poziom=2, wlokna='w', cz=i, s_='258, 291', nazwa=f'zwój krzyżowy {i}', skr=f'zw. krzyżowy {i}', seria=1)
O.nerw('zwój nieparzysty', [(0, -22, 789), (0, -23.6, 786), (0, -24.8, 783)], r=[.7, 1.7, .7], poziom=2, strona='S', wlokna='w', s_='256, 290', omin=False, od=(PW, 1.))
if __name__ == '__main__': O.zapisz()
