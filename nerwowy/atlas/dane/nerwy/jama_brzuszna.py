"""Jama brzuszna – sploty na aorcie i pnie błędne (t. V, s. 236–237, 285–290)."""
from _wspolne import *
from nerwy import *
O = Okolica('jama_brzuszna', 'Jama brzuszna – sploty na aorcie i pnie błędne', widok=dict(cel=(4, -110, 1030), szer=220, wys=260, az=10, el=4, naturalne=1, gleb=False, tel=dict(szer=256), pion=dict(szer=256), barwy={'nerka': '#6E2E28', 'nadnercze': '#D8A24E'}), tlo=dict({'*': 'brak', 'jb': 'pelny', **{k_: 'pelny' for k_ in ('pien-bledny-*', 'zwoj-*', 'splot-*', 'nerw-trzewny-*', 'nerwy-trzewne-*', 'pien-wspolczulny', 'nerwy-podbrzuszne')}}, klatka='brak', kosci_reki='brak', kosci_nogi='brak', lopatka='brak', obojczyk='brak', czaszka='brak', twarz='brak', mozg='brak', narzad='brak', miesien='brak', naczynie='brak', skora='brak', nerka='pelny', nadnercze='pelny'))
O.nerw('pień błędny przedni', [(7.8, -81.4, 1224), (6.2, -84.8, 1209), (6, -89, 1194), (6, -94, 1180), (7.4, -101, 1165), (9.2, -111.5, 1150), (11.6, -115.4, 1140), (14.4, -125.8, 1127), na('zoladek', (20, -142, 1112), 1.), na('zoladek', (17, -152, 1092), 1.)], od=('nerw błędny', 1.), r=(1.25, .6), poziom=2, seg='X', s_='236', wlokna='cp', strona='L', omin=False)
O.nerw('pień błędny tylny', [(0, -67, 1225), (1, -68.8, 1210), (2.2, -72.6, 1195), (3.6, -77, 1180), (3, -86, 1165), (1.4, -98.5, 1151), (5, -102.6, 1140), (12.6, -107.4, 1127), (14, -109.5, 1112), (9.5, -113, 1098), (8.5, -114, 1089)], od=('nerw błędny', 1.), r=(1.35, .8), poziom=2, seg='X', s_='236', wlokna='cp', strona='P', omin=False, widok=[165, 2])
K, PN, NM, PW = 'gałąź brzuszna nerwu rdzeniowego', 'pień nerwu rdzeniowego', 'nerwy międzyżebrowe', 'pień współczulny'
U = lambda z: O.u(PW, z=z)
ZTH = {2: 1342, 3: 1326, 4: 1305, 5: 1280, 6: 1254, 7: 1229, 8: 1203, 9: 1175, 10: 1146, 11: 1113, 12: 1083}; ZL = {1: 1046, 2: 1013, 3: 979, 4: 938}; ZS = {1: 878, 2: 860, 3: 842, 4: 824}
# ——— nerwy trzewne piersiowe (s. 280): po trzonach kręgów, przez odnogi przepony do zwojów splotu trzewnego ———
ZTL, ZTP = [(20.5, -110.5, 1089.5), (17.6, -117, 1082), (14, -122, 1074)], [(-5.2, -118.5, 1090), (-2.8, -122, 1083), (0, -124.5, 1074)]
ZAL, ZAP = [(19, -113.5, 1057.5), (18, -115.8, 1054), (16.6, -118, 1050.5)], [(-4.2, -124.5, 1056), (-3.8, -126, 1052), (-3, -127, 1048)]
G4 = (6.4, -125.3, 1065.5)
g = O.nerw('zwój trzewny', ZTL, r=[1.3, 3., 3.3, 1.8], poziom=2, rodzaj='zwoj', wlokna='w', s_='286', omin=False, widok=[0, 0]); O.prawa(g, ZTP, omin=False)
g = O.nerw('zwój aortowo-nerkowy', ZAL, r=[1., 2.2, 1.], poziom=2, rodzaj='zwoj', wlokna='w', s_='288', omin=False); O.prawa(g, ZAP, omin=False)
# ——— splot trzewny i dalsze sploty przedkręgowe (s. 286–290) ———
O.nerw('zwój krezkowy górny', [(8, -123.8, 1068), (6.4, -125.3, 1065.5), (4.6, -126.5, 1063)], r=[1.2, 2.5, 1.2], poziom=2, strona='S', rodzaj='zwoj', wlokna='w', s_='286, 288', omin=False, widok=[0, 0])
q = O.nerw('splot trzewny', [ZTL[1], (12.5, -124, 1088.5), (4.5, -126, 1089), ZTP[1]], r=.9, poziom=1, strona='S', wlokna='wp', s_='286–289', omin=False, widok=[0, 0], skr='splot trzewny')
for P in ([ZTL[2], (8, -127, 1074), ZTP[2]], [ZTL[2], (10.5, -126, 1069), G4], [ZTP[2], (2.6, -127, 1069.5), G4], [ZTL[1], (19.4, -118, 1068), ZAL[1]], [ZTP[1], (-4.6, -125, 1066), ZAP[1]], [G4, (13, -124.5, 1059), ZAL[2]], [G4, (.5, -128.5, 1058), ZAP[2]]): O.odnoga(q, P, od=('zwój trzewny', None), r=.75, omin=False) if False else s_ if (s_ := O._krzywa(q, P, .75, [], [], [], False, None, None, str_='S')) else None
for a, b, r in (((17.6, -117.5, 1080), (23, -112, 1074), .5), ((18.5, -115, 1086), (24.5, -106.5, 1089), .5)): O._krzywa(q, [a, sr(a, b)+np.array([0, -1.5, 0]), b, przesun(b, bok=6, tyl=4)], (r, .35), [], [], [], False, None, None, str_='S')
q = O.nerw('splot międzykrezkowy', [ZAL[2], (15.6, -123.5, 1038), (14.6, -127.5, 1014), (13.4, -130, 990), (12.6, -131, 968), (10.5, -132.6, 953)], r=(.95, .85), poziom=2, strona='S', wlokna='wp', s_='289', omin=False, widok=[0, 0])
for P in ([ZAP[2], (-1.4, -129, 1036), (-1.6, -131, 1012), (-1.4, -132, 986), (0, -133, 966), (2.2, -133.6, 953)], [G4, (7.5, -128.8, 1046), (8, -130.3, 1026), (6.5, -132, 1004), (6, -133.5, 982)], [(14.6, -127.5, 1014), (10, -131, 1006), (5, -132, 998), (-1.4, -132, 986)], [(-1.6, -131, 1012), (2, -132, 1004), (7, -133, 994), (13, -130.5, 980)], [(6, -133.5, 982), (6.6, -134, 966), (6.4, -134, 952)]): O._krzywa(q, P, .75, [], [], [], False, None, None, str_='S')
q = O.nerw('splot podbrzuszny górny', [(10.5, -132.6, 953), (8.2, -130.5, 940), (6, -119, 925), (4, -104.5, 911), (1.6, -93, 899)], r=(.85, .95), poziom=2, strona='S', wlokna='wp', s_='290', omin=False, widok=[0, 10])
for P in ([(2.2, -133.6, 953), (2, -130, 938), (.6, -117.5, 923), (-.6, -104, 911), (-1.6, -93, 899)], [(6.4, -134, 952), (5, -131, 939), (3.3, -119, 924.5), (1.8, -104.5, 911), (0, -93.5, 899)], [(8.2, -130.5, 940), (4.5, -124, 930), (.6, -117.5, 923)], [(2, -130, 938), (4, -123, 929), (6, -119, 925), (5, -110.5, 916.5), (1.8, -104.5, 911)]): O._krzywa(q, P, .75, [], [], [], False, None, None, str_='S')
for i, (zc, L_, P_) in {1: (1032, (15.4, -124.4, 1034), (-1.5, -129.2, 1033)), 2: (1000, (14, -128.8, 1002), (-1.5, -131.4, 1002)), 3: (964, (12.5, -131, 966), (-.2, -132.9, 968)), 4: (925, (6.9, -124, 931), (1.2, -123, 929.5))}.items():
    X = na_osi(O.krzywa_(PW)[0], U(ZL[i]-3)); q = O.nerw('nerwy trzewne lędźwiowe', [sr(X, L_, w=(.55, .45))+np.array([2.2, -2, 0]), L_], od=(PW, U(ZL[i]-3)), r=(.75, .6), cz=i, ozn=f'L{i}', seg=f'L{i}', poziom=2, wlokna='w', s_='286', nazwa=f'nerw trzewny lędźwiowy {i}', omin=False)
    Xp = odbicie(X); O.prawa(q, [przesun(Xp, bok=6, przod=10, dol=2), (-3.4, Xp[1]-17, zc+2), P_], od=(PW, U(ZL[i]-3)), omin=False)
# ——— otoczenie, które mówi, gdzie to jest: aorta z gałęziami, na których leżą sploty, odnogi przepony i nerki z nadnerczami (s. 285–290) ———
from _obwod import naczynie_w, odetnij
import cialo as C
W = 'calosc'; NZ = 'jb'
for id_, nm, d in (('aorta-brzuszna', 'aorta brzuszna', dict(bok='S')), ('aorta-piersiowa', 'aorta', dict(bok='S', a=.6)), ('pien-trzewny', 'pień trzewny', dict(bok='S')), ('t-zoladkowa-lewa', 'tętnica żołądkowa lewa', dict(bok='S', cz=1, b=.5)), ('t-watrobowa-wspolna', 'tętnica wątrobowa wspólna', dict(bok='S')), ('t-watrobowa-wlasciwa', 'tętnica wątrobowa właściwa', dict(bok='S', b=.75)), ('t-sledzionowa', 'tętnica śledzionowa', dict(bok='S', cz=1, b=.8)), ('t-krezkowa-gorna', 'tętnica krezkowa górna', dict(bok='S', b=.5)), ('t-krezkowa-dolna', 'tętnica krezkowa dolna', dict(bok='S', b=.6)), ('t-nerkowa', 'tętnica nerkowa', dict(cz=1)), ('t-przeponowa-dolna', 'tętnica przeponowa dolna', dict(cz=1, b=.22)), ('t-biodrowa-wspolna', 'tętnica biodrowa wspólna', {})):
    i_ = naczynie_w(O, W, NZ, id_, nm, **d)
    if d.get('bok') == 'S': O.B[i_]['strona'] = 'S'
# przepona przycięta łukiem: zostają odnogi i brzeg rozworu aorty, bez kopuł
def przy_aorcie(b): x, y, z = b['v'].T; g = z > 1082; return np.minimum(1-np.hypot((x-3)/np.where(g, 40, 40-np.clip(1082-z, 0, 70)*.22), np.where(g, (z-1082)/40, 0)), (y+124)/30)
v, t, *_ = C._jedna('przepona', 'S'); v, t = map(odetnij(dict(v=v, t=t), przy_aorcie, 2)[0].get, 'vt')
O.bryla(None, v, t, bryla_='jb-odnogi', mat='tkanka', barwa='#9E554B', strona='S', czesc=True, zr='bp3d', grupa=NZ, paczka=NZ, tylko=[W], cichy=1); O.B['jb-odnogi'].update(n='#9E554B', nazwa='odnogi przepony')
if __name__ == '__main__': O.zapisz()
