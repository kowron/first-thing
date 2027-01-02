#!/usr/bin/env python3
"""Tablica „serce”, warstwa ŻYŁ: zatoka wieńcowa z dopływami, żż. przednie i najmniejsze, żż. płucne, ujścia żył głównych. Fakty: Bochenek t. V, s. 173, 177–179, 459–460. Punkty od obwodu do ujścia, układ własny serca jak w _T1_serce.py."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z4_wspolne import *
from _T1_serce import F, T_, elipsa, ksztalt
Z = warstwa4('serce', 'Serce'); Z.skad = 'żyły serca'
m = Z.m; KP, KT, F_, R_ = m.KP, m.KT, m.F_, m.R_; FK, RK = m.FK, m.RK_
g1 = lambda g: m.pkt(g, F_); g2 = lambda g: m.pkt(g, R_)
def V(w):
    U = F_ if w == 'przod' else R_
    return lambda i, q, r, **kw: Z.zyla(i, [U(p) for p in q], r, **{**dict(w=w, z=7), **kw})
# ================= przód
v = V('przod'); prz = g1(ksztalt(F['prz'])); uP, uL, kom = KP['uszP'], KP['uszL'], KP['kom']
sil = unary_union([kom, prz, uP, uL]).buffer(1.5)
Z.obszar('z-przedsionek-prawy', unary_union([prz, uP]).difference(kom.difference(uP)), w='przod', z=1)
Z.obszar('z-przedsionek-lewy', uL, w='przod', z=1)
Z.utnij(v('z-glowna-gorna', ((166, 50), (168, 96), (170, 140), (173, 200), (177, 246)), [40, 40, 40.5, 42, 43], z=1, poczatek='przeciety', koniec='cienki', pod=[prz, uP], tlo=True), -1)
Z.utnij(v('z-glowna-dolna', ((148, 520), (150, 500), (150, 480)), [35.5, 36.5, 38], z=1, poczatek='przeciety', koniec='cienki', pod=[prz, kom], tlo=True), -1)
for i, q, r in (('z-plucna-gorna-lewa', ((551, 241), (514, 246), (470, 262)), (21, 25)), ('z-plucna-dolna-lewa', ((557, 299), (526, 297), (480, 304)), (20.5, 25)),
                ('z-plucna-gorna-prawa', ((61, 288), (90, 290), (120, 300)), (21.5, 25)), ('z-plucna-dolna-prawa', ((59, 349), (88, 343), (116, 345)), (20.5, 25))):
    Z.utnij(v(i, q, r, u='a', z=1, poczatek='przeciety', koniec='cienki', pod=[uL, kom, prz]), -1)
# ż. wielka serca: od wcięcia koniuszka w bruździe międzykomorowej przedniej, pod uszkiem lewym w bruździe wieńcowej na powierzchnię płucną
wi = v('z-wielka-serca', ((493, 632), (496, 606), (489, 562), (473, 500), (454, 440), (445, 392), (450, 352), (470, 338), (496, 347), (518, 358), (538, 372), (556, 392)), [3.4, 4.6, 6, 7.4, 8.6, 9.4, 9.8, 10.2, 10.6, 11, 11.2, 11.2], pod=[uL], koniec='laczy', poczatek='laczy'); Z.wzarysie(wi, sil)
b = lambda q, r, do=wi, i='z-wielka-serca', **kw: v(i, q, r, do=do, **{**dict(kret=.5), **kw})
for j, (q, r) in enumerate((                                                       # ściana przednia komory lewej
    (((547, 552), (531, 498), (507, 446), (478, 406), (448, 382)), (2.2, 5.6)), (((530, 582), (520, 524), (498, 484), (470, 456), (456, 446)), (1.8, 4.6)),
    (((520, 604), (510, 560), (494, 528), (478, 516)), (1.5, 3.6)))): x = b(q, r, seed=j+3); Z.galazki(x, 3, 30, od=.08, do=.7, r=1.6, p=2, seed=j)
for j, (q, r) in enumerate((                                                       # ściana przednia komory prawej
    (((372, 398), (400, 384), (424, 374), (447, 374)), (1.8, 4.4)), (((362, 476), (396, 452), (426, 424), (450, 416)), (1.7, 4.2)),
    (((396, 540), (420, 510), (446, 482), (464, 472)), (1.5, 3.6)), (((424, 588), (446, 562), (466, 540), (483, 536)), (1.2, 2.8)))): x = b(q, r, seed=j+7); Z.galazki(x, 2, 24, od=.08, do=.6, r=1.4, p=2, seed=j+4)
bl = v('z-brzezna-lewa', ((552, 612), (565, 566), (562, 506), (550, 446), (537, 402), (526, 363)), [2.4, 3.8, 5.2, 6, 6.6, 7], do=wi, kret=.4)
Z.galazki(bl, 4, 30, od=.06, do=.75, strona=1, r=1.7, p=2, seed=5)
# żż. przednie serca: równolegle ku górze, w poprzek bruzdy wieńcowej, wprost do przedsionka prawego
pr = []
for j, (q, r) in enumerate((
    (((346, 520), (322, 474), (290, 430), (254, 390), (226, 362), (203, 340)), [1.8, 3.4, 4.6, 5.4, 6, 6.4]),
    (((330, 566), (290, 534), (250, 490), (216, 446), (186, 414), (164, 392)), [1.8, 3.4, 4.8, 5.6, 6.2, 6.6]),
    (((432, 610), (350, 591), (268, 562), (196, 524), (158, 486), (138, 456), (126, 428)), [2, 3.6, 5, 6.2, 6.8, 7.2, 7.4]),
    (((344, 408), (316, 392), (284, 372), (258, 352), (240, 330)), [1.6, 3, 4, 4.6, 5]))):
    x = v('z-przednie-serca', q, r, z=8, kret=.4, koniec='cienki', seed=j+2, p=1, pod=[prz.buffer(-13*FK), uP]); pr.append(x); Z.galazki(x, 4, 32, od=.05, do=.55, r=1.6, p=2, seed=j+9, strona=-1 if j == 2 else 0)
# żż. najmniejsze: w grubości ściany (przerywane), otworki po stronie wewnętrznej
nj = []
for j, q in enumerate((((100, 352), (118, 360), (122, 378)), ((104, 446), (120, 448), (128, 462)), ((112, 286), (128, 288), (136, 302)), ((300, 480), (316, 484), (320, 500)), ((520, 434), (532, 444), (530, 460)))):
    nj.append(v('z-najmniejsze-serca', q, (1.3, 3.4), z=8, g=1, zakryte=[(0, 1)], koniec='cienki', p=1 if j < 2 else 2))
# ================= tył
v = V('tyl'); lp, pp = g2(ksztalt(T_['lp'])), g2(ksztalt(T_['pp'])); kt = KT['kom']; ivc = g2(elipsa(384, 346, 46, 43)); sil = unary_union([kt, lp, pp]).buffer(1.2)
Z.obszar('z-przedsionek-lewy', lp, w='tyl', z=1); Z.obszar('z-przedsionek-prawy', pp.difference(lp), w='tyl', z=1); Z.obszar('z-glowna-dolna', ivc, w='tyl', z=2)
Z.utnij(v('z-glowna-gorna', ((392, 86), (392, 130), (390, 170), (388, 214)), [27.5, 27.5, 28, 29], z=1, poczatek='przeciety', koniec='cienki', pod=[KT['tpp'], pp], tlo=True), -1)
PL = {}
for i, q, r in (('z-plucna-gorna-lewa', ((57, 206), (96, 208), (128, 218)), (15.6, 18)), ('z-plucna-dolna-lewa', ((53, 283), (90, 276), (124, 276)), (15.2, 17.6)),
                ('z-plucna-gorna-prawa', ((437, 218), (376, 210), (334, 215)), (16, 18.6)), ('z-plucna-dolna-prawa', ((441, 284), (384, 270), (344, 268)), (15.4, 17.8))):
    PL[i] = Z.utnij(v(i, q, r, u='a', z=9, poczatek='przeciety', koniec='cienki', pod=lp), -1)
s = v('z-zatoka-wiencowa', ((166, 343), (206, 352), (250, 370), (292, 385), (340, 390)), [9.6, 11, 12.4, 13.4, 13.6], koniec='cienki', z=8, pod=g2(elipsa(358, 378, 34, 44)))
w2 = v('z-wielka-serca', ((78, 342), (112, 336), (138, 338), (168, 343)), [8.2, 8.4, 8.8, 9.2], do=s, poczatek='laczy', z=8, klin=False); Z.wzarysie(w2, sil)
sr = v('z-srodkowa-serca', ((199, 611), (222, 572), (254, 520), (283, 462), (298, 420), (302, 388)), [2.2, 3.6, 5, 6, 6.8, 7.2], do=s, z=8, kret=.4)
v('z-wielka-serca', ((178, 590), (184, 606), (199, 611)), (1.6, 2.2), do=sr, z=8, poczatek='laczy')
for j, (q, r) in enumerate((                                                       # z obu komór
    (((332, 540), (326, 496), (304, 460), (290, 446)), (1.6, 3.6)), (((304, 566), (298, 528), (276, 498), (266, 498)), (1.3, 3)), (((262, 588), (262, 562), (244, 542), (242, 540)), (1.1, 2.3)),
    (((224, 512), (244, 482), (268, 462), (286, 456)), (1.4, 3.2)), (((204, 556), (222, 532), (246, 516), (258, 512)), (1.2, 2.6)))): x = v('z-srodkowa-serca', q, r, do=sr, z=8, kret=.4, seed=j+2); Z.galazki(x, 2, 20, od=.05, do=.6, r=1.2, p=2, seed=j)
ty = v('z-tylna-komory-lewej', ((160, 594), (146, 540), (142, 480), (150, 420), (164, 376), (176, 346)), [2, 3.4, 4.6, 5.2, 5.6, 5.8], do=s, z=8, kret=.5)
for j, (q, r) in enumerate((((( 200, 540), (190, 490), (166, 450), (144, 440)), (1.5, 3.4)), (((112, 540), (116, 500), (130, 468), (144, 460)), (1.4, 3.)))): x = v('z-tylna-komory-lewej', q, r, do=ty, z=8, kret=.4, seed=j+2); Z.galazki(x, 3, 22, od=.05, do=.7, r=1.2, p=2, seed=j+6)
v('z-brzezna-lewa', ((100, 520), (90, 470), (93, 410), (102, 368), (112, 337)), [1.8, 3.2, 4.2, 4.8, 5], do=w2, z=8)
ma = v('z-mala-serca', ((480, 418), (440, 412), (404, 410), (366, 406), (336, 400), (312, 389)), [2.6, 3.4, 4, 4.4, 4.6, 4.8], do=s, z=8, poczatek='laczy'); Z.wzarysie(ma, sil)
for j, (q, r) in enumerate((((( 424, 498), (430, 462), (428, 430), (420, 411)), (1.3, 3)), (((380, 512), (386, 470), (380, 432), (374, 408)), (1.3, 2.8)), (((446, 346), (450, 380), (444, 412)), (1.1, 2.2)))): x = v('z-mala-serca', q, r, do=ma, z=8, kret=.4, seed=j+2); Z.galazki(x, 2, 20, od=.05, do=.7, r=1.1, p=2, seed=j+3)
sk = v('z-skosna-przedsionka', ((106, 282), (120, 304), (142, 324), (172, 342)), [1.8, 2.8, 3.6, 4.2], do=s, z=8, pod=[g2(m.szereg([(134, 278), (90, 276), (54, 283)], [24, 20, 18]))])
for q in (((214, 248), (204, 290), (212, 330), (220, 354)), ((268, 262), (262, 306), (256, 346), (254, 368))): x = v('z-zatoka-wiencowa', q, (1.2, 2.8), do=s, z=8, kret=.4, p=2)
for q in (((414, 238), (426, 246), (430, 260)), ((444, 322), (454, 334), (452, 350)), ((226, 226), (242, 230), (248, 244)), ((286, 216), (302, 222), (306, 238))):
    nj.append(v('z-najmniejsze-serca', q, (1.2, 3.0), z=8, g=1, zakryte=[(0, 1)], koniec='cienki', p=2))
for c in Z.czesci:                                                                  # drobne dopływy zawijają się za brzeg serca
    if c['w'] == 'tyl' and c['u'] == 'v' and c['id'] != 'z-glowna-gorna' and not c.get('zawsze') and not sil.contains(LineString(c['c']).buffer(2)): Z.wzarysie(c, sil)
# ================= podpisy
p = lambda i, x, y, k, c, w='przod', pr=1: Z.podpis(i, x, y, k, (F_ if w == 'przod' else R_)(c), pr, w=w)
p('z-wielka-serca', 916, 470, 'l', (456, 446)); p('z-brzezna-lewa', 916, 590, 'l', (565, 500)); p('z-przednie-serca', 196, 590, 'p', (172, 502)); p('z-glowna-gorna', 300, 110, 'p', (166, 110))
p('z-plucna-gorna-lewa', 916, 300, 'l', (530, 243)); p('z-plucna-dolna-lewa', 916, 376, 'l', (540, 298)); p('z-plucna-gorna-prawa', 196, 350, 'p', (76, 289)); p('z-plucna-dolna-prawa', 196, 430, 'p', (74, 346)); p('z-najmniejsze-serca', 196, 512, 'p', (110, 356))
p('z-zatoka-wiencowa', 432, 800, 'l', (290, 385), 'tyl'); p('z-srodkowa-serca', 432, 1040, 'l', (262, 505), 'tyl'); p('z-mala-serca', 432, 936, 'l', (440, 412), 'tyl'); p('z-tylna-komory-lewej', 24, 1050, 'p', (142, 480), 'tyl'); p('z-skosna-przedsionka', 14, 880, 'p', (128, 312), 'tyl')
p('z-wielka-serca', 24, 966, 'p', (100, 337), 'tyl'); p('z-przedsionek-lewy', 24, 752, 'p', (190, 260), 'tyl', 2); p('z-przedsionek-prawy', 196, 672, 'p', (110, 470), 'przod', 2); p('z-glowna-dolna', 400, 850, 'l', (386, 348), 'tyl', 2)
Z.przejscie('aorta-piersiowa', 'z-glowna-gorna', 240, 40, 'g', 'Ż. główna górna'); Z.przejscie('aorta-brzuszna', 'z-glowna-dolna', 444, 762, 'd', 'Ż. główna dolna')
ukryj(Z.zapisz(), 'żyła główna górna', 'żyła główna dolna', 'żyły płucne', 'przedsionek prawy', 'przedsionek lewy')
