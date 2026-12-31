"""Komora boczna i splot naczyniówkowy (t. IV, s. 332–337, 399–402; ryc. 91, 92, 202–206). Półkula z odsłoniętym wnętrzem komory: cięcie schodzi stopniami od rogu przedniego do rogu dolnego, ściany komory są podzielone według tego, co pod nimi leży."""
from _glab import *
from scipy.spatial import cKDTree
KOM = ('rog-przedni-komory-bocznej', 'czesc-srodkowa-komory-bocznej', 'trojkat-komory-bocznej', 'rog-tylny-komory-bocznej', 'rog-dolny-komory-bocznej')
OBCE = bez('galka-blada-*', 'tasma-wzgorza', 'hipokamp', 'cialo-migdalowate', 'spoidlo-sklepienia', 'glowa-jadra-ogoniastego', 'trzon-jadra-ogoniastego', 'ogon-jadra-ogoniastego', 'prazek-krancowy', 'blaszka-przytwierdzona', 'strzepek-hipokampa', 'zakret-zebaty', 'promienistosc-*', 'obicie', 'kleszcze-*', 'zyla-wzgorzowo-prazkowiowa', 'splot-*', 'tkanka-*', 'polowa-*', 'guzek-migdalowaty', 'przegroda-blaszka', 'slup-sklepienia', 'zyla-wewnetrzna-mozgu', *MODZ, 'jadro-*-ciala-migdalowatego', 'jadra-*-ciala-migdalowatego', 'komora-czwarta', 'wodociag-mozgu')
O = Okolica('komora_boczna', 'Komora boczna', widok=dict(podstawa=True, tkanka=True, kr='Komora boczna', nazwa='otwarta od góry', cel=(4, -78, 1546), szer=236, wys=154, az=158, el=52, poziom=4,
    tel=dict(cel=(0, -78, 1552), szer=140, wys=200), pion=dict(cel=(0, -78, 1552), szer=160, wys=190),
    glebokosc=[dict(id='kora', n='kora', tlo={'*': 'brak', 'kora': 'pelny', 'mozdzek': 'pelny'}, podpisy=['płat czołowy', 'płat ciemieniowy', 'płat potyliczny', 'płat skroniowy']), dict(id='komora', n='komora', start=True)]), tlo={**CISZA, **OBCE, **bez(*KOM)})
SC = {'glowa': ('głowa jądra ogoniastego', '#C99583'), 'trzon': ('trzon jądra ogoniastego', '#C99583'), 'ogon': ('ogon jądra ogoniastego', '#C99583'), 'wzgorze': ('wzgórze', '#D0AA98'), 'sklepienie': ('sklepienie', '#F0E1CC'), 'hipokamp': ('hipokamp', '#D9B3A2'), 'modzelowate': ('ciało modzelowate', '#EFE2D0'), 'przegroda': ('przegroda przezroczysta', '#DCC4B4'), 'migdal': ('guzek migdałowaty', '#C79B8B')}
CIE = ciecie(O, 'strop', sciany=SC); O.widok['tlo'].update(tak(*CIE)); ROG = ciecie(O, 'rog', sciany={**SC, 'hipokamp-gora': SC['hipokamp']}); O.widok['tlo'].update(bez(*ROG))
G = wczytaj_bryly('glab_strop', pelne=True); SB = G['strop-sciana-biala']
def lata_(pl, id, C, R, n_, z='strop-sciana-biala', **kw):
    b = G[z]; v, t, n, a = (np.asarray(b[q]) for q in 'vtna'); f = 1-np.sqrt((((v-np.array(C)-[X0, 0, 0])/R)**2).sum(1)); q = W.przytnij(np.c_[v, a], t, f*3, np.c_[n, 0*a], 0.)
    if len(q[1]) > 3: O.bryla(pl, q[0][:, :3]+q[2][:, :3]*.08, q[1], n=q[2][:, :3], a=q[0][:, 3], bryla_=id, mat='mozg', strona='L+P', czesc=True, zr='allen', **kw); O.B[id]['n'] = n_; CIE.append(id); O.widok['tlo'][id] = 'pelny'
    else: print('PUSTE', pl)
lata_('trójkąt poboczny', 'trojkat-poboczny', (29.5, -50, 1545), (6, 6, 5), '#E3CDBB', poziom=4); lata_('wyniosłość poboczna', 'wynioslosc-poboczna', (32.5, -72, 1539), (3.4, 14, 4), '#DDC3B1', poziom=4); lata_('opuszka rogu tylnego', 'opuszka-rogu-tylnego', (22, -40, 1551), (5, 6, 3.4), '#EDDDCA', poziom=4)
b = M.siatka('head of hippocampus', trojkaty=1500, gladko=1.); O.bryla('stopa hipokampa', b['v'], b['t'], n=b['n'], mat='jadro', strona='L+P', zr='allen', poziom=3); O.B['stopa-hipokampa']['n'] = '#D3AA99'
SZ = [W.bulka((X0+20.5+2.6*i, -99.4+1.6*i, 1536.6-.2*i), (1.25, 3.0, 1.3), (.25, -.35, .9), nier=.08, rng=i, poziom=2) for i in range(4)]; q = W.zlacz(*SZ); O.bryla('szpony hipokampa', q[0], q[1], n=q[2], mat='jadro', strona='L+P', czesc=True, poziom=4); O.B['szpony-hipokampa']['n'] = '#D9B3A2'
# ——— splot: kosmata taśma od otworu międzykomorowego przez trójkąt do rogu dolnego ———
OS = krzywa(np.array([(3.2, -97, 1566.4), (5.4, -90, 1568), (6.6, -82, 1568.6), (9.6, -74, 1567.4), (14, -67.5, 1563.4), (19.5, -61, 1557), (25, -58, 1551.6), (28.6, -62, 1546), (30.6, -70, 1543), (31, -79, 1541.6), (29.4, -87, 1540.6), (27, -93.5, 1539.4)])+[X0, 0, 0], .6); los = np.random.default_rng(4); K_ = []
for i, p in enumerate(OS):
    u = i/len(OS); kl = np.exp(-((u-.60)/.075)**2)
    for _ in range(7 if kl > .3 else 5): K_.append(W.bulka(p+los.normal(0, 1, 3)*[.7+1.3*kl, .5, .55+1.1*kl], tuple((.34+.22*kl)*los.uniform(.6, 1.7, 3)), tuple(los.normal(0, 1, 3)+[0, 0, .01]), nier=.35, rng=int(los.integers(1e6)), poziom=0))
kl_ = [abs(np.asarray(q[0]).mean(0)[1]+59) < 5 and np.asarray(q[0]).mean(0)[0] > 20 for q in K_]
for pl, id, L in (('splot naczyniówkowy komory bocznej', 'splot-kosmaty', [q for q, c in zip(K_, kl_) if not c]), ('kłębek naczyniówkowy', None, [q for q, c in zip(K_, kl_) if c])):
    q = W.zlacz(*L)
    if id: O.dolacz(pl, id, q[0], q[1], n=q[2], mat='tkanka', strona='L+P', czesc=True); O.B[id]['n'] = '#A8625A'
    else: O.bryla(pl, q[0], q[1], n=q[2], mat='tkanka', strona='L+P', czesc=True, poziom=3); O.B[next(reversed(O.B))]['n'] = '#9E564F'
# róg dolny otwarty z góry: na głowie hipokampa cztery szpony, obok niego wyniosłość poboczna i trójkąt (na powierzchni tego samego cięcia)
RG = wczytaj_bryly('glab_rog', pelne=True); hv = np.asarray(RG['rog-hipokamp-gora']['v'], float); SZR = []
for i in range(4):
    c = np.array([X0+19.5+3.7*i, -96.6+1.15*i**1.25]); d = np.hypot(hv[:, 0]-c[0], hv[:, 1]-c[1]); z_ = hv[d < 1.6][:, 2].max() if (d < 1.6).any() else hv[d.argmin(), 2]; SZR.append(W.bulka((c[0], c[1], z_-1.0), (1.6, 4.8, 1.6), (.12*(i-1.5), -.25, .95), nier=.05, rng=i, poziom=2))
q = W.zlacz(*SZR); O.dolacz('szpony hipokampa', 'szpony-w-rogu', q[0], q[1], n=q[2], mat='tkanka', strona='L+P', czesc=True); O.B['szpony-w-rogu'].update(n='#DDB8A8', barwa='#DDB8A8')
def lata_rog(pl, id, c, r, n_):
    b = RG['rog-sciana-biala']; v_, a_ = np.asarray(b['v'], float), np.asarray(b['a']); f = 1-np.linalg.norm((v_-np.array(c)-[X0, 0, 0])/np.array(r), axis=1); q = W.przytnij(np.c_[v_, a_], np.asarray(b['t']), f, np.c_[np.asarray(b['n'], float), 0*a_], 0.)
    if len(q[1]) < 4: print('PUSTE', id); return
    O.dolacz(pl, id, q[0][:, :3]+q[2][:, :3]*.08, q[1], n=q[2][:, :3], a=q[0][:, 3], mat='tkanka', strona='L+P', czesc=True, zr='allen'); O.B[id].update(n=n_, barwa=n_); ROG.append(id)
lata_rog('wyniosłość poboczna', 'wynioslosc-w-rogu', (37, -74, 1534), (4, 15, 5), '#DCC0AE'); lata_rog('trójkąt poboczny', 'trojkat-w-rogu', (31, -51, 1541), (9, 6.5, 8), '#E6D2C2'); ROG.append('szpony-w-rogu'); O.widok['tlo'].update(bez(*ROG))
def rurka(pl, P, r, mat, **kw): q = M.rury([(np.array(P, float)+[X0, 0, 0], np.atleast_1d(r))], boki=8, krok=1.); O.bryla(pl, q[0], q[1], n=q[2], mat=mat, strona='L+P', czesc=True, **kw)
rurka('tętnica naczyniówkowa przednia', [(8, -104, 1541), (12.5, -98, 1540.6), (17, -92, 1540), (23, -90, 1540.4), (28, -88, 1541.4)], [.7, .6, .45], 'naczynie', poziom=3); rurka('gałęzie naczyniówkowe tylne', [(13, -76, 1541), (16.5, -68, 1546), (18, -62, 1552), (20, -60, 1557.6)], [.6, .5, .4], 'naczynie', poziom=4); rurka('żyła naczyniówkowa', [(31.6, -72, 1543.8), (27, -58.6, 1553), (17, -64.4, 1562), (9, -76, 1569), (6, -88, 1569.8), (3.4, -97, 1567.6)], [.4, .55, .65], 'zyla', poziom=4)
SZC = np.array([(2.6, -96, 1565.4), (4.6, -88, 1566), (7.8, -78, 1565.6), (12.4, -68, 1561.4), (17, -61, 1554), (17.4, -63, 1547), (18.4, -72, 1540.8), (18.6, -82, 1537.6)]); rurka('szczelina naczyniówkowa', SZC, [.35, .45, .35], 'opona', poziom=3)
for pl, d in (('taśma sklepienia', (-.7, 0, .5)),): rurka(pl, SZC[:5]+np.array(d), [.28, .28], 'wlokna', poziom=4)
O.z_podstawy('komora boczna', *KOM); O.z_podstawy('jądro ogoniaste', 'glowa-jadra-ogoniastego', 'trzon-jadra-ogoniastego', 'ogon-jadra-ogoniastego'); O.z_podstawy('tkanka naczyniówkowa', 'tkanka-naczyniowkowa-komory-trzeciej', poziom=4)
NACZ = ('tetnica-naczyniowkowa-przednia', 'galezie-naczyniowkowe-tylne', 'zyla-naczyniowkowa', 'szczelina-naczyniowkowa', 'tasma-sklepienia', 'tasma-naczyniowkowa'); O.widok['tlo'].update({**bez(*NACZ, 'stopa-hipokampa', 'szpony-hipokampa'), 'splot-kosmaty': 'pelny'})
NZW = ['splot naczyniówkowy komory bocznej', 'hipokamp', 'głowa jądra ogoniastego', 'trzon jądra ogoniastego', 'ciało modzelowate', 'wzgórze', 'sklepienie', 'ostroga ptasia', 'kłębek naczyniówkowy', 'przegroda przezroczysta', 'trójkąt poboczny', 'wyniosłość poboczna', 'ogon jądra ogoniastego', 'guzek migdałowaty', 'opuszka rogu tylnego', 'kresomózgowie', 'jądro soczewkowate', 'jądro ogoniaste', 'wzgórze']
WN = {**CISZA, **OBCE, **bez(*KOM, *ROG), **tak(*CIE), 'splot-kosmaty': 'pelny', 'klebek-naczyniowkowy': 'pelny', **bez(*NACZ, 'stopa-hipokampa', 'szpony-hipokampa')}
O.dodaj_widok('s-dno-komory-bocznej', 'dno komory', az=180, el=74, cel=(0, -78, 1552), szer=282, wys=186, tel=dict(cel=(18, -80, 1552), szer=66, wys=130), pion=dict(cel=(0, -78, 1552), szer=128, wys=150), gleb=False, tlo={**WN, 'splot-kosmaty': 'brak', 'klebek-naczyniowkowy': 'brak'}, podpisy=NZW[1:])
O.dodaj_widok('rog-dolny', 'róg dolny z hipokampem', az=112, el=50, cel=(26, -78, 1546), szer=150, wys=98, pion=dict(cel=(26, -78, 1546), szer=134, wys=130), tel=dict(cel=(26, -78, 1546), szer=112, wys=130), gleb=False, prawa='brak', bok='L', tlo={**WN, **bez(*CIE), 'splot-kosmaty': 'brak', 'klebek-naczyniowkowy': 'brak', **tak(*ROG)}, podpisy=['hipokamp', 'szpony hipokampa', 'wyniosłość poboczna', 'trójkąt poboczny', 'ostroga ptasia', 'guzek migdałowaty', 'kresomózgowie'])
O.dodaj_widok('s-splot-naczyniowkowy', 'splot i jego naczynia', az=126, el=32, cel=(14, -78, 1555), szer=104, wys=68, tel=dict(cel=(16, -78, 1555), szer=70, wys=104), gleb=False, prawa='brak', bok='L', tlo={**WN, **bez(*CIE), **tak('strop-wzgorze', *NACZ, 'hipokamp', 'wzgorze-wlasna', 'poduszka-wzgorza'), 'sklepienie': 'pelny'})
O.dodaj_widok('s-komora-boczna-czesci', 'odlew komór', az=112, el=14, cel=(0, -78, 1560), szer=196, wys=130, tel=dict(cel=(0, -78, 1562), szer=172, wys=210), gleb=False, tlo={**CISZA, **OBCE, **bez(*CIE, *NACZ, 'splot-kosmaty', 'klebek-naczyniowkowy', 'stopa-hipokampa', 'szpony-hipokampa', 'wzgorze-wlasna', 'poduszka-wzgorza'), 'kora': .13, **tak(*KOM, 'komora-trzecia', 'komora-czwarta', 'wodociag-mozgu')}, barwy={**dict.fromkeys(KOM, '#D5EAF2'), 'komora-trzecia': '#BFD6E4', 'komora-czwarta': '#BFD6E4', 'wodociag-mozgu': '#BFD6E4'})
if __name__ == '__main__': zapisz(O, 'szczelina-naczyniowkowa')
