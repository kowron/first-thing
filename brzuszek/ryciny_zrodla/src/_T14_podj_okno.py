# ================= PRAWA STRONA RYSUNKU: okno po usunięciu błony śluzowej =================
OKB = [(31, 420), (44, 413), (54.6, 402.6), (62.4, 389), (69.4, 364), (74, 339), (77.6, 309), (80.6, 282), (82.6, 261), (82, 246), (76, 236.6), (64, 231), (52, 232)]
OKP = [(36, 246), (30, 266), (24, 288), (15, 306), (11, 322), (10, 344), (11, 366), (13.4, 384), (17, 396), (22, 406), (26, 416)]
okb = Wg(Q(OKB + OKP), 6)
uo = uzyj(S, 'okn', gl(okb, 3))
uo(fill='musc'); uo(fill='cc', fop=.6)                                 # głębia za tylnym brzegiem mięśnia
S.add('<g %s>' % uo.clip)
# wewnętrzna powierzchnia żuchwy: jasny pas przy bocznym brzegu okna
bon = Q([(30, 424), (45, 415), (56, 404), (64, 390), (71, 365), (75.6, 340), (79.4, 310), (82.4, 283), (84.6, 256)])
S.path(smooth(bon), stroke='cc', sw=17, sop=.7); S.path(smooth(bon), stroke='bone', sw=15)
S.path(smooth([(x + 2, y) for x, y in bon]), stroke='bg', sw=5, sop=.6)
# mięsień żuchwowo-gnykowy: podłoga; włókna od żuchwy przyśrodkowo i nieco ku tyłowi, wolny brzeg tylny
MYL = [Q(q_) for q_ in ([(32, 415), (21, 402), (8, 380)], [(47, 404), (33, 385), (6, 358)], [(57.6, 386), (41, 364), (10, 336)], [(64, 361), (49, 338), (18, 311)], [(68.6, 336), (54, 313), (22, 287)],
                        [(72.4, 311), (58, 292), (26, 271)], [(75, 290), (62, 275), (29, 258)], [(76.4, 277), (63, 264.6), (31, 250)])]
miesien(S, 'myl', MYL, ton=.95, ton2=.3, n=54, seed=6, kontur=0, sk=.55, moc=.35, rzut=(.8, -2.6, 2.2, .5), m=15, swiatlo=.3)
S.path(smooth(MYL[-1]), stroke='cc', sw=4.8)
S.path(smooth(MYL[-1]), stroke='art', sw=3)
S.path(smooth([q_[0] for q_ in MYL]), stroke='cc', sw=1.1, sop=.7)
# główna część ślinianki podszczękowej: pod mięśniem, obrys kreskowany (w oknie)
POD = Q([(56, 236), (75, 228), (98, 234), (108, 254), (106, 288), (94, 313), (74, 325), (50, 320), (36, 296), (39, 262)])
# ślinianka podszczękowa: wyrostek górny wychodzi zza tylnego brzegu mięśnia
WYG = Wg(Q([(60, 236), (68, 234.4), (76, 240), (78.8, 252), (78, 265), (75.6, 277), (70, 284.6), (63, 284.4), (59.4, 277), (58.6, 265), (56.4, 252), (56.4, 242)]))
gruczol(S, 'wyg', WYG, 'soft2', 'oth', (4.2, 6.4), (10, 16), 23, 1.5, (.9, 7.6), .48, rzut=(1, 2.4, 2.2, .36))
# ślinianka podjęzykowa: gruczoły mniejsze (z tyłu i bocznie), potem większa
MNI = [(69.4, 291.4), (67.6, 303), (65.6, 314.6), (63, 326.2), (60, 337.6)]
for i, (a, b) in enumerate(MNI):
    g_ = affinity.rotate(Wg(Q([(a + (9 - .3 * i) * math.cos(k_ * math.pi / 4 + .2 * i), b + 6 * math.sin(k_ * math.pi / 4 + .2 * i)) for k_ in range(8)])), 14)
    gruczol(S, 'mn%d' % i, g_, 'soft4', 'mix', (4, 5.6), (8, 12), 30 + i, 1.3, (.8, 5.4), .34, rzut=(.8, 1.8, 1.6, .3))
PJW = Wg(Q([(31, 412.6), (42, 409.6), (52, 399.6), (59.4, 385), (64, 367), (64.6, 354), (60, 346.4), (51, 345), (44.6, 350), (41, 362), (35.6, 376), (30, 390), (27, 401.6)]))
GRU = [(0, PJW)] + [(0, Point(CX + a, b).buffer(9)) for a, b in MNI]
gruczol(S, 'pjw', PJW, 'soft4', 'mix', (4.4, 6.8), (12, 18), 12, 1.6, (1, 8), .52, rzut=(1, 2.4, 2.2, .36))
S.eg()
# przewody
S.add('<g %s>' % S.clip('okd', gl(okb, 3) + 'M190 398h34v22h-34z'))
PPS = Q([(60, 262), (53, 276), (47, 294), (42.6, 313), (38.6, 332), (34, 353), (28, 374), (22.4, 392), (15.6, 409)])
S.path(smooth([(x + 1.2, y + 2) for x, y in PPS]), stroke='cc', sw=5, sop=.25)
przewod(S, PPS, 4.4, 'grn', 1.8)
PWI = Q([(43, 386), (35, 393), (27.6, 396.4), (20.4, 400)])
przewod(S, PWI, 3.2, 'mix', 1.6)
S.eg()
# brzeg cięcia
S.add('<g %s>' % uo.clip)
miekka_linia(S, uo.h, 'cc', 5, 2, .45, '1 1.6', 4)
S.eg()
uo(stroke='cc', sw=4.4); uo(stroke='bg', sw=2.8); uo(stroke='musc', sw=2.8, sop=.38)
# linia usuniętego fałdu z ujściami; krótkie przewody gruczołów mniejszych biegną do niej ku górze
UJP = Q([(59, 283.6), (56.6, 295), (54, 306.6), (51, 318), (47.6, 329.4)])
S.path(smooth(Q([(60.6, 274)]) + UJP + Q([(43.4, 341)])), stroke='bg', sw=2.6, sop=.5)
S.path(smooth(Q([(60.6, 274)]) + UJP + Q([(43.4, 341)])), stroke='cc', sw=1.1, sop=.85, dash='2.6 2.6')
for (a, b), (x1, y1) in zip(MNI, UJP):
    S.path('M%.1f %.1fL%.1f %.1f' % (CX + a - 1.4, b - .6, x1, y1), stroke='cc', sw=3.8)
    S.path('M%.1f %.1fL%.1f %.1f' % (CX + a - 1.4, b - .6, x1, y1), stroke='mix', sw=2.2)
for x1, y1 in UJP:
    S.circle(x1, y1, 1.9, fill='hi', stroke='cc', sw=1)
