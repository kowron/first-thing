def nap(x, y, nm, sub=None, kotwica='start', cel=None, od=None, ex=None):
    nm = [nm] if isinstance(nm, str) else nm
    sub = [] if sub is None else [sub] if isinstance(sub, str) else sub
    if cel:
        w1 = szer(nm[0], 12.5, 650)
        a = od or ((x + w1 + 4 if kotwica == 'start' else x - w1 - 4), y - 4.2)
        odn(S, [a] + ([ex] if ex else []) + [cel], tlo=2.4, op=.6)
    S.label(x, y, nm, sub or None, anchor=kotwica)


S.text(10, 20, 'powierzchnia', size=14, weight=700)
S.text(10, 35, 'strona prawa ciała', size=11.5, weight=500, op=.8)
S.text(370, 20, 'warstwa głębsza', size=14, weight=700, anchor='end')
S.text(370, 35, 'strona lewa ciała', size=11.5, weight=500, op=.8, anchor='end')
S.text(M + 14, 20, 'widok od dołu', size=11.5, weight=500, op=.8, anchor='middle')
S.text(M + 14, 34, 'przód u góry', size=11.5, weight=500, op=.8, anchor='middle')

l1 = lambda x, y: L([(x, y)])[0]
q1 = lambda x, y: Q([(x, y)])[0]
nap(10, 88, ['bruzda', 'płciowo-', '-udowa'], cel=l1(76, 128), od=(56, 100))
nap(10, 206, ['warga', 'sromowa', 'większa'], cel=l1(54, 216), od=(48, 202))
nap(10, 262, ['warga', 'sromowa', 'mniejsza'], cel=l1(27, 262), od=(48, 258))
nap(10, 366, 'krocze', 'ok. 2,5 cm', cel=(M - 30, 354), od=(53, 362))
nap(10, 404, 'odbyt', cel=(M - 3, 394.6))
S.path('M%s 327.5l8 0m-4 0l0 53.5m-4 0l8 0' % f(M - 34), stroke='cc', sw=1.3)

XR = 370
nap(XR, 70, 'wzgórek łonowy', None, 'end', cel=(M + 62, 78))
nap(XR, 100, 'spojenie łonowe', None, 'end', cel=(M + 4, 134))
nap(XR, 128, ['trzon', 'łechtaczki'], None, 'end', cel=(M + 9, 158))
nap(XR, 164, ['gałąź kości', 'łonowej', 'i kulszowej'], None, 'end', cel=q1(66, 200))
nap(XR, 216, ['odnoga', 'łechtaczki'], None, 'end', cel=q1(44, 207))
nap(XR, 252, ['opuszka', 'przedsionka'], 'splot żylny', 'end', cel=q1(38, 254))
nap(XR, 304, ['przepona', 'moczowo-', '-płciowa'], None, 'end', cel=q1(76, 296))
nap(XR, 372, ['gruczoł', 'przedsionkowy', 'większy'], None, 'end', cel=q1(56, 304))

XN = 70
nry = [(1, 142, (M, 150.4)), (2, 160, l1(9, 175)), (3, 178, (M - 1, 188)), (4, 196, l1(3.4, 197)), (5, 226, l1(13, 226)), (6, 244, (M - .4, 242)),
       (7, 280, (M - 15, 280)), (8, 298, (M - 1, 280)), (9, 316, (l1(17, 291.8)[0], 291.8)), (10, 334, (M - 4, 317.4)), (11, 352, (M - 3, 325.4))]
for n, y, c_ in nry:
    odn(S, [(XN, y), c_], tlo=2.4, op=.55, r=1.8)
for n, y, c_ in nry:
    S.num(XN, y, n, fill='hi')
S.path('M14 434L366 434', stroke='cc', sw=1, sop=.3)
yk = legenda(S, 452, [(1, 'spoidło przednie warg', None, 'hi'), (2, 'napletek łechtaczki', None, 'hi'), (3, 'żołądź łechtaczki', None, 'hi'), (4, 'wędzidełko łechtaczki', None, 'hi'),
                      (5, 'przedsionek pochwy', None, 'hi'), (6, 'ujście cewki moczowej', 'na brodawce cewkowej', 'hi'),
                      (7, 'błona dziewicza', 'półksiężycowata', 'hi'), (8, 'ujście pochwy', None, 'hi'), (9, 'ujście przewodu gruczołu przedsionkowego', None, 'hi'),
                      (10, 'wędzidełko warg sromowych', None, 'hi'), (11, 'spoidło tylne warg', None, 'hi')], cols=2, x0=12, wcol=180, lh=17)
S.h = round(yk)
