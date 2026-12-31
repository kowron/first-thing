"""Kość skroniowa – nerwy VII i VIII, jama bębenkowa (t. V, s. 208–220)."""
from _wspolne import *
from nerwy import *
from _obwod import *
# kość skroniowa z okolicy ucha, przecięta przez jamę bębenkową: widać kosteczki, błędnik i kanał n. twarzowego (s. 208–220)
O = Okolica('kosc_skroniowa', 'Kość skroniowa – nerwy VII i VIII, jama bębenkowa', widok=dict(cel=(31, -83, 1502), szer=62, wys=47, az=95, el=12, bok='L', naturalne=1, tkanka=True, gleb=False, ciecie=dict(n=[1, 0, 0], d=-34.2)),
    tlo={**CICHO, **{k: 'pelny' for k in ('ucho-kosc', 'mloteczek', 'kowadelko', 'strzemiaczko', 'staw-kowadelkowo-mloteczkowy', 'staw-kowadelkowo-strzemiaczkowy', 'blona-bebenkowa', 'miesien-napinacz-ucha', 'miesien-strzemiaczkowy-ucha', 'struna-ucha', 'blednik-slimak', 'blednik-przedsionek', 'blednik-kanal-przedni', 'blednik-kanal-tylny', 'blednik-kanal-boczny', 'nerw-twarzowy', 'nerw-przedsionkowo-slimakowy', 'nerw-skalisty-wiekszy')}, 'kosc-skroniowa': 'brak', 'nerw-vii': 'brak'})
M = O.z_modelu
O.nerw('nerw przedsionkowo-ślimakowy', DROGI['nerw-przedsionkowo-slimakowy'], r=(1.35, 1.2), poziom=2, wlokna='c', s_='170–172', seg='VIII', skr='n. przedsionkowo-ślimakowy (VIII)', w_kosci=[(.35, 1)], omin=False)
if __name__ == '__main__': O.zapisz()
