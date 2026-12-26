"""Pomocnik zlecenia T06 (nasieniowód, bańka, zstępowanie jądra). Baza: T03 (Rys, bryla, Jadro, zapis) + rurka nasieniowodu w kolorowych odcinkach."""
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T03_wspolne import *
import _T03_wspolne as T3
import _P3_wspolne as P3

ROB6 = '/tmp/claude-0/s/560123589124/scratchpad/t06rob'
BEZ = '--bez' in sys.argv


def zapisz6(S):
    """--rob -> katalog roboczy, inaczej ryc/seria3"""
    T3.ROB = ROB6
    zapiszT(S)


def os_gesta(pts, n=12, krok=1.2):
    return resample(cr_pts(pts, n), krok)


def wycinek(c, a, b):
    """odcinek gęstej osi między ułamkami długości a..b"""
    L = arclen(c)
    t = L[-1]
    return [point_at(c, t * a)] + [p for p, s in zip(c, L) if t * a < s < t * b] + [point_at(c, t * b)]


def najblizej(c, p):
    """ułamek długości osi najbliższy punktowi p"""
    L = arclen(c)
    i = min(range(len(c)), key=lambda k: (c[k][0] - p[0]) ** 2 + (c[k][1] - p[1]) ** 2)
    return L[i] / L[-1]


def _wf(w):
    return w if callable(w) else (lambda t: w)


def krzywe_rury(c, w, co=3):
    """gładki kontur rurki (mało punktów) wokół gęstej osi c; w: liczba albo f(t)"""
    wf = _wf(w)
    L = arclen(c)
    N = normals(c)
    l, r = [], []
    for p, s, n in zip(c, L, N):
        q = wf(s / L[-1]) / 2
        l.append((p[0] + n[0] * q, p[1] + n[1] * q))
        r.append((p[0] - n[0] * q, p[1] - n[1] * q))
    def rz(z):
        return z[::co] + ([z[-1]] if (len(z) - 1) % co else [])
    a, b = smooth(rz(l), False), smooth(rz(r)[::-1], False)
    return a + 'L' + b[1:] + 'Z', l, r


def przewod(S, c, w, kolor='oth', obrys=1.25, co=3, blask=.6, cien=.2, tlo=.0, obrysop=1, konce=True):
    """Rurka 3D: obrys, kolor, cichy cień po prawej-dole i pasek światła po lewej-górze. c – gęsta oś; w – szerokość (liczba albo f(t)); tlo – rozjaśnienie koloru."""
    wf = _wf(w)
    if not callable(w):                     # stała szerokość: ta sama oś jako kreska (lekki plik)
        k = c[::co + 1] + ([c[-1]] if (len(c) - 1) % (co + 1) else [])
        d = smooth(k, False)
        cap = 'round' if konce else 'butt'
        S.path(d, stroke='cc', sw=round(w + 2 * obrys, 1), sop=None if obrysop == 1 else obrysop, cap=cap)
        if tlo:
            S.path(d, stroke='bg', sw=w, cap=cap)
        S.path(d, stroke=kolor, sw=w, sop=round(1 - tlo, 2) if tlo else None, cap=cap)
    else:
        S.path(krzywe_rury(c, lambda t: wf(t) + 2 * obrys, co)[0], fill='cc', op=None if obrysop == 1 else obrysop)
        d = krzywe_rury(c, wf, co)[0]
        if konce:
            for p, t in ((c[0], 0), (c[-1], 1)):
                S.circle(p[0], p[1], wf(t) / 2 + obrys, fill='cc', op=None if obrysop == 1 else obrysop)
        if tlo:
            S.path(d, fill='bg')
        S.path(d, fill=kolor, fop=round(1 - tlo, 2) if tlo else None)
        if konce:
            for p, t in ((c[0], 0), (c[-1], 1)):
                if tlo:
                    S.circle(p[0], p[1], wf(t) / 2, fill='bg')
                S.circle(p[0], p[1], wf(t) / 2, fill=kolor, fop=round(1 - tlo, 2) if tlo else None)
    # światło i cień: przesunięcie o stały wektor, a nie o normalną, dzięki czemu światło zawsze pada z lewej-góry
    N, L = normals(c), arclen(c)
    hl, sh = [], []
    for p, s, n in zip(c, L, N):
        q = wf(s / L[-1])
        k = n[0] * -.62 + n[1] * -.78
        hl.append((p[0] + n[0] * k * q * .27, p[1] + n[1] * k * q * .27))
        sh.append((p[0] - n[0] * k * q * .3, p[1] - n[1] * k * q * .3))
    w0 = wf(.5)
    S.path(smooth(sh[1:-1:co + 1], False), stroke='cc', sw=round(w0 * .26, 1), sop=cien)
    S.path(smooth(hl[1:-1:co + 1], False), stroke='bg', sw=round(w0 * .2, 1), sop=blask)


def pod6(S, x, y, nm, pts=None, sub=None, anchor='start', **k):
    pod(S, x, y, nm, pts, sub, anchor, **k)
