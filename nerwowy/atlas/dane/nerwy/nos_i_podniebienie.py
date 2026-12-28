"""Jama nosowa i podniebienie (t. V, s. 166, 190–196)."""
from _wspolne import *
from nerwy import *
O = Okolica('nos_i_podniebienie', 'Jama nosowa i podniebienie', widok=dict(kr='Nos i podniebienie', cel=(6, -132, 1500), szer=130, wys=115, az=88, el=6, bok='L'), tlo=dict(mozg=.14, twarz=.34, kregoslup=.25))
M = O.z_modelu
M('nerw podniebienny większy', ['Left greater palatine nerve'], od=('nerw szczękowy', .85), start=(16, -127, 1512), r=(.75, .4), poziom=4, wlokna='c', s_='196', seg='V', w_kosci=[(0, .75)])
if __name__ == '__main__': O.zapisz()
