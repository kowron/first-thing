"""Kość skroniowa – nerwy VII i VIII, jama bębenkowa (t. V, s. 208–220)."""
from _wspolne import *
from nerwy import *
O = Okolica('kosc_skroniowa', 'Kość skroniowa – nerwy VII i VIII, jama bębenkowa', widok=dict(cel=(30, -82, 1503), szer=90, wys=80, az=95, el=28, bok='L'), tlo=dict(mozg=.14, kregoslup=.2, klatka='brak'))
M = O.z_modelu
M('nerw przedsionkowo-ślimakowy', ['Left vestibulocochlear nerve'], start=(10, -72, 1504), r=(1.35, 1.2), poziom=2, wlokna='c', s_='170–172', seg='VIII', skr='n. przedsionkowo-ślimakowy (VIII)', w_kosci=[(.35, 1)])
if __name__ == '__main__': O.zapisz()
