"""Układ okolicy oka (mm), oko lewe: u – w bok (do skroni), v – w górę, w – do przodu; zero w środku gałki. Rzeźba skóry powiek: mapa wysokości W(u, v) rozpięta na punktach (dalej od szpary – skóra naszej postaci), szpara powiek – migdał z dwóch krzywych."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1])]
from _bryly_wspolne import *
from scipy.interpolate import RBFInterpolator, CubicSpline
C = np.array([29.15, -151.95, 1518.07]); RG = 13.0                                          # środek i promień gałki
def cialo(p): p = np.asarray(p, float); return np.stack([C[0]+p[..., 0], C[1]-p[..., 2], C[2]+p[..., 1]], -1)
def lok(p): p = np.asarray(p, float); return np.stack([p[..., 0]-C[0], p[..., 2]-C[2], C[1]-p[..., 1]], -1)
def kier(n): n = np.asarray(n, float); return np.stack([n[..., 0], -n[..., 2], n[..., 1]], -1)
def klok(n): n = np.asarray(n, float); return np.stack([n[..., 0], n[..., 2], -n[..., 1]], -1)
GORNY = np.array([(-14.2, -.9), (-12.2, .5), (-9.6, 2.5), (-5, 4.5), (0, 5.1), (5, 4.6), (9.0, 3.1), (11.4, 1.7), (12.7, .7)]); DOLNY = np.array([(-14.2, -.9), (-12.4, -1.8), (-9.8, -2.9), (-5, -4.6), (1, -5.4), (6, -4.8), (9.4, -3.1), (11.6, -1.0), (12.7, .7)])
def krzywa2(P, n=160): P = np.asarray(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; return CubicSpline(d, P)(np.linspace(0, d[-1], n))
KG, KD = krzywa2(GORNY), krzywa2(DOLNY)
# wysokość skóry postaci dalej od szpary (pomiar co 4 mm, wygładzony)
_U = np.arange(-26, 34, 6.); _W = {24: (31, 30.4, 29.7, 29, 28.3, 27.1, 24.6, 20.4, 12.8, .5), 18: (30.5, 28.6, 25.9, 24.6, 24, 23.1, 21.6, 18.2, 10.9, -.3), 14: (30.9, 27.2, 23, 20.8, 20.1, 19.7, 18.6, 15.7, 9.2, -1.3), -14: (45, 36, 28.6, 23.6, 20.8, 18.7, 16, 11.4, 5.5, -2.4), -20: (49, 41, 33.6, 28.6, 25, 22, 18.5, 13.5, 7.1, -1.9), -26: (52, 46, 38.6, 30.4, 27, 23.9, 20, 15.2, 8.4, -1.7)}
def _punkty():
    P = [(u, v, w) for v, r in _W.items() for u, w in zip(_U, r) if not (v == -14 and -20 < u < 16)]
    P += [(-26, 6, 34), (-26, -4, 39), (-22, 6, 29), (-22, -4, 31.5), (-19.6, 2, 22.5), (-19.2, -6, 24.5), (-17.2, 4, 18), (-16.8, -1, 14.6), (-16.6, -7, 19.5), (18, 6, 7.4), (18, 0, 5.2), (18, -6, 6.4), (24, 4, 2.2), (24, -4, 1.4), (31, 4, -8), (31, -4, -8)]          # nasada nosa i skroń
    P += [(-14.2, -.9, 9.8), (-12.2, .5, 10.0), (-9.6, 2.5, 11.8), (-5, 4.5, 14.5), (0, 5.1, 15.45), (5, 4.6, 14.8), (9.0, 3.1, 12.4), (11.4, 1.7, 9.7), (12.7, .7, 7.6), (-12.4, -1.8, 10.0), (-9.8, -2.9, 11.6), (-5, -4.6, 14.2), (1, -5.4, 15.2), (6, -4.8, 14.1), (9.4, -3.1, 11.9), (11.6, -1, 9.3)]                                          # brzegi powiek
    P += [(-12.6, 5, 13.4), (-9, 7.4, 13.8), (-5, 8.4, 14.5), (0, 8.9, 14.75), (5, 8.5, 14.1), (10, 6.9, 11.6), (14, 4.2, 8.2), (-13.4, -5, 14.4), (-9, -7, 14.6), (-4, -8.6, 15.2), (1, -9.2, 15.3), (6, -8.6, 14.0), (11, -6.6, 11.2), (15, -3.4, 7.6)]
    P += [(-10, 11.8, 18.2), (-4, 13, 18.4), (2, 13.2, 18.3), (8, 12.2, 17.0), (13, 9.6, 13.2), (17.4, 6.4, 8.6), (-11, -11, 20.4), (-4, -13.2, 18.8), (3, -13.6, 17.9), (9, -12.6, 15.0), (14.5, -9, 10.2)]
    P += [(-58.3-u, v, w) for u, v, w in P if u < -21]                                                                                  # za linią środkową nosa: odbicie, żeby grzbiet był obły
    return np.array(P, float)
_f = None
def W0(u, v):
    global _f
    if _f is None: P = _punkty(); _f = RBFInterpolator(P[:, :2], P[:, 2], kernel='thin_plate_spline', smoothing=.6)
    return _f(np.c_[np.ravel(u), np.ravel(v)]).reshape(np.shape(u))
BRUZDA_G = krzywa2([(-13.4, 5.2), (-9.6, 8.9), (-4.5, 10.6), (.5, 11), (5.5, 10.4), (10.6, 8.4), (15.4, 5.0)]); BRUZDA_D = krzywa2([(-12.6, -5.4), (-8, -8.8), (-2, -10.6), (4, -10.6), (9.6, -8.8), (14.4, -5.6)])
def odl2(u, v, L): from scipy.spatial import cKDTree; d, i = cKDTree(L).query(np.c_[np.ravel(u), np.ravel(v)], workers=-1); return d.reshape(np.shape(u)), i.reshape(np.shape(u))
def szpara(u, v):
    """odległość w planie od brzegu szpary powiek, ujemna w szparze"""
    d = np.minimum(odl2(u, v, KG)[0], odl2(u, v, KD)[0]); g, k = np.interp(np.ravel(u), KG[:, 0], KG[:, 1], left=-99, right=-99).reshape(np.shape(u)), np.interp(np.ravel(u), KD[:, 0], KD[:, 1], left=99, right=99).reshape(np.shape(u)); return np.where((v < g) & (v > k), -d, d)
def skora_w(u, v):
    """wysokość skóry z rzeźbą: bruzdy powiekowe, drobne fałdki równoległe do szpary"""
    w = W0(u, v); a, i = odl2(u, v, BRUZDA_G); s = i/len(BRUZDA_G); nad = v > np.interp(np.ravel(u), BRUZDA_G[:, 0], BRUZDA_G[:, 1]).reshape(np.shape(u)); w = w-1.25*np.exp(-(a/.55)**2)*np.sin(np.pi*np.clip(s, .02, .98))**.5+.55*np.exp(-((a-1.1)/.9)**2)*nad*np.sin(np.pi*np.clip(s, .02, .98))**.5
    b, j = odl2(u, v, BRUZDA_D); w = w-.32*np.exp(-(b/.7)**2)*np.sin(np.pi*np.clip(j/len(BRUZDA_D), .02, .98)); sz = szpara(u, v); f = np.exp(-((sz-5)/3.4)**2); w = w+.036*f*np.sin(sz*5.2+1.1*np.sin(u*.5)+.7*np.sin(u*1.7)); return w
# wycinek okolicy
def _elipsa(u, v, su, sv, pa, pb, p): return ((np.abs((u-su)/pa)**p+np.abs((v-sv)/pb)**p)**(1/p)-1)*pb
def wycinek(u, v): return _elipsa(u, v, 3.4, 4.2, 25.2, 24.4, 2.7)                      # granica zdjęcia przekroju
ZANIK = 9.5                                                                               # od tylu mm przed brzegiem skóra zaczyna zanikać
def platek(u, v): return _elipsa(u, v, 2.2, 4.2, 31.2, 27.4, 2.3)                          # skóra wokół oka: szerszy, owalny płat od grzbietu nosa po skroń; ku brzegowi zanika, więc nie ma ścianek

def nad_brzegiem(u, L, zn, s, R):
    """punkt na kuli o promieniu R, odległy o s mm (po powierzchni) od brzegu powieki"""
    r = np.sqrt(np.maximum(R*R-np.asarray(u, float)**2, 1.)); f = np.arcsin(np.clip(np.interp(u, L[:, 0], L[:, 1])/r, -.99, .99))+zn*np.asarray(s, float)/r; return np.stack(np.broadcast_arrays(np.asarray(u, float), r*np.sin(f), r*np.cos(f)), -1)
