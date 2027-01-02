"""Zlecenie Z2: żyły szyi i głowy – wspólne narzędzia. Fakty: Bochenek t. V, s. 465, 473, 475–487, 491–493."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
import _T2_wspolne as t2

class ZTab(t2.Tab):
    """Jak Tab, a do tego ujście dopływu z bliższej warstwy nie wystaje poza oś żyły, do której uchodzi (bez ciemnych „paznokci” po drugiej stronie)."""
    def naczynie(self, id_, *a, **k):
        cz = super().naczynie(id_, *a, **k)
        for kl, konc in (('od', 0), ('do', -1)):
            if kl in cz and cz[kl][0]['tlo'] and not cz['tlo'] and cz.get('kon') != 'siec':      # do bladej żyły: urwij równo na jej brzegu
                rod, sz = cz[kl]; w = float(max(cz['r'][0 if konc == 0 else -1], 2))*3+20; g = Tablica._obrys(self, rod, max(0, sz-w), min(rod['s'][-1], sz+w), .96)
                cz['czyst'] = g if cz.get('czyst') is None else unary_union([cz['czyst'], g]); continue
            if kl not in cz or cz[kl][0]['z'] >= cz['z'] or cz.get('kon') == 'siec': continue
            rod, s = cz[kl]; i = min(range(len(rod['s'])), key=lambda j: abs(rod['s'][j]-s)); p, q = rod['c'][max(0, i-4)], rod['c'][min(len(rod['c'])-1, i+4)]
            l = math.dist(p, q) or 1; tx, ty = (q[0]-p[0])/l, (q[1]-p[1])/l; e = rod['c'][i]; R = float(rod['r'][i])
            c = cz['c'] if konc == 0 else cz['c'][::-1]; b = next((v for v in c if math.dist(v, e) > R), c[-1])
            zn = 1 if (b[0]-e[0])*-ty+(b[1]-e[1])*tx < 0 else -1; nx, ny = -ty*zn, tx*zn; w = float(max(cz['r'][0 if konc == 0 else -1], 2))*2+14
            pol = Polygon([(e[0]+tx*x*w+nx*y, e[1]+ty*x*w+ny*y) for x, y in ((-1, 0), (1, 0), (1, R*2+w), (-1, R*2+w))])
            if kl == 'do': pol = unary_union([pol, Tablica._obrys(self, rod, max(0, s-w), min(rod['s'][-1], s+w), .80, .17)])
            cz['czyst'] = pol if cz.get('czyst') is None else unary_union([cz['czyst'], pol])
        return cz

def otworz(tablica):
    """Warstwa żył z gładkim ujściem przy różnym z."""
    Z = zyly(tablica); Z.__class__ = ZTab; return Z

def os_splotu(sp, p):
    """Punkt osi splotu najbliższy p – tam przyłącza się dopływ (ścieżka przepływu liczy się po osi)."""
    return min(sp['c'], key=lambda q: math.dist(q, p))
