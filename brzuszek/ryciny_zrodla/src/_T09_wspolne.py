"""Pomocnik zlecenia T09 (gardło): widok boczny szkieletu i ściany gardła (gardlo-zwieracze-bok, gardlo-tetnice), zapis.
Geometria w układzie bazowym (x, y) – 27,4 jednostki = 1 cm, gardło y 64–420 (13 cm); twarz w lewo; tył (szew) x ~ 285."""
import sys, os, math, random, re
_TU = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, _TU)
from _K2_wspolne import *
from _P1_wspolne import miekka_linia, miekki, pasmo, zapis as _zapis_p1, _dec, warstwy_linii
from _K1_wspolne import zwin, gabka as gabka_l

ROB = '/tmp/claude-0/s/560123589124/scratchpad/t09rob'
S3 = os.path.join(os.path.dirname(os.path.dirname(_TU)), 'ryc/seria3')


_HL = ';paint-order:stroke;stroke:var(--fig-bg,#fdfbf2);stroke-width:3;stroke-linejoin:round'


def podpisy(S):
    """Znacznik: dalej w body są już tylko odnośniki, kółka i napisy (przy zapisie zbierane w grupy o wspólnym stylu)."""
    S.add('<!--PODPISY-->')


def _zbierz(t):
    if '<!--PODPISY-->' not in t:
        return t
    a, b = t.split('<!--PODPISY-->\n', 1)
    b, kon = b.rsplit('</g></svg>', 1)
    L, T, I = [], [], []
    for ln in b.split('\n'):
        if not ln.strip():
            continue
        if ln.startswith('<text') and _HL in ln:
            T.append(re.sub(r'<text x="([^"]+)" y="([^"]+)"([^>]*)><tspan x="\1">([^<]*)</tspan></text>', r'<text x="\1" y="\2"\3>\4</text>', ln.replace(_HL, '').replace('fill:currentColor;', '').replace(';fill:currentColor', '')))
        elif 'stroke-width:1.1;stroke-opacity:.85' in ln:
            L.append(re.sub(r' style="[^"]*"', '', ln))
        elif 'stroke-width:1.5' in ln and ln.startswith('<circle') and 'paint-order' in ln:
            I.append(re.sub(r' style="[^"]*"', '', ln))
        else:
            I.append(ln)
    kr = [q for q in I if q.startswith('<circle') and 'style' not in q]
    I = [q for q in I if q not in kr]
    # napisy o tym samym stylu w jednej grupie
    G = {}
    for q in T:
        m = re.match(r'(<text[^>]*?) style="([^"]*)"', q)
        G.setdefault(m.group(2), []).append(m.group(1) + q[m.end():])
    tx = ''.join('<g style="%s">%s</g>' % (s, ''.join(v)) for s, v in G.items())
    return (a + '<g style="fill:none;stroke:currentColor;stroke-width:1.1;stroke-opacity:.85">' + ''.join(L) + '</g>'
            + '<g style="fill:currentColor;stroke:var(--fig-bg,#fdfbf2);stroke-width:1.5;paint-order:stroke">' + ''.join(kr) + '</g>\n'
            + '\n'.join(I) + '\n<g style="fill:currentColor' + _HL + '">' + tx + '</g></g></svg>' + kon)


def zapisz9(S):
    """--rob -> katalog roboczy; bez flagi -> ryc/seria3."""
    kat = ROB if '--rob' in sys.argv else S3
    a = sys.argv
    sys.argv = a[:1] + [ROB]
    _zapis_p1(S)
    sys.argv = a
    p = ROB + '/' + S.fid + '.svg'
    t = zwin(open(p, encoding='utf-8').read())
    ids = re.findall(r' id="(%s-[^"]+)"' % re.escape(S.fid), t)
    AZ = 'abcdefghijklmnopqrstuvwxyz'
    m = {}
    for i, k in enumerate(sorted(set(ids), key=lambda k: -t.count(k))):
        m[k] = '%s-%s' % (S.fid, AZ[i] if i < 26 else AZ[i // 26 - 1] + AZ[i % 26])
    t = re.sub(r'%s-[\w-]+' % re.escape(S.fid), lambda q: m.get(q.group(0), q.group(0)), t)
    t = _zbierz(t)
    open(kat + '/' + S.fid + '.svg', 'w', encoding='utf-8').write(t)
    print('zapis:', kat, '%.1f KB' % (len(t.encode()) / 1024))


# ============================================================ geometria widoku bocznego
SZEW = [(281, 65), (283, 88), (285, 130), (286, 180), (285.4, 230), (284, 280), (281.6, 330), (278, 380), (274, 424)]
_SZ = cr_pts(SZEW, 16)


def sx(y):
    """x szwu gardła na wysokości y"""
    for a, b in zip(_SZ, _SZ[1:]):
        if a[1] <= y <= b[1]:
            return a[0] + (b[0] - a[0]) * (y - a[1]) / ((b[1] - a[1]) or 1)
    return _SZ[0][0] if y < _SZ[0][1] else _SZ[-1][0]


def ns(y):
    return (sx(y), y)


# blaszka przyśrodkowa wyrostka skrzydłowatego z haczykiem
SKRZ = [[(145, 57.4), (147, 68), (151.4, 92), (155, 116), (156.8, 134)],
        [(156.6, 134), (157.4, 142), (161.4, 148.6), (167.6, 150), (172.4, 146.6), (173, 142.4), (169.6, 141.6), (166.6, 143), (164.6, 139.4), (164.4, 132)],
        [(164.4, 132), (164.8, 112), (166.4, 92), (170, 76), (177, 64), (180, 60)]]
SZEW_SZ = [(162.6, 147), (158, 162), (152, 178), (146, 193)]          # szew skrzydłowo-żuchwowy
CIECIE = [(147.4, 178), (147, 190), (144.6, 206), (142.4, 222), (141, 236)]   # brzeg cięcia żuchwy (z tyłu)
ZUCH_D = [(141, 236), (120, 236.6), (96, 240.4), (66, 247), (36, 252.6), (10, 255)]
ZUCH_G = [(10, 190), (36, 187.4), (60, 185), (90, 182), (118, 179.6), (134, 178), (147.4, 178)]
GALAZ = [(147.4, 178), (153, 160), (158, 138), (162, 118), (166, 104)]      # brzeg przedni gałęzi (dalej w górę wyrostek dziobiasty)
GALAZ_L = [(147.4, 178), (152, 156), (155, 132), (159, 108), (165, 90), (174, 82), (184, 87), (196, 99), (209, 100), (221, 89), (230, 76), (241, 71), (252, 75), (254, 85), (248, 102),
           (242, 126), (238, 154), (235, 182), (230, 205), (222, 219), (208, 227.6), (186, 231.4), (162, 233), (141, 236)]
GN_TRZON = [(118, 270), (124, 264), (133, 264.6), (140, 269), (142, 278), (138.6, 288), (131, 292.4), (122.4, 289), (117.4, 280)]
GN_ROG = [(136, 278), (156, 275), (178, 268.6), (200, 259.4), (216, 252), (229, 246.6)]
GN_MN = [(138, 270), (141.4, 261), (146, 252.6)]
TAR = [[(112, 305), (118, 300.4), (130, 299), (150, 297), (172, 294.6), (190, 295), (204, 299), (214, 300), (221, 296)],
       [(221, 296), (225.4, 284), (228.6, 271), (231.4, 262.4), (235.4, 261), (237.4, 265.4), (235.8, 276), (232.6, 289), (230, 303)],
       [(230, 303), (228.4, 322), (225.6, 342), (221.4, 362), (217.6, 378), (214.4, 392), (209.4, 397), (205, 393.6), (206, 381), (208, 369.6)],
       [(208, 369.6), (197, 371), (184, 370.4), (170, 372.6), (154, 377), (140, 378.6), (132, 376)],
       [(132, 376), (126, 360), (119, 340), (112.4, 321), (110.4, 311), (112, 305)]]
KRESA = [(209, 306), (203, 314), (195, 325), (185, 339), (176, 354), (171, 366)]
PIER = [[(139, 389), (150, 386), (166, 383), (182, 378), (196, 370), (208, 364), (218, 363)],
        [(218, 363), (222, 370), (222.4, 386), (220, 402), (215, 411)],
        [(215, 411), (198, 411.6), (180, 408), (160, 404), (141, 402)],
        [(141, 402), (137.6, 398), (137, 393), (139, 389)]]
TCH_P, TCH_T = 143.4, 212


def szkielet_gora(S, skrz=True, lewo=120):
    """Pas podstawy czaszki z guzkiem gardłowym, wyrostek skrzydłowaty (blaszka przyśrodkowa)."""
    dol = ([(lewo, 61)] if lewo < 120 else []) + [(120, 60), (134, 58), (146, 57), (160, 60), (178, 63), (200, 60), (222, 57), (246, 57.6), (262, 60), (272, 63), (278, 67.4), (283, 68), (287.6, 63), (296, 60), (312, 62), (332, 60), (352, 54)]
    gora = [(352, 34), (300, 33), (240, 32), (180, 33), (120, 36)] + ([(lewo, 38)] if lewo < 120 else [])
    mg = S.lingrad('czg', lewo - 4, 0, 354, 0, [(0, 'cc', 0), (.16, 'cc', 1), (.84, 'cc', 1), (1, 'cc', 0)], 'userSpaceOnUse')
    mv = S.lingrad('czv', 0, 34, 0, 48, [(0, 'cc', 0), (1, 'cc', 1)], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="70" y="26" width="290" height="130" style="mask-type:alpha"><rect x="70" y="26" width="290" height="130" style="fill:%s"/></mask>' % (S.id('czm'), mg))
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="70" y="26" width="290" height="140" style="mask-type:alpha"><rect x="70" y="26" width="290" height="140" style="fill:%s"/></mask>' % (S.id('czn'), mv))
    # blaszka przyśrodkowa
    if skrz:
        kosc(S, 'skrz', dseg(*SKRZ), sk=.42, kontur=1.6)
    S.g('mask="%s"' % S.ref('czm'))
    S.g('mask="%s"' % S.ref('czn'))
    d = dseg(dol, gora)
    P0 = pg(dol, gora)

    def tex():
        gabka_l(S, P0, 6.6, 1.7, 8, .3, 3.4)
    u = uzyj(S, 'czaszka', d)
    cien_rzucony(S, u, 1, 3, 2.4, .2)
    u(fill='bg')
    u(fill='bone')
    S.add('<g %s>' % u.clip)
    tex()
    miekka_linia(S, u.h, 'yel', 7, 3, .3, '-1 -2.4', 4)
    u(stroke='bg', sw=4, sop=.7)
    S.eg()
    S.path(smooth(dol), stroke='cc', sw=1.7)
    S.eg()
    S.eg()


def galaz_kreski(S, op=.62, sw=1.4):
    S.path(smooth(GALAZ_L), stroke='cc', sw=sw, sop=op, dash='5 4')


def _zab(S, x, y, w, h, name, pochyl=0):
    """Boczny ząb trzonowy: korona o dwóch guzkach, siedzi w dziąśle (y – poziom dziąsła)."""
    p = [(x + .8, y + 2), (x - .4, y - h * .45), (x + w * .1, y - h * .92), (x + w * .28, y - h), (x + w * .5, y - h * .8), (x + w * .74, y - h * .98), (x + w * .94, y - h * .86), (x + w + .4, y - h * .4), (x + w - .8, y + 2)]
    d = smooth(p) + 'Z'
    S.path(d, fill='bg')
    S.path(d, fill='bone', fop=.35)
    S.path(smooth([(x + w * .9, y - h * .8), (x + w * .86, y - h * .3), (x + w * .8, y + 1)]), stroke='yel', sw=1.6, sop=.28)
    S.path(d, stroke='cc', sw=1.2)


def zuchwa_trzon(S):
    """Trzon żuchwy ucięty tuż za ostatnim zębem trzonowym (gałąź usunięta), ku przodowi zanika."""
    mg = S.lingrad('zug', 34, 0, 74, 0, [(0, 'cc', 0), (1, 'cc', 1)], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="150" width="170" height="130" style="mask-type:alpha"><rect x="0" y="150" width="170" height="130" style="fill:%s"/></mask>' % (S.id('zum'), mg))
    S.g('mask="%s"' % S.ref('zum'))
    for x, w in ((123, 19), (103, 19), (84.6, 17.6), (68.4, 12.4), (54, 11.6)):
        _zab(S, x, 179.6 + (123 - x) * .05, w, 14.4, 'z')
    d = dseg(ZUCH_G, CIECIE, ZUCH_D, [(10, 255), (10, 190)])

    def po():
        # dziąsło
        S.path(smooth([(30, 190), (60, 187), (90, 184), (118, 181.6), (134, 180), (147.4, 180)]), stroke='musc', sw=9, sop=.38)
        S.path(smooth([(44, 232), (76, 224), (108, 214), (128, 199), (138, 186)]), stroke='cc', sw=1.1, sop=.2)
        S.path(smooth([(44, 234.2), (76, 226.4), (108, 216.6), (129, 201), (139, 188)]), stroke='bg', sw=2, sop=.6)
    kosc(S, 'zuch', d, sk=.8, kontur=1.6, po=po)
    # powierzchnia cięcia
    c = [CIECIE, [(141, 236), (149, 233), (152, 222), (154, 206), (155.4, 191), (153.6, 180), (147.4, 178)]]
    kosc_przekroj(S, 'zuciecie', [c[0], c[1]], step=3.6, r=1.15, seed=5, margines=1.9, kontur=1.4, sk=.4)
    S.eg()


def gnykowa(S, name='gn'):
    ax = cr_pts(GN_ROG, 10)
    _, l, r, _, _ = vtube(ax, lambda s, t: 11.4 - 5 * t if t < .84 else 7.2 + 1.8 * math.sin((t - .84) / .16 * math.pi) - (2.6 if t > .985 else 0), 1.5)
    kosc(S, name + 'r', smooth(l[::5] + [l[-1]] + r[::-1][::5] + [r[0]], True), sk=.36, kontur=1.5)
    kosc(S, name + 't', smooth(GN_TRZON, True), sk=.42, kontur=1.6)
    _, l, r, _, _ = vtube(cr_pts(GN_MN, 10), lambda s, t: 7.4 - 4.6 * t, 1.5)
    kosc(S, name + 'm', smooth(l[::4] + [l[-1]] + r[::-1][::4] + [r[0]], True), sk=.3, kontur=1.4, rzut=None)


def tarczowata(S, name='tar', kresa=True):
    def po():
        miekki(S, Polygon([(120, 312), (150, 304), (184, 306), (180, 326), (160, 350), (138, 362), (126, 338)]), 'bg', .55, 7, 5)
        if not kresa:
            return
        S.path(smooth([(q[0] - 6.4, q[1] - 2.6) for q in KRESA]), stroke='cc', sw=2.6, sop=.2)
        S.path(smooth([(q[0] - 3, q[1] - 1) for q in KRESA]), stroke='bg', sw=4.4, sop=.95)
    return chrzastka(S, name, dseg(*TAR), sk=.62, kontur=1.7, po=po)


def pierscieniowata(S, name='pier'):
    return chrzastka(S, name, dseg(*PIER), sk=.45, kontur=1.6)


def tchawica(S, name='tch', dol=480):
    """Tchawica z boku: chrząstki od przodu, z tyłu ściana błoniasta."""
    y0 = 402
    d = dseg([(143, y0), (143.4, 430), (143, dol)], [(212, dol), (212.6, 440), (214, y0 + 6)])
    u = uzyj(S, name, d)
    u(fill='bg')
    u(fill='soft')
    S.add('<g %s>' % u.clip)
    y = y0 + 8
    while y < dol:
        p = [(141, y - 1), (160, y + 1), (184, y + .6), (202, y - 1.4)]
        S.path(smooth(p), stroke='cc', sw=10, sop=.5)
        S.path(smooth(p), stroke='bg', sw=8)
        S.path(smooth(p), stroke='soft4', sw=8)
        S.path(smooth([(a, b - 2) for a, b in p]), stroke='bg', sw=2, sop=.7)
        y += 14.4
    cien_swiatlo(S, u, 'mix', .3, .6, .5, .25)
    S.eg()
    u(stroke='cc', sw=1.6)
