"""Region „watroba” → pok/watroba.json + cialo/wyjscie/pok-watroba.json (narządy, części, więzadła) i pok-watroba-2.json (drobiazgi i modele powiększone).
  python3 pok_src/watroba.py [--od-nowa] [1] … [6]     – liczy to, czego nie ma w cache/pok_wt_{1…6}.pkl (1 = wątroba, 2 = drogi żółciowe, 3 = trzustka, modele; 4 = drobne struktury z książki, zawsze po zmianie 1–3; 5 = śledziona; 6 = żyła wrotna i zespolenia); ok. 3 min od nowa, lepiej po jednym
Drzewo: pok_src/watroba_drzewo.py → pok_dane/watroba.json. Potem: python3 lib/pok.py sklej && python3 lib/pok.py sprawdz watroba"""
import sys, os, pickle, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); t0 = time.time(); PK_ = lambda n: f'{T3}/cache/pok_wt_{n}.pkl'
ar = sys.argv[1:]; licz_ = {int(a) for a in ar if a.isdigit()} | ({1, 2, 3, 4, 5, 6} if '--od-nowa' in ar else set()) | {n for n in (1, 2, 3, 4, 5, 6) if not os.path.exists(PK_(n))}
if 1 in licz_: import wt_watroba; pickle.dump(wt_watroba.licz(), open(PK_(1), 'wb'))
W1 = pickle.load(open(PK_(1), 'rb')); INF = W1[3]
if 2 in licz_: import wt_zolc; pickle.dump(wt_zolc.licz_zolc(INF), open(PK_(2), 'wb'))
if 3 in licz_: import wt_trzustka; pickle.dump(wt_trzustka.licz_trz(), open(PK_(3), 'wb'))
W2, W3 = pickle.load(open(PK_(2), 'rb')), pickle.load(open(PK_(3), 'rb'))
if 4 in licz_ or licz_ & {1, 2, 3}: import wt_bochenek; pickle.dump(wt_bochenek.licz_bo(W1, W2, W3), open(PK_(4), 'wb'))
if 5 in licz_: import wt_sledziona; pickle.dump(wt_sledziona.licz_sl(), open(PK_(5), 'wb'))
if 6 in licz_: import wt_wrotny; pickle.dump(wt_wrotny.licz_wr(), open(PK_(6), 'wb'))
W4, W5, W6 = (pickle.load(open(PK_(n), 'rb')) for n in (4, 5, 6)); print('policzone', round(time.time()-t0), 's')
import numpy as np, json; from nar_p import *
R = Region('watroba'); B = {**W1[0], **W2[0], **W3[0], **W4[0], **W5[0], **W6[0]}; TT = {}
def _w(n): TT[n['id']] = n; [_w(c) for c in n.get('c', [])]
[_w(n) for n in json.load(open(T3+'/pok_dane/watroba.json'))['drzewo']]
def rodzina(i): return [i]+[x for c in TT[i].get('c', []) for x in rodzina(c['id'])]
# ——— sceny: co schować albo zeszklić, żeby było widać wybraną część; kadr = 1,7 × rozmiar bryły
UK = {}      # id → {pole sceny}
DOL = ['p-pecherzyk-zolciowy', 'p-z-przewod-pecherzykowy', 'p-z-przewod-watrobowy', 'p-z-przewod-zolciowy']; WIEZ = rodzina('p-w-wiezadla')
for i in ('p-w-dol-pecherzyka', 'p-w-doly-strzalkowe-prawe', 'p-w-bez-otrzewnej', 'p-w-powierzchnia-dolna', 'p-w-plat-czworoboczny'): UK[i] = dict(ukryj=['p-pecherzyk-zolciowy'])
for i in ('p-w-powierzchnia-gorna', 'p-w-powierzchnia-dolna', 'p-w-powierzchnia-tylna', 'p-w-bez-otrzewnej', 'p-w-platy', 'p-w-plat-prawy', 'p-w-plat-lewy', 'p-w-wyciski', 'p-w-wycisk-sercowy', 'p-w-brzegi', 'p-w-brzeg-przedni', 'p-w-brzeg-tylny'): UK.setdefault(i, {}); UK[i]['ukryj'] = UK[i].get('ukryj', [])+['p-w-wiezadlo-sierpowate', 'p-w-wiezadlo-wiencowe']
for i in ('p-w-powierzchnia-gorna', 'p-w-powierzchnia-dolna', 'p-w-powierzchnia-tylna', 'p-w-bez-otrzewnej', 'p-w-torebka-glissona'): UK.setdefault(i, {}); UK[i]['ukryj'] = UK[i].get('ukryj', [])+[x for x in ('p-w-naczynia-wewnatrz', 'p-w-torebka-glissona', 'p-w-bez-otrzewnej', 'p-w-powierzchnia-tylna') if x != i and not (i == 'p-w-bez-otrzewnej' and x == 'p-w-powierzchnia-tylna')]
UK['p-w-wiezadlo-przewodu-zylnego'] = dict(ukryj=['p-watroba', 'p-w-przyczep-sieci'], pokaz=['watroba-szklo', 'p-w-wiezadlo-oble'], mm=190, widok=[24, -10])
MOD_P = ['p-pz-sluzowka', 'p-pz-miesniowka', 'p-pz-surowicza', 'p-pz-fald-szyjki', 'koniec-szyjki']; WYB_ = ['wybor-sluzowka', 'wybor-miesniowka', 'wybor-surowicza']; ZR = [x for x in rodzina('p-zr-zrazik')]; MI = ['p-t-pecherzyki', 'p-t-wstawki', 'p-t-wysepki']; WSPO = ['p-z-faldy-podluzne', 'p-z-gruczoly', 'rynienka-wspolnego']
SL_SC = {'p-s-surowicza': dict(pokaz=['p-s-torebka'], mm=150), 'p-s-torebka': dict(pokaz=['p-s-surowicza'], mm=150), 'p-s-korzen': dict(pokaz=['p-trzustka'], mm=150), 'p-s-kieszonka': dict(mm=150), 'p-s-wiezadlo-wieszadlowe': dict(mm=150)}
DROBNE = set(W4[0]) | set(WYB_) | (set(W5[0])-{'p-sledziona'}) | set(W6[0]) | set(WSPO) | set(MOD_P) | set(ZR) | set(MI) | {'p-z-zastawka', 'rynienka-przewodu', 'wneka-przewod', 'wneka-galaz-prawa', 'wneka-galaz-lewa', 'watroba-szklo', 'p-w-torebka-glissona', 'p-w-torebka-zraziki', 'p-w-plaszczyzna-podzialu', 'p-z-zwieracz-oddiego', 'p-t-zwieracz', 'p-w-bez-otrzewnej', 'p-w-przyczepek'}
for ob, o in B.items():
    P2 = R.paczka(2) if ob in DROBNE else R; w = o['v'].max(0)-o['v'].min(0); i = o['i']; mm = int(max(24, 1.75*max(w[2], np.hypot(w[0], w[1])))); mm = max(mm, 135 if i and i.startswith('p-s-') else 125 if i and i.startswith('p-w-') and o.get('lt') else 105 if i and i.startswith('p-t-') and o['p'] < 4 else 80 if i and i.startswith('p-pz') else 0); cel = o['tr'] or len(o['t'])
    if o.get('tlo'): P2.bryla(ob, 'S', o['v'], o['t'], o['bar'], n='', tlo=1, cel=cel, bl=o.get('bl', .3)); continue
    sc = {'mm': mm, **UK.get(i, {})}; bar = o['bar']; o['widok'] = UK.get(i, {}).get('widok') or o.get('widok')
    if ob in MOD_P+WYB_: sc.update(mm=112, widok=[-78, 6], pokaz=MOD_P, ukryj=['p-pecherzyk-zolciowy'])
    if ob in ZR: sc.update(mm=46, widok=[-14, 28], pokaz=[x for x in ZR if x in B], ukryj=['p-watroba'])
    if ob in MI: sc.update(mm=36, widok=[-8, 10], pokaz=MI, ukryj=['p-trzustka'])
    if ob in WSPO: sc.update(mm=34, widok=[-20, 4], pokaz=WSPO, ukryj=['p-z-przewod-zolciowy', 'p-t-przewod-dodatkowy'], szklo=['p-trzustka'])
    if ob in SL_SC: sc.update(SL_SC[ob])
    if ob in ('p-t-zwieracz', 'p-z-zwieracz-oddiego'): sc.update(mm=66, widok=[14, 10], pokaz=['p-t-zwieracz', 'p-z-zwieracz-oddiego', 'dwun-otw-miesnie', 'dwun-otw-sluzowka'], szklo=['p-trzustka'], ukryj=['p-dwunastnica', 'p-t-glowa', 'p-t-doplywy', 'p-t-blaszka-treitza', 'p-watroba', 'p-okreznica-poprzeczna', 'p-okreznica-wstepujaca', 'p-jelito-czcze', 'p-jelito-krete', 'p-zoladek', 'p-pecherzyk-zolciowy']); o['sw'] = 1      # na tle otwartej dwunastnicy z brodawką
    if ob == 'p-z-cz-naddwunastnicza': o['widok'] = [-62, 22]
    if ob.startswith('p-z-cz-') or ob == 'p-z-uchylek-vatera': sc.update(mm=max(mm, 96), **(dict(pokaz=['p-dwunastnica'], szklo=['p-trzustka']) if ob == 'p-z-cz-zadwunastnicza' else dict(pokaz=['p-dwunastnica'], ukryj=['p-pecherzyk-zolciowy'], szklo=['p-trzustka']) if 'nadd' in ob else dict(szklo=['p-trzustka', 'p-dwunastnica'])), ); sc['ukryj'] = sc.get('ukryj', [])+['p-z-faldy-podluzne', 'p-z-gruczoly', 'p-t-doplywy', 'p-t-blaszka-treitza']
    if ob in ('p-z-uchylek-vatera', 'p-z-cz-srodscienna'): sc.update(mm=60, widok=[14, 10], pokaz=['dwun-otw-miesnie', 'dwun-otw-sluzowka'], szklo=['p-trzustka'], ukryj=['p-dwunastnica', 'p-z-zwieracz-oddiego', 'p-t-zwieracz', 'p-z-faldy-podluzne', 'p-z-gruczoly', 'p-t-glowa', 'p-t-doplywy', 'p-t-blaszka-treitza', 'p-watroba', 'p-okreznica-poprzeczna', 'p-okreznica-wstepujaca', 'p-jelito-czcze', 'p-jelito-krete', 'p-zoladek', 'p-pecherzyk-zolciowy'])      # w ścianie otwartej dwunastnicy
    if ob.startswith('p-t-') and ob not in ('p-t-zwieracz', 'p-t-blaszka-treitza') and ob not in MI: sc['ukryj'] = sc.get('ukryj', [])+['p-t-blaszka-treitza', 'p-t-doplywy']
    if ob in ('p-w-plat-prawy', 'p-w-plat-lewy'): o['v'] = o['v']+normalne(o['v'], o['t'])*.9      # nad guzkami powierzchni: narząd nie przebija przez podświetlenie
    if ob == 'p-s-torebka': bar = 'oplucna'; o['sw'] = 1
    if ob in ('p-t-glowa-przod', 'p-t-glowa-tyl'): sc.update(mm=130)
    if ob == 'p-t-rynienka': sc.update(mm=90)
    if ob.startswith('p-w-zw-'): sc.update(mm=130, szklo=['p-watroba', 'p-trzustka'], ukryj=['p-pecherzyk-zolciowy'], pokaz=['pien-wrotnej'])
    if ob == 'p-pz-fald-szyjki': sc.update(mm=48)
    if ob == 'p-w-wiezadlo-zyly-glownej': sc.update(mm=190)
    if ob == 'p-z-zastawka': sc.update(mm=26, pokaz=['p-z-zastawka', 'rynienka-przewodu'], ukryj=['p-z-przewod-pecherzykowy'])
    if ob == 'p-w-wneka': sc.update(pokaz=['wneka-przewod', 'wneka-galaz-prawa', 'wneka-galaz-lewa'], ukryj=['p-pecherzyk-zolciowy', 'p-z-przewod-pecherzykowy', 'p-z-przewod-zolciowy'], mm=105)
    if ob == 'p-w-torebka-glissona': sc.update(pokaz=['p-w-torebka-zraziki'])
    if ob == 'p-w-plaszczyzna-podzialu': sc.update(mm=260, **(dict(szklo=['p-watroba']) if 'scS' in open(T3+'/silnik/atlas3d_src/pok.js').read() else dict(ukryj=['p-watroba'], pokaz=['watroba-szklo'])))
    P2.bryla(ob, 'S', o['v'], o['t'], bar, n=TT[i]['n'], cel=cel, w=i, p=o['p'], lt=o['lt'], **({'sw': o['sw']} if o.get('sw') else {}), **({'sc': sc} if ob == i or (i not in B and not ob.startswith(('wneka-', 'wybor-', 'pien-', 'zyla-', 'koniec-'))) else {}), bl=o.get('bl', .35), **({'widok': o['widok']} if o.get('widok') else {}))
_SL = Pw(B['p-sledziona']['v'], B['p-sledziona']['t'])
for l in W5[1]:
    if l['i'] == 'p-s-brzeg-dolny':      # linia dokładnie na brzegu narządu
        for _ in range(3): q_, _, n_ = _SL.naj(np.asarray(l['P'], float)); q_ = q_+n_*.5; q_[1:-1] = (q_[:-2]+2*q_[1:-1]+q_[2:])/4; l['P'] = q_
        q_, _, n_ = _SL.naj(l['P']); l['P'] = q_+n_*.45
for l in W1[1]+W2[2]+W3[2]+W4[2]+W5[2]+W6[2]: R.linia(l['i'], 'S', l['P'], l['r'], **{k: l[k] for k in ('p', 'widok') if k in l}, sc={'mm': int(max(40, 1.5*np.linalg.norm(l['P'].max(0)-l['P'].min(0)))), **UK.get(l['i'], {})})
# ——— rury: przewody (bar) i naczynia (kol); `od` = [nr w swojej liście, ułamek] → numer w pliku
SZKLO = 'scS' in open(T3+'/silnik/atlas3d_src/pok.js').read(); SZ = dict(szklo=['p-watroba']) if SZKLO else dict(ukryj=['p-watroba'], pokaz=['watroba-szklo'])      # szklisty narząd-rodzic (prośba do SILNIK-P z 11:33)
WN_ = dict(mm=125, widok=(UK.get('p-w-wneka', {}).get('widok') or B['p-w-wneka'].get('widok') or [172, -44]), pokaz=['p-watroba', 'wneka-przewod', 'wneka-galaz-prawa', 'wneka-galaz-lewa'], ukryj=['p-pecherzyk-zolciowy', 'p-z-wewnatrzwatrobowe', 'p-dwunastnica', 'p-zoladek'])      # drogi żółciowe we wnęce, na tle wątroby
SC_R = {'p-w-zyly-wrotne-dodatkowe': dict(mm=260), 'p-w-zz-zoladkowo-watrobowe': dict(mm=120), 'p-w-zz-przeponowe': dict(mm=220), 'p-w-zz-pecherzykowe': dict(mm=120, **SZ), 'p-w-zyla-burowa': dict(mm=200, pokaz=['p-w-wiezadlo-oble']), 'p-w-naczynia-zbaczajace': dict(mm=60, pokaz=['p-w-przyczepek']), 'p-z-wewnatrzwatrobowe': dict(mm=230, **SZ), 'p-w-zyla-wrotna': dict(mm=120), 'p-w-tetnica-watrobowa': dict(mm=90), 'p-w-zyly-przypepkowe': dict(mm=230, pokaz=['p-w-wiezadlo-sierpowate', 'p-w-wiezadlo-oble']), 'p-pz-tetnica': dict(mm=110), 'p-w-rozg-wrotnej': dict(mm=230, **SZ), 'p-w-rozg-tetnicy': dict(mm=230, **SZ), 'p-w-zyly-watrobowe': dict(mm=230, **SZ), 'p-t-doplywy': dict(mm=170), 'p-z-przewod-zolciowy': dict(mm=120), 'p-z-przewod-watrobowy': WN_, 'p-z-przewod-pecherzykowy': dict(mm=60), 'p-z-galaz-prawa': WN_, 'p-z-galaz-lewa': WN_, 'p-t-przewod-trzustkowy': dict(mm=170), 'p-t-przewod-dodatkowy': dict(mm=105)}
SC_R.update({'p-w-zyla-wrotna': dict(mm=150, ukryj=['p-pecherzyk-zolciowy'], szklo=['p-watroba', 'p-trzustka']), 'p-w-tetnica-watrobowa': dict(mm=95, ukryj=['p-pecherzyk-zolciowy'], szklo=['p-watroba', 'p-trzustka']), 'p-w-kz-krezkowa-gorna': dict(mm=200, szklo=['p-watroba', 'p-trzustka']), 'p-w-kz-sledzionowa': dict(mm=200, szklo=['p-watroba', 'p-trzustka'], pokaz=['p-sledziona']), 'p-w-kz-krezkowa-dolna': dict(mm=230, szklo=['p-watroba', 'p-trzustka']),
    'p-w-zz-zoladkowo-watrobowe': dict(mm=130, pokaz=['p-zoladek'], szklo=['p-watroba'], ukryj=['p-w-zyla-burowa']), 'p-w-zz-przeponowe': dict(mm=250, pokaz=['p-watroba', 'p-w-wiezadlo-sierpowate'], ukryj=['p-w-zyla-burowa']), 'p-w-zz-pecherzykowe': dict(mm=130, pokaz=['p-pecherzyk-zolciowy'], szklo=['p-watroba'], ukryj=['p-w-zyla-burowa']),
    'p-w-zesp-przelykowe': dict(mm=170, szklo=['p-watroba', 'p-zoladek']), 'p-w-zesp-odbytnicze': dict(mm=150), 'p-w-zesp-pepkowe': dict(mm=260, szklo=['p-watroba'], pokaz=['p-w-wiezadlo-oble'], ukryj=['p-w-glowa-meduzy']), 'p-w-glowa-meduzy': dict(mm=230, ukryj=['p-w-zesp-pepkowe']), 'p-w-zesp-zaotrzewnowe': dict(mm=250, pokaz=['p-okreznica-wstepujaca', 'p-okreznica-zstepujaca', 'p-jelito-slepe', 'p-dwunastnica'], ukryj=['p-w-zesp-pepkowe', 'p-w-glowa-meduzy'])})
for E in (W2[1], W3[1], W4[1], W5[1], W6[1]):
    q = R.P[0]; mapa = {}
    for n, e in enumerate(E):
        od = e['od']; k = {x: e[x] for x in ('p', 'lt', 'widok', 'bar', 'kol') if e.get(x) is not None}; s_ = SC_R.get(e['i']) or (dict(mm=46, widok=[-14, 28], pokaz=[x for x in ZR if x in B], ukryj=['p-watroba']) if e['i'] in ZR else None); mapa[n] = len(q.e)
        q.linia(e['i'], 'S', e['P'], e['r'], **{x: y for x, y in k.items() if x != 'kol'}, **({'sc': s_} if s_ else {})); c = q.e[-1]; c.pop('l', None); c.update({'kol': k['kol']} if 'kol' in k else {}); c.update({'bar': 'zyla-wrotna'} if e['i'].startswith('p-w-zz-') or e['i'] == 'p-w-zyla-burowa' else {}); c['od'] = [mapa[od[0]], od[1]] if isinstance(od, list) else od
for p in W1[2]+W2[3]+W3[3]+W4[3]+W5[3]+W6[3]: R.punkt(p['i'], 'S', p['x'], n=p.get('n'), r=p.get('r'), **{k: p[k] for k in ('p', 'lt', 'widok') if k in p}, sc=dict(mm=230 if 'punkt' in p['i'] else 110))
ZW = ['p-w-zz-zoladkowo-watrobowe', 'p-w-zz-przeponowe', 'p-w-zz-pecherzykowe', 'p-w-zyla-burowa']
# ——— sceny pozycji zbiorczych
POWP = ['p-w-powierzchnia-gorna', 'p-w-powierzchnia-dolna', 'p-w-powierzchnia-tylna', 'p-w-bez-otrzewnej', 'p-w-torebka-glissona', 'p-w-przyczep-sieci']
bez = lambda i, *z: [x for x in rodzina(i) if x not in z and x != i]
R.scena('p-watroba', widok=[-8, 8], mm=330, pokaz=['p-w-wiezadlo-oble', 'p-w-wiezadlo-sierpowate'], ukryj=bez('p-watroba', 'p-w-wiezadlo-oble', 'p-w-wiezadlo-sierpowate', 'p-w-brzeg-przedni', 'p-w-plat-prawy', 'p-w-plat-lewy', 'p-w-wciecie-pepkowe', 'p-w-wciecie-pecherzyka'))
R.scena('p-w-litera-h', widok=[176, -44], mm=250, ukryj=DOL+WIEZ); R.scena('p-w-dol-strzalkowy-lewy', widok=[150, -52], mm=170, ukryj=DOL+['p-w-wiezadlo-sierpowate'], pokaz=['zyla-glowna-tlo', 'zyla-watrobowa-lewa']); R.scena('p-w-doly-strzalkowe-prawe', widok=[-150, -50], mm=200, ukryj=DOL+WIEZ)
R.scena('p-w-wyciski', widok=[4, -58], mm=300, ukryj=DOL+WIEZ+['p-w-wycisk-nadnerczowy']); R.scena('p-w-platy', widok=[-6, -52], mm=300, ukryj=DOL+WIEZ); R.scena('p-w-brzegi', widok=[-6, 6], mm=300, ukryj=WIEZ)
R.scena('p-w-rzut', widok=[-40, 4], mm=330); R.scena('p-w-zyly-wrotne-dodatkowe', widok=[34, -4], mm=270, **SZ); R.scena('p-w-wiezadla', widok=[24, 26], mm=330, ukryj=['p-w-przyczep-sieci', 'p-w-zyly-przypepkowe', 'p-w-wiezadlo-przewodu-zylnego']); R.scena('p-w-wiezadlo-wiencowe', widok=[176, 20], mm=270, pokaz=['p-w-wiezadlo-wiencowe', 'p-w-wiezadlo-watrobno-przeponowe', 'p-w-wiezadlo-watrobno-nerkowe', 'p-w-wiezadlo-trojkatne-prawe', 'p-w-wiezadlo-trojkatne-lewe'], ukryj=['p-w-przyczep-sieci'])
R.scena('p-w-naczynia-wewnatrz', widok=[-8, 8], mm=280, pokaz=['watroba-szklo'], ukryj=['p-watroba', 'p-w-plaszczyzna-podzialu', 'p-w-zyly-wrotne-dodatkowe']+ZW+POWP[:4])
R.scena('p-drogi-zolciowe', widok=[-14, 6], mm=230, ukryj=['p-z-zastawka', 'p-pz-tetnica', 'p-pz-kat', 'p-pz-punkt']+MOD_P); R.scena('p-pecherzyk-zolciowy', widok=[-24, -14], mm=150, ukryj=MOD_P+['p-pz-kat', 'p-pz-punkt', 'p-pz-wypuklenie'])
R.scena('p-pz-sciana', widok=[-78, 6], mm=112, pokaz=MOD_P, ukryj=['p-pecherzyk-zolciowy', 'p-pz-sluzowka', 'p-pz-miesniowka', 'p-pz-surowicza']); R.scena('p-zr-zrazik', widok=[-14, 28], mm=48, pokaz=[x for x in ZR if x in B], ukryj=['p-watroba']+POWP)
R.scena('p-t-miazsz', widok=[-8, 10], mm=36, pokaz=MI, ukryj=['p-trzustka']); R.scena('p-t-przewody', widok=[-4, 8], mm=180, szklo=['p-trzustka']); R.scena('p-trzustka', widok=[-6, 8], mm=230, ukryj=bez('p-trzustka', 'p-t-glowa', 'p-t-szyjka', 'p-t-trzon', 'p-t-ogon', 'p-t-wyrostek-haczykowaty', 'p-t-guz-sieciowy'))
R.scena('p-sledziona', widok=[-46, 8], mm=190, ukryj=bez('p-sledziona', 'p-s-wneka', 'p-s-koniec-tylny', 'p-s-koniec-przedni', 'p-s-wreby')); R.scena('p-w-uklad-wrotny', widok=[8, 8], mm=300, szklo=['p-watroba', 'p-trzustka', 'p-sledziona'], ukryj=['p-w-glowa-meduzy']); R.scena('p-w-korzenie-wrotnej', widok=[4, 8], mm=260, szklo=['p-watroba', 'p-trzustka']); R.scena('p-w-zespolenia', widok=[18, 6], mm=460, szklo=['p-watroba', 'p-zoladek'], ukryj=['p-w-glowa-meduzy'])
print('najcięższe:', *[f'{k} {min(o["tr"] or len(o["t"]), len(o["t"]))}' for k, o in sorted(B.items(), key=lambda a: -min(a[1]['tr'] or len(a[1]['t']), len(a[1]['t'])))[:16]], sep=' | '); R.zapisz(); print(round(time.time()-t0), 's')
