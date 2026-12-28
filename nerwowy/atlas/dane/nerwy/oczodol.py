"""Oczodół (t. V, s. 167–190, 208)."""
from _wspolne import *
from nerwy import *
O = Okolica('oczodol', 'Oczodół', widok=dict(cel=(28, -128, 1530), szer=110, wys=80, az=48, el=28, poziom=3, bok='L'), tlo=dict(oko='pelny', mozg=.12, twarz=.28, czaszka=.16, kregoslup='brak'))
M = O.z_modelu
M('nerw wzrokowy', ['Left optic nerve'], start=(6, -110, 1536), r=(2.3, 1.9), poziom=2, wlokna='c', s_='167–169', seg='II', skr='n. wzrokowy (II)', w_kosci=[(.15, .45)])
# ——— III, IV, VI (s. 173–179, 208) ———
M('nerw okoruchowy', ['Trunk of left oculomotor nerve'], start=(1, -93, 1534), r=(1.15, .95), poziom=2, wlokna='rp', s_='173–176', seg='III', skr='n. okoruchowy (III)')
M('gałąź górna nerwu okoruchowego', ['Nerve to left superior rectus'], start=(19, -126, 1530), od=('nerw okoruchowy', 1.), r=(.75, .45), poziom=3, wlokna='r', s_='175', seg='III')
M('gałąź dolna nerwu okoruchowego', ['Nerve to left inferior oblique'], start=(19, -126, 1530), od=('nerw okoruchowy', 1.), r=(.8, .45), poziom=3, wlokna='rp', s_='175–176', seg='III')
M('nerw bloczkowy', ['Left trochlear nerve'], start=(-1, -68, 1529), r=(.75, .45), poziom=2, wlokna='r', s_='177–178', seg='IV', skr='n. bloczkowy (IV)')
M('nerw odwodzący', ['Left abducens nerve'], start=(3, -84, 1503), r=(.85, .6), poziom=2, wlokna='r', s_='208–209', seg='VI', skr='n. odwodzący (VI)', w_kosci=[(0, .2)])
M('nerw oczny', ['Left ophthalmic nerve'], start=(21, -84, 1519), od=('nerw trójdzielny', 1.), r=(1.35, 1.15), poziom=2, wlokna='c', s_='185–189', seg='V', skr='n. oczny (V1)', obetnij=(7, 0))
M('nerw czołowy', ['Left frontal nerve'], start=(20, -120, 1529), od=('nerw oczny', 1.), r=(1., .85), poziom=3, wlokna='c', s_='187', seg='V')
M('nerw nadoczodołowy', ['Left supra-orbital nerve'], start=(27, -161, 1544), od=('nerw czołowy', 1.), r=(.75, .4), poziom=3, wlokna='c', s_='187', seg='V')
M('nerw nadbloczkowy', ['Left supratrochlear nerve'], start=(27, -161, 1544), od=('nerw czołowy', .9), r=(.6, .35), poziom=4, wlokna='c', s_='187', seg='V')
M('nerw łzowy', ['Left lacrimal nerve'], start=(20, -121, 1529), od=('nerw oczny', 1.), r=(.7, .5), poziom=4, wlokna='c', s_='186', seg='V')
M('nerw nosowo-rzęskowy', ['Left nasociliary nerve'], start=(19, -112, 1527), od=('nerw oczny', .8), r=(.8, .6), poziom=3, wlokna='c', s_='187–189', seg='V')
if __name__ == '__main__': O.zapisz()
