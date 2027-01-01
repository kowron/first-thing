"""Wnętrze rdzenia: słupy istoty szarej z jądrami, cztery poziomy przekroju, drogi własne i pola długich dróg w sznurach, ośrodki autonomiczne, kanał środkowy (t. IV, s. 68–90, 93, 100–101, 116–120; t. V, s. 254, 291, 295–296). Kształty przekrojów policzone w _rdzen_przekroj.py. Co sprawdzone z opisem, a co z wiedzy ogólnej – STAN.md."""
from _rdzen import *; from _rdzen_przekroj import JADRA, DROGI, RUCH, CZUC, AUT, PRZ, zasieg, szara; from _rdzen_robocze.licz_przekroje import ROZ, ZC, SROD
KG = 1404.; DLUGIE = ['pęczek smukły', 'pęczek klinowaty', *DROGI, 'droga korowo-rdzeniowa przednia', 'droga pokrywowo-rdzeniowa']; WLASNE = ['pęczek własny sznura przedniego', 'pęczek własny sznura bocznego', 'pęczek własny sznura tylnego', 'pęczek międzypęczkowy', 'droga grzbietowo-boczna']
O = Okolica('wnetrze_rdzenia', 'Wnętrze rdzenia', widok=dict(moje=2, rozplyw=1, tkanka=True, kr='Wnętrze rdzenia', nazwa='klocek szyjny', cel=(0, -67, 1401), szer=62, wys=46, az=202, el=33, poziom=4, takze=['kregi', *[slug(q) for q in DLUGIE], 'zwoj-rdzeniowy', 'pien-nerwu-rdzeniowego', 'istota-galaretowata', 'czesc-szyjna-rdzenia-kregowego', 'czesc-piersiowa-rdzenia-kregowego', 'czesc-ledzwiowa-rdzenia-kregowego', 'czesc-krzyzowa-rdzenia-kregowego'],
    tel=dict(cel=(0, -67, 1401), szer=30.3, wys=31), pion=dict(cel=(0, -67, 1401), szer=38, wys=46),
    glebokosc=[dict(id='klocek', n='z istotą białą', start=True), dict(id='szara', n='same słupy')]), tlo={})
Z = Zbior(O); S, R, D = wczytaj_tk('rdzen_slupy'), wczytaj_tk('rdzen_calosc'), wczytaj_tk('rdzen_odcinek'); OC = wczytaj_tk('rdzen_odcinki'); S.update({k: OC[k] for k in OC if k[:3] == 'kl-'})
SZ = {'przedni': ('róg przedni rdzenia kręgowego', '#C1978A', '#A97D70'), 'tylny': ('róg tylny rdzenia kręgowego', '#D2B3A5', '#B8938A'), 'posr-boczna': ('istota pośrednia boczna', '#CBA596', None), 'boczny': ('róg boczny rdzenia kręgowego', '#B7A48E', None), 'posr-srodkowa': ('istota pośrednia środkowa', '#CDAA9B', None)}; NIES = {'posr-srodkowa', 'kanal', 'komora'}
def istota(pre, zmien=lambda b: b, strona=None, boczny=True):
    """słupy istoty szarej jednego zestawu brył; poza częścią piersiową to, co wystaje w bok, jest zwykłą istotą pośrednią boczną"""
    L = []
    for k, (pl, kol, k2) in SZ.items():
        if f'{pre}-{k}' not in S: continue
        if k == 'boczny' and not boczny: pl, kol = SZ['posr-boczna'][:2]
        b = S[f'{pre}-{k}']; st = strona or ('S' if k in NIES else 'L+P'); b = zlacz(b, odbij(b)) if strona and k not in NIES else b; i = f'w-{pre}-{k}'; Z.bryla(pl, i, zmien(b), kol, strona=st, zewn=1); L.append(i)
    if f'{pre}-kanal' in S: i = f'w-{pre}-kanal'; Z.bryla('kanał środkowy rdzenia kręgowego', i, zmien(S[f'{pre}-kanal']), '#54332F', strona='S', zewn=1); L.append(i)
    return L
BARWA_J = {RUCH: '#A8685B', CZUC: '#9A8E9E', AUT: '#7B9C88', PRZ: '#C39A6C'}
def jadra(pre, zmien=lambda b: b, strona=None):
    L = []
    for nz, (_f, _r, _z, kol) in JADRA.items():
        k = f'{pre}-j-{slug(nz)}'
        if k in S: b = S[k]; b = zlacz(b, odbij(b)) if strona else b; i = 'w-'+k; Z.bryla(nz, i, zmien(b), BARWA_J[kol], strona=strona or 'L+P', zewn=1); L.append(i)
    return L
# ——— klocek szyjny: rdzeń z korzeniami, nad nim odsłonięte słupy, najwyżej jądra ———
KL = istota('kl', boczny=False); KLJ = jadra('kl'); zdjecie(O, 'calosc', 'rdzen_przekroje', 'klocek', bez_pol=('spoidło białe', 'pęczek własny sznura przedniego')); Z.bryla('rdzeń kręgowy', 'w-sciana', S['kl-sciana'], BIEL, '#D3BBA5'); Z.bryla('rdzeń kręgowy', 'w-dno', S['kl-dno'], BIEL, strona='S', cicho=True)
for a, pl, kol, k2 in (('kb', 'korzeń brzuszny', '#F0E5CF', None), ('kg', 'korzeń grzbietowy', '#F4ECDA', None), ('zw', 'zwój rdzeniowy', ZWOJ, ZWOJ2), ('pn', 'pień nerwu rdzeniowego', KOR, None)): Z.bryla(pl, 'w-'+a, D[f'odc-{a}-c7'], kol, k2)
KLOC = ['w-sciana', 'w-dno', 'w-kb', 'w-kg', 'w-zw', 'w-pn']
# ——— pęczki dróg wychodzące z powierzchni cięcia ———
mies = lambda a, b, k: '#'+''.join('%02X' % round(int(a[i:i+2], 16)*(1-k)+int(b[i:i+2], 16)*k) for i in (1, 3, 5))
BD = {**{k: w[4] for k, w in DROGI.items()}, 'droga korowo-rdzeniowa przednia': '#E58497', 'droga pokrywowo-rdzeniowa': '#C5304F', 'pęczek smukły': '#234E94', 'pęczek klinowaty': '#4A69B0'}; DR, DW = [], []
for nz, kol in BD.items(): i = 'w-dr-'+slug(nz); Z.bryla('droga przedsionkowo-rdzeniowa boczna' if nz == 'droga przedsionkowo-rdzeniowa' else nz, i, S['dr-'+slug(nz)], mies('#EFE2D0', kol, .52), strona='S'); DR.append(i)
for nz, kol in zip(WLASNE, ('#E3C79C', '#DDBC8C', '#E8D0A8', '#CFA978', '#BFAF94')): i = 'w-dr-'+slug(nz); Z.bryla(nz, i, S['dr-'+slug(nz)], kol, strona='S'); DW.append(i)
# ——— cztery poziomy obok siebie ———
PZ = {'c6': 'część szyjna rdzenia kręgowego', 'th6': 'część piersiowa rdzenia kręgowego', 'l4': 'część lędźwiowa rdzenia kręgowego', 's3': 'część krzyżowa rdzenia kręgowego'}; PLA = [Z.bryla(pl, 'w-pl-'+p, zlacz(S['pl-'+p], S['pl-d-'+p]), BIEL, '#D3BBA5', strona='S') for p, pl in PZ.items()]
# ——— trzy krótkie odcinki obok siebie (szyjny, piersiowy, lędźwiowo-krzyżowy), otwarte schodkami: istota biała, z niej słupy, a w drugim widoku ze słupów jądra (_rdzen_robocze/licz_odcinki.py) ———
O.obraz((Path(__file__).parent/'bryly/rdzen_odcinki_obraz.webp').read_bytes(), rz=.12); KP = np.radians(146); DX = {'c': -21, 't': 0, 's': 21}; OD, ODJ = [], []
def w_rzedzie(co):
    """ta sama część we wszystkich odcinkach jako jedna bryła; odcinki stoją w poprzek kierunku patrzenia"""
    L = [(o, OC[f'{o}-{co}']) for o in DX if f'{o}-{co}' in OC]; n_ = np.cumsum([0]+[len(q['v']) for _, q in L]); return dict(v=np.concatenate([np.asarray(q['v'], float)+[-.65+DX[o]*np.cos(KP), -45+DX[o]*np.sin(KP), 1250] for o, q in L]), t=np.concatenate([np.asarray(q['t'], int)+n_[i] for i, (_, q) in enumerate(L)]), **{k: np.concatenate([q[k] for _, q in L]) for k in ('n', 'a', 'w', 'u') if all(k in q for _, q in L)})
def odc(co, pl, kol, k2=None, L=None, **kw):
    if not any(f'{o}-{co}' in OC for o in DX): return
    i = 'w-od-'+co; Z.bryla(pl, i, w_rzedzie(co), kol, k2, strona='S', zewn=1, **kw); L.append(i)
for L_, s_ in ((OD, 'slup'), (ODJ, 'slupj')):
    for k, (pl, kol, k2) in SZ.items():
        odc(f'{s_}-{k}', pl, kol, L=L_); odc(f'{s_}-{k}-w', pl, kol, L=L_)
    odc(f'{s_}-kanal', 'kanał środkowy rdzenia kręgowego', '#54332F', L=L_)
for co in ('biel', 'biel-w', 'dno'): odc(co, 'rdzeń kręgowy', BIEL, '#D3BBA5' if co == 'biel' else None, L=OD)
for co in ('biel', 'biel-w'):                                                # w odcinku lędźwiowo-krzyżowym jądra zaczynają się niżej, więc istota biała jest tam ścięta niżej
    [OC.pop(f'{o}-{co}j' if co == 'biel' else f'{o}-bielj-w', None) if o != 's' else None for o in DX]; OC.update({f'{o}-{"bielj" if co == "biel" else "bielj-w"}': OC[f'{o}-{co}'] for o in 'ct'}); odc('bielj' if co == 'biel' else 'bielj-w', 'rdzeń kręgowy', BIEL, '#D3BBA5' if co == 'biel' else None, L=ODJ)
ODJ.append('w-od-dno'); JO = {nz: kol for nz, (_f, _r, _z, kol) in JADRA.items()}; [odc('j-'+slug(nz), nz, BARWA_J[kol], L=ODJ) for nz, kol in JO.items()]
# ——— na swoim miejscu: ośrodki autonomiczne i stożek ———
GS = istota('gs'); GSJ = jadra('gs'); Z.bryla('komora końcowa', 'w-gs-komora', S['gs-komora'], '#54332F', strona='S'); Z.bryla('rdzeń kręgowy', 'w-gs-zarys', S['gs-zarys'], BIEL, cicho=True); GS += ['w-gs-komora']; Z.bryla('nić końcowa', 'w-nic', R['nic-koncowa'], NIC1, strona='S')
from _rdzen_siatki import tubki, czysta
g = lambda p: ZAK[p][0]; d = lambda p: ZAK[p][1]; ZIEL, ZIEL2, POM, POM2 = '#3E9A7B', '#79B9A2', '#D98234', '#E5A768'; KLA = []
def klamra(pl, x, od_, do_, kol, r=1.5, dy=0., nr=0, przerwy=False):
    """pionowa klamra obok rdzenia: które segmenty obejmuje ośrodek"""
    a, b = g(od_)-.8, d(do_)+.8; Zz = np.linspace(a, b, max(5, int((a-b)/6))); zn = np.sign(x); X = np.c_[-.65+np.full(len(Zz), x), ys(Zz)+dy, Zz]; L = [(X, r)] if not przerwy else [(X[i:i+2], r) for i in range(0, len(X)-1, 2)]
    for z in (a, b): L.append((np.array([[-.65+x, float(ys(z))+dy, z], [-.65+x-zn*3.6, float(ys(z))+dy, z]]), r*.85))
    i = f'w-kla-{slug(pl)}'+(f'-{nr}' if nr else ''); Z.bryla(pl, i, dict(zip('vtn', tubki(L, 8, .05, 7.))), kol, strona='S'); KLA.append(i)
klamra('ośrodek rzęskowo-rdzeniowy', 43, 'C8', 'Th2', ZIEL, r=1.8); klamra('ośrodki współczulne narządów wewnętrznych', 50.5, 'Th1', 'L3', ZIEL2); klamra('ośrodek współczulny pęcherza moczowego', 58, 'Th11', 'L3', ZIEL)
klamra('ośrodki naczynioruchowe', -13.5, 'C8', 'L2', ZIEL); klamra('ośrodki włosoruchowe', -20, 'C8', 'L2', ZIEL2); klamra('ośrodki wydzielnicze potu', -26.5, 'C8', 'L2', ZIEL)
klamra('ośrodek przywspółczulny pęcherza moczowego', 43, 'S2', 'S5', POM, r=1.8); klamra('ośrodek oddawania kału', -13.5, 'S2', 'S5', POM2, r=1.8); klamra('ośrodek wzwodu', -20, 'S2', 'S4', POM, r=1.8); klamra('ośrodek wytrysku nasienia', 50.5, 'L4', 'S1', POM2, r=1.5, przerwy=True)
def jm(nz, z, zn=1): q = JADRA[nz][0](z)*np.array(ab(z)); return P(z, zn*float(q[0]), float(q[1]))
W1, W2 = [], []
for p in [*[q for q, _ in SEG[7:23]], 'S2', 'S3', 'S4']:                      # włókna przedzwojowe wychodzą korzeniami brzusznymi
    z, nz = ZS[p]-.5, 'jądro krzyżowe przywspółczulne' if p[0] == 'S' else 'jądro pośrednio-boczne'; a, b = (float(q) for q in ab(z)); u = 2.4*min(1, a/5); v = -b*np.sqrt(1-min(.95, u/a)**2); (W2 if p[0] == 'S' else W1).append((np.array([jm(nz, z), P(z-.5, u*1.1, v*.55), P(z-1., u, v-.1), P(z-2.6, u+2.4, v-1.5), P(z-4.6, a+2.6, v*.9-1.2)]), (.30, .28, .30)))
from nerwy import krzywa as kr_
for i, L, kol in (('w-przedzw', W1, ZIEL), ('w-przedzw-s', W2, POM)): Z.bryla('włókna przedzwojowe', i, dict(zip('vtn', tubki([(kr_(q, .6), r) for q, r in L], 6, .05))), kol)
za = np.linspace(1392, d('S3'), 70); a, b = ab(za); Z.bryla('drogi układu autonomicznego', 'w-drogi-aut', dict(zip('vtn', tubki([(P(za, a*(.70+k*.05), b*(-.02+k*.10)), .17) for k in (0, 1, 2)], 5, .05))), '#B9CBB4')
KOL2 = {'L2', 'L4', 'S1', 'S3', 'S5'}; num, kr_n = [], []                    # lędźwiowe i krzyżowe leżą co 6–9 mm, więc idą na przemian w dwóch kolumnach; do każdego numeru prowadzi cienka kreska
for p, _ in SEG:
    if ZS[p] > 1384: continue
    zs = (ZAK[p][0]+ZAK[p][1])/2; a_ = float(ab(zs)[0]); y_ = float(ys(zs)); x_ = -.65+(23. if p in KOL2 else 8.); num.append(napis(p, (x_, y_-1.2, zs), (1, 0, 0), (0, 0, 1), 6.3 if NR[p] > 20 else 7.6, srodek=False, gruby=True)); kr_n.append((np.array([[-.65+a_+.6, y_-1.2, zs], [x_-.9, y_-1.2, zs]]), .24))
num.append(dict(zip('vtn', tubki(kr_n, 4, .05)))); Z.bryla('neuromery', 'w-nr', zlacz(*num), '#7E66B4', strona='S', cicho=True)
# ——— nazwy ———
MOJE_ = [*dict.fromkeys(b for L in Z.N.values() for b in L)]; P0 = {'*': 'brak', 'mozg': 'brak', **bez(*STAN, 'kregoslup', 'klatka', 'czaszka', 'twarz', 'lopatka', 'obojczyk', 'kosc', 'kosci_reki', 'kosci_nogi', 'miesien', 'narzad', 'naczynie', 'oko', 'skora', 'od-kanal', *MOJE_)}
[O.B[i].update(cale=1) for i in MOJE_ if i not in ('w-sciana', 'w-kb', 'w-kg', 'w-zw', 'w-pn')]; O.widok['zostan'] = [*KL, *KLJ, *KLOC, *DR, *DW, *PLA, *OD, *ODJ, *GSJ, *KLA]
O.widok['katy'] = {'droga-korowo-rdzeniowa-przednia': [20, 42], 'droga-pokrywowo-rdzeniowa': [20, 42], 'peczek-wlasny-sznura-przedniego': [20, 42], 'droga-rdzeniowo-wzgorzowa-przednia': [20, 42]}          # leżą w sznurze przednim, a widok patrzy od tyłu
O.widok['tlo'] = {**P0, **tak(*KL, *KLJ, *KLOC)}; O.widok.update(ciecie=ciecie(KG), plyta=1); O.widok['glebokosc'][1]['tlo'] = {**P0, **tak(*KL, *KLJ)}
zdjecie(O, 'przekroje', 'rdzen_przekroje', 'cztery'); zdjecie(O, 'drogi', 'rdzen_przekroje', 'drogi', nazwy={'droga przedsionkowo-rdzeniowa': 'droga przedsionkowo-rdzeniowa boczna'}); IB = ['istota szara', 'róg przedni rdzenia kręgowego', 'róg tylny rdzenia kręgowego']
O.dodaj_widok('przekroje', 'cztery poziomy', az=180, el=58, cel=(0, -29.6, 1269), szer=40, wys=21.5, gleb=False, ciecie=dict(n=[0, 0, 1], d=-1270., droga=20), plyta=1, tlo={**P0, **tak(*PLA)}, podpisy=['część szyjna rdzenia kręgowego', 'część piersiowa rdzenia kręgowego', 'część lędźwiowa rdzenia kręgowego', 'część krzyżowa rdzenia kręgowego', 'róg przedni rdzenia kręgowego', 'róg tylny rdzenia kręgowego', 'róg boczny rdzenia kręgowego', 'istota pośrednia środkowa', 'kanał środkowy rdzenia kręgowego', 'pęczek smukły', 'pęczek klinowaty', 'sznur boczny', 'sznur przedni', 'sznur tylny'], tel=dict(cel=(0, -30, 1269), szer=32, wys=36), pion=dict(cel=(0, -30, 1269), szer=36, wys=36))
# telefon (pole tel): karta zabiera dolną połowę ekranu, więc wys ≤ ok. 0,97 szer – bez karty kadr się nie zmienia (ogranicza go szerokość), z kartą nie cofa się poniżej 0,75
O.dodaj_widok('slupy', 'słupy istoty szarej', az=146, el=32, cel=(0, -45, 1268.5), szer=78, wys=52, stoj=1, gleb=False, tlo={**P0, **tak(*OD)}, podpisy=['słupy przednie', 'słupy tylne', 'słupy boczne', 'istota pośrednia środkowa', 'istota pośrednia boczna', 'kanał środkowy rdzenia kręgowego', 'róg przedni rdzenia kręgowego', 'róg tylny rdzenia kręgowego', 'róg boczny rdzenia kręgowego'], tel=dict(cel=(0, -45, 1269), szer=58, wys=56), pion=dict(cel=(0, -45, 1269), szer=66, wys=74))          # wys ≥ 0,74 szer w klocku oraz w widokach słupów, jąder i stożka: na tablecie poziomo karta zwęża pole i kadr nie cofa się bardziej niż do 0,75
O.dodaj_widok('jadra', 'jądra w słupach', az=146, el=32, cel=(0, -45, 1268.5), szer=78, wys=52, stoj=1, gleb=False, tlo={**P0, **tak(*ODJ)}, podpisy=['jądro piersiowe', 'jądro pośrednio-boczne', 'jądro krzyżowe przywspółczulne', 'jądro własne rogu tylnego', 'jądro przednio-przyśrodkowe rdzenia kręgowego', 'jądro przednio-boczne rdzenia kręgowego', 'jądro tylno-boczne rdzenia kręgowego', 'jądro środkowe rogu przedniego', 'jądro zatylno-boczne', 'jądro tylno-przyśrodkowe rdzenia kręgowego', 'jądro części rdzeniowej nerwu dodatkowego', 'jądro pośrednio-przyśrodkowe'], tel=dict(cel=(0, -45, 1269), szer=58, wys=56), pion=dict(cel=(0, -45, 1269), szer=66, wys=74))
O.dodaj_widok('drogi', 'drogi w sznurach', az=196, el=42, cel=(0, -68, 1408), szer=38, wys=23, gleb=False, ciecie=ciecie(KG), plyta=1, tlo={**P0, **tak(*KL, 'w-sciana', 'w-dno', *DR, *DW)}, podpisy=['pęczki własne', 'droga grzbietowo-boczna', 'pęczek międzypęczkowy', 'pęczek smukły', 'pęczek klinowaty', 'droga korowo-rdzeniowa boczna', 'droga rdzeniowo-wzgórzowa boczna', 'droga rdzeniowo-móżdżkowa tylna', 'droga rdzeniowo-móżdżkowa przednia', 'droga korowo-rdzeniowa przednia', 'droga czerwienno-rdzeniowa'], tel=dict(cel=(0, -68, 1403), szer=22, wys=34), pion=dict(cel=(0, -68, 1403), szer=28, wys=34))
O.dodaj_widok('s-osrodki-autonomiczne-rdzenia', 'ośrodki autonomiczne', podpisy=['jądro pośrednio-boczne', 'jądro krzyżowe przywspółczulne', 'ośrodek rzęskowo-rdzeniowy', 'ośrodki naczynioruchowe', 'ośrodki współczulne narządów wewnętrznych', 'ośrodki wydzielnicze potu', 'ośrodki włosoruchowe', 'ośrodek przywspółczulny pęcherza moczowego', 'ośrodek oddawania kału', 'ośrodek wzwodu', 'ośrodek współczulny pęcherza moczowego', 'ośrodek wytrysku nasienia', 'włókna przedzwojowe', 'drogi układu autonomicznego'], az=8, el=3, cel=(10, -47, 1213), szer=310, wys=356, gleb=False, tlo={**P0, **tak('w-gs-j-jadro-posrednio-boczne', 'w-gs-j-jadro-krzyzowe-przywspolczulne', *KLA, 'w-nr', 'w-nic', 'w-przedzw', 'w-przedzw-s', 'w-drogi-aut'), **tak(*[g for g in GS if g not in ('w-gs-przedni', 'w-gs-posr-boczna', 'w-gs-boczny')]), 'w-gs-zarys': .30}, tel=dict(cel=(13, -47, 1213), szer=250, wys=262), pion=dict(cel=(13, -47, 1213), szer=142, wys=372))
O.dodaj_widok('stozek', 'kanał i komora końcowa', az=168, el=12, cel=(0, -63, 1052), szer=74, wys=55, gleb=False, tlo={**P0, **tak('w-gs-kanal', 'w-gs-komora', 'w-nic'), **dict.fromkeys([i for i in GS if i not in ('w-gs-kanal', 'w-gs-komora')], .5), 'w-gs-zarys': .34}, podpisy=['komora końcowa', 'kanał środkowy rdzenia kręgowego', 'stożek rdzeniowy', 'nić końcowa', 'istota pośrednia środkowa', 'istota pośrednia boczna', 'róg tylny rdzenia kręgowego'], tel=dict(cel=(0, -63, 1052), szer=34, wys=33), pion=dict(cel=(0, -63, 1052), szer=36, wys=52))
if __name__ == '__main__': zapisz_r(O)
