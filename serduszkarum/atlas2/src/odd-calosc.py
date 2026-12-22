#!/usr/bin/env python3
"""Tablica „odd-calosc” (O3): przegląd układu oddechowego – głowa w przekroju pośrodkowym (zwrócona w lewo), szyja i klatka od przodu. Bochenek t. IV s. 1–5, 66–80, 86–89."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T1_wspolne import *
from _T1_serce import serce_przod
import _O3_wspolne as o3, _T7_wspolne as t7
from _O4_wspolne import tkanka, szczelina, PLUCO
H = 1000; k = 15.; K = {}
def B(p): return (500+p[0]*k, 2659-p[1]*k)                      # cm postaci (x, wysokość)
def L_(q): return (500+q[0]*k, 465+q[1]*k)                       # cm płuc (x, od szczytu)
def h_(q): return (500-(q[0]-195)*.625, 34+(q[1]+200)*.625)       # przekrój głowy (matryca 2,4 j./mm, twarz w prawo)
hl = lambda pts: [h_(q) for q in pts]; hk = lambda pts, s=2.: ksztalt(hl(pts), s)
SK = ('#cfa88a', '#f3dcc7', '#fdf1e3', '#93694c'); TK = ('#d6a48e', '#f1d0bf', '#fce9de', '#94604b')
SL = ('#b5695e', '#e8aea0', '#fbded3', '#874a41'); SLM = ('#a3483f', '#dc8d80', '#f8ccbf', '#742f29'); SLG = ('#8a463f', '#bf7e73', '#e0a99c', '#6b332d'); CHR = ('#7f9aa3', '#cfe0e2', '#f8fdfc', '#4f6a75')
# ---------------------------------------------------------------- głowa (matryca: twarz w lewo, odbijana przez h_)
PROFIL = [(64, 2), (55, 13), (49, 24), (46, 34), (47.6, 43), (47.4, 53), (42, 67), (32, 87), (21, 107), (12.4, 121), (8.6, 129), (9.4, 136), (15, 140.8), (22.5, 143.6), (29.6, 146), (33.8, 151.4), (33.6, 160), (30.4, 169), (27.4, 177), (26.8, 183), (30, 188), (37.6, 190.4)]
PROFIL2 = [(37.6, 190.4), (31, 193.2), (28, 199), (30.2, 206), (36.4, 213), (39.6, 221), (39.4, 229), (36.4, 239), (34.4, 251), (35.4, 265), (40.6, 278), (50.4, 289), (65, 296.4), (88, 301.6), (112, 305), (130, 310), (141, 318), (145, 330), (144, 346)]
CZUB = [(400, 250), (402, 205), (418, 162), (450, 124), (484, 78), (502, 20), (500, -44), (468, -112), (408, -162), (330, -192), (246, -197), (168, -176), (110, -132), (78, -78), (66, -34), (64, 2)]
JAMA_CZ = [(84, 22), (80, 30), (76, 38), (80, 47), (94, 50), (138, 50), (168, 44), (178, 46), (184, 55), (197, 57), (203, 46), (210, 45), (222, 64), (238, 89), (252, 108), (272, 122), (318, 120), (350, 116), (398, 102), (444, 62), (472, 12), (474, -42), (446, -98), (392, -138), (324, -164), (248, -169), (178, -150), (126, -112), (98, -66), (86, -18)]
MOZG = [(96, 32), (90, 4), (98, -50), (126, -98), (178, -136), (248, -156), (322, -151), (388, -126), (436, -88), (462, -36), (460, 14), (436, 40), (388, 40), (344, 44), (306, 40), (276, 34), (252, 44), (226, 36), (204, 28), (170, 30), (136, 40), (108, 42)]
MOZDZ = [(332, 50), (380, 48), (430, 50), (426, 78), (394, 96), (350, 102), (318, 92), (308, 70)]
PIEN_M = [(262, 34), (290, 34), (308, 60), (312, 88), (312, 118), (322, 160), (328, 230), (330, 420), (310, 420), (308, 230), (300, 160), (288, 122), (268, 104), (256, 80), (254, 56)]
GORA = [(80, 20), (75, 30), (73.6, 41), (78, 48.4), (94, 50.4), (116, 50.6), (138, 50), (154, 47), (168, 44.4), (178, 46), (182.4, 54), (189, 59.6), (197.6, 57.4), (201.6, 47.4), (207.4, 42.6), (212.6, 48.4), (219, 60), (229, 75.6), (238.6, 90), (246, 100.6), (248.6, 106)]
DOLP = [(246, 109.6), (241, 107.6), (235, 100.6), (226.6, 92), (215.6, 85), (203.6, 82), (190, 82.6), (179, 84.6), (170.6, 82), (164, 73), (158, 62.4), (150, 55.4), (134, 52.8), (110, 52.4), (84, 53.2), (68, 56), (57, 65), (47.4, 80), (43, 88), (42, 85), (47.4, 72), (52.6, 60), (53, 50), (51.4, 40), (55.4, 28), (62, 10), (70, -10)]
NOS_G = [(18.6, 139.6), (17.4, 131), (24, 119), (33, 102), (43, 84), (53, 68), (64, 59.5), (84, 56.4), (110, 55.6), (134, 56.2), (150, 59.4), (157, 67), (161, 77), (170, 87), (184, 93)]
CHOANA = [(187.4, 106), (187.4, 122), (185.4, 134), (183, 143.6)]
NOS_D = [(150, 142.4), (110, 142.6), (74, 143.8), (54, 145), (41, 146.4), (33, 146), (26, 143.4)]
MALZ = [[(121, 69), (134, 66), (150, 70), (161, 79), (166, 86), (160, 87.6), (146, 83.4), (131, 78), (122, 73.6)], [(82, 91), (85.6, 81), (98, 75.4), (117, 77), (138, 82.6), (156, 91), (169, 99.4), (173, 105), (167, 108), (150, 106.4), (128, 104.4), (106, 104), (90, 101)],
        [(63, 123), (71, 114.4), (89, 111.6), (116, 112.4), (142, 115.6), (164, 119.6), (176, 124), (180, 129), (175, 133.6), (156, 136.4), (130, 137.4), (104, 136.8), (82, 133.8), (68, 129.4)]]
GARDLO = [(184, 93), (198, 90.6), (212, 95.6), (225, 106), (235, 119), (241.4, 133), (244.4, 166), (246.6, 200), (247.6, 246), (247.4, 296), (249.6, 348), (248.6, 366), (243, 388), (240, 404), (235, 396), (231, 380), (227, 362), (222, 340), (219, 325), (213, 316), (205, 316), (196, 304), (200, 280), (204.6, 253), (199, 250), (197, 262), (196, 246), (195.4, 226), (198, 206), (206, 205), (213, 221), (217.4, 211), (218, 199), (217, 185), (214, 170), (208.6, 157.6), (200, 148), (190, 143.8), (183, 143.6), (185.4, 134), (187.4, 122), (187.4, 106)]
PMIEK = [(181, 143.4), (190, 143.8), (200, 148), (208.6, 157.6), (214, 170), (217, 185), (218, 199), (217.4, 211), (212.6, 221.4), (208.8, 209), (206, 196), (200.4, 182), (192, 169.6), (184, 161.8), (176, 156.8)]
PODN = [(56.8, 172.4), (57.4, 161), (57.8, 151.4), (53.6, 146), (62, 146.4), (84, 146.2), (120, 145.4), (156, 145.2), (181, 145.6), (184.4, 149.2), (180.8, 154), (160, 152.4), (130, 151.8), (104, 154), (87, 158), (77.4, 164.6), (71.4, 172.6)]
USTA = [(56, 176), (71.5, 172), (76, 164), (84, 159), (100, 155.4), (126, 153), (152, 153.2), (180, 156), (194, 170), (206, 196), (209, 212), (200, 226), (196, 250), (150, 230), (100, 240), (80, 236), (60, 214), (50, 192)]
JEZ = [(88, 217), (81, 211.4), (78, 204.6), (80.6, 196), (88.4, 188), (102, 181.6), (120, 177.6), (138, 176), (156, 177.6), (172, 183.4), (184.6, 194), (192, 208), (195.4, 226), (196, 246), (195, 264), (192.6, 279), (186, 286), (176, 290), (166, 297), (150, 291), (126, 278.6), (104, 266), (90, 260.8), (86.2, 256.6), (85.4, 250), (83.4, 242), (80.6, 232), (86, 238), (94, 240.6), (101.4, 238.4), (103, 231.4), (98.6, 224), (93, 219.4)]
ZUCHWA = [(57.8, 215.4), (56, 228), (51.4, 242), (47.4, 256), (48.4, 270), (56, 281.6), (68, 285), (78, 279.6), (82.4, 271), (85.4, 265), (90, 260.8), (86.2, 256.6), (85.4, 250), (82.4, 239), (78.8, 227), (74.6, 216.6), (70, 213.4), (62.6, 213.4)]
ZEBY = [[(57.6, 172.6), (54.4, 181), (52.2, 191.4), (53, 196.6), (56.4, 194.6), (61.6, 184), (68.2, 173.2), (63, 169.8)], [(60.6, 213.6), (59.6, 204), (58, 195.6), (59.4, 191.8), (62.8, 195), (67.4, 204), (71, 212.8), (66, 215.6)]]
WARGI = [[(40, 153), (45, 154), (46.4, 166), (43.6, 177), (38, 185), (33.4, 184.6), (35, 175), (39, 164)], [(34.4, 196.6), (41, 198), (46, 208), (48.6, 220), (46.4, 225), (42.6, 217), (38, 207)]]
GNYK = [(157.4, 300.6), (162, 296.4), (167.4, 298), (169.6, 304), (167.4, 311.4), (161.8, 315), (157.2, 311.6), (155.4, 306)]
TARCZ = [(161.6, 325.4), (165.2, 323.8), (167.8, 329), (170, 340), (171.4, 352), (170.4, 358.6), (167, 359.4), (164, 352), (161.6, 340), (160.2, 331)]
PIER_P = [(168.6, 372.6), (172, 371), (175, 374.6), (176, 382), (175, 389.6), (171.6, 392), (168.6, 388.6), (167.4, 380)]
PIER_T = [(212.4, 349.4), (217.4, 347.6), (221, 352), (223, 364), (223.6, 378), (222, 388.6), (217.6, 392.6), (213.6, 389), (211.8, 377), (211, 362)]
NAGL = [(171.6, 337), (174.2, 325), (179.4, 311), (186.4, 297.4), (193.6, 284.6), (199.6, 272), (202.8, 261.4), (203.2, 252.6)]
KRTAN = [(203, 256), (199, 276), (192, 294), (184, 310), (177.6, 326), (173.4, 340), (174, 352), (174.6, 362), (177, 372), (178.8, 384), (179, 402), (212.4, 402), (211.8, 390), (210.4, 372), (210, 356), (207, 347), (206, 336), (208, 325), (211.6, 316), (208, 300), (207, 278)]
def kregi():
    out = [[(254.4, 167), (258.4, 165.6), (261.6, 169), (262.4, 176), (260.8, 183), (256.4, 185.4), (252.8, 181), (252.2, 172.6)],
           [(266.6, 164), (269, 157.6), (273.6, 155), (278.4, 157), (281, 163), (281.8, 171), (281.4, 180), (283.2, 190), (287.4, 198), (289.6, 212), (290.4, 232), (291.6, 254.4), (288.6, 257.2), (274, 255.4), (258.6, 258.4), (255.4, 256.2), (257, 244), (259.2, 228), (260, 210), (261.4, 198), (265.8, 189), (267.4, 180), (266.6, 169)]]
    for i, (x, y) in enumerate([(255.6, 263.4), (256.4, 295), (257.6, 326.8), (260.4, 358.4), (264.6, 390)]):
        W = 34+i*.5; h = 26.6; out.append([(x+2.4, y+.4), (x+W*.5, y+2.4), (x+W-2.6, y+1.2), (x+W, y+3.4), (x+W-1, y+h*.5), (x+W+1, y+h-2.4), (x+W-1, y+h), (x+W*.5, y+h-2.2), (x+2, y+h+1.2), (x-.6, y+h-1.2), (x+1.9, y+h*.5), (x, y+3)])
    return out

def sylwetka():
    c, _, _ = obrys(); c = pkt(c, B).intersection(box(0, 478, 1000, H+60))
    szyja = Polygon(krzywa([(371, 300), (374, 335), (379, 372), (386, 404), (384, 426), (360, 446), (322, 461), (285, 473), (262, 482), (258, 500)], 3)+krzywa([(742, 500), (738, 482), (712, 472), (672, 460), (634, 446), (596, 427), (562, 405), (540, 384), (531, 360)], 3))
    g = ksztalt(hl(PROFIL+PROFIL2[1:]+[(150, 366), (240, 420), (330, 420), (394, 330), (400, 290)]+CZUB[:-1]), 2.)
    s_ = unary_union([g, szyja, c]); return s_.buffer(16).buffer(-24).buffer(8).union(g.intersection(box(520, 0, 1000, 345))).buffer(.5), g
def glowa(P):
    b = lambda q, pal, r, **kw: P.bryla(q, pal, r=r, **dict(dict(kontur=1.1), **kw)); cie = (1.5, 2.5, 3, .28)
    g = K['glowa'].buffer(-1.5); dol = box(0, 0, 1000, h_((0, 396))[1])
    cz = hk(JAMA_CZ); wtp = (box(300, 352, 520, 470), 17)
    b(g.intersection(dol), TK, 9, wyp=.7, plamy=.8, wtop=wtp, faktura=.12, ziarno=5)
    pok = cz.buffer(9.5).intersection(g.buffer(-3.5)).difference(hk([(268, 112), (326, 112), (332, 160), (262, 150)])); t7.gabka(P, pok, 3, 1.6, 2.6, cien=None, kontur=1)
    b(cz, ('#a3968f', '#d8cdc5', '#f3ece6', '#7a6a62'), 10, wyp=-.4, kontur=.9)
    MO = ('#a88d84', '#dfc9be', '#f8ece4', '#80635a')
    rd = hk(PIEN_M).intersection(box(0, 0, 1000, 420)); b(rd, MO, 7, kontur=.9, wtop=(box(300, 388, 500, 470), 9))
    m = hk(MOZG); b(m, MO, 26, wyp=.8, cien=cie); K['mozg'] = m
    md = hk(MOZDZ); b(md, MO, 12, cien=cie)
    if not P.sucho:
        for q in ([(150, 6), (160, -34), (200, -66), (262, -78), (326, -66), (366, -30)], [(118, 8), (128, -44), (172, -90), (240, -110), (316, -104), (376, -76)], [(366, -30), (392, -4), (386, 28)], [(376, -76), (410, -50), (440, -46)], [(392, -4), (424, -14), (452, -10)],
                  [(200, -100), (206, -122), (196, -146)], [(262, -108), (274, -130), (266, -154)], [(324, -102), (344, -120), (342, -144)], [(140, -66), (124, -82), (112, -78)], [(128, -30), (108, -36), (98, -30)], [(372, -78), (392, -96), (398, -118)], [(172, -84), (164, -108), (150, -116)]):
            P.kreska(hl(q), '#8d6a60', 1.7, .55); P.kreska([(x+.9, y+1) for x, y in hl(q)], '#fff8f2', 1.1, .5)
        cc = szereg(hl([(178, -2), (182, -34), (216, -52), (268, -56), (316, -42), (332, -12)]), [4, 3.6, 3, 3, 3.4, 4.6]); b(cc, ('#b7a89c', '#efe5da', '#fffaf4', '#8a776a'), 3, kontur=.9)
        b(hk([(196, 0), (200, -26), (230, -40), (276, -42), (306, -26), (300, 2), (262, 14), (222, 12)]), ('#9c7f77', '#cbb1a6', '#e9d8ce', '#7c5e55'), 6, wyp=-.5, kontur=.7)
        b(hk([(236, 0), (262, -8), (288, 0), (284, 18), (258, 24), (238, 16)]), MO, 6, kontur=.7)
        for a in range(7): P.kreska(hl([(330+a*2, 80), (350+a*12, 66+a*1.2-(a > 3)*3), (366+a*10, 58 if a < 4 else 66+(a-3)*6)]), '#9a776c', .9, .5)
    # kręgosłup szyjny i ściana tylna gardła
    for i, q in enumerate(kregi()):
        q = hk(q, 1.); t7.gabka(P, q, 2.4, 1.3, 2.4, cien=(1, 2, 2, .25), kontur=.9)
    mz = Polygon(hl([(243, 134), (246.4, 166), (248.6, 200), (249.6, 246), (249.4, 296), (251.6, 348), (250, 372), (246, 392), (246, 404), (258, 404), (257, 372), (256.6, 340), (254, 296), (253.6, 246), (254, 206), (251.4, 164), (249, 124)])); b(mz.buffer(.5), 'miesien', 2, kontur=.7)
    # kość czołowa, sitowa i klinowa
    pods = Polygon(hl(krzywa(GORA, 2)+krzywa(DOLP, 2))).buffer(.6).buffer(-.6); t7.gabka(P, pods.difference(cz), 2.4, 1.2, 2.4, cien=None, kontur=1)
    for n, q in (('czol', [(64, 26), (67.6, 29), (68.4, 39), (65.4, 48), (60.4, 52), (57.6, 46), (58.8, 35)]), ('klin', [(163.6, 57), (173, 52.6), (179, 58), (187, 65.4), (199, 66), (208, 69), (207, 76), (196, 77), (184, 78), (174, 78.4), (167.4, 69)])):
        q = hk(q, 1.); K['z'+n] = q; b(q, SLG, 4, wyp=-.6, kontur=1); P.dolek(q, .6, 3)
    # jama ustna i język
    b(hk(USTA), SL, 8, wyp=-.4); 
    # jama nosowa
    ns = Polygon(hl(krzywa(NOS_G, 2)+krzywa(CHOANA, 2)+krzywa(NOS_D, 2))).buffer(.5); K['nos'] = ns
    b(ns.buffer(1.4), SL, 3, kontur=1.3); b(ns, SLG, 7, wyp=-.4, kontur=0); P.dolek(ns, .4, 5, '#6b2a25')
    for q in MALZ: q = hk(q, 1.); K.setdefault('malz', []).append(q); b(q, SLM, 6, wyp=1.1, kontur=1, cien=(1.4, 4.2, 3.4, .5))
    # gardło
    ga = Polygon(hl(krzywa(GARDLO, 2))).buffer(.6); K['gar'] = ga; b(ga.buffer(1.2), SL, 3, kontur=1.2); b(ga, SL, 9, wyp=-.35, kontur=0, plamy=.8); P.dolek(ga, .34, 5, '#7a322b')
    tr = hk([(203, 117.6), (206.6, 121.6), (211.4, 131), (209.4, 134.6), (204, 132), (198.8, 131.4), (199.6, 124)], 1.); b(hk([(196, 128), (197.4, 114), (203, 107.6), (211.4, 107.6), (218, 114), (221.6, 126), (224, 150), (224, 176), (219, 160), (214.8, 142), (207, 122)], 1.), SLM, 4, kontur=.8); b(tr, SLG, 2, kontur=.8); P.dolek(tr, .8, 2, '#4a1a16')
    pl = [Polygon(hl([(232, 112), (240, 128), (244, 150), (239.6, 146), (238, 138), (234, 130), (230, 122), (227, 112)])).buffer(1)]; b(pl[0], SLM, 3, kontur=.8)
    # podniebienie, język, żuchwa, zęby, wargi
    b(Polygon(hl([(71.5, 174), (76, 166.4), (84, 161), (100, 157.4), (126, 155), (152, 155.2), (186, 158.4), (186, 146), (60, 144)])).buffer(.8), SL, 2, kontur=.9)
    t7.gabka(P, hk(PODN, 1.), 2, 1.1, 2.2, cien=None, kontur=.9)
    pm = hk(PMIEK, 1.); b(pm, SL, 4, cien=cie); b(pm.buffer(-2.4), 'miesien', 2, kontur=0, w_moc=.5); K['pm'] = pm
    jz = hk(JEZ, 1.5); wl = []
    for i in range(70): u = i/69; c = krzywa(JEZ[3:17], 1.); q = c[int(u*(len(c)-1))]; a = .12+.2*((i*37) % 10)/10; wl.append(hl([(92+(q[0]-92)*t, 257+(q[1]-257)*t) for t in (a, (a+.95)/2, .95)]))
    b(jz, 'miesien', 12, wlokna=wl*2, w_moc=.9, cien=cie); K['jez'] = jz
    b(Polygon(hl([(85, 266), (110, 276), (135, 288), (158, 299), (156, 312), (130, 300), (104, 290), (79, 279)])).buffer(.6), 'miesien', 4, kontur=.8, w_moc=.7)
    t7.gabka(P, hk(ZUCHWA, 1.), 2.4, 1.4, 2.4, cien=(1, 2, 2, .25), kontur=1)
    for q in ZEBY: b(hk(q, 1.), ('#b9b3a2', '#f3efe2', '#ffffff', '#7d7462'), 2, kontur=.9, cien=(1, 1.4, 1.4, .25))
    for q in WARGI: b(hk(q, 1.), 'miesien', 2.6, kontur=.7)
    # krtań: przedsionek, kieszonka, jama podgłośniowa
    kr = hk(KRTAN, 1.); K['krt'] = kr; b(kr.buffer(1.1), SL, 3, kontur=1.1); b(kr, ('#a85f55', '#dba094', '#f6d2c7', '#7f3f38'), 6, wyp=-.4, kontur=0); P.dolek(kr, .42, 4, '#6b2a25')
    gl = Polygon(hl([(172, 345), (184, 344.6), (198, 344.4), (207.4, 346), (207.6, 349), (198, 348.4), (184, 349), (173, 349.6)])); b(affinity.translate(gl, 0, -4.2).buffer(1.4), ('#a3483f', '#e39c8f', '#fbd9ce', '#742f29'), 2, kontur=.6); b(affinity.translate(gl, 0, 3).buffer(1.4), ('#b9958a', '#f3e2d8', '#ffffff', '#8a5a50'), 2, kontur=.6); b(gl, ('#4a1a16', '#5d2620', '#74352d', '#3a120f'), 2, kontur=0)
    b(Polygon(hl([(211, 316), (216, 317), (220.6, 330), (220, 343), (215, 346), (209, 344), (207, 334), (207.6, 324)])).buffer(.4), 'miesien', 2.4, kontur=.8)
    b(szereg(hl(NAGL), [2.0, 2.3, 2.6, 2.8, 2.8, 2.5, 2.1, 1.7], 1.), SL, 2.4, kontur=.9); b(szereg(hl(NAGL), [1.1, 1.3, 1.6, 1.7, 1.7, 1.5, 1.1, .7], 1.), ('#a5894f', '#ead9a2', '#fffae0', '#6c582a'), 1.6, kontur=.6)
    b(Polygon(hl([(163, 300), (168, 296), (178, 291), (189, 285), (186, 296), (178, 311), (172.6, 325), (169, 326), (165, 316)])).buffer(.3), 'tluszcz', 3, kontur=.6, faktura=.6, ziarno=2.4)
    t7.gabka(P, hk(GNYK, 1.), 2, 1, 2, cien=(1, 1.6, 2, .3), kontur=.9)
    for q in (TARCZ, PIER_P, PIER_T): b(hk(q, 1.), CHR, 2.2, kontur=1, cien=(1, 1.6, 2, .3))
    ch = Polygon(hl([(41.4, 91), (32.6, 107), (23.4, 121.6), (16.4, 130), (15, 135), (19, 135), (26, 124), (35, 109), (44, 92)])).buffer(.5); b(ch, CHR, 1.6, kontur=.8)
    P.plama(hk([(44, 92), (34, 112), (24, 128), (22, 140), (40, 143), (52, 142), (50, 126), (48, 108)], 1.), '#f0c9b6', .55, 3)

ZLp = lambda k_: (lambda p: B(((p[0]-95)/36.5-3.7, 122.9+(641-p[1])/36.5)))
def podklad():
    P = t7.start(H, '--szkic' in sys.argv, '--naczynia' in sys.argv); sy_, gl = sylwetka(); K['glowa'] = gl
    P.cien(sy_, 8, 12, 14, .18)
    bb = lambda x, h, sx, sy, kat, a: ('b', *B((x, h)), sx*k, sy*k, kat, a); rel = []
    for s in (1, -1): rel += [bb(s*8.4, 131.5, 5.6, 4.2, 12*s, 20), ('l', [B((s*x, y)) for x, y in ((2.2, 143.0), (8, 144.2), (15, 144.6))], 14, 7), ('l', [B((s*x, y)) for x, y in ((1.0, 126.4), (6, 124.9), (11, 125.7), (15, 129.6))], 15, -8), bb(s*20.8, 136.5, 3, 5, -14*s, 14), ('l', [B((s*x, y)) for x, y in ((12.5, 143), (15.2, 137), (17, 131.5))], 17, -6)]
    rzezba(P, sy_, rel, SK, H0=70, moc=.62, kontur=1.8)
    # ściana klatki: żebra i kręgosłup w głębi
    ob = lambda g: (g, lustro(g)); br = lambda g, r, pal='kosc', **kw: P.bryla(pkt(g, B), pal, r=r*k, **dict(dict(faktura=.2, ziarno=6, plamy=1, kontur=1.1, cien=(1.5, 3, 3, .25)), **kw))
    with grupa(P, .62):
        for i in range(10, 0, -1):
            for g in ob(S_(zebro(i), .46)): br(g, .42, faktura=0)
        for i in range(1, 13): br(trzon(H_TH(i), 1.35+.05*i, .98), .8)
    lp, ll = [ksztalt([L_(q) for q in v]) for v in (o3.PP, o3.PL)]; K['pp'], K['pl'] = lp, ll
    # przepona i opłucna ścienna sięgająca niżej niż płuco
    prz = K_([(-13.2, 118.5), (-11.4, 123.4), (-7.6, 126.8), (-3.6, 126.4), (0, 124.8), (3.2, 124.9), (7.4, 125.8), (10.8, 123.6), (13.1, 118.6), (13.7, 113.0), (12.4, 107), (6, 106), (0, 106), (-6, 106), (-12.4, 107), (-13.7, 113.0)]); wl = [[B((x*.25, 124.6-abs(x)*.12)), B((x*.7, 122.6-abs(x)*.25)), B((x, 111.5))] for x in np.linspace(-13.4, 13.4, 90)]
    P.bryla(pkt(prz, B), 'miesien', r=46, wlokna=wl*2, w_moc=.6, cien=None, kontur=1.1, wtop=(pkt(K_([(-16, 116.5), (-9, 114.2), (0, 116.4), (9, 114.2), (16, 116.5), (16, 100), (-16, 100)]), B), 17)); P.bryla(pkt(K_([(-4.6, 125.7), (0, 124.7), (4.8, 124.9), (3.4, 122.8), (0, 121.8), (-3.4, 123.0)]), B), 'sciegno', r=9, kontur=0, op=.7); K['przepona'] = pkt(prz, B).intersection(box(0, 0, 1000, B((0, 114.5))[1]))
    kl = pkt(K_([(s*x, y) for s in (1, -1) for x, y in ([(0, 150), (6, 149), (11.6, 138), (13.6, 126), (13.9, 116), (13.6, 111), (0, 110)] if s == 1 else [(0, 110), (13.6, 111), (13.9, 116), (13.6, 126), (11.6, 138), (6, 149)])]), B)
    opl = []
    for s, l in ((-1, lp), (1, ll)):
        niz = unary_union([affinity.translate(l.intersection(box(0, 690, 1000, 900)), 0, d) for d in range(0, 40, 3)]).intersection(kl); o = unary_union([niz, l.buffer(4.2)]).buffer(6).buffer(-6); opl.append(o)
        P.bryla(o, ('#8fa9b4', '#d3e2e7', '#f6fdfd', '#5f7f8b'), r=7, op=.72, kontur=1.6, konturop=.95, wyp=.5, cien=(3, 5, 6, .22))
    K['opl'] = opl
    # serce w worku osierdziowym
    with grupa(P, .92): ao = pkt(S_([(2.0, 130.0), (1.0, 132.0), (.35, 133.9)], [1.35, 1.32, 1.28]), B); K['serce'] = serce_przod(P, lambda p: B(((p[0]-95)/36.5-3.7, 122.9+(641-p[1])/36.5)), k/36.5)
    with grupa(P, .92):
        P.bryla(ao.difference(K['serce']['kom']).difference(K['serce']['uszP']), ('#8d2329', '#cf4a48', '#f3a698', '#611519'), r=17, kontur=1.1, cien=(2, 4, 4, .3)); e = affinity.rotate(affinity.scale(Point(B((.33, 134.0))).buffer(1), 18.6, 6.4), -16); P.bryla(e, ('#8d2329', '#cf4a48', '#f3a698', '#611519'), r=2, kontur=1); P.plama(affinity.scale(e, .76, .7), '#4d0e12', .95, .6)
    przed = None if P.sucho else P.im.copy(); K['duze'] = unary_union([K['serce'][q] for q in ('zgg', 'tpl', 'pp')]+[affinity.scale(Point(B(((166-95)/36.5-3.7, 122.9+(641-52)/36.5))).buffer(1), 34/36.5*k, 12/36.5*k)]).buffer(.7)
    # płuca z zarysem żeber na powierzchni
    zp = lambda q: [L_(p) for p in q]
    K['fis'] = dict(pp=zp([(-3.5, 13.3), (-6.4, 13.35), (-9.4, 13.0), (-13.3, 12.2)]), ps=zp([(-8.3, 19.9), (-9.6, 17.6), (-11.2, 15.6), (-13.3, 13.9)]), ls=zp([(8.5, 20.4), (9.6, 18.0), (11.1, 15.6), (13.0, 13.4)]))
    for g, sd in ((lp, 5), (ll, 6)):
        zb = [(S_([(s*x, y) for x, y in zebro(i, True)], .42)) for i in range(1, 9) for s in (1, -1)]
        tkanka(P, g, ('#a36a66', '#e3b1a8', '#fbe5de', '#6b3c3c'), r=34, zrazik=14, siatka_op=.24, drobna=.08, wyp=.95, cien=(4, 7, 8, .32), seed=sd, walki=[(pkt(z, B), 7, 2.2) for z in zb])
    for n, g in (('pp', lp), ('ps', lp), ('ls', ll)): szczelina(P, K['fis'][n], 2.6, g)
    # drzewo oskrzelowe prześwitujące przez płuca, na wierzchu tchawica z oskrzelami głównymi
    kadr = (250, 396, 500, 460); sr = (500, 465, (0, 0, 0)); R = o3.PRZOD
    if P.sucho: K['O'], K['O2'] = o3.Obraz.wczytaj(o3.ROB+'/oc_d.npz'), o3.Obraz.wczytaj(o3.ROB+'/oc_t.npz')
    else:
        s = o3.scena_drzewa(barwne=False, gl=5, tchawica=False); O = s.maluj(R, sr, k, kadr, P.sk, 2, kontur=.8); O.wklej(P, (2, 4, 4, .24), op=.92); O.zapisz(o3.ROB+'/oc_d.npz'); K['O'] = O
        s = o3.scena_drzewa(tchawica=True, tylko=lambda i: 'glowne' in i); O = s.maluj(R, sr, k, kadr, P.sk, 2, kontur=.9); O.wklej(P, (3, 5, 5, .34)); O.zapisz(o3.ROB+'/oc_t.npz'); K['O2'] = O
    # ż. główna górna i tt. płucne krzyżują oskrzela główne OD PRZODU (Bochenek s. 79–80): odsłaniam je z powrotem nad oskrzelami
    if not P.sucho:
        g = K['duze'].difference(unary_union([lp, ll])); P.cien(g, 2.5, 3.5, 4, .34, w=K['O2'].obszar(K['O2'].id > 0)); ok = P._okno(g, 3); m = P.maska(g, ok)[..., None]; X0, Y0, X1, Y1 = ok; P.im[Y0:Y1, X0:X1] = P.im[Y0:Y1, X0:X1]*(1-m)+przed[Y0:Y1, X0:X1]*m
    # obojczyki i mostek nad szczytami płuc
    for g in ob(S_([(2.2, 142.2), (5.5, 143.2), (10.5, 144.6), (15, 144.4), (18.6, 143.1)], [.92, .64, .54, .6, .8])): br(g, .8, cien=(2, 4, 5, .35))
    glowa(P)
    for z in (1, -1):
        q = Polygon([(500+z*(x-500), y) for x, y in ((-60, 600), (120, 616), (196, 664), (240, 726), (247, 800), (258, 900), (270, 1000), (272, H+60), (-60, H+60))]); t7.zniknij(P, q, 13)
    t7.zniknij(P, box(-50, 940, 1050, 1080), 20)
    P.zapisz('odd-calosc'); return P

OKOLICE = [  # n, tablice, pole (x0, y0, x1, y1), obie strony?, id dla przejścia
 ('Nos i jama nosowa', ['nos', 'jama-nosowa-sciany', 'zatoki-nosa'], (526, 176, 640, 252), 0, 'o-jama-nosowa'),
 ('Krtań', ['krtan-chrzastki', 'krtan-wiezadla', 'krtan-jama', 'krtan-miesnie'], (497, 330, 545, 406), 0, 'o-krtan'),
 ('Tchawica i oskrzela', ['tchawica', 'oskrzela'], (492, 410, 560, 632), 0, 'o-tchawica'),
 ('Płuca', ['pluco-prawe', 'pluco-lewe', 'segmenty', 'naczynia-pluc'], (322, 460, 438, 756), 1, 'o-pluco-prawe'),
 ('Śródpiersie', ['srodpiersie'], (484, 636, 560, 800), 0, 'o-srodpiersie'),
 ('Opłucna', ['oplucna', 'granice-oplucnej'], (322, 790, 438, 880), 1, 'o-zachylek-zebrowo-przeponowy')]
def naczynia():
    T = Tablica('odd-calosc', 'Drogi oddechowe i płuca', H, 'odd', 'systema respiratorium', 'od przodu, głowa w przekroju pośrodkowym; strona lewa ciała po prawej', uklad='o')
    T.widok('przod', 'Od przodu', 0, 0, 1000, H, 'głowa zwrócona w lewo, w przekroju; strona lewa ciała po prawej', None)
    W = dict(w='przod'); ob = lambda i, g, z=5, **a: T.obszar(i, g, z=z, **W, **a); O, O2 = K['O'], K['O2']; pas_ = lambda y0, y1: box(0, h_((0, y0))[1], 1000, h_((0, y1))[1])
    nz = hk(PROFIL[3:15]+[(40, 143), (47, 128), (48, 106), (50, 84), (58, 62)], 1.).difference(K['nos']); ob('o-nos-zewnetrzny', nz, 4)
    ob('o-jama-nosowa', K['nos'], 4)
    for i, g in zip(('gorna', 'srodkowa', 'dolna'), K['malz']): ob('o-malzowina-'+i, g, 6, p=2)
    ob('o-zatoka-czolowa', K['zczol'], 6, r=1.5); ob('o-zatoka-klinowa', K['zklin'], 6, r=1)
    ga = K['gar'].difference(K['pm']); ob('o-czesc-nosowa-gardla', ga.intersection(pas_(0, 219)), 4); ob('o-czesc-ustna-gardla', ga.intersection(pas_(219, 291)), 4); ob('o-czesc-krtaniowa-gardla', ga.intersection(pas_(291, 420)), 4)
    kr = unary_union([K['krt']]+[hk(q, 1.) for q in (TARCZ, PIER_P, PIER_T)]+[szereg(hl(NAGL), 3.)]+[hk([(209, 316), (221, 330), (220, 344), (209, 346)], 1.)]).buffer(3).buffer(-3); K['krtan'] = kr; ob('o-krtan', kr, 5)
    tch = O2.obszar(O2.maska('o-tchawica', 'o-tchawica#c')); ob('o-tchawica', tch, 6); gl = {}
    for i in ('o-oskrzele-glowne-prawe', 'o-oskrzele-glowne-lewe'): gl[i] = O2.obszar(O2.maska(i, i+'#c')); ob(i, gl[i], 7, pod=[K['duze'].difference(unary_union([K['pp'], K['pl']]))])
    m = O.id > 0; dr = O.obszar(m, gl=.9, uprosc=.8, min_=30); ob('o-drzewo-oskrzelowe', dr, 6, pod=[tch]+list(gl.values()))
    lp, ll = K['pp'], K['pl']; f = K['fis']; from _O4_wspolne import dziel, przedluz
    pp = dziel(lp, [przedluz(krzywa(f['pp']), 14), przedluz(krzywa(f['ps']), 14)], {'o-plat-gorny-p': L_((-7, 6)), 'o-plat-srodkowy': L_((-5.5, 16)), 'o-plat-dolny-p': L_((-12, 20))}); pl = dziel(ll, [przedluz(krzywa(f['ls']), 14)], {'o-plat-gorny-l': L_((8, 8)), 'o-plat-dolny-l': L_((11.8, 20))})
    ob('o-pluco-prawe', lp, 2); ob('o-pluco-lewe', ll, 2)
    for d in (pp, pl):
        for i, g in d.items(): ob(i, g, 3)
    for i, n in (('o-szczelina-pozioma', 'pp'), ('o-szczelina-skosna', 'ps'), ('o-szczelina-skosna', 'ls')): T.linia(i, f[n], z=7, p=2, **W)
    for o, l in zip(K['opl'], (lp, ll)): ob('o-zachylek-zebrowo-przeponowy', o.difference(l).intersection(box(0, 740, 1000, 900)).buffer(-1).buffer(1), 4)
    sr = Polygon([(446, 505), (554, 505), (560, 600), (580, 660), (612, 756), (644, 768), (640, 800), (622, 816), (560, 808), (455, 768), (452, 700), (440, 610)]).difference(unary_union([lp, ll, K['opl'][0]])); ob('o-srodpiersie', sr, 1)
    T.zestaw('o-oplucna', 'o-zachylek-zebrowo-przeponowy', 'o-pluco-prawe', 'o-pluco-lewe')
    # ---- podpisy: strona prawa rysunku
    q = lambda i, x, y, c, p=1, k_='l', n=None: T.podpis(i, x, y, k_, c, p, n=n, w='przod')
    q('o-jama-nosowa', 690, 196, h_((60, 100))); q('o-nos-zewnetrzny', 690, 256, h_((21, 131)), 2)
    q('o-drogi-gorne', 690, 128, h_((100, 62))); q('o-krtan', 690, 372, (513, 384)); q('o-gardlo', 690, 312, h_((232, 236))); q('o-czesc-ustna-gardla', 420, 270, h_((236, 270)), 2, 'p')
    q('o-drogi-dolne', 690, 432, (508, 424)); q('o-tchawica', 860, 500, (510, 520), 1); q('o-oskrzele-glowne-lewe', 860, 580, (548, 602)); q('o-pluco-lewe', 860, 660, L_((11.9, 10.5)))
    q('o-drzewo-oskrzelowe', 860, 740, L_((9.6, 14.2))); q('o-zachylek-zebrowo-przeponowy', 860, 836, (688, 850))
    q('o-oskrzele-glowne-prawe', 280, 600, (453, 611), 2, 'p'); q('o-pluco-prawe', 250, 660, L_((-12.2, 11)), 2, 'p'); q('o-srodpiersie', 280, 820, (505, 690), 2, 'p')
    q('o-plat-gorny-p', 270, 540, L_((-10, 7)), 2, 'p'); q('o-plat-srodkowy', 262, 710, L_((-9, 15)), 2, 'p'); q('o-plat-dolny-p', 262, 770, L_((-12.3, 20)), 2, 'p'); q('o-plat-gorny-l', 730, 540, L_((10, 6)), 2); q('o-plat-dolny-l', 860, 790, L_((12, 19)), 2)
    q('o-szczelina-pozioma', 270, 640, L_((-12, 12.5)), 2, 'p'); q('o-zatoka-czolowa', 690, 160, h_((62, 38)), 2); q('o-zatoka-klinowa', 420, 150, h_((190, 70)), 2, 'p')
    q('o-malzowina-srodkowa', 690, 226, h_((95, 88)), 2); q('o-malzowina-dolna', 690, 280, h_((80, 124)), 2); q('o-czesc-nosowa-gardla', 420, 200, h_((228, 140)), 2, 'p'); q('o-czesc-krtaniowa-gardla', 420, 330, h_((236, 350)), 2, 'p')
    t = lambda n, x, y, k_, c, la, p=2: T.napis_tla(n, x, y, k_, c, la, p)
    t('przepona', 500, 880, 's', (500, 880), 'diaphragma'); t('serce', 512, 740, 's', (512, 740), 'cor'); t('obojczyk', 760, 470, 'l', (700, 490), 'clavicula'); t('język', *h_((150, 220)), 's', h_((150, 220)), 'lingua'); t('nagłośnia', 690, 344, 'l', h_((199, 274)), 'epiglottis'); t('mózg', *h_((290, -100)), 's', h_((290, -100)), 'cerebrum'); t('podniebienie twarde', 690, 298, 'l', h_((110, 149)), 'palatum durum')
    pola = []
    for j, (n, tt, (x0, y0, x1, y1), ob_, i) in enumerate(OKOLICE):
        y = [150, 262, 374, 486, 598, 710][j]; T.przejscie(tt[0], i, 92, y, 'p', n); pola.append(dict(id=tt[0], n=n, t=tt[0], tt=tt, x=x0, y=y0, w=x1-x0, h=y1-y0, np=[92, y, 's'], **({'oba': 1} if ob_ else {})))
    return T, pola

if __name__ == '__main__':
    P = podklad(); T, pola = naczynia(); T.zapisz(); fj = A+'/tablice/odd-calosc.odd.json'; d = json.load(open(fj)); d['pola'] = pola; json.dump(d, open(fj, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    if '--png' in sys.argv: Image.fromarray((np.clip(P.im, 0, 1)*255).astype(np.uint8)).save(A+'/robocze/O3_c.png')
