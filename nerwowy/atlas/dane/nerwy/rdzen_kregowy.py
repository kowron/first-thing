"""Rdzeń kręgowy w kanale: kształt, odcinki i koniec (t. IV, s. 58–67, 120–121; t. V, s. 10–14). Kształt i położenie rdzenia te same, co na całej postaci; kręgi z naszej postaci, z łukami zdjętymi oknem albo przecięte pośrodku. Co sprawdzone z opisem, a co z wiedzy ogólnej – STAN.md."""
from _rdzen import *
KT = dict(cel=(0, -58, 1392), szer=250, wys=158, az=192, el=10)
O = Okolica('rdzen_kregowy', 'Rdzeń kręgowy w kanale', widok=dict(**KT, moje=2, rozplyw=1, tkanka=True, kr='Rdzeń kręgowy', nazwa='w kanale, od tyłu', poziom=4, takze=['kregi', 'nerwy-szyjne', 'nerwy-piersiowe', 'nerwy-ledzwiowe', 'nerwy-krzyzowe', 'nerw-guziczny', 'pien-nerwu-rdzeniowego', 'istota-biala', 'granica-dolna-rdzenia-przedluzonego', 'rog-przedni-rdzenia-kregowego', 'rog-tylny-rdzenia-kregowego', 'droga-grzbietowo-boczna', 'spoidlo-biale', 'przegroda-posrodkowa-tylna', 'kanal-srodkowy-rdzenia-kregowego', 'istota-posrednia-srodkowa', 'istota-posrednia-boczna', 'twor-siatkowaty-rdzenia-kregowego'],
    tel=dict(cel=(0, -58, 1392), szer=104, wys=180), pion=dict(cel=(0, -58, 1392), szer=130, wys=180),
    glebokosc=[dict(id='kanal', n='w kanale', start=True), dict(id='bez', n='bez kręgów'), dict(id='caly', n='całość', start=False), dict(id='szyja', n='szyja'), dict(id='dol', n='dolne segmenty'), dict(id='korz', n='z korzeniami')], kadry={'kanal': {}, 'bez': {}}), tlo={})
Z = Zbior(O); R, K, D = wczytaj_tk('rdzen_calosc'), wczytaj_tk('rdzen_kosci'), wczytaj_tk('rdzen_odcinek'); SEGM = [p for p, _ in SEG]; grupy = {'C': SEGM[:8], 'Th': SEGM[8:20], 'L': SEGM[20:25], 'S': SEGM[25:]}; rd = lambda L: ['rd-'+p.lower() for p in L]
# ——— rdzeń: 31 segmentów jednej powierzchni ———
for p in SEGM: Z.bryla('rdzeń kręgowy', 'rd-'+p.lower(), R['rd-'+p.lower()], BIEL, BIEL2)
CZ = {'część szyjna rdzenia kręgowego': grupy['C'], 'część piersiowa rdzenia kręgowego': grupy['Th'], 'część lędźwiowa rdzenia kręgowego': grupy['L'], 'część krzyżowa rdzenia kręgowego': grupy['S'], 'zgrubienie szyjne': SEGM[3:9], 'zgrubienie lędźwiowe': SEGM[20:28], 'stożek rdzeniowy': SEGM[28:]}
for pl, L in CZ.items(): O._nazwa(pl, rd(L), poziom=2)
TRZON = {**{p: p for p in ('C1', 'C2')}, **{f'C{i}': f'C{i-1}' for i in range(3, 9)}, 'Th1': 'C7', **{f'Th{i}': f'Th{i-1}' for i in range(2, 10)}, 'Th10': 'Th9', 'Th11': 'Th9 i Th10', 'Th12': 'Th10'}
for p in SEGM:
    i = NR[p]; O._nazwa('neuromery', ['rd-'+p.lower()], poziom=3, cz=i, ozn=p, nazwa=f'neuromer {p}', skr=p, s_='t. IV, s. 66–67')
    O.S[-1]['karta'] = dict(opis='leży na wysokości '+(f'trzonu kręgu {TRZON[p]}' if p in TRZON else 'trzonów Th11 i Th12, w zgrubieniu lędźwiowym' if i < 29 else 'trzonu kręgu L1, w stożku rdzeniowym'))
# ——— korzenie, zwoje, pnie ———
for g, L in {'c': grupy['C'], 'th': grupy['Th'], 'l': grupy['L'], 's': grupy['S'][:5], 'co': ['Co']}.items():
    for co, pl, kol in (('kb', 'korzeń brzuszny', '#EFE3CB'), ('kg', 'korzeń grzbietowy', '#F3EAD6')): Z.bryla(pl, f'{co}-{g}', zlacz(*[R[f'{co}-{p.lower()}'] for p in L]), kol)
    Z.bryla('zwój rdzeniowy', 'zw-'+g, zlacz(*[R['zw-'+p.lower()] for p in L]), ZWOJ, ZWOJ2); Z.bryla('pień nerwu rdzeniowego', 'pn-'+g, zlacz(*[R['pn-'+p.lower()] for p in L]), KOR)
ogon = ['kb-l', 'kg-l', 'kb-s', 'kg-s', 'kb-co', 'kg-co']; O._nazwa('ogon koński', ogon, poziom=2)
for pl, g in (('nerwy szyjne', 'c'), ('nerwy piersiowe', 'th'), ('nerwy lędźwiowe', 'l'), ('nerwy krzyżowe', 's'), ('nerw guziczny', 'co')): O._nazwa(pl, ['pn-'+g, 'zw-'+g], poziom=2)
Z.bryla('nić końcowa', 'nk-gora', R['nic-koncowa'], NIC1, strona='S'); Z.bryla('nić opony twardej', 'nk-dol', R['nic-opony'], '#DDD3C6', strona='S')
Z.bryla('rdzeń przedłużony', 'rd-opuszka', R['opuszka'], '#EBDCCB', strona='S')
# ——— kręgi: okno od tyłu (z lewej zdjęte całe łuki, z prawej same blaszki) i prawa połowa do widoku z boku ———
GK = {'szyja': KREGI[:7], 'piers': KREGI[7:19], 'ledz': KREGI[19:]+['sac']}
for r, w in (('t', 'okno'), ('s', 'pol')):
    for g, L in GK.items():
        i = f'kr-{w}-{g}'; b = zlacz(*[K[f'{r}-{n}'] for n in L if f'{r}-{n}' in K]); (O.bryla if i == 'kr-okno-szyja' else O.dolacz)('kręgi', *((b['v'], b['t']) if i == 'kr-okno-szyja' else (i, b['v'], b['t'])), n=b['n'], a=b['a'], w=b['w'], mat='tkanka', strona='S', czesc=True, zr='bp3d', barwa=KOSC, barwa2=GABKA, **(dict(bryla_=i, id='kregi', la='vertebrae', poziom=4, s_='t. IV, s. 66–67', uw='kręgi są tu tłem, więc nie mają własnego wpisu w rejestrze') if i == 'kr-okno-szyja' else {})); O.B[i].update(n=KOSC, cichy=1)
        b = zlacz(*[K[k] for n in L if (k := f'{r}-kr-{n}') in K]); i = f'kz-{w}-{g}'; O.dolacz('kręgi', i, b['v'], b['t'], n=b['n'], a=b['a'], mat='tkanka', strona='S', czesc=True, zr='bp3d', barwa=KRAZ); O.B[i].update(n=KRAZ, cichy=1)
OKNO, POL = ([f'{a}-{w}-{g}' for a in ('kr', 'kz') for g in GK] for w in ('okno', 'pol'))
# ——— odcinek szyjny z bliska ———
NO = {'szczelina': ('szczelina pośrodkowa przednia rdzenia kręgowego', '#D9C0AC'), 'sznur-przedni': ('sznur przedni', BIEL), 'pole-przednie': ('pole korzeniowe przednie', '#EFDFCB'), 'sznur-boczny': ('sznur boczny', BIEL), 'bruzda-boczna': ('bruzda boczna tylna', '#E3CDB9'), 'klinowaty': ('pęczek klinowaty', BIEL), 'posrednia': ('bruzda pośrednia tylna', '#E3CDB9'), 'smukly': ('pęczek smukły', BIEL), 'bruzda-tylna': ('bruzda pośrodkowa tylna rdzenia kręgowego', '#DCC4B0')}
for k, (pl, kol) in NO.items(): Z.bryla(pl, 'odc-'+k, D['odc-'+k], kol, '#D3BBA5')
Z.bryla('rdzeń kręgowy', 'odc-spod', D['odc-spod'], BIEL, BIEL2, cicho=True)
for a, pl, kol, k2 in (('kb', 'korzeń brzuszny', '#F0E5CF', None), ('kg', 'korzeń grzbietowy', '#F4ECDA', None), ('zw', 'zwój rdzeniowy', ZWOJ, ZWOJ2), ('pn', 'pień nerwu rdzeniowego', KOR, None)): Z.bryla(pl, 'odc-'+a, zlacz(*[D[f'odc-{a}-{p}'] for p in ('c5', 'c6', 'c7')]), kol, k2)
ODC = ['odc-'+k for k in (*NO, 'spod', 'kb', 'kg', 'zw', 'pn')]
O._nazwa('sznur przedni', ['odc-sznur-przedni', 'odc-pole-przednie'], poziom=3); O._nazwa('sznur tylny', ['odc-klinowaty', 'odc-posrednia', 'odc-smukly'], poziom=3); [O.pola_ciecia.pop(k, None) for k in ('sznur-przedni',)]
O.pola_ciecia['pole-korzeniowe-tylne'] = ['pole korzeniowe tylne', ['odc-bruzda-boczna']]; O.pola_ciecia['bruzda-boczna-przednia'] = ['bruzda boczna przednia', ['odc-pole-przednie']]; O.pola_ciecia['nici-korzeniowe'] = ['nici korzeniowe', ['odc-kb', 'odc-kg']]
# ——— numery ———
from _rdzen_siatki import tubki, obrys
num = []; [num.append(napis(p, P(ZS[p], float(ab(ZS[p])[0])+.15, 0), (0, 1, 0), (0, 0, 1), min(3.9, (ZAK[p][0]-ZAK[p][1])*.62))) for p in SEGM if NR[p] < 31]
def srodki(n):
    """środek przeciętego trzonu i wyrostka kolczystego kręgu n na linii pośrodkowej (y, z)"""
    b = K['s-'+n]; v, t = np.asarray(b['v'], float), np.asarray(b['t'], int); m = (np.abs(v[t][:, :, 0]-x0(v[t][:, :, 2])) < .25).all(1); c = v[t[m]].mean(1); w = np.linalg.norm(np.cross(v[t[m][:, 1]]-v[t[m][:, 0]], v[t[m][:, 2]]-v[t[m][:, 0]]), axis=1); W = []
    for q in (c[:, 1] < ys(c[:, 2])-3, c[:, 1] > ys(c[:, 2])+7): W.append((c[q]*w[q][:, None]).sum(0)/w[q].sum() if w[q].sum() > 1 else None)
    return W
nk = []; ozn = lambda n: n.upper().replace('TH', 'Th')
for n in KREGI:
    for i, c in enumerate(srodki(n)):
        if c is None or n == 'c1' and i == 0: continue
        nk.append(napis(ozn(n), (float(x0(c[2]))+1.25, c[1]-(2.5 if n == 'c2' and i == 0 else 0), c[2]-(4 if n == 'c2' and i == 0 else 0)), (0, 1, 0), (0, 0, 1), (4.6 if n[0] == 'c' else 5.4 if n[0] == 't' else 6.4)*(1 if i == 0 else .72)))
from _rdzen_siatki import tubki, obrys
# te same oznaczenia duże – na widok całego kręgosłupa: kręgi na trzonach, segmenty w kolumnie za wyrostkami kolczystymi, każdy z kreską do swojego miejsca w rdzeniu
DUZE = lambda n: 10. if n[0] == 'c' else 11.5 if n[0] == 't' else 13.5
nd_, ns_, kr_ = [], [], []
for n in KREGI:
    c = srodki(n)[0]
    if c is not None and n not in ('c1', 'c2'): nd_.append(napis(ozn(n), (float(x0(c[2]))+1.4, c[1], c[2]), (0, 1, 0), (0, 0, 1), DUZE(n)*(.72 if n[0] == 't' and len(n) > 3 else .84 if n[0] == 't' else 1), gruby=True))
def za_wyrostkami(z): return float(np.interp(z, [1040, 1100, 1200, 1300, 1400, 1470], TYL_))
TYL_ = [float(max(np.asarray(K['s-'+n]['v'])[:, 1].max() for n in KREGI if abs(np.asarray(K['s-'+n]['v'])[:, 2].mean()-z) < 34))+9 for z in (1040, 1100, 1200, 1300, 1400, 1466)]
_zl = [(ZAK[p][0]+ZAK[p][1])/2 for p in SEGM]; _zn = list(_zl)
for p, z in zip(SEGM, _zl):
    i = NR[p]-1; w_ = 9.5; kol_ = 1 if i >= 20 and i % 2 else 0; y_ = za_wyrostkami(z)+kol_*23.; ns_.append(napis(p, (.9, y_, z), (0, 1, 0), (0, 0, 1), w_, srodek=False, gruby=True)); kr_.append((np.array([P(z, float(ab(z)[0])*.3+2., float(ab(z)[1])*.6), [1.35, y_-1.6, z]]), .32))
def obwodka(z): q = obrys(z, 20, 3)[3:]; return P(z, q[:, 0]+.05, q[:, 1]*1.012)
ns_.append(dict(zip('vtn', tubki(kr_, 4, .05)))); linie = tubki([(obwodka(z_), .13) for z_ in GRAN[1:-1]], 4, .06); num.append(dict(zip('vtn', linie)))
Z.bryla('kręgi', 'nr-kregi', zlacz(*nk), '#3E2C54', strona='S', cicho=True)
Z.bryla('kręgi', 'nr-kregi-d', zlacz(*nd_), '#3A2850', strona='S', cicho=True); Z.bryla('neuromery', 'nr-segmenty-d', zlacz(*ns_, dict(zip('vtn', linie))), '#9279CB', strona='S', cicho=True, zewn=1)
b = zlacz(*num); Z.bryla('neuromery', 'nr-segmenty', b, '#5A4470', strona='S', cicho=True)
WSZ = [*Z.N['rdzeń kręgowy'], *[b for L in Z.N.values() for b in L], *OKNO, *POL]; P0 = {'*': 'brak', 'mozg': 'brak', **bez(*STAN, 'kregoslup', 'klatka', 'czaszka', 'twarz', 'lopatka', 'obojczyk', 'kosc', 'kosci_reki', 'kosci_nogi', 'miesien', 'narzad', 'naczynie', 'oko', 'skora', 'bruzda-boczna-przednia', 'bruzda-boczna-tylna', 'bruzda-posrednia-tylna', 'peczek-klinowaty', 'peczek-smukly', 'sznur-boczny', *dict.fromkeys(WSZ))}                 # sześć pojedynczych nazw: bryły rdzenia przedłużonego z innej okolicy
PRZ_N = zdjecie(O, 's-rdzen-powierzchnia', 'rdzen_przekroje', 'odc'); zdjecie(O, 'od-przodu', 'rdzen_przekroje', 'odc')
KORZ = [f'{a}-{g}' for a in ('kb', 'kg', 'zw', 'pn') for g in ('c', 'th', 'l', 's', 'co')]; CALY = [*rd(SEGM), 'rd-opuszka', *KORZ, 'nk-gora', 'nk-dol']; O.widok['zostan'] = [*dict.fromkeys(WSZ)]
O.widok['tlo'] = {**P0, **tak(*CALY, *OKNO)}; O.widok['glebokosc'][1]['tlo'] = {**P0, **tak(*CALY), **bez(*OKNO)}
# ——— cały rdzeń: ten sam rdzeń trzy razy obok siebie – od przodu, od tyłu i z lewej strony w kręgosłupie ———
KAW = {'c1': SEGM[:3], 'c2': SEGM[3:8], 'c3': SEGM[8:9], 'th': SEGM[9:20], 'l': SEGM[20:25], 's': SEGM[25:28], 'k': SEGM[28:]}; ODC_B = {'c1': '#F3E5D4', 'c2': '#F3E5D4', 'c3': '#F1E9D6', 'th': '#F1E9D6', 'l': '#EFDCCB', 's': '#E9DED6', 'k': '#E9DED6'}; ODC_C = {'c': '#DEC4AE', 't': '#D8CBAE', 'l': '#D5B3A0', 's': '#C7B5AE', 'k': '#C7B5AE'}
def dwie(b): return zlacz(b, odbij(b))
EGZ = {'a': dict(dx=-150, kat=0), 'b': dict(dx=-46, kat=180), 'c': dict(dx=88, kat=-84)}; PL_ = {}; PLK = {'c1': 'część szyjna rdzenia kręgowego', 'c2': 'zgrubienie szyjne', 'c3': 'zgrubienie szyjne', 'th': 'część piersiowa rdzenia kręgowego', 'l': 'zgrubienie lędźwiowe', 's': 'zgrubienie lędźwiowe', 'k': 'stożek rdzeniowy'}
b = R['nic-koncowa']; ok = np.asarray(b['v'])[b['t']][:, :, 2].min(1) > 1004; from _bryly_wspolne import czysta; NICK = czysta({**b, 't': np.asarray(b['t'])[ok]})
for e, kw in EGZ.items():
    for k, L in KAW.items():
        i = f'eg-{e}-{k}'; Z.bryla(PLK[k], i, przestaw(dwie(zlacz(*[R['rd-'+p.lower()] for p in L])), **kw), ODC_B[k], ODC_C[k[0]], strona='S'); PL_.setdefault(k, []).append(i)
    Z.bryla('rdzeń przedłużony', f'eg-{e}-op', przestaw(R['opuszka'], **kw), '#EBDCCB', strona='S'); Z.bryla('nić końcowa', f'eg-{e}-nic', przestaw(NICK, **kw), NIC1, strona='S')
    Z.bryla('nici korzeniowe', f'eg-{e}-kor', przestaw(dwie(R['pniaki']), **kw), '#EFE3CB', strona='S', cicho=True)
kos = [przestaw(zlacz(*[K[f'{a}{n}'] for n in KREGI[:22] if f'{a}{n}' in K]), **EGZ['c']) for a in ('s-', 's-kr-')]
for i, b, kol in (('eg-kregi', kos[0], '#E2D2B4'), ('eg-krazki', kos[1], KRAZ)): O.dolacz('kręgi', i, b['v'], b['t'], n=b['n'], a=b['a'], mat='tkanka', strona='S', czesc=True, zr='bp3d', barwa=kol); O.B[i].update(n=kol, cichy=1)
EG = [f'eg-{e}-{k}' for e in EGZ for k in (*KAW, 'op', 'nic', 'kor')]+['eg-kregi', 'eg-krazki']; [O.B[i].update(zewn=1) for i in EG]; WSZ += EG; P0.update(bez(*EG)); O.widok['zostan'] = [*dict.fromkeys(WSZ)]; O.widok['tlo'].update(bez(*EG)); O.widok['glebokosc'][1]['tlo'].update(bez(*EG))
q_ = {x['id']: x for x in O.S if x.get('cz') is None}; dod = lambda pl, *kk: q_[slug(pl)]['bryly'].extend(b for k in kk for b in PL_[k])
[O.pola_ciecia.pop(slug(x), None) for x in PLK.values()]; dod('część szyjna rdzenia kręgowego', 'c1', 'c2'); dod('część piersiowa rdzenia kręgowego', 'c3', 'th'); dod('część lędźwiowa rdzenia kręgowego', 'l'); dod('część krzyżowa rdzenia kręgowego', 's', 'k'); dod('zgrubienie szyjne', 'c2', 'c3'); dod('zgrubienie lędźwiowe', 'l', 's'); dod('stożek rdzeniowy', 'k')
O._nazwa('krzywizna szyjna rdzenia kręgowego', ['eg-c-c1', 'eg-c-c2', 'eg-c-c3'], poziom=4); O._nazwa('krzywizna piersiowa rdzenia kręgowego', ['eg-c-th'], poziom=4)
def strzalkowe():
    Q = np.load(Path(__file__).parent/'bryly/rdzen_strzalkowy.npz'); ks = tuple(int(x) for x in Q['ks']); return ks, Q
ks, Q = strzalkowe(); plaster(O, 's-neuromery-a-kregi', Q['p0'], (0, 1, 0), (0, 0, 1), np.asarray(Image.open(io.BytesIO(Q['zdj'].tobytes())), 'f4')/255, {'_'+str(n): np.unpackbits(Q[f'm{i}'])[:ks[0]*ks[1]].reshape(ks).astype(bool) for i, n in enumerate(Q['nazwy'])}, float(Q['px']), normalna=(1, 0, 0))
O.dodaj_widok('s-rdzen-w-calosci', 'cały rdzeń', az=0, el=3, cel=(-24, -50, 1242), szer=430, wys=560, gleb=False, tlo={**P0, **tak(*EG)}, tel=dict(cel=(-24, -50, 1235), szer=320, wys=560), pion=dict(cel=(-24, -50, 1235), szer=340, wys=520))
kd = lambda c, sz, w, ts, tw: dict(cel=c, szer=sz, wys=w, tel=dict(cel=c, szer=ts, wys=tw), pion=dict(cel=c, szer=ts*1.25, wys=tw))
MALE = {'nr-segmenty': 'pelny', 'nr-kregi': 'pelny', 'nr-segmenty-d': 'brak', 'nr-kregi-d': 'brak'}
# płaszczyzna cięcia stoi za numerami segmentów (x = .9): silnik liczy kropki podpisów tylko po stronie, której nie tnie, więc przy d=.6 wybrane „neuromery” zostawały bez podpisu; wszystko, co tu widać, jest całe albo przycięte zawczasu
O.dodaj_widok('s-neuromery-a-kregi', 'segmenty a kręgi', scisle=1, podpisy=['rdzeń przedłużony', 'zgrubienie szyjne', 'zgrubienie lędźwiowe', 'stożek rdzeniowy', 'nić końcowa', 'ogon koński', 'nerwy lędźwiowe', 'nerwy krzyżowe', 'korzeń brzuszny', 'korzeń grzbietowy', 'nić opony twardej', 'rdzeń kręgowy'], az=86, el=3, cel=(0, -50, 1246), szer=420, wys=520, ciecie=dict(n=[1, 0, 0], d=-1.8), plyta=1, gleb='caly', kadry={'caly': dict(**kd((0, -38, 1244), 420, 500, 196, 500), az=86, el=3), 'szyja': dict(**kd((0, -58, 1404), 250, 160, 92, 160), az=86, el=3, tlo=MALE), 'dol': dict(**kd((0, -52, 1094), 250, 160, 104, 168), az=86, el=3, tlo=MALE), 'korz': dict(kd((0, -52, 1060), 330, 220, 140, 230), az=80, el=3, tlo={**tak(*KORZ), **bez('nr-segmenty', 'nr-segmenty-d', 'nr-kregi-d'), 'nr-kregi': 'pelny'})}, tlo={**P0, **tak(*rd(SEGM), 'rd-opuszka', 'nk-gora', *POL, 'nr-segmenty-d', 'nr-kregi-d')}, barwy={'rd-'+p.lower(): '#E2BFA6' for p in SEGM[1::2]})
O.dodaj_widok('s-rdzen-powierzchnia', 'powierzchnia, od tyłu', az=198, el=31, cel=(0, -67, 1407), szer=74, wys=47, gleb=False, ciecie=ciecie(1427.4), plyta=1, tlo={**P0, **tak(*ODC)}, tel=dict(cel=(0, -67, 1404), szer=38, wys=54), pion=dict(cel=(0, -67, 1404), szer=48, wys=56))
O.dodaj_widok('od-przodu', 'powierzchnia, od przodu', az=-16, el=27, cel=(0, -67, 1406), szer=74, wys=47, gleb=False, ciecie=ciecie(1427.4), plyta=1, tlo={**P0, **tak(*ODC)}, podpisy=['szczelina pośrodkowa przednia rdzenia kręgowego', 'sznur przedni', 'pole korzeniowe przednie', 'sznur boczny', 'korzeń brzuszny', 'zwój rdzeniowy', 'korzeń grzbietowy', 'pień nerwu rdzeniowego', 'nici korzeniowe'], tel=dict(cel=(0, -67, 1404), szer=38, wys=54), pion=dict(cel=(0, -67, 1404), szer=48, wys=56))
O.dodaj_widok('stozek', 'stożek i ogon koński', az=190, el=6, cel=(0, -58, 968), szer=320, wys=212, gleb=False, tlo={**P0, **tak(*CALY, *OKNO)}, podpisy=['stożek rdzeniowy', 'ogon koński', 'nić końcowa', 'nić opony twardej', 'zwój rdzeniowy', 'nerwy lędźwiowe', 'nerwy krzyżowe', 'część krzyżowa rdzenia kręgowego'], tel=dict(cel=(0, -58, 985), szer=120, wys=220), pion=dict(cel=(0, -58, 985), szer=150, wys=220))
[O.B[i].update(cale=1) for i in (*CALY, 'nr-segmenty', 'nr-kregi', 'nr-segmenty-d', 'nr-kregi-d')]
O._znajdz('kregi')['poziom'] = 2                                                    # tło bez podpisu: ma być widać także z daleka (widok 31 par w o-tulow)
if __name__ == '__main__': zapisz_r(O)
