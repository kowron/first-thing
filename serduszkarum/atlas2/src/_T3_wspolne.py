"""Zlecenie T3: wspólne narzędzia (szczekowa, jama-nosowa, ucho). Geometria głowy z boku: _T2_wspolne.py (hd = przechylenie głowy)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T2_wspolne import *
GABKA = ('#b98f63', '#e7cfa0', '#f6e6c4', '#94703f')        # przekrój kości (istota gąbczasta)
SLUZ = ('#b0625c', '#e0a096', '#f8d3c8', '#83403c')         # błona śluzowa
SLUZC = ('#8c4a45', '#bd766d', '#dba096', '#6b3431')        # błona śluzowa w głębi
OPONA = ('#a79a92', '#ddd2c8', '#faf5ee', '#7d6c62')        # opona twarda
CIEM = ('#7a3d39', '#b9776b', '#e2ab9c', '#592724')         # mięsień w głębi
ZAB = ('#b9ae94', '#f3ecdc', '#fffef9', '#75674a')
KORZ = ('#b5975f', '#ecd9ac', '#fbf2d6', '#7e6335')         # korzeń zęba
FAT = ('#c7a45e', '#f0dba2', '#fdf4d3', '#a5854a')
NERW = 'nerw'
k_ = lambda pts, s_=.8: ksztalt(pts, s_)

def zanik(P, tlo0, g, rozm):
    """Miękko zdejmuje wszystko, co namalowane w obrębie g (wraca czyste tło tlo0 = P.im.copy() z początku)."""
    if P.sucho: return
    ok = P._okno(g, rozm*3); m = rozmyj(P.maska(g, ok), rozm*P.sk)[..., None]
    fr = P.im[ok[1]:ok[3], ok[0]:ok[2]]; fr[:] = fr*(1-m)+tlo0[ok[1]:ok[3], ok[0]:ok[2]]*m

def gabka(P, U, g, w=1.5, ziarno=5, faktura=3., cien=(3, 5, 5, .3), r=1.2):
    """Kość przecięta: cienka istota zbita na brzegu (w mm) i gąbczasta w środku. g w mm."""
    P.bryla(U.g(g), 'kosc', r=r*U.s, faktura=.2, ziarno=8, kontur=1.3, cien=cien)
    q = g.buffer(-w)
    if not q.is_empty: P.bryla(U.g(q), GABKA, r=5, wyp=.4, faktura=faktura, ziarno=ziarno, kontur=.9, konturop=.5)

def okno_kosci(P, U, g, w=1.6, dno=None, moc=.55, ziarno=4.4):
    """Okno wycięte w kości: jasna krawędź z gąbczastym przekrojem i cień w głąb. g = otwór (mm), w = grubość krawędzi."""
    rama = g.buffer(w).difference(g)
    P.bryla(U.g(g.buffer(w)), GABKA, r=3, wyp=.5, faktura=2.6, ziarno=ziarno, kontur=1.3)
    if dno: dno(P)
    # cień krawędzi na dnie
    if not P.sucho:
        G = U.g(g); ok = P._okno(G, 30); m = P.maska(G, ok); c = m*(1-rozmyj(P.maska(affinity.translate(G, 1.5*U.f*3, 2.2*U.f*3), ok), 4*U.f*P.sk))
        d = (np.clip(c, 0, 1)*moc)[..., None]; fr = P.im[ok[1]:ok[3], ok[0]:ok[2]]; fr[:] = fr*(1-d)+_hexa('#4a2d1c')*d
    return rama
from atlaslib import _hex as _hexa

class Tab3(Tab):
    """Jak Tab, ale z gałęzi o większym z wycina też jej obrys po PRZECIWNEJ stronie pnia (bez ciemnych „kleksów” na ścianie pnia)."""
    def naczynie(self, id_, *a, **k):
        cz = super().naczynie(id_, *a, **k)
        if 'od' in cz and cz.get('czyst') is not None:
            rod, s = cz['od']; w = float(cz['r'][0])*2.2+14; ii = [i for i, v in enumerate(rod['s']) if s-w <= v <= s+w]
            if len(ii) > 3:
                i0 = min(ii, key=lambda i: abs(rod['s'][i]-s)); R = float(rod['r'][i0])*1.5+2; seg = LineString([rod['c'][i] for i in ii])
                j = min(range(len(cz['s'])), key=lambda i: abs(cz['s'][i]-min(R*1.2, cz['s'][-1]))); q = Point(cz['c'][j])
                pl = [seg.buffer(z*R, single_sided=True) for z in (1, -1)]; da = min(pl, key=lambda g: -g.distance(q)+(-1 if not g.contains(q) else 1)*0)
                cz['czyst'] = unary_union([cz['czyst'], da])
        return cz
