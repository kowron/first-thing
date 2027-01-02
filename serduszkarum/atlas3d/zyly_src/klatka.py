"""Region klatka (żyły): ż. główna górna, ramienno-głowowe, układ ż. nieparzystej, międzyżebrowe, piersiowe wewnętrzne, dopływy śródpiersiowe, żyły serca, żyły płucne.
Uruchom: python3 zyly_src/klatka_plucne_osie.py (raz); python3 zyly_src/klatka.py && python3 lib/zyly.py sprawdz klatka
Pierwszy punkt osi = ujście. Osie z siatek bazy: klatka_osie.py; strony i poziomy: Bochenek V s. 177–179, 459–460, 501–509."""
from klatka_nar_z import *
SS = dict(strona='S', lustro=False)
def pien(id, P, r, st, wyg=0, **k):
    if wyg:                                                                                                          # duże pnie: gładka krzywa ważniejsza niż dziesiąte części mm odstępu
        Q = krzywa(P, 1.5)
        for _ in range(4): Q = gladz(uloz(Q, r, **dict(k['u'], n=2)), None, wyg)
        k.pop('u'); return R.dodaj(id, Q, r, strona=st, lustro=False, zr='baza', krok=2., **k)
    return R.dodaj(id, uloz(krzywa(P, 1.5), r, **k.pop('u', {})), r, strona=st, lustro=False, zr='baza', krok=2.5, **k)

# ═════════ Ż. GŁÓWNA GÓRNA I RAMIENNO-GŁOWOWE. Ujście: górny brzeg 3. chrząstki żebrowej (z≈1260); połączenie: za I chrząstką żebrową prawą (z≈1306)
SVC = pien('z-glowna-gorna', [(-15.6, -113, 1261), (-16.4, -114, 1270), (-16.9, -114.8, 1280), (-17, -115.6, 1291), (-16.8, -117, 1300), (-16.6, -118.6, 1307)], (10.8, 10.7, 10.5, 10.3, 9.7, 8.4), 'S', p=1, widok=[-20, 5], u=dict(tet=True))
KZ = (25.5, -117.5, 1346.5); KZP = (-26.5, -118, 1347)                                                               # kąty żylne (za stawami mostkowo-obojczykowymi)
z = SVC[-1]
BL = pien('z-ramienno-glowowa-lewa', [z, (-10.5, -124.6, 1312.5), (-4, -129.2, 1317.5), (3, -129.8, 1322), (10.5, -126.6, 1327), (17.5, -122.2, 1333), (22.4, -119, 1339.5), KZ], (7.8, 6.7, 5.7, 5.6, 6, 6.4, 6.6), 'L', p=1, widok=[10, 8], od='z-glowna-gorna', wyg=2.4, u=dict(S_=S('Manubrium', 'Left clavicle'), o=0., stale=3, kon=True, bez=('luk-aorty', 'gg-grasicze'), kier={'pien-ramienno-glowowy': (0, -1, 0), 't-szyjna-wspolna': (0, -1, 0)}))
BP = pien('z-ramienno-glowowa-prawa', [z, (-18.6, -122.3, 1318), (-20.4, -123.3, 1327), (-22.8, -121.8, 1336), KZP], (7.9, 7.4, 7, 6.8, 6.6), 'P', p=1, widok=[-15, 5], od='z-glowna-gorna', u=dict(S_=lustrz('Left clavicle', wspolne=['Manubrium']), o=.2, stale=5, kon=True))

# ═════════ Ż. NIEPARZYSTA: przednio-boczny obwód trzonów po prawej, przed tętnicami międzyżebrowymi prawymi; na Th4–5 łukiem nad oskrzelem prawym do tylnego obwodu ż. głównej górnej
OSKRZ = Pow(['Trachea', 'Right main bronchus proper', 'Left main bronchus'], lekko=14000); PRZEL = Pow(['Esophagus'], lekko=9000)
AZP = [(-18.2, -106, 1294.5), (-19.4, -97, 1296.6), (-20.2, -88, 1296), (-20.6, -78, 1291.5), (-20, -69.5, 1282.5), (-17.4, -66, 1272), (-16.2, -66.5, 1256), (-15.8, -70.5, 1236), (-15, -73, 1214), (-14.4, -76, 1190), (-14, -80.5, 1166), (-13.8, -84, 1147), (-14, -91, 1121), (-14.4, -96, 1104), (-16.8, -91.5, 1093), (-20, -84, 1082)]
AZ = zy('z-nieparzysta', AZP, (5.4, 5.3, 5.1, 4.7, 4.3, 4, 3.7, 3.4, 3.1, 2.8, 2.5, 2.2, 2), p0=(-17, -115.6, 1291), st='S', S_=[KRG_O, OSKRZ], o=.6, tet=False, lustro=False, zr='baza', p=1, widok=[-60, 8], krok=3., n=24)
def ledzwiowa(st, zn, od, kon, r0):
    P = [np.array(p, float)*[zn, 1, 1] for p in [(23, -71, 1070), (26.6, -63.5, 1055), (27.6, -63.2, 1040), (27.8, -66, 1025), (28, -71.5, 1008), (28.4, -75.6, 993), (28.6, -73.8, 978), (28.6, -71.6, 963), (28.6, -72.4, 948), (29.6, -76, 933), (31.2, -84, 917)]]
    return zy('z-ledzwiowa-wstepujaca-'+('prawa' if zn < 0 else 'lewa'), P, (r0, 1.9, 1.8, 1.7, 1.6, 1.5), od=od, p0=kon, st=st, S_=KRG, o=.5, lustro=False, zr='wlasne', p=2, widok=[-25*(1 if zn < 0 else -1), 0], n=16)
LP = ledzwiowa('P', -1, 'z-nieparzysta', AZ[-1], 2.)
# ═════════ Ż. NIEPARZYSTA KRÓTKA: lewa strona trzonów Th12–Th9, na Th8/9 w prawo za aortą i przełykiem; dodatkowa: Th4–Th8, z góry na dół do krótkiej
HE = zy('z-nieparzysta-krotka', [(-8, -84.5, 1151), (-2, -84, 1149), (4, -81.2, 1148.2), (10, -78.4, 1147.8), (14.5, -74, 1147.5), (18.5, -67, 1146), (20.6, -63.6, 1140), (21, -65.5, 1130), (21.2, -69, 1116), (21.4, -73, 1101), (21.6, -77, 1085)], (2.1, 1.9, 1.9, 2, 2.3, 2.3, 2.2, 2, 1.9), p0=(-15, -84, 1156), st='S', S_=KRG, o=.25, luz=.15, lustro=False, zr='baza', p=2, widok=[140, 5], n=24)
LL = ledzwiowa('L', 1, 'z-nieparzysta-krotka', HE[-1], 1.9)
HA = zy('z-nieparzysta-krotka-dodatkowa', [(20.4, -58, 1160), (20, -54.5, 1176), (19, -51.5, 1192), (18.4, -49.5, 1206), (18, -47.5, 1222), (17.8, -46.8, 1240), (18, -47.5, 1258), (18.8, -49.5, 1276), (20.6, -52.5, 1292)], (2.3, 2.2, 2.1, 2, 1.8, 1.5), p0=(18.5, -67, 1146), st='S', S_=KRG, o=.5, lustro=False, zr='baza', p=2, widok=[150, 5], n=24)
if __name__ == '__main__':
    from klatka_sciana import *; from klatka_plucne import *; from klatka_serce import *; from klatka_drobne import *
    import _kz1_zespolenia as Z1; Z1.zespolenia(R, 'klatka')                                   # KONTROLA-Z1: brakujące zespolenia z książki
    R.zapisz()
