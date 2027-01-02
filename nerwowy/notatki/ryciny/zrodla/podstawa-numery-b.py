# Część środkowa podstawy mózgowia z bliska (ramka z ryciny podstawa-numery-a)
from _podstawa import *
FID, H = 'podstawa-numery-b', 388
S = Rys(FID, H, 'Część środkowa podstawy mózgowia z bliska, od dołu')
K = 1.16
T = lambda p: (190 + (p[0] - 694) * K, 116 + (p[1] - 640) * K)
M = Podstawa(S, T, K)
X0, Y0, X1, Y1 = 8, 22, 372, 276
RA = 'M%s %sh%sq14 0 14 14v%sq0 14 -14 14h-%sq-14 0 -14 -14v-%sq0 -14 14 -14z' % (X0 + 14, Y0, X1 - X0 - 28, Y1 - Y0 - 28, X1 - X0 - 28, Y1 - Y0 - 28)
S.defs.append('<clipPath id="%s-kadr"><path d="M%s %sH%sV%sH%sZ"/></clipPath>' % (FID, X0, Y0, X1, Y1, X0))
S.g('clip-path="url(#%s-kadr)"' % FID)
M.polkule(2, 0, br=[([(636, 480), (614, 520), (600, 560)], 5), ([(672, 560), (664, 590), (640, 612)], 3)], bl=[])
[M.wech(z, 1.5) for z in (1, -1)]
M.srodek(1.6)
M.skronie(2, 0, br=[([(566, 738), (572, 706), (560, 672), (544, 650)], 2.6), ([(540, 700), (548, 740), (538, 776)], 2.2), ([(530, 640), (544, 628)], 2)], bl=[[(576, 690), (580, 706), (574, 724)]], wyp=34)
M.skrzyzowanie(1.6); M.pien(2, False); M.przysadka()
S.eg()
S.path('M%s %sH%sV%sH%sZ%s' % (X0 - 3, Y0 - 3, X1 + 3, Y1 + 3, X0 - 3, RA), fill='bg', extra='fill-rule:evenodd'); S.path(RA, stroke='cc', sw=1.3, sop=.55)
if not BEZ:
    P = lambda *q: T(M.p(q))
    S.text(10, 14, 'część środkowa z bliska, od dołu', size=11.5, weight=500, op=.8, halo=False); S.text(370, 14, '↑ przód', size=11.5, weight=500, op=.8, anchor='end', halo=False)
    d = kr([P(*q) for q in ((787, 513), (762, 509), (744, 488), (720, 440), (701, 398), (697, 374))] , False) + kr([P(1574 - x, y) for x, y in ((787, 513), (762, 509), (744, 488), (720, 440), (701, 398), (697, 374))])
    S.path(d, stroke='bg', sw=3.4, sop=.9); S.path(d, stroke='cc', sw=1.5, dash='4 2.8')
    L = lambda n, x, y, c=None: S.nr(x, y, n, c, r=7.2, size=11)
    L(9, *P(985, 405)); L(10, 142, 262, P(728, 458)); L(11, 222, 263, P(806, 470)); L(12, 246, 172, P(842, 336)); L(13, *P(815, 238)); L(14, 137, 139, P(694, 284)); L(15, *P(560, 350)); L(16, *P(787, 128)); L(17, *P(882, 62)); L(18, *P(985, 208)); L(19, 356, 170)
    legenda_nr(S, 291, [(9, 'odnogi mózgu', None), (10, 'dół międzykonarowy', None), (11, 'istota dziurkowana tylna', None), (12, 'ciała suteczkowate', None), (13, 'guz popielaty', None), (14, 'lejek', None), (15, 'przysadka', ['odchylona na bok']), (16, 'skrzyżowanie wzrokowe', None), (17, 'nerwy wzrokowe', None), (18, 'pasma wzrokowe', None), (19, 'płat skroniowy', None)],
               x0=12, per=[6, 5], wcol=[186, 176], lh=.6, r=7.2)
zapisz(S)
