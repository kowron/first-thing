"""Twarz i skóra głowy – nerwy powierzchowne (t. V, s. 185–220)."""
from _wspolne import *
from nerwy import *
O = Okolica('twarz', 'Twarz i skóra głowy – nerwy powierzchowne', widok=dict(cel=(20, -110, 1500), szer=230, wys=230, az=58, el=3, bok='L'), tlo=dict(czaszka='pelny', twarz='pelny', mozg='brak', kregoslup='pelny'))
M = O.z_modelu
FAC = dict(wlokna='r', seg='VII', poziom=2)
M('nerw podoczodołowy', ['Trunk of left maxillary nerve'], start=(21, -84, 1519), od=('nerw szczękowy', 1.), r=(1.25, .85), poziom=2, wlokna='c', s_='191–193', seg='V', obetnij=(45, 0), w_kosci=[(0, 1)])
M('nerw bródkowy', ['Left mental nerve'], start=(23, -160, 1444), od=('nerw zębodołowy dolny', .93), r=(.75, .4), poziom=3, wlokna='c', s_='204', seg='V')
M('nerw uszno-skroniowy', ['Trunk of left auriculotemporal nerve'], start=(33, -107, 1499), od=('nerw żuchwowy', .55), r=(.9, .45), poziom=3, wlokna='cp', s_='204–205', seg='V', omin=True, w_kosci=[(.46, .54)])
# ——— VII, VIII (s. 170–172, 210–220) ———
M('nerw twarzowy', ['Trunk of left facial nerve'], start=(11, -74, 1503), r=(1.45, 1.35), poziom=1, wlokna='rps', s_='210–220', seg='VII', skr='n. twarzowy (VII)', obetnij=(0, 34), widok=[80, 4])
M('gałęzie skroniowe nerwu twarzowego', ['Trunk of temporal branch of left facial nerve'], start=(58, -114, 1487), od=('nerw twarzowy', 1.), r=(.95, .4), s_='218', galezie=True, dodaj=[(49, -92, 1482)], **FAC)
M('gałęzie jarzmowe nerwu twarzowego', ['Trunk of zygomatic branch of left facial nerve'], start=(47, -84, 1490), od=('nerw twarzowy', 1.), r=(.95, .4), s_='218', **FAC)
M('gałęzie policzkowe nerwu twarzowego', ['Buccal branch of left facial nerve'], start=(50, -88, 1477), od=('nerw twarzowy', 1.), r=(.95, .4), s_='218', **FAC)
M('gałąź brzeżna żuchwy', ['Marginal mandibular branch of left facial nerve'], start=(45, -105, 1445), od=('nerw twarzowy', 1.), r=(.85, .4), s_='219', dodaj=[(47, -94, 1462)], **FAC)
M('gałąź szyi', ['Cervical branch of left facial nerve'], start=(45, -104, 1445), od=('nerw twarzowy', 1.), r=(.85, .4), s_='219', dodaj=[(46.5, -93, 1460)], **{**FAC, 'miesnie': ['szeroki-szyi']})
M('nerw uszny tylny', ['Trunk of left posterior auricular nerve'], start=(41, -79, 1494), od=('nerw twarzowy', .85), r=(.75, .4), poziom=3, wlokna='r', s_='217–218', seg='VII')
O.karta('nerw twarzowy', skad='most, kąt mostowo-móżdżkowy', porusza='mięśnie wyrazowe', czuje='smak z przednich 2/3 języka', uszkodzenie='szpara powiek się nie zamyka, twarz jest przeciągnięta w stronę zdrową', strony='210–220',
        droga=['otwór słuchowy wewnętrzny', 'kanał nerwu twarzowego: kolanko, potem w dół', 'otwór rylcowo-sutkowy', 'w śliniance przyusznej dzieli się na splot przyuszniczy'])
if __name__ == '__main__': O.zapisz()
