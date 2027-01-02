"""Rant mlecznej tafli: wąski, zaokrąglony brzeg jak w oprawie medalionu, bez tęczy i bez grubej fazy.
Wynik to sam cień i światło (przezroczysty obraz), dzielony na 9 pól przez border-image w styl.css.
  python rant.py ../grafika/rant.webp"""
import sys, numpy as np
from PIL import Image
S, NAD = 3, 4; R, SRODEK = 32, 12; W = 4.6            # piksele na 1 px strony; nadpróbkowanie; promień rogu i prosty odcinek; szerokość wałka
n = (2*R + SRODEK)*S*NAD; k = S*NAD; y, x = (np.mgrid[0:n, 0:n] + .5)/k; c = n/k/2
qx, qy = np.abs(x - c) - (c - R), np.abs(y - c) - (c - R); zew = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)); odl = R - zew - np.minimum(np.maximum(qx, qy), 0)
gx = np.where(zew > 0, np.maximum(qx, 0)/np.maximum(zew, 1e-6), qx > qy)*np.sign(x - c); gy = np.where(zew > 0, np.maximum(qy, 0)/np.maximum(zew, 1e-6), qy >= qx)*np.sign(y - c)      # na zewnątrz
u = np.clip(odl/W, 0, 1); s = (1 - 2*u); stok = np.where(u < 1, s/np.sqrt(np.maximum(1 - s*s, .10)), 0)*.62                  # wałek: na zewnątrz opada w dół, do środka też
nz = 1/np.hypot(1, stok); nx, ny = gx*stok*nz, gy*stok*nz; L = np.array([-.42, -.70, .58]); L /= np.linalg.norm(L); d = (nx*L[0] + ny*L[1] + nz*L[2])/L[2] - 1
swiatlo = np.clip(d*1.9, 0, 1); cien = np.clip(-d*.95, 0, 1); rab = np.exp(-(odl/.50)**2)                                     # cienki obrys, żeby jasna tafla odcinała się od tła
rgb = np.zeros((n, n, 3)); al = np.zeros((n, n))
def poloz(barwa, a):
    global rgb, al
    a = np.clip(a, 0, 1); m = a + al*(1 - a); rgb = (np.array(barwa, float)*a[..., None] + rgb*(al*(1 - a))[..., None])/np.maximum(m, 1e-6)[..., None]; al = m
poloz([124, 96, 184], cien*.46); poloz([255, 255, 255], swiatlo); poloz([255, 255, 255], .75*np.exp(-((odl - W*.52)/.62)**2)); poloz([112, 84, 172], rab*.42)
rys = np.exp(-((odl - W - .35)/.40)**2); poloz([124, 96, 184], rys*.16)                                                        # cień u stóp wałka
al = al*(odl > 0); pre = np.dstack([rgb*al[..., None], al]).reshape(n//NAD, NAD, n//NAD, NAD, 4).mean((1, 3)); a = pre[..., 3:4]
Image.fromarray(np.dstack([pre[..., :3]/np.maximum(a, 1e-4), a*255]).clip(0, 255).round().astype(np.uint8), 'RGBA').save(sys.argv[1], quality=92, alpha_quality=100, method=6, exact=True)
print(n//NAD, 'px, pole rogu', R*S)
