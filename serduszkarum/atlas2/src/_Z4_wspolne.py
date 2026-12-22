"""Zlecenie Z4 (żyły serca, klatki i całości): gładkie ujścia (TabZ) + równo cięte końce grubych pni i przycinanie do zarysu."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z3_wspolne import *
class TabZ4(TabZ):
    def dodaj_czyst(self, cz, g):
        """Kształt wycinany z całego naczynia (także z jaśniejszej ściany i części zakrytej)."""
        for k in ('czyst', 'rdzen'): cz[k] = g if cz.get(k) is None else unary_union([cz[k], g])
        cz['zawsze'] = g if cz.get('zawsze') is None else unary_union([cz['zawsze'], g])
    def _obrys(self, cz, s0, s1, f=1., *a, **k):
        g = super()._obrys(cz, s0, s1, f, *a, **k); c = cz.get('zawsze')
        return g.difference(c) if f == .92 and c is not None and not g.is_empty else g
    def utnij(self, cz, *konce):
        """Koniec 'przeciety' równo ucięty płaszczyzną światła (bez zaokrąglonej czapki za otworem). konce: 0 = ujście, -1 = obwód."""
        c = cz['c']
        for j in konce:
            p, q = c[j], c[min(4, len(c)-1) if j == 0 else -min(5, len(c))]; r = float(cz['r'][j]); l = math.dist(p, q) or 1; ux, uy = (p[0]-q[0])/l, (p[1]-q[1])/l; nx, ny = -uy, ux
            pol = Polygon([(p[0]+ux*a*r+nx*b*r, p[1]+uy*a*r+ny*b*r) for a, b in ((0, -1.6), (2.4, -1.6), (2.4, 1.6), (0, 1.6))]); k = math.atan2(uy, ux)
            el = Polygon([(p[0]+math.cos(t/16*math.pi)*r*.50*math.cos(k)-math.sin(t/16*math.pi)*r*.97*math.sin(k), p[1]+math.cos(t/16*math.pi)*r*.50*math.sin(k)+math.sin(t/16*math.pi)*r*.97*math.cos(k)) for t in range(32)])
            self.dodaj_czyst(cz, pol.difference(el))
        return cz
    def wzarysie(self, cz, zarys, z=60):
        """Naczynie widać tylko wewnątrz zarysu (za brzeg narządu przechodzi na drugą stronę)."""
        self.dodaj_czyst(cz, LineString(cz['c']).buffer(z).difference(zarys)); return cz
def warstwa4(tablica, n=None):
    Z = zyly(tablica, n); Z.__class__ = TabZ4; return Z
def ukryj(out, *nazwy):
    """Napisy tła tablicy tętnic, które w warstwie żył mają własny podpis (klucz 'ukryj' w JSON: silnik ich nie powtarza)."""
    if not out: return
    out['ukryj'] = list(nazwy); json.dump(out, open('%s/tablice/%s.zyly.json' % (A, out['id']), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
