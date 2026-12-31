"""Wspólny układ rdzenia, kanału i worka oponowego: środek, wymiary i poziomy (mm). Rdzeń ma ten sam kształt, co w całej postaci (RDZEN z _wspolne.py); segmenty – tabela `neuromery` ze scen (położenie względem trzonów: t. IV, s. 66–67)."""
import json, sys; from pathlib import Path
import numpy as np; from scipy.interpolate import PchipInterpolator as PC
sys.path.insert(0, str(Path(__file__).resolve().parents[2]/'narzedzia')); sys.path.insert(0, str(Path(__file__).resolve().parent))
from _wspolne import RDZEN, OTWOR, NR, POZIOMY
_R = np.array(RDZEN, float)[::-1]; ZD, ZG = 1034., 1474.
x0 = lambda z: np.full(np.shape(z), -.65)                                 # linia pośrodkowa: ta sama, wokół której silnik odbija prawą stronę
_K = np.array([(784, -12, 3, 2), (806, -1.5, 3, 2), (822, -2, 4.2, 2.6), (832, -3, 5.2, 3.1), (844, -3.6, 6.4, 3.7), (856, -5.6, 7.8, 4.2), (868, -12.5, 9.4, 4.7), (880, -22.5, 11, 5.2), (892, -32, 12.4, 5.8), (905, -42, 13.5, 7), (914, -47.5, 14, 8), (930, -55, 14, 9), (950, -61, 13.5, 9), (975, -68, 12, 9), (1010, -72, 11, 9), (1032, -71.6, 10.8, 9)])          # kanał kręgowy poniżej rdzenia i krzyżowy: z, y środka, półosie x i y
_ys = PC(np.r_[_K[:, 0], _R[1:, 0]], np.r_[_K[:, 1], _R[1:, 1]])
def ys(z):
    """środek rdzenia, a niżej kanału (y)"""
    return _ys(np.clip(z, 784, 1482))
_a, _b = PC(_R[:, 0], _R[:, 2]), PC(_R[:, 0], _R[:, 3])
def ab(z): z = np.clip(z, 1034, 1470); return _a(z), _b(z)
SEG = [(q['neuromer'], float(q['z'])) for o in json.loads((Path(__file__).resolve().parents[1]/'sceny_rdzen.json').read_text())['okolice3d'] if o['id'] == 'o-rdzen-kregowy' for q in o['neuromery']]
_z = np.array([z for _, z in SEG]); GRAN = np.r_[1478., (_z[:-1]+_z[1:])/2, 1040.]                       # granice segmentów: w połowie między środkami; góra – granica z rdzeniem przedłużonym
ZS = dict(SEG); ZAK = {p: (GRAN[i], GRAN[i+1]) for i, (p, _) in enumerate(SEG)}                            # segment → (góra, dół)
def rama(z):
    """styczna i kierunek tylny rdzenia na wysokości z: przekroje są prostopadłe do osi"""
    z = np.atleast_1d(np.asarray(z, float)); d = (ys(z+1)-ys(z-1))/2; t = np.c_[np.zeros(len(z)), d, np.ones(len(z))]; t /= np.linalg.norm(t, axis=1)[:, None]; e = np.c_[np.zeros(len(z)), t[:, 2], -t[:, 1]]; return t, e
def P(z, u, v):
    """punkt przekroju: z – wysokość na osi, u – mm w lewo od linii pośrodkowej, v – mm ku tyłowi od osi"""
    z, u, v = np.broadcast_arrays(*(np.asarray(q, float) for q in (z, u, v))); s = z.shape; z, u, v = z.ravel(), u.ravel(), v.ravel(); _, e = rama(z); return (np.c_[x0(z)+u, ys(z), z]+e*v[:, None]).reshape(*s, 3)
# worek opony twardej: z, przesunięcie środka ku tyłowi, półosie; koniec na wysokości S2 (t. IV, s. 450: II lub III kręg krzyżowy)
WOREK = np.array([(1482, 0, 10.5, 8), (1470, .5, 10.2, 7.6), (1450, 1, 9.6, 7), (1405, .8, 9.9, 7), (1370, 1, 9.2, 6.8), (1330, 1, 7.7, 6.5), (1300, 1.2, 6.9, 6.4), (1250, 1.2, 6.8, 6.3), (1200, 1.4, 7.3, 6.4), (1150, 1.5, 7.6, 6.4), (1100, 1.8, 8.6, 6.8), (1060, 1.4, 9, 7), (1030, .8, 8.8, 7), (990, .4, 8.4, 6.9), (960, .6, 8.7, 6.8), (930, .4, 8.4, 6.2), (905, .2, 7.2, 5), (890, 0, 5.4, 4), (880, 0, 3.4, 2.7), (873, 0, 1.6, 1.4), (870, 0, .7, .7)])[::-1]
_w = [PC(WOREK[:, 0], WOREK[:, k]) for k in (1, 2, 3)]; ZW = 870.
def worek(z): z = np.clip(z, ZW, 1482); return tuple(f(z) for f in _w)
KREGI = [f'c{i}' for i in range(1, 8)]+[f'th{i}' for i in range(1, 13)]+[f'l{i}' for i in range(1, 6)]
