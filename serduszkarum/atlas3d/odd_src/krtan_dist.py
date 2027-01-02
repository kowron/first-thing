"""Odległość od krtani (chrząstki i mięśnie tylne) – żeby gardło krtaniowe leżało za nią."""
from nar_g import *
def kr_dist(q, G0):
    tr = cKDTree(np.concatenate([baza_(x, .8, .4, okruchy=.0005)[0] for x in ('Thyroid cartilage', 'Cricoid cartilage', 'Epiglottis', 'Transverse arytenoid', 'Left posterior crico-arytenoid', 'Right posterior crico-arytenoid', 'Left oblique arytenoid', 'Left aryepiglotticus', 'Right aryepiglotticus', 'Left arytenoid cartilage', 'Right arytenoid cartilage')]))
    d = np.full(G0.shape, 9.); m = (G0 < 2) & (q[..., 2] < 1442); d[m] = tr.query(q[m])[0]; return d
