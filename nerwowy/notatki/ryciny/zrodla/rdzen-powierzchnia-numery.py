# Odcinek rdzenia kręgowego z przodu i z tyłu, z przekrojem na górze
from _rdzen import *
FID, H = 'rdzen-powierzchnia-numery', 404
S = Rys(FID, H, 'Odcinek rdzenia kręgowego z przodu i z tyłu, z przekrojem na górze i nićmi korzeni: bruzdy, sznury i pęczki')
PRZ, BOC, KLI, SMU = ('soft', 'musc', .36), ('soft3', 'yel', .04), ('soft2', 'grn', .16), ('soft2', 'grn', .42)
k, tl, L, yt = .31, .58, 178, 52
XA, XT = 95, 285
POLA_G = [([(0, 130), (0, 0), (30, 20), (70, 60), (X_POLE + 18, 130)], *PRZ), ([(X_POLE + 18, 130), (70, 60), (60, -20), (X_BT + 6, -90), (X_BT, -140), (260, -140), (260, 130)], *BOC),
          ([(X_BT, -140), (X_BT + 6, -90), (40, -30), (14, -10), (X_PT, -140)], *KLI), ([(X_PT, -140), (14, -10), (0, -10), (0, -140)], *SMU)]
A, T_ = Odcinek(S, XA, yt, k, tl, L, False, 'a'), Odcinek(S, XT, yt, k, tl, L, True, 't')
HK = (8, 88); HT = (4, 79); DT = 17; NK = ('soft3', 'yel', .22); nr = 0
# to, co wychodzi z drugiej strony rdzenia: z przodu – korzeń grzbietowy ze zwojem, z tyłu – korzeń brzuszny; łączą się w nerw rdzeniowy
for od, cx in ((A, XA), (T_, XT)):
    for z in (1, -1):
        for h in (HK if od is A else HT):
            nr += 1; y = yt + h + 46 + (0 if od is A else DT)
            c = cr_pts([(cx + z * 46, y - 18), (cx + z * 57, y - 8), (cx + z * 72, y + 7), (cx + z * 82, y + 20)], 8); naczynie_(S, c, 3.8, *NK)
            if od is A:
                zwoj_(S, nr, cx + z * 69, y + 3.5, 8.4, 5.2, z * 46)
A.rysuj([(0, X_POLE + 13, *PRZ), (X_POLE + 13, 175, *BOC)])          # sznur przedni sięga bocznego brzegu pola korzeniowego
for z in (1, -1):
    S.path(kr([A.na(z * (X_POLE - 1), h) for h in (2, L / 3, L * .66, L - 2)]), stroke='bg', sw=8.5, sop=.5, cap='butt')
A.rowek(0, 2.4, .9, 7)
T_.rysuj([(0, X_PT, *SMU), (X_PT, X_BT, *KLI), (X_BT, 175, *BOC)])
T_.rowek(0, 1.5, .85); [T_.rowek(z * X_BT, 1.7, .85, 6) for z in (1, -1)]; [T_.rowek(z * X_PT, .8, .6, 2.6) for z in (1, -1)]
for od in (A, T_):
    S.uz(od.n + 'w', stroke='cc', sw=2); od.wierzch(POLA_G)
r = random.Random(3)
for h0 in HK:
    for z in (1, -1):
        nr += 1; y = yt + h0 + 46
        zr = [A.na(z * (X_POLE + (-10 if i % 2 else 8) + r.uniform(-4, 4)), h0 + 4.4 * i) for i in range(9)]
        nici(S, zr, (XA + z * 62, y + 9), (XA + z * 89, y + 30), nr, w2=5.4)
for h0 in HT[::-1]:                                        # korzenie grzbietowe: nici jedna za drugą, bez przerw między sąsiednimi korzeniami
    for z in (1, -1):
        nr += 1; y = yt + h0 + 46 + DT
        zr = [T_.na(z * X_BT, h0 + 1 + 7.6 * i) for i in range(10)]
        nici(S, zr, (XT + z * 59, y + 3), (XT + z * 89, y + 30), nr, w2=5.4, zwoj=(XT + z * 72, y + 12.5, 9, 5.6, z * 37))
if not BEZ:
    for x, t in ((XA, 'od przodu'), (XT, 'od tyłu')):
        S.text(x, 14, t, size=13, weight=700, anchor='middle', halo=False)
    G = lambda od, x, h: od.na(x, h)
    S.nr(XA, 268, 1, G(A, 0, L - 8)); S.nr(XA + 12.5, 206, 2); S.nr(XA + 27, 268, 3, G(A, X_POLE, L - 12)); S.nr(XA + 43, 206, 4)
    S.nr(XT + 38, 228, 4); S.nr(XT + 70, 62, 6, [T_.na(X_BT, 4)])
    xl, xp, yb = XT - X_BT * k - .5, XT - 1.5, 254
    S.path('M%s %sq0 4 4 4H%sq3.5 0 3.5 4q0 -4 3.5 -4H%sq4 0 4 -4' % (f1(xl), yb, f1((xl + xp) / 2 - 3.5), f1(xp - 4)), stroke='cc', sw=1.2)
    S.nr((xl + xp) / 2 - 3, 270, 7)
    for n, x, cel in ((11, 3.5, G(T_, 0, L - 10)), (10, 22, G(T_, 15, L - 7)), (9, 40, G(T_, X_PT, L - 11)), (8, 58, G(T_, 52, L - 9)), (5, 76, G(T_, X_BT, L - 15))):
        S.nr(XT + x, 270, n, cel)
    for x, od, t, cel in ((8, A, ['nici korzeni', 'brzusznych'], (XA - 46, 186)), (190, T_, ['nici korzeni', 'grzbietowych'], (XT - 34, 184))):
        S.text(x, 262, t, size=11.5, weight=500, op=.8); S.leader([(x + 32, 251), cel])
    S.path('M12 285H368', stroke='cc', sw=.8, sop=.25)
    BL = ('soft3', 'musc', .14)
    legenda_nr(S, 299, [(1, 'szczelina pośrodkowa przednia', None), (2, 'sznur przedni', None, PRZ), (3, 'pole korzeniowe przednie', None), (4, 'sznur boczny', None, BL), (5, 'bruzda boczna tylna', None), (6, 'pole korzeniowe tylne', None),
                        (7, 'sznur tylny', None, ('soft2', 'grn', .28)), (8, 'pęczek klinowaty', None, KLI), (9, 'bruzda pośrednia tylna', ['tylko część szyjna', 'i górna piersiowa']), (10, 'pęczek smukły', None, SMU), (11, 'bruzda pośrodkowa tylna', None)],
               x0=6, wcol=[186, 186], per=[6, 5], lh=1.4, pas=True)
zapisz(S)
