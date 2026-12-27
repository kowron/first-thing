from _R15_wspolne import *
from _P1_wspolne import bryla, zanik

H = 826
S = Svg('siec-mniejsza', H, 'Sieć mniejsza od przodu przy uniesionej wątrobie: więzadło wątrobno-żołądkowe i wątrobno-dwunastnicze, otwór sieciowy i jego ograniczenia')


def wtok(pts, n=8):
    return cr_pts(pts, n)


# ---------------------------------------------------------------- kształty
WAT = [(-14, 91.7), (16, 73.2), (58, 59.8), (92, 58.1), (112, 68.2), (124, 59.8), (160, 53), (196, 54.7), (210, 68.2), (222, 56.4), (262, 49.7), (310, 54.7), (348, 73.2), (364, 96.7), (352, 115.2), (324, 123.6), (296, 126.1), (272, 135.4),
       (250, 153.8), (230, 172.3), (208, 183.2), (180, 187.4), (148, 189.5), (122, 193.1), (104, 208.7), (86, 232.7), (56, 251.9), (20, 259.1), (-14, 256.7)]
PRZ_W = [(118, 190.7), (148, 190.7), (180, 188.3), (208, 184.1), (230, 173.2), (250, 154.7), (266, 140), (280, 132)]      # przyczep do wątroby
KRZ = [(286, 142.1), (290, 165.6), (291, 188.3), (285, 225.5), (272, 266.3), (252, 304.7), (226, 335.9), (198, 352.7), (176, 356.3)]   # przełyk i krzywizna mniejsza
DWU_G = [(176, 356.3), (150, 350.3), (128, 350.3), (110, 357.5)]
BRZEG = [(118, 190.7), (125, 215.9), (129, 251.9), (127, 290.3), (119, 326.3), (110, 357.5)]     # wolny, wklęsły brzeg
GR = [(204, 184), (201, 230.3), (198, 290.3), (192, 353)]           # granica więzadeł
GR2 = [(236, 167.3), (252, 189.5), (268, 225.5), (276, 256.7)]          # granica części zbitej i wiotkiej
ART = [(240, 330), (212, 333), (192, 324), (180, 300), (176, 254), (175, 182)]
ZOL = dseg([(278, 115.2), (281, 135.4), (286, 158.9), (290, 180.7), (287, 215.9), (274, 259.1), (252, 299.9), (226, 331.1), (200, 347.9), (176, 353.9)],
           [(176, 353.9), (170, 379.1), (174, 407.9)],
           [(174, 407.9), (204, 419.9), (248, 419.9), (296, 400.7), (338, 357.5), (364, 297.5), (374, 230.3), (372, 175.7), (356, 150.5), (336, 142.1), (318, 148.8), (308, 158.9)],
           [(308, 158.9), (303, 145.4), (300, 130.3), (299, 115.2)])
DWU = dseg([(177, 353.9), (150, 347.9), (122, 349.1), (96, 362.3), (76, 388.7), (66, 427.1), (63, 470.3)], [(63, 470.3), (84, 477.5), (105, 471.5)],
           [(105, 471.5), (107, 439.1), (116, 417.5), (136, 407.9), (158, 406.7), (176, 407.9)], [(176, 407.9), (171, 381.5), (177, 353.9)])


def okno_():
    # --- otrzewna ścienna w głębi (tło)
    tl = W([(40, 206.3), (120, 187.4), (240, 142.1), (290, 142.1), (292, 218.3), (262, 314.3), (190, 362.3), (90, 376.7), (40, 381.5), (24, 290.3)])
    miekki(S, tl.buffer(-8), 'teal', .16, 6)
    # żyła główna dolna pod otrzewną ścienną
    rurka(S, [(100, 187.4), (98, 278.3), (97, 398.3)], 27, 27, 'ven')
    zg = W([(82, 196.7), (116, 196.7), (114, 386.3), (80, 386.3)])
    S.path(gladka(zg, 8), fill='bg', fop=.22)
    S.path(gladka(zg, 8), fill='teal', fop=.16)
    # płat ogoniasty z wyrostkiem ogoniastym (idzie w prawo nad otworem)
    og = W([(70, 201.5), (104, 201.5), (150, 194.3), (190, 187.4), (222, 180.7), (244, 187.4), (254, 213.5), (250, 242.3), (232, 256.7), (210, 251.9), (198, 232.7), (180, 218.3), (150, 215.9), (118, 223.1), (88, 230.3), (66, 230.3)])
    bryla(S, gladka(og, 6), 'og', (('musc', .62), ('yel', .12)), 'musc', .5, .6, 1.7, .18)
    # tętnica wątrobowa – od lewej, za guzem
    rurka(S, ART, 7.5, 6.5, 'art')
    # guz sieciowy trzustki
    gu = W([(196, 335.9), (200, 307.1), (214, 290.3), (236, 287.9), (254, 295.1), (262, 311.9), (244, 338.3), (214, 352.7)])
    pas_gruczolu(S, 'gu', gu, 'soft3', .16, (5.5, 14.4), (18, 29.5), 7, 1.6, (1, 15.2), .55)
    # wejście do torby – żółta szczelina za wolnym brzegiem
    ot = W([(116, 236), (127, 234), (136, 262), (132, 310), (122, 346), (112, 350), (113, 300), (116, 262)])
    miekki(S, ot, 'hi', .85, 2)
    # cień otworu za wolnym brzegiem
    S.add('<g %s>' % S.clip('fo', gladka(W([(86, 230.3), (118, 223.1), (150, 218.3), (176, 290.3), (160, 352.7), (112, 357.5), (84, 369.5)]), 6)))
    miekka_linia(S, smooth(BRZEG), 'cc', 24, 7, .45, '3 0', 6)
    S.eg()


def siec():
    b, p, k, d = wtok(BRZEG), wtok(PRZ_W), wtok(KRZ), wtok(DWU_G)
    g, g2 = wtok(GR), wtok(GR2)
    cala = Polygon(p + k + d[1:] + b[::-1][1:-1]).buffer(0)
    lw = Polygon(b + d[::-1] + g[::-1]).buffer(0)
    # więzadło wątrobno-dwunastnicze: gruba, podścielona tłuszczem blaszka; twory w środku
    zul = Polygon(b + [(140, 351), (192, 353)] + g[::-1]).buffer(0)
    u = uzyj(S, 'lh', gladka(zul, 9))
    u(fill='bg', fop=.8)
    u(fill='soft3', fop=.8)
    S.add('<g %s>' % u.clip)
    K5.P3.tluszcz(S, zul, r=7, kolor='yel', op=.4, seed=4, sw=.9, fill=.08)
    miekka_linia(S, smooth(BRZEG), 'cc', 12, 4, .16, '2 0', 4)
    S.eg()
    rurka(S, [(162, 180.7), (160, 242.3), (156, 302.3), (155, 367.1)], 17, 17, 'mix')
    S.add('<g %s>' % u.clip)
    rurka(S, ART, 7.5, 6.5, 'art')
    S.eg()
    rurka(S, [(126, 176), (127, 190), (131, 210), (139, 234)], 5.5, 5.5, 'grn')
    rurka(S, [(146, 182.4), (142, 230.3), (139, 290.3), (133, 367.1)], 9, 9, 'grn')
    u(fill='teal', fop=.17)
    u(fill='bg', fop=.12)
    # część wiotka – prześwieca
    wi = Polygon(g + k[::-1][0:0] + [(192, 353)] + [q for q in k[::-1] if q[1] > 256] + g2[::-1] + [q for q in p[::-1] if 196 <= q[0] <= 236]).buffer(0)
    uw = uzyj(S, 'wi', gladka(wi, 9))
    uw(fill='bg', fop=.06)
    uw(fill='teal', fop=.17)
    # część zbita
    zb = Polygon(g2 + [q for q in k[::-1] if q[1] <= 256] + [q for q in p[::-1] if q[0] >= 236]).buffer(0)
    uz = uzyj(S, 'zb', gladka(zb, 9))
    uz(fill='bg', fop=.62)
    uz(fill='teal', fop=.42)
    S.add('<g %s>' % uz.clip)
    A, B = [(268, 135.4), (276, 140.4), (288, 148.8)], [(236, 167.3), (254, 201.5), (276, 259.1)]
    K5.P3.wlokna(S, A, B, n=11, t0=.04, t1=.95, kolor='bg', sw=2.2, op=.6, seed=3)
    K5.P3.wlokna(S, A, B, n=10, t0=.08, t1=.92, kolor='teal', sw=1.3, op=.7, seed=5)
    S.eg()
    # delikatna siateczka części wiotkiej
    S.add('<g %s>' % uw.clip)
    K5.P3.wlokna(S, [(230, 172.3), (250, 218.3), (274, 273.5)], [(204, 184), (204, 278), (202, 348)], n=6, t0=.1, t1=.9, kolor='bg', sw=1.4, op=.5, seed=6)
    S.eg()
    S.path(smooth(GR), stroke='teal', sw=1.4, sop=.8, dash='1 4.5')
    S.path(smooth(GR2), stroke='teal', sw=1.4, sop=.8, dash='1 4.5')
    # wolny brzeg: podwinięta blaszka
    S.path(smooth(BRZEG), stroke='bg', sw=7)
    S.path(smooth(BRZEG), stroke='cc', sw=5.4)
    S.path(smooth(BRZEG), stroke='teal', sw=3.8)
    S.path(smooth([(x - .9, y) for x, y in BRZEG[1:-1]]), stroke='bg', sw=1, sop=.7)


def watroba():
    d = smooth(WAT, True)

    def srodek():
        # dół pęcherzyka i dół strzałkowy lewy
        miekka_linia(S, smooth([(104, 59.8), (112, 100.1), (122, 142.1), (128, 185.8)]), 'cc', 26, 8, .28, '0 0', 5)
        miekka_linia(S, smooth([(210, 63.1), (207, 100.1), (205, 142.1), (204, 185.8)]), 'cc', 13, 5, .4, '0 0', 5)
        miekka_linia(S, smooth(PRZ_W), 'cc', 16, 6, .4, '0 -3', 5)
        K5.kropki(S, W(WAT).buffer(-6), 130, .9, 'cc', .16, 5)
        # rąbek brzegu przedniego
        miekka_linia(S, smooth(WAT[1:18]), 'bg', 14, 4, .5, '0 7', 4)
    bryla(S, d, 'wa', (('musc', .72),), 'art', .42, 1.2, 2.1, .22, .5, .25, warstwy=srodek)
    # wnęka
    wn = W([(118, 184.9), (136, 176.5), (160, 174), (186, 174), (204, 179), (206, 184.9), (180, 190.7), (148, 193.1), (124, 194.3)])
    S.path(gladka(wn, 6), fill='cc', fop=.55, stroke='cc', sw=1.2)
    # więzadło obłe w dole strzałkowym lewym
    rurka(S, [(211, 48), (208, 91.7), (206, 133.7), (205, 178.2)], 7.5, 6, 'bone')
    # pęcherzyk żółciowy
    pe = [(98, 46.3), (112, 48), (123, 63.1), (129, 91.7), (133, 125.3), (135, 152.2), (134, 172.3), (127, 176.5), (121, 170.6), (117, 152.2), (107, 125.3), (95, 95), (87, 68.2), (88, 53)]
    bryla(S, smooth(pe, True), 'pe', (('grn', .55), ('hi', .12)), 'grn', .7, .7, 1.8, .22, .7, .2)


def zoladek():
    def fakt():
        for q in ([(292, 150.5), (306, 194.3), (302, 266.3), (270, 338.3), (200, 376.7)], [(330, 158.9), (344, 206.3), (336, 278.3), (300, 350.3), (220, 398.3)]):
            S.path(smooth(q), stroke='art', sw=1.2, sop=.16)
            S.path(smooth([(x + 5, y + 4) for x, y in q]), stroke='bg', sw=3, sop=.28)
    bryla(S, DWU, 'dw', (('soft', 1), ('musc', .42)), 'musc', .6, .8, 2, .2)
    bryla(S, ZOL, 'zo', (('soft', 1), ('musc', .34)), 'musc', .6, 1.2, 2.1, .2, warstwy=fakt)
    S.path('M176 355C170 372 170 392 175 407', stroke='cc', sw=1.3, sop=.6)


def przyczepy():
    S.path(smooth(PRZ_W), stroke='bg', sw=3.6)
    S.path(smooth(PRZ_W), stroke='teal', sw=2)
    S.path(smooth(KRZ + DWU_G[1:]), stroke='bg', sw=3.6, attrs='transform="translate(-1 -1)"')
    S.path(smooth(KRZ + DWU_G[1:]), stroke='teal', sw=2, attrs='transform="translate(-1 -1)"')


S.g(maska(S, 'm', [(2, 0, 30, 0), (0, 466, 0, 428)]))
okno_()
siec()
zoladek()
watroba()
przyczepy()
S.eg()

exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_R15_siec_napisy.py'), encoding='utf-8').read())

if __name__ == '__main__':
    zapisz_k2(S)
