"""T8 – wspólne kształty i pędzle (klatka-przod, pachwina). Fakty: Bochenek t. V, s. 310–312, 414–423."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T5_wspolne import *
from _T7_wspolne import gabka, zniknij, start, przeciecie, rurka, wachlarz, GABKA, PRZEKROJ_M, OTRZ
TLUSZCZ2 = ('#c9a869', '#efdcab', '#fbf0d2', '#957542')
SKORA3 = ('#d2a98c', '#f0d3bd', '#fcebdd', '#94694c')
POWIEZ = ('#b3a68c', '#e9e0cc', '#fffcf2', '#8a7c60')
ROZC = ('#a88c74', '#e3ccb6', '#faeee0', '#8a6c54')          # rozcięgno

def odb(q): return [(-x, y) for x, y in q]                # druga strona ciała

def smugi(g, kat, n, dl, seed=2, gest=None):
    """Włókna o stałym kierunku (stopnie na tablicy) rozsiane po kształcie g."""
    rnd = random.Random(seed); x0, y0, x1, y1 = g.bounds; c, s = math.cos(math.radians(kat)), math.sin(math.radians(kat)); w = []
    for _ in range(n):
        x, y, l = rnd.uniform(x0, x1), rnd.uniform(y0, y1), dl*rnd.uniform(.5, 1.2); w.append([(x-c*l/2, y-s*l/2), (x, y), (x+c*l/2, y+s*l/2)])
    return w
