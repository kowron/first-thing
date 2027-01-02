#!/usr/bin/env python3
"""Ryciny ozdobne Brzuszka w stylu ręcznie barwionego sztychu (SVG, deterministyczne). Silnik: gfx2.py (Scene, Blob, Tube).

  python3 -I gfx_brz.py OUTDIR [stomach] [liver] [kidney] [logo]      (bez nazw: wszystkie)

Zapisuje OUTDIR/hero-zoladek.svg, hero-watroba.svg, hero-nerka.svg, logo.svg. Ryciny są ozdobne: bez numerów i legendy
(data-legend puste), tylko tytuł łaciński. Barwy rycin są stałe (ciepłe tkanki, czerwone tętnice, niebieskie żyły, zielona żółć)
i nie zależą od koloru „świata” strony; tusz = currentColor."""
import math, random, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import gfx2 as g
from gfx2 import Scene, Blob, Tube, cr, groove, scallop, surface_vessel, fat_svg, lobules, resample, INK, SURF

def mix(c, p): return f'color-mix(in srgb,{c} {p}%,{SURF})'
g.PALETTE.clear()
g.PALETTE.update({
    '--gA': mix('#b9483c', 36), '--gA2': mix('#b9483c', 54),       # tętnice
    '--gM': mix('#c9744e', 15), '--gM2': mix('#c9744e', 25),       # ściana żołądka / mięsień
    '--gV': mix('#56769a', 20), '--gV2': mix('#56769a', 42),       # żyły
    '--gF': mix('#d9a441', 24),                                    # tłuszcz
    '--gL': mix('#8f3b28', 40), '--gL2': mix('#8f3b28', 54),       # wątroba
    '--gB': mix('#6c8a35', 40), '--gB2': mix('#6c8a35', 58),       # żółć
    '--gK': mix('#a04e3c', 24), '--gK2': mix('#a04e3c', 46),       # nerka: kora / rdzeń
    '--gU': mix('#d8b068', 28), '--gU2': mix('#d8b068', 46),       # miedniczka, moczowód
    '--gD': mix('#c98a5a', 17),                                    # jelito
})
ART, ART2, MUS, MUS2, VEN, VEN2, FAT = ('var(%s)' % k for k in ('--gA', '--gA2', '--gM', '--gM2', '--gV', '--gV2', '--gF'))
LIV, LIV2, BIL, BIL2, KID, KID2, URE, URE2, GUT = ('var(%s)' % k for k in ('--gL', '--gL2', '--gB', '--gB2', '--gK', '--gK2', '--gU', '--gU2', '--gD'))
RED = '#b9483c'; REDK = '#8a2f26'; BLUE = '#56769a'; BLUEK = '#3b5676'

def meta(title, sub):
    esc = lambda t: t.replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;')
    return f' data-title="{esc(title)}" data-sub="{esc(sub)}" data-legend=""'


# ====================================================================== ŻOŁĄDEK
def stomach():
    sc = Scene(640, 664, seed=7)
    Tube(sc, [(246, 26), (256, 104), (276, 196)], 21, 23, MUS2, end0='cut', sp=4.2, cast=.5)        # przełyk
    pg = cr([(256, 198), (255, 240), (255, 290), (249, 344), (236, 394), (214, 428), (186, 442), (152, 441), (126, 443), (110, 450),
             (104, 472), (110, 494), (126, 503), (160, 513), (204, 531), (250, 555), (300, 574), (352, 579), (404, 563), (448, 531),
             (482, 485), (504, 428), (514, 366), (510, 300), (494, 238), (466, 186), (428, 150), (388, 133), (350, 135), (324, 154),
             (307, 182), (299, 198)], True)
    st = Blob(sc, pg, MUS, D=120, base=.11,
              extra=lambda X, Y: .16 * np.clip((X - 330) / 190, 0, 1) + .12 * np.clip((Y - 420) / 170, 0, 1),
              hatch=[dict(ang=-58, sp=4.6, amp=34, lo=.2, lo2=.12), dict(ang=38, sp=5.6, amp=14, only_above=.55, lo=.27, wmax=1.05, op=.6)])
    # odźwiernik (pierścień zwieracza) i dwunastnica
    Tube(sc, [(124, 472), (104, 471)], 30, 29, MUS2, sp=2.6, long=False, cast=.5, base=.2, end0='arc', b0=.25)
    Tube(sc, [(108, 471), (84, 472), (60, 486), (44, 518), (40, 564), (48, 620)], 26, 24, GUT, end1='cut', sp=4.6, cast=.4)
    # tętnice wzdłuż krzywizn
    less = [(270, 212), (268, 262), (265, 318), (255, 372), (239, 414), (214, 438), (178, 452), (140, 456)]
    great = [(134, 492), (170, 502), (214, 521), (262, 543), (312, 558), (360, 561), (408, 545), (446, 515), (474, 473), (492, 424), (500, 366), (497, 304), (484, 250), (462, 204), (432, 170), (398, 152)]
    vL, ML = surface_vessel(sc, st, less, 3.6, 1.6, 4, br_every=24, br_len=(40, 96), sides=(-1,), fill=RED, first=.1, meander=(1.3, 36))
    vG, MG = surface_vessel(sc, st, great, 3.4, 1.3, 9, br_every=24, br_len=(34, 84), sides=(-1,), fill=RED, first=.05, meander=(1.5, 34))
    st.details += [vG, vL]
    return sc.svg(meta('Ventriculus', 'paries anterior'))


# ====================================================================== WĄTROBA
def liver():
    sc = Scene(640, 664, seed=5)
    gb = Blob(sc, cr([(236, 470), (268, 462), (294, 486), (298, 526), (282, 560), (254, 570), (230, 552), (222, 512)], True), BIL, D=30, base=.14,
              hatch=[dict(ang=-40, sp=4.2, amp=10, lo=.2, lo2=.13)], castlen=10)                        # dno pęcherzyka żółciowego
    falc = [(372, 112), (380, 180), (390, 250), (398, 320), (404, 392)]
    pg = cr([(52, 330), (62, 246), (100, 172), (170, 122), (262, 100), (352, 102), (430, 118), (500, 146), (558, 182), (596, 220), (606, 250),
             (578, 276), (528, 300), (478, 330), (440, 360), (414, 392), (404, 410), (392, 404), (372, 418), (330, 448), (282, 482), (226, 516),
             (170, 536), (120, 530), (84, 496), (62, 428)], True)
    lv = Blob(sc, pg, LIV, D=185, base=.1, gain=1.5,
              sculpt=lambda X, Y, ins, d: -groove(X, Y, ins, falc, 9, 7, taper=False),
              extra=lambda X, Y: .1 * np.clip((Y - 200) / 330, 0, 1) + .08 * np.clip((X - 380) / 230, 0, 1),
              hatch=[dict(ang=-24, sp=4.6, amp=30, lo=.2, lo2=.12), dict(ang=62, sp=5.6, amp=12, only_above=.52, lo=.27, wmax=1.05, op=.6)])
    # więzadło sierpowate (blaszka) i więzadło obłe
    def lig(sc):
        P = resample(cr(falc, False, 16), 3.0); o = 'M' + ' '.join('%d %d' % (x * 10, y * 10) for x, y in P)
        return (f'<path d="{o}" stroke="{SURF}" stroke-width="30" opacity=".92"/><path d="{o}" stroke-width="8" transform="translate(-15,0)"/>'
                f'<path d="{o}" stroke-width="12" transform="translate(15,0)"/>')
    lv.details.append(lig)
    Tube(sc, [(402, 396), (410, 452), (424, 520), (444, 600)], 5.5, 4.6, FAT, sp=3.0, long=False, end1='cut', cast=.5, lo=.26)
    return sc.svg(meta('Hepar', ''))


# ====================================================================== NERKA
def kidney():
    sc = Scene(640, 664, seed=3)
    out = cr([(392, 70), (452, 86), (502, 134), (530, 204), (540, 296), (534, 388), (512, 470), (472, 542), (412, 586), (350, 584), (304, 552),
              (280, 498), (276, 442), (296, 404), (316, 374), (323, 330), (316, 288), (296, 256), (276, 222), (280, 166), (308, 112), (346, 80)], True)
    kd = Blob(sc, out, KID, D=20, base=.06, gain=.9, group='kid', castlen=18,
              hatch=[dict(ang=-32, sp=4.4, amp=18, lo=.3, lo2=.2, wmax=1.2)])
    sinus = cr([(300, 262), (338, 228), (392, 222), (434, 248), (456, 300), (460, 352), (446, 404), (416, 444), (374, 456), (334, 440), (300, 402),
                (318, 372), (325, 330), (318, 290)], True)
    Blob(sc, sinus, FAT, D=10, base=.04, gain=.5, group='kid', cast=0, sw=(.7, 1.1))
    PY = [((350, 238), (318, 150), 42), ((402, 228), (424, 134), 44), ((448, 262), (494, 192), 40), ((460, 324), (514, 300), 42),
          ((452, 388), (502, 424), 40), ((414, 440), (448, 512), 42), ((364, 452), (348, 534), 40)]
    def frame(A, B):
        L = math.hypot(B[0] - A[0], B[1] - A[1]); u = ((B[0] - A[0]) / L, (B[1] - A[1]) / L); n = (-u[1], u[0])
        return L, u, (lambda a, b: (A[0] + u[0] * a + n[0] * b, A[1] + u[1] * a + n[1] * b))
    # tętnice łukowate i promieniste kory (pod piramidami w kolejności rysowania)
    def arcs(sc):
        o = ''; tw = ''
        for A, B, w in PY:
            L, u, P = frame(A, B)
            pts = [P(L + 15 - 11 * f * f, w * .96 * f) for f in [k / 8 for k in range(-8, 9)]]
            o += 'M' + ' '.join('%d %d' % (x * 10, y * 10) for x, y in pts)
            for k in range(-3, 4):
                f = k / 3.6; x, y = P(L + 15 - 11 * f * f, w * .96 * f); q = P(L + 15 - 11 * f * f + 14, w * 1.08 * f)
                if kd.inside(q[0], q[1]) and kd.edge(q[0], q[1]) > 5: tw += 'M%d %d L%d %d' % (x * 10, y * 10, q[0] * 10, q[1] * 10)
        return f'<path d="{o}" stroke="{REDK}" stroke-width="14"/><path d="{o}" stroke="{RED}" stroke-width="8"/><path d="{tw}" stroke="{RED}" stroke-width="7"/>'
    def corp(sc):          # ciałka nerkowe: drobne punkty w korze
        rnd = random.Random(21); o = ''
        for _ in range(1500):
            x = rnd.uniform(270, 545); y = rnd.uniform(66, 590)
            if kd.inside(x, y) and kd.edge(x, y) > 4.5: o += f'<circle cx="{x*10:.0f}" cy="{y*10:.0f}" r="{rnd.uniform(.45, .85)*10:.0f}"/>'
        return f'<g fill="{REDK}" stroke="none" opacity=".34">{o}</g>'
    kd.details += [corp, arcs]
    pyr = []
    for A, B, w in PY:
        L, u, P = frame(A, B)
        pg = cr([P(-2, 6), P(L * .5, w * .46), P(L - 16, w * .86), P(L - 3, w * .86), P(L + 7, w * .5), P(L + 11, 0), P(L + 7, -w * .5), P(L - 3, -w * .86), P(L - 16, -w * .86), P(L * .5, -w * .46), P(-2, -6)], True)
        b = Blob(sc, pg, KID2, D=12, base=.05, gain=.5, group='kid', cast=0, sw=(.7, 1.3))
        def stri(sc, L=L, P=P, w=w):
            o = ''
            for k in range(-8, 9):
                f = k / 8.6; x1, y1 = P(L + 7 * (1 - f * f), w * .86 * f); x2, y2 = P(10 + 7 * abs(f), 4.5 * f)
                o += 'M%d %d L%d %d' % (x1 * 10, y1 * 10, x2 * 10, y2 * 10)
            return f'<path d="{o}" stroke-width="6.500" opacity=".5"/>'
        b.details.append(stri); pyr.append((A, u))
    # kielichy mniejsze i większe, miedniczka, moczowód
    J = {0: (372, 294), 1: (374, 292), 2: (402, 308), 3: (410, 340), 4: (402, 376), 5: (380, 396), 6: (376, 398)}
    K = dict(sp=9, long=False, group='pel', cast=.25, lumen=URE2, wmax=.8, lo=.34, sw=(.8, 1.5))
    for i, (A, u) in enumerate(pyr):
        Tube(sc, [(A[0] + u[0] * 6, A[1] + u[1] * 6), ((A[0] + J[i][0]) / 2, (A[1] + J[i][1]) / 2), J[i]], 14, 8, URE, end0='arc', b0=.5, b1=.2, **K)
    Tube(sc, [(373, 290), (368, 320), (364, 344)], 11, 14, URE, **K)
    Tube(sc, [(379, 400), (370, 374), (364, 348)], 11, 14, URE, **K)
    Tube(sc, [(412, 340), (386, 344), (352, 352), (318, 370), (288, 404), (266, 456), (254, 536), (252, 640)], 13, 9, URE, end1='cut',
         rf=lambda f: 9 + 14 * max(0, 1 - abs(f - .12) / .15) if f < .27 else 9, **K)
    # tętnica nerkowa (z tyłu) i żyła nerkowa (z przodu)
    Tube(sc, [(40, 268), (150, 280), (250, 296), (322, 302)], 12, 10, ART, color=REDK, end0='cut', sp=4.2)
    Tube(sc, [(316, 301), (346, 284), (372, 266)], 7, 4.4, ART, color=REDK, sp=3.4, long=False, cast=.3)
    Tube(sc, [(316, 302), (352, 312), (392, 318)], 7, 4.2, ART, color=REDK, sp=3.4, long=False, cast=.3)
    Tube(sc, [(326, 336), (360, 334), (392, 348)], 7, 4.2, VEN, sp=3.4, long=False, cast=.3)
    Tube(sc, [(40, 326), (140, 329), (240, 332), (332, 336)], 17, 13, VEN, end0='cut', sp=4.4)
    return sc.svg(meta('Ren', ''))


# ====================================================================== ZNAK
def logo():
    """znak: żołądek z przełykiem i odźwiernikiem, kość słoniowa na sosnowej zieleni, mosiężna ramka; kreski sztychu przy krzywiźnie większej."""
    G = '#235a47'; C = '#fdfbf2'; Bz = '#c9a45a'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect width="64" height="64" rx="19" fill="{G}"/>'
            f'<rect x="3" y="3" width="58" height="58" rx="16.200" stroke="{Bz}" stroke-opacity=".75" stroke-width="1.100"/>'
            f'<path d="M26.500 10V20.500C26.500 29 23.800 34.300 17 36.200L13.500 37C11.400 37.500 10.200 39 10.200 41.200S11.500 45 13.700 45.200C18.300 45.600 21.300 47.600 25.300 49.300C30.900 51.700 37.700 52 43.400 49.200C50.900 45.500 55.200 38 54.800 29.800C54.400 22.300 49.600 16.300 42.800 16.300C39.900 16.300 37.200 17.400 34.500 19.800V10Z" fill="{C}" stroke="{C}" stroke-width="1.600"/>'
            f'<g stroke="{G}"><path d="M50.300 30.500c.3 6.500-3.100 12.400-9 15.400" stroke-width="2.100"/><path d="M46.300 31.200c.1 4.800-2.300 9-6.500 11.400" stroke-width="1.600"/><path d="M42.400 32c0 3-1.500 5.600-4 7.200" stroke-width="1.200"/>'
            f'<path d="M30.500 12.500v6M30.500 24c0 5.500-1.200 9.800-4 12.600" stroke-width="1.300"/><path d="M14.500 41h3.500" stroke-width="1.500"/></g></svg>')


if __name__ == '__main__':
    out = sys.argv[1]; which = sys.argv[2:] or ['stomach', 'liver', 'kidney', 'logo']
    os.makedirs(out, exist_ok=True)
    for name, file in (('stomach', 'hero-zoladek.svg'), ('liver', 'hero-watroba.svg'), ('kidney', 'hero-nerka.svg'), ('logo', 'logo.svg')):
        if name in which and name in globals():
            t = globals()[name](); open(os.path.join(out, file), 'w').write(t); print(name, len(t) // 1024, 'KB')
