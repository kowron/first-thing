"""Ozdoby strony w tym samym reliefie co znaki (kamea.py):   python ozdoby.py <katalog grafika> [nazwa …]
  szczelina – kolbka włókna, szczelina i błona po drugiej stronie („odpowiedzi jeszcze nie ma”, „nie ma takiego pytania”)
  oslonki   – przekrój nerwu: pierścienie osłonek, biały ślad na płytach z ametystu
  ogon      – ogon koński: koniec rdzenia na dole strony
  kartka    – kartka notatek z rysunkiem kory mózgu (pusta zakładka Notatki)
  tlo       – nieruchome tło całej strony: duże neurony, bardzo delikatny relief"""
import sys
import numpy as np
from kamea import *
A = np.array
OZDOBY = {}
def ozdoba(f): OZDOBY[f.__name__] = f; return f
def zapisz(im, plik, **o): im.save(plik, 'WEBP', method=6, **{'quality': 80, 'alpha_quality': 80, **o}); import os; print(plik.split('/')[-1], im.size, os.path.getsize(plik)//1024, 'KB')

def oslonka(K, p, r, dl, od=0, ile=99, przerwa=5, w=.52, baza=.28, rdzen=2.2):
    """Włókno z odcinkami osłonki wzdłuż krzywej p."""
    q = gladko(p, 900); K.rurka(q, rdzen, .4, .2, gladka=False); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; s = od
    for i in range(ile):
        if s + dl > L[-1]: break
        a, b = np.searchsorted(L, [s, s + dl]); K.rurka(q[a:b], np.r_[r*.42, r*.93, r, r, r, r, r*.93, r*.42], w, baza, gladka=False); s += dl + przerwa
    return q

def drzewko(K, p, kat, dl, r, st=0, maks=3, los=9, roz=(18, 36), baza=.24, kolce=0):
    """Rozgałęziająca się wypustka."""
    q = [A(p, float)]; k = kat; n = 6
    for i in range(n): k += K.los.normal(0, los); q.append(q[-1] + dl/n*A((np.cos(np.radians(k)), np.sin(np.radians(k)))))
    K.rurka(q, [r, r*.72, r*.5], [.52, .42], baza)
    if kolce and st >= 1:
        g = gladko(q, 60)
        for i in range(6, 56, kolce):
            d = g[min(i + 2, 59)] - g[i]; d /= np.linalg.norm(d) + 1e-9; m = A((-d[1], d[0]))*(1 if (i//kolce) % 2 else -1); K.rurka([g[i], g[i] + m*(r*.5 + 3.4)], [.8, .6], .36, baza); K.kulka(*(g[i] + m*(r*.5 + 4.2)), 1.5, .36, baza)
    if st < maks:
        for s in (1, -1): drzewko(K, q[-1], k + s*K.los.uniform(*roz), dl*K.los.uniform(.55, .74), r*.52, st + 1, maks, los, roz, baza, kolce)

@ozdoba
def szczelina(kat):
    K = Kamea(1180, 200, 3, ziarno=5); Y = 104
    oslonka(K, [(-20, Y + 6), (120, Y - 8), (260, Y + 6), (400, Y - 4), (500, Y)], 13, 66, 0, przerwa=7, rdzen=3)
    K.poduszka([(486, Y - 8), (512, Y - 18), (540, Y - 44), (566, Y - 46), (578, Y - 24), (581, Y), (578, Y + 24), (566, Y + 46), (540, Y + 44), (512, Y + 18), (486, Y + 8)], .52, baza=.30, moc=.42)
    for i in range(15): x, y = 552 + K.los.uniform(-20, 18), Y + K.los.uniform(-27, 27); K.kulka(x, y, 5.4, .16, .78); K.dolek(x, y, 2.4, .12)
    K.rurka([(575, Y - 30), (580, Y), (575, Y + 30)], 2.6, .3, .60)
    K.poduszka([(604, Y - 34), (622, Y - 46), (656, Y - 40), (690, Y - 17), (724, Y - 11), (724, Y + 11), (690, Y + 17), (656, Y + 40), (622, Y + 46), (604, Y + 34), (599, Y)], .52, baza=.30, moc=.42); K.rurka([(609, Y - 32), (603, Y), (609, Y + 32)], 2.6, .3, .60)
    K.rurka([(716, Y), (800, Y - 7), (900, Y + 8), (1040, Y - 4), (1200, Y + 3)], [10, 9, 10, 13, 17], .52, .28)
    for x, s in ((790, 1), (850, -1), (930, 1), (1010, -1), (1090, 1)): drzewko(K, (x, Y + s*5), s*50 + K.los.uniform(-6, 6), 34, 3.6, 1, 2, 7, kolce=16)
    im = K.obraz(1.5, cien=.26, biel=.10); zapisz(im, kat + '/szczelina.webp', quality=74, alpha_quality=70)

@ozdoba
def oslonki(kat):
    rng = np.random.default_rng(4); W, H = 420, 256; P = []
    for proba in range(24000):
        x, y = rng.uniform(-10, W + 10), rng.uniform(-10, H + 10); r = rng.choice([22, 17, 13, 9, 6], p=[.10, .20, .25, .25, .20])
        if all((x - a)**2 + (y - b)**2 > (r + c + 2.2)**2 for a, b, c in P): P.append((x, y, r))
    s = 3; im = Image.new('L', (W*s, H*s)); d = ImageDraw.Draw(im)
    for x, y, r in P: w = max(2, r*.26*s); d.ellipse([(x - r)*s, (y - r)*s, (x + r)*s, (y + r)*s], outline=255, width=round(w)); d.ellipse([(x - r*.16)*s, (y - r*.16)*s, (x + r*.16)*s, (y + r*.16)*s], fill=190)
    a = np.asarray(im.resize((W, H), Image.LANCZOS), float)/255*np.clip(np.linspace(-.25, 1.05, W), 0, 1)[None]**1.6*.17
    zapisz(Image.fromarray(np.dstack([np.full((H, W, 3), 255), a*255]).round().astype(np.uint8), 'RGBA'), kat + '/oslonki.webp', quality=60, alpha_quality=70)

def neuron(K, x, y, kat, sk=1.0, akson=None, kolce=0, maks=4, n=7):
    """Cały neuron: ciało, wypustki dookoła, włókno z osłonką (akson – punkty krzywej)."""
    C = A((x, y), float); a0 = kat + 180
    for i in range(n):
        a = a0 + (i - (n - 1)/2)*(300/n) + K.los.uniform(-12, 12); g = 1.35 if abs(i - (n - 1)/2) < 1 else 1.0
        drzewko(K, C + 13*sk*A((np.cos(np.radians(a)), np.sin(np.radians(a)))), a, 74*sk*g*K.los.uniform(.85, 1.15), 7.2*sk*g, 0, maks, 7, (16, 34), .22, kolce)
    if akson is not None: oslonka(K, [C + 16*sk*A((np.cos(np.radians(kat)), np.sin(np.radians(kat))))] + list(akson), 6.6*sk, 46*sk, 26*sk, przerwa=5*sk, w=.44, baza=.24, rdzen=1.9*sk)
    p = [C + sk*A(q) for q in ((-24, -4), (-10, -22), (12, -20), (25, -2), (14, 18), (-10, 20))]; K.poduszka(p, .56, baza=.30)

@ozdoba
def tlo(kat):
    """Nieruchome tło: duże, spokojne neurony, bardzo delikatny relief. Kotwica: prawy górny róg."""
    K = Kamea(1400, 1400, 2, ziarno=31)
    neuron(K, 868, 104, 78, 1.25, [(892, 180), (948, 226), (1030, 238), (1110, 262)], maks=4)                  # między tytułem a mózgiem
    neuron(K, 1296, 560, 118, 1.5, [(1230, 720), (1262, 880), (1190, 1040), (1230, 1200), (1200, 1440)], maks=4)
    neuron(K, 236, 640, 34, 1.5, [(400, 740), (580, 730), (760, 810), (930, 780), (1050, 830)], maks=4)
    neuron(K, 120, 190, 70, 1.15, [(180, 300), (300, 380), (470, 372), (620, 420), (760, 400)], maks=3)
    neuron(K, 700, 1130, 196, 1.5, [(540, 1190), (380, 1160), (220, 1240), (60, 1210), (-60, 1260)], maks=4)
    im = K.obraz(1.0, cien=.20, biel=.30, gladz=.9); a = np.asarray(im, float).copy(); h, w = a.shape[:2]; y, x = np.mgrid[0:h, 0:w]; a[..., 3] *= .56
    zapisz(Image.fromarray(a.round().astype(np.uint8), 'RGBA').resize((1200, 1200), Image.LANCZOS), kat + '/tlo.webp', quality=34, alpha_quality=88)

@ozdoba
def ogon(kat):
    """Ogon koński: rdzeń kręgowy kończy się stożkiem, a korzenie biegną dalej. Zamyka stronę tak, jak mózg ją otwiera."""
    K = Kamea(1240, 170, 3, ziarno=8); Y = 84; f = lambda x: Y + 7*np.sin((x + 40)/190)
    for i in range(22):                                                        # korzenie: wychodzą po kolei z końcówki rdzenia i układają się w pęk
        s = 1 if i % 2 else -1; u = i/21; x0 = 250 + 210*u; k = s*(1 - u*.86); p = [(x0, f(x0) + s*(15 - 11*u)), (x0 + 60, f(x0 + 60) + s*(20 - 13*u)), (x0 + 190, f(x0 + 190) + k*25)]
        for j, x in enumerate(np.linspace(x0 + 330, 1235, 4)): p.append((x, f(x) + k*(29 + 9*j) + 3.4*np.sin(x/70 + i*1.7)))
        K.rurka(p, [2.4, 3.3, 3.2, 3.0, 2.6, 2.2, 1.6], [.50, .54, .52, .50, .46], .20 + .07*(i % 3))
    for x in range(-10, 250, 52):                                              # nerwy rdzeniowe wyżej: korzonki, zwój, nerw
        for s in (1, -1):
            for j in range(4): K.rurka([(x + j*8, f(x) + s*14), (x + 30 + j*5, f(x) + s*26), (x + 58 + j*1.5, f(x) + s*38)], [1.4, 1.7, 1.9], .46, .28)
            K.nerw([(x + 54, f(x) + s*37), (x + 84, f(x) + s*47), (x + 118, f(x) + s*60)], [4.4, 4.6, 3.8], 1, .46, .26); K.poduszka(elipsa(x + 72, f(x) + s*43, 11, 6.4, s*19), .42, gladka=False, baza=.38)
    q = [(x, f(x)) for x in (-20, 60, 150, 240, 330, 420, 480)]; K.rurka(q, [18, 18, 18.5, 19, 15, 8, 2.4], .56, .36, profil=1); K.rowek(q, [1.8, 1.8, 1.8, 1.8, 1.4, .8], .30); K.rurka([(470, f(470)), (760, f(760)), (1000, f(1000)), (1235, f(1235))], [2.4, 2, 1.8, 1.4], .5, .36)
    im = K.obraz(1.5, cien=.30, biel=.08); a = np.asarray(im, float).copy(); x = np.linspace(0, 1, a.shape[1]); a[..., 3] *= (np.clip(x/.13, 0, 1)*np.clip((1 - x)/.30, 0, 1))[None]
    zapisz(Image.fromarray(a.round().astype(np.uint8), 'RGBA'), kat + '/ogon.webp', quality=62, alpha_quality=60)

@ozdoba
def kartka(kat):
    """Notatki: kartka w linie, a linie to warstwy kory. Neurony piramidowe przechodzą przez nie jak pismo."""
    K = Kamea(560, 360, 3, ziarno=23); p = np.vstack([luk(x, y, 15, 15, a, a + 90, 24) for x, y, a in ((537, 337, 0), (23, 337, 90), (23, 23, 180), (537, 23, 270))]); K.plytka(p, .22, 8, gladka=False); K.rurka(np.vstack([p, p[:1]]), 4.4, .5, .24, gladka=False)
    linie = [60, 104, 148, 192, 236, 280, 322]
    for y in linie: K.rowek([(34, y), (180, y - 1.5), (360, y + 1.5), (526, y)], 1.2, .16)
    K.rowek([(84, 20), (84, 342)], 1.1, .13)
    def piramida(x, y, s, w):
        K.rurka([(x, y - 6*s), (x + K.los.normal(0, 1.4), y - w*.6), (x, y - w)], [3*s, 1.8*s, 1.1*s], .5, .34)
        for a in (-1, 1):
            K.rurka([(x, y - w + 2), (x + a*10*s, y - w - 10*s), (x + a*15*s, y - w - 21*s)], [1.3*s, .9*s, .5], .42, .32); K.rurka([(x, y - w*.62), (x + a*11*s, y - w*.62 - 10*s), (x + a*15*s, y - w*.62 - 19*s)], [1.3*s, .9*s, .5], .4, .32); K.rurka([(x + a*4*s, y + 6*s), (x + a*17*s, y + 13*s), (x + a*27*s, y + 11*s)], [1.9*s, 1.2*s, .5], .44, .32)
        K.poduszka([(x, y - 15*s), (x + 7.4*s, y + 5*s), (x + 4*s, y + 9*s), (x - 4*s, y + 9*s), (x - 7.4*s, y + 5*s)], .52, baza=.40); K.rurka([(x, y + 8*s), (x + 1.5, y + 32*s), (x, y + 62*s)], [1.3*s, .9*s, .7*s], .4, .32)
    for i, x in enumerate((116, 170, 226, 286, 340, 398, 452, 504)): piramida(x, 146 + (i % 2)*2, .98, 62)
    for x in (142, 256, 370, 482): piramida(x, 234, 1.55, 134)
    for y0, y1, n, r in ((66, 100, 60, 2.4), (154, 188, 120, 2.7), (242, 276, 40, 2.6), (286, 316, 36, 2.2)):
        for i in range(n): K.kulka(K.los.uniform(94, 536), K.los.uniform(y0, y1), r*K.los.uniform(.8, 1.2), .30, .28)
    im = K.obraz(1.5, cien=.0); p = podloze(560, 360, (178, 156, 221), (133, 104, 189)); q = np.asarray(p, float).copy(); y, x = np.mgrid[0:360, 0:560] + .5; t = np.clip((x/560 + y/360)/2, 0, 1)[..., None]; q[..., :3] = A((178, 156, 221))*(1 - t) + A((133, 104, 189))*t
    m = Image.new('L', (560*4, 360*4)); ImageDraw.Draw(m).rounded_rectangle([5*4, 5*4, 555*4, 355*4], 18*4, fill=255); q[..., 3] = np.asarray(m.resize((560, 360), Image.BOX)); g = Image.fromarray(q.round().astype(np.uint8), 'RGBA').resize(im.size, Image.LANCZOS); g.alpha_composite(im); zapisz(g, kat + '/kartka.webp', quality=66, alpha_quality=70)

if __name__ == '__main__':
    for n in (sys.argv[2:] or OZDOBY): OZDOBY[n](sys.argv[1])
