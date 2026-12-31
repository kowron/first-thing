"""Twarz i skóra głowy – nerwy powierzchowne (t. V, s. 185–220)."""
from _wspolne import *
from nerwy import *
import numpy as np
O = Okolica('twarz', 'Twarz i skóra głowy – nerwy powierzchowne', widok=dict(cel=(20, -110, 1500), szer=230, wys=230, az=58, el=3, bok='L', naturalne=1, trwaly=1), tlo=dict(czaszka='pelny', twarz='pelny', mozg='brak', kregoslup='pelny'))
M = O.z_modelu
FAC = dict(wlokna='r', seg='VII', poziom=2)
M('nerw podoczodołowy', ['Trunk of left maxillary nerve'], start=(21, -84, 1519), od=('nerw szczękowy', 1.), r=(1.25, .85), poziom=2, wlokna='c', s_='191–193', seg='V', obetnij=(45, 0), w_kosci=[(0, 1)])
O.nerw('gałąź jarzmowo-skroniowa', [(45.6, -147, 1515.2), (47.4, -142.6, 1516.6), (49.4, -138.6, 1519), (53, -136, 1523), (57, -134, 1527.5), (60.5, -132, 1531.5), (62, -126, 1537)], od=('nerw jarzmowy', 1.), r=(.6, .35), poziom=4, wlokna='c', s_='191', seg='V', w_kosci=[(0, .22)], omin=False)                    # przez kość jarzmową do dołu skroniowego, potem ok. 2,5 cm nad łukiem do skóry
O.nerw('gałąź jarzmowo-twarzowa', [(46, -149.2, 1512), (48, -151.6, 1509), (50, -153.6, 1506.5), (53, -152.5, 1503)], od=('nerw jarzmowy', 1.), r=(.55, .35), poziom=4, wlokna='c', s_='191', seg='V', w_kosci=[(0, .5)], omin=False)
M('nerw bródkowy', ['Left mental nerve'], start=(23, -160, 1444), od=('nerw zębodołowy dolny', .93), r=(.75, .4), poziom=3, wlokna='c', s_='204', seg='V')
M('nerw uszno-skroniowy', ['Trunk of left auriculotemporal nerve'], start=(33, -107, 1499), od=('nerw żuchwowy', .55), r=(.9, .45), poziom=3, wlokna='cp', s_='204–205', seg='V', omin=True, w_kosci=[(.46, .54)])
# ——— VII, VIII (s. 170–172, 210–220) ———
from _obwod import DROGI, przeprowadz
przeprowadz(M('nerw twarzowy', ['Trunk of left facial nerve'], start=(11, -74, 1503), r=(1.2, 1.15, 1.35), poziom=1, wlokna='rps', s_='210–220', seg='VII', skr='n. twarzowy (VII)', obetnij=(0, 34), widok=[80, 4]), 'nerw-twarzowy', 1480, kosc=[(.08, .56)])                    # odcinek w kości: ten sam przebieg co nerw w okolicy ucha
O.nerw('nerw skalisty większy', [(24.5, -90, 1513.6), (20.5, -92.8, 1513.6), (16.4, -94.8, 1511.6), (13.4, -95.8, 1507), (12.3, -97.9, 1502.4), (12.6, -101.4, 1501.8)], od=('nerw twarzowy', .245), r=(.7, .5), w_kosci=[(0, .16)], poziom=3, seg='VII', s_='215', wlokna='cp', omin=False, widok=[200, 45])                    # od kolanka po przedniej ścianie piramidy do otworu poszarpanego i dalej do wejścia kanału skrzydłowego
M('gałęzie skroniowe nerwu twarzowego', ['Trunk of temporal branch of left facial nerve'], start=(58, -114, 1487), od=('nerw twarzowy', 1.), r=(.95, .4), s_='218', galezie=True, dodaj=[(49, -92, 1482)], **FAC)
M('gałęzie jarzmowe nerwu twarzowego', ['Trunk of zygomatic branch of left facial nerve'], start=(47, -84, 1490), od=('nerw twarzowy', 1.), r=(.95, .4), s_='218', **FAC)
M('gałęzie policzkowe nerwu twarzowego', ['Buccal branch of left facial nerve'], start=(50, -88, 1477), od=('nerw twarzowy', 1.), r=(.95, .4), s_='218', **FAC)
M('gałąź brzeżna żuchwy', ['Marginal mandibular branch of left facial nerve'], start=(45, -105, 1445), od=('nerw twarzowy', 1.), r=(.85, .4), s_='219', dodaj=[(47, -94, 1462)], **FAC)
M('gałąź szyi', ['Cervical branch of left facial nerve'], start=(45, -104, 1445), od=('nerw twarzowy', 1.), r=(.85, .4), s_='219', dodaj=[(46.5, -93, 1460)], **{**FAC, 'miesnie': ['szeroki-szyi']})
M('nerw uszny tylny', ['Trunk of left posterior auricular nerve'], start=(41, -79, 1494), od=('nerw twarzowy', None), r=(.75, .4), poziom=3, wlokna='r', s_='217–218', seg='VII')
O.karta('nerw twarzowy', skad='most, kąt mostowo-móżdżkowy', porusza='mięśnie wyrazowe', czuje='smak z przednich 2/3 języka', uszkodzenie='szpara powiek się nie zamyka, twarz jest przeciągnięta w stronę zdrową', strony='210–220',
        droga=['otwór słuchowy wewnętrzny', 'kanał nerwu twarzowego: kolanko, potem w dół', 'otwór rylcowo-sutkowy', 'w śliniance przyusznej dzieli się na splot przyuszniczy'])
# ——— mapa skóry głowy, szyi i małżowiny (s. 21, 26–29, 158, 207–210): pola liczy _obwod_robocze/licz_skora.py glowa ———
from _obwod import *
O.widok['nazwa'] = 'nerwy'
POLA_V = {f'pole-skory-nerwu-{k}': dict(poziom=2, rodzaj='pole', skr=f'pole n. {n}ego'.replace('yego', 'ego'), od_=[f'nerw {n}']) for k, n in (('ocznego', 'oczny'), ('szczekowego', 'szczękowy'), ('zuchwowego', 'żuchwowy'))}
mapa_skory(O, 'obw_glowa', 's-skora-glowy', {'pole-skory-nerwu-ocznego': B1, 'pole-skory-nerwu-szczekowego': S1, 'pole-skory-nerwu-zuchwowego': B2, 'nerw-potyliczny-wiekszy': S1, 'nerw-potyliczny-trzeci': B3, 'nerw-potyliczny-mniejszy': B4, 'nerw-uszny-wielki': S2, 'nerw-poprzeczny-szyi': S4, 'nerwy-nadobojczykowe': B2, 'nerw-uszno-skroniowy': B2, 'galaz-uszna-nerwu-blednego': '#8A5FC0'}, 'skora-gl', nowe=POLA_V)
kreska(O, 'linia szczytowo-uszno-bródkowa', 'obw_glowa', '_linia', 's-skora-glowy', 'skora-gl', nowa=dict(poziom=2, rodzaj='linia'))
O.dodaj_widok('s-skora-glowy', 'mapa skóry', az=74, el=6, cel=(20, -92, 1488), szer=250, wys=360, strona=0, bok='', gleb=False, tlo={**CICHO, 'skora-gl': 'pelny'}, zostan=['skora-gl'], przez=.92, napisow=11, tel=dict(cel=(20, -92, 1480), szer=250, wys=380))
# ——— mięśnie wyrazowe (s. 218–219): lewa strona, żeby było widać, dokąd dochodzą gałęzie splotu przyuszniczego. Pęczki modeluje _obwod_robocze/licz_wyrazowe.py ———
from pathlib import Path
WYR = {'czolowy': 'm. potyliczno-czołowy – brzusiec czołowy', 'okrezny-oka': 'm. okrężny oka', 'nosowy': 'm. nosowy', 'dzwigacz-wargi-skrzydla': 'm. dźwigacz wargi górnej i skrzydła nosa', 'dzwigacz-wargi': 'm. dźwigacz wargi górnej', 'jarzmowy-mniejszy': 'm. jarzmowy mniejszy', 'jarzmowy-wiekszy': 'm. jarzmowy większy', 'obnizacz-wargi': 'm. obniżacz wargi dolnej', 'obnizacz-kata': 'm. obniżacz kąta ust', 'brodkowy': 'm. bródkowy', 'okrezny-ust': 'm. okrężny ust'}
VW, VM = 's-miesnie-wyrazowe', 's-miesnie-glowy-i-szyi'; zw = np.load(Path(__file__).parent/'bryly/wyrazowe.npz'); from nerwy import kotwice
for k, nm in WYR.items():
    for w_, c_ in ((VW, MIESIEN), (VM, mieszaj(MIESIEN, BM['ochra'], MOC_B))):
        i, v, t, n = ('wyr-' if w_ == VW else 'mies-wyr-')+k, zw[k+'|v'], zw[k+'|t'].astype('u4'), zw[k+'|n']/127.; O.bryla(None, v, t, n=n, a=zw[k+'|a']/255., wl=zw[k+'|wl'], bryla_=i, mat='miesien-tk', strona='L' if w_ == VW else 'L+P', czesc=True, zr='wlasne', grupa='wyr' if w_ == VW else 'mies-gl', paczka='wyr' if w_ == VW else 'mies-gl', tylko=[w_], nm=nm); O.B[i].update(n=c_, zewn=1, kt=kotwice(v, t, n), **({'nazwa': nm, 'os': -1.3} if w_ == VM else {}))
GAL = ['nerw-twarzowy', 'galezie-skroniowe-nerwu-twarzowego', 'galezie-jarzmowe-nerwu-twarzowego', 'galezie-policzkowe-nerwu-twarzowego', 'galaz-brzezna-zuchwy', 'galaz-szyi', 'nerw-uszny-tylny']
O.dodaj_widok(VW, 'mięśnie wyrazowe', az=62, el=3, cel=(26, -112, 1490), szer=214, wys=226, bok='L', gleb=False, naturalne=1, trwaly=1, stoj=1, zostan=['wyr'], poziom=4, napisow=8, podpisy=['nerw twarzowy', 'gałęzie skroniowe nerwu twarzowego', 'gałęzie jarzmowe nerwu twarzowego', 'gałęzie policzkowe nerwu twarzowego', 'gałąź brzeżna żuchwy', 'gałąź szyi', 'nerw uszny tylny'],
    tlo={**CICHO, **dict.fromkeys(GAL, 'pelny'), 'wyr': 'pelny', 'czaszka': 'pelny', 'twarz': 'pelny', 'chrzastki-nosa': 'pelny', 'malzowina-uszna': 'brak', **dict.fromkeys(['zwacz', 'skroniowy', 'policzkowy', 'szeroki-szyi'], 'pelny')})
# ——— mięśnie według nerwu (s. 21, 30–32, 207–208, 219, 226, 230–236, 239, 241–246) ———
MW = miesnie_nerwow(O, 's-miesnie-glowy-i-szyi', {
    'nerw-zuchwowy': (BM['cegla'], ['zwacz', 'skroniowy', 'skrzydlowy-boczny', 'skrzydlowy-przysrodkowy', 'zuchwowo-gnykowy', 'naprezacz-podniebienia'], {'dwubrzuscowy-przedni': 'm. dwubrzuścowy – brzusiec przedni'}),
    'nerw-twarzowy': (BM['ochra'], ['policzkowy', 'rylcowo-gnykowy'], {'dwubrzuscowy-tylny': 'm. dwubrzuścowy – brzusiec tylny'}),
    'nerw-dodatkowy': (BM['pomarancz'], ['mostkowo-obojczykowo-sutkowy', 'czworoboczny-zstepujaca']),
    'nerw-podjezykowy': (BM['karmin'], ['brodkowo-jezykowy', 'gnykowo-jezykowy']), 'petla-szyjna': (BM['roz'], ['mostkowo-gnykowy', 'mostkowo-tarczowy', 'lopatkowo-gnykowy']), 'galaz-do-miesnia-tarczowo-gnykowego-i-brodkowo-gnykowego': (BM['oliwka'], ['tarczowo-gnykowy', 'brodkowo-gnykowy']),
    'nerw-jezykowo-gardlowy': (BM['noc'], ['rylcowo-gardlowy', 'zwieracz-gorny-gardla']), 'splot-gardlowy': (BM['lila'], ['zwieracz-srodkowy-gardla', 'zwieracz-dolny-gardla', 'dzwigacz-podniebienia', 'podniebienno-gardlowy']), 'galaz-zewnetrzna-nerwu-krtaniowego-gornego': (BM['krem'], ['pierscienno-tarczowy']),
    'galezie-krotkie-splotu-szyjnego': (BM['brunat'], ['pochyly-przedni', 'pochyly-srodkowy', 'pochyly-tylny', 'dlugi-glowy', 'dlugi-szyi', 'prosty-przedni-glowy', 'prosty-boczny-glowy', 'dzwigacz-lopatki']), 'nerw-podpotyliczny': (BM['sliwka'], ['prosty-tylny-wiekszy-glowy', 'prosty-tylny-mniejszy-glowy', 'skosny-gorny-glowy', 'skosny-dolny-glowy', 'polkolcowy-glowy', 'najdluzszy-glowy']),
    'nerw-okoruchowy': (BM['brzoskwinia'], ['prosty-gorny-oka', 'prosty-przysrodkowy-oka', 'prosty-dolny-oka', 'skosny-dolny-oka', 'dzwigacz-powieki']), 'nerw-bloczkowy': (BM['malwa'], ['skosny-gorny-oka']), 'nerw-odwodzacy': (BM['lupek'], ['prosty-boczny-oka'])}, 'mies-gl', os_=-1.3,
    krotko={'galaz-zewnetrzna-nerwu-krtaniowego-gornego': 'g. zewn. n. krtaniowego górnego', 'galaz-do-miesnia-tarczowo-gnykowego-i-brodkowo-gnykowego': 'g. tarczowo-gnykowa', 'galezie-krotkie-splotu-szyjnego': 'gg. krótkie splotu szyjnego', 'petla-szyjna': 'pętla szyjna'})
for k in WYR: MW['miesnieN'].setdefault('nerw-twarzowy', []).append('mies-wyr-'+k); MW['tlo']['mies-wyr-'+k] = 'pelny'
O.dodaj_widok('s-miesnie-glowy-i-szyi', 'mięśnie', az=78, el=4, cel=(20, -88, 1482), szer=250, wys=330, strona=0, bok='', napisow=9, wybInne={**{n: dict(inne=.28) for n in ('nerw-podjezykowy', 'nerw-jezykowo-gardlowy', 'splot-gardlowy', 'galaz-zewnetrzna-nerwu-krtaniowego-gornego', 'galezie-krotkie-splotu-szyjnego', 'nerw-podpotyliczny')}, **{n: dict(inne=.28, tlo={'zuchwa': .4, 'kosc-jarzmowa': .4, 'zeby-dolne': .4}) for n in ('nerw-zuchwowy', 'nerw-podjezykowy', 'nerw-jezykowo-gardlowy', 'splot-gardlowy')}, **{n: dict(inne=.28, tlo={'czaszka': .3, 'twarz': .3}) for n in ('nerw-okoruchowy', 'nerw-bloczkowy', 'nerw-odwodzacy')}}, **{**MW, 'tlo': {**MW['tlo'], 'czaszka': 'pelny', 'twarz': 'pelny', 'kregoslup': 'pelny', 'klatka': 'pelny', 'kosci_reki': 'brak', 'kosci_nogi': 'brak', 'jezyk': 'pelny', 'chrzastki-nosa': 'brak', 'malzowina-uszna': 'brak'}})
if __name__ == '__main__': O.zapisz()
