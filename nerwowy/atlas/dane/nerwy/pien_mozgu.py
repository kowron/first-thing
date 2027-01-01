"""Pień mózgu z zewnątrz i wyjścia nerwów (t. IV, s. 137–147, 233–237; ryc. 96–98, 151–153). Rzeźba: bryly/pien.npz (liczy ją _pien_robocze/licz_pien.py); cały pień jest we wspólnej podstawie, tu są jego nazwane pola, wycięte z tej samej powierzchni."""
from _wspolne import *
from _komory import posrodek_wycinek, SRODEK3, TAKZE3, MOZDZEK
from _mozdzek import RID, PL_ID
from nerwy import *
import mozgowie as M
import _miedzymozgowie as W
B = wczytaj_bryly('pien', pelne=True); from _pien import SCB as SCB_, KORA_ZARYS; SCB = {**SCB_, **KORA_ZARYS}
X0 = -.65
NERWY = ('nerw-okoruchowy', 'nerw-bloczkowy', 'nerw-trojdzielny', 'nerw-odwodzacy', 'nerw-twarzowy', 'nerw-przedsionkowo-slimakowy', 'nerw-jezykowo-gardlowy', 'nerw-bledny', 'nerw-dodatkowy', 'nerw-podjezykowy'); KIKUTY = ('korzenie-nerwu-podjezykowego', 'korzenie-nerwu-ix', 'korzenie-nerwu-x', 'korzenie-nerwu-iii', 'korzen-nerwu-iv', 'korzenie-nerwu-vi', 'korzen-nerwu-vii', 'korzen-nerwu-viii', 'korzen-nerwu-v'); BEZ = {**SCB, **dict.fromkeys(NERWY, 'brak'), **dict.fromkeys(KIKUTY, 'pelny'), 'kora': .05, 'mozdzek': 'brak'}

# ——— 1. kadr i tło ———
O = Okolica('pien_mozgu', 'Pień mózgu z zewnątrz', widok=dict(
    podstawa=True, tkanka=True, kr='Pień mózgu', nazwa='całość', cel=(2, -78, 1508), szer=130, wys=86, az=48, el=3, poziom=4,
    tel=dict(cel=(2, -78, 1504), szer=62, wys=112), pion=dict(cel=(2, -78, 1507), szer=88, wys=104),
    glebokosc=[dict(id='kora', n='mózgowie', tlo={'*': 'brak', 'kora': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny'}, podpisy=['płat czołowy', 'płat skroniowy', 'płat potyliczny', 'móżdżek', 'most', 'rdzeń przedłużony']), dict(id='pien', n='pień', start=True)]),
    tlo={**SCB, **dict.fromkeys(KIKUTY, 'pelny'), 'kora': .05, 'mozdzek': 'brak', 'pien': 'pelny', 'komory': 'brak', 'wodociag-mozgu': 'brak', 'zaslona-*': 'pelny', 'pasmo-wzrokowe': 'pelny', 'ciala-suteczkowate': 'pelny', 'cialo-kolankowate-*': 'pelny', 'wzgorze-z-zewnatrz': 'pelny', 'poduszka-z-zewnatrz': 'pelny',
         **dict.fromkeys(('wzgorze-wlasna', 'poduszka-wzgorza', 'polowa-*', '*-w-bryle', 'komora-trzecia', 'komora-trzecia-odlew', 'przegroda-blaszka', 'cialo-modzelowate', 'sklepienie', 'tetnica-*', 'spoidlo-tylne', *NERWY), 'brak')})

# ——— 2. pola powierzchni ———
def b(pl, k, strona='L+P', mat='mozg', **kw): v, t, n = (B[k][q] for q in 'vtn'); return O.bryla(pl, v, t, n=n, mat=mat, strona=strona, czesc=True, zr='bp3d', **kw)
for pl, k, c in (('piramida rdzenia przedłużonego', 'piramida', '#E9A98C'), ('oliwka', 'oliwka', '#B08FD0'), ('sznur boczny', 'sznur-boczny', '#D9B4A8'), ('pęczek smukły', 'peczek-smukly', '#E6C08C'), ('guzek jądra smukłego', 'guzek-smukly', '#C98F9E'), ('pęczek klinowaty', 'peczek-klinowaty', '#D9A06C'), ('guzek jądra klinowatego', 'guzek-klinowaty', '#A585BE'), ('guzek popielaty', 'guzek-popielaty', '#B79A94'),
                 ('konar dolny móżdżku', 'konar-dolny', '#D99C6A'), ('konar środkowy móżdżku', 'konar-srodkowy', '#E3B98C'), ('konar górny móżdżku', 'konar-gorny', '#CF8F62'), ('wyniosłość piramidowa mostu', 'wyniosl-piram', '#E9A98C'), ('pęczek skośny mostu', 'peczek-skosny', '#D9A86C'), ('trójkąt wstęgi', 'trojkat-wstegi', '#C9808C'),
                 ('wzgórki górne', 'wzg-gorne', '#A48CC8'), ('wzgórki dolne', 'wzg-dolne', '#C58CA8'), ('ramię wzgórka górnego', 'ramie-gorne', '#D9B07C'), ('ramię wzgórka dolnego', 'ramie-dolne', '#CF9470'), ('trójkąt podszyszynkowy', 'troj-podszysz', '#C9A595'), ('dół międzykonarowy', 'dol-mk', '#B0889A'), ('istota dziurkowana tylna', 'dziurkowana-tylna', '#B0889A')): b(pl, k, barwa=c)
for pl, k in (('szczelina pośrodkowa przednia rdzenia przedłużonego', 'br-szczel-przednia'), ('bruzda boczna przednia', 'br-boczna-przednia'), ('bruzda boczna tylna', 'br-boczna-tylna'), ('bruzda pośrodkowa tylna rdzenia przedłużonego', 'br-posrod-tylna'), ('bruzda pośrednia tylna', 'br-posrednia-tylna'), ('bruzda podstawna', 'br-podstawna'), ('brzeg dolny mostu', 'brzeg-dolny'), ('brzeg górny mostu', 'brzeg-gorny'), ('granica mostu i konaru środkowego móżdżku', 'granica-mk'),
              ('bruzda przyśrodkowa odnogi mózgu', 'br-przysr-odnogi'), ('bruzda boczna odnogi mózgu', 'br-boczna-odnogi'), ('bruzda podłużna blaszki pokrywy', 'br-podluzna'), ('bruzda poprzeczna blaszki pokrywy', 'br-poprzeczna')): b(pl, k)
O.z_podstawy('blaszka pokrywy', 'wzgorki-gorne', 'wzgorki-dolne'); O.z_podstawy('pień mózgu', 'srodmozgowie-wlasna', 'odnogi-mozgu', 'most-wlasna', 'rdzen-przedluzony-wlasna', strona='S')
b('włókna łukowate zewnętrzne', 'lukowate-zewn', mat='mozg', barwa='#D9A86C'); b('skrzyżowanie piramid', 'skrzyz-piramid', 'S', mat='mozg', barwa='#E9A98C')
b('zasłona rdzeniowa górna', 'zaslona', 'S', mat='biala'); b('wędzidełko zasłony rdzeniowej górnej', 'wedzidelko', 'S', mat='wlokna')

# ——— 3. korzenie nerwów tam, gdzie wychodzą z pnia; dalej biegną nerwy z okolic głowy i szyi ———
def nici(L, r, boki=6): return M.rury([(np.array(P, float), r) for P in L], boki=boki, krok=.8)
def wiazka(pl, L, r, id=None, **kw):
    v, t, n = nici(L, r)
    if id: O.dolacz(pl, id, v, t, n=n, mat='wlokna', strona='L+P', czesc=True, zr='wlasne'); O.B[id]['n'] = pl
    else: O.bryla(pl, v, t, n=n, mat='wlokna', strona='L+P', czesc=True, **kw)
srd = lambda a, b_, u: np.array(a, float)*(1-u)+np.array(b_, float)*u
wiazka('nerw podjęzykowy', [[srd((7.1, -77.4, 1499.5), (6.0, -70.6, 1488.8), u), srd((9.2, -79.2, 1499.0), (8.8, -73.0, 1490.0), u), (12.6, -73.6+.6*u, 1495.0-.6*u)] for u in np.linspace(0, 1, 9)], [.3, .28, .34], id='korzenie-nerwu-podjezykowego')
wiazka('nerw językowo-gardłowy', [[srd((11.3, -73.2, 1502.4), (11.2, -72.4, 1500.6), u), srd((14.2, -73, 1501.2), (14, -72.4, 1500), u), (17.4, -71.2, 1498)] for u in (0, .5, 1)], [.36, .34, .4], id='korzenie-nerwu-ix'); wiazka('nerw błędny', [[srd((11.4, -71.8, 1499.8), (9.8, -69.0, 1494.4), u), srd((14.2, -72.4, 1499.4), (13.4, -70.6, 1496.2), u), (17.4, -73.6, 1498.8)] for u in np.linspace(0, 1, 7)], [.34, .32, .4], id='korzenie-nerwu-x')
wiazka('korzenie czaszkowe nerwu dodatkowego', [[srd((9.4, -68.4, 1493.4), (8.0, -66.2, 1488.6), u), srd((12.2, -69.4, 1493.4), (11.2, -67.6, 1490.6), u), (16.4, -70.0, 1494.6)] for u in np.linspace(0, 1, 5)], [.3, .28, .36]); wiazka('korzenie rdzeniowe nerwu dodatkowego', [[srd((7.2, -62.6, 1482), (6.6, -58.6, 1465.5), u), srd((9.6, -63.6, 1483.4), (8.8, -59.8, 1468), u)] for u in np.linspace(0, 1, 7)]+[[(8.9, -59.4, 1465), (9.4, -61.6, 1474), (9.8, -63.8, 1483), (11.6, -66.6, 1489.6), (15.8, -69.4, 1493.8)]], [.3, .42])
wiazka('nerw pośredni', [[(11.6, -73.4, 1503.6), (14.6, -73.8, 1503.4), (19, -72.8, 1502.2), (22.4, -72, 1501.8)]], [.42, .4])
wiazka('część większa nerwu trójdzielnego', [[(17.8+.5*np.cos(a), -76.6+1.3*np.cos(a), 1516.2+1.5*np.sin(a)), (20.4+.4*np.cos(a), -80+1.2*np.cos(a), 1517+1.3*np.sin(a)), (22.2, -86+1.2*np.cos(a), 1517.2+1.1*np.sin(a))] for a in np.linspace(0, 6.28, 9)[:-1]], [.62, .6]); wiazka('część mniejsza nerwu trójdzielnego', [[(17.4, -78.2, 1518.6), (19.4, -81.4, 1519), (21, -86.6, 1518.8)], [(17.6, -77.6, 1519), (19.8, -80.8, 1519.6), (21.6, -86, 1519.4)]], [.42, .4])
# nerwy jak na rycinach: krótkie, ucięte korzenie; całe nerwy są w okolicach oczodołu, twarzy i szyi
def kikut(pl, L, r, id): wiazka(pl, L, r, id=id)
kikut('nerw okoruchowy', [[(1.4+.5*np.cos(a), -92.6, 1533.9+.6*np.sin(a)), (3.6+.45*np.cos(a), -97.6, 1533.2+.6*np.sin(a)), (6.6+.4*np.cos(a), -102.4, 1531.8+.55*np.sin(a))] for a in np.linspace(0, 6.28, 6)[:-1]]+[[(1.4, -92.6, 1533.9), (3.6, -97.6, 1533.2), (6.6, -102.4, 1531.8)]], [.42, .5, .5], 'korzenie-nerwu-iii'); O.dolacz('nerw bloczkowy', 'korzen-nerwu-iv', *(B['nerw-iv'][q] for q in 'vt'), n=B['nerw-iv']['n'], mat='wlokna', strona='L+P', czesc=True, zr='wlasne'); O.B['korzen-nerwu-iv']['n'] = 'nerw bloczkowy'
kikut('nerw odwodzący', [[(3.0+.8*u, -84.6, 1503.4), (4.0+.4*u, -88.6, 1505.4), (5.2+.2*u, -92.2, 1509.4)] for u in (0, .5, 1)], [.36, .42, .42], 'korzenie-nerwu-vi')
kikut('nerw twarzowy', [[(11.6, -74.8+.5*np.sin(a), 1503.9+.4*np.cos(a)), (16.6, -75.0+.55*np.sin(a), 1504.2+.5*np.cos(a)), (22, -73.8+.5*np.sin(a), 1503.6+.5*np.cos(a))] for a in (0, 2.1, 4.2)], [.5, .55, .5], 'korzen-nerwu-vii'); kikut('nerw przedsionkowo-ślimakowy', [[(11.6, -71.6+.6*np.sin(a), 1503.2+.55*np.cos(a)), (16.6, -72.0+.75*np.sin(a), 1502.4+.6*np.cos(a)), (22.2, -70.6+.7*np.sin(a), 1501.6+.6*np.cos(a))] for a in np.linspace(0, 6.28, 6)[:-1]], [.5, .55, .5], 'korzen-nerwu-viii'); kikut('nerw trójdzielny', [[(17.4, -76.4, 1516.2), (20.4, -80, 1517), (22.2, -85.6, 1517.2)]], [1.0, 1.05, .95], 'korzen-nerwu-v')
def naczyn(id, a=0., b_=1., cz=0): P_, r = os_naczynia(id, cz); u = np.linspace(0, 1, len(P_)); k = (u >= a) & (u <= b_); return P_[k], np.asarray(r)[k]
v, t, n = M.rury([naczyn('t-podstawna')], boki=12); O.bryla('tętnica podstawna', v, t, n=n, mat='naczynie', strona='S'); v, t, n = M.rury([naczyn('t-kregowa', .82, 1.)], boki=12); O.bryla('tętnica kręgowa', v, t, n=n, mat='naczynie', strona='L+P')
k_ = W.przytnij(B['cz-rd']['v'], B['cz-rd']['t'], 1468.5-B['cz-rd']['v'][:, 2], B['cz-rd']['n'], .08); O.dolacz('rdzeń kręgowy', 'rdzen-kregowy-poczatek', *k_[:2], n=k_[2], mat='mozg', strona='L+P', czesc=True, zr='bp3d'); O.B['rdzen-kregowy-poczatek']['n'] = 'most'

# ——— 4. miejsca ———
s = lambda y, z: (X0, y, z)
for pl, p, r, po, st in (('otwór ślepy', s(-85.2, 1503.6), 1.4, 4, 'S'), ('zachyłek przedni dołu międzykonarowego', s(-90.5, 1542.5), 1.8, 4, 'S'), ('zachyłek tylny dołu międzykonarowego', s(-93.6, 1532.4), 1.8, 4, 'S'), ('pole kwadratowe blaszki pokrywy', s(-68.6, 1536.8), 1.6, 4, 'S'), ('kąt móżdżkowo-mostowy', (13.6, -73.5, 1503.2), 3, 3, 'L+P'), ('granica dolna rdzenia przedłużonego', s(-66.5, 1468.6), 2, 4, 'S'), ('granica górna śródmózgowia', s(-97, 1545), 2, 4, 'S'), ('jądro tylne wstęgi bocznej', (9.4, -73.6, 1531.8), 1.6, 4, 'L+P')): O.miejsce(pl, p, prom=r, poziom=po, strona=st)

# ——— 5. widoki ———
O.dodaj_widok('s-pien-od-przodu', 'od przodu', az=12, el=-6, cel=(0, -82, 1507), szer=126, wys=80, tel=dict(cel=(0, -82, 1503), szer=58, wys=106), pion=dict(cel=(0, -82, 1507), szer=84, wys=100), gleb=False, tlo=BEZ)
O.dodaj_widok('s-pien-od-tylu', 'od tyłu', az=172, el=16, cel=(0, -66, 1510), szer=142, wys=92, tel=dict(cel=(0, -66, 1507), szer=54, wys=98), pion=dict(cel=(0, -66, 1510), szer=80, wys=94), gleb=False, tlo={**BEZ, 'zaslona-*': 'brak'})
O.dodaj_widok('s-pien-z-boku', 'z boku', az=98, el=6, cel=(0, -76, 1509), szer=122, wys=78, tel=dict(cel=(0, -76, 1505), szer=58, wys=106), pion=dict(cel=(0, -76, 1508), szer=84, wys=100), gleb=False, tlo=BEZ)
PS = posrodek_wycinek(O, 'pm4-', [*SRODEK3, 'c-rdzen', *MOZDZEK], (-134, -8), (1461.6, 1586.4), .13); O.widok['takze'] = [*TAKZE3, *RID.values(), 'drzewo-zycia']; O.widok['tlo'].update(dict.fromkeys((*O.widok['takze'], *PL_ID.values()), 'brak')); O.dodaj_widok('s-pien-podzial', 'przekrój pośrodkowy', az=277, el=3, cel=(0, -72, 1525), szer=156, wys=119, tel=dict(cel=(0, -74, 1522), szer=100, wys=136), gleb=False, bok='L', prawa='brak', tlo={**BEZ, 'kora': .07, **dict.fromkeys((*KIKUTY, 'korzenie-*', 'nerw-posredni', 'czesc-wieksza-*', 'czesc-mniejsza-*'), 'brak'), 'pien': 'brak', 'polowa-srodmozgowia': 'pelny', 'polowa-mostu': 'pelny', 'polowa-rdzenia': 'pelny', 'wzgorze-z-zewnatrz': 'brak', 'poduszka-z-zewnatrz': 'brak', 'guzek-przedni-wzgorza': 'brak', 'pasmo-wzrokowe': 'brak', 'cialo-kolankowate-*': 'brak', 'tetnica-*': 'brak', **dict.fromkeys(('piramida-*', 'oliwka', 'sznur-*', 'peczek-*', 'guzek-*', 'konar-*', 'wyniosl*', 'trojkat-*', 'wzgorki-*', 'ramie-*', 'istota-*', 'szczelina-*', 'bruzda-*', 'brzeg-*', 'granica-*', 'wlokna-*', 'skrzyzowanie-piramid', 'zaslona-*', 'wedzidelko-*', 'rdzen-kregowy-poczatek'), 'brak'), **dict.fromkeys((*PS.values(), *PL_ID.values()), 'pelny')},
              podpisy=['rdzeń przedłużony', 'most', 'śródmózgowie', 'komora czwarta', 'wodociąg mózgu', 'móżdżek', 'konary mózgu', 'pokrywa śródmózgowia', 'komora trzecia', 'wzgórze', 'szyszynka', 'część brzuszna mostu', 'część grzbietowa mostu', 'nakrywka tyłomózgowia', 'część grzbietowa rdzenia przedłużonego', 'kanał środkowy rdzenia przedłużonego'])
O.dodaj_widok('nerwy', 'wyjścia nerwów', az=36, el=-4, cel=(8, -82, 1507), szer=112, wys=72, tel=dict(cel=(8, -82, 1503), szer=60, wys=104), gleb=False, tlo={**BEZ, 'tetnica-*': 'brak'},
              podpisy=['nerw okoruchowy', 'nerw trójdzielny', 'nerw odwodzący', 'nerw twarzowy', 'nerw przedsionkowo-ślimakowy', 'nerw językowo-gardłowy', 'nerw błędny', 'nerw podjęzykowy', 'nerw dodatkowy', 'nerw bloczkowy', 'nerw pośredni', 'część większa nerwu trójdzielnego', 'część mniejsza nerwu trójdzielnego', 'korzenie czaszkowe nerwu dodatkowego', 'korzenie rdzeniowe nerwu dodatkowego'])
if __name__ == '__main__': O.zapisz()
