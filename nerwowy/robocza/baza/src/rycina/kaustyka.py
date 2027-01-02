"""Tło: światło skupione przez falujące szkło (kaustyka). Liczone z promieni, bez Blendera.
  python kaustyka.py ../grafika/swiatlo.webp
Odchylenie promieni jest dobrane tak, żeby światło zbiegało się w cienką sieć z węzłami – przypomina sieć neuronów."""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
rng = np.random.default_rng(int(sys.argv[2]) if len(sys.argv) > 2 else 9); W = 1400; RUND = 24
yy, xx = np.mgrid[0:W, 0:W].astype(float)
h = gaussian_filter(rng.normal(size=(W, W)), 44, mode='wrap'); gy, gx = np.gradient(h); g = 12.5/np.hypot(gx, gy).std(); hist = np.zeros(W*W)
for _ in range(RUND):                                       # po ok. 2 mln promieni
    X = (xx + rng.random((W, W)) + gx*g).astype(int) % W; Y = (yy + rng.random((W, W)) + gy*g).astype(int) % W
    hist += np.bincount((Y*W + X).ravel(), minlength=W*W)
hist = gaussian_filter((hist/RUND).reshape(W, W), 1.3, mode='wrap')
r = np.hypot((xx/W - .80)/1.10, (yy/W - .10)/.72); blisko = np.clip(1.12 - r, 0, 1)      # gaśnie z dala od mózgu
a = np.clip((hist - 1.05)/4.2, 0, 1)**.85*(.19 + .66*blisko); print('średnia', a.mean(), 'maks', a.max())
im = Image.fromarray(np.dstack([np.full((W, W, 3), 255), a*255]).round().astype(np.uint8), 'RGBA').resize((1200, 1200), Image.LANCZOS)
im.save(sys.argv[1], quality=20, alpha_quality=62, method=6)
