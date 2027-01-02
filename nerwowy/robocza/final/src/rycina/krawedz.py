"""Krawędź szklanej płyty: zaokrąglony, sfazowany brzeg policzony z optyki (odbicie okna, załamanie, światło skupione po drugiej stronie).
Wynik to kwadrat dzielony na 9 pól (border-image w styl.css): rogi stoją, boki się rozciągają.
  python krawedz.py ../grafika/krawedz.webp"""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
S = 3; NAD = 3                                  # piksele na 1 px strony; nadpróbkowanie
R, SRODEK, FAZA = 32, 12, 8.5                   # promień rogu, prosty odcinek i szerokość fazy w px strony
n = (2*R + SRODEK)*S*NAD; k = S*NAD
y, x = (np.mgrid[0:n, 0:n] + .5)/k; c = n/k/2
qx, qy = np.abs(x - c) - (c - R), np.abs(y - c) - (c - R)
zew = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)); odl = R - zew - np.minimum(np.maximum(qx, qy), 0)      # odległość od krawędzi w głąb płyty
gx = np.where(zew > 0, np.maximum(qx, 0)/np.maximum(zew, 1e-6), qx > qy)*np.sign(x - c)
gy = np.where(zew > 0, np.maximum(qy, 0)/np.maximum(zew, 1e-6), qy >= qx)*np.sign(y - c)                     # kierunek na zewnątrz
u = np.clip(odl/FAZA, 0, 1); stok = np.where(u < 1, (1 - u)/np.sqrt(np.maximum(1 - (1 - u)**2, .02)), 0)*.95    # ćwierć elipsy
nz = 1/np.hypot(1, stok); nx, ny = gx*stok*nz, gy*stok*nz                                                   # normalna powierzchni
rx, ry, rz = 2*nz*nx, 2*nz*ny, 2*nz*nz - 1                                                                  # promień odbity od patrzącego
gl = lambda v, a, b: (lambda t: t*t*(3 - 2*t))(np.clip((v - a)/(b - a), 0, 1))
zrodlo = np.array([-.52, -.80]); zrodlo /= np.linalg.norm(zrodlo)                                          # okno w górze, trochę z lewej
wzdluz = rx*zrodlo[0] + ry*zrodlo[1]
okno = gl(wzdluz, .54, .68)*(1 - gl(wzdluz, .86, .95)); pas = gl(-wzdluz, .62, .72)*(1 - gl(-wzdluz, .90, .97))
fren = .10 + .90*(1 - nz)**3
polysk = np.clip(okno*1.0 + pas*.55*(.3 + fren), 0, 1)
# światło przechodzi przez płytę i skupia się przy brzegu po przeciwnej stronie niż okno; barwy rozchodzą się o ułamek piksela
strona = -(gx*zrodlo[0] + gy*zrodlo[1])
def skup(p): return gl(strona, .05, .9)*np.exp(-((odl - 6.6 - p)/1.9)**2)
r_, g_, b_ = skup(.8), skup(0), skup(-.8)
ciemne = (1 - nz)**1.2*(.22 + .60*gl(strona, -.35, .95)) + .20*np.exp(-((odl - FAZA)/1.6)**2)*gl(-strona, -.2, .9)   # załamany, ciemniejszy brzeg
rab = np.exp(-(odl/.55)**2)
al = np.zeros((n, n)); rgb = np.zeros((n, n, 3))
def poloz(barwa, a):
    global al, rgb
    a = np.clip(a, 0, 1); barwa = np.broadcast_to(np.array(barwa, float), rgb.shape) if np.ndim(barwa) < 3 else barwa
    nowe = a + al*(1 - a); rgb = (barwa*a[..., None] + rgb*(al*(1 - a))[..., None])/np.maximum(nowe, 1e-6)[..., None]; al = nowe
poloz([112, 80, 178], ciemne*.62)
sw = np.maximum(np.maximum(r_, g_), b_); poloz(np.dstack([215 + 40*r_/np.maximum(sw, 1e-6), 205 + 50*g_/np.maximum(sw, 1e-6), 214 + 41*b_/np.maximum(sw, 1e-6)]), sw*.95)
poloz([255, 255, 255], polysk*.98)
poloz([255, 255, 255], rab*gl(-strona, -.5, .5)); poloz([118, 86, 184], rab*gl(strona, .1, .9)*.55)
al = al*(odl > 0); pre = np.dstack([rgb*al[..., None], al])
pre = pre.reshape(n//NAD, NAD, n//NAD, NAD, 4).mean((1, 3)); a = pre[..., 3:4]
Image.fromarray(np.dstack([pre[..., :3]/np.maximum(a, 1e-4), a*255]).clip(0, 255).round().astype(np.uint8), 'RGBA').save(sys.argv[1], quality=92, alpha_quality=100, method=6, exact=True)
print(n//NAD, 'px, pole rogu', R*S)
