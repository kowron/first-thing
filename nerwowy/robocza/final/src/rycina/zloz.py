"""Składa oba rendery w jedną przezroczystą grafikę: python zloz.py szklo.png nerwy.png <katalog na mozg.webp i cien.webp> [szerokość]

Włókna nie są zabarwione przez ametyst (miód pod fioletem robi się brązowy),
więc dokładamy je na wierzch razem z miękką poświatą, tylko w obrysie szkła.
"""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
import imageio.v3 as iio
def wczytaj(p):
    a = iio.imread(p); return a.astype(np.float32)/(65535 if a.dtype == np.uint16 else 255)
sz, ne = wczytaj(sys.argv[1]), wczytaj(sys.argv[2])[..., :3]
rgb, al = sz[..., :3], sz[..., 3:4]; k = sz.shape[1]/1000
# wspólna skala barw szkła: jasność → od śliwki przez ametyst do bieli (usuwa przypadkowe róże z wielokrotnych odbić)
SKALA = np.array([[0, 84, 60, 138], [.22, 112, 86, 170], [.45, 142, 116, 198], [.68, 184, 165, 224], [.86, 226, 216, 243], [1, 255, 253, 255]], float)
jas = (np.clip(rgb, 0, 1) @ np.array([.30, .59, .11])); jas = np.clip((jas - .5)*1.12 + .5, 0, 1)
# bruzda boczna: w głębokim fałdzie szkło wychodziło prawie czarne i kanciaste – tu cienie są podniesione i wygładzone
from PIL import ImageDraw
_m = Image.new('L', (sz.shape[1], sz.shape[0])); _d = ImageDraw.Draw(_m)
for w in ([(246, 520), (300, 486), (400, 462), (500, 452), (580, 462), (640, 505), (662, 560), (652, 610), (590, 640), (470, 660), (340, 668), (262, 650), (240, 590)], [(868, 455), (925, 455), (925, 520), (868, 520)]): _d.polygon([(x*k, y*k) for x, y in w], fill=255)
bruzda = gaussian_filter(np.asarray(_m, float)/255, 13*k); gladka = gaussian_filter(jas, 3.2*k); ciemne = np.clip((.52 - gladka)/.30, 0, 1); gl = jas*(1 - ciemne*.85) + gladka*ciemne*.85
jas = jas*(1 - bruzda) + bruzda*np.maximum(gl, .40 + .60*gl**1.15); rgb = rgb*(1 - bruzda[..., None]*.75) + bruzda[..., None]*.75*np.maximum(np.dstack([gaussian_filter(rgb[..., i], 3.2*k) for i in range(3)]), rgb)
mapa = np.dstack([np.interp(jas, SKALA[:, 0], SKALA[:, i]/255) for i in (1, 2, 3)]); rgb = np.maximum(rgb, .20)*.28 + mapa*.72      # najgłębsze cienie zostają ametystowe, nie czarne
sila = np.clip(ne.max(-1, keepdims=True)*1.15, 0, 1)
blask = np.dstack([gaussian_filter(ne[..., i], 9*k) for i in range(3)])*.55 + np.dstack([gaussian_filter(ne[..., i], 34*k) for i in range(3)])*.55
out = rgb*(1 - sila*.92) + ne
out = 1 - (1 - np.clip(out, 0, 1))*(1 - np.clip(blask, 0, 1)*np.array([.75, .62, .35]))     # poświata: rozjaśnia, nie barwi na brąz
# rdzeń kręgowy wchodzi pod mleczne szkło paska i wierszy: coraz bardziej rozmyty, aż znika jeszcze pod paskiem
y = np.arange(sz.shape[0])[:, None, None]/k; pre = np.dstack([np.clip(out, 0, 1)*al, al])
for od, do, s in ((740, 800, 4), (800, 880, 9), (880, 980, 16)):
    roz = np.dstack([gaussian_filter(pre[..., i], s*k) for i in range(4)]); w = np.clip((y - od)/(do - od), 0, 1); pre = pre*(1 - w) + roz*w
al = np.clip(pre[..., 3:4], 0, 1); out = np.clip(pre[..., :3]/np.maximum(al, 1e-3), 0, 1); al = al*np.clip((985 - y)/185, 0, 1)

def zapisz(rgb, al, plik, szer, kadr, **o):
    im = Image.fromarray((np.dstack([rgb, al])*255 + .5).clip(0, 255).astype(np.uint8), 'RGBA')
    im = im.crop([round(v*k) for v in kadr]); im = im.resize((szer, round(im.height*szer/im.width)), Image.LANCZOS); im.save(plik, method=6, **o)
KADR = (120, 95, 950, 1235)
KAT = sys.argv[3]; SZER = int(sys.argv[4]) if len(sys.argv) > 4 else 1000
zapisz(out, al, KAT + '/mozg.webp', SZER, KADR, quality=84, alpha_quality=90)
# barwny cień: światło przechodzi przez szkło i kładzie się miękką, fioletowo-miodową plamą
cb = np.clip(rgb*.0 + np.array([150, 118, 206])/255, 0, 1)*(1 - sila) + np.array([244, 190, 90])/255*sila
ca = sz[..., 3:4]*np.clip((900 - y)/250, 0, 1); pre = np.dstack([cb*ca, ca])  # kadr cienia jest szerszy niż mózgu (patrz .mozg-cien w styl.css)
prz = [round(46*k), round(10*k)]; zap = round(200*k); pre = np.pad(pre, ((zap, zap), (zap, zap), (0, 0)))
pre = np.dstack([gaussian_filter(np.roll(pre[..., i], prz, (0, 1)), 30*k) for i in range(4)]); ca = pre[..., 3:4]
zapisz(np.clip(pre[..., :3]/np.maximum(ca, 1e-3), 0, 1), ca*.42, KAT + '/cien.webp', 320, (85, 180, 1385, 1435), quality=70, alpha_quality=100)
# błysk biegnący przez włókna po „umiem”: same włókna, prawie białe
ib = np.clip(ne.max(-1, keepdims=True)*1.5, 0, 1); pos = np.clip(gaussian_filter(ib[..., 0], 5*k)[..., None]*1.1, 0, 1); ia = np.clip(ib*.85 + pos*.55, 0, 1)*np.clip((800 - y)/140, 0, 1)
zapisz(np.ones_like(ia)*np.array([255, 250, 232])/255, ia, KAT + '/impuls.webp', 500, KADR, quality=60, alpha_quality=70)
