"""Składa render z cienką kreską rysunkową (krawędzie obiektów z maski i głębi) → PNG z przezroczystym tłem.
  python zloz.py render.png wynik.png [szerokość]"""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, maximum_filter, minimum_filter, zoom
def sklej(render, wynik=None, szer=None):
    im = Image.open(render).convert('RGBA'); d = np.load(render[:-4] + '_id.npz'); idn, gl, zan = d['id'].astype(int), d['gl'].astype(np.float32), d['zan'].astype(np.float32)
    W, H = im.size; s = W/1500                                    # kreska ma stałą grubość względem szerokości ryciny
    gl = np.where(idn == 0, 90, gl); zan = np.where(idn == 0, 1, zan)
    ob = maximum_filter(idn, 3) != minimum_filter(idn, 3); sk = (maximum_filter(gl, 3) - minimum_filter(gl, 3)) > .28
    sil = (maximum_filter(gl, 3) == 90) & (minimum_filter(gl, 3) < 90)
    sila = np.maximum(np.where(sk, .62, 0), np.where(ob, .72, 0)); sila = np.where(sil, .85, sila)
    zz = minimum_filter(zan, 5); sila = sila*np.clip((zz - .55)/.40, 0, 1)
    k = gaussian_filter(maximum_filter(sila, max(1, int(round(3.4*s)))), .9*s); k = np.asarray(Image.fromarray((np.clip(k, 0, 1)*65535).astype(np.uint16).astype(np.int32), 'I').resize((W, H), Image.BOX), float)/65535
    a = np.asarray(im, float)/255; rgb, al = a[..., :3], a[..., 3]; ink = np.array([0x2b, 0x1d, 0x16])/255; k3 = k[..., None]
    al2 = np.clip(al + k*(1 - al), 0, 1); rgb = (rgb*al[..., None]*(1 - k3) + ink*k3)/np.maximum(al2, 1e-4)[..., None]
    out = Image.fromarray((np.clip(np.dstack([rgb, al2]), 0, 1)*255 + .5).astype(np.uint8), 'RGBA')
    if szer: out = out.resize((szer, round(H*szer/W)), Image.LANCZOS)
    if wynik: out.save(wynik)
    return out
if __name__ == '__main__': sklej(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else None)
