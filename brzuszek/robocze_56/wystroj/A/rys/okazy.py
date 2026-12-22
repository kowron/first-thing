# -*- coding: utf-8 -*-
"""Okazy zielnika: każdy narząd narysowany jako wycinanka (poprawny kształt i położenie części), z rośliną w drugim spojrzeniu."""
from wyc import *
V = lambda *a: np.array(a, float)
OK = {}
def okaz(f):
    OK[f.__name__.replace('_', '-')] = f; return f

def endcut(L, w, i=-1):
    """ukośnie ścięty koniec łodygi: zwraca elipsę przekroju"""
    R = resample(L, 60); T = tang(R)[i]; a = math.degrees(math.atan2(T[1], T[0])); return ell(R[i][0], R[i][1], w * .24, w * .5, a)

# ---------------------------------------------------------------- NERKA: rozcięta fasola na moczowodzie-łodydze
@okaz
def nerka():
    R = Ryc('nerka', 330, 420); A = -12
    r = lambda g: rot(g, A)
    bean = shape('-10,-128 34,-133 77,-108 102,-56 109,0 102,57 77,105 34,130 -12,125 -44,99 -55,62 -47,33 -35,11 -31,-6 -36,-24 -48,-47 -58,-80 -44,-112')
    win = shape('-8,-100 30,-104 61,-83 80,-43 85,0 80,44 61,81 30,101 -9,97 -30,76 -34,52 -24,31 -14,14 -10,-4 -14,-22 -25,-42 -36,-68 -28,-89')
    # torebka włóknista: arkusz pod spodem, z boku odchodzi od nerki jak łupina
    peel = shape('30,-134! 72,-124 106,-92 126,-44 130,6 121,58 98,102 66,128 34,132! 80,60 90,-40')
    R.add('a', r(U(grow(bean, 1.6), peel)), 2)
    R.add(1, r(grow(bean, -3)), 0)
    C = V(-2, 0); dirs = [-114, -78, -43, -10, 25, 61, 102]; rin = [46, 47, 43, 41, 41, 46, 46]
    S = []; P = []; cups = []; ringo = grow(bean, -5.5).exterior
    for dg, ri in zip(dirs, rin):
        u = V(math.cos(rad(dg)), math.sin(rad(dg))); n = V(-u[1], u[0]); a = C + u * ri
        hit = LineString([C, C + u * 300]).intersection(win.exterior); e = V(*(hit if hit.geom_type == 'Point' else list(hit.geoms)[-1]).coords[0])
        b = a + u * (np.linalg.norm(e - a) - 7); L = np.linalg.norm(b - a); w = min(46, 2 * np.linalg.norm(b - C) * math.sin(rad(16)))
        q = lambda t, s: a + u * L * t + n * w * s
        g = shape([tuple(q(*z)) for z in ((-.03, 0), (.03, .1), (.3, .19), (.62, .38), (.86, .5), (1.0, .4), (1.07, 0), (1.0, -.4), (.86, -.5), (.62, -.38), (.3, -.19), (.03, -.1))])
        P.append((g, [SL(q(.17 + .3 * abs(s), s * .36), q(.93 - abs(s) * .34, s * 1.0), 2.5, 0, .64) for s in (-.34, -.17, 0, .17, .34)]))
        cups.append(cupshape(a + u * 6, u, 23, 10))
    # kora: ciągła girlanda łuków nad podstawami piramid (tętnice łukowate) i gęste promienie (tętnice międzyzrazikowe)
    W2 = grow(win, 6.5).exterior; W3 = grow(win, 10.5).exterior; ang = [-146] + [(x + y) / 2 for x, y in zip(dirs, dirs[1:])] + [128]
    def hitr(line, th):
        z = LineString([C, C + V(math.cos(rad(th)), math.sin(rad(th))) * 300]).intersection(line); z = z if z.geom_type == 'Point' else max(z.geoms, key=lambda t: t.distance(Point(C))); return V(*z.coords[0])
    for x, y in zip(ang, ang[1:]):
        p0, p1, m = hitr(W2, x + 1.4), hitr(W2, y - 1.4), hitr(W3, (x + y) / 2); S.append(SL(p0, p1, 2.8, c=2 * m - (p0 + p1) / 2))
    for i, th in enumerate(np.linspace(-140, 122, 43)):
        p0, p1 = hitr(grow(win, 13.5).exterior, th), hitr(ringo, th); S.append(SL(p0, p0 + (p1 - p0) * (.95 if i % 3 == 0 else .55), 2.5, 0, .4, fine=0 if i % 3 == 0 else 1))
    R.add(2, r(cut(bean, win)), 1, s=smap(S, r))
    R.add('b', r(cut(grow(win, 1.8), grow(win, -.8))), 0)
    for i, (g, s) in enumerate(P):
        R.add([3, 'c'][i % 2], r(g), 1, s=smap(s, r))
    # drzewko: moczowód (łodyga) → miedniczka → dwa kielichy większe → siedem mniejszych
    sl = spline('-6,3 -22,5 -40,14 -53,33 -59,62 -57,100 -51,140 -55,180 -69,220'); br = [tube(sl, [(0, 22), (.08, 20), (.17, 14), (.27, 9.5), (.5, 8), (1, 7)], cap=True)]
    for t, ws in (('-14,4 -6,-8 -6,-24', (17, 11)), ('-14,4 2,6 8,20', (16, 11)),
                  ('-6,-18 -10,-28 -17,-38', (10, 6.5)), ('-6,-18 0,-30 5,-42', (10, 6.5)), ('-6,-16 8,-20 25,-28', (10, 6.5)), ('-8,-2 12,-6 34,-7', (12, 6.5)),
                  ('4,12 18,14 31,16', (9, 6.5)), ('6,16 12,26 16,37', (10, 6.5)), ('4,14 -2,28 -9,40', (10, 6.5))):
        br.append(tube(spline(t), [(0, ws[0]), (1, ws[1])]))
    R.add(5, r(crotch(U(br, cups), 3.2)), 2)
    R.add('e', r(endcut(sl, 8)), 0)
    # naczynia we wnęce: tętnica i przed nią żyła – ucięte gałązki
    R.add('b', r(tube(spline('-98,2 -74,-3 -50,-7 -30,-4 -14,-12 -8,-22'), [(0, 9), (.6, 8), (1, 3)])), 1); R.add(1, r(ell(-98, 2, 2.0, 3.6, 8)), 0)
    R.add('a', r(tube(spline('-104,-26 -76,-25 -50,-21 -30,-17 -18,-24 -14,-34'), [(0, 16), (.6, 13), (1, 4)])), 1); R.add('k', r(ell(-104, -26, 3.2, 6.4, 6)), 0)
    # nadnercze: półksiężycowaty liść na biegunie górnym
    lf = shape('40,-143! 10,-153 -26,-147 -57,-124 -76,-90 -76,-58! -61,-83 -42,-106 -14,-124 14,-133')
    m = spline('32,-143 2,-145 -30,-134 -55,-110 -71,-76'); sv = [slit(m, 3.4, .55, .5)]; S = []
    for t in np.linspace(.13, .84, 7):
        p, a = at(m, t); f = V(math.cos(rad(a)), math.sin(rad(a))); n = V(-f[1], f[0])
        S += [SL(p - n * 3.2 - f * 0, p - n * (10.5 - 6 * abs(t - .5)) - f * 5, 2.6), SL(p + n * 3.2, p + n * (12 - 9 * abs(t - .5)) - f * 5, 2.6)]
    R.add(3, r(cut(lf, *sv)), 2, s=smap(S, r))
    # listek i wąs na moczowodzie
    x, y = r(Point(-52, 136)).coords[0]; R.add(2, tendril(x, y, -14, 96, 1.6, 1, 1.9, 4.4, 2.2)[0], 1)
    x, y = r(Point(-56, 110)).coords[0]; pl = lambda g: place(g, x, y, -62)
    R.add(2, pl(leaf(74, 40, .16)[0]), 1, s=smap(lveins(74, 40, .16, 4), pl))
    return R.fit(8).kotwica(-22, 232)

# ---------------------------------------------------------------- ŻOŁĄDEK: dzbanecznik
@okaz
def zoladek():
    R = Ryc('zoladek', 340, 420)
    oes = spline('112,18 116,46 124,78 139,106 158,130')
    st = shape('138,114 166,102! 176,82 200,57 238,47 275,60 299,96 307,146 302,198 285,247 255,290 212,319 166,331 122,322 90,302 72,288! 82,256! 110,263 142,250 158,218 155,172')
    # wieczko: liść nad wpustem przełyku
    R.group('lid', 112, 14, a=2.2, t=7); Lisc(110, 16, -66, 92, 54, -10, 52, 5).na(R, 2, 'b', side=-1); R.group(None)
    # pnącze wzdłuż krzywizny większej (tętnice żołądkowo-sieciowe z gałązkami sieciowymi)
    gv = spline('244,30 288,46 319,96 330,154 324,212 304,262 268,304 222,332 170,346 116,338 78,306 70,286'); lv = []
    R.group('vin', 200, 334, a=.8, t=9)
    Lisc(246, 31, 196, 40, 22, 10, 24, 2, vw=2, mw=2.4).na(R, 'b', 'c')
    for i, t in enumerate(np.linspace(.1, .85, 9)):
        q, a = at(gv, t); l = 45 - 14 * abs(t - .5); Lisc(q[0], q[1], a - 62, l, l * .52, 16, 26, 2, vw=2, mw=2.4).na(R, 'b', 3 if i % 2 else 'c', side=1)
    R.add('a', tube(gv, [(0, 2), (.3, 4), (.85, 4.6), (1, 3)]), 1); R.group(None)
    # dwunastnica: opuszka przechodzi w wąs
    tb = tube(spline('80,272 58,262 34,266 18,284 14,310'), [(0, 25), (.3, 31), (.55, 20), (1, 9)])
    td, tl = tendril(14, 306, 94, 150, 1.5, -1, 2.2, 9.5, 2.6, -30); R.group('ws', 60, 266, a=1.6, t=8)
    Lisc(20, 288, 214, 50, 27, -8, -30, 3, vw=2).na(R, 2, 'b'); R.add(3, U(tb, td), 1, s=[SL((52, 250), (50, 274), 2.2, .08), SL((38, 253), (40, 278), 2.2, .1), SL((26, 263), (34, 282), 2.2, .1)]); R.group(None)
    # ściana przednia z oknem; pod oknem błona śluzowa z podłużnymi fałdami
    win = shape('186,98 212,77 244,73 270,91 282,130 282,180 269,226 243,266 207,291 166,301 128,294 110,283 130,278 162,268 184,240 194,204 190,156')
    R.add('k', grow(win, 2), 0)
    A = spline('186,98 192,130 194,170 194,204 184,240 162,268 122,281'); B = spline('214,77 262,84 282,130 282,180 269,226 243,266 198,295 150,300')
    muc = cut(grow(win, 1.5), *fold_slits(A, B, (.13, .3, .46, .62, .79, .94), 2.9, 5.4, lambda i: 6.4 - abs(i - 2.5) * .5, (.04, .985)))
    R.group('fal', 230, 180); R.add(3, muc, 0)
    for i, (f, t0, t1, w) in enumerate(((.215, .10, .93, 10.5), (.38, .05, .95, 11), (.54, .07, .97, 11.5), (.705, .04, .94, 11), (.86, .12, .97, 9.5))):
        a, b, T = resample(A, 90), resample(B, 90), np.linspace(0, 1, 90); L = a * (1 - f) + b * f; N = norm(L); L = L + N * (np.sin(T * math.pi * 5.4 + i * .5 + .25) * 2.9)[:, None]
        R.add('c' if i % 2 else 4, inter(slit(L[int(t0 * 89):int(t1 * 89) + 1], w, .5, .46, 44), grow(win, 1)), 1)
    R.group(None)
    S = []; con = resample(spline('182,74 206,55 240,49 274,64 296,100 303,150 298,200 281,247 251,288 210,316 166,327 122,317 92,300'), 78); N = norm(con)
    for i in range(1, 77):
        q = con[i]; S.append(SL(q + N[i] * 2.0, q + N[i] * (13.5 if i % 3 == 0 else 7.5), 2.5, 0, .42, fine=0 if i % 3 == 0 else 1))
    dots = [(174, 116, 2.3), (177, 133, 1.7), (181, 149, 2.4), (175, 164, 1.6), (182, 179, 2.1), (177, 195, 1.7), (181, 210, 2.3), (173, 223, 1.7), (166, 237, 2.1), (151, 251, 1.7), (134, 263, 2.1), (114, 272, 1.7), (166, 147, 1.5), (168, 181, 1.5), (167, 208, 1.5)]
    R.add(2, cut(st, win), 2, s=S, o=dots)
    R.add('b', cut(grow(win, 1.8), grow(win, -.8)), 0)
    # odźwiernik: mięsień zwieracz
    py = shape('64,290 76,297 90,301 99,270 94,253 82,249 70,251 64,270'); R.add('a', py, 1, s=[SL((73, 291), (78, 256), 2.5, .06), SL((84, 294), (88, 259), 2.5, .06)])
    # przełyk nachodzi na żołądek ząbkowanym brzegiem (linia Z)
    zig = [(108, 98), (135, 121), (140, 110), (145, 127), (151, 113), (156, 128), (161, 111), (167, 120), (174, 92), (260, 40)]
    tb = shape('96,18! 100,48 107,80 121,106 137,122 155,132 170,116 164,98 152,78 141,48 128,18!'); tb = cut(tb, poly(zig + [(260, 220), (100, 220), (60, 160)]))
    R.add(3, tb, 1, s=[SL((106, 36), (125, 98), 2.7, -.05), SL((114, 34), (138, 103), 2.7, -.05), SL((122, 37), (152, 101), 2.7, -.05)])
    # brzeg dzbana: żebrowany kołnierz
    rim = ell(112, 19, 26, 11.5, -5); hole = ell(112, 17.2, 15.8, 5.4, -5)
    S = [SL(V(112, 18.6) + V(math.cos(t) * 17.2, math.sin(t) * 6.7), V(112, 18.8) + V(math.cos(t) * 24, math.sin(t) * 10), 2.2) for t in np.linspace(0, 2 * math.pi, 23)[:-1]]
    R.add('a', grow(hole, 1), 0); R.add(4, cut(rim, hole), 1, s=S)
    return R.fit(8).kotwica(150, 336)

# ---------------------------------------------------------------- WĄTROBA: liść begonii z unerwieniem z żyły wrotnej, pęcherzyk jak owoc
@okaz
def watroba():
    R = Ryc('watroba', 420, 320)
    # ogonek: więzadło wątrobowo-dwunastnicze (żyła wrotna i przewód żółciowy)
    R.add('a', tube(spline('214,170 216,206 210,244 214,284 206,312'), [(0, 15), (.5, 12), (1, 10)]), 1)
    R.add(5, tube(spline('205,170 204,204 199,236 202,272 193,304'), [(0, 7), (1, 6)]), 1)
    # pęcherzyk żółciowy
    gb = shape('196,196 186,204 170,226 152,250 143,276 150,298 168,305 185,296 194,274 199,248 205,222 206,204')
    R.group('gb', 198, 204)
    R.add('e', grow(gb, 0), 2); R.add(5, inter(move(grow(gb, -3.2), -1.6, -1.8), gb), 0, s=[SL((156, 262), (170, 232), 5, -.14), SL((154, 280), (153, 271), 4, -.1)])
    R.group(None)
    # płat lewy: węższy, wierzchołek liścia
    lob = shape('236,26! 262,34 300,36 344,49 384,75 414,112! 384,117 344,129 302,148 266,170 248,186! 238,166! 232,100')
    tr = [vein(spline('222,152 254,130 300,110 348,98 396,104'), 9.5, 1.2), vein(spline('262,126 284,96 312,72 334,60'), 5.5, 1), vein(spline('296,111 324,114 352,122'), 4.6, 1), vein(spline('318,104 344,82 366,76'), 4.2, 1), vein(spline('270,124 282,140 296,146'), 4, 1), vein(spline('250,132 258,96 270,60 280,45'), 5, 1)]
    R.group('pl', 214, 176)
    R.add('b', cut(lob, crotch(U(tr), 1.4)), 1, s=[SL((300, 92), (312, 80), 2, .05), SL((330, 92), (344, 72), 2, .05), SL((332, 107), (346, 112), 2), SL((276, 78), (288, 60), 2), SL((362, 96), (376, 88), 2), SL((358, 108), (374, 111), 2), SL((284, 118), (296, 130), 2), SL((262, 78), (268, 52), 2)])
    # płat prawy
    pr = shape('38,248 20,206 13,152 27,94 64,47 118,20 176,13 224,21 246,31! 252,74 250,120 240,160! 230,190! 204,207 180,221 158,227 138,233 110,250 76,263 52,262')
    H = '212,184 '
    tr = [vein(spline('212,192 186,170 152,158 112,150 66,136 30,128'), 13, 1.2), vein(spline('176,166 158,130 136,88 112,48'), 8.5, 1.2), vein(spline('160,134 164,98 176,60 186,30'), 6, 1), vein(spline('146,107 120,92 92,76'), 4.6, 1),
          vein(spline('132,154 104,178 72,196 40,204'), 7, 1), vein(spline('108,176 98,204 82,232 74,248'), 5, 1), vein(spline('96,146 78,116 58,90'), 5, 1), vein(spline('166,164 146,190 130,214'), 5, 1), vein(spline('212,184 218,146 226,100 224,48'), 7.5, 1), vein(spline('221,128 204,98 200,70'), 4.4, 1)]
    S = [SL(a, b, 2.2, .06) for a, b in (((60, 124), (44, 104)), ((80, 144), (68, 158)), ((50, 146), (32, 156)), ((92, 118), (76, 94)), ((122, 100), (116, 74)), ((128, 72), (140, 42)), ((150, 80), (150, 46)), ((176, 88), (192, 58)), ((190, 110), (184, 84)), ((206, 150), (196, 128)), ((186, 148), (182, 126)),
                                         ((88, 200), (62, 216)), ((60, 212), (48, 230)), ((104, 214), (100, 236)), ((118, 188), (112, 214)), ((146, 172), (134, 188)), ((176, 182), (164, 202)), ((234, 118), (240, 88)), ((232, 84), (236, 56)), ((104, 164), (92, 172)), ((132, 140), (122, 122)), ((210, 78), (208, 46)))]
    R.add(2, cut(pr, crotch(U(tr), 1.8)), 2, s=S)
    # więzadło sierpowate i obłe
    R.add(6, tube(spline('246,31 253,74 251,120 240,162'), [(0, 3.2), (.5, 5), (1, 3)]), 1)
    R.add('a', tendril(238, 164, 74, 150, 1.5, -1, 2.3, 5, 2.4, -16)[0], 1)
    R.group(None)
    return R.fit(8).kotwica(206, 314)

# ---------------------------------------------------------------- JAJNIK I JAJOWÓD: kwiat o strzępkach-płatkach nad migdałem
@okaz
def jajnik_jajowod():
    R = Ryc('jajnik-jajowod', 380, 340)
    tl = spline('16,150 44,116 78,98 116,84 156,62 198,52 238,62 266,88 274,122')
    # krezka jajowodu: blady arkusz z żyłkami biegnącymi od jajnika do jajowodu
    ms = shape('50,132 84,104 118,92 158,70 200,62 236,74 258,98 260,132 240,166 196,184 146,200 104,204 72,186!'); S = []
    for i in range(12):
        t = i / 11; a = V(92 + 146 * t, 197 - 46 * t ** 1.25); b = V(62 + 192 * t, 124 - 62 * math.sin(math.pi * min(1, t * .86 + .06)) ** .9 + 4); m = (a + b) / 2 + V(9 - 20 * t, 4)
        S.append(SL(a + (b - a) * .10, a + (b - a) * (.86 if i % 2 else .7), 3.0 if i % 2 else 2.4, c=m))
    R.add(4, ms, 1, s=S)
    # dwie ucięte łodyżki od strony macicy: więzadło właściwe jajnika i cieśń jajowodu
    wl = spline('6,196 34,194 66,200 104,218 128,232'); R.add('a', tube(wl, [(0, 9), (.5, 8), (1, 11)]), 1, s=[SL((20, 193), (58, 197), 2, .04), SL((66, 200), (100, 215), 2, .03)]); R.add('c', endcut(wl, 9, 0), 0)
    # jajnik: migdał z pęcherzykami
    A = -15; ov = lambda g: place(g, 176, 236, A)
    alm = shape('-74,5 -60,-23 -26,-39 16,-40 53,-26 75,0 61,24 26,38 -18,38 -56,26')
    R.group('ov', 118, 226, a=1, t=9)
    R.add('a', ov(shape('-77,8 -62,-24 -26,-41 16,-42 54,-28 78,0 66,28 30,44 -20,44 -60,32')), 2); R.add('k', ov(grow(alm, -2)), 0)
    fol = [(-49, 6, 6.8), (-38, -15, 9), (-14, -21, 11), (18, -16, 16.5), (50, -4, 9.5), (-23, 11, 11.5), (10, 20, 11)]
    dots = [(-62, 0, 1.8), (-59, 13, 1.6), (-50, -11, 1.7), (-27, -31, 1.7), (-2, -34, 1.6), (37, -30, 1.8), (64, 4, 1.7), (53, 14, 1.8), (42, 20, 1.5), (-42, 22, 1.6), (-30, 29, 1.7), (-9, 30, 1.6), (28, 31, 1.7), (33, 9, 1.7), (-7, -3, 1.6), (38, -1, 1.5), (-32, -1, 1.4)]
    R.add(2, ov(cut(alm, *[circle(*f) for f in fol])), 1, o=smap(dots, ov))
    for x, y, q in fol[:-1]:
        R.add('c', ov(circle(x, y, q * .8)), 0); R.add('f', ov(cut(circle(x - q * .04, y + q * .03, q * .62), circle(x + q * .26, y - q * .24, q * .56))), 0)
    x, y, q = fol[-1]; R.add(5, ov(U([circle(x + math.cos(a) * q * .56, y + math.sin(a) * q * .56, q * .33) for a in np.linspace(0, 2 * math.pi, 11)[:-1]], circle(x, y, q * .5))), 0, s=smap(fan((x, y), 0, 324, q * .42, q * .74, 10, 1.8), ov)); R.add('e', ov(circle(x, y, q * .3)), 0)
    R.group(None)
    # lejek: płatki = strzępki; najdłuższy sięga jajnika
    R.group('fl', 270, 104, a=1.6, t=7)
    C = V(274, 146)
    def st(a, l, w, k0, k1, c1, c2, sd=1, n=0, z=1, o=6):
        q = C + V(math.cos(rad(a)), math.sin(rad(a)) * .8) * o; L = curl(q[0], q[1], a, l, k0, k1); g = blade(L, w, .5, .4, 1, .7); s = bveins(L, w, n, 2, 2.6, .5, .4, t0=.3, t1=.7) if n else [SL(*(lambda r: (r[8], r[104], 2.6))(resample(L, 121)), c=(lambda r: 2 * r[56] - (r[8] + r[104]) / 2)(resample(L, 121)))]
        R.add(c1, g, z, s=s); R.add(c2, cut(blade(L, w, .5, .4, 1, .7, side=sd), *[x.geom() for x in s]), 0, err=.35)
    for a, l, w, k0, k1 in ((-14, 66, 21, 10, 96), (26, 74, 23, 0, 74), (62, 78, 24, -6, 44), (96, 80, 24, 0, 24), (128, 80, 24, 6, -20), (196, 70, 22, -10, -84)):
        st(a, l, w, k0, k1, 'a', 2, 1 if a < 100 else -1)
    # jajowód: cieśń → bańka → lejek
    wd = lambda t: 10.5 + 26 * max(0, (t - .22) / .78) ** 1.15; tb = tube(tl, lambda t: wd(t) + (1.5 * math.sin(t * 40) if t > .3 else 0)); S = []
    lej = shape('255,104 274,96 292,104 300,128 306,148 300,160 276,166 250,160 243,146 250,126'); tb = U(tb, lej)
    for i, t in enumerate(np.linspace(.05, .97, 23)):
        q, a = at(tl, t); n = V(-math.sin(rad(a)), math.cos(rad(a))); h = wd(t) / 2 - 3.2; S.append(SL(q - n * h, q + n * h, 2.5, -.13))
    R.add(3, tb, 2, s=S); R.add('c', endcut(tl, 10.5, 0), 0)
    R.add('k', ell(275, 148, 25, 11, 6), 0)
    for a, l, w, k0, k1 in ((8, 56, 22, 6, 86), (44, 64, 23, 0, 60), (78, 68, 24, 0, 30), (110, 66, 24, 0, -16), (178, 60, 22, -10, -80)):
        st(a, l, w, k0, k1, 3 if a in (44, 110) else 'c', 'c' if a in (44, 110) else 4, 1 if a < 100 else -1)
    st(142, 92, 25, 14, 22, 5, 'f', -1, 0, 2)
    R.group(None)
    # komórka jajowa z wieńcem promienistym – stokrotka w drodze do lejka
    R.group('egg', 222, 178, a=6, t=6)
    x, y = 306, 214; R.add(6, U([place(ell(0, -10.5, 3.1, 5.4), x, y, a) for a in range(0, 360, 36)]), 1); R.add(5, circle(x, y, 7.2), 1); R.add('e', circle(x + 1.4, y - 1, 2.6), 0)
    R.group(None)
    return R.fit(8).kotwica(10, 175)

# ---------------------------------------------------------------- JELITO GRUBE: strąk grochu; wyrostek robaczkowy jak wąs
@okaz
def jelito_grube():
    R = Ryc('jelito-grube', 380, 460)
    L = spline('60,326 48,290 44,240 46,190 52,144 70,106 104,92 146,110 190,120 236,108 274,74 304,50 326,72 332,116 330,170 328,222 324,272 312,316 280,344 240,340 210,316 184,308 166,328 163,368 167,424')
    tr = .775; wf = lambda t: 56 - 18 * min(1, t * 1.3); LB = lobes(L, wf, 22, .63, 2.6, .045, tr); cg = shape('24,296 34,284 62,280 88,286 96,304 92,332 76,352 52,354 32,340 24,318'); LB = [(cg, V(60, 314), V(-.12, -1), V(1, -.12), 36)] + LB; Q = resample(L, 800); N = norm(Q); T = tang(Q)
    # wyrostek robaczkowy: wąs
    R.group('wyr', 66, 344, a=3, t=6); R.add('b', tendril(70, 340, 62, 176, 1.8, -1, 2.2, 11.5, 3, 0)[0], 1); R.group(None)
    # odbytnica z bańką (łodyga)
    rc = Q[int(tr * 799) - 14:]; wr = [(0, 30), (.3, 31), (.68, 39), (.9, 30), (1, 24)]; rec = tube(rc, wr); hs = []
    for t, sd in ((.42, 1), (.56, -1), (.70, 1)):
        q, a = at(rc, t); n = V(-math.sin(rad(a)), math.cos(rad(a))) * sd; hs.append(SL(q + n * 16, q - n * 3, 3, .12 * sd, .4))
    R.add('a', rec, 1, s=hs); R.add('k', ell(167, 424, 11, 4.6), 0)
    # koniec jelita krętego
    il = spline('150,300 130,276 106,276 74,268'); R.add(3, tube(il, [(0, 19), (.6, 20), (1, 18)]), 1, s=[SL((116, 267), (113, 285), 2.4, .12), SL((131, 269), (124, 286), 2.4, .12), SL((103, 267), (102, 285), 2.4, .1)]); R.add('k', endcut(il, 19, 0), 0)
    # przyczepki sieciowe: listki
    for i, (t, sd, l) in enumerate(((.06, -1, 36), (.125, -1, 40), (.19, -1, 38), (.255, -1, 34), (.33, 1, 38), (.395, 1, 40), (.455, 1, 36), (.535, -1, 38), (.60, -1, 40), (.665, -1, 36), (.72, 1, 32))):
        q = int(t * 799); a = math.degrees(math.atan2(T[q][1], T[q][0])); p = Q[q] + N[q] * sd * (wf(t) / 2 - 8)
        Lisc(p[0], p[1], a + sd * 58, l, l * .56, 6 * sd, 26 * sd, 2, vw=2, mw=2.4).na(R, 'b' if i % 2 else 3, 3 if i % 2 else 'c', side=sd)
    for i, (g, c, t, n, w) in enumerate(LB[::-1]):
        R.add(2 if i % 2 else 'a', g, 1); far = lambda x, y: tuple(c + t * x + n * y)
        R.add('h', inter(g, poly([far(-60, 0), far(60, 0), far(60, 80), far(-60, 80)])), 0, err=.45)
        R.marks('c', [SL(c + n * w * .70 - t * 9, c + n * w * .70 + t * 9, 3.6, .16), SL(c - n * w * .62 - t * 7, c - n * w * .62 + t * 7, 2.6, -.14, fine=1)])
    # taśma swobodna: jasny szew strąka
    R.add(5, tube(np.vstack([spline('72,340 60,318 52,296')[:-1], Q[24:int(tr * 799) + 24]]), [(0, 2), (.06, 6.4), (.92, 5.6), (1, 1.5)]), 1)
    return R.fit(8).kotwica(167, 424)

# ---------------------------------------------------------------- JELITO CIENKIE: falbaniasty liść miłorzębu = krezka z arkadami
@okaz
def jelito_cienkie():
    R = Ryc('jelito-cienkie', 400, 340); O = V(196, 40); n = 900
    # brzeg: jelito układa się w pętle wzdłuż krezki (z prawej jelito czcze, z lewej kręte)
    a0, a1, k = 2, 178, 9
    rr = lambda th: 158 + 12 * math.sin(rad((th - a0) / (a1 - a0) * 180)); P = []
    for i in range(n):
        u = i / (n - 1); ph = 2 * math.pi * k * u; th = a0 + (a1 - a0) * (u + .0112 * math.sin(2 * ph)); e = min(1, 7 * u + .35, 7 * (1 - u) + .35)
        P.append(O + V(math.cos(rad(th)), math.sin(rad(th))) * (rr(th) - 25 * math.cos(ph) * e))
    L = np.array(P); L = np.vstack([bez(L[0] + V(4, -58), L[0] + V(-18, -34), L[0], n=16)[:-1], L, bez(L[-1], L[-1] + V(16, -30), L[-1] + V(-6, -52), n=16)[1:]])
    fanp = [tuple(O + V(math.cos(rad(t)), math.sin(rad(t))) * (rr(t) + 14 * math.cos(2 * math.pi * k * (t - a0) / (a1 - a0)) * -1)) for t in np.linspace(a0 + 1, a1 - 1, 190)]
    ms = poly([tuple(O + V(9, -12))] + fanp + [tuple(O + V(-9, -12))]); S = []; pt = lambda th, f: O + V(math.cos(rad(th)), math.sin(rad(th))) * (rr(th) - 24) * f
    nb = 12; bt = np.linspace(a0 + 9, a1 - 9, nb)
    for i, th in enumerate(bt):
        u = i / (nb - 1); S.append(SL(pt(th, .13), pt(th, .60 - .17 * u), 4.6 - 1.2 * abs(u - .5), .012 * (1 if u < .5 else -1), .35))
    # arkady: czcze – jedno piętro i długie naczynia proste; kręte – trzy piętra i krótkie
    for i in range(nb - 1):
        u = (i + .5) / (nb - 1); f = .655 - .17 * u; x, y = bt[i], bt[i + 1]; dd = 1.4
        S.append(SL(pt(x + dd, f - .012), pt(y - dd, f - .012), 3.4, c=pt((x + y) / 2, f + .09)))
        if u > .34: S.append(SL(pt((x + y) / 2 - (y - x) * .46, f + .125), pt((x + y) / 2 + (y - x) * .46, f + .125), 3, c=pt((x + y) / 2, f + .20)))
        if u > .62: S.append(SL(pt(x + dd, f + .245), pt(y - dd, f + .245), 2.8, c=pt((x + y) / 2, f + .315)))
    for i, th in enumerate(np.linspace(a0 + 4, a1 - 4, 47)):
        u = i / 46; b = .74 if u < .34 else .82 if u < .62 else .90; S.append(SL(pt(th, b), pt(th, 1.04), 2.7, 0, .5, fine=i % 2))
    R.add(4, ms, 1, s=S)
    R.add('h', inter(ms, poly([tuple(O + V(-1, -30)), tuple(O + V(320, -30)), tuple(O + V(320, 280)), tuple(O + V(-6, 280))])), 0, err=.4)
    # pień: tętnica i żyła krezkowa górna = ogonek liścia
    R.add('a', tube(spline('208,-18 207,10 202,38 198,60'), [(0, 13), (.7, 10), (1, 2)]), 1); R.add('k', ell(208, -18, 6, 3, 0), 0)
    R.add(5, tube(spline('190,-14 190,14 192,40 194,58'), [(0, 9), (.7, 8), (1, 2)]), 1); R.add('e', ell(190, -14, 4.2, 2.1, 0), 0)
    # jelito
    w = lambda t: 18.5 - 3.5 * t; body = tube(L, w, n=420); Q = resample(L, 900); N = norm(Q); S = []; m = 118
    for i in range(m):
        t = (i + .8) / (m + .6); q = int(t * 899); h = w(t) / 2 - 2.4
        if t > .55 and i % 2: continue
        S.append(SL(Q[q] - N[q] * h, Q[q] + N[q] * h * (.15 if i % 2 else .55), 2.3, .1, fine=i % 2))
    R.add('k', move(grow(body, .6), .8, 1.6), 1); R.add(2, body, 1, s=S)
    for e in (0, -1):
        q, a = at(L, 0 if e == 0 else 1); W = w(0 if e == 0 else 1); R.add('c', ell(q[0], q[1], W * .30, W * .56, a), 1); R.add('k', ell(q[0], q[1], W * .16, W * .36, a), 0)
    return R.fit(8).kotwica(198, -16)

# ---------------------------------------------------------------- JAMA USTNA: kwiat wargowy (lwia paszcza)
@okaz
def jama_ustna():
    R = Ryc('jama-ustna', 360, 400); M = lambda g: mirror(g, 180); mS = lambda S: smap(S, M)
    # łodyga, liście i działki kielicha za wargami
    R.add('a', tube(spline('180,250 184,300 178,350 172,392'), [(0, 11), (1, 9)]), 1)
    Lisc(181, 340, 206, 96, 46, 0, -34, 4).na(R, 2, 'b', side=1); Lisc(181, 318, -24, 88, 42, 0, 36, 4).na(R, 2, 'b', side=-1)
    for x, y, a, l, w in ((84, 96, 214, 66, 34), (276, 96, -34, 66, 34), (140, 66, 250, 54, 30), (220, 66, -70, 54, 30)):
        Lisc(x, y, a, l, w, 0, 0, 3, vw=2).na(R, 'a', 2, side=1 if x < 180 else -1)
    # wnętrze: ciemność, gardziel z języczkiem i migdałkami, podniebienie z fałdami
    cav = shape('26,147! 60,122 100,106 142,98 180,102 218,98 260,106 300,122 334,147! 300,196 262,226 220,240 180,244 140,240 98,226 60,196'); R.add('k', cav, 0)
    arch = shape('138,214 134,180 146,152 166,140 180,146 194,140 214,152 226,180 222,214')
    pal = cut(shape('40,147 100,110 144,100 180,104 216,100 260,110 320,147 290,196 240,226 120,226 70,196'), arch)
    S = [SL((180, 108), (180, 134), 3)]
    for i, (y, l) in enumerate(((114, 28), (122, 34), (130, 30))):
        for sd in (1, -1): S.append(SL((180 + sd * 6, y), (180 + sd * (6 + l), y + 6), 2.6, -.10 * sd))
    R.add('a', pal, 1, s=S)
    for sd in (0, 1):
        g = ell(143, 184, 7.5, 15, -8); R.add('e', M(g) if sd else g, 1, o=[(143 + (74 if sd else 0) + dx * (-1 if sd else 1), 184 + dy, 1.5) for dx, dy in ((0, -7), (-2, 0), (2, 5))])
    R.add('b', cut(shape('126,222 124,182 138,148 164,132 180,140 196,132 222,148 236,182 234,222'), grow(arch, -4)), 1)
    R.group('jz', 180, 140, a=5, t=5); R.add(5, shape('175,136 185,136 187,150 189,164 180,175 171,164 173,150'), 1, s=[SL((177, 146), (176, 160), 2.4)]); R.group(None)
    # język-płatek
    tg = shape('104,252 108,214 128,190 154,182 180,186 206,182 232,190 252,214 256,252 180,272'); R.add(3, tg, 1, s=[SL((180, 194), (180, 246), 4, 0, .4)] + [SL((180 + sd * x, y), (180 + sd * (x + 3), y + 9), 2.1, fine=i % 2) for sd in (1, -1) for i, (x, y) in enumerate(((14, 194), (28, 193), (42, 199), (56, 208), (20, 208), (35, 209), (49, 216), (12, 222), (27, 224), (42, 229)))])
    # zęby: górne i dolne pąki
    up = lambda x: 104 + 36 * abs((x - 180) / 122.) ** 1.9; lo = lambda x: 236 - 60 * abs((x - 180) / 122.) ** 1.9
    T1, T2 = [], []
    for sd in (1, -1):
        for x, w, h in ((11.5, 21, 31), (32, 18, 27), (51, 18, 28), (69, 16.5, 22), (85.5, 15, 17), (100, 13, 13)):
            y = up(180 + sd * x); q = lambda a, bb: (180 + sd * (x + a * w / 2), y + bb * h + abs(x) * .10 * a); T1.append(shape([q(-.72, -.4), q(.72, -.4), q(.96, .55), q(.7, .95), q(0, 1.02), q(-.7, .95), q(-.96, .55)]))
        for x, w, h in ((9.2, 17, 23), (26.8, 16.5, 23), (44.6, 17.5, 24), (62.4, 16.5, 20), (79, 15, 16), (94, 13, 12)):
            y = lo(180 + sd * x); q = lambda a, bb: (180 + sd * (x + a * w / 2), y - bb * h - abs(x) * .16 * a); T2.append(shape([q(-.72, -.4), q(.72, -.4), q(.96, .55), q(.7, .95), q(0, 1.02), q(-.7, .95), q(-.96, .55)]))
    R.add(6, U(T2), 1); R.add(6, U(T1), 2)
    # wargi: dolna trójłatkowa, górna dwułatkowa
    ll = shape('24,146! 62,170 100,206 144,224 190,226! 196,250 176,272 140,272 96,254 56,218 32,182'); S = [SL((60 + 18 * i, 192 + 11.5 * i - .75 * i * i), (52 + 20 * i, 206 + 12.4 * i - .8 * i * i), 2.6, .05) for i in range(6)]
    R.group('wd', 180, 250); R.add('a', grow(U(ll, M(ll)), -3), 0); R.add('b', M(ll), 2, s=mS(S)); R.add('b', ll, 2, s=S)
    cl = shape('122,220! 150,228 180,230 210,228 238,220! 248,246 236,272 208,286 180,281 152,286 124,272 112,246'); R.add('a', grow(cl, -3), 0); R.add(3, cl, 2, s=[SL((180 + x, 240 + abs(x) * -.05), (180 + x * 1.12, 268 - abs(x) * .06), 2.8, x * .0012) for x in (-48, -32, -16, 0, 16, 32, 48)])
    R.group('wg', 180, 100)
    ul = shape('184,72! 172,54 146,46 110,60 70,94 20,148! 64,134 104,117 146,107 184,114!'); S = [SL((160 - 19 * i, 58 + 5.2 * i + 1.6 * i * i), (164 - 17 * i, 100 + 2.2 * i + 1.3 * i * i), 2.9, .04) for i in range(6)]
    R.add('a', grow(U(ul, M(ul)), -3), 0); R.add(2, M(ul), 2, s=mS(S)); R.add(2, ul, 2, s=S); R.add('s', inter(M(ul), poly([(180, 0), (360, 0), (360, 160), (180, 160)])), 0, err=.4)
    R.group(None)
    return R.fit(8).kotwica(172, 392)

# ---------------------------------------------------------------- ZĘBY: ząb z kiełkiem miazgi i prawdziwymi korzeniami
@okaz
def zeby():
    R = Ryc('zeby', 320, 420)
    T = shape('84,178 69,152 59,122 61,88 77,63 98,57 119,70 135,85 150,89 165,85 181,70 202,57 223,63 239,88 241,122 231,152 216,178 222,214 222,256 210,300 194,338! 183,300 177,262 168,233 150,219 132,233 123,262 117,300 106,338! 90,300 78,256 78,214')
    # ziemia: kość zębodołu (gąbczasta) i dziąsło
    bone = shape('4,212! 60,206 150,204 240,206 296,212! 300,262 292,306 268,322 236,312 208,328 176,316 150,330 124,316 92,328 64,312 32,322 8,306 0,262'); rs = np.random.RandomState(5); O = []
    for i in range(900):
        x, y = rs.uniform(8, 292), rs.uniform(222, 312); q = rs.choice([2.2, 3.0, 4.2, 5.4])
        if grow(T, 9 + q).contains(Point(x, y)) or not grow(bone, -q - 3).contains(Point(x, y)) or any(math.hypot(x - a, y - bb) < q + c + 2.6 for a, bb, c in O): continue
        O.append((x, y, q))
        if len(O) > 74: break
    R.add('a', bone, 1, o=O)
    # korzonki poza wierzchołkami
    rt = []
    for sg in (-1, 1):
        X = 150 + sg * 44; f = lambda t: spline(' '.join('%g,%g' % (X + sg * a, bb) for a, bb in t))
        for t, w in (([(0, 322), (4, 352), (0, 380), (8, 408)], 5.5), ([(2, 346), (14, 362), (22, 386)], 3.4), ([(1, 354), (-12, 372), (-16, 396)], 3.2), ([(1, 380), (-6, 394), (-4, 412)], 2.6), ([(12, 360), (28, 366), (38, 378)], 2.4)):
            rt.append(vein(f(t), w, 1.1))
    R.add(1, U(rt), 1)
    gum = shape('0,216! -2,190 14,168 40,160 58,150 70,132! 78,160 84,190 88,214 60,226 30,224'); gS = [SL((20, 184), (14, 208), 2.6), SL((36, 178), (32, 214), 2.6), SL((52, 174), (52, 216), 2.6), SL((66, 166), (70, 212), 2.6)]
    R.add(2, gum, 1, s=gS); R.add(2, mirror(gum, 150), 1, s=smap(gS, lambda g: mirror(g, 150)))
    # zębina z kanalikami, komora i kanały
    pulp = shape('106,108! 121,131 150,142 179,131 194,108! 199,140 192,172 197,214 201,258 198,298 194,328! 187,290 183,254 175,222 164,206 150,201 136,206 125,222 117,254 113,290 106,328! 102,298 99,258 103,214 108,172 101,140')
    R.add('b', grow(pulp, 1.5), 0); S = []; ex = grow(pulp, 4.5).exterior; dz = grow(T, -17).exterior
    for th in np.linspace(-172, -8, 21):
        o = V(150, 168); v = V(math.cos(rad(th)), math.sin(rad(th))); a = LineString([o, o + v * 200]).intersection(ex); bb = LineString([o, o + v * 200]).intersection(dz)
        if a.is_empty or bb.is_empty: continue
        a = V(*(a if a.geom_type == 'Point' else list(a.geoms)[-1]).coords[0]); bb = V(*(bb if bb.geom_type == 'Point' else list(bb.geoms)[-1]).coords[0])
        if np.linalg.norm(bb - a) > 7: S.append(SL(a, bb, 2.4, .08 if th < -90 else -.08))
    for y in range(196, 306, 14):
        for sd in (1, -1):
            xo = 150 + sd * (69 - max(0, y - 240) * .30); xi = 150 + sd * (52.5 + (0 if y < 250 else -(y - 250) * .06)); S.append(SL((xi, y), (xo - sd * 2, y - 5), 2.1, fine=1))
    R.add(4, cut(T, pulp), 2, s=S)
    # miazga: jeden jasny arkusz sięgający rogami pod guzki, korzeniami w kanały; w nim rozgałęzione naczynia i nerwy
    R.group('kiel', 150, 200); gal = [vein(spline('150,190 138,212 124,236 114,272 108,314'), 4.4, 1.2), vein(spline('150,190 162,212 176,236 186,272 192,314'), 4.4, 1.2), vein(spline('150,192 150,174 150,154'), 4, 1.2)]
    for sd in (1, -1):
        for pts_, w in (('0,178 14,168 28,154 38,128', 3.4), ('6,174 24,170 38,162 43,148', 2.4)): gal.append(vein(spline(' '.join('%g,%g' % (150 + sd * float(q.split(',')[0]), float(q.split(',')[1])) for q in pts_.split())), w, 1))
    R.add('e', cut(pulp, U(gal)), 0); R.group(None)
    # szkliwo: kremowa czapeczka
    core = shape('86,182 77,152 72,124 75,99 90,79 104,80 121,93 138,107 150,111 162,107 179,93 196,80 210,79 225,99 228,124 223,152 214,182 150,240')
    en = cut(inter(T, shape('40,40! 260,40! 260,170! 216,178 190,168 150,162 110,168 84,178 40,170!')), core); R.add(6, en, 2, s=[SL((70, 92), (66, 128), 3, .05), SL((86, 68), (100, 64), 2.6, -.1), SL((206, 64), (220, 74), 2.6, -.1)])
    return R.fit(8).kotwica(150, 400)

# ---------------------------------------------------------------- JĘZYK: opadający płatek-łąka; brodawki okolone jak kwiatki, grzybowate jak grzybki
@okaz
def jezyk():
    R = Ryc('jezyk', 300, 440)
    ax = spline('140,52 140,100 141,160 140,220 136,280 142,336 160,384'); Q = resample(ax, 500); N = norm(Q); T = tang(Q); ln = length(ax)
    hw = [(0, 44), (.07, 60), (.16, 70), (.28, 77), (.42, 81), (.56, 80), (.70, 73), (.80, 63), (.88, 50), (.94, 36), (.98, 20), (1, 8)]
    H = np.interp(np.linspace(0, 1, 500), *np.array(hw).T); k = np.ones(31) / 31; H = np.convolve(np.r_[[H[0]] * 15, H, [H[-1]] * 15], k, 'valid')
    def at2(t, u): i = min(499, max(0, int(t * 499))); return Q[i] - N[i] * u * H[i]     # u: −1 lewy brzeg … 1 prawy brzeg
    body = soft(poly([tuple(at2(t, -1)) for t in np.linspace(0, 1, 120)] + [tuple(at2(t, 1)) for t in np.linspace(1, 0, 120)]), 14)
    vt = lambda u: .205 + .155 * abs(u) ** .92     # bruzda graniczna: V z wierzchołkiem ku tyłowi
    # nagłośnia: listek za nasadą; szypułka
    R.group('ep', 140, 60)
    Lisc(136, 66, -118, 78, 46, 0, 34, 4, peak=.5, base=.3, vw=2.4, mw=3.2).na(R, 'a', 2, side=1); Lisc(144, 66, -62, 78, 46, 0, -34, 4, peak=.5, base=.3, vw=2.4, mw=3.2).na(R, 'a', 2, side=-1); Lisc(140, 70, -90, 92, 60, 0, 0, 5, peak=.54, base=.34, vw=2.6, mw=3.6).na(R, 2, 'b', side=-1)
    R.group(None)
    # grzybki na brzegu (rosną w górę, jak to grzyby)
    for t, u, h, w in ((.60, -1, 32, 27), (.665, -1, 24, 20), (.735, -1, 30, 25), (.80, -1, 20, 17), (.70, 1, 27, 23), (.775, 1, 33, 28), (.845, 1, 22, 19)):
        p0 = at2(t, u * .93); sd = 1 if u > 0 else -1; L = np.array([p0, p0 + V(sd * h * .5, h * .02), p0 + V(sd * h * .74, -h * .5), p0 + V(sd * h * .76, -h * .92)]); st = spline([tuple(z) for z in L])
        R.add('d', tube(st, [(0, 5.5), (1, 4.4)]), 1); c = st[-1]; g = place(shape('-1,.28! -.92,-.24 -.55,-.72 0,-.9 .55,-.72 .92,-.24 1,.28! .5,.16 0,.12 -.5,.16', .04), c[0], c[1], sd * 6, w * .62)
        R.add(5, g, 1, o=[(c[0] + a * w * .62, c[1] + bb * w * .62, q * w * .06) for a, bb, q in ((-.42, -.28, 1.3), (.1, -.52, 1.5), (.52, -.16, 1.1))])
    R.add('a', move(grow(body, 1), 1.5, 4), 2); S = []
    # brodawki nitkowate: kreski w rzędach równoległych do V
    for r_ in range(14):
        for j in range(-7, 8):
            u = (j + (.5 if r_ % 2 else 0)) / 7.6
            if abs(u) < .07 or abs(u) > .9: continue
            t = vt(u) + .075 + r_ * .0465
            if t > .955 or abs(u) * H[int(min(.999, t) * 499)] > H[int(min(.999, t) * 499)] - 7: continue
            q = at2(t, u); i = int(t * 499); S.append(SL(q, q + T[i] * 9.5 + N[i] * -u * 1.2, 2.5, 0, .4, fine=(r_ + j) % 2))
    # brodawki liściaste: krótkie fałdy na brzegu z tyłu
    for u in (-1, 1):
        for i in range(5): t = .405 + i * .034; S.append(SL(at2(t, u * .965), at2(t + .012, u * .80), 3.2, .06 * u))
    vp = [(tuple(at2(vt(u) + .034, u))) for u in (0, -.24, .24, -.46, .46, -.66, .66, -.84, .84)]
    ms = [at2(t, 0) for t in (.33, .6, .9)]; md = slit(spline([tuple(at2(t, 0)) for t in np.linspace(.315, .93, 8)]), 5.4, .6, .4)
    R.add('b', cut(body, md, *[circle(x, y, 9.4) for x, y in vp]), 1, s=S)
    right = poly([tuple(at2(t, 0)) for t in np.linspace(0, 1, 90)] + [tuple(at2(t, 1.4)) for t in np.linspace(1, 0, 90)]); R.add('h', cut(inter(body, right), md, *[circle(x, y, 9.4) for x, y in vp], *[x.geom() for x in S if not x.f]), 0, err=.4)
    # grzybowate: jasne kropki na grzbiecie
    R.marks(5, [SL(at2(t, u) - V(2.6, 0), at2(t, u) + V(2.6, 0), 5.2) for t, u in ((.44, -.62), (.52, .52), (.575, -.40), (.63, .72), (.70, -.66), (.735, .36), (.79, -.32), (.845, .5), (.875, -.34), (.91, .2))])
    for x, y in vp:  # okolone: kwiatek w rowku
        R.add(5, U([circle(x + math.cos(a) * 3.8, y + math.sin(a) * 3.8, 2.8) for a in np.linspace(0, 2 * math.pi, 8)[:-1]]), 0); R.add('e', circle(x, y, 2.5), 0, fine=1)
    # nasada: bruzda graniczna i grudki migdałka językowego z kryptami
    sg = U(slit(np.array([at2(vt(u) - .012, u) for u in np.linspace(-.97, -.03, 20)]), 4.2, .5, .7), slit(np.array([at2(vt(u) - .012, u) for u in np.linspace(.03, .97, 20)]), 4.2, .5, .3)); R.add('k', inter(sg, body), 0); R.add('k', circle(*at2(vt(0) - .03, 0), 3.6), 0)
    rs = np.random.RandomState(4); B = []; rt_ = poly([tuple(at2(t, 0)) for t in (0, 0)] + [tuple(at2(vt(u) - .035, u)) for u in np.linspace(-1, 1, 30)] + [tuple(at2(0.0, 1)), tuple(at2(0.0, -1))]) if False else inter(body, poly([(0, 0), (300, 0)] + [tuple(at2(vt(u) - .03, u)) for u in np.linspace(1.3, -1.3, 40)]))
    for i in range(2500):
        x, y = rs.uniform(66, 214), rs.uniform(52, 150); q = rs.choice([5, 6.4, 8])
        if not grow(rt_, -q - 2.4).contains(Point(x, y)) or any(math.hypot(x - a, y - bb) < q + c + 1.8 for a, bb, c in B): continue
        B.append((x, y, q))
    R.add(3, U([circle(*z) for z in B]), 1, o=[(x, y, 1.8) for x, y, q in B])
    return R.fit(8).kotwica(140, 70)

# ---------------------------------------------------------------- PRZEWÓD POKARMOWY: pęd obierany z pochew = warstwy ściany
@okaz
def przewod_ogolnie():
    R = Ryc('przewod-ogolnie', 300, 440); X = 150
    # krezka jak liść i mały listek
    Lisc(X - 40, 372, 206, 124, 78, 10, -52, 5, peak=.46, base=.2, vw=3, mw=4).na(R, 2, 'b', side=1); Lisc(X + 44, 352, -30, 84, 46, 0, 44, 4, vw=2.4, mw=3.2).na(R, 2, 'b', side=-1)
    def warstwa(col, hw, y0, y1, tips, S=(), h=20, z=1, half=True):
        n = len(tips); xs = np.linspace(-hw, hw, 2 * n + 1); P = [(X - hw - 1.5, y0), ]; P += [(X - hw - 2.5, (y0 + y1) / 2)]
        for i in range(n): P += [(X + xs[2 * i] + (0 if i else -1), y1 + 5 * (0 if i == 0 else 1), 1 if i else 0), (X + xs[2 * i + 1] * .98 - 5, y1 - tips[i] * h * .62), (X + xs[2 * i + 1] * 1.06, y1 - tips[i] * h, 1), (X + xs[2 * i + 1] * .98 + 5, y1 - tips[i] * h * .62)]
        P += [(X + hw + 1, y1), (X + hw + 2.5, (y0 + y1) / 2), (X + hw + 1.5, y0)]
        g = shape(P); g = inter(g, box(0, 0, 300, y0)); R.add(col, g, z, s=S)
        if half: R.add('s', inter(g, box(X + hw * .30, 0, 300, 500)), 0, err=.5)
        return g
    # kwiat: światło z kosmkami
    C = V(X, 50); kos = lambda a, l, w: Lisc(C[0] + math.cos(rad(a)) * 25, C[1] + math.sin(rad(a)) * 9, a if math.sin(rad(a)) < 0 else a, l, w, 0, 0, 0, peak=.55, base=.36, vw=2, mw=2.4)
    R.group('kw', X, 60)
    for a in (-168, -146, -122, -101, -79, -58, -34, -12): kos(a, 33, 15).na(R, 'b' if int(a) % 4 else 3, 'c', side=1 if a < -90 else -1)
    R.group(None)
    # błona śluzowa → podśluzowa → mięśniówka okrężna → podłużna → surowicówka
    warstwa(5, 32, 168, 62, (.1, .1, .1), [SL((X + x, 74 + abs(x) * .2), (X + x * 1.02, 158), 3, 0, .5) for x in (-24, -16, -8, 0, 8, 16, 24)], 4)
    R.group('kw2', X, 60); R.add('e', ell(X, 56, 33, 13), 1); R.add('k', shape([(X + math.cos(t) * (25 if i % 2 else 17), 55 + math.sin(t) * (9 if i % 2 else 5.4)) for i, t in enumerate(np.linspace(0, 2 * math.pi, 19)[:-1])]), 0)
    for a in (172, 150, 127, 102, 78, 53, 30, 8): kos(a, 27, 15).na(R, 5, 'f', side=1 if a > 90 else -1)
    R.group(None)
    tr = [vein(spline(t), w, .8) for t, w in (('112,238 124,214 128,190 140,162', 5), ('126,206 142,196 150,178', 3.4), ('122,218 112,200 114,178', 3), ('190,240 180,216 184,190 176,160', 5), ('182,206 168,198 162,180', 3.4), ('183,214 194,198 192,176', 3), ('150,240 152,220 148,204', 3.6))]
    g = warstwa(4, 41, 244, 146, (1, .8, 1), [], 20); R.L[-2]['g'] = cut(R.L[-2]['g'], crotch(U(tr), .8))
    warstwa(3, 49, 310, 214, (.9, 1, .8, 1), [SL((X - 42, y), (X + 42, y), 2.8, .055) for y in range(224, 306, 9)], 20)
    warstwa('b', 56, 372, 282, (1, .8, 1, .9), [SL((X + x, 292 + (i % 2) * 5), (X + x * 1.01, 366), 2.8) for i, x in enumerate(range(-46, 50, 9))], 22)
    vs = [vein(spline(t), w, .8) for t, w in (('92,414 112,398 134,392 156,376', 5), ('112,398 116,382 128,368', 3.2), ('134,392 150,398 164,396', 3), ('208,412 192,396 186,376', 4.6), ('192,396 176,392 170,382', 3))]
    g = warstwa(2, 62, 420, 346, (1, .8, 1), [], 24); R.L[-2]['g'] = cut(R.L[-2]['g'], crotch(U(vs), .8))
    # przekrój łodygi: te same warstwy jako słoje
    for col, rx, ry in ((2, 64, 19), ('b', 57, 16.4), (3, 49, 13.6), (4, 40, 10.6), (5, 31, 7.8)): R.add(col, ell(X, 420, rx, ry), 1 if col == 2 else 0)
    R.add('k', shape([(X + math.cos(t) * (21 if i % 2 else 13), 420 + math.sin(t) * (4.6 if i % 2 else 2.6)) for i, t in enumerate(np.linspace(0, 2 * math.pi, 17)[:-1])]), 0)
    return R.fit(8).kotwica(X, 430)

# ---------------------------------------------------------------- GRUCZOŁY ŚLINOWE: winorośl na żuchwie-gałęzi
def grono(R, P, r, cols=(1, 2, 'b'), hl='c', cal=False):
    """grono: jagody w trzech warstwach (sąsiednie nigdy w tej samej), z połyskiem"""
    lay = [[], [], []]
    for x, y, q in P:
        used = {k for k in range(3) for a, b, c in lay[k] if math.hypot(a - x, b - y) < c + q - .4}
        k = next((k for k in (2, 1, 0) if k not in used), 0); lay[k].append((x, y, q))
    for k in range(3):
        if lay[k]: R.add(cols[k], U([circle(*z) for z in lay[k]]), 1); R.marks(hl, [SL((x - q * .55, y + q * .05), (x + q * .02, y - q * .56), q * .26, -.2) for x, y, q in lay[k]])
def rozloz(area, r0, r1, gap, seed, n=9000):
    rs = np.random.RandomState(seed); P = []; a, b, c, d = area.bounds
    for i in range(n):
        x, y, q = rs.uniform(a, c), rs.uniform(b, d), rs.uniform(r0, r1)
        if not area.contains(Point(x, y)) or any(math.hypot(x - u, y - v) < (q + w) * gap for u, v, w in P): continue
        P.append((x, y, q))
    return P
def lisc_winny(R, x, y, ang, sz, c1, c2):
    """liść winorośli: pięć klap, ząbkowany brzeg"""
    P = []
    for a, r in ((180, .16), (150, .62), (138, .80), (124, .64), (112, .50), (98, .78), (84, .96), (70, .78), (58, .56), (46, .60), (30, .84), (12, 1.0), (0, 1.16), (-12, 1.0), (-30, .84), (-46, .60), (-58, .56), (-70, .78), (-84, .96), (-98, .78), (-112, .50), (-124, .64), (-138, .80), (-150, .62)):
        P.append((math.sin(rad(a)) * r, -math.cos(rad(a)) * r, 1 if a in (180, 138, 112, 84, 58, 30, 0, -30, -58, -84, -112, -138) else 0))
    f = lambda g: place(g, x, y, ang, sz); g = f(shape(P, .03)); S = [SL((0, .02), (math.sin(rad(a)) * l, -math.cos(rad(a)) * l), .055 * sz, 0, .4) for a, l in ((0, .98), (42, .62), (-42, .62), (84, .74), (-84, .74), (130, .50), (-130, .50))]
    S2 = []
    for x_ in S: q = x_.map(f); q.w = .05 * sz; S2.append(SL(q.a + (q.b - q.a) * .13, q.b, q.w, 0, .35))
    R.add(c1, g, 1, s=S2); R.add(c2, cut(inter(g, f(box(0, -2, 2, 2))), *[z.geom() for z in S2]), 0, err=.4)
@okaz
def slinianki():
    R = Ryc('slinianki', 400, 380)
    lisc_winny(R, 262, 74, -28, 52, 2, 'b'); lisc_winny(R, 176, 316, 196, 44, 2, 'b')
    # małżowina uszna – liść
    er = shape('330,128! 316,108 312,76 322,42 346,22 370,30 380,58 372,88 352,106 344,124'); R.add(2, er, 1, s=[SL((334, 100), (362, 52), 4, c=(316, 38)), SL((342, 98), (350, 60), 3.4, c=(338, 70)), SL((358, 84), (366, 58), 3, .1)])
    # żuchwa – gałąź, na której wiszą kiście
    br = U(tube(spline('300,66 300,112 292,164 274,212 232,244 178,262 122,266 82,254 60,232'), [(0, 21), (.12, 17), (.4, 24), (.6, 21), (.9, 20), (1, 17)]), tube(spline('296,160 280,126 262,96 248,84'), [(0, 24), (.6, 13), (1, 5)]), ell(300, 60, 15, 9, -8)); br = crotch(br, 5)
    bs = [SL((296, 88), (288, 160), 2.8, -.03), SL((304, 98), (298, 150), 2.4, -.02), SL((284, 178), (258, 222), 2.8, -.06), SL((246, 240), (196, 262), 2.8, -.03), SL((206, 252), (160, 264), 2.4), SL((176, 268), (122, 270), 2.8, .02), SL((118, 260), (82, 250), 2.6, .03), SL((284, 142), (266, 110), 2.4, .03)]
    R.add(1, br, 2, s=bs, o=[(268, 214, 3), (74, 242, 2.6)])
    # przewody
    R.add('e', tube(spline('262,142 232,126 200,122 170,128'), [(0, 7), (1, 4)]), 1)
    R.add('e', tube(spline('214,292 176,286 130,262 96,226 78,204'), [(0, 6.5), (1, 4.6)]), 0)
    gr = [tube(spline(t), 3) for t in ('168,246 164,228 154,218', '134,246 130,226 118,214')]; R.add('e', U(gr), 1)
    # podjęzykowa, podżuchwowa, przyuszna z dodatkową
    grono(R, rozloz(shape('186,252 172,236 146,234 118,236 96,228 90,240 104,256 132,266 164,268'), 7.6, 9.4, .74, 3), 0)
    grono(R, rozloz(shape('268,268 242,262 214,274 198,292 204,318 230,334 260,328 276,304 280,284'), 10, 13, .72, 8), 0)
    grono(R, [(214, 118, 7.6), (226, 111, 6.6), (203, 112, 6.4)], 0)
    grono(R, rozloz(shape('302,98 326,120 340,152 340,190 330,226 312,240 298,214 280,190 262,166 254,142 270,122 284,104'), 11, 14.5, .72, 11), 0)
    return R.fit(8).kotwica(300, 60)

# ---------------------------------------------------------------- PODNIEBIENIE I CIEŚŃ GARDŁA: brama z liścia, języczek jak pąk, migdałki jak migdały
@okaz
def podniebienie():
    R = Ryc('podniebienie', 380, 360); X = 190; M = lambda g: mirror(g, X); mS = lambda S: smap(S, M)
    # płatki-zęby wokół łuku
    arc = spline('34,176 34,120 62,66 118,28 190,14 262,28 318,66 346,120 346,176')
    for i, t in enumerate(np.linspace(.035, .965, 14)):
        q, a = at(arc, t); w = 13 + 6 * abs(math.sin(math.pi * (t - .5))) ; g = place(shape([(-w, 12), (-w * 1.05, -4), (-w * .72, -15), (0, -18), (w * .72, -15), (w * 1.05, -4), (w, 12)]), q[0], q[1], a); R.add(6, g, 1, s=[SL(*(tuple(place(Point(*z), q[0], q[1], a).coords[0]) for z in ((0, -12), (0, 0))), 2.4, fine=1)])
    # ściana tylna gardła
    R.add('k', shape('96,300 92,220 110,172 150,150 190,156 230,150 270,172 288,220 284,300'), 0); R.marks('a', [SL((X + x, 196 + abs(x) * .2), (X + x, 262), 3) for x in (-44, -30, -16, 16, 30, 44)])
    # łuk podniebienno-gardłowy
    bk = shape('60,318! 62,232 78,176 120,136 190,122 260,136 302,176 318,232 320,318! 256,318! 262,262 262,222 246,196 218,184 190,196 162,184 134,196 118,222 118,262 124,318!'); R.add(1, bk, 1, s=[SL((X + sd * a, y0), (X + sd * b, y1), 3, .05 * sd) for sd in (1, -1) for a, y0, b, y1 in ((64, 188, 88, 300), (56, 178, 80, 222), (78, 210, 100, 304))])
    # migdałki: migdały w niszach
    for sd in (1, -1):
        c = V(X + sd * 103, 244); f = lambda g: place(g, c[0], c[1], sd * -5, .94); al = f(shape('0,-40! 13,-22 20,4 14,26 0,36 -14,26 -20,4 -13,-22'))
        R.add('e', al, 2, s=smap([SL((x, -20 + abs(x) * .8), (x * 1.3, 24 - abs(x) * .9), 2.8, 0) for x in (-10, -3.4, 3.4, 10)], f)); R.add('f', cut(inter(al, f(box(-30, -50, -2, 50))), *[z.geom() for z in smap([SL((x, -20 + abs(x) * .8), (x * 1.3, 24 - abs(x) * .9), 2.8, 0) for x in (-10, -3.4)], f)]), 0, err=.4)
    # język
    tg = shape('46,344 66,304 112,282 156,276 190,284 224,276 268,282 314,304 334,344'); R.add(3, tg, 2, s=[SL((X, 292), (X, 338), 4.6)] + [SL((X + sd * x, y), (X + sd * (x + 4), y + 10), 2.4, fine=i % 2) for sd in (1, -1) for i, (x, y) in enumerate(((16, 292), (34, 289), (52, 291), (70, 296), (88, 301), (106, 309), (26, 308), (44, 306), (62, 310), (80, 315), (98, 322), (18, 324), (36, 322), (54, 326), (72, 331)))])
    # liść podniebienia: szew = nerw główny, fałdy poprzeczne = nerwy boczne, języczek = koniuszek
    lf = shape('190,20 126,34 74,72 48,124 40,184 42,246 34,316! 86,316! 82,268 78,226 88,188 114,162 146,160 170,180 176,204! 174,226 180,246 190,256 200,246 206,226 204,204! 210,180 234,160 266,162 292,188 302,226 298,268 294,316! 346,316! 338,246 340,184 332,124 306,72 254,34')
    S = [SL((X, 34), (X, 176), 5, 0, .4), SL((X, 212), (X, 242), 3)]
    for sd in (1, -1):
        for y, l, dy, bw in ((58, 46, -8, .10), (76, 74, -8, -.07), (94, 96, -6, .06), (113, 110, 6, -.05), (131, 92, 14, -.05)):
            S.append(SL((X + sd * 6.5, y), (X + sd * l, y + dy), 3.6, bw * sd, .4))
        S += [SL((X + sd * 7, 150), (X + sd * 36, 154), 3, -.08 * sd), SL((X + sd * 124, 196), (X + sd * 128, 306), 3.4, -.03 * sd), SL((X + sd * 137, 186), (X + sd * 142, 296), 3, -.03 * sd), SL((X + sd * 116, 214), (X + sd * 114, 300), 2.8, -.03 * sd)]
    R.add(2, lf, 2, s=S); R.add('b', cut(inter(lf, box(0, 0, X, 400)), *[x.geom() for x in S]), 0, err=.35)
    # listki u stóp łuków
    for sd in (1, -1):
        for x, y, a, l in ((132, 330, -58, 50), (150, 326, -30, 54), (148, 336, 2, 46)): Lisc(X + sd * x * 1.0 - sd * 8, y, a if sd > 0 else 180 - a, l, l * .52, 0, sd * 20, 3, vw=2, mw=2.6).na(R, 'b' if y > 330 else 2, 3 if y > 330 else 'b', side=sd)
    return R.fit(8).kotwica(X, 330)

# ---------------------------------------------------------------- GARDŁO: pęd o zachodzących na siebie liściach (zwieracze od tyłu, szew = łodyga)
@okaz
def gardlo():
    R = Ryc('gardlo', 280, 440); X = 140; M = lambda g: mirror(g, X); mS = lambda S: smap(S, M)
    # przełyk
    es = spline('140,322 140,360 142,396 138,424'); R.add('a', tube(es, [(0, 48), (.3, 40), (1, 38)], cap=False), 1, s=[SL((X + x, 338), (X + x * .95, 418), 3) for x in (-13, -4.5, 4.5, 13)]); R.add('c', ell(138, 423, 19.5, 6), 1); R.add('k', shape([(138 + math.cos(t) * (13 if i % 2 else 8), 423 + math.sin(t) * (3.6 if i % 2 else 2.2)) for i, t in enumerate(np.linspace(0, 2 * math.pi, 15)[:-1])]), 0)
    # mięsień rylcowo-gardłowy: łodyżki z listkiem, wchodzą między zwieracze
    for sd in (1, -1):
        R.add('a', tube(spline(' '.join('%g,%g' % (X + sd * a, b) for a, b in ((122, 34), (108, 84), (90, 134), (62, 182), (40, 204)))), [(0, 7), (.6, 10), (1, 13)]), 1); Lisc(X + sd * 122, 40, -90 + sd * 24, 54, 28, 0, sd * 24, 3, vw=2, mw=2.6).na(R, 2, 'b', side=sd)
    # powięź gardłowo-podstawna
    R.add(4, shape('76,60! 98,44 140,34 182,44 204,60! 212,96 190,130 140,140 90,130 68,96'), 1, s=[SL((X + x, 50 + abs(x) * .16), (X + x * 1.05, 92), 2.6) for x in (-48, -34, -20, 20, 34, 48)])
    def zw(col, col2, up, lo, lat, rap, n, z=1, extra=None):
        """para liści: up/lo = krawędzie od szwu do boku, lat = (x,y0,y1) przyczep boczny, rap = (y0,y1) na szwie"""
        g = shape(up + ' ' + lo); S = []
        for i in range(n):
            f = (i + .5) / n; a = V(X - 4.5, rap[0] + (rap[1] - rap[0]) * f); b = V(lat[0], lat[1] + (lat[2] - lat[1]) * f); mid = (a + b) / 2 + V(0, (f - .5) * 10 + 4)
            S.append(SL(b + (a - b) * .07, a, 3.0 if i % 2 == 0 else 2.4, c=mid, fine=0))
        g2 = M(g); R.add(col, g2, z, s=mS(S)); R.add(col, g, z, s=S); R.add('s', cut(g2, *[x.geom() for x in mS(S)]), 0, err=.45)
        return g
    zw(3, 0, '140,58! 116,72 88,86 58,92!', '50,118 56,148! 84,146 114,154 140,170!', (62, 98, 142), (72, 160), 8, 1)
    # rogi kości gnykowej – pąki
    for sd in (1, -1): R.add('d', U(tube(np.array([(X + sd * 112, 196), (X + sd * 88, 200)]), 11), circle(X + sd * 114, 195, 9)), 1)
    zw('b', 0, '140,112! 114,144 82,174 44,188!', '38,200 46,214! 80,216 114,226 140,246!', (50, 192, 210), (128, 236), 8, 2)
    # chrząstka tarczowata: boczne krawędzie z rogami
    for sd in (1, -1): R.add('d', tube(spline(' '.join('%g,%g' % (X + sd * a, b) for a, b in ((104, 220), (94, 238), (98, 270), (92, 304), (78, 322)))), [(0, 6), (.3, 14), (.8, 14), (1, 7)]), 1)
    lo = zw(2, 0, '140,182! 112,208 80,232 46,240!', '40,274 54,318! 84,322 114,328 140,342!', (52, 246, 314), (198, 332), 10, 2)
    # trójkąt Killiana
    R.add('k', shape('140,296! 151,322! 140,318 129,322!'), 0)
    # szew gardła
    R.add(5, tube(spline('140,30 140,120 140,220 140,296'), [(0, 6), (.5, 5), (1, 2)]), 1); R.add('e', shape('140,18! 150,28 146,40 134,40 130,28'), 1)
    return R.fit(8).kotwica(138, 424)

# ---------------------------------------------------------------- PRZEŁYK: łodyga z trzema przewężeniami i oplatającym ją nerwem błędnym
@okaz
def przelyk():
    R = Ryc('przelyk', 280, 470); L = spline('118,30 120,92 114,170 116,252 128,322 144,372 158,400'); Q = resample(L, 600); N = norm(Q)
    con = (.075, .40, .79)
    def wf(t):
        w = 38
        for c in con: w -= 14 * math.exp(-((t - c) / .035) ** 2)
        return w
    # aorta: konar zahaczony o łodygę w drugim przewężeniu
    ao = spline('178,396 176,370 170,330 168,250 166,196 150,166 122,162 92,178 76,206'); R.add('a', tube(ao, [(0, 26), (.6, 30), (.85, 29), (1, 27)]), 2, s=[SL((174, 430), (168, 350), 2.8, .02), SL((180, 380), (176, 300), 2.4, .02), SL((162, 300), (160, 230), 2.8, .02), SL((176, 262), (172, 206), 2.4, .03)])
    # nerw błędny: wąs – część za łodygą
    ys = np.linspace(.10, .74, 300); W = []
    for ph, amp in ((0, 31), (math.pi, 29)):
        W.append(np.array([Q[int(t * 599)] + N[int(t * 599)] * amp * math.sin(ph + (t - .10) / .64 * 2 * math.pi * 1.75) * (.75 + .25 * math.sin(t * 9)) for t in ys]))
    fr = [np.cos(ph + (ys - .10) / .64 * 2 * math.pi * 1.75) for ph in (0, math.pi)]
    def seg(k, front):
        out = []; m = (fr[k] > 0) if front else (fr[k] <= .12); i = 0
        while i < len(m):
            if m[i]:
                j = i
                while j + 1 < len(m) and m[j + 1]: j += 1
                if j - i > 4: out.append(tube(W[k][max(0, i - 3):j + 4], 5.2))
                i = j + 1
            else: i += 1
        return out
    R.add('e', U(seg(0, 0)), 0); R.add('b', U(seg(1, 0)), 0)
    # żołądek: początek dzbana
    st = shape('136,392! 158,384 178,372! 190,350 214,338 240,348 256,376 258,412 250,440! 216,452 186,440 156,452 128,440 120,452! 126,420'); R.add(2, st, 1, s=[SL((206, 356), (228, 352), 2.8, -.1), SL((236, 366), (246, 402), 2.8, -.08), SL((150, 410), (146, 440), 3), SL((168, 408), (172, 436), 3), SL((188, 404), (200, 440), 3), SL((208, 396), (226, 436), 3)])
    # przepona: liść z otworem – tylna połowa, łodyga, przednia połowa
    c = Q[int(con[2] * 599)]; dg = shape('16,356! 42,326 90,308 134,303 184,307 234,324 264,360! 224,350 178,346 134,347 88,350 50,352')
    R.add('a', inter(dg, poly([(0, 280), (300, 280), (300, c[1] + 1), (0, c[1] - 3)])), 1); R.add('k', ell(c[0], c[1] - 1, 23, 8.5, 6), 0)
    body = tube(L, wf, n=260); S = []
    for x in (-.58, -.2, .2, .58):
        for a, b in ((.105, .36), (.44, .745), (.83, .985)):
            p = [Q[int(t * 599)] + N[int(t * 599)] * wf(t) / 2 * x * .82 for t in np.linspace(a, b, 5)]; S.append(SL(p[0], p[-1], 3.0, c=2 * p[2] - (p[0] + p[-1]) / 2))
    zz = [(100, 398), (134, 390), (141, 402), (146, 392), (152, 407), (158, 394), (164, 405), (170, 388), (176, 398), (200, 380), (200, 470), (90, 470)]
    R.add(3, cut(body, poly(zz)), 2, s=S); R.add('s', cut(inter(body, side(L, -1)), poly(zz), *[x.geom() for x in S]), 0, err=.45)
    # węzły w miejscach zwężeń
    for t in con[:2]:
        q, a = at(L, t); R.add('a', place(shape('-15,-5 0,-7.5 15,-5 16,2 14,6 0,8 -14,6 -16,2'), q[0], q[1], a - 90), 1, s=smap([SL((-10, -1), (10, -1), 2.4, .06)], lambda g: place(g, q[0], q[1], a - 90)))
    fp = cut(dg, ell(c[0], c[1] - 1, 21, 7.4, 6), poly([(c[0] - 20.6, c[1] - 3), (c[0] - 20.6, c[1] - 60), (c[0] + 20.6, c[1] - 60), (c[0] + 20.6, c[1] + 1)])); dS = []
    for x, y, x1, y1 in ((96, 318, 40, 340), (100, 326, 64, 342), (108, 311, 70, 318), (104, 338, 80, 344), (160, 313, 200, 316), (162, 321, 220, 330), (160, 331, 246, 348), (156, 340, 196, 343), (190, 320, 232, 334)): dS.append(SL((x, y), (x1, y1), 2.8, .04))
    R.add(2, fp, 2, s=dS)
    R.add(5, U(seg(0, 1)), 1); R.add(3, U(seg(1, 1)), 1)
    # listki na wąsach
    for k, i, a, l in ((0, 40, -28, 40), (1, 46, 206, 38), (0, 128, 200, 42), (1, 214, 204, 40), (0, 214, -30, 40)):
        q = W[k][i]; Lisc(q[0], q[1], a, l, l * .52, 0, 24 if a > 90 else -24, 2, vw=2, mw=2.6).na(R, 2, 'b', side=1 if a > 90 else -1)
    # górny koniec: rozchylone płatki i gwiazdkowate światło
    C = V(118, 28)
    for a in (-160, -132, -106, -78, -50, -22): Lisc(C[0] + math.cos(rad(a)) * 14, C[1] + math.sin(rad(a)) * 4, a, 27, 14, 0, 0, 0, peak=.55, base=.36, vw=1.8, mw=2.2).na(R, 2, 'b', side=1 if a < -90 else -1)
    R.add('c', ell(118, 30, 20, 7.6), 1); R.add('k', shape([(118 + math.cos(t) * (14.5 if i % 2 else 8.5), 30 + math.sin(t) * (5 if i % 2 else 3)) for i, t in enumerate(np.linspace(0, 2 * math.pi, 15)[:-1])]), 0)
    return R.fit(8).kotwica(170, 440)

# ---------------------------------------------------------------- DROGI ŻÓŁCIOWE: drzewko z ośmioma liśćmi (segmenty) i gruszką
@okaz
def drogi_zolciowe():
    R = Ryc('drogi-zolciowe', 360, 440)
    # osiem liści = osiem segmentów
    end = [((112, 72), -112, 70, 40, 0), ((140, 66), -74, 74, 42, 1), ((66, 104), -150, 72, 40, 1), ((62, 132), 166, 66, 38, 0), ((214, 78), -96, 60, 34, 0), ((262, 74), -58, 76, 42, 1), ((272, 108), -8, 74, 40, 0), ((194, 122), -44, 40, 24, 1)]
    for (x, y), a, l, w, c in end: Lisc(x, y, a, l, w, 0, 10 if a > -90 else -10, 5 if l > 50 else 3, peak=.42, base=.12, vw=2.4, mw=3.2).na(R, 2 if c else 'b', 'b' if c else 3, side=1 if a > -90 else -1)
    # dwunastnica: rozcięta łodyga z fałdami okrężnymi, brodawka większa
    du = tube(spline('112,340 116,372 116,402 104,432'), [(0, 50), (.5, 54), (1, 48)], cap=False); R.add(2, du, 1); wn = shape('98,352 114,346 130,354 132,386 124,414 106,420 98,404 100,378'); R.add('k', wn, 0); R.add(3, U([inter(slit(np.array([V(92, y), V(114, y + 5), V(138, y - 1)]) if False else spline('%g,%g %g,%g %g,%g' % (90, y, 114, y + 6, 140, y - 2)), 8, .5), grow(wn, 1)) for y in (360, 373, 386, 399, 411)]), 0)
    # przewód trzustkowy z boku
    pt_ = U(vein(spline('140,396 176,392 220,380 268,360 306,332'), 8.5, 1.6), *[vein(spline(t), 4, 1) for t in ('190,389 206,402 222,404', '214,382 220,364 234,352', '238,372 256,382 274,380', '258,364 262,346 274,336')]); R.add('e', crotch(pt_, 1.2), 1)
    # przewody żółciowe
    T_ = [tube(spline('176,150 177,196 177,250 184,306 176,356 146,392'), [(0, 15), (.4, 15), (.8, 14), (1, 11)])]
    for t, a, b_ in (('176,158 158,132 130,112', 12, 9), ('130,112 118,92 112,72', 8, 5), ('128,110 138,88 140,66', 7, 5), ('136,116 104,110 66,104', 9, 5), ('108,111 84,118 62,132', 7, 5), ('176,158 200,128 230,110', 12, 9), ('228,111 248,96 262,74', 8, 5), ('228,111 250,108 272,108', 8, 5), ('214,118 212,98 214,78', 7, 5), ('190,140 192,130 194,122', 6, 4.5)): T_.append(tube(spline(t), [(0, a), (1, b_)]))
    # przewód pęcherzykowy z fałdem spiralnym
    cy = spline('177,238 156,226 138,226 124,238'); T_.append(tube(cy, lambda t: 9 + 3.2 * math.sin(t * 24)))
    R.group('gb', 126, 236, a=2.2, t=8)
    gb = shape('128,230 114,240 98,262 74,286 54,312 50,340 66,358 92,356 112,336 124,306 132,276 138,250 138,236'); R.add('e', gb, 2); R.add(5, inter(move(grow(gb, -4), -2, -2.4), gb), 0, s=[SL((118, 262), (96, 318), 2.4, .06, fine=1), SL((108, 262), (82, 312), 2.4, .06, fine=1)]); R.marks('f', [SL((62, 322), (94, 276), 6, -.10), SL((58, 342), (59, 332), 4.6, -.1)])
    st = place(shape([(math.cos(rad(a)) * (10 if i % 2 == 0 else 4), math.sin(rad(a)) * (10 if i % 2 == 0 else 4), i % 2 == 0) for i, a in enumerate(range(0, 360, 36))], .2), 66, 352, 12); R.add('a', st, 1); R.group(None)
    R.add(5, crotch(U(T_), 2.4), 2, s=[SL((174, 176), (174, 232), 2.6, 0), SL((180, 262), (184, 320), 2.6, -.03)])
    R.add(5, circle(140, 394, 8.4), 2); R.add('k', circle(139, 394, 2.6), 0)
    return R.fit(8).kotwica(116, 430)

# ---------------------------------------------------------------- TRZUSTKA: liść, którego nerwem głównym jest przewód trzustkowy; dwunastnica jak łodyga
@okaz
def trzustka():
    R = Ryc('trzustka', 440, 340)
    # dwunastnica – podkowa
    du = spline('168,92 136,70 96,70 64,96 52,144 54,200 70,248 112,276 170,280 226,266'); S = []; Q = resample(du, 300); N = norm(Q)
    for i in range(27):
        t = .055 + .90 * i / 26; q = int(t * 299); S.append(SL(Q[q] - N[q] * 13, Q[q] + N[q] * 13, 2.6, .12, fine=0 if i % 2 == 0 else 1))
    R.add(3, tube(du, [(0, 34), (.12, 42), (.24, 34), (1, 31)]), 2, s=S); R.add('s', inter(tube(du, 31), side(du, 1)), 0, err=.5)
    for i, sz in ((0, 34), (299, 31)):
        a = math.degrees(math.atan2(*(tang(Q)[i][::-1]))); R.add('c', ell(Q[i][0], Q[i][1], sz * .24, sz * .56, a), 1); R.add('k', ell(Q[i][0], Q[i][1], sz * .13, sz * .36, a), 0)
    # wyrostek haczykowaty, potem naczynia krezkowe, na wierzchu trzustka
    def zraz(g, r=7.5): return U(g, *[circle(x, y, r * (1 + .18 * math.sin(i * 2.3))) for i, (x, y) in enumerate(resample(np.array(g.exterior.coords), int(length(np.array(g.exterior.coords)) / (r * 1.62)))[:-1])])
    un = zraz(shape('92,214 104,246 140,258 182,256 206,244 200,230 168,226 140,206 116,196'), 7); R.add('a', un, 1, s=[SL((112, 232), (136, 242), 2.4, .1), SL((146, 240), (176, 244), 2.4, .06), SL((126, 216), (150, 228), 2.4, .06)])
    R.add('a', tube(spline('202,116 200,170 204,230 200,314'), [(0, 13), (1, 11)]), 1); R.add('e', tube(spline('226,110 226,170 228,230 222,312'), [(0, 10), (1, 8)]), 1); R.add('k', ell(200, 314, 4.6, 2.4), 0)
    # tętnica śledzionowa: kręte pnącze nad górnym brzegiem
    sp = [(206 + 196 * t, 96 - 44 * t + 9 * math.sin(t * 25)) for t in np.linspace(0, 1, 60)]; 
    for t, sd, l in ((.12, -1, 34), (.30, -1, 38), (.50, -1, 36), (.70, -1, 34), (.88, -1, 30)):
        q, a = at(np.array(sp), t); Lisc(q[0], q[1], a - 62, l, l * .54, 0, 22, 2, vw=2, mw=2.6).na(R, 2, 'b', side=-1)
    R.add('a', tube(np.array(sp), [(0, 8), (1, 4)]), 1)
    ax = spline('80,214 112,196 146,168 184,146 232,134 290,122 350,100 408,66'); hw = lambda t: np.interp(t, [0, .10, .22, .34, .42, .55, .70, .85, .95, 1], [16, 46, 47, 30, 25, 30, 31, 24, 12, 1])
    A = resample(ax, 200); NN = norm(A); tt = np.linspace(0, 1, 200); core = soft(poly([tuple(A[i] + NN[i] * hw(tt[i])) for i in range(200)] + [tuple(A[i] - NN[i] * hw(tt[i])) for i in range(199, -1, -1)]), 5); pan = zraz(core, 7.5)
    main = [vein(np.array([A[i] for i in range(199, -1, -3)])[::-1], 9.5, 1.6)]; S = []
    for i, t in enumerate(np.linspace(.11, .92, 13)):
        q = int(t * 199); T = tang(A)[q]
        for sd in (1, -1):
            h = hw(t) * .80; e = A[q] + NN[q] * sd * h + T * h * .55; main.append(vein(bez(A[q], A[q] + NN[q] * sd * h * .45 + T * h * .05, e), 4.4, 1))
            t2 = t + .032
            if t2 < .93: q2 = int(t2 * 199); h2 = hw(t2) * .86; S.append(SL(A[q2] + NN[q2] * sd * 7, A[q2] + NN[q2] * sd * h2 + T * h2 * .5, 2.5, .05 * sd, fine=i % 2))
    acc = vein(spline('156,164 126,150 98,148 70,160'), 6, 1.6)
    R.add(2, pan, 2, s=S); R.add('b', cut(inter(pan, side(ax, -1, 80)), *[x.geom() for x in S if not x.f]), 0, err=.45)
    R.add(5, crotch(U(main), 1.2), 1); R.add('e', acc, 1); R.add(5, circle(75, 217, 7.4), 2); R.add('k', circle(74, 217, 2.4), 0); R.add('e', circle(69, 161, 5), 1)
    return R.fit(8).kotwica(204, 312)

# ---------------------------------------------------------------- OTRZEWNA: sieć większa jak koronkowy liść-fartuch; przez oczka widać jelita
@okaz
def otrzewna():
    R = Ryc('otrzewna', 360, 440)
    # jelita pod siecią
    ap = shape('70,150! 60,210 54,280 66,344 104,378 150,390 200,390 248,380 290,346 304,280 298,204 292,120! 236,176 170,196 112,184')
    R.add('k', grow(ap, -10), 0); mt = [tube(spline(' '.join('%g,%g' % (x, y + (7 if i % 2 else -7)) for i, x in enumerate(range(66, 312, 20)))), 17) for y in range(196, 384, 23)]
    R.add(3, inter(U(mt), grow(ap, -12)), 0)
    R.marks('4', [])
    # sieć: płat blady jak tłuszcz, koronka z dziurek, falbanka u dołu
    ed = spline('58,200 52,280 64,346 104,382 150,394 200,394 250,384 294,348 308,280 302,196'); om = U(ap, scallop(ed, 9.5)); S, O = [], []
    top = spline('76,152 112,184 170,196 236,176 290,122'); bot = spline('66,330 104,372 150,384 200,384 250,374 292,334')
    A, B = resample(top, 60), resample(bot, 60)
    n = 11
    for i in range(n):
        f = (i + .5) / n; k = int(f * 59); a, b_ = A[k], B[k]; S.append(SL(a + (b_ - a) * .035, a + (b_ - a) * .97, 3.4, .015 * (1 if i % 2 else -1), .35))
    for i in range(n + 1):
        f = min(.985, max(.015, i / n)); k = int(f * 59); a, b_ = A[k], B[k]; L_ = np.linalg.norm(b_ - a); m = int(L_ / 25)
        for j in range(m):
            g = (j + .62) / m; q = a + (b_ - a) * g; w = np.linalg.norm(A[min(59, k + 5)] - A[max(0, k - 5)]) * .5
            O.append((q[0], q[1], (5.6 if j % 2 == (i % 2) else 3.6) * (.8 + .35 * g)))
    for q in resample(ed, 39)[1:-1]: O.append((q[0] + (180 - q[0]) * .035, q[1] + (260 - q[1]) * .035, 2.5))
    R.group('siec', 180, 170, a=.8, t=9); R.add('f', om, 2, s=S, o=O)
    R.add('h', inter(om, poly([(0, 0), (180, 0), (176, 420), (0, 420)])), 0, err=.45); R.group(None)
    # tętnica żołądkowo-sieciowa: pnącze na krzywiźnie większej
    gv = spline('44,128 74,156 112,184 170,196 236,176 288,124 312,66'); R.add('a', tube(gv, [(0, 5), (.5, 6), (1, 3)]), 1)
    # żołądek
    st = shape('150,26 172,20! 186,14 214,2 252,4 284,30 298,72 290,112 262,146 216,170 168,178 122,170 84,152 56,136! 62,104! 92,112 124,104 146,84 154,56'); sS = []; con = resample(spline('190,18 220,8 252,12 280,34 291,72 284,108 258,140 214,163 168,171 124,163 86,146'), 60); NN = norm(con)
    for i in range(1, 59): sS.append(SL(con[i] + NN[i] * 2, con[i] + NN[i] * (13 if i % 3 == 0 else 7), 2.5, 0, .42, fine=0 if i % 3 == 0 else 1))
    ru = fold_slits(spline('178,40 172,72 156,106 122,134 88,138'), spline('244,26 268,66 256,112 210,146 126,152'), (.05, .28, .5, .72, .95), 2.2, 4, 3.6, (.05, .95)); R.add(2, cut(st, *ru), 2, s=sS)
    R.add(3, tube(spline('138,-34 142,-10 150,12 162,32'), [(0, 24), (.6, 23), (1, 28)], cap=False), 1, s=[SL((134, -22), (146, 18), 2.6, -.03), SL((143, -24), (158, 18), 2.6, -.03)]); R.add(5, cut(ell(138, -34, 19, 7.6, -8), ell(138, -35, 11, 3.6, -8)), 1); R.add('k', ell(138, -35, 11.4, 4, -8), 0)
    R.add('a', shape('50,104 60,98 72,104 72,132 64,142 50,136 46,120'), 1, s=[SL((58, 106), (57, 134), 2.4, .04)]); R.group('ws', 46, 118, a=2, t=7); R.add(3, tendril(50, 120, 176, 120, 1.4, -1, 2.0, 18, 3, -20)[0], 0); R.group(None)
    return R.fit(8).kotwica(60, 130)

# ---------------------------------------------------------------- DROGI MOCZOWE: dwie fasole na łodygach-moczowodach, pęcherz jak cebula, cewka jak korzeń
def nerka_mini(R, cx, cy, sd, tilt, s=1.0, cols=(2, 3, 'c'), tree=True):
    """nerka w małej skali; sd = +1: wnęka z prawej (nerka po lewej stronie obrazka)"""
    f = lambda g: place(scale(g, sd, 1), cx, cy, tilt * sd, s)
    bean = shape('0,-62 -24,-60 -42,-42 -49,-12 -48,18 -38,44 -18,60 4,58 20,42 23,22 14,8 11,-2 15,-14 24,-28 22,-48'); win = shape('-2,-46 -20,-44 -32,-28 -36,-8 -35,16 -26,34 -12,44 2,40 9,26 4,12 -2,2 0,-12 10,-26 8,-40')
    R.add('a', f(U(grow(bean, 2), move(bean, -5, 2))), 2); R.add(cols[0], f(cut(bean, win)), 1, s=smap([SL((math.cos(rad(a)) * 39 - 6, math.sin(rad(a)) * 51), (math.cos(rad(a)) * 43.5 - 6, math.sin(rad(a)) * 57), 2.4) for a in range(80, 292, 11)], f)); R.add(1, f(grow(win, .8)), 0)
    c = V(4, 0); cup = []
    for i, a in enumerate((-112, -146, 180, 146, 110)):
        u = V(math.cos(rad(a)), math.sin(rad(a))); r0, r1 = 17, (39 if abs(a) < 120 else 37); p0 = c + u * r0; L = np.array([p0, p0 + u * (r1 - r0)]); g = blade(L[::-1] if False else np.array([c + u * r1, c + u * r0]), 19, .3, .62, 1, .55); R.add(cols[1 + i % 2], f(g), 1, s=smap([SL(c + u * (r0 + 5) + V(-u[1], u[0]) * k * 1.2, c + u * (r1 - 4) + V(-u[1], u[0]) * k * 5, 2.2) for k in (-1, 0, 1)], f)); cup.append(tube(np.array([c, c + u * (r0 + 2)]), [(0, 8), (.7, 5), (1, 8)]))
    return f, U(cup, circle(5, 0, 9))
@okaz
def drogi_moczowe():
    R = Ryc('drogi-moczowe', 380, 470); X = 190
    # moczowody z węzłami w miejscach zwężeń i listkami
    kid = ((296, 88, -1, -9),); trees = []
    ks = spline('156,372 146,330 144,292 150,262'); R.add(5, tube(ks, [(0, 6), (1, 8.4)]), 1); R.add('e', ell(150, 262, 4.6, 2.2, 8), 0)
    q, a = at(ks, .5); Lisc(q[0], q[1], a - 62, 48, 26, 0, 30, 3, vw=2.2, mw=2.8).na(R, 2, 'b', side=-1)
    for cx, cy, sd, tl in kid:
        f, tr = nerka_mini(R, cx, cy, sd, tl, 1.12); p = f(Point(12, 0)).coords[0]; e = (X - sd * 34, 372)
        u = spline('%g,%g %g,%g %g,%g %g,%g %g,%g' % (p[0], p[1], p[0] + sd * 28, p[1] + 26, p[0] + sd * 36, p[1] + 110, p[0] + sd * 28, p[1] + 200, e[0], e[1])); trees.append((u, f(tr), sd))
        for t, s2, l in ((.36, -1, 46), (.52, 1, 40), (.70, -1, 42)):
            q, a = at(u, t); Lisc(q[0], q[1], a + s2 * sd * 128, l, l * .54, 0, -s2 * sd * 24, 3, vw=2.2, mw=2.8).na(R, 2, 'b', side=s2 * sd)
    for u, tr, sd in trees: R.add(5, crotch(U(tr, tube(u, lambda t: 8.5 + 9 * math.exp(-(t / .05) ** 2) - 2.6 * math.exp(-((t - .13) / .03) ** 2) - 2.6 * math.exp(-((t - .62) / .035) ** 2))), 2), 1)
    # nadnercza-listki
    Lisc(312, 26, 200, 56, 26, 0, -50, 3, vw=2, mw=2.6).na(R, 3, 'c', side=1)
    # cebula-pęcherz: łuski, okno, trójkąt pęcherza, zawartość
    R.group('ur', X, 306, a=3, t=7); R.add('a', tendril(X, 312, -96, 150, 1.6, 1, 2.1, 7, 2.4, 10)[0], 1); R.group(None)
    # cewka – korzeń
    R.add('a', crotch(U(vein(spline('190,424 189,444 193,466 188,492'), 15, 2.4), vein(spline('191,452 206,466 214,482'), 5, 1.2), vein(spline('191,460 176,472 168,488'), 5, 1.2), vein(spline('192,470 200,484 202,498'), 3.4, 1)), 1.6), 1)
    b1 = shape('190,298! 208,316 244,332 268,364 262,402 230,428 190,436 150,428 118,402 112,364 136,332 172,316'); R.add('a', b1, 2)
    b2 = shape('190,308! 204,322 234,338 254,366 248,400 222,422 190,428 158,422 132,400 126,366 146,338 176,322'); wn = shape('190,336 218,344 236,366 230,394 210,410 190,414 170,410 150,394 144,366 162,344')
    S = [SL((X + sd * a, b), (X + sd * c, d), 3, sd * bw) for sd in (1, -1) for a, b, c, d, bw in ((8, 322, 44, 350, .10), (52, 356, 50, 394, .10), (44, 404, 14, 421, .08), (4, 316, 6, 330, 0))]
    R.add('k', grow(wn, 1), 0); R.group('lvl', X, 414); R.add(5, inter(wn, box(100, 372, 280, 420)), 0); R.group(None)
    R.add(2, cut(b2, wn), 1, s=S); R.add('b', cut(grow(wn, 1.6), grow(wn, -.6)), 0)
    R.add('f', shape('162,378! 176,374 190,376 204,374 218,378! 206,392 194,412! 186,412! 174,392'), 1); R.marks('b', [SL((190, 382), (190, 404), 2), SL((178, 381), (185, 400), 1.8), SL((202, 381), (195, 400), 1.8)])
    return R.fit(8).kotwica(X, 480)

# ================================================================ WIADERKO I ZIELEŃ
WBODY = '-80,-150 -58,-134 -30,-126 0,-123.5 30,-126 58,-134 80,-150! 58,-10! 40,0 0,5 -40,0 -58,-10!'
@okaz
def wiadro_tyl():
    """to, co za roślinami: pałąk, tylna krawędź i ciemne wnętrze"""
    R = Ryc('wiadro-tyl', 200, 300)
    R.add(1, tube(spline('-75,-146 -84,-200 -62,-250 0,-274 62,-250 84,-200 75,-146'), [(0, 7), (.5, 8.5), (1, 7)]), 1)
    R.add('e', tube(spline('-30,-268 0,-274 30,-268'), [(0, 11), (.5, 13), (1, 11)]), 1, s=[SL((x, -276 + abs(x) * .16), (x + .5, -267 + abs(x) * .2), 2) for x in (-18, -9, 0, 9, 18)])
    R.add(3, ell(0, -150, 83, 25), 1); R.add('k', ell(0, -150, 74, 19.5), 0)
    return R.fit(6).kotwica(0, 0)

@okaz
def wiadro():
    """przód wiaderka: wycięta roślina, przez którą widać, ile jest w środku (grupa lvl rośnie od dna)"""
    R = Ryc('wiadro', 200, 200)
    body = shape(WBODY); R.add('b', grow(body, -5), 0)
    R.group('lvl', 0, -4); R.add(5, poly([(-52, -120), (52, -120), (52, -3), (-52, -3)]), 0); R.group(None)
    S = [SL((0, -7), (0, -78), 4.6)]
    for y, l, a, w in ((-20, 30, 34, 10), (-41, 33, 38, 10.5), (-62, 29, 44, 9.5)):
        for sd in (1, -1):
            p0 = V(sd * 4.6, y); d = V(sd * math.cos(rad(a)), -math.sin(rad(a))); S.append(SL(p0, p0 + d * l, w, -sd * .10, .46))
    for x, a, l, w in ((0, 0, 30, 10.5), (6, 33, 25, 9), (-6, -33, 25, 9)):
        p0 = V(x, -84 + abs(x) * .3); d = V(math.sin(rad(a)), -math.cos(rad(a))); S.append(SL(p0, p0 + d * l, w))
    for sd in (1, -1):  # boczne kłosy
        for i in range(5):
            y = -30 - i * 16.5; x = sd * (43 + i * 2.0); S += [SL((x, y), (x + sd * 6.5, y - 13), 6, 0), SL((x - sd * 3, y), (x - sd * 8.5, y - 12), 5.4, 0)]
        S.append(SL((sd * 51, -112), (sd * 53, -126.5), 6))
    dots = [(sd * x, y, r0) for sd in (1, -1) for x, y, r0 in ((17, -99, 2.6), (24, -14, 2.4), (27, -92, 1.9))]
    R.add(1, body, 2, s=S, o=dots)
    R.add('s', inter(body, shape('20,-160! 90,-170! 80,20! 10,20! 34,-30 40,-90')), 0, err=.4)
    # obręcz: przednia krawędź i dolny pasek, uszy
    lip = shape('-83,-151 -58,-134 -30,-126 0,-123.5 30,-126 58,-134 83,-151! 82,-138 58,-121.5 30,-113.5 0,-111 -30,-113.5 -58,-121.5 -82,-138!'); R.add(3, lip, 1, s=[SL((x, -124.6 + (x / 83.) ** 2 * 24 + 3), (x * 1.005, -124.6 + (x / 83.) ** 2 * 24 + 10.6), 2.1) for x in np.linspace(-70, 70, 29)])
    for sd in (1, -1):
        R.add('b', shape('%g,-145 %g,-143 %g,-128 %g,-121 %g,-128 %g,-143' % (sd * 76, sd * 81, sd * 79, sd * 74, sd * 69, sd * 70)), 1, s=[SL((sd * 75, -139), (sd * 74, -127), 2.4)])
    return R.fit(6).kotwica(0, 0)

@okaz
def lisc():
    R = Ryc('lisc', 200, 300); l = Lisc(0, 0, -90, 230, 118, 10, -34, 7, peak=.40, base=.10, vw=3.6, mw=5, gap=2.4, lean=.62); R.add('a', tube(curl(0, 26, -90, 40, 0, 6), [(0, 6), (1, 5)]), 1); l.na(R, 2, 'b', side=-1)
    return R.fit(6).kotwica(0, 0)

@okaz
def lisc_waski():
    R = Ryc('lisc-waski', 200, 300); l = Lisc(0, 0, -90, 250, 66, 26, -70, 9, peak=.42, base=.16, vw=2.8, mw=4, gap=2, lean=.9); R.add('a', tube(curl(-2, 24, -86, 34, 0, 6), [(0, 6), (1, 5)]), 1); l.na(R, 2, 'b', side=1)
    return R.fit(6).kotwica(0, 0)

@okaz
def paproc():
    """liść pierzasty o obłych listkach (znajoma „alga” ze starego wystroju, teraz złożona wzdłuż nerwu)"""
    R = Ryc('paproc', 220, 320); L = curl(0, 0, -90, 270, 8, -52); n = 8; lf = []; rg = []; sl = []
    for i in range(n):
        t = .13 + .74 * i / (n - 1); q, a = at(L, t); l = 72 * (.55 + .45 * math.sin(math.pi * (t * .86 + .12))); w = l * .335
        for sd in (1, -1):
            M = curl(q[0], q[1], a + sd * (62 - 20 * t), l, 0, -sd * 34); g = blade(M, w, .58, .30, 1, .42); (rg if sd > 0 else lf).append(g); r = resample(M, 21); sl.append(SL(r[4], r[17], 2.8, c=2 * r[10] - (r[4] + r[17]) / 2))
    q, a = at(L, .97); M = curl(q[0], q[1], a, 40, 0, -20); g = blade(M, 19, .55, .3, 1, .45); r = resample(M, 21); sl.append(SL(r[4], r[16], 2.6))
    st = tube(L, [(0, 9), (.5, 6.5), (1, 4)]); R.add(2, U(st, lf, rg, g), 1, s=sl); R.add('b', cut(U(rg), *[x.geom() for x in sl]), 0, err=.35)
    return R.fit(6).kotwica(0, 0)

@okaz
def galazka():
    """gałązka o okrągłych listkach (jak eukaliptus)"""
    R = Ryc('galazka', 220, 300); L = curl(0, 0, -90, 250, -10, 60)
    for i in range(6)[::-1]:
        t = .16 + .76 * i / 5; q, a = at(L, t); l = 58 * (1 - .42 * t)
        for sd in (1, -1):
            Lisc(q[0], q[1], a + sd * (64 - 14 * t), l, l * .74, 0, -sd * 22, 2, peak=.52, base=.10, vw=2.4, mw=3, lean=.5).na(R, 'b' if (i + (sd > 0)) % 2 else 2, 3 if (i + (sd > 0)) % 2 else 'b', side=sd)
    q, a = at(L, .98); Lisc(q[0], q[1], a, 34, 24, 0, 10, 1, peak=.5, base=.12, vw=2.2, mw=2.8).na(R, 2, 'b'); R.add('a', tube(L, [(0, 6.5), (1, 2.6)]), 1)
    return R.fit(6).kotwica(0, 0)

@okaz
def jagody():
    """gałązka z jagodami"""
    R = Ryc('jagody', 200, 260); L = curl(0, 0, -90, 210, 14, -60); st = [tube(L, [(0, 5.5), (1, 2.4)])]; B = []
    for i in range(7):
        t = .3 + .66 * i / 6; q, a = at(L, t); sd = 1 if i % 2 else -1; M = curl(q[0], q[1], a + sd * 58, 30 * (1.2 - .5 * t), 0, -sd * 40); st.append(tube(M, 2.6)); B.append((M[-1], 11.5 * (1.15 - .35 * t), i))
    for t, sd in ((.10, 1), (.2, -1)):
        q, a = at(L, t); Lisc(q[0], q[1], a + sd * 52, 66, 32, 0, -sd * 30, 3, vw=2.2, mw=3).na(R, 2, 'b', side=sd)
    R.add('a', U(st), 1)
    for p, q, i in B:
        R.add(5 if i % 3 else 'e', circle(p[0], p[1], q), 1); R.marks('f' if i % 3 else 5, [SL(p + V(-.52, .1) * q, p + V(.05, -.56) * q, q * .22, -.2)]); R.marks('a', [SL(p + V(.3, .36) * q, p + V(.62, .1) * q, q * .12, .1, fine=1)])
    return R.fit(6).kotwica(0, 0)

@okaz
def slonce():
    """tarcza słońca z wyciętymi promykami"""
    R = Ryc('slonce', 220, 220); S = []
    for i in range(48):
        a = i / 48 * 2 * math.pi; v = V(math.cos(a), math.sin(a)); S.append(SL(v * 90.5, v * (97 if i % 2 else 81), 2.6 if i % 2 else 3.2, 0, .6))
    R.add(5, circle(0, 0, 103), 1, s=S); return R.fit(5).kotwica(0, 0)

@okaz
def lodyga():
    """łodyga z dwoma listkami – łączy narządy z wiaderkiem"""
    R = Ryc('lodyga', 100, 320); L = curl(0, 0, -96, 270, 26, -10); R.add('a', tube(L, [(0, 9), (1, 6)]), 1)
    for t, sd, l in ((.36, -1, 54), (.6, 1, 48)):
        q, a = at(L, t); Lisc(q[0], q[1], a + sd * 50, l, l * .5, 0, -sd * 26, 3, vw=2.2, mw=3).na(R, 2, 'b', side=sd)
    return R.fit(6).kotwica(0, 0)

@okaz
def nasiona():
    """nasiona w locie"""
    R = Ryc('nasiona', 120, 160); g = []; S = []
    for i, (x, y, a, l) in enumerate(((0, 0, 20, 15), (-22, 20, 60, 12), (-34, 48, 100, 13), (-36, 78, 78, 11), (-26, 106, 40, 14), (-6, 128, 10, 11))):
        t = blade(curl(x, y, a, l, 0, 10), l * .5, .5, .1, 1, .6); g.append(t)
    R.add(2, U(g), 1); return R.fit(5).kotwica(0, 0)

# ================================================================ WIADERKO Z 😏: wiśnie, nasiona w drodze, stokrotka; drobiazgi wzrostu: kwiat, pąk
def szew(L, w0, amp, k, ph=0, n=160):
    """linia owijająca się wokół łodygi: osobno odcinki z przodu i z tyłu"""
    R = resample(L, n); N = norm(R); t = np.linspace(0, 1, n); a = np.sin(t * math.pi * k + ph); Q = R + N * (a * amp * np.minimum(1, np.minimum(t, 1 - t) / .06))[:, None]; f = np.cos(t * math.pi * k + ph) > 0; F, B = [], []; i = 0
    while i < n - 1:
        j = i
        while j < n - 1 and f[j] == f[i]: j += 1
        if j - i > 1: (F if f[i] else B).append(tube(Q[i:j + 1], w0))
        i = j
    return U(F) if F else None, U(B) if B else None

@okaz
def wisnie():
    """para jąder na powrózkach = wiśnie na ogonkach: lewe (po prawej stronie obrazka) wisi niżej; jedno całe, jedno przekrojone"""
    R = Ryc('wisnie', 260, 270); J = (112, 14)
    A = lambda g: place(g, 62, 138, 10); B = lambda g: place(g, 170, 172, -9)
    # powrózki nasienne: łodyga i owijający ją nasieniowód
    La = spline('112,14 100,36 84,60 76,84 74,100'); Lb = spline('112,14 128,40 146,70 156,102 158,128')
    for L, k in ((La, 3.4), (Lb, 4.2)):
        f, b = szew(L, 3.4, 5.2, k, .5); R.add(5, b, 1); R.add('a', tube(L, [(0, 7), (.5, 6), (.86, 7), (1, 11)]), 1); R.add(5, f, 1)
    # --- jądro całe: owoc z połyskiem, najądrze jak listek wzdłuż boku
    owoc = shape('4,-42 20,-39 35,-22 38,2 30,28 12,43 -10,43 -28,30 -37,6 -34,-20 -18,-39')
    R.add('e', A(owoc), 2); R.add(5, A(inter(owoc, move(grow(owoc, -2.4), 2.6, -2.6))), 0)
    R.marks('f', smap([SL((14, -30), (28, -8), 6, -.16), SL((29.5, -1), (29, 7), 4.4, -.1)], A))
    R.marks('e', smap([SL((-22, 14), (-6, 34), 2.4, .16), SL((-24, 0), (-19, 14), 2, .1)], A))
    naj = shape('8,-50! 2,-55 -16,-54 -34,-42 -45,-20 -47,6 -40,30 -26,47 -12,52! -20,42 -30,28 -35,6 -31,-18 -20,-34 -6,-42 6,-43!')
    R.add('a', A(naj), 1, s=smap([SL((-45.5 + 13 * abs(math.sin(rad(a))) ** 2, -math.sin(rad(a)) * 41), (-34.5 + 13 * abs(math.sin(rad(a))) ** 2, -math.sin(rad(a)) * 34), 2.3, .12) for a in range(-52, 58, 13)], A))
    R.add(2, A(U([circle(x, y, r) for x, y, r in ((-24, -45, 8), (-13, -51, 8.4), (-1, -51.5, 8), (9, -47, 6.6))])), 1); R.marks('c', smap([SL((x - 4, y + .5), (x + 1, y - 4.4), 1.8, -.2) for x, y in ((-24, -45), (-13, -51), (-1, -51.5))], A))
    # nasieniowód wychodzi z ogona najądrza i wraca do powrózka
    R.add(5, A(tube(spline('-14,51 -28,52 -44,38 -53,12 -52,-16 -42,-42 -22,-60 -2,-66 12,-52'), [(0, 5.4), (.5, 4), (1, 3.4)])), 1)
    # --- jądro przekrojone: osłonka biaława, zraziki zbiegające się w śródjądrzu, w nich nasiona
    ow = shape('-4,-46 -22,-42 -37,-23 -40,3 -31,30 -12,46 12,46 30,32 39,6 36,-20 20,-41')
    nj = shape('-10,-55! -2,-60 16,-59 36,-46 48,-22 50,6 43,32 28,50 12,56! 21,45 32,30 37,6 33,-18 21,-35 6,-44 -6,-46!')
    R.add('a', B(U(grow(ow, 1.6), move(ow, 3, 3))), 2); R.add('f', B(ow), 1); inn = grow(ow, -4.6); R.add('k', B(inn), 0)
    M = V(27, -12); P = []; Sq = []
    ang = [214, 197.5, 181.5, 166, 151, 136, 121, 105.5]; inn2 = grow(inn, -2.2)
    for i, a in enumerate(ang):
        d = V(math.cos(rad(a)), math.sin(rad(a))); a2 = 8.0
        w = poly([tuple(M + d * 9)] + [tuple(M + V(math.cos(rad(a + q)), math.sin(rad(a + q))) * 120) for q in (-a2, 0, a2)]); g = inter(w, inn2); g = max(g.geoms, key=lambda x: x.area) if g.geom_type == 'MultiPolygon' else g; g = soft(g, 1.7); P.append(g)
        far = LineString([tuple(M + d * 8), tuple(M + d * 140)]).intersection(g); r1 = far.length + 9 if not far.is_empty else 40; n = V(-d[1], d[0]); W = []
        for t in np.linspace(.34, .9, 4 if r1 > 52 else 3): q = M + d * (r1 * t); W.append(SL(q - d * 4.6 + n * (1.1 if len(W) % 2 else -1.1), q + d * 4.6 + n * (-1.1 if len(W) % 2 else 1.1), 3.9, .1, .42))
        R.add((3, 'c')[i % 2], B(g), 1); R.marks(5, smap(W, B))
    # śródjądrze z siecią i przewodziki do głowy najądrza
    med = shape('33,-34 25,-26 21,-12 23,4 30,14 36,8 37,-10 37,-24'); R.add('f', B(med), 1, o=smap([(29.5, -24, 1.7), (26.5, -15, 1.8), (32, -15, 1.7), (28, -5, 1.8), (33, -3, 1.6), (31, 6, 1.5)], B))
    R.add('a', B(nj), 1, s=smap([SL((48.5 - 13.5 * abs(math.sin(rad(a))) ** 2, -math.sin(rad(a)) * 45), (37 - 13 * abs(math.sin(rad(a))) ** 2, -math.sin(rad(a)) * 37), 2.3, -.12) for a in range(-52, 60, 13)], B))
    R.add(2, B(U([circle(x, y, r) for x, y, r in ((25, -50, 8.4), (13, -56, 8.8), (0, -56.5, 8.4), (-11, -51.5, 6.8))])), 1); R.marks('c', smap([SL((x - 4, y + .5), (x + 1, y - 4.6), 1.8, -.2) for x, y in ((25, -50), (13, -56), (0, -56.5))], B))
    R.add(5, B(tube(spline('14,55 30,57 47,41 57,14 56,-16 46,-44 26,-66 4,-72 -8,-58'), [(0, 5.4), (.5, 4), (1, 3.4)])), 1)
    # listki przy ogonkach
    Lisc(114, 15, -14, 74, 34, 0, 40, 4, vw=2.4, mw=3.2).na(R, 2, 'b', side=1); Lisc(108, 14, 196, 58, 27, 0, -44, 3, vw=2.2, mw=3).na(R, 'b', 3, side=-1); R.add('a', ell(111, 14, 7.5, 5.4), 1)
    return R.fit(8).kotwica(J[0], J[1])

@okaz
def kwiatek():
    """kwiat, który rozkwita razem z postępem"""
    R = Ryc('kwiatek', 60, 60)
    for a in range(5):
        L = curl(math.cos(rad(a * 72 - 90)) * 4, math.sin(rad(a * 72 - 90)) * 4, a * 72 - 90, 25, 0, 14); g = blade(L, 21, .60, .30, 1, .42); r = resample(L, 41); R.add(6, g, 1, s=[SL(r[8], r[30], 2.2)]); R.add('d', blade(L, 21, .60, .30, 1, .42, side=1), 0, err=.35)
    R.add(5, U([circle(math.cos(a) * 5.4, math.sin(a) * 5.4, 2.7) for a in np.linspace(0, 2 * math.pi, 9)[:-1]], circle(0, 0, 5)), 1); R.add('e', circle(.4, .3, 2.4), 0)
    return R.fit(4).kotwica(0, 0)

@okaz
def pak():
    """pąk: jeszcze nie wiadomo, co z niego wyrośnie"""
    R = Ryc('pak', 80, 130); st = spline('40,122 42,96 40,70 38,56'); R.add('a', tube(st, [(0, 6), (1, 5)]), 1)
    Lisc(41, 100, -20, 42, 21, 0, 46, 2, vw=2.2, mw=2.8).na(R, 2, 'b', side=1); Lisc(41, 88, 204, 38, 19, 0, -46, 2, vw=2.2, mw=2.8).na(R, 'b', 3, side=-1)
    b = shape('38,6! 50,20 56,38 50,54 38,60 26,54 20,38 26,20'); R.add(5, b, 1, s=[SL((38, 12), (38, 40), 2.2, 0), SL((44, 21), (47, 40), 2, -.05), SL((32, 21), (29, 40), 2, .05)])
    for sd in (1, -1): R.add(2 if sd > 0 else 'b', shape('%g,64 %g,60 %g,46 %g,28! %g,40 %g,50 %g,56' % tuple(38 + sd * x if i % 2 == 0 else x for i, x in enumerate((0,)))) if False else poly([(38, 65), (38 + sd * 12, 62), (38 + sd * 20, 50), (38 + sd * 19, 30), (38 + sd * 11, 42), (38 + sd * 2, 50), (38 - sd * 2, 58)]).buffer(1.6).buffer(-.6), 1)
    return R.fit(5).kotwica(40, 122)

@okaz
def galaz():
    """gałąź wygięta w łuk (w lewo): na jej końcu wiszą wiśnie"""
    R = Ryc('galaz', 260, 240); L = spline('214,232 212,170 196,110 160,64 108,40 54,42'); w = [(0, 11), (.5, 8.5), (1, 5)]
    for t, sd, l in ((.30, 1, 60), (.47, -1, 66), (.62, 1, 56), (.80, -1, 54)):
        q, a = at(L, t); Lisc(q[0], q[1], a - sd * 52, l, l * .52, 0, sd * 28, 3, vw=2.2, mw=3).na(R, 2 if sd > 0 else 'b', 'b' if sd > 0 else 3, side=sd)
    R.add('a', tube(L, w), 1, s=[SL((213, 210), (212, 176), 2, .03), SL((206, 146), (194, 112), 2, .05), SL((176, 82), (152, 62), 1.8, .05)])
    return R.fit(6).kotwica(214, 228)

@okaz
def stokrotka():
    """komórka jajowa z wieńcem promienistym = stokrotka"""
    R = Ryc('stokrotka', 80, 80); n = 14
    for k, c1, c2 in ((0, 4, 'd'), (1, 6, 'd')):
        for i in range(k, n, 2):
            a = i * 360 / n - 90; L = curl(math.cos(rad(a)) * 9, math.sin(rad(a)) * 9, a, 21 + (i % 3) * 1.2, 0, 10); g = blade(L, 11.5, .62, .34, 1, .45); r = resample(L, 31); R.add(c1, g, 1, s=[SL(r[7], r[21], 1.8)]); R.add(c2, blade(L, 11.5, .62, .34, 1, .45, side=1), 0, err=.35)
    R.add('f', circle(0, 0, 13.4), 1, s=[SL(V(math.cos(t), math.sin(t)) * 9.6, V(math.cos(t), math.sin(t)) * 12.2, 1.5, fine=1) for t in np.linspace(0, 2 * math.pi, 25)[:-1]]); R.add(5, circle(0, 0, 9), 1, o=[(math.cos(i * 2.39996) * 2.15 * math.sqrt(i + .4), math.sin(i * 2.39996) * 2.15 * math.sqrt(i + .4), .78) for i in range(13)])
    return R.fit(4).kotwica(0, 0)

def siewki(name, path, n, l0, l1, skip=0):
    """nasiona w drodze: wzdłuż krzywej, coraz większe ku celowi, każde trochę inaczej obrócone"""
    R = Ryc(name, 400, 400); L = spline(path, step=2); rs = np.random.RandomState(12); A = []; B = []; S = []
    for i in range(n):
        t = i / (n - 1); u = 1 - (1 - t) ** 1.12; q, a = at(L, min(.995, u)); l = l0 + (l1 - l0) * t; o = V(-math.sin(rad(a)), math.cos(rad(a))) * (rs.uniform(-1, 1) * 4.2 * (1 - t * .6))
        M = curl(q[0] + o[0], q[1] + o[1], a + rs.uniform(-26, 26) * (1 - t), l, 0, rs.uniform(-20, 20)); g = blade(M, l * .56, .36, .12, 1, .7); (B if i % 3 == 1 else A).append(g); r = resample(M, 21); S.append(SL(r[5], r[13], l * .10))
    R.add(2, U(A), 1); R.add(1, U(B), 1); return R.fit(4)

@okaz
def siew():
    """droga nasion od wiśni do kwiatu jajowodu (komputer); układ = jednostki sceny"""
    return siewki('siew', '-266,-318 -302,-404 -284,-508 -206,-588 -80,-622 60,-618 186,-572 270,-486 304,-384 308,-300 300,-228', 23, 8, 18).kotwica(0, 0)

@okaz
def siew_t():
    """ta sama droga na telefonie: pętla w wolnym pasie nad tytułem"""
    return siewki('siew-t', '-278,74 -268,50 -252,32 -233,23 -216,26 -204,38 -197,52', 9, 6, 11).kotwica(0, 0)

# ---------------------------------------------------------------- JAMA USTNA (spokojnie, anatomicznie): łuk zębowy górny widziany od dołu, podniebienie = liść
@okaz
def luk_zebowy():
    R = Ryc('luk-zebowy', 320, 340); hp = '0,40 34,44 68,64 90,98 101,142 106,190 104,238'
    P = resample(spline(' '.join('%g,%s' % (160 + float(q.split(',')[0]), q.split(',')[1]) for q in hp.split())), 600); ln = length(P); T = tang(P)
    W = [8.6, 6.6, 7.6, 7.0, 6.8, 10.2, 9.4, 8.4]; dep = [23, 21, 29, 36, 36, 44, 42, 36]; k = ln / sum(W); pos = 0; teeth = []; gums = []
    prof = ['-.50,.44! -.47,-.30 -.30,-.52 0,-.58 .30,-.52 .47,-.30 .50,.44! .26,.52 0,.54 -.26,.52', '-.50,.42! -.46,-.30 -.26,-.52 0,-.58 .28,-.50 .46,-.26 .50,.42! .24,.52 0,.54 -.24,.52', '-.48,.26 -.42,-.22 -.16,-.56 .02,-.64 .22,-.52 .44,-.16 .48,.26 .26,.50 0,.56 -.26,.50',
            '-.46,.30 -.50,-.10 -.40,-.42 0,-.55 .40,-.42 .50,-.10 .46,.30 .28,.48 0,.53 -.28,.48', '-.46,.30 -.50,-.10 -.40,-.42 0,-.54 .40,-.42 .50,-.10 .46,.30 .28,.48 0,.53 -.28,.48',
            '-.48,.28 -.50,-.30 -.34,-.50 0,-.47 .34,-.50 .50,-.28 .47,.34 .28,.52 0,.48 -.26,.50', '-.47,.28 -.50,-.28 -.34,-.50 0,-.47 .32,-.49 .48,-.26 .44,.32 .26,.51 0,.48 -.26,.49', '-.45,.26 -.48,-.24 -.30,-.48 .04,-.48 .36,-.42 .46,-.16 .38,.32 .16,.49 -.10,.49 -.32,.44']
    fis = [[((-.34, .02), (.34, .02), .11, 0)], [((-.32, .02), (.32, .02), .11, 0)], [((-.02, -.40), (0, .26), .10, .06)], [((-.30, .02), (.30, .02), .12, -.06)], [((-.30, .02), (.30, .02), .12, -.06)],
           [((-.34, -.10), (.02, .04), .10, .1), ((.02, .04), (.34, -.06), .10, .1), ((-.02, -.40), (.0, -.04), .09, .06), ((.06, .10), (.02, .42), .09, .06)], [((-.32, -.08), (.02, .05), .10, .1), ((.02, .05), (.32, -.06), .10, .1), ((0, -.40), (0, -.04), .09, .06), ((.04, .11), (0, .42), .09, .06)], [((-.28, -.04), (.26, .02), .11, .08), ((.02, -.36), (.02, -.06), .09, 0)]]
    for j, w in enumerate(W):
        m = pos + w / 2; pos += w; i = min(599, int(m / sum(W) * 599)); q = P[i]; a = math.degrees(math.atan2(T[i][1], T[i][0])); ww = w * k * .97; d = dep[j]
        f = lambda g, q=q, a=a, ww=ww, d=d: move(rot(scale(g, ww, d), a), q[0], q[1]); teeth.append((f(shape(prof[j], .03)), smap([SL(x, y, wd * min(ww, d) * 1.0, bw) for x, y, wd, bw in fis[j]], f), j)); gums.append(f(ell(0, 0, .60, .66)))
    mir = lambda g: mirror(g, 160)
    # dziąsło: ciemna podkowa z falistym brzegiem
    R.add('a', crotch(U(gums, [mir(g) for g in gums], tube(P, 30), mir(tube(P, 30))), 5), 2)
    # podniebienie twarde i miękkie: liść z szypułką-języczkiem
    lf = shape('160,58! 188,72 212,104 224,148 226,196 218,238 196,266 172,276 163,284! 157,284! 148,276 124,266 102,238 94,196 96,148 108,104 132,72')
    R.add('a', tube(spline('160,262 161,286 158,304 161,320'), [(0, 8), (.6, 8.5), (1, 12)]), 1)
    S = [SL((160, 78), (160, 262), 5, 0, .42)]
    for i, (y, l, r_) in enumerate(((92, 24, 10), (106, 36, 12), (121, 44, 12), (137, 50, 10))):  # fałdy podniebienne poprzeczne – z przodu gęste i faliste
        for sd in (1, -1): S.append(SL((160 + sd * 6, y), (160 + sd * l, y - 5 + i * 1.5), 4.2 - i * .3, c=(160 + sd * l * .5, y - r_)))
    for i, (y, l) in enumerate(((160, 54), (184, 54), (208, 48), (230, 38))):  # nerwy liścia ku otworom podniebiennym
        for sd in (1, -1): S.append(SL((160 + sd * 6, y + 12), (160 + sd * l, y - 12), 3.2, c=(160 + sd * l * .55, y + 8)))
    R.add(2, lf, 1, s=S); R.add('b', cut(inter(grow(lf, -.2), box(160, 0, 320, 400)), *[x.geom() for x in S]), 0, err=.35)
    for g, S_, j in teeth:
        for m in (lambda x: x, mir):
            R.add(6, m(g), 1); R.marks('c', smap(S_, m))
    return R.fit(8).kotwica(160, 318)

if __name__ == '__main__':
    import sys
    # do przerysowania (wyglądały jak twarz, paszcza albo owad) – nie trafiają na stronę
    CZEKA = ('jama-ustna', 'podniebienie', 'gardlo', 'jezyk')
    ZAPAS = ('jagody', 'nasiona')  # narysowane, jeszcze nieużyte w żadnej scenie
    L = sys.argv[2:] or [k for k in OK if k not in CZEKA + ZAPAS]; dump([OK[k]() for k in L], sys.argv[1])
