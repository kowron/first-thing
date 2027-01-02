"""Pomocnik zlecenia T16 (ujscie-trabki, kieszonki-skrzelowe, przestrzen-zaotrzewnowa).
Uruchamianie skryptów: bez flagi -> scratchpad/t16 (próba), final -> ryc/seria3; bez = bez napisów."""
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K1_wspolne import *
from _K1_wspolne import _res
import _K1_wspolne as K1
import _T14_wspolne as T14
from _T14_wspolne import Relief, smax, smin, gl, dd, Wg, wsk, rozmyj, warstwica, oswietl
from _P1_wspolne import miekki, miekka_linia, pasmo, _al, _dec, krotka
import numpy as np
import shapely
from shapely.geometry import Polygon, LineString, Point, box, MultiPolygon
from shapely.ops import unary_union
from shapely import affinity

T14.ROB = '/tmp/claude-0/s/560123589124/scratchpad/t16'
BEZ = 'bez' in sys.argv


def zapisz16(S):
    T14.zapisz_t14(S)


def szr(t, size=12.5, weight=650):
    return szer(t, size, weight) * .9


def podp(S, x, y, nm, cel=None, sub=None, k=0, przez=(), size=12.5, sub_size=11.5, r=2, strona=None, dx=0, halo=True):
    """Podpis przy krawędzi: x<190 tekst od x, x>190 tekst kończy się na x (albo strona='l'/'p'/'s'); k – wiersz, z którego wychodzi odnośnik."""
    nl = [nm] if isinstance(nm, str) else list(nm)
    sl = [] if not sub else ([sub] if isinstance(sub, str) else list(sub))
    st = strona or ('l' if x < 190 else 'p')
    S.label(x, y, nl, sl or None, anchor={'l': 'start', 'p': 'end', 's': 'middle'}[st], size=size, sub_size=sub_size)
    if cel is None:
        return
    w = szr(nl[k], size) if k < len(nl) else szr(sl[k - len(nl)], sub_size, 500)
    y0 = y + k * size * 1.2 - size * .34
    x0 = {'l': x + w + 3.5, 'p': x - w - 3.5, 's': x + dx}[st]
    wsk(S, [(x0, y0)] + list(przez) + [cel], r=r, halo=halo)


def pas_sw(S, R, L, ciemne, jasne, maska=None, tol=.35, minp=5):
    """ciemne/jasne: listy (próg, kolor, krycie)"""
    M = np.ones(L.shape, bool) if maska is None else maska
    for lista, z in ((ciemne, -1), (jasne, 1)):
        for p, kol, op in lista:
            A = warstwica(np.where(M, L * z, -9), p * z, R.x0, R.y0, R.h)
            out = []
            for r in A:
                if abs(Polygon(r).area) < minp:
                    continue
                c = list(LineString(r + [r[0]]).simplify(tol).coords)[:-1]
                if len(c) > 3:
                    out.append(smooth(c, True))
            if out:
                S.path(''.join(out), fill=kol, fop=_al(op), attrs='fill-rule="evenodd"')


def grzbiet(R, pts, amp, sig, n=10, plaski=2.0):
    """Wał wzdłuż krzywej: amp(t), sig(t) – wysokość i szerokość zmienne wzdłuż osi (t 0..1). Zwraca pole wysokości."""
    c = resample(cr_pts(pts, n), 2)
    s = arclen(c)
    T = np.array(s) / s[-1]
    P_ = np.array(c)
    Z = np.zeros(R.gx.shape)
    best = np.full(R.gx.shape, 1e9)
    tt = np.zeros(R.gx.shape)
    for (x0, y0), (x1, y1), t0, t1 in zip(P_[:-1], P_[1:], T[:-1], T[1:]):
        dx, dy = x1 - x0, y1 - y0
        L2 = dx * dx + dy * dy
        u = np.clip(((R.gx - x0) * dx + (R.gy - y0) * dy) / L2, 0, 1)
        d = np.hypot(R.gx - x0 - u * dx, R.gy - y0 - u * dy)
        m = d < best
        best = np.where(m, d, best)
        tt = np.where(m, t0 + u * (t1 - t0), tt)
    A = np.interp(tt, np.linspace(0, 1, 101), [amp(q) for q in np.linspace(0, 1, 101)])
    B = np.interp(tt, np.linspace(0, 1, 101), [sig(q) for q in np.linspace(0, 1, 101)])
    return A * np.exp(-(best / B) ** plaski)
