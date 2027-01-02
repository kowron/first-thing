"""gardlo-przekroj: trzy części gardła, trzy otwory ściany przedniej, skrzyżowanie dróg."""
from _K1_wspolne import *
H = 596
S = Svg('gardlo-przekroj', H, 'Przekrój pośrodkowy głowy i szyi: część nosowa, ustna i krtaniowa gardła, trzy otwory ściany przedniej i skrzyżowanie drogi powietrza z drogą pokarmu')
KN, KU, KK = ('ven', .36), ('mix', .34), ('grn', .32)
Y1, Y2, Y3 = 219, 291, 393
k = Krtan()
S.g('transform="translate(-3 2)"')
glowa(S, k, C6='C6', wsp=.06, pietra=[KN + (60, Y1), KU + (Y1, Y2), KK + (Y2, Y3), ('musc', .3, Y3, 480)])

# granice części
for x0, x1, y in ((216, 247, Y1), (209, 247, Y2)):
    S.path('M%s %sL%s %s' % (x0, y, x1, y), stroke='bg', sw=3, sop=.7)
    S.path('M%s %sL%s %s' % (x0, y, x1, y), stroke='cc', sw=1.3, dash='4 3')

# trzy otwory ściany przedniej
OTW = [[(185, 94), (187, 107), (187, 122), (184, 143)], [(212.4, 222.6), (203.6, 227.4), (196.6, 234.6)], [(205.2, 253), (209.6, 274), (212, 295), (213.4, 316)]]
for pts in OTW:
    c = smooth(pts)
    S.path(c, stroke='cc', sw=6.4)
    S.path(c, stroke='hi', sw=4)

# drogi: powietrze i pokarm
mt, mg = S.marker('gt', 'teal', 1.25), S.marker('gg', 'yel', 1.25)
POW = [(25, 146), (34, 127), (58, 109), (100, 107.6), (150, 110.6), (186, 119), (212, 146), (229, 182), (233, 214), (227, 246), (214, 276), (200.6, 308), (194, 346), (194.6, 390), (196.6, 418)]
POK = [(76, 184), (92, 171.6), (120, 165.6), (152, 165.6), (180, 175), (196, 196), (206.6, 226), (221, 252), (232.6, 284), (237, 320), (238.6, 352), (238.6, 384), (239.6, 404), (240.6, 416)]
for pts, kl, m in ((POK, 'yel', mg), (POW, 'teal', mt)):
    d = smooth(pts)
    S.path(d, stroke='bg', sw=5.4, sop=.8)
    S.path(d, stroke=kl, sw=2.7, extra='marker-end:%s' % m)
S.circle(221, 253, 13, stroke='bg', sw=4.4, sop=.8)
S.circle(221, 253, 13, stroke='cc', sw=2)

for n, x, y in ((1, 187, 101), (2, 186, 242), (3, 191, 322)):
    S.num(x, y, n, r=8, fill='hi', size=12.5)
S.eg()

# ------------------------------------------------------------------ podpisy
S.text(376, 18, 'Trzy części gardła', 14, 700, 'end')
S.text(376, 34, ['przekrój pośrodkowy,', 'prawa połowa głowy i szyi'], 11.5, 500, 'end', .8)
S.text(376, 66, '← przód  ·  tył →', 11.5, 500, 'end', .8)

S.text(376, 114, 'sklepienie gardła', anchor='end')
S.leader([(274, 110), (262, 115), (218, 102.4)])
S.text(376, 134, 'migdałek gardłowy', anchor='end')
S.leader([(263, 131), (233, 127)])
S.text(376, 154, ['ujście gardłowe', 'trąbki słuchowej'], anchor='end')
S.leader([(280, 150), (203, 130)])

S.text(70, 72, 'jama nosowa')
S.text(108, 211, ['podniebienie', 'miękkie'])
S.leader([(184, 205), (203, 180)])

for nm, y0, y1, (kl, o) in ((['część', 'nosowa'], 176, Y1, KN), (['część', 'ustna'], Y1, Y2, KU), (['część', 'krtaniowa'], Y2, Y3, KK)):
    a, b = y0 + 2 + 2, y1 + 2 - 2
    if y0 == 176:      # część nosowa sięga wyżej (sklepienie) – pasek gaśnie ku górze
        a -= 10
        d = 'M303 %sV%sA3 3 0 0 0 309 %sV%s' % (f(a), f(b - 3), f(b - 3), f(a))
        S.path(d, fill=S.lingrad('pn', 0, a, 0, a + 26, [(0, kl, 0), (1, kl, .62)], 'userSpaceOnUse'), stroke=S.lingrad('pk', 0, a, 0, a + 26, [(0, 'cc', 0), (1, 'cc', 1)], 'userSpaceOnUse'), sw=1.1)
    else:
        S.rect(303, a, 6, b - a, 3, fill='bg')
        S.rect(303, a, 6, b - a, 3, fill=kl, fop=.62, stroke='cc', sw=1.1)
    S.text(315, (a + b) / 2 - 3.4, nm)
S.text(315, 413, ['6. kręg', 'szyjny'])
S.leader([(311, 409), (281, 378)])

S.text(8, 338, 'kość gnykowa')
S.leader([(95, 333.6), (157, 309)])
S.text(8, 362, 'nagłośnia')
S.leader([(68, 357.6), (174.6, 316.6)])
S.text(8, 392, ['chrząstka', 'pierścieniowata'])
S.leader([(70, 388), (168, 384)])
S.text(8, 436, 'tchawica')
S.leader([(62, 432), (184, 432)])
S.text(248, 494, 'przełyk', anchor='middle')
S.leader([(247, 481), (241.6, 444)])

# ------------------------------------------------------------------ legenda
y = 506
S.path('M12 %sL368 %s' % (y, y), stroke='cc', sw=.9, sop=.3)
S.text(12, y + 19, 'Otwory w ścianie przedniej', 12.5, 700)
for i, (a, b) in enumerate((('nozdrza tylne', 'jama nosowa'), ('cieśń gardła', 'jama ustna'), ('wejście do krtani', 'krtań'))):
    yy = y + 37 + i * 19
    S.num(20, yy, i + 1, r=7.6, fill='hi')
    S.text(33, yy + 4.3, a)
    S.text(131, yy + 4.3, '→ ' + b, 11.5, 500, op=.8)
S.text(232, y + 19, 'Drogi', 12.5, 700)
for i, (kl, t, m) in enumerate((('teal', 'powietrza', mt), ('yel', 'pokarmu', mg))):
    yy = y + 37 + i * 19
    S.path('M233 %sL253 %s' % (f(yy), f(yy)), stroke=kl, sw=2.7, extra='marker-end:%s' % m)
    S.text(266, yy + 4.3, t)
S.circle(245, y + 75, 6.6, stroke='cc', sw=1.8)
S.text(266, y + 79.3, 'skrzyżowanie dróg')
zapis(S)
