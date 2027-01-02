"""Szybki podgląd surowych siatek i brył z wolumenu bez przeglądarki (sekunda na obraz). Przykład:
    from podglad_siatek import *; V = Widok(222, 24, (10, -79, 1553), 46, 42, px=900); v, t = fj('FJ1760'); V.siatka(v, t, (.8, .6, .9)); q = M.siatka('zona incerta'); V.siatka(q['v'], q['t'], h('#E3B7E6'), duch=.3); V.zapisz('/tmp/x.png')
bodyparts3d_40.npz: BodyParts3D 4.0, © The Database Center for Life Science, CC BY 4.0 (w atlasie zr='bp3d') · bodyparts3d_43.npz: BodyParts3D 4.3, CC BY-SA 2.1 JP (zr='bp43', osobna paczka). Klucze jak w polach model_zrodlo i model_uwaga rejestru."""
import functools, sys
from pathlib import Path
import numpy as np
TU = Path(__file__).resolve().parent; sys.path[:0] = [str(TU.parents[2]/'narzedzia'), str(TU.parent)]
from rysunek import *
import mozgowie as M
@functools.lru_cache(None)
def _z(n): return np.load(TU/f'{n}.npz')
def fj(f):
    """(wierzchołki, trójkąty) jednej siatki, układ postaci"""
    z = next(z for z in (_z('bodyparts3d_40'), _z('bodyparts3d_43')) if f'{f}|v' in z.files); return z[f'{f}|v'].astype(float), z[f'{f}|t'].astype(int)
def h(c): return tuple(int(c[i:i+2], 16)/255 for i in (1, 3, 5))
