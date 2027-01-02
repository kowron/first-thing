# Pięć pęcherzyków wtórnych na przekroju pośrodkowym mózgowia
from _posrodkowy import *
FID, H = 'pecherzyki-mapa', 424
S = Rys(FID, H, 'Przekrój pośrodkowy mózgowia: pięć części powstałych z pięciu pęcherzyków wtórnych i jamy mózgowia')
K = .2262
T = lambda p: (13 + (p[0] - 22) * K, 9 + (p[1] - 58) * K)
BARWY = dict(kreso=('soft', 'musc', .30), biala=('soft', 'musc', .07), miedzy=('soft3', 'yel', .20), srod=('soft2', 'grn', .24), tylo=('soft4', 'mix', .26), rdzeniom=('soft', 'teal', .36), kora=('soft4', 'mix', .5),
             jama=('bg', 'ven', .62), glab=('soft', 'musc', .42), obce=('soft', 'musc', .2))
M = Mozgowie(S, T, K, BARWY)
P_ = M.plama


def faktura(nm, g, fn):
    S.g(S.clip('f' + nm, gd(g, .15))); fn(); S.eg()


def wlokna(linie, kolor='cc', sw=.7, op=.28):
    S.path(''.join(kr(M.t(q)) for q in linie), stroke=kolor, sw=sw, sop=op)


def miedzy2(A, B_, n, a0=0, a1=1):
    """n linii pośrednich między krzywymi A i B (ta sama liczba punktów)."""
    return [[(p[0] + (q[0] - p[0]) * a, p[1] + (q[1] - p[1]) * a) for p, q in zip(A, B_)] for a in [a0 + (a1 - a0) * i / (n - 1) for i in range(n)]]


M.polkula()
# móżdżek – powierzchnia półkuli za płaszczyzną cięcia
for nm, pt, kat in (('pm2', POLK_M2, 0), ('pm', POLK_M, 1)):
    g = M.pol(pt); P_(nm, g, 'kora', kontur=1.5)
    LU = miedzy2([(330, 960), (246, 1040), (228, 1100), (250, 1170)], [(360, 960), (330, 1040), (330, 1120), (372, 1240)], 9, .12) + miedzy2([(420, 1190), (436, 1234), (452, 1290)], [(640, 1160), (640, 1210), (620, 1290)], 9, .08, .95) if kat else miedzy2([(540, 820), (560, 850)], [(690, 960), (650, 965)], 8)
    def rys(LU=LU):
        cien_bruzd(S, [(M.t(q), .9) for q in LU], 'mix', .8, .42, kpiora=.55, k0=.4, gest=7)
    faktura(nm, g, rys)
# głąb pod sklepieniem, nad wzgórzem
P_('gl', M.pol([(664, 715), (668, 682), (690, 640), (724, 608), (770, 612), (860, 610), (940, 640), (990, 690), (990, 740), (900, 700), (800, 740), (740, 790), (690, 790), (650, 760)]), 'glab', rzut=False)
P_('prz', M.pol(PRZEGRODA), 'biala', rzut=False)
g = M.pol(ODNOGA); P_('odn', g, 'srod')
faktura('odn', g, lambda: wlokna(miedzy2([(925, 790), (922, 850), (918, 912)], [(980, 800), (976, 850), (962, 912)], 7), sw=.6))
# międzymózgowie: ściana komory trzeciej
g = M.pol(SCIANA3); P_('sc3', g, 'miedzy', rzut=False)
def sc():
    S.path(kr(M.t([(776, 790), (800, 777), (850, 764), (900, 757), (948, 745), (984, 732)])), stroke='cc', sw=1.3, sop=.6)            # bruzda podwzgórzowa
    S.path(kr(M.t([(780, 796), (804, 783), (852, 770), (902, 763), (950, 751)])), stroke='bg', sw=1, sop=.6)
    S.path(pioro(M.t([(790, 715), (818, 690), (850, 676)]), 3, .1, .1), fill='bg', fop=.5)
    x, y, a, b = ZROST; x, y = T((x, y)); S.ellipse(x + .6, y + .9, a * K + 1.6, b * K + 1.6, fill='cc', fop=.13); S.ellipse(x, y, a * K, b * K, fill='soft3', stroke='cc', sw=1); S.ellipse(x, y, a * K, b * K, fill='yel', fop=.28)
faktura('sc3', g, sc)
P_('ses', M.pol(SZYSZYNKA), 'miedzy')
P_('spu', gd(Point(*T(SP_UZDECZEK[:2])).buffer(SP_UZDECZEK[2] * K)), 'miedzy', rzut=False)
P_('pp', M.pol(PRZ_PRZOD), 'obce'); P_('pt', M.pol(PRZ_TYL), 'miedzy', rzut=False); P_('lj', M.pol(LEJEK), 'miedzy', rzut=False)
P_('skz', M.pol(SKRZYZOWANIE), 'miedzy')
g = M.pol(NAKRYWKA); P_('nak', g, 'srod')
faktura('nak', g, lambda: (wlokna(miedzy2([(800, 770), (790, 850), (768, 930)], [(915, 770), (905, 850), (915, 930)], 9), sw=.6, op=.22), kropki(S, g, 26, .5, 'grn', .5)))
g = M.pol(POKRYWA); P_('pok', g, 'srod'); faktura('pok', g, lambda: kropki(S, g, 26, .5, 'grn', .55))
P_('spt', M.pol(SP_TYLNE), 'miedzy', rzut=False)
P_('sut', gd(affinity.scale(Point(*T(SUTECZK[:2])).buffer(1), SUTECZK[2] * K, SUTECZK[3] * K)), 'miedzy')
# rdzeń kręgowy (przejście, bez barwy) i rdzeń przedłużony
RK = [(584, 1405), (712, 1392), (704, 1420), (698, 1440), (572, 1448), (579, 1426)]
d = kr(M.t(RK), True)
S.lingrad('zan', 0, 0, 0, 1, [(0, 'soft', 1), (.45, 'soft', .7), (1, 'soft', 0)]); S.lingrad('zak', 0, 0, 0, 1, [(0, 'cc', .8), (.35, 'cc', .55), (1, 'cc', 0)])
S.path(d, fill='#' + S.id('zan'), stroke='#' + S.id('zak'), sw=1.5)
RP = M.pol(RDZEN_P).intersection(Polygon(M.t([(500, 1050), (1000, 1050), (1000, 1386), (500, 1420)])))
P_('rdz', RP, 'rdzeniom', kontur=1.6)
faktura('rdz', RP, lambda: (wlokna(miedzy2([(660, 1210), (628, 1300), (590, 1450)], [(850, 1150), (770, 1290), (690, 1450)], 11, .12, .95), sw=.65, op=.25), S.path(pioro(M.t(KANAL), 1.5, .8, .5), fill='ven', stroke='cc', sw=.5)))
g = M.pol(MOST); P_('mst', g, 'tylo', kontur=1.6)
def mo():
    wlokna(miedzy2([(752, 930), (745, 1010), (722, 1100)], [(826, 905), (822, 1020), (800, 1140)], 6, .15, 1), sw=.6, op=.25)
    L_ = []
    for i in range(13):
        y = 922 + i * 17; L_.append([(836, y + 3), (880, y - 2), (925, y - 1), (962, y + 5)])
    S.path(''.join(pioro(M.t(q), 1.5, .5, .5) for q in L_), fill='mix', fop=.34); S.path(''.join(kr(M.t([(x, y - 5) for x, y in q])) for q in L_), stroke='bg', sw=.8, sop=.6)
faktura('mst', g, mo)
P_('k4', M.pol(KOMORA4), 'jama', rzut=False); P_('wod', M.pol(WODOCIAG), 'jama', rzut=False)
S.path(pioro(M.t([(738, 965), (722, 1040), (694, 1120)]), 2, .1, .1), fill='bg', fop=.45)
g = M.pol(MODZEL); P_('mod', g, 'biala', kontur=1.6)
def cm():
    L_ = miedzy2([(560, 590), (700, 540), (850, 470), (1000, 470), (1150, 515), (1250, 600)], [(600, 640), (710, 585), (860, 530), (1000, 530), (1110, 560), (1160, 600)], 6, .1, .95)
    wlokna(L_, 'musc', .7, .5)
faktura('mod', g, cm)
P_('skl', M.pol(SKLEPIENIE), 'biala', kontur=1.3); P_('spp', M.pol(SP_PRZEDNIE), 'biala')
S.path(pioro(M.t(BL_KRANCOWA), 1.6, .6, .6), fill='bg', stroke='cc', sw=.9)
# robak: kora, drzewo istoty białej z listkami, szczeliny
R = faldki(M.t(ROBAK), 3.1, 1.5)
P_('rob', R, 'kora', kontur=1.3)
GAL = [vtube(cr_pts(M.t(p), 8), lambda s, t, a=a, b=b: (a + (b - a) * t) * K * .8, 1)[0] for p, a, b in DRZEWO]
LIS = [q for i, (p, a, b) in enumerate(DRZEWO) for q in rozgalezienia(M.t(p), 1, 5.6 if a > 12 else 3.6, 3.1, seed=i)]
bi = unary_union(GAL + [M.pol([(500, 1020), (530, 1006), (566, 1008), (592, 1030), (580, 1052), (548, 1060), (510, 1056)])]).buffer(.5).buffer(-.5)
lis = ''.join(kr(p) for p, w in LIS if R.buffer(-1).contains(LineString(p)))
S.ks('lis', lis); S.uz('lis', stroke='mix', sw=1.9, sop=.35); S.uz('lis', stroke='bg', sw=.95); S.uz('lis', stroke='soft', sw=.95)
S.path(gd(bi), fill='bg', stroke='mix', sw=.9, sop=.6); S.path(gd(bi), fill='soft')
S.path(''.join(pioro(M.t(p), w * K * 1.05, .9) for p, w in SZCZELINY), fill='cc', fop=.8)
S.path(kr(M.t(ZASLONA)), stroke='cc', sw=2.8); S.path(kr(M.t(ZASLONA)), stroke='soft4', sw=1.3)
# komora trzecia – obwód jamy; komora boczna – zarys w głębi półkuli
S.uz('sc3', stroke='bg', sw=3, sop=.5); S.uz('sc3', stroke='ven', sw=1.7)
KB = M.pol(KOMORA_B); ZASL = unary_union([M.pol(q) for q in (NAKRYWKA, POKRYWA, ODNOGA, SCIANA3, SZYSZYNKA, SP_TYLNE, WODOCIAG, MOST, LEJEK, PRZ_TYL, PRZ_PRZOD, SKRZYZOWANIE)] + [R, Point(*T(SUTECZK[:2])).buffer(5)]).buffer(.7)
kb = KB.exterior.difference(ZASL); kb = [g for g in (kb.geoms if hasattr(kb, 'geoms') else [kb]) if g.length > 26]
S.path(gd(KB.difference(ZASL).intersection(box(0, 0, T((1000, 0))[0] + 60, T((0, 842))[1]))), fill='ven', fop=.15); d = ''.join(kr(list(resample(list(g.coords), 5))) for g in kb)
S.path(d, stroke='bg', sw=2.8, sop=.5); S.path(d, stroke='ven', sw=1.6, dash='4 2.8')
if not BEZ:
    NR = [(5, (430, 455)), (5, (1235, 215)), (4, (826, 722)), (3, (868, 846)), (2, (893, 1010)), (2, (430, 1075)), (1, (720, 1225))]
    for n, p in NR:
        x, y = T(p); S.nr(x, y, n, r=7, size=11)
    S.text(8, 15, ['przekrój', 'pośrodkowy'], size=11.5, weight=500, op=.8, halo=False); S.text(372, 15, 'przód →', size=11.5, weight=500, op=.8, anchor='end', halo=False)
    # jamy
    S.label(12, 262, ['komora', 'boczna'], ['w głębi półkuli'], size=12); S.leader([(36, 251), T((290, 798))])
    for y, t, c in ((262, 'komora trzecia', (990, 790)), (278.5, 'wodociąg mózgu', (768, 866)), (295, 'komora czwarta', (700, 1080))):
        S.text(238, y, t, size=12); S.leader([(234.5, y - 4), T(c)])
    S.path('M12 321H134M176 321H366', stroke='cc', sw=.8, sop=.25)
    # legenda: barwa części za numerem
    def poz(x, y, n, czesc, nm, sub):
        pod, bar, op = BARWY[czesc]
        for fl, o in (('bg', 1), (pod, 1), (bar, min(1, op * 1.5))):
            S.rect(x, y - 6, 27, 12, 6, fill=fl, fop=o)
        S.rect(x, y - 6, 27, 12, 6, stroke='cc', sw=1); S.num(x + 13.5, y, n, r=7.2, fill='hi', size=11)
        S.text(x + 32, y + 4.3, [(nm, 12.5, 650, None)] + [(q, 11.5, 500, .8) for q in sub], halo=False)
    poz(10, 337, 1, 'rdzeniom', 'rdzeniomózgowie', ['rdzeń przedłużony'])
    poz(10, 369, 2, 'kora', 'tyłomózgowie wtórne', ['most, móżdżek'])
    poz(10, 401, 3, 'srod', 'śródmózgowie', ['konary mózgu, pokrywa'])
    poz(194, 337, 4, 'miedzy', 'międzymózgowie', ['podwzgórze,', 'wzgórzomózgowie'])
    poz(194, 383, 5, 'kreso', 'kresomózgowie', ['kresomózgowie środkowe,', 'półkule mózgu'])
zapisz(S)
