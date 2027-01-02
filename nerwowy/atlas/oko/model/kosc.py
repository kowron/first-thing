"""Ściany oczodołu: z siatek kości robi się objętość, potem mapa promieni ρ(Z, θ) – jak daleko od osi oczodołu jest ściana. Szczeliny wypełnia wygładzenie mapy, więc z tej samej mapy powstaje okostna (przechodzi nad szczelinami) i tłuszcz. Kość zostaje skorupą do 4,6 mm od jamy.
θ: 0 – strona nosowa, 90° – góra, 180° – skroń, 270° – dno."""
from wspolne import *
from scipy.ndimage import map_coordinates, gaussian_filter, median_filter, binary_closing, binary_opening, label
KOSCI = {'czolowa': 'FJ3200', 'klinowa': 'FJ3394', 'sitowa': 'FJ3199', 'lzowa': 'FJ3265', 'szczeka': 'FJ3269', 'podniebienna': 'FJ3273', 'jarzmowa': 'FJ3287'}
SI = Siec([-27, -24, -40], [24, 27, 20], .35); ZZ = np.arange(-31, 18.01, .5); TT = np.radians(np.arange(0, 360, 3))
def os_(Z): t = np.clip((np.asarray(Z, float)+29)/29, 0, 1.2); return np.stack([13.2-12.2*t, 9.0-8.2*t], -1)                         # oś oczodołu: szczyt → środek gałki
def objetosc():
    f = ROB/'kosci.npy'
    if f.exists(): return np.load(f)
    U = np.zeros(SI.n, bool)
    for n in KOSCI.values(): U |= SI.wypelnij(siatka(n))
    np.save(f, U); return U
def mapa(U):
    """(ρ wygładzone, maska: czy naprawdę jest tam kość)"""
    pole = gaussian_filter(U.astype('f4'), .6); r = np.arange(1.5, 30, .2); A = os_(ZZ); Z, T, Rr = np.meshgrid(ZZ, TT, r, indexing='ij'); X = A[:, 0][:, None, None]+Rr*np.cos(T); Y = A[:, 1][:, None, None]+Rr*np.sin(T)
    v = map_coordinates(pole, [(X-SI.a[0])/SI.h, (Y-SI.a[1])/SI.h, (Z-SI.a[2])/SI.h], order=1, mode='constant'); jest = (v > .5).any(2); ro = np.where(jest, r[(v > .5).argmax(2)], np.nan); return ro, jest
def przyjmij(ro, jest):
    """szczeliny i brzeg: promień z sąsiedztwa; nic nie wystaje za typową ścianę"""
    R = ro.copy(); G = np.where(np.isnan(R), 40, R); m = median_filter(np.pad(G, ((0, 0), (12, 12)), mode='wrap'), size=(9, 21), mode='nearest')[:, 12:-12]; zle = np.isnan(R) | (R > m*1.22) | (R < m*.6); R[zle] = np.nan
    
    for s in (1.2, 2.5, 5, 9):
        L = gaussian_filter(np.where(np.isfinite(R), R, 0)*1., (s, s), mode=('nearest', 'wrap')); W = gaussian_filter(np.isfinite(R).astype(float), (s, s), mode=('nearest', 'wrap')); n = np.isnan(R) & (W > .15); R[n] = (L/np.maximum(W, 1e-6))[n]
    R = np.where(np.isnan(R), np.nanmedian(R), R); return gaussian_filter(R, (1.0, 1.0), mode=('nearest', 'wrap')), ~zle
if __name__ == '__main__':
    U = objetosc(); ro, jest = mapa(U); R, ok = przyjmij(ro, jest); np.savez(ROB/'mapa.npz', R=R, ok=ok)
    for i in range(0, len(ZZ), 6): print(int(ZZ[i]), 'ρ', R[i, ::10].round(1).tolist(), 'kość', ''.join('#' if q else '.' for q in ok[i, ::3]))
