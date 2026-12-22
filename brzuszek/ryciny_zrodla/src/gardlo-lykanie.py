"""gardlo-lykanie: cztery kadry tego samego przekroju pośrodkowego."""
from _K1_wspolne import *
import _K1_wspolne as KW
H = 640
S = Svg('gardlo-lykanie', H, 'Łykanie w czterech kadrach przekroju pośrodkowego: oddychanie, faza przygotowawcza, faza druga i faza przełykowa')
SK, X0, Y0, W_, H_ = .64, 18.6, 97, 180, 217
P2_G = [(x - 3.4 * math.exp(-((y - 325) / 12.) ** 2) + (1.6 * math.exp(-((y - 352) / 12.) ** 2)), y) for x, y in PROFIL2]
CZ = 1 / SK
KW.KADR = box(X0 - 1, Y0 - 1, X0 + W_ / SK + 1, Y0 + H_ / SK + 1)
mT = S.marker('gt', 'teal', 1.05 / SK)
mG = S.marker('gg', 'yel', 1.0 / SK)
mR = S.marker('gr', 'art', .95 / SK)
K0, K1_ = Krtan(), Krtan(-12, -28)


def G(fn):
    def r():
        n = len(S.body)
        fn()
        pogrub(S, n)
    return r


def tyl():
    tlo_ciala(S, 'a')
    podstawa(S, 'a')
    kregoslup(S, 'a')
    jama_nosowa(S, 'a')


def przod():
    wargi(S, 'a')
    szczeki(S, 'a')


uT, uP = grupa(S, 'tyl', G(tyl)), grupa(S, 'przod', G(przod))


# poza spoczynkowa: wspólna dla kadru 0 i 3
def spocz():
    uT()
    tylna_sciana(S, SC_T, 's')
    gardlo(S, K0, 's', SC_T, None)
    ciesn(S, 's')
    krtan(S, K0, 's', 'pion')
    tylna_krtan(S, K0, 's')
    naglosnia(S, K0, 's', 'pion')
    uP()
    dno_ust(S, K0, 's')
    jezyk(S, 'spokoj', 's')
    gnykowa(S, K0, 's')
    podniebienie(S, 'zwisa', 's')
    skora(S)


# krtań uniesiona, podniebienie poziomo: wspólne dla kadru 1 i 2
def gora1():
    uT()
    tylna_sciana(S, SC_WAL, 'g')
    gardlo(S, K1_, 'g', SC_WAL, None)
    ciesn_gora(S, 'g')


def gora2():
    uP()
    dno_ust(S, K1_, 'g')


def gora3():
    gnykowa(S, K1_, 'g')
    podniebienie(S, 'poziomo', 'g')
    skora(S, P2=P2_G)


uS, u1, u2, u3 = grupa(S, 's', G(spocz)), grupa(S, 'g1', G(gora1)), grupa(S, 'g2', G(gora2)), grupa(S, 'g3', G(gora3))
uK = grupa(S, 'g4', G(lambda: tylna_krtan(S, K1_, 'g')))


def strz(pts, kl, m, w=2.3, halo=True, dash=None):
    d = smooth(pts)
    if halo:
        S.path(d, stroke='bg', sw=f((w + 2.4) * CZ), sop=.85)
    S.path(d, stroke=kl, sw=f(w * CZ), dash=dash, extra=('marker-end:%s' % m) if m else '')


POW = [(24, 150), (36, 128), (62, 109), (100, 107.6), (150, 110.6), (186, 119), (212, 146), (229, 182), (233, 214), (227, 246), (213, 276), (199, 308), (194, 346), (194.6, 378), (195.6, 404)]


def przelyk_rozszerzony():
    """Kadr 3: początek przełyku rozciągnięty przez kęs."""
    prz = [(231.6, 380), (231, 388), (228.6, 396), (228, 405), (230.4, 417), (236, 429), (240.6, 440)]
    ty = [(246.6, 379), (247.4, 386), (251, 394), (252.6, 405), (250.8, 418), (247, 429), (245.8, 440)]
    d = dseg([(x - 6, y) for x, y in prz[1:]], [(x + 6.6, y) for x, y in ty[1:]][::-1])
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.75)
    d = dseg(prz, ty[::-1])
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.34)
    w_srodku(S, d, 'pr')
    for w, o in ((9, .06), (4, .09)):
        S.path(smooth(prz) + smooth(ty), stroke='cc', sw=w, sop=o)
    S.eg()
    S.path(smooth(prz), stroke='cc', sw=1.5)
    S.path(smooth(ty), stroke='cc', sw=1.5)
    S.path(smooth([(x + 6.6, y) for x, y in ty[1:]]), stroke='cc', sw=.9, sop=.6)


def kadr(i, x, y, tytul, sub, tekst):
    q = 'k%d' % i
    S.defs.append('<clipPath id="%s"><rect x="%s" y="%s" width="%s" height="%s" rx="9"/></clipPath>' % (S.id(q + 'ok'), x, y, W_, H_))
    S.add('<g clip-path="%s"><g transform="translate(%s %s) scale(%s) translate(%s %s)">' % (S.ref(q + 'ok'), x, y, SK, -X0, -Y0))
    if i in (0, 3):
        uS()
    else:
        u1()
    n = len(S.body)
    if i == 3:
        przelyk_rozszerzony()
        kes(S, 240.2, 400, 10.4, 15, -6, q)
    if i in (1, 2):
        nag = {1: 'pol', 2: 'poch'}[i]
        krtan(S, K1_, q, nag)
        uK()
        if i == 2:
            kes(S, 224.4, 218, 11.6, 21, -8, q)
        naglosnia(S, K1_, q, nag)
        u2()
        if i == 1:
            kes(S, 160, 168.6, 19, 9.6, 4, q)
        dl, sp = jezyk_dol(K1_)
        jezyk(S, 'faza%d' % i, q, dol=dl, sp=sp)
        u3()
    pogrub(S, n)
    if i in (0, 3):
        strz(POW if i == 0 else POW[:-1], 'teal', mT)
    if i == 1:
        for P_ in (GNYK, TARCZ):
            S.path(d_c(P_), stroke='bg', sw=4, sop=.7)
            S.path(d_c(P_), stroke='cc', sw=1.7, sop=.75, dash='4 3.4')
        strz([(112, 216), (119, 204), (132, 196), (149, 194)], 'art', mR)
        strz([(212, 192), (212.4, 180), (211.6, 168)], 'art', mR)
        strz([(137, 378), (135, 354), (126, 329)], 'art', mR)
    if i == 2:
        strz([(24, 150), (36, 128), (62, 109), (100, 107.6), (150, 109.6), (186, 115), (204, 124)], 'teal', None, 2.0, dash='7 5.5')
        strz([(198.6, 131.4), (211, 118.4)], 'teal', None, 3)
        strz([(227.4, 244), (232.4, 264), (235, 290), (236.4, 318)], 'yel', mG)
        strz([(170, 262.6), (184, 257.4), (198, 261), (206, 270)], 'art', mR)
    if i == 3:
        strz([(243, 418), (244.6, 430)], 'yel', mG, 2)
    S.add('</g></g>')
    S.rect(x, y, W_, H_, 9, stroke='cc', sw=1.2, sop=.45)
    S.text(x + 1, y - 6, tytul, 13, 700)
    S.text(x + W_ - 1, y - 6, sub, 11.5, 500, 'end', .8)
    for j, t in enumerate(tekst):
        S.text(x + 1, y + H_ + 14 + 14 * j, t, 11.5, 500, op=.88)


def M(i, x, y):      # współrzędne matrycy -> rysunek
    a, b = KAD[i]
    return (a + (x - X0) * SK, b + (y - Y0) * SK)


KAD = [(5, 20), (195, 20), (5, 311), (195, 311)]
kadr(0, *KAD[0], 'Oddychanie', 'przed łykaniem', ['Podniebienie zwisa, krtań nisko:', 'powietrze idzie z nosa', 'do krtani.'])
kadr(1, *KAD[1], 'Faza 1', 'przygotowawcza', ['Wargi zwarte, język pcha kęs', 'ku cieśni, podniebienie odcina', 'nos, krtań chowa się pod język.'])
kadr(2, *KAD[2], 'Faza 2', 'chwilowa', ['Kęs ześlizguje się po podniebieniu', 'i tylnej ścianie gardła; nagłośnia', 'zakrywa wejście do krtani.'])
kadr(3, *KAD[3], 'Faza 3', 'przełykowa', ['Kęs jest w przełyku. Podniebienie', 'i krtań wróciły, droga powietrza', 'znów otwarta.'])

# ---- podpisy: kadr 0
S.text(*M(0, 81, 210), ['podniebienie', 'miękkie'])
S.leader([M(0, 188, 196), M(0, 207, 176)])
S.text(*M(0, 128, 260), 'język')
S.text(9, 170, ['kość', 'gnykowa'])
S.leader([(37, 165.6), M(0, 158, 307)])
S.text(9, 202, 'nagłośnia')
S.leader([(62, 197.6), M(0, 174.6, 321)])
S.text(9, 220, 'krtań')
S.leader([(39, 215.6), (70, 212), M(0, 184, 366)])
# kadr 1
S.text(M(1, 47, 0)[0], 39.6, 'wał Passavanta')
S.leader([M(1, 193, 121.6), M(1, 214, 121.6), M(1, 239.4, 147)])
S.text(M(1, 25, 0)[0], 184, ['krtań', 'ku górze', 'i do przodu'], 12, 650, fill='art')
S.path('M%s 224.6h13' % f(M(1, 26, 0)[0]), stroke='cc', sw=1.3, dash='3 2.4')
S.text(M(1, 50, 0)[0], 228.6, 'przedtem', 11.5, 500, op=.85)
# kadr 2
S.text(M(2, 24, 0)[0], M(2, 0, 356)[1], 'nagłośnia')
S.leader([M(2, 108, 349), M(2, 128, 336), M(2, 165, 292)])

# ---- oś czasu
y = 592
S.text(152, y - 5, 'zależy od woli', 11.5, 500, 'end', .88)
S.text(160, y - 5, 'od dotknięcia cieśni – odruchowo', 11.5, 500, op=.88)
SEG = [(8, 84, 'teal', .28, 'oddychanie'), (86, 176, 'hi', .55, 'faza 1'), (178, 226, 'hi', .95, 'faza 2'), (228, 372, 'hi', .55, 'faza 3')]
for a, b, kl, o, t in SEG:
    S.rect(a, y, b - a, 16, 3, fill=kl, fop=o, stroke='cc', sw=1, sop=.7)
    S.text((a + b) / 2, y + 12.2, t, 11.5, 650, 'middle', halo=False)
S.path('M156 %sV%s' % (y - 14, y + 18), stroke='art', sw=2)
S.path('M86 %sq0 6 6 6H125q6 0 6 5q0 -5 6 -5H220q6 0 6 -6' % (y + 19), stroke='cc', sw=1.3)
S.text(131, y + 42, 'akt policzkowo-gardłowy', 12.5, 650, 'middle')
zapis(S)
