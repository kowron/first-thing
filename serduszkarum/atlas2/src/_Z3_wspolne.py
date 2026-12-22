"""Wspólne dla żył zlecenia Z3: tablica z gładkim ujściem żyły leżącej bliżej patrzącego niż pień (bez „czapki” na pniu i bez kreski w ujściu)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
class TabZ(Tablica):
    """Obrys i odblask gałęzi są w ujściu wycięte światłem pnia; jej jaśniejsza ściana wchodzi w pień i przykrywa brzeg cięcia (zostawia tylko odblask pnia)."""
    def naczynie(self, id_, *a, **k):
        cz = super().naczynie(id_, *a, **k)
        if 'od' in cz and cz['od'][0]['z'] < cz['z'] and cz['kon'] != 'siec': self.zlej(cz, *cz['od'])
        return cz
    def zlej(self, cz, pien, s, w=None):
        w = w or float(cz['r'][0])*2+18; q = (max(0, s-w), min(pien['s'][-1], s+w))
        cz['czyst'] = Tablica._obrys(self, pien, *q, .80, .17); cz['rdzen'] = Tablica._obrys(self, pien, *q, .40, .42)
    def _obrys(self, cz, s0, s1, f=1., *a, **k):
        g = super()._obrys(cz, s0, s1, f, *a, **k); c = cz.get('rdzen' if f == .80 else 'czyst') if f != .92 else None
        return g.difference(c) if c is not None and not g.is_empty else g
def warstwa(tablica, n=None):
    """zyly(tablica) z gładkimi ujściami; zwraca (Z, K)."""
    Z = zyly(tablica, n); Z.__class__ = TabZ; return Z, Z.m.K
def doplywy(Z, v, ts, n, dl, B, inv, bok, r=(.9, 2.6), wid=True, p=1, **kw):
    """Drobne dopływy ze ściany narządu: v – żyła, ts – ułamki długości (od obwodu), n = +1/-1 strona albo 0 na przemian, dl – długość w cm; wid – z rozwidleniem."""
    for j, u in enumerate(ts):
        c = v['c']; i = min(len(c)-4, max(0, int((1-u)*(len(c)-1)))); s_ = n or (1 if j % 2 else -1); d = dl*(1+.22*math.sin(j*2.1+n))
        q = bok(inv(c[i]), inv(c[i+3]), s_, d)[::-1]; g = Z.zyla(v['id'], [B(a) for a in q], r, do=v, z=v['z'], w=v['w'], p=p, **kw)
        if wid:
            a = inv(Z.punkt(g, .45)); b = inv(Z.punkt(g, .25)); Z.zyla(v['id'], [B(q_) for q_ in bok(a, b, -s_ if j % 3 else s_, d*.5)[::-1]], (.6, r[1]*.62), do=g, z=v['z'], w=v['w'], p=max(2, p), **kw)
