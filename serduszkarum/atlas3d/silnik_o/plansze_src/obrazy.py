# surowe RGBA z ciemni → WebP z przezroczystością: miękkie brzegi tam, gdzie ciało wychodzi poza kadr, maska ujęcia; na końcu miniatury plansz
import sys, json, re, os, numpy as np
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFilter
def gl(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)
def brzeg(zr, maska, zanik):
    w, h = map(int, re.search(r'\.(\d+)x(\d+)\.raw$', zr).groups()); a = np.fromfile(zr, np.uint8).reshape(h, w, 4).copy(); A = a[..., 3].astype(np.float32); K = np.ones((h, w), np.float32); m = min(w, h); zx, zy = zanik if isinstance(zanik, list) else (zanik, zanik); dx, dy = int(m * .085 * zx), int(m * .085 * zy)
    # brzeg zanika tylko po tej stronie, na której coś go dotyka (zanik: liczba albo [w poziomie, w pionie])
    if dy > 4:
        r = gl(np.arange(dy) / dy)
        if (A[2] > 20).mean() > .01: K[:dy] *= r[:, None]
        if (A[-3] > 20).mean() > .01: K[-dy:] *= r[::-1][:, None]
    if dx > 4:
        r = gl(np.arange(dx) / dx)
        if (A[:, 2] > 20).mean() > .01: K[:, :dx] *= r[None]
        if (A[:, -3] > 20).mean() > .01: K[:, -dx:] *= r[::-1][None]
    M = json.loads(maska)
    if M: i = Image.new('L', (w, h), 0); ImageDraw.Draw(i).polygon([(x * w, y * h) for x, y in M], fill=255); K *= np.asarray(i.filter(ImageFilter.GaussianBlur(m * .035)), np.float32) / 255
    A *= K; a[..., 3] = np.clip(A, 0, 255); a[a[..., 3] < 3] = 0; return a
def jedno(z):
    zr, cel, maska, q, zanik, kadr = z; B = [brzeg(f, maska, zanik) for f in zr]; h, w = B[0].shape[:2]; b = None
    if any(not (a[..., 3] > 10).any() for a in B): return 'PUSTE UJĘCIE: '+os.path.basename(cel[0])  # zmieniły się nazwy brył – popraw scenę w ujecia_*.js
    for a in B: y = np.flatnonzero((a[..., 3] > 10).any(1)); x = np.flatnonzero((a[..., 3] > 10).any(0)); c = (x[0], y[0], x[-1] + 1, y[-1] + 1); b = c if b is None else (min(b[0], c[0]), min(b[1], c[1]), max(b[2], c[2]), max(b[3], c[3]))
    x0, y0, x1, y1 = max(0, b[0] - 8) // 2 * 2, max(0, b[1] - 8) // 2 * 2, min(w, b[2] + 9) // 2 * 2, min(h, b[3] + 9) // 2 * 2; json.dump([int(v) // 2 for v in (x0, y0, x1, y1)], open(kadr, 'w'))
    for a, f, r in zip(B, cel, zr): Image.fromarray(a[y0:y1, x0:x1], 'RGBA').save(f, quality=q, method=5, alpha_quality=85); os.remove(r)
def mini(z):
    f, cel = z; i = Image.open(f).convert('RGBA'); b = i.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox() or (0, 0, *i.size); i = i.crop(b); s = min(560 / i.width, 460 / i.height); i.resize((max(1, round(i.width * s)), max(1, round(i.height * s))), Image.LANCZOS).save(cel, quality=80, method=5, alpha_quality=85)
if __name__ == '__main__':
    Z = json.load(open(sys.argv[1])); kat = os.path.dirname(Z[0][1][0])
    with Pool(2) as p:
        zle = [w for w in p.map(jedno, Z, chunksize=1) if w]; G = json.loads(sys.argv[2]) if len(sys.argv) > 2 else {'1': '1a', '2': '2a', '3': '3b', '4': '4a', '5': '5a', '6': '6b', '7': '7c', '8': '8a'}
        p.map(mini, [(f'{kat}/{u}-{m}.webp', f'{kat}/mini-{n}-{m}.webp') for n, u in G.items() for m in ('noc', 'dzien') if os.path.exists(f'{kat}/{u}-{m}.webp') and any(f'{kat}/{u}-{m}.webp' in z[1] for z in Z)])
    if zle: sys.exit('\n'.join(zle))
