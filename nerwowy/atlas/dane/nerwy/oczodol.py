"""Oczodół (t. V, s. 167–190, 208)."""
from _wspolne import *
from nerwy import *
O = Okolica('oczodol', 'Oczodół', widok=dict(cel=(28, -128, 1530), szer=110, wys=80, az=48, el=28, poziom=3, bok='L'), tlo=dict(oko='pelny', mozg=.12, twarz=.28, czaszka=.16, kregoslup='brak'))
M = O.z_modelu
def dosun(q, *W):
    """przesuwa główną oś w bok i w górę w pobliżu szczytu oczodołu: W = [(y, dx, dz), …] od tyłu do przodu, między nimi płynnie; początek zostaje na miejscu"""
    W = np.array([(W[0][0]+4, 0, 0), *W, (W[-1][0]-6, 0, 0)], float)[::-1]
    for c in q['krzywe'][:1]: P = np.array(c['os']); d = np.linalg.norm(P-P[0], axis=1); g = 1-np.exp(-d/1.5); P[:, 0] += g*np.interp(P[:, 1], W[:, 0], W[:, 1]); P[:, 2] += g*np.interp(P[:, 1], W[:, 0], W[:, 2]); c['os'] = np.round(gladz(P, 1.), 2).tolist()
    return q
# W szczelinie oczodołowej górnej (s. 177–178, 186) od boku leżą: żyła oczna górna, n. łzowy, n. czołowy, n. bloczkowy – powyżej pierścienia ścięgnistego; przez pierścień idą n. okoruchowy, nosowo-rzęskowy i odwodzący, a nerw wzrokowy przyśrodkowo od nich
M('nerw wzrokowy', ['Left optic nerve'], start=(6, -110, 1536), r=(2.3, 1.9), poziom=2, wlokna='c', s_='167–169', seg='II', skr='n. wzrokowy (II)', w_kosci=[(.15, .45)])
dosun(O.S[-1], (-119, -.7, .6), (-122.5, -1.2, .9))
# ——— III, IV, VI (s. 173–179, 208) ———
M('nerw okoruchowy', ['Trunk of left oculomotor nerve'], start=(1, -93, 1534), r=(1.15, .95), poziom=2, wlokna='rp', s_='173–176', seg='III', skr='n. okoruchowy (III)')
dosun(O.S[-1], (-119, .4, -.4), (-124, 1.4, .1))
M('gałąź górna nerwu okoruchowego', ['Nerve to left superior rectus'], start=(19, -126, 1530), od=('nerw okoruchowy', 1.), r=(.75, .45), poziom=3, wlokna='r', s_='175', seg='III')
M('gałąź dolna nerwu okoruchowego', ['Nerve to left inferior oblique'], start=(19, -126, 1530), od=('nerw okoruchowy', 1.), r=(.8, .45), poziom=3, wlokna='rp', s_='175–176', seg='III')
dosun(O.S[-1], (-126.5, -.7, 0), (-128, -1.5, 0), (-131, -.8, 0))
M('nerw bloczkowy', ['Left trochlear nerve'], start=(-1, -68, 1529), r=(.75, .45), poziom=2, wlokna='r', s_='177–178', seg='IV', skr='n. bloczkowy (IV)')
c = O.S[-1]['krzywe'][0]; P = np.array(c['os']); c['os'] = np.round(krzywa(np.vstack([P[P[:, 1] > -106][::3], [(17.2, -111, 1528.9), (17.9, -116, 1529), (18.6, -120.3, 1529.8), (18.7, -124.3, 1531.2), (17.4, -129, 1532.4), (15.4, -135, 1532.8), (14.6, -141, 1532.8), (15, -148, 1532.6), (15.5, -156.9, 1532.9)]]), 1.5), 2).tolist()                    # w modelu nerw przechodził tu pod nerwem okoruchowym
M('nerw odwodzący', ['Left abducens nerve'], start=(3, -84, 1503), r=(.85, .6), poziom=2, wlokna='r', s_='208–209', seg='VI', skr='n. odwodzący (VI)', w_kosci=[(0, .2)])
dosun(O.S[-1], (-119, .4, .4), (-122, 1.3, .8), (-125, .6, .3))
M('nerw oczny', ['Left ophthalmic nerve'], start=(21, -84, 1519), od=('nerw trójdzielny', 1.), r=(1.35, 1.15), poziom=2, wlokna='c', s_='185–189', seg='V', skr='n. oczny (V1)', obetnij=(7, 0))
M('nerw czołowy', ['Left frontal nerve'], start=(20, -120, 1529), od=('nerw oczny', 1.), r=(1., .85), poziom=3, wlokna='c', s_='187', seg='V')
dosun(O.S[-1], (-122.4, .3, 1.), (-125, .4, .3))
M('nerw nadoczodołowy', ['Left supra-orbital nerve'], start=(27, -161, 1544), od=('nerw czołowy', 1.), r=(.75, .4), poziom=3, wlokna='c', s_='187', seg='V')
M('nerw nadbloczkowy', ['Left supratrochlear nerve'], start=(27, -161, 1544), od=('nerw czołowy', .9), r=(.6, .35), poziom=4, wlokna='c', s_='187', seg='V')
M('nerw łzowy', ['Left lacrimal nerve'], start=(20, -121, 1529), od=('nerw oczny', 1.), r=(.7, .5), poziom=4, wlokna='c', s_='186', seg='V')
dosun(O.S[-1], (-122, 1.2, .7), (-124, 1.4, .9), (-127, .4, .5))
M('nerw nosowo-rzęskowy', ['Left nasociliary nerve'], start=(19, -112, 1527), od=('nerw oczny', .8), r=(.8, .6), poziom=3, wlokna='c', s_='187–189', seg='V')
dosun(O.S[-1], (-119, .9, 0), (-122.5, 2.4, .1), (-126, 1.5, .8))
if __name__ == '__main__': O.zapisz()
