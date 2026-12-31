"""Podstawa mózgowia i czaszki – wyjścia nerwów czaszkowych (Bochenek, t. V, s. 161–242)."""
from _wspolne import *
from nerwy import *
# części pnia i konary, które wchodzą do spisu okolicy przez widok „mózg od spodu”: tu pień zostaje gładki, jak bez nich
CZESCI_PNIA = ('odnogi-mozgu', 'most-wlasna', 'polowa-mostu', 'piramida-rdzenia-przedluzonego', 'oliwka', 'konar-dolny-mozdzku', 'mz-konar-dolny', 'mw-konar-dolny',
               'konar-srodkowy-mozdzku', 'mz-konar-srodkowy', 'mw-konar-srodkowy', 'trojkat-wstegi', 'wzgorki-dolne', 'brzeg-dolny-mostu',
               'granica-mostu-i-konaru-srodkowego-mozdzku', 'bruzda-przysrodkowa-odnogi-mozgu', 'wedzidelko-zaslony-rdzeniowej-gornej', 'kc-wedzidelko')
O = Okolica('podstawa_czaszki', 'Podstawa mózgowia i czaszki – wyjścia nerwów czaszkowych', widok=dict(kr='Podstawa czaszki', cel=(0, -88, 1510), szer=175, wys=190, az=14, el=-58), tlo=dict(czaszka='brak', twarz='brak', kregoslup='brak', klatka='brak', obojczyk='brak', lopatka='brak', kosc='brak', **dict.fromkeys(CZESCI_PNIA, 'brak')))
M = O.z_modelu
# ——— V (s. 180–207) ———
ZT = (21, -87.5, 1517)
# ——— I, II (s. 166–169) ———
M('nerwy węchowe', ['Left olfactory nerve'], start=(4, -140, 1535), r=(.7, .3), poziom=3, wlokna='c', s_='166', seg='I')
O.nerw('nerw trójdzielny', [(19, -76, 1516.5), (20.2, -81, 1518), ZT], r=(2.3, 2.1), poziom=1, wlokna='rc', s_='180–184', seg='V', zr='bp43', omin=False, skr='n. trójdzielny (V)')
O.nerw('zwój troisty', [(20.6, -83.5, 1518), ZT, (22.3, -92.5, 1515.5)], od=('nerw trójdzielny', None), r=(1.8, 3.1, 3.5, 2.6), poziom=2, wlokna='c', s_='181–182', seg='V', rodzaj='zwoj', zr='bp43', omin=False)
# ——— widoki (ujęcia z listy w plikach scen) ———
O.dodaj_widok('s-wyjscia-z-mozgowia', 'mózg od spodu', az=0, el=-84, cel=(0, -86, 1515), szer=130, wys=145)
O.dodaj_widok('s-otwor-szyjny', 'otwór szyjny', az=0, el=-72, cel=(22, -76, 1497), szer=66, wys=62, tel=dict(cel=(24, -74, 1497), szer=48, wys=80), tlo={'mozg': 'brak', 'czaszka': 'pelny'},
              podpisy=['otwór szyjny', 'nerw językowo-gardłowy', 'nerw błędny', 'nerw dodatkowy'])
if __name__ == '__main__': O.zapisz()
