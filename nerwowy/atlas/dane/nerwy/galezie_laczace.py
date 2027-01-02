"""Gałęzie łączące pnia współczulnego z nerwami rdzeniowymi (Bochenek, t. V, s. 256–259): białe i szare Th1–L2, w pozostałych odcinkach tylko szare."""
from _wspolne import *
from nerwy import *
O = Okolica('galezie_laczace', 'Gałęzie łączące pnia współczulnego', scena='o-tulow')
K, PN, NM, PW = 'gałąź brzuszna nerwu rdzeniowego', 'pień nerwu rdzeniowego', 'nerwy międzyżebrowe', 'pień współczulny'
U = lambda z: O.u(PW, z=z)
ZTH = {2: 1342, 3: 1326, 4: 1305, 5: 1280, 6: 1254, 7: 1229, 8: 1203, 9: 1175, 10: 1146, 11: 1113, 12: 1083}; ZL = {1: 1046, 2: 1013, 3: 979, 4: 938}; ZS = {1: 878, 2: 860, 3: 842, 4: 824}
for p, z in {'C1': 1480, 'C2': 1470, 'C3': 1462, 'C4': 1456, 'C5': 1399, 'C6': 1395, 'C7': 1383, 'C8': 1364, 'Th1': 1357, **{f'Th{i}': z for i, z in ZTH.items()}, **{f'L{i}': z for i, z in ZL.items()}, 'L5': 938, **{f'S{i}': z for i, z in ZS.items()}}.items():
    n = NR[p]; X = na_osi(O.krzywa_(PW)[0], U(z)); rod = NM if p[:2] == 'Th' and p not in ('Th1', 'Th12') else 'nerw podżebrowy' if p == 'Th12' else K; ci = int(p[2:]) if rod == NM else None if p == 'Th12' else n
    uu = .5 if p in ('C1', 'C2', 'C3', 'C4') else .3 if p in ('C5', 'C6', 'C7', 'C8') else .12 if rod == K else .02; Y = na_osi(O.krzywa_(rod, ci)[0], uu); s1 = sr(X, Y)+np.array([1.2, 1.5, -.5])
    O.nerw('gałęzie łączące szare', [s1, X], od=(rod, uu, ci), r=.5, cz=n, ozn=p, seg=p, poziom=3, wlokna='w', s_='259', nazwa=f'gałąź łącząca szara {p}', omin=False, do=(PW, U(z)), styk='proste', styk_do='proste')
    if 9 <= n <= 22: Y2 = na_osi(O.krzywa_(rod, ci)[0], uu+(.03 if rod != K else .12)); X2 = na_osi(O.krzywa_(PW)[0], U(z-3)); O.nerw('gałęzie łączące białe', [sr(X2, Y2)+np.array([2.2, 1, -2.5]), X2], od=(rod, uu+(.03 if rod != K else .12), ci), r=.5, cz=n, ozn=p, seg=p, poziom=3, wlokna='w', s_='256, 258', nazwa=f'gałąź łącząca biała {p}', omin=False, do=(PW, U(z-3)), styk='proste', styk_do='proste')
if __name__ == '__main__': O.zapisz()
