import sys, os, math, re, random
sys.path.insert(0, os.path.dirname(__file__))
from o1_lib import Svg, C, f, lingrad, radgrad, HALO, smooth

FID = 'ciesn-gardla'
OUT = os.path.join(os.path.dirname(__file__), '../../data/notatka/fig/%s.svg' % FID)
H = 426
s = Svg(FID, H, 'Widok przez szeroko otwarte usta: podniebienie twarde i miękkie, języczek, łuki podniebienne, migdałki podniebienne i obrys cieśni gardła')

CX, CY = 190, 186          # środek otworu ust
ORX, ORY = 92, 130         # otwór ust (wewnętrzny brzeg warg)
LRX, LRY = 106, 146        # zewnętrzny brzeg warg


def mir(d):
    toks = re.findall(r'[MLCSQZ]|-?\d+(?:\.\d+)?', d)
    out, idx = '', 0
    for t in toks:
        if t in 'MLCSQZ':
            out += t
            idx = 0
        else:
            v = float(t)
            if idx % 2 == 0:
                v = 380 - v
            out += ('' if out[-1] in 'MLCSQZ' else ' ') + f(v)
            idx += 1
    return out


def both(d, **kw):
    s.path(d, **kw)
    s.path(mir(d), **kw)


def mpts(pts):
    return [(380 - x, y) for x, y in pts]


def ell_path(cx, cy, rx, ry):
    return 'M%s %sA%s %s 0 1 0 %s %sA%s %s 0 1 0 %s %sZ' % (f(cx - rx), f(cy), f(rx), f(ry), f(cx + rx), f(cy), f(rx), f(ry), f(cx - rx), f(cy))


s.defs.append('<clipPath id="%s-clip"><ellipse cx="%s" cy="%s" rx="%s" ry="%s"/></clipPath>' % (FID, CX, CY, ORX, ORY))
s.defs.append(radgrad(FID, 'phx', .5, .3, .75, [(0, 'bg', .12), (.5, 'cc', .05), (1, 'cc', .5)]))
s.defs.append(lingrad(FID, 'phxd', 0, 0, 0, 1, [(0, 'cc', .1), (.35, 'cc', 0), (.75, 'cc', .12), (1, 'cc', .6)]))
s.defs.append(lingrad(FID, 'tong', 0, 0, 0, 1, [(0, 'cc', .12), (.3, 'cc', 0), (1, 'bg', .2)]))
s.defs.append(radgrad(FID, 'tons', .42, .35, .7, [(0, 'bg', .45), (1, 'bg', 0)]))
s.defs.append(lingrad(FID, 'uvu', 0, 0, 1, 0, [(0, 'cc', .12), (.35, 'bg', .45), (.6, 'bg', .15), (1, 'cc', .15)]))
s.defs.append(radgrad(FID, 'mouth', .5, .5, .55, [(0, 'cc', 0), (.8, 'cc', .05), (1, 'cc', .32)]))
s.defs.append(lingrad(FID, 'hp', 0, 0, 0, 1, [(0, 'bg', .55), (1, 'bg', 0)]))
s.defs.append(radgrad(FID, 'vel', .5, .1, .9, [(0, 'bg', .25), (.6, 'bg', 0), (1, 'cc', .18)]))
s.defs.append(lingrad(FID, 'lip', 0, 0, 0, 1, [(0, 'bg', .35), (.5, 'bg', 0), (1, 'cc', .12)]))

# geometria łuków (lewa strona rysunku = prawa strona ciała)
A_EDGE = [(157, 192), (144, 202), (135, 224), (130, 254), (128, 284)]      # wolny brzeg łuku przedniego (językowo-podniebiennego)
A_LAT = [(146, 186), (133, 198), (124, 222), (119, 254), (116, 286)]       # boczny zarys fałdu łuku przedniego
P_MED = [(168, 185), (162, 203), (159, 234), (158, 262), (157, 288)]       # przyśrodkowy brzeg łuku tylnego (gardłowo-podniebiennego)
P_LAT = [(160, 191), (153, 208), (149, 236), (148, 264), (147, 288)]       # boczny brzeg łuku tylnego

# ================= wnętrze (przycięte do otworu ust) =================
s.add('<g clip-path="url(#%s-clip)">' % FID)
s.add('<rect x="80" y="56" width="220" height="270" style="fill:%s"/>' % C['bg'])
s.add('<rect x="80" y="56" width="220" height="270" style="fill:%s;fill-opacity:.4"/>' % C['art'])

# podniebienie miękkie + łuki (jedna „zasłona”)
VEL = 'M98 144C136 128 164 122 190 122C216 122 244 128 282 144L292 174L292 330L88 330L88 174Z'
s.path(VEL, fill='art', fop=.52)
s.path(VEL, fill='url(#%s-vel)' % FID)
s.add('<g transform="translate(0 -16)">')
# fałdy łuków przednich (wypukłe – jaśniejsze)
ARCH_A = smooth(A_LAT + list(reversed(A_EDGE)), closed=True, t=.6)
both(ARCH_A, fill='bg', fop=.16)

# dół migdałkowy między łukami (cień)
FOSSA = smooth(A_EDGE + list(reversed(P_LAT)), closed=True, t=.6)
both(FOSSA, fill='art', fop=.5)
both(FOSSA, fill='cc', fop=.24)
# dół nadmigdałkowy
both('M152 207C147 212 144 220 143 230C147 227 150 221 152 214Z', fill='cc', fop=.6)
# migdałki podniebienne
TONS = 'M138 233C145 233 149 244 149 258C149 272 146 284 139 286C132 286 130 274 130 259C130 245 132 233 138 233Z'
both(TONS, fill='bg')
both(TONS, fill='art', fop=.6)
both(TONS, fill='url(#%s-tons)' % FID)
both(TONS, stroke='cc', sw=1.3)
for (x, y, a) in [(137, 245, 70), (142, 253, 60), (135, 261, 80), (141, 268, 65), (137, 277, 75), (143, 242, 55)]:
    s.ellipse(x, y, 2.5, .95, fill='cc', fop=.6, rot=a)
    s.ellipse(380 - x, y, 2.5, .95, fill='cc', fop=.6, rot=-a)

# ================= gardło: tylna ściana widoczna przez cieśń =================
PH = smooth([(168, 185), (178, 181.5), (190, 180), (202, 181.5)] + mpts(P_MED) + [(190, 292)] + list(reversed(P_MED)), closed=True, t=.6)
s.path(PH, fill='bg')
s.path(PH, fill='art', fop=.78)
s.path(PH, fill='url(#%s-phx)' % FID)
s.path(PH, fill='url(#%s-phxd)' % FID)
for (x0, y0, x1, y1) in [(175, 222, 173, 262), (205, 224, 207, 264), (190, 236, 190, 270)]:
    s.path('M%s %sC%s %s %s %s %s %s' % (f(x0), f(y0), f(x0 - 3), f(y0 + 12), f(x1 + 3), f(y1 - 12), f(x1), f(y1)), stroke='cc', sw=.9, sop=.2)
# cień języczka na tylnej ścianie
s.ellipse(193, 214, 8, 14, fill='cc', fop=.22)

# łuki tylne (gardłowo-podniebienne)
PARCH = smooth(P_MED + list(reversed(P_LAT)), closed=True, t=.6)
both(PARCH, fill='bg')
both(PARCH, fill='art', fop=.62)
both(smooth([(165, 191), (160, 211), (157, 240), (156, 270)], t=.9), stroke='bg', sw=1.8, sop=.4)
both(PARCH, stroke='cc', sw=1.3)

# łuki przednie (językowo-podniebienne): wolny brzeg
both(smooth([(151, 196), (140, 208), (132, 230), (128, 258), (126, 284)], t=.9), stroke='bg', sw=2.2, sop=.45)
both(smooth(A_EDGE, t=.9), stroke='cc', sw=1.9)
both(smooth(A_LAT, t=.9), stroke='cc', sw=1, sop=.3)

# języczek
UV = 'M181 178C181 191 182 203 184.5 211C186.5 217 193.5 217 195.5 211C198 203 199 191 199 178Z'
s.path(UV, fill='bg')
s.path(UV, fill='art', fop=.55)
s.path(UV, fill='url(#%s-uvu)' % FID)
s.path('M181 180C181 191 182 203 184.5 211C186.5 217 193.5 217 195.5 211C198 203 199 191 199 180', stroke='cc', sw=1.6)
# wolny brzeg podniebienia miękkiego
s.path('M160 190C165 186 173 182 181 180.5M199 180.5C207 182 215 186 220 190', stroke='cc', sw=1.7)

s.add('</g>')
# ================= podniebienie twarde =================
def arc_pts(rx, ry, cy, a0, a1, n=24):
    return [(CX + rx * math.sin(math.radians(a0 + (a1 - a0) * i / n)), cy - ry * math.cos(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
TC = 158
inner = arc_pts(76, 82, TC, -72, 72)
HP = 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in inner) + 'C252 134 222 124 190 124C158 124 128 134 %s %sZ' % (f(inner[0][0]), f(inner[0][1]))
s.path(HP, fill='bg')
s.path(HP, fill='art', fop=.22)
s.path(HP, fill='url(#%s-hp)' % FID)
s.path('M190 88L190 122', stroke='bg', sw=2.6, sop=.85)
s.path('M190 88L190 122', stroke='cc', sw=.8, sop=.22)
s.ellipse(190, 86, 4, 3, fill='art', fop=.35, stroke='cc', sw=.8)
for (y, w) in [(94, 24), (102, 30), (110, 34)]:
    both('M%s %sC%s %s %s %s %s %s' % (f(186), f(y), f(180), f(y - 4), f(186 - w + 6), f(y - 3), f(186 - w), f(y + 3)), stroke='cc', sw=1, sop=.3)
    both('M%s %sC%s %s %s %s %s %s' % (f(186), f(y + 1.3), f(180), f(y - 2.7), f(186 - w + 6), f(y - 1.7), f(186 - w), f(y + 4.3)), stroke='bg', sw=1, sop=.55)
# granica podniebienia twardego i miękkiego
s.path('M112 144C136 132 162 124 190 124C218 124 244 132 268 144', stroke='cc', sw=1, sop=.45, extra='stroke-dasharray:3 2.5')

# zęby górne – pojedyncze korony wzdłuż łuku
def teeth(cx, cy, ro, ri, angs, up=True):
    for a0, a1 in zip(angs[:-1], angs[1:]):
        g = .9
        pts = []
        for (rx, ry), a in [(ro, a0 + g), (ro, a1 - g), (ri, a1 - g * 1.4), (ri, a0 + g * 1.4)]:
            sgn = -1 if up else 1
            pts.append((cx + rx * math.sin(math.radians(a)), cy + sgn * ry * math.cos(math.radians(a))))
        (x0, y0), (x1, y1), (x2, y2), (x3, y3) = pts
        mx, my = (x0 + x1) / 2, (y0 + y1) / 2
        # lekko wypukła krawędź zewnętrzna i zaokrąglenie
        d = 'M%s %sQ%s %s %s %sL%s %sQ%s %s %s %sZ' % (f(x0), f(y0), f(mx + (mx - cx) * .02), f(my + (my - cy) * .02), f(x1), f(y1), f(x2), f(y2),
                                                    f((x2 + x3) / 2), f((y2 + y3) / 2), f(x3), f(y3))
        s.path(d, fill='bg', stroke='cc', sw=1.2)
        s.path(d, fill='url(#%s-hp)' % FID)
UANG = [-74, -61, -49, -38, -28, -19, -10, 0, 10, 19, 28, 38, 49, 61, 74]
teeth(CX, TC, (90, 98), (76, 82), UANG, up=True)

# ================= język =================
s.add('<g transform="translate(0 -16)">')
TG = ('M86 346L86 292C98 286 112 283 125 283C138 283 148 286 156 287C168 285 180 284 190 284'
      'C200 284 212 285 224 287C232 286 242 283 255 283C268 283 282 286 294 292L294 346Z')
s.path(TG, fill='bg')
s.path(TG, fill='musc', fop=.52)
s.path(TG, fill='url(#%s-tong)' % FID)
s.path('M86 292C98 286 112 283 125 283C138 283 148 286 156 287C168 285 180 284 190 284C200 284 212 285 224 287C232 286 242 283 255 283C268 283 282 286 294 292', stroke='cc', sw=1.8)
s.path('M190 292L190 314', stroke='cc', sw=1.1, sop=.3)
rng = random.Random(4)
for i in range(80):
    x = rng.uniform(100, 280)
    y = rng.uniform(292, 326)
    s.circle(x, y, rng.uniform(.6, 1.1), fill='bg', fop=.55)
for k in range(-4, 5):
    s.circle(190 + k * 9.5, 294.5 - abs(k) * 1.6 + 2, 1.9, fill='musc', fop=.7, stroke='cc', sw=.7)

s.add('</g>')
# zęby dolne
LANG = [-56, -44, -33, -23, -14.5, -7, 0, 7, 14.5, 23, 33, 44, 56]
teeth(CX, 234, (90, 82), (80, 70), LANG, up=False)

# cień przy brzegu otworu (głębia)
s.add('<ellipse cx="%s" cy="%s" rx="%s" ry="%s" style="fill:url(#%s-mouth)"/>' % (CX, CY, ORX, ORY, FID))

# ================= obrys cieśni gardła (wyróżnienie) =================
s.add('<g transform="translate(0 -16)">')
ISTH = smooth(list(reversed(A_EDGE)) + [(167, 186), (180, 181.5), (182.5, 198), (185.5, 211), (190, 215.5), (194.5, 211), (197.5, 198), (200, 181.5), (213, 186)]
              + mpts(A_EDGE) + [(240, 287), (224, 288), (190, 285), (156, 288), (140, 287)], closed=True, t=.55)
s.path(ISTH, stroke='hi', sw=6.5, sop=.8)
s.path(ISTH, stroke='cc', sw=1, sop=.6, extra='stroke-dasharray:3 3')
s.add('</g>')
s.add('</g>')

# ================= wargi =================
LIPS = ell_path(CX, CY, LRX, LRY) + ell_path(CX, CY, ORX, ORY)
s.path(LIPS, fill='bg', extra='fill-rule:evenodd')
s.path(LIPS, fill='musc', fop=.58, extra='fill-rule:evenodd')
s.path(LIPS, fill='url(#%s-lip)' % FID, extra='fill-rule:evenodd')
s.ellipse(CX, CY, LRX, LRY, stroke='cc', sw=1.9)
s.ellipse(CX, CY, ORX, ORY, stroke='cc', sw=1.6)
# ================= podpisy =================
LX, RX = 6, 300
s.text(LX, 88, ['podniebienie', 'twarde'])
s.leader([(LX + 70, 92), (150, 106)])
s.text(LX, 140, ['podniebienie', 'miękkie'])
s.leader([(LX + 70, 144), (140, 152)])
s.text(LX, 190, ['łuk językowo-', '-podniebienny', ('(przedni)', 11.5, 500, .8)])
s.leader([(LX + 78, 202), (135, 206)])
s.text(LX, 244, ['migdałek', 'podniebienny'])
s.leader([(LX + 74, 248), (134, 246)])
s.text(LX, 298, ['nasada', 'języka'])
s.leader([(LX + 46, 296), (168, 271)])

s.text(RX, 104, ['języczek'])
s.leader([(RX - 2, 108), (196, 184)])
s.text(RX, 140, ['dół nad-', 'migdałkowy'])
s.leader([(RX - 2, 144), (232, 204)])
s.text(RX, 186, ['tylna ściana', 'gardła'])
s.leader([(RX - 2, 190), (209, 230)])
s.text(RX, 232, ['łuk gardłowo-', '-podniebienny', ('(tylny)', 11.5, 500, .8)])
s.leader([(RX - 2, 240), (226, 246)])
# cieśń gardła – etykieta wyróżniona
s.add('<rect x="%s" y="%s" width="78" height="22" rx="8" style="fill:%s;fill-opacity:.85;stroke:currentColor;stroke-width:1.3"/>' % (RX - 4, 282, C['hi']))
s.text(RX + 35, 298, ['cieśń gardła'], size=13, weight=750, anchor='middle', halo=False)
s.leader([(RX - 4, 293), (252, 271)])

# objaśnienie granic cieśni
s.text(190, 362, [('cieśń gardła: od góry wolny brzeg podniebienia miękkiego z języczkiem,', 11.5, 500, .85),
                  ('z boków łuki podniebienne, od dołu nasada języka;', 11.5, 500, .85),
                  ('migdałek podniebienny leży między łukami (u dorosłego widać go', 11.5, 500, .85),
                  ('dopiero przy języku przyciśniętym ku dołowi)', 11.5, 500, .85)], anchor='middle', halo=False)

s.save(OUT)
print('ok', OUT)
