"""Jama nosowa i podniebienie (t. V, s. 166, 190–196)."""
from _wspolne import *
from nerwy import *
from _obwod import *
# głowa przecięta tuż obok przegrody nosa, widziana od środka: ściana boczna jamy nosowej z małżowinami i podniebienie, a na nich nerwy (s. 166, 190–196)
O = Okolica('nos_i_podniebienie', 'Jama nosowa i podniebienie', widok=dict(kr='Nos i podniebienie', cel=(6, -132, 1503), szer=128, wys=100, az=-84, el=6, naturalne=1, tkanka=True, bok='L', gleb=False, ciecie=dict(n=[-1, 0, 0], d=2.2)),
    tlo={**CICHO, **{k: 'pelny' for k in ('czaszka', 'twarz', 'opuszka-wechowa', 'nerwy-wechowe', 'nerw-podniebienny-wiekszy', 'nerw-szczekowy')}, 'oko': 'brak', 'kosc-gnykowa': 'brak', 'malzowina-uszna': 'brak'})
M = O.z_modelu
M('nerw podniebienny większy', ['Left greater palatine nerve'], od=('nerw szczękowy', .85), start=(16, -127, 1512), r=(.75, .4), poziom=4, wlokna='c', s_='196', seg='V', w_kosci=[(0, .75)])
if __name__ == '__main__': O.zapisz()
