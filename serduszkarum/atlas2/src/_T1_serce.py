"""Serce od przodu i od tyłu w układzie własnym (ok. 38 jedn. na cm), używane na tablicach „calosc” i „serce”.
Fakty: Bochenek t. V, s. 122–132 (kształt, bruzdy, uszka), s. 171–177 (tętnice wieńcowe). Rysunek własny, ustawienie naturalne (skośne)."""
from _T1_wspolne import *
M_KOM = ('#8d4a3f', '#d3978a', '#f6d2c4', '#5f2c26')      # komory
M_PRZ = ('#8a4a45', '#cf978c', '#f1cbbf', '#5d2e2a')      # przedsionki, uszka
T_PL = ('#5b6787', '#a9b2cb', '#e3e8f3', '#3f4862')       # pień płucny i tt. płucne (krew odtlenowana)
Z_GL = ('#4f6585', '#9db1cc', '#dfe8f3', '#374a66')       # żyły główne
Z_PL = ('#a3625c', '#dda79f', '#f8ddd6', '#74403c')       # żyły płucne
TL = ('#b98f45', '#ecd08e', '#fdf0c8', '#94702f')         # tłuszcz nasierdziowy

F = dict(   # od przodu
 kom=[(292, 330), (308, 300), (322, 272), (340, 256), (372, 252), (404, 260), (424, 276), (440, 292), (478, 298), (524, 346), (560, 430), (580, 515), (574, 588), (546, 630), (512, 641), (486, 628), (430, 621), (350, 602), (262, 570), (186, 530), (140, 496), (146, 452), (188, 396), (240, 348)],
 prz=[(140, 236), (178, 222), (218, 238), (244, 292), (236, 350), (202, 404), (168, 452), (142, 500), (110, 478), (90, 414), (87, 342), (104, 280)],
 uszP=[(150, 268), (176, 244), (216, 232), (252, 240), (276, 252), (300, 276), (304, 300), (290, 318), (268, 322), (250, 338), (222, 352), (190, 358), (164, 330)],
 uszL=[(446, 258), (474, 256), (500, 274), (513, 304), (509, 338), (494, 358), (472, 356), (462, 342), (447, 336), (441, 318), (429, 306), (432, 286)],
 bm=[(438, 322), (432, 372), (444, 430), (466, 500), (484, 566), (487, 630)],              # bruzda międzykomorowa przednia -> wcięcie koniuszka
 bw=[(300, 322), (252, 352), (206, 406), (166, 462), (140, 502)])                             # bruzda wieńcowa (część widoczna od przodu)

def zabki(pts, a=3.5, n=9):
    """Karbowany brzeg uszka."""
    g = ksztalt(pts); c = list(g.exterior.coords); s = dlugosci(c); L = s[-1]; out = []
    for i, p in enumerate(c[:-1]):
        q, r = c[i-1] if i else c[-2], c[i+1]; l = math.dist(q, r) or 1; nx, ny = (r[1]-q[1])/l, -(r[0]-q[0])/l
        e = a*abs(math.sin(s[i]/L*math.pi*n)); out.append((p[0]+nx*e, p[1]+ny*e))
    p = Polygon(out).buffer(0); return p if p.contains(Point(g.centroid)) and p.area >= g.area*.98 else Polygon([(2*x-u, 2*y-v) for (x, y), (u, v) in zip(c[:-1], out)]).buffer(0)

def rura(P, t, g, koniec, kat, r, pal, rr, k, **kw):
    """Odcięte duże naczynie: bryła zakończona owalnym światłem w punkcie koniec (kąt = kierunek na zewnątrz)."""
    a = math.radians(kat); x, y = koniec
    pol = affinity.rotate(box(x, y-3*r, x+3*r, y+3*r), kat, origin=(x, y)); el = elipsa(x, y, r*.36, r*1.0, kat)
    g = g.difference(pol).union(el); b = dict(kontur=1.4*k+.3, cien=(4*k, 7*k, 7*k, .3), plamy=.8, faktura=.10, ziarno=5*k+1); b.update(kw)
    P.bryla(t(g), pal, r=rr*k, **b)
    P.bryla(t(el), (pal[1], pal[2], '#ffffff', pal[3]), r=3*k, wyp=.3, kontur=1.1*k)
    P.bryla(t(elipsa(x, y, r*.24, r*.80, kat)), (pal[3], pal[0], pal[1], pal[3]), r=5*k, wyp=-.8, kontur=.9*k)

def serce_przod(P, T, k, naczynia=True):
    """Maluje serce od przodu; zwraca kształty (w jednostkach tablicy), pod którymi chowają się tętnice."""
    t = lambda g: pkt(g, T); m = lambda q: [T(p) for p in q]; Q = {}
    sz = lambda pts, r: szereg(pts, r)
    def br(g, pal, r, **kw):
        a = dict(kontur=1.4*k+.3, cien=(4*k, 7*k, 7*k, .3), plamy=.8, faktura=.10, ziarno=5*k+1); a.update(kw); P.bryla(t(g), pal, r=r*k, **a)
    # żyły płucne lewe i prawe – z tyłu
    for q in ([(470, 262), (514, 246), (550, 241)], [(480, 304), (526, 297), (556, 299)], [(120, 300), (90, 290), (62, 288)], [(116, 345), (88, 343), (60, 349)]):
        rura(P, t, sz(q, [20, 18, 17]), q[-1], math.degrees(math.atan2(q[-1][1]-q[-2][1], q[-1][0]-q[-2][0])), 17, Z_PL, 16, k)
    # żyła główna dolna, tętnica płucna prawa (za aortą i żyłą główną górną)
    rura(P, t, sz([(150, 470), (150, 500), (148, 520)], [32, 30, 29]), (148, 520), 92, 29, Z_GL, 26, k)
    rura(P, t, sz([(390, 196), (300, 204), (200, 214), (120, 208), (76, 202)], [34, 33, 31, 27, 25]), (76, 202), 188, 25, T_PL, 26, k)
    Q['zgg'] = sz([(166, 48), (170, 140), (176, 268)], [33, 33, 36]); rura(P, t, Q['zgg'], (166, 52), -91, 33, Z_GL, 28, k)
    # pień płucny i t. płucna lewa (wychodzą ze stożka tętniczego – komory malowane potem)
    Q['tpl'] = sz([(392, 178), (446, 154), (500, 156), (552, 174)], [38, 34, 31, 29]); rura(P, t, Q['tpl'], (552, 174), 18, 29, T_PL, 27, k)
    Q['pp'] = gladko(sz([(368, 320), (366, 262), (376, 214), (392, 176)], [50, 47, 44, 40]).union(sz([(384, 184), (430, 160)], [38, 35])), 6)
    br(Q['pp'], T_PL, 38, cien=(4*k, 7*k, 7*k, .28))
    # przedsionek prawy, komory
    br(ksztalt(F['prz']), M_PRZ, 52, plamy=1.2)
    kom = ksztalt(F['kom']); Q['kom'] = kom
    wl = []
    rnd = random.Random(3)
    for i in range(150):                                                   # włókna powierzchowne: skośnie ku koniuszkowi
        x, y = rnd.uniform(150, 540), rnd.uniform(310, 610); a = math.radians(28+rnd.uniform(-7, 7)+(y-460)*.05); L = rnd.uniform(26, 70)
        wl.append(m([(x-L*math.cos(a), y-L*math.sin(a)), (x, y+3), (x+L*math.cos(a), y+L*math.sin(a))]))
    rl = [('b', *T((512, 470)), 44*k, 100*k, -10, 16*k), ('b', *T((330, 470)), 100*k, 60*k, 22, 10*k), ('b', *T((370, 345)), 46*k, 50*k, 0, 12*k),
          ('l', m(F['bm']), 24*k, -15*k), ('l', m(F['bw']), 30*k, -13*k)]
    P.cien(t(kom), 5*k, 9*k, 9*k, .3)
    P.bryla(t(kom), M_KOM, r=60*k, wlokna=wl, w_moc=.30, plamy=1.2, kontur=1.6*k+.3)
    with grupa(P, .72): rzezba(P, t(kom), rl, M_KOM, H0=95*k, moc=.95, kontur=1.6*k+.3, plamy=.8)
    if not P.sucho:                                                        # włókna na wierzchu, bardzo delikatnie
        wn = t(kom).buffer(-14*k)
        for ln in wl[::3]:
            if all(wn.contains(Point(p)) for p in ln): P.kreska(ln, '#7d3f36', 1.1*k, .16)
    # tłuszcz w bruzdach
    for q, r in ((F['bm'], [15, 15, 13, 11, 9, 6]), (F['bw'], [15, 16, 16, 15, 12])):
        P.bryla(t(gladko(sz(q, r), 3).intersection(kom.union(ksztalt(F['prz'])).buffer(-2))), TL, r=9*k, wyp=.6, op=.62, kontur=.5*k, konturop=.25, faktura=.7, ziarno=5*k, plamy=1.4)
    # uszka
    Q['uszP'] = zabki(F['uszP'], 3.0, 9); br(Q['uszP'], M_PRZ, 26, cien=(5*k, 8*k, 7*k, .4), plamy=1.2)
    Q['uszL'] = zabki(F['uszL'], 4.0, 9); br(Q['uszL'], M_PRZ, 20, cien=(4*k, 7*k, 7*k, .42), plamy=1.2)
    if not P.sucho:
        for q in ([(186, 262), (214, 288), (222, 330)], [(214, 246), (246, 276), (250, 318)], [(250, 250), (274, 278), (274, 306)]): P.kreska(m(q), '#5d2e2a', 2*k, .28)
        for q in ([(458, 270), (474, 296), (476, 338)], [(484, 272), (498, 304), (492, 342)]): P.kreska(m(q), '#5d2e2a', 2*k, .28)
    return {n: t(g) for n, g in Q.items()}

T_ = dict(  # od tyłu (strona lewa ciała po LEWEJ stronie rysunku)
 kom=[(118, 322), (92, 392), (84, 470), (98, 546), (132, 604), (170, 624), (196, 612), (262, 598), (346, 562), (414, 510), (452, 452), (456, 408), (400, 384), (300, 372), (200, 352), (150, 330)],
 lp=[(116, 232), (150, 196), (220, 180), (292, 184), (336, 206), (350, 262), (344, 330), (306, 384), (210, 368), (130, 346), (108, 296)],
 pp=[(318, 210), (364, 188), (414, 206), (446, 262), (470, 334), (472, 402), (440, 432), (380, 430), (318, 412), (296, 380), (306, 300)],
 bw=[(98, 344), (150, 344), (214, 366), (290, 392), (360, 414), (420, 428), (460, 420)],
 bm=[(318, 402), (300, 460), (270, 520), (236, 572), (206, 612)])

def serce_tyl(P, T, k):
    t = lambda g: pkt(g, T); m = lambda q: [T(p) for p in q]; Q = {}
    sz = lambda pts, r: szereg(pts, r)
    def br(g, pal, r, **kw):
        a = dict(kontur=1.4*k+.3, cien=(4*k, 7*k, 7*k, .3), plamy=.8, faktura=.10, ziarno=5*k+1); a.update(kw); P.bryla(t(g), pal, r=r*k, **a)
    rura(P, t, sz([(392, 84), (392, 130), (388, 232)], [33, 33, 36]), (392, 88), -90, 33, Z_GL, 28, k)
    kom = ksztalt(T_['kom']); Q['kom'] = kom
    rl = [('b', *T((160, 470)), 60*k, 90*k, 10, 14*k), ('l', m(T_['bm']), 26*k, -14*k), ('l', m(T_['bw']), 34*k, -14*k)]
    rnd = random.Random(4); wl = []
    for i in range(140):
        x, y = rnd.uniform(100, 430), rnd.uniform(370, 600); a = math.radians(118+rnd.uniform(-9, 9)); L = rnd.uniform(26, 66)
        wl.append(m([(x-L*math.cos(a), y-L*math.sin(a)), (x+3, y), (x+L*math.cos(a), y+L*math.sin(a))]))
    P.cien(t(kom), 5*k, 9*k, 9*k, .3)
    P.bryla(t(kom), M_KOM, r=60*k, wlokna=wl, w_moc=.30, plamy=1.2, kontur=1.6*k+.3)
    with grupa(P, .72): rzezba(P, t(kom), rl, M_KOM, H0=95*k, moc=.95, kontur=1.6*k+.3, plamy=.8)
    if not P.sucho:
        wn = t(kom).buffer(-14*k)
        for ln in wl[::3]:
            if all(wn.contains(Point(p)) for p in ln): P.kreska(ln, '#7d3f36', 1.1*k, .16)
    # tętnice płucne pod łukiem
    Q['tpp'] = sz([(196, 158), (270, 160), (350, 160), (444, 166)], [28, 28, 26, 24]); rura(P, t, Q['tpp'], (444, 166), 4, 24, T_PL, 24, k)
    Q['tpl'] = sz([(214, 156), (160, 160), (92, 158)], [30, 28, 25]); rura(P, t, Q['tpl'], (92, 158), 182, 25, T_PL, 24, k)
    br(ksztalt(T_['pp']), M_PRZ, 50, plamy=1.2)
    br(ksztalt(T_['lp']), M_PRZ, 56, plamy=1.2)
    for q in ([(140, 222), (96, 208), (58, 206)], [(134, 278), (90, 276), (54, 283)], [(322, 216), (376, 210), (436, 218)], [(334, 268), (384, 270), (440, 284)]):
        rura(P, t, sz(q, [24, 20, 18]), q[-1], math.degrees(math.atan2(q[-1][1]-q[-2][1], q[-1][0]-q[-2][0])), 18, Z_PL, 17, k, wtop=(t(ksztalt(T_['lp']).buffer(-20).union(ksztalt(T_['pp']).buffer(-90))), 8*k))
    # tłuszcz w bruzdach
    for q, r in ((T_['bm'], [15, 13, 12, 10, 6]), (T_['bw'], [10, 15, 17, 17, 16, 14, 9])):
        P.bryla(t(gladko(sz(q, r), 3).intersection(kom.union(ksztalt(T_['pp'])).buffer(-2))), TL, r=9*k, wyp=.6, op=.62, kontur=.5*k, konturop=.25, faktura=.7, ziarno=5*k, plamy=1.4)
    # ujście żyły głównej dolnej
    br(elipsa(384, 346, 46, 43), Z_GL, 14, cien=(3*k, 5*k, 6*k, .35)); P.bryla(t(elipsa(385, 348, 35, 32)), ('#22304a', '#42597a', '#8fa6c4', '#2a3a52'), r=16*k, wyp=-1.1, kontur=1.2*k)
    P.kreska(m([(404, 196), (428, 250), (436, 310), (430, 372)]), '#5d2e2a', 3*k, .35)      # bruzda graniczna
    return {n: t(g) for n, g in Q.items()}
if __name__ == '__main__':
    P = Plotno(700, 1.2); a = serce_przod(P, lambda p: (p[0]*.95+0, p[1]*.95+20), .95); b = serce_tyl(P, lambda p: (p[0]*.75+600, p[1]*.75+80), .75)
    Image.fromarray((np.clip(P.im, 0, 1)*255).astype(np.uint8)).save(A+'/robocze/serce_a.png')
