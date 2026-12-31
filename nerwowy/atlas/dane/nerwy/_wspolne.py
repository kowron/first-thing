"""Wspólne dla okolic: poziomy rdzeniowe i otwory, którymi nerwy opuszczają kanał kręgowy (lewa strona, mm; wyznaczone z siatek kręgów)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2]/'narzedzia'))
POZIOMY = [f'C{i}' for i in range(1, 9)]+[f'Th{i}' for i in range(1, 13)]+[f'L{i}' for i in range(1, 6)]+[f'S{i}' for i in range(1, 6)]+['Co']
NR = {p: i+1 for i, p in enumerate(POZIOMY)}                       # C1 = 1 … Co = 31 (pole cz)
# środek otworu międzykręgowego (krzyżowego przedniego); C1 – nad łukiem tylnym kręgu szczytowego, S5 i Co – przy dolnym brzegu kości krzyżowej
OTWOR = dict(C1=(16, -55, 1478), C2=(14, -61, 1465), C3=(14.5, -69.5, 1444.5), C4=(14, -72, 1429.5), C5=(14, -75, 1416), C6=(14, -76, 1400), C7=(14.5, -74.5, 1386), C8=(14, -70, 1372.5),
             Th1=(14, -65, 1356), Th2=(14, -55.5, 1340), Th3=(13, -47, 1322), Th4=(12.5, -37, 1299), Th5=(12.5, -31.5, 1271), Th6=(13, -28, 1243), Th7=(13.5, -28, 1214), Th8=(14, -31.5, 1186), Th9=(14, -35, 1160), Th10=(14, -42, 1130), Th11=(14, -53, 1099), Th12=(13, -62, 1068),
             L1=(14, -71.5, 1039), L2=(15, -75, 1010), L3=(16, -73, 982), L4=(17, -64.5, 953), L5=(19, -56, 926), S1=(20, -43, 885), S2=(18, -25, 871), S3=(17, -15.5, 858), S4=(15, -12, 838), S5=(11, -9, 821), Co=(8, -5, 804))
# wysokość odcinka rdzenia, od którego odchodzą korzenie; L1–Co jak tabela `neuromery` w sceny_rdzen.json: L1–S3 przy trzonach Th11–Th12, S4–Co przy L1 (t. IV, s. 66–67)
ODCINEK = dict(zip(POZIOMY, (1474, 1461, 1447, 1433, 1420, 1406, 1392, 1378, 1364, 1347, 1329, 1311, 1292, 1273, 1254, 1234, 1213, 1192, 1170, 1148, 1127, 1117, 1108, 1100, 1093, 1087, 1081, 1075, 1067, 1057, 1047)))
# kierunek, w którym nerw wychodzi z otworu ku gałęzi brzusznej (w bok, do przodu, w dół)
WYJSCIE = {**{p: (.80, -.42, -.42) for p in POZIOMY[:4]}, **{p: (.70, -.48, -.52) for p in POZIOMY[4:8]}, 'C8': (.74, -.55, -.38), 'Th1': (.72, -.66, -.2), **{p: (.88, .12, -.3) for p in POZIOMY[9:20]}, **{p: (.62, -.2, -.75) for p in POZIOMY[20:25]}, **{p: (.45, -.62, -.64) for p in POZIOMY[25:]}}
# rdzeń kręgowy: wysokość, środek w kanale (y), połowa szerokości, połowa grubości (t. IV, s. 58–59: zgrubienie szyjne 13–14 × 9–10 mm na C5–C6, odcinek piersiowy do 10 mm, zgrubienie lędźwiowe 10–12 × 7–10 mm na Th12, koniec na L1/L2)
RDZEN = [(1470, -58.4, 5.9, 4.9), (1461, -60.2, 5.4, 4.45), (1450, -62.4, 5.5, 4.4), (1436, -65.1, 6.1, 4.55), (1420, -68.0, 6.6, 4.7), (1405, -69.2, 6.75, 4.7), (1390, -68.1, 6.45, 4.6), (1376, -64.4, 5.9, 4.4), (1362, -60.3, 5.25, 4.2), (1345, -55.6, 4.75, 4.05), (1322, -46.8, 4.55, 3.95), (1300, -38.7, 4.5, 3.9), (1275, -32.9, 4.45, 3.85), (1250, -30.6, 4.4, 3.8), (1225, -29.9, 4.4, 3.8), (1200, -31.0, 4.45, 3.8), (1175, -34.2, 4.6, 3.85),
         (1150, -38.6, 4.85, 3.95), (1125, -45.4, 5.2, 4.1), (1103, -51.4, 5.55, 4.25), (1085, -56.6, 5.65, 4.25), (1070, -61.2, 5.2, 4.0), (1057, -65.2, 4.2, 3.45), (1047, -68.4, 2.8, 2.5), (1039, -70.6, 1.4, 1.35), (1034, -71.6, .55, .55)]
