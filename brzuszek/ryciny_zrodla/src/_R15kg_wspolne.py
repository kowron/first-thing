"""Pomocnik zlecenia ryc15: krocze-miesnie i gruczol-krokowy."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K8_wspolne import *
import _K8_wspolne as K8
K8.ROB8 = '/tmp/claude-0/s/560123589124/scratchpad/ryc15/rob_kg'

rd = lambda P_, close=False, tol=.32: ring_d(list(LineString(P_).simplify(tol).coords), close)
C = lambda P_, n=8: cr_pts(P_, n)
pol = lambda P_: Polygon(P_).buffer(0)


def miedzy(A_, B_, n, t0=.1, t1=.9, m=22):
    """n linii posrednich miedzy krzywymi A_ i B_ (oba kierunki zgodne)"""
    la, lb = arclen(A_)[-1], arclen(B_)[-1]
    A2 = [point_at(A_, la * i / m) for i in range(m + 1)]
    B2 = [point_at(B_, lb * i / m) for i in range(m + 1)]
    out = []
    for j in range(n):
        t = t0 + (t1 - t0) * j / max(1, n - 1)
        out.append([(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for a, b in zip(A2, B2)])
    return out


def poprzek(A_, B_, n, ug=0, t0=.04, t1=.96):
    """n wlokien od krzywej A_ do B_, w tych samych ulamkach dlugosci; ug - ugiecie"""
    la, lb = arclen(A_)[-1], arclen(B_)[-1]
    out = []
    for j in range(n):
        t = t0 + (t1 - t0) * j / max(1, n - 1)
        a, b = point_at(A_, la * t), point_at(B_, lb * t)
        u = ug(t) if callable(ug) else ug
        mx, my = (a[0] + b[0]) / 2 - (b[1] - a[1]) * u, (a[1] + b[1]) / 2 + (b[0] - a[0]) * u
        out.append(cr_pts([a, (mx, my), b], 6))
    return out


def smugi(S, linie, kol='cc', sw=.9, op=.34, jasne=.45):
    d = ''.join(rd(l) for l in linie)
    if jasne:
        S.path(d, stroke='bg', sw=round(sw * 1.5, 2), sop=jasne, attrs='transform="translate(-.9 -1)"')
    S.path(d, stroke=kol, sw=sw, sop=op)


def mies(S, name, g, lin=(), kol='musc', krycie=.75, ton='art', t0=.05, t1=.45, glebia=6, kontur=1.6, rzut=(1.4, 2.4), rzut_op=.2, jasne=.45, op=.36, sw=.9, zostaw=False):
    """miesien: podklad, barwa, gradient, wlokna (szparka + grzbiet), miekki cien brzegu"""
    d = g if isinstance(g, str) else gd(g)
    S.ks(name, d)
    if rzut:
        S.uz(name, fill='cc', tr=rzut, fop=rzut_op)
    S.uz(name, fill='bg')
    S.uz(name, fill=kol, fop=krycie)
    S.uz(name, fill=S.lingrad(name + 'G', .1, 0, .9, 1, [(0, ton, t0), (.55, ton, round((t0 + t1) / 2, 2)), (1, ton, t1)]))
    S.wyt(name)
    if lin:
        smugi(S, lin, jasne=jasne, op=op, sw=sw)
    S.uz(name, stroke='cc', sw=glebia * 1.9, sop=.1, tr=(f(-glebia * .3), f(-glebia * .38)))
    S.uz(name, stroke='bg', sw=glebia * .7, sop=.35, tr=(f(glebia * .25), f(glebia * .3)))
    if zostaw:
        return
    S.eg()
    if kontur:
        S.uz(name, stroke='cc', sw=kontur)


def dop(S, x, y, t, kot='start'):
    S.text(x, y, t, 11.5, 500, kot, .8)


def pod(S, bok, y, nazwa, cel, sub=None, wiersz=0, x=None, lam=None):
    """podpis przy krawedzi (bok 0 lewa, 1 prawa) z odnosnikiem od wskazanego wiersza"""
    nazwa = [nazwa] if isinstance(nazwa, str) else nazwa
    x = x if x is not None else (374 if bok else 6)
    S.label(x, y, nazwa, sub, anchor='end' if bok else 'start')
    w = szer(nazwa[wiersz], 12.5, 650) if wiersz < len(nazwa) else szer(sub[wiersz - len(nazwa)], 11.5, 500)
    p0 = (x - w - 4 if bok else x + w + 4, y - 4.2 + wiersz * 15)
    if cel:
        S.leader([p0] + (lam or []) + [cel])
