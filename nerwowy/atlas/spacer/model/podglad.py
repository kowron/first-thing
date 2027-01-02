"""Szybki podgląd siatek ucha (promienie, bez przeglądarki): rysuj([(v, t, barwa)], plik, widoki=[(kierunek patrzenia, góra)], srodek, szer)"""
import numpy as np, trimesh
from PIL import Image, ImageDraw
def rysuj(M, plik, widoki, srodek=(0, 0, 0), szer=30, px=560, tnij=None, znaki=None):
    V, T, K, n = [], [], [], 0
    for v, t, k in M: V.append(v); T.append(np.asarray(t) + n); K.append(np.tile(np.array(k, float), (len(t), 1))); n += len(v)
    V = np.vstack(V); T = np.vstack(T); K = np.vstack(K); m = trimesh.Trimesh(V, T, process=False); I = trimesh.ray.ray_pyembree.RayMeshIntersector(m) if hasattr(trimesh.ray, 'ray_pyembree') else m.ray; N = m.face_normals; O = []
    for w in widoki:
        d, g = np.array(w[0], float), np.array(w[1], float); sr = np.array(w[2] if len(w) > 2 else srodek, float); sz = w[3] if len(w) > 3 else szer; d /= np.linalg.norm(d); p = np.cross(d, g); p /= np.linalg.norm(p); g = np.cross(p, d); a = (np.arange(px) + .5) / px * sz - sz / 2; X, Y = np.meshgrid(a, -a); od = w[4] if len(w) > 4 else 60
        o = sr + X.ravel()[:, None] * p + Y.ravel()[:, None] * g - d * od; f = I.intersects_first(o, np.tile(d, (len(o), 1))); im = np.full((px * px, 3), 245.); j = f >= 0; nn = N[f[j]]; l = np.abs(nn @ -d) * .55 + .3 * np.clip(nn @ np.array([.3, .8, .5]) * np.sign(nn @ -d), 0, 1) + .2; im[j] = np.clip(K[f[j]] * l[:, None], 0, 255); im = Image.fromarray(im.reshape(px, px, 3).astype('uint8'))
        if znaki:
            r = ImageDraw.Draw(im)
            for nz, q in znaki.items(): q = np.array(q, float) - sr; x, y = (q @ p + sz / 2) / sz * px, (sz / 2 - q @ g) / sz * px; r.ellipse([x - 3, y - 3, x + 3, y + 3], fill=(200, 0, 0)); r.text((x + 5, y - 6), nz, fill=(0, 0, 0))
        O.append(im)
    k = min(len(O), 4); r = (len(O) + k - 1) // k; W = Image.new('RGB', (k * px, r * px), 'white')
    for i, im in enumerate(O): W.paste(im, (i % k * px, i // k * px))
    W.save(plik)
BARWY = dict(External_Auditory_Canal=(214, 178, 150), Tympanic_Membrane=(190, 200, 215), Malleus=(240, 210, 120), Incus=(240, 170, 90), Stapes=(230, 110, 90), Round_Window=(90, 160, 230), Scala_Tympani=(120, 190, 240), Scala_Vestibuli=(160, 140, 220), Facial_Nerve=(250, 220, 40), Cochleo_Vestibular_Nerve=(230, 190, 60), Chorda_Tympani=(255, 240, 90), Carotis=(210, 60, 60))
