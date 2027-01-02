# Podstawa mózgowia w całości: numery części tylnej i przedniej (oraz płat skroniowy); część środkowa z bliska – podstawa-numery-b
from _podstawa import *
FID, H = 'podstawa-numery-a', 492
S = Rys(FID, H, 'Podstawa mózgowia od dołu: numery części tylnej i przedniej')
K = .1865
T = lambda p: (190 + (p[0] - 694) * K, 10 + (p[1] - 74) * K)
M = Podstawa(S, T, K)
M.polkule(); [M.wech(z) for z in (1, -1)]
M.srodek(.9); M.skronie(); M.skrzyzowanie(.9); M.mozdzek(); M.pien()
if not BEZ:
    t, p = T, lambda *q: T(M.p(q))
    S.text(12, 15, 'widok od dołu', size=11.5, weight=500, op=.8, halo=False); S.text(368, 300, 'tył ↓', size=11.5, weight=500, op=.8, anchor='end', halo=False); S.text(368, 15, 'przód ↑', size=11.5, weight=500, op=.8, anchor='end', halo=False)
    # ramka: to, co pokazuje druga rycina
    a, b = p(470, 60), p(1104, 470); S.rect(a[0], a[1] - 3, b[0] - a[0], b[1] - a[1] + 5, 5, stroke='bg', sw=3, sop=.8); S.rect(a[0], a[1] - 3, b[0] - a[0], b[1] - a[1] + 5, 5, stroke='cc', sw=1.2, dash='4 3')
    S.nr(*t((430, 300)), 20); S.nr(*t((290, 720)), 19); S.nr(*t((1050, 1250)), 8)
    LE = [(23, 40, t((656, 285))), (22, 62, t((624, 440))), (24, 84, t((608, 578))), (25, 106, t((572, 614))), (7, 192, p(352, 960)), (3, 214, p(572, 1180)), (1, 236, p(560, 1420))]
    PR = [(21, 38, t((694, 200))), (4, 150, p(960, 600)), (6, 172, p(868, 720)), (5, 194, p(790, 840)), (2, 216, p(850, 1200))]
    for n, y, c in LE:
        S.nr(52, y, n, c)
    for n, y, c in PR:
        S.nr(328, y, n, c)
    S.path('M12 316H368', stroke='cc', sw=.8, sop=.25)
    NG = lambda x, y, tx: S.text(x, y, tx, size=11.5, weight=700, op=.8, halo=False)
    NG(12, 332, 'CZĘŚĆ TYLNA'); NG(200, 332, 'CZĘŚĆ ŚRODKOWA'); NG(200, 379, 'CZĘŚĆ PRZEDNIA')
    legenda_nr(S, 345, [(1, 'rdzeń przedłużony', None), (2, 'piramida', None), (3, 'oliwka', None), (4, 'most', None), (5, 'bruzda podstawna', None), (6, 'wyniosłości piramidowe', None), (7, ['konar środkowy móżdżku'], None), (8, 'móżdżek', None)], cols=1, x0=12, lh=.6, wcol=186, r=7)
    S.text(200, 346, 'w ramce 9–18, następna rycina', size=11.5, weight=500, op=.8, halo=False); legenda_nr(S, 358.5, [(19, 'płat skroniowy', None)], cols=1, x0=200, lh=.6, r=7, wcol=170)
    legenda_nr(S, 392, [(20, 'płaty czołowe', None), (21, 'szczelina podłużna mózgu', None), (22, 'pasmo węchowe', None), (23, 'opuszka węchowa', None), (24, 'trójkąt węchowy', None), (25, ['istota dziurkowana', 'przednia'], None)], cols=1, x0=200, lh=.2, r=7, wcol=176)
zapisz(S)
