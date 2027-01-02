"""POK zeby 4/4: złożenie regionu → pok/zeby.json + cialo/wyjscie/pok-zeby.json (zęby, ślinianki) i pok-zeby-2.json (mleczne, części, modele w przekroju, kości z zębodołami, powięzie), pok/tor_zeby.json
  python3 pok_src/zb_zeby.py; python3 pok_src/zb_kosc.py; python3 pok_src/zb_slin.py (raz, razem ok. 90 s)  →  python3 pok_src/zeby.py (ok. 40 s)  →  python3 lib/pok.py sklej && python3 lib/pok.py sprawdz zeby
  drzewo: zeby_drzewo.py; podgląd w silniku: bash pok_src/podglad.sh zeby …"""
import sys, os, time, pickle, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zb_zeby import *; from nar_p import Region, rown; from skimage.measure import find_contours
t0 = time.time(); R = Region('zeby'); D2 = R.paczka(2); rd = lambda n: pickle.load(open(T3+f'/cache/pok_zb_{n}.pkl', 'rb')); D, KO, PR, SL = rd('zeby'), rd('kosc'), rd('przekroj'), rd('slin'); RY = np.random.default_rng(5)
ID = {}
for l, g in (('g', 'gorny'), ('d', 'dolny')): ID.update({l+'i1': f'p-zb-siekacz-{g}-przysrodkowy', l+'i2': f'p-zb-siekacz-{g}-boczny', l+'c': f'p-zb-kiel-{g}', l+'p1': f'p-zb-przedtrzonowy-{g}-1', l+'p2': f'p-zb-przedtrzonowy-{g}-2', l+'m1': f'p-zb-trzonowy-{g}-1', l+'m2': f'p-zb-trzonowy-{g}-2', l+'m3': f'p-zb-trzonowy-{g}-3', 'm'+l+'i1': f'p-zb-ml-siekacz-{g}-przysrodkowy', 'm'+l+'i2': f'p-zb-ml-siekacz-{g}-boczny', 'm'+l+'c': f'p-zb-ml-kiel-{g}', 'm'+l+'d1': f'p-zb-ml-trzonowy-{g}-1', 'm'+l+'d2': f'p-zb-ml-trzonowy-{g}-2'})
ST = [l+n for l in 'gd' for n in NZ]; MLE = [k for k in ID if k[0] == 'm']; U = lambda *k: [ID[x] for x in k]; GOR = U(*[k for k in ST if k[0] == 'g']); DOL = U(*[k for k in ST if k[0] == 'd']); OB = lambda ks: [ID[k]+x for k in ks for x in ('-korona', '-korzen')]
USTA = ['p-dziaslo-gorne', 'p-dziaslo-dolne', 'p-jezyk', 'p-podniebienie-twarde', 'p-podniebienie-miekkie', 'p-gardlo']; CIALO = ['zuchwa', 'szczeka', 'kosc-podniebienna', 'zwacz', 'policzkowy', 'dziasla', 'skrzydlowy']; SLI = ['p-sl-przyuszna', 'p-sl-przyuszna-dodatkowa', 'p-sl-podszczekowa', 'p-sl-podjezykowa', 'p-sl-przewod-przyuszniczy', 'p-sl-przewod-podszczekowy', 'p-sl-przewod-podj-wiekszy']
SAMO = GOR+DOL+USTA+CIALO+SLI          # scena modelu: wszystko dookoła schowane
def _ids(q): return [q['id']]+sum([_ids(c) for c in q.get('c', [])], [])
DRZ = json.load(open(T3+'/pok_dane/zeby.json'))['wezly']; ZIDS = set(GOR+DOL); DROB = [i for i in _ids(DRZ[0]) if i not in ZIDS and i != 'p-zeby']          # wszystko poza samymi zębami stałymi (linie, punkty, łatki, modele, mleczne)
def zPokaz(sc):
    """scena części zęba: zęby, których nie ma w `ukryj`, pełne; pozostałe schowane"""
    u = set(sc.get('ukryj', [])); return sc if 'pokaz' in sc else dict(sc, pokaz=OB([k for k in ST if ID[k] not in u]))
def widok(n): n = np.asarray(n, float)/np.linalg.norm(n); return [round(float(np.degrees(np.arctan2(n[0], -n[1])))), round(float(np.degrees(np.arcsin(np.clip(n[2], -1, 1)))))]
# ——— zęby ———
BL_ = {}
for k in ST:
    m = k[1]; cg, ck = dict(i=(320, 170), c=(340, 200), p=(400, 210), m=(560, 340))[m]; b = D[k]['R'][1]; bm = b if m in 'ic' else b+D[k]['R'][0]*.25
    for x, bar, cel in (('k', 'szkliwo', cg), ('r', 'zab', ck)): v, t = D[k][x]; R.bryla(ID[k]+('-korona' if x == 'k' else '-korzen'), 'LP', v, t, bar, w=ID[k], cel=cel if (k, x) != ('gi1', 'k') else 480, bl=.25, l=LU, p=2, lt=0, widok=widok(bm), sc=dict(mm=46))
for k in MLE:
    m = k[2]; cg, ck = dict(i=(140, 64), c=(156, 72), d=(250, 150))[m]
    for x, bar, cel in (('k', 'mleczny', cg), ('r', 'mleczny-korzen', ck)): v, t = D[k][x]; D2.bryla(ID[k]+('-korona' if x == 'k' else '-korzen'), 'LP', v, t, bar, w=ID[k], cel=cel, bl=.12, l=LU, p=3, lt=1, widok=widok(D[k]['R'][1]), sc=dict(mm=46, ukryj=SAMO, pokaz=OB(MLE)))
R.scena('p-zeby', widok=[24, 4], mm=84, ukryj=USTA+DROB); R.scena('p-zb-uzebienie-stale', widok=[24, 4], mm=84, ukryj=USTA+DROB); R.scena('p-zb-uzebienie-mleczne', widok=[24, 6], mm=70, ukryj=SAMO+['p-zb-guzek-boczny'])
for i, w, mm in (('p-zb-siekacze', [0, 4], 50), ('p-zb-kly', [30, 4], 62), ('p-zb-przedtrzonowe', [60, 4], 64), ('p-zb-trzonowe', [78, 2], 66)): R.scena(i, widok=w, mm=mm, ukryj=USTA+DROB)
R.scena('p-zb-ml-trzonowe', widok=[60, 8], mm=56, ukryj=SAMO+['p-zb-guzek-boczny'], pokaz=OB(MLE)); R.scena('p-zb-madrosci', widok=[80, 2], mm=60, ukryj=USTA+DROB, pokaz=OB(ST))
# ——— łatki na koronach i korzeniach (współrzędne zęba: m, b, h) ———
KM = {}
def gest(k, x='k', dl=None):
    if (k, x) not in KM: v, t = D[k][x]; r = uprosc([(np.asarray(v, 'f8'), np.asarray(t, 'i8'), 7000 if x == 'k' else 3500, .03, .5)])[0]; KM[k, x] = zgrzej(np.asarray(r[0], 'f8'), np.asarray(r[1], 'i8'), 1e-4)
    return KM[k, x]
def lat(k, x, *F, d=.13):
    """część korony (x='k') lub korzenia ('r') zęba k, gdzie F(m, b, h, op) < 0 dla każdej F"""
    v, t = gest(k, x); n = normalne(v, t); q = lok(D[k], v); op = D[k]['op']; v2, t2 = tnij(v, t, *[(lambda F_: lambda P: F_(*lok(D[k], P).T, op))(F_) for F_ in F])
    if not len(t2): print('PUSTA ŁATKA', k); return np.zeros((0, 3)), np.zeros((0, 3), 'i8')
    return odsun(v2, t2, d), t2
def L_(id_, S_, bar='obszar', cel=200, st='L', bl=.12, **k):
    if 'sc' in k: k['sc'] = zPokaz(k['sc'])
    v, t = polacz_(*[s for s in S_ if len(s[1])]); D2.bryla(id_, st, v, t, bar, w=k.pop('w', None), cel=cel, bl=bl, lt=1, p=3, l=LU, **k)
KOTW = set()
def kotwica(id_, p, n=(1, 0, 0), st='S', r=.07, **k):
    """maleńki punkt, na którym staje podpis pozycji (bez niego silnik wybiera przypadkowy wierzchołek bryły)"""
    KOTW.add(id_); R.P[1].punkt(id_, st, p, n=n, r=r, p=3, **k)
def upr_(v, t, cel, bl=.12): r = uprosc([(np.asarray(v, 'f8'), np.asarray(t, 'i8'), cel, bl, .5)])[0]; return zgrzej(np.asarray(r[0], 'f8'), np.asarray(r[1], 'i8'), 1e-4)
def polacz_(*S):
    V, T, o = [], [], 0
    for v, t in S: V.append(v); T.append(t+o); o += len(v)
    return np.concatenate(V), np.concatenate(T)
Q = lambda m, op: (m-op['cm'])/op['MD']; W_ = lambda b, op: (b-op['cb'])/op['BL']
r3 = lambda m, b, op: (np.abs(Q(m, op))**2.6+np.abs(W_(b, op))**2.6)**(1/2.6)
zuc = lambda m, b, h, op: (np.maximum(r3(m, b, op)-.86, (.45*op['hk']-h)*.3) if op['W'] is not None else op['hk']-.9-h)
nzuc = lambda m, b, h, op: -zuc(m, b, h, op)+.015
FP = dict(zew=lambda m, b, h, op: np.abs(Q(m, op))*.92-W_(b, op)+.02, wew=lambda m, b, h, op: np.abs(Q(m, op))*.92+W_(b, op)+.02, prz=lambda m, b, h, op: np.abs(W_(b, op))*1.0-Q(m, op)*.92+.02, tyl=lambda m, b, h, op: np.abs(W_(b, op))*1.0+Q(m, op)*.92+.02)
prz_, bok_ = [l+n for l in 'gd' for n in NZ[:3]], [l+n for l in 'gd' for n in NZ[3:]]
sc_g, sc_d = dict(ukryj=USTA+DOL, mm=74), dict(ukryj=USTA+GOR, mm=74)
L_('p-zb-pow-zucia', [lat(k, 'k', zuc) for k in ST if k[0] == 'd'], cel=560, st='L', widok=[0, 66], sc=sc_d, ob='p-zb-pow-zucia-dolne')
L_('p-zb-pow-wargowa', [lat(k, 'k', FP['zew']) for k in prz_], bar='plat1', cel=440, widok=[24, 4], sc=dict(ukryj=USTA, mm=60)); L_('p-zb-pow-policzkowa', [lat(k, 'k', FP['zew'], nzuc) for k in bok_], bar='plat2', cel=520, widok=[66, 4], sc=dict(ukryj=USTA, mm=66))
L_('p-zb-pow-podniebienna', [lat(k, 'k', FP['wew'], nzuc) for k in ST if k[0] == 'g'], bar='plat3', cel=480, widok=[-30, -64], sc=sc_g); L_('p-zb-pow-jezykowa', [lat(k, 'k', FP['wew'], nzuc) for k in ST if k[0] == 'd'], bar='plat4', cel=480, widok=[-30, 62], sc=sc_d)
for i, F_, ks, bar in (('przednia', 'prz', bok_, 'plat3'), ('dalsza', 'tyl', bok_, 'plat4')): L_('p-zb-pow-'+i, [lat(k, 'k', FP[F_], nzuc) for k in ks if k[0] == 'd'], bar=bar, cel=300, widok=[62 if ks is prz_ else 40, 58], sc=dict(ukryj=USTA+GOR, mm=52))
# przyśrodkowa i boczna: na zębach pokazanych pojedynczo, bez sąsiadów, bo w szeregu powierzchnie styczne są schowane
for i, F_, bar, w_ in (('przysrodkowa', 'prz', 'plat1', [-46, 2]), ('boczna', 'tyl', 'plat2', [92, 2])): L_('p-zb-pow-'+i, [lat(k, 'k', FP[F_]) for k in ('gi2', 'dc')], bar=bar, cel=220, widok=w_, sc=dict(ukryj=USTA+CIALO+[ID[k] for k in ST if k not in ('gi2', 'dc')], mm=46))
DL_ = [k for k in ST if k[0] == 'd']; R.scena('p-zb-powierzchnie', widok=[40, 8], mm=78, ukryj=USTA+['p-zb-pow-zucia', 'p-zb-cecha-krzywizny', 'p-zb-cecha-korzenia', 'p-zb-cecha-kata', 'p-zb-krawedz-sieczna', 'p-zb-rowki-korzenia'], pokaz=OB(ST)); R.scena('p-zb-pow-zewnetrzna', widok=[36, 4], mm=80, ukryj=USTA, pokaz=OB(ST)); R.scena('p-zb-pow-wewnetrzna', widok=[-56, 40], mm=78, ukryj=USTA, pokaz=OB(ST)); R.scena('p-zb-pow-styczne', widok=[44, 62], mm=64, ukryj=USTA+GOR, pokaz=OB(DL_))
def na(k, P, x='k', nad=.12): v, t = gest(k, x); return Pw(v, t).linia(swiat(D[k], P), .5, nad)
def pt(k, p, x='k'): v, t = gest(k, x); q, _, n = Pw(v, t).naj(swiat(D[k], np.array([p]))); return q[0], n[0]
# siekacze
_li, _pu = R.P[1].linia, R.P[1].punkt
def _z(F):
    def G(*a, **k):
        if 'sc' in k and not str(a[0]).startswith('p-sl'): k['sc'] = zPokaz(k['sc'])
        return F(*a, **k)
    return G
R.P[1].linia, R.P[1].punkt = _z(_li), _z(_pu); E2 = R.P[1]
for k in ('gi1', 'gi2'):
    op = D[k]['op']; v = lok(D[k], gest(k)[0]); P = [v[np.argmax(v[:, 2]-9*np.maximum(abs(v[:, 0]-op['cm']-u*op['MD'])-.35, 0))] for u in np.linspace(-.72, .72, 9)]; P = np.array(P); P[:, 1] = gf1(P[:, 1], 1.5, mode='nearest'); P[:, 2] = gf1(P[:, 2], .6, mode='nearest')+.1; D2_ = swiat(D[k], P); E2.linia('p-zb-krawedz-sieczna', 'LP', rowno(krzywa(D2_, .5), .5), .28, l=LU, p=3, widok=[14, 8], sc=dict(mm=46, ukryj=USTA))
oi = D['gi1']['op']; wi = widok(D['gi1']['R'][1])
# siekacz przyśrodkowy świeżo wyrznięty: trzy ząbki na brzegu siecznym i trzy listewki na powierzchni wargowej wyrzeźbione w koronie (łagodnie przewyższone)
_g1 = gest('gi1'); _v, _t = zagesc(*_g1, .42)[:2]; q_ = lok(D['gi1'], _v); qm = Q(q_[:, 0], oi); hh_ = q_[:, 2]/oi['hk']; zew_ = np.clip((W_(q_[:, 1], oi)-.05)*3, 0, 1)
rz_ = np.max([np.exp(-np.abs((qm-c)/.19)**2.4) for c in (-.4255, 0, .4255)], 0); q_[:, 1] += .42*(rz_-.25)*zew_*np.clip((hh_-.32)/.3, 0, 1)*np.clip((1.0-hh_)*6+.5, 0, 1); q_[:, 2] += 1.15*(rz_-.55)*np.clip((hh_-.80)/.17, 0, 1); ZABKI = (swiat(D['gi1'], q_), _t)
s_z = dict(mm=20, ukryj=USTA+DOL, pokaz=['zb-zabki-model']+[x for x in OB([k for k in ST if k[0] == 'g']) if x != ID['gi1']+'-korona']); KM['gi1', 'k'] = ZABKI
D2.bryla('zb-zabki-model', 'LP', *ZABKI, 'szkliwo', w='p-zb-zabki-sieczne', cel=640, bl=.02, lt=1, p=3, l=LU, widok=[8, 6], sc=s_z)
L_('p-zb-zabki-sieczne', [lat('gi1', 'k', lambda m, b, h, op, c=c: np.abs(Q(m, op)-c)-.135*np.clip((h/op['hk']-.42)/.3, 0, 1)**.5, lambda m, b, h, op: .1-W_(b, op)+.9*np.clip(h/op['hk']-.8, 0, 1), lambda m, b, h, op: .44*op['hk']-h) for c in (-.4255, 0, .4255)], cel=260, bl=.03, widok=[8, 6], sc=s_z); KM['gi1', 'k'] = _g1
os2 = D['gi2']['op']['os']; wj = widok(-D['gi2']['R'][1]); L_('p-zb-otwor-slepy-siekacza', [lat('gi2', 'k', lambda m, b, h, op: np.sqrt(((m-os2[0])/.75)**2+((h-os2[2])/.62)**2)-1, FP['wew'], d=.2)], bar='plat3', cel=90, bl=.03, st='LP', widok=[wj[0], min(wj[1], -34)], sc=dict(mm=24, ukryj=USTA+DOL))
# kły
for k in ('gc', 'dc'): op = D[k]['op']; mm0, _, hh0 = op['wz']; L_('p-zb-wierzcholek-kla', [lat(k, 'k', lambda m, b, h, op: op['hk']-2.3-h+.10*(m-op['wz'][0])**2)], cel=90, st='LP', widok=[34, 2], sc=dict(mm=34, ukryj=USTA), ob='p-zb-wierzcholek-'+k)
op = D['gc']['op']; m0 = op['wz'][0]
for sg in (1, -1): E2.linia('p-zb-grzebienie-kla', 'LP', na('gc', [[m0+.0*h, op['cb']+sg*5, h*op['hk']] for h in (.97, .85, .7, .55, .40, .30)]), .2, l=LU, p=3, widok=widok(D['gc']['R'][1]), sc=dict(mm=30, ukryj=USTA))
# guzki, listewki, bruzdy
def guz(k, j, r, x=1.): g = D[k]['op']['G'][j]; return lat(k, 'k', lambda m, b, h, op: np.hypot(m-g[0], (b-g[1])*x)-r, lambda m, b, h, op: g[2]-2.6-h)
P4 = ['gp1', 'gp2']; sp = dict(mm=34, ukryj=USTA+DOL)
P8 = P4+['dp1', 'dp2']
def polowa(k, j): op = D[k]['op']; a, b = op['G'][0], op['G'][1]; y = (a[1]+b[1])/2 if k != 'dp1' else b[1]*.55+a[1]*.45; sg = 1 if j == 0 else -1; hq = op['G'][j][2]; dh = 3.1 if not (k == 'dp1' and j) else 1.9; return lat(k, 'k', lambda m, b, h, op: (y-b)*sg+.12, lambda m, b, h, op: hq-dh-h+.10*(m-op['cm'])**2)
L_('p-zb-guzek-policzkowy', [polowa(k, 0) for k in P8], cel=300, bl=.08, widok=[58, -16], sc=dict(mm=38, ukryj=USTA)); L_('p-zb-guzek-jezykowy', [polowa(k, 1) for k in P8], bar='plat4', cel=300, bl=.08, widok=[-140, -8], sc=dict(mm=36, ukryj=USTA))
def pas(k, js, sz, dh=1.5): return [lat(k, 'k', lambda m, b, h, op, A=D[k]['op']['L'][j][0], B=D[k]['op']['L'][j][1]: np.hypot(m-A[0]-np.clip(((m-A[0])*(B-A)[0]+(b-A[1])*(B-A)[1])/((B-A)@(B-A)), 0, 1)*(B-A)[0], b-A[1]-np.clip(((m-A[0])*(B-A)[0]+(b-A[1])*(B-A)[1])/((B-A)@(B-A)), 0, 1)*(B-A)[1])-sz, lambda m, b, h, op, H0=D[k]['op']['L'][j][2]: H0-dh-h) for j in js]
L_('p-zb-listewki-brzezne', sum([pas(k, (0, 1), .62) for k in P4], []), cel=200, widok=[50, -62], sc=sp); L_('p-zb-listewka-skosna', pas('gm1', (2,), .72), cel=110, widok=[60, -62], sc=dict(mm=24, ukryj=USTA+DOL))
def dolina(k, pk, szer=.9, nad=.10):
    """linia dnem bruzdy: punkty (m, b) przyciągane w poprzek do najniższego miejsca powierzchni żucia"""
    op = D[k]['op']; S = pickle_pola[k]; W = op['W']; P = rowno(np.c_[np.array(pk, float), np.zeros(len(pk))], .3)[:, :2]; T_ = np.gradient(P, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None]; N_ = np.c_[-T_[:, 1], T_[:, 0]]; s = np.linspace(-szer, szer, 25); from scipy.ndimage import map_coordinates as mc
    X = P[:, None]+N_[:, None]*s[None, :, None]; H = mc(W, [((X[..., 0]-S[0][0])/S[1]).ravel(), ((X[..., 1]-S[0][1])/S[1]).ravel()], order=1, mode='nearest').reshape(X.shape[:2]); j = np.argmin(H+.10*np.abs(s)[None], 1); o = gf1(s[j], 1.6, mode='nearest'); o[0] = o[0] if len(pk) == 2 else o[0]; P = P+N_*o[:, None]; hq = np.minimum(mc(W, [(P[:, 0]-S[0][0])/S[1], (P[:, 1]-S[0][1])/S[1]], order=1, mode='nearest'), op['hk']); return na(k, np.c_[P, hq+.3], nad=nad)
pickle_pola = rd('pola')
def dol_(k, m, b, r=1.2): op = D[k]['op']; S = pickle_pola[k]; ax = [S[0][i]+np.arange(S[2][i])*S[1] for i in range(2)]; g = np.hypot(ax[0][:, None]-m, ax[1][None]-b); i, j = np.unravel_index(np.argmin(np.where(g < r, op['W'], 99)), g.shape); return ax[0][i], ax[1][j]
sr_ = lambda k, *j: tuple(np.mean([D[k]['op']['G'][q][:2] for q in j], 0))
for k in P4:
    op = D[k]['op']; a, b = [np.array(op['G'][j][:2]) for j in (0, 1)]; y = (a[1]+b[1])/2 if k != 'dp1' else b[1]*.55+a[1]*.45; u = .52*op['MD']; A, C = dol_(k, op['cm']+u, y), dol_(k, op['cm']-u, y); E2.linia('p-zb-bruzda-przedtrzonowca', 'L', dolina(k, [A, dol_(k, op['cm'], y, .8), C]), .16, l=LU, p=3, widok=[50, -62], sc=sp)
    for s_g, q in ((1, A), (-1, C)):
        for sb in (1, -1): E2.linia('p-zb-bruzda-przedtrzonowca', 'L', na(k, [[q[0], q[1], op['hk']-1.4], [q[0]+s_g*.45, q[1]+sb*.6, op['hk']-1.2], [q[0]+s_g*.6, q[1]+sb*1.2, op['hk']-1.]]), .13, l=LU, p=3)
op = D['gm1']['op']; G = op['G']; pc = dol_('gm1', *sr_('gm1', 0, 1, 2), 1.3); pp = dol_('gm1', op['cm']+.60*op['MD'], op['cb'], .9); pd = dol_('gm1', *sr_('gm1', 1, 3), 1.3); wy = np.array(sr_('gm1', 0, 1)); bz = (wy[0], op['cb']+.93*op['BL']); wl = np.array(sr_('gm1', 2, 3)); lz = (wl[0]-.3, op['cb']-.93*op['BL']); wH = dict(widok=[60, -64], sc=dict(mm=24, ukryj=USTA+DOL))
for q in ([pp, pc, tuple(wy), bz], [(pd[0]-.8, pd[1]+.5), pd, tuple(wl), lz], [pc, pd]): E2.linia('p-zb-bruzda-h', 'L', dolina('gm1', q), .19, l=LU, p=3, **wH)
L_('p-zb-guzek-carabellego', [lat('gm1', 'k', lambda m, b, h, op: np.sqrt(((m-op['car'][0])/2.0)**2+((b-op['car'][1])/1.5)**2+((h-op['car'][2])/1.9)**2)-1)], cel=140, st='LP', widok=[-50, -28], sc=dict(mm=28, ukryj=USTA+DOL))
op = D['dm2']['op']; pc = dol_('dm2', *sr_('dm2', 0, 1, 2, 3), 1.2); wy, wl = sr_('dm2', 0, 1), sr_('dm2', 2, 3); c, d, e = op['cm'], op['cb'], .93*op['BL']; wK = dict(widok=[60, 64], sc=dict(mm=24, ukryj=USTA+GOR))
for q in ([(wy[0], d+e), wy, pc, wl, (wl[0], d-e)], [dol_('dm2', c+.77*op['MD'], d, .5), dol_('dm2', *sr_('dm2', 0, 2), 1.2), pc, dol_('dm2', *sr_('dm2', 1, 3), 1.2), dol_('dm2', c-.70*op['MD'], d, .5)]): E2.linia('p-zb-bruzda-krzyzowa', 'L', dolina('dm2', q), .19, l=LU, p=3, **wK)
L_('p-zb-guzek-piaty', [guz('dm1', 2, 1.75)], cel=110, st='LP', widok=[70, 50], sc=dict(mm=26, ukryj=USTA+GOR)); q = dol_('dm1', D['dm1']['op']['cm']+.62*D['dm1']['op']['MD'], D['dm1']['op']['cb'], 1.); L_('p-zb-dolek-przedni', [lat('dm1', 'k', lambda m, b, h, op: np.hypot(m-q[0], b-q[1])-.95, lambda m, b, h, op: .4*op['hk']-h)], cel=60, st='LP', widok=[60, 58], sc=dict(mm=24, ukryj=USTA+GOR))
L_('p-zb-otwor-slepy-trzonowca', [lat(k, 'k', lambda m, b, h, op: np.sqrt(((m-op['sl'][0])/.72)**2+((h-op['sl'][1])/.8)**2)-1, FP['zew'], d=.2) for k in ('dm1', 'dm2')], bar='plat3', cel=150, bl=.03, st='LP', widok=widok(D['dm1']['R'][1]), sc=dict(mm=30, ukryj=USTA))
L_('p-zb-guzek-zebowy', [lat(k, 'k', lambda m, b, h, op: np.sqrt(((m-op['cm'])/(.44*op['MD']))**2+((h-.20*op['hk'])/(.16*op['hk']))**2)-1, FP['wew']) for k in ('gi1', 'gi2', 'gc', 'dc')], cel=240, widok=[168, -40], sc=dict(mm=52, ukryj=USTA+DOL))
L_('p-zb-guzek-boczny', [lat(k, 'k', lambda m, b, h, op: np.sqrt(((m-op['gb'][0])/1.9)**2+((h-op['gb'][2])/1.3)**2)-1, FP['zew']) for k in ('mgd1', 'mdd1', 'mdd2')], cel=180, st='LP', widok=[62, 4], sc=dict(mm=40, ukryj=SAMO, pokaz=OB(MLE)))
# korzenie
sk = lambda k: dict(widok=widok(D[k]['R'][1]), sc=dict(mm=34, ukryj=USTA))
L_('p-zb-korzen-policzkowy-przedni', [lat('gm1', 'r', lambda m, b, h, op: h+3.6, lambda m, b, h, op: -m-.2, lambda m, b, h, op: -b-.3)], bar='plat1', cel=150, **sk('gm1')); L_('p-zb-korzen-policzkowy-tylny', [lat('gm1', 'r', lambda m, b, h, op: h+3.6, lambda m, b, h, op: m+.2, lambda m, b, h, op: -b-.3)], bar='plat2', cel=150, **sk('gm1'))
L_('p-zb-korzen-podniebienny', [lat('gm1', 'r', lambda m, b, h, op: h+3.6, lambda m, b, h, op: b+.6)], bar='plat3', cel=170, widok=widok(-D['gm1']['R'][1]+[0, .5, 0]), sc=dict(mm=34, ukryj=USTA))
KN = [np.c_[PR['model']['_']['z']['o'][1]-K[:, 1], K[:, 2]-PR['model']['_']['z']['o'][2]] for K in PR['model']['_']['kan']]; KN = [K[np.argsort(K[:, 1])] for K in KN]; sr_k = lambda h: .5*(np.interp(h, KN[0][:, 1], KN[0][:, 0])+np.interp(h, KN[1][:, 1], KN[1][:, 0]))          # środek między korzeniami trzonowca dolnego
L_('p-zb-korzen-przedni', [lat('dm1', 'r', lambda m, b, h, op: h+3.2, lambda m, b, h, op: sr_k(h)-m+.15)], bar='plat1', cel=170, **sk('dm1')); L_('p-zb-korzen-tylny', [lat('dm1', 'r', lambda m, b, h, op: h+3.2, lambda m, b, h, op: m-sr_k(h)+.15)], bar='plat2', cel=170, **sk('dm1'))
for k in ('gi1', 'gc', 'dp1', 'dp2', 'dc'):
    v, t = gest(k, 'r'); w = lok(D[k], v); pw = Pw(v, t); h0 = w[:, 2].min()
    for sg in (1, -1):
        P = []
        for h in np.linspace(-3.6, h0+3.2, 7):
            q = w[abs(w[:, 2]-h) < .5]; r = pw.rzut(swiat(D[k], [q[:, 0].mean()+sg*9, q[:, 1].mean(), h]), -sg*D[k]['R'][0])
            if len(r): P.append(r[0])
        if len(P) > 3: E2.linia('p-zb-rowki-korzenia', 'L', pw.linia(np.array(P), .6, .12), .2, l=LU, p=3, widok=[52, 2], sc=dict(mm=60, ukryj=USTA))
DL = [k for k in ST if k[0] == 'd']
# cechy zęba prawego i lewego (siekacz górny przyśrodkowy; ryc. 39–41)
k = 'gi1'; op = D[k]['op']; pw = Pw(*gest(k)); h = .52*op['hk']; a = np.linspace(-.12*np.pi, 1.12*np.pi, 25); sc_ = dict(mm=30, ukryj=USTA+[i for i in GOR+DOL if i != ID[k]]); E2.linia('p-zb-cecha-krzywizny', 'L', pw.linia(np.array([pw.rzut(swiat(D[k], [op['cm']+9*np.cos(x), op['cb']+9*np.sin(x), h]), -(np.cos(x)*D[k]['R'][0]+np.sin(x)*D[k]['R'][1]))[0] for x in a]), .4, .12), .28, l=LU, p=3, widok=[12, -58], sc=sc_)
w = lok(D[k], gest(k, 'r')[0]); h0 = w[:, 2].min(); kon = w[w[:, 2] < h0+1].mean(0); b_ = op['cb']+op['BL']+.8; g2 = lambda m, h: swiat(D[k], [m, b_, h]); sz = np.array([op['cm'], 0]); kr = np.array([kon[0], h0]); kr = kr+[-1.2, 0]
E2.linia('p-zb-cecha-korzenia', 'L', np.array([g2(op['cm'], op['hk']+1.5), g2(op['cm'], 0), g2(op['cm'], h0-1)]), .18, l=LU, p=3, widok=wi, sc=sc_); E2.linia('p-zb-cecha-korzenia', 'L', np.array([g2(op['cm'], 0), g2(kr[0], kr[1]-1)]), .30, l=LU, p=3)
_w = lok(D[k], gest(k)[0]); _sr = np.array([op['cm'], .62*op['hk']]); _k = np.arctan2(_w[:, 2]-_sr[1], _w[:, 0]-_sr[0]); _r = np.hypot(_w[:, 2]-_sr[1], _w[:, 0]-_sr[0])
for sg in (1, -1):          # sg = 1 kąt przyśrodkowy (ostry), −1 boczny (zaokrąglony)
    P_ = []
    for a_ in np.radians(np.linspace(-6, 72, 27)):
        a_ = a_ if sg > 0 else np.pi-a_; m_ = np.abs(np.angle(np.exp(1j*(_k-a_)))) < .06; j_ = np.where(m_)[0][_r[m_].argmax()]; P_.append(_w[j_])
    P_ = np.array(P_); P_ = np.stack([gf1(P_[:, j], 1., mode='nearest') for j in range(3)], 1); P_[:, 1] += .25; P_[:, [0, 2]] += .15*(P_[:, [0, 2]]-_sr)/np.linalg.norm(P_[:, [0, 2]]-_sr, axis=1)[:, None]
    E2.linia('p-zb-cecha-kata', 'L', rowno(krzywa(swiat(D[k], P_), .4), .4), .24, l=LU, p=3, widok=wi, sc=dict(mm=24, ukryj=USTA+[i for i in GOR+DOL if i != ID[k]]))
# łuki zębowe: linia guzków i krawędzi oraz linia wierzchołków korzeni (s. 71–73)
for l, i, u_, w in (('g', 'p-zb-luk-gorny', DOL, [0, -76]), ('d', 'p-zb-luk-dolny', GOR, [0, 76])):
    A = [swiat(D[l+n], [D[l+n]['op']['cm'], D[l+n]['op']['cb'], D[l+n]['op']['hk']+.9]) for n in NZ]; B = [(lambda q: swiat(D[l+n], q[q[:, 2] < q[:, 2].min()+1.2].mean(0)-[0, 0, 1.2]))(lok(D[l+n], gest(l+n, 'r')[0])) for n in NZ]
    for q, r_ in ((A, .55), (B, .38)): q = np.array(q); q = np.concatenate([(q*[-1, 1, 1]+[LU, 0, 0])[::-1], q]); q = rowno(krzywa(q, 1.), 1.); q = np.stack([gf1(q[:, j], 4, mode='nearest') for j in range(3)], 1); E2.linia(i, 'S', q, r_, p=3, widok=w, sc=dict(mm=80, ukryj=USTA+u_, pokaz=OB([k for k in ST if k[0] == l])))
# wzór zębowy: numery 1–8 przy zębach dolnych
CYF = {1: [[(-.35, .55), (0, 1), (0, -1)]], 2: [[(-.5, .6), (-.2, 1), (.3, .95), (.5, .5), (.2, 0), (-.55, -1), (.55, -1)]], 3: [[(-.5, .85), (0, 1), (.45, .6), (.05, .1), (.5, -.45), (0, -1), (-.5, -.8)]], 4: [[(.25, -1), (.25, 1), (-.55, -.35), (.55, -.35)]], 5: [[(.5, 1), (-.4, 1), (-.45, .15), (.1, .3), (.5, -.3), (.1, -.95), (-.5, -.8)]], 6: [[(.4, .95), (-.3, .4), (-.5, -.4), (0, -1), (.5, -.5), (.1, .05), (-.42, -.25)]], 7: [[(-.5, 1), (.5, 1), (-.1, -1)]], 8: [[(0, .08), (-.42, .55), (0, 1), (.42, .55), (0, .08), (-.5, -.45), (0, -1), (.5, -.45), (0, .08)]]}
for j, n in enumerate(NZ):
    z = D['d'+n]; c = swiat(z, [0, 0, z['op']['hk']]); b = z['R'][1]*[1, 1, 0]; b /= np.linalg.norm(b); c = c+b*(z['op']['BL']+5.0)
    for st, sx in (('L', 1), ('P', -1)):
        o_ = c if sx > 0 else c*[-1, 1, 1]+[LU, 0, 0]
        for Lm in CYF[j+1]: q = np.array([[o_[0]+x*2.0, o_[1]+y*2.0, max(1452, o_[2]-1)] for x, y in Lm]); q = q if j+1 in (1, 4, 7) else krzywa(q, .4); E2.linia('p-zb-wzor', 'S', rowno(q, .4), .34, p=3, widok=[0, 80], sc=dict(mm=86, ukryj=USTA+GOR, pokaz=OB(DL)))
# zwarcie
SZ = []
for l in 'gd':
    for a, b in zip(NZ[:-1], NZ[1:]):
        za, zb = D[l+a], D[l+b]; hk = min(za['op']['hk'], zb['op']['hk']); P = [(swiat(za, [za['op']['cm']-za['op']['MD'], za['op']['cb']+za['op']['BL']*.12, u*hk])+swiat(zb, [zb['op']['cm']+zb['op']['MD'], zb['op']['cb']+zb['op']['BL']*.12, u*hk]))/2 for u in (.36, .55, .75, .93)]; E2.linia('p-zb-szczeliny-miedzyzebowe', 'LP', np.array(P), .11, l=LU, p=3, widok=[26, 2], sc=dict(mm=48, ukryj=[x for x in USTA if 'dziaslo' not in x], pokaz=[ID[k]+'-korona' for k in ST]+['p-dziaslo-gorne', 'p-dziaslo-dolne']))
# płaszczyzna żucia: pas przez powierzchnie żucia zębów dolnych, opadający ku językowi (s. 73; w modelu 3–8°, narysowane 9°)
from scipy.spatial import cKDTree
PL_ = []
for k in ('dp1', 'dp2', 'dm1', 'dm2', 'dm3'): op = D[k]['op']; G_ = np.array([swiat(D[k], g) for g in op['G']]); wz_ = np.array([g[1] > op['cb'] for g in op['G']]); B_, J_ = G_[wz_].mean(0), G_[~wz_].mean(0); r_ = (B_-J_)*[1, 1, 0]; PL_.append(((B_+J_)/2, r_/np.linalg.norm(r_)))
KP = np.array([q[0] for q in PL_]); KP = np.concatenate([[KP[0]*1.6-KP[1]*.6], KP, [KP[-1]*1.6-KP[-2]*.6]]); RP = np.array([PL_[0][1]]+[q[1] for q in PL_]+[PL_[-1][1]]); KR_ = rowno(krzywa(KP, 1.), 2.2); uu_ = np.linspace(0, 1, len(KR_)); RR_ = np.stack([np.interp(uu_, np.linspace(0, 1, len(RP)), RP[:, j]) for j in range(3)], 1); RR_ /= np.linalg.norm(RR_, axis=1)[:, None]
V, T = plachta([[tuple(p_+r_*u+np.array([0, 0, .9+np.tan(np.radians(9))*u])) for p_, r_ in zip(KR_, RR_)] for u in (-10, -5, 0, 5)], .5, 2.2); D2.bryla('p-zb-plaszczyzna-zucia', 'LP', V, T, 'przewod', cel=240, bl=.05, lt=1, p=3, l=LU, widok=[8, 16], sc=dict(mm=78, ukryj=USTA+GOR+['p-sl-podjezykowa'], pokaz=OB([k for k in ST if k[0] == 'd'])+['p-zb-plaszczyzna-zucia']))
KOR = [ID[k]+'-korona' for k in ST]; DZIA = ['p-dziaslo-gorne', 'p-dziaslo-dolne']; BEZDZ = [x for x in USTA if x not in DZIA]
R.scena('p-zb-zwarcie', widok=[62, 2], mm=70, ukryj=BEZDZ+['p-zb-szczeliny-miedzyzebowe', 'p-zb-zwarcie-nozycowate', 'p-zb-zwarcie-obcegowate', 'p-zb-zwarcie-dachowkowate', 'p-zb-plaszczyzna-zucia', 'p-zb-zgryz', 'p-zb-antagonista-glowny', 'p-zb-antagonista-wtorny'], pokaz=KOR+DZIA)
# zgryz: miejsca, w których zęby dolne trą o górne; antagoniści kła górnego (s. 73): kieł dolny – główny, pierwszy przedtrzonowy dolny – wtórny
GKR = cKDTree(np.concatenate([D[k]['k'][0] for k in ST if k[0] == 'g' and k[1] in 'pm'])); L_('p-zb-zgryz', [lat(k, 'k', lambda m, b, h, op, k=k: GKR.query(swiat(D[k], np.stack([m, b, h], 1)))[0]-1.15, lambda m, b, h, op: .5*op['hk']-h) for k in ST if k[0] == 'd' and k[1] in 'pm'], cel=520, bl=.08, widok=[34, 58], sc=dict(mm=52, ukryj=USTA+GOR, pokaz=OB([k for k in ST if k[0] == 'd'])))
for i, k, bar in (('glowny', 'dc', 'plat1'), ('wtorny', 'dp1', 'plat4')): L_('p-zb-antagonista-'+i, [lat(k, 'k', lambda m, b, h, op: -h-99)], bar=bar, cel=240, widok=widok(D['gc']['R'][1]+D['gp1']['R'][1]), sc=dict(mm=36, ukryj=USTA, pokaz=OB(ST)))
s = PR['siekacze']; BW = dict(szkliwo='szkliwo', zebina='zebina', kostniwo='cement', miazga='miazga'); CW = dict(szkliwo=240, zebina=180, kostniwo=140, miazga=90); gk = s['gszkliwo'][0]; dk = s['dszkliwo'][0]; gt = gk[gk[:, 2].argmin()]; dt = dk[dk[:, 2].argmax()]; sty = lambda dy, dz: np.array([0, dy, dz])
# trzy postacie zwarcia w przekroju siekaczy: nożycowate (górny przykrywa dolny na 2,2 mm), obcęgowate (brzegi sieczne stykają się), dachówkowate (górny wychylony płasko do przodu)
import trimesh
UPS = {k: upr_(*s[k], CW[k[1:]], .06) for k in [l+n for l in 'gd' for n in BW]}          # siatki już uproszczone: styk liczony na tym, co widać
def zarys(m_): v, t = m_; q = trimesh.Trimesh(v, t, process=False).section(plane_origin=[v[:, 0].max()-.06, 0, 0], plane_normal=[1, 0, 0]); P_ = np.concatenate([rowno(np.asarray(c), .06) for c in q.discrete]); return P_
def styk(g, d, zachod, kier):
    """dolny ustawiony na wysokość (zachod = o ile górny go przykrywa; None = brzeg na brzeg) i dosunięty aż do zetknięcia"""
    g, d = g[:, 1:], d[:, 1:]
    gt, dt = g[g[:, 1].argmin()], d[d[:, 1].argmax()]; o = np.array([gt[0]-dt[0]+(8 if zachod is not None else .1), gt[1]-dt[1]+(zachod if zachod is not None else -3)]); K_ = cKDTree(g)
    for _ in range(400):
        if K_.query(d+o)[0].min() < .07: break
        o = o+np.array(kier)*.03
    return np.array([0, *o])
kt = np.radians(24); piv = gk[gk[:, 2].argmax()]; obr = lambda v: (v-piv)@np.array([[1, 0, 0], [0, np.cos(kt), np.sin(kt)], [0, -np.sin(kt), np.cos(kt)]]).T+piv; obr = obr if obr(gt[None])[0, 1] < gt[1] else (lambda v: (v-piv)@np.array([[1, 0, 0], [0, np.cos(kt), -np.sin(kt)], [0, np.sin(kt), np.cos(kt)]]).T+piv); dx_ = np.array([gk[:, 0].max()-dk[:, 0].max(), 0, 0]); ID_ = lambda v: v
for i, gf_, zach, kier in (('p-zb-zwarcie-nozycowate', ID_, 2.2, (-1, 0)), ('p-zb-zwarcie-obcegowate', ID_, None, (0, 1)), ('p-zb-zwarcie-dachowkowate', obr, 3.2, (-1, 0))):
    G2 = gf_(gk); dd = styk(gf_(zarys(UPS['gszkliwo'])), zarys(UPS['dszkliwo']), zach, kier)+dx_; print(i, 'przesunięcie dolnego', dd.round(1)); srZ = np.array([0, (G2[:, 1].mean()+(dk+dd)[:, 1].mean())/2-gk[:, 1].mean(), 0])*0
    for n, b in BW.items():
        for l in 'gd': v, t = UPS[l+n]; D2.bryla(f'{i}-{l}-{n}', 'S', gf_(v) if l == 'g' else v+dd, t, b, w=i, cel=10**7, bl=.003, lt=1, p=3, widok=[90, 2], sc=dict(mm=48, ukryj=SAMO))
    kz = G2[G2[:, 2].argmin()]; kotwica(i, [gk[:, 0].max()+.15, kz[1]+.2, kz[2]+1.6])
def ostre(m, cel, bl=.05, os_=0, x0=None):
    """rozdziela płaską ścianę przekroju od reszty bryły (własne normalne i światło), żeby cięcie było równe i ostre"""
    v, t = m; x0 = v[:, os_].max() if x0 is None else x0; r = uprosc([(np.asarray(v, 'f8'), np.asarray(t, 'i8'), cel, bl, .5)])[0]; v, t = zgrzej(np.asarray(r[0], 'f8'), np.asarray(r[1], 'i8'), 1e-4); pl = (v[t][:, :, os_] > x0-.02).all(1)
    if not pl.any() or pl.all(): return v, t
    a, b = zwarta(v, t[pl]), zwarta(v, t[~pl]); return polacz_(b, a)
def gladka(v, t, n):
    '''wygładzenie bryły bez kurczenia (Taubin)'''
    import trimesh; q = trimesh.Trimesh(*zgrzej(v, t, 1e-3), process=False); trimesh.smoothing.filter_taubin(q, lamb=.5, nu=.5, iterations=n); return np.asarray(q.vertices), np.asarray(q.faces)
# ——— model zęba w zębodole (przekrój) ———
m = PR['model']; ZM = m['_']['z']; X0 = float(ZM['o'][0]); MOD = ['zb-m-'+x for x in ('szkliwo', 'zebina', 'kostniwo', 'miazga', 'kosc', 'ozebna', 'dziaslo', 'plomba')]; bez = lambda *x: [q for q in MOD if q[5:] not in x]; SM = lambda mm=34, w=(84, 8), **k: dict(widok=list(w), sc=dict(mm=mm, ukryj=SAMO, pokaz=k.get('pokaz', MOD)))
for n, bar, i, cel in (('szkliwo', 'szkliwo', 'p-zb-szkliwo', 900), ('zebina', 'zebina', 'p-zb-zebina', 900), ('kostniwo', 'cement', 'p-zb-kostniwo', 720), ('miazga', 'miazga', 'p-zb-miazga', 580), ('ozebna', 'dziaslo', 'p-zb-ozebna', 560), ('kosc', 'droga', 'p-zb-budowa-zeba', 480), ('dziaslo', 'warga', None, 520)):
    if n == 'miazga':      # miazga tylko w zębie środkowym, wygładzona; komory zębów sąsiednich (ucięte brzegiem modelu) wypełnia zębina
        v, t = tnij(*m[n], lambda P: X0-1.1-P[:, 0], lambda P: np.abs(ZM['o'][1]-P[:, 1]+.1)-6.2); z_ = v[:, 2]-ZM['o'][2]; v = v.copy(); v[:, 2] = np.where(z_ > 1., ZM['o'][2]+1.+(z_-1.)*.42, v[:, 2]); v, t = gladka(v, t, 24)      # rogi miazgi krótkie i zaokrąglone
        pl_ = lambda y0, y1, z0, z1: (np.array([[X0-.02, ZM['o'][1]+y, ZM['o'][2]+z] for y, z in ((y0, z0), (y1, z0), (y1, z1), (y0, z1))]), np.array([[0, 1, 2], [0, 2, 3]]))      # płaskie łatki tuż pod powierzchnią przekroju
        PLOMBA = polacz_(pl_(9.3, 12.78, -3.6, .9), pl_(-3.4, 4.2, 1.7, 5.1)); D2.bryla('zb-m-plomba', 'S', *PLOMBA, 'zebina', w='p-zb-zebina', cel=10**7, bl=.001, lt=1, p=3, **SM())
    else: v, t = ostre(m[n], cel)
    D2.bryla('zb-m-'+n, 'S', v, t, bar, w=i, tlo=0 if i else 1, cel=700 if n == 'miazga' else 10**7, bl=.02 if n == 'miazga' else .003, lt=1, p=3, **(dict(sw=1) if n == 'szkliwo' else {}), **SM())
# wybrana warstwa świeci: łatka na płaskiej ścianie przekroju, podpis w środku warstwy zęba środkowego
def plaska(m_): v, t = np.asarray(m_[0], 'f8'), np.asarray(m_[1], 'i8'); q = (v[t][:, :, 0] > v[:, 0].max()-.02).all(1); return zwarta(v, t[q])
PLA = {n: plaska(m[n]) for n in ('szkliwo', 'zebina', 'kostniwo', 'ozebna', 'kosc')}; GES = {n: zagesc(*PLA[n], .25)[0] for n in PLA}; YO = float(ZM['o'][1]); ZO = float(ZM['o'][2])
def srodek(n, *war):
    """punkt warstwy n najdalszy od pozostałych warstw; war: warunki (y, z względem zęba środkowego; + = ku przodowi)"""
    p_ = GES[n]; q = np.stack([YO-p_[:, 1], p_[:, 2]-ZO], 1); u = np.logical_and.reduce([w(q[:, 0], q[:, 1]) for w in war]) if war else np.ones(len(p_), bool); p_ = p_[u]; inne = cKDTree(np.concatenate([GES[k] for k in GES if k != n]+[np.asarray(m['miazga'][0])])[:, 1:]); return p_[inne.query(p_[:, 1:])[0].argmax()]+[.12, 0, 0]
for n, i, bar, cel, war in (('zebina', 'p-zb-zebina', 'obszar', 330, (lambda y, z: (y > 1) & (y < 5), lambda y, z: (z < -2) & (z > -8))), ('kostniwo', 'p-zb-kostniwo', 'plat3', 380, (lambda y, z: abs(y) < 5, lambda y, z: (z < -7) & (z > -11))), ('ozebna', 'p-zb-ozebna', 'obszar', 380, (lambda y, z: (y < 0) & (y > -6.5), lambda y, z: (z < -4) & (z > -9)))):
    v, t = upr_(*PLA[n], cel, .015); D2.bryla('zb-w-'+n, 'S', v+[.07 if n != 'kostniwo' else .09, 0, 0], t, bar, w=i, cel=10**7, bl=.003, lt=1, p=3); kotwica(i, srodek(n, *war))
kotwica('p-zb-szkliwo', srodek('szkliwo', lambda y, z: abs(y) < 4, lambda y, z: z > 4)); kotwica('p-zb-budowa-zeba', srodek('zebina', lambda y, z: (y < -1) & (y > -5), lambda y, z: (z < 2) & (z > -6)))
for i, n, cel, bar in (('p-zb-korona', 'korona', 300, 'plat1'), ('p-zb-szyjka', 'szyjka', 170, 'obszar'), ('p-zb-korzen', 'korzen', 320, 'plat4'), ('p-zb-wierzcholek-korzenia', 'wierzcholek', 110, 'obszar')): D2.bryla(i, 'S', *ostre(m[n], cel, .08), bar, cel=10**7, bl=.003, lt=1, p=3, **SM())
pw = Pw(*m['miazga']); v, t = m['jama']; hm = lambda P: P[:, 2]-ZM['o'][2]; mm_ = lambda P: ZM['o'][1]-P[:, 1]
sr1 = lambda P: np.abs(mm_(P)+.1)-6.2          # tylko ząb środkowy
L_('p-zb-komora', [tnij(v, t, lambda P: -2.7-hm(P), sr1)], bar='jama', cel=360, bl=.06, **SM(26, pokaz=bez('miazga'))); L_('p-zb-kanal', [tnij(v, t, lambda P: hm(P)+2.7, sr1)], bar='przewod', cel=360, bl=.06, **SM(26, pokaz=bez('miazga')))
v, t = m['miazga']; Rg = m['_']['rog']; L_('p-zb-uchylki-komory', [(lambda a: (odsun(a[0], a[1], .06), a[1]))(tnij(v, t, lambda P, B=B: np.linalg.norm(P-B, axis=1)-2.1, sr1)) for A, B in Rg], cel=260, bl=.05, **SM(24)); 
kan = m['_']['kan']
for K in kan: q = np.array([X0+.55, *K[-3][1:]]); E2.punkt('p-zb-otwor-szczytowy', 'S', q, n=[1, 0, 0], r=.42, p=3, **SM(24))
for K, dv in zip(kan, (1, -1)):       # tętniczka i żyła w kanale i komorze
    for kol, o_ in (('t', -.12), ('z', .14)): q = rowno(krzywa(np.concatenate([K[::-6], [K[0]+[0, dv*.4, 2.2]], [K[0]+[0, dv*.9, 4.0]]]), .4), .4); q = np.concatenate([[K[-1]+[0, o_, -2.2]], q]); q[:, 1] += o_; q[:, 0] = X0+.50; q = q[q[:, 2] > float(np.asarray(m['kosc'][0])[:, 2].min())+.4]; E2.linia('p-zb-miazga', 'S', q, .10, kol, p=3)
# włókna na przekroju: kontury korzenia (f = 0) i ściany zębodołu
z = np.load(T3+'/cache/pok_zb_modelsdf.npz'); f, u, x0, hh = z['f'], z['u'], z['x0'], float(z['h']); ib = int(round((-.08-x0[1])/hh)); f2, u2, nr = gf(f[:, ib], .8), u[:, ib], z['nr'][:, ib]; gr_ = np.stack(np.gradient(f2, hh), -1); from scipy.ndimage import map_coordinates as mc; pr_ = lambda F, P: mc(np.asarray(F, 'f8'), ((np.asarray(P)-[x0[0], x0[2]])/hh).T, order=1, mode='nearest'); ko = lambda P: np.array([X0+.07+0*P[:, 0], ZM['o'][1]-P[:, 0], ZM['o'][2]+P[:, 1]]).T
def pasma(L, r=.075, n=3): S_ = [tasma(rowno(np.array(q), max(.2, np.linalg.norm(np.diff(np.array(q), axis=0), axis=1).sum()/n)), [1, 0, 0], r*2, r*1.4, 4) for q in L]; return polacz_(*S_)
def zrzut(q, d):      # punkt przesunięty na poziomicę f = d (0 = powierzchnia korzenia, .43 = ściana zębodołu)
    for _ in range(6): g = np.array([pr_(gr_[..., 0], [q])[0], pr_(gr_[..., 1], [q])[0]]); g /= np.linalg.norm(g)+1e-9; q = q-g*(float(pr_(f2, [q])[0])-d)
    return q
ile_w = 0
for c in find_contours(f2, 0.):
    P = c*hh+[x0[0], x0[2]]; P = rown(P, max(8, int(np.linalg.norm(np.diff(P, axis=0), axis=1).sum()/.62)))
    for p in P:
        uu = float(pr_(u2, [p])[0])
        if uu > -1.7 or abs(p[0]) > 8.8: continue
        n = np.array([pr_(gr_[..., 0], [p])[0], pr_(gr_[..., 1], [p])[0]]); n /= np.linalg.norm(n)+1e-9; w = np.clip((-uu-1.7)/10.5, 0, 1); dz = np.interp(w, [0, .14, .26, .36, .6, 1], [-.95, -.75, 0, 0, .75, 1.35])*np.clip((1-abs(n[1]))*2.2, 0, 1)      # koniec w kości niżej niż w zębie (przy szyjce), na tej samej wysokości, wyżej (ku wierzchołkowi)
        q = zrzut(p+n*.43+[0, dz], .43); E2.linia('p-zb-wiezadlo-zebodolowo-zebowe', 'S', ko(np.array([p, (p+q)/2, q]))+[.12, 0, 0], .055, p=3, **(SM(17) if not ile_w else {})); ile_w += 1
print('więzadło: pęczków', ile_w); kotwica('p-zb-wiezadlo-zebodolowo-zebowe', ko(np.array([zrzut(min((p for c in find_contours(f2, .2) for p in (c*hh+[x0[0], x0[2]]) if 0 < p[0] < 7 and pr_(nr.astype('f8'), [p])[0] == 1), key=lambda p: abs(float(pr_(u2, [p])[0])+5)), .2)]))[0]+[.15, 0, 0], r=.2)
# okolica szyjki: włókna dziąsłowo-zębowe, okrężne, międzyzębowe
def na_konturze(k_, strona, uu):
    q = [(p, abs(float(pr_(u2, [p])[0])-uu)) for c in find_contours(f2, 0.) for p in (c*hh+[x0[0], x0[2]]) if round(float(mc(nr.astype('f8'), [[(p[0]-x0[0])/hh], [(p[1]-x0[2])/hh]], order=0)[0])) == k_ and (p[0]-(0 if k_ == 1 else (11 if k_ == 0 else -11)))*strona > 0]; return min(q, key=lambda a: a[1])[0] if q else None
MZ, DZ = [], []
for a, b in (((1, 1), (0, -1)), ((1, -1), (2, 1))):
    for uu in (-.45, -.75, -1.05, -1.35):
        p, q = na_konturze(*a, uu), na_konturze(*b, uu)
        if p is None or q is None: continue
        s_m = (p+q)/2+[0, .55]; MZ.append(ko(np.array([p, s_m, q])))
    for k_, st_ in (a, b):
        for uu, dh, dx in ((-.2, 1.3, .5), (-.4, .9, .75), (-.65, .45, .9), (-.9, .05, .95)):
            p = na_konturze(k_, st_, uu)
            if p is not None: DZ.append(ko(np.array([p, p+[st_*dx*.5*(1 if k_ == 1 else 1), dh*.6], p+[st_*dx, dh]])))
L_('p-zb-wlokna-miedzyzebowe', [pasma(MZ, .10)], bar='wiezadlo', cel=99999, bl=.01, **SM(20, pokaz=bez('dziaslo'))); L_('p-zb-wlokna-dziaslowo-zebowe', [pasma(DZ, .085)], bar='wiezadlo', cel=99999, bl=.01, **SM(20))
OK_ = []; S3 = Siatka3(x0, np.array(x0)+(np.array(f.shape)-1)*hh, hh); ax = S3.osie()
for hz, dd in ((-.2, .25), (-.65, .32), (-1.1, .28)):
    F = f[:, :, int(round((hz-x0[2])/hh))]; nn = z['nr'][:, :, int(round((hz-x0[2])/hh))]
    for c in find_contours(np.where(nn == 1, gf(F, 1.), 9), dd):
        P = c*hh+[x0[0], x0[1]]; P = P[P[:, 1] < -.05]
        if len(P) > 40: P = rown(P[np.argmax(np.linalg.norm(np.diff(np.concatenate([P[-1:], P]), axis=0), axis=1)):], 19); OK_.append(np.c_[X0+P[:, 1]+.1, ZM['o'][1]-P[:, 0], np.full(19, ZM['o'][2]+hz)])
L_('p-zb-wlokna-okrezne', [tasma(q, [0, 0, 1], .30, .22, 4) for q in OK_ if np.linalg.norm(q[0]-q[-1]) > 2 or 1], bar='wiezadlo', cel=99999, bl=.01, widok=[56, 34], sc=dict(mm=20, ukryj=SAMO, pokaz=bez('dziaslo')))
q = zrzut(min((p for c in find_contours(f2, .22) for p in (c*hh+[x0[0], x0[2]]) if -7 < p[0] < 0 and pr_(nr.astype('f8'), [p])[0] == 1), key=lambda p: abs(float(pr_(u2, [p])[0])+6)), .22); E2.punkt('p-zb-wklinowanie', 'S', ko(np.array([q]))[0]+[.12, 0, 0], n=[1, 0, 0], r=.62, p=3, **SM(18))
BZ = dict(widok=[84, 8], mm=30, ukryj=SAMO+['p-zb-korona', 'p-zb-szyjka', 'p-zb-korzen', 'p-zb-wierzcholek-korzenia', 'p-zb-komora', 'p-zb-kanal', 'p-zb-uchylki-komory', 'p-zb-korzen-policzkowy-przedni', 'p-zb-korzen-policzkowy-tylny', 'p-zb-korzen-podniebienny', 'p-zb-korzen-przedni', 'p-zb-korzen-tylny', 'p-zb-rowki-korzenia', 'p-zb-wklinowanie'], pokaz=MOD)
for b in D2.P.b:
    if b['i'] == 'p-zb-budowa-zeba': b['sc'] = BZ
R.scena('p-zb-osadzenie', widok=[52, 4], mm=78, ukryj=[x for x in USTA if 'dziaslo' not in x]+CIALO+['p-zb-zebodol', 'p-zb-ozebna', 'p-zb-wiezadlo-zebodolowo-zebowe', 'p-zb-wlokna-okrezne', 'p-zb-wlokna-dziaslowo-zebowe', 'p-zb-wlokna-miedzyzebowe', 'p-zb-wklinowanie'], pokaz=OB(ST)+['p-dziaslo-gorne', 'p-dziaslo-dolne', 'p-zb-wyrostek-zebodolowy', 'p-zb-czesc-zebodolowa'])
# kości z zębodołami
for l, i, w in (('g', 'p-zb-wyrostek-zebodolowy', [22, -40]), ('d', 'p-zb-czesc-zebodolowa', [22, 44])):
    v, t, sc = KO[l]; r = uprosc([(np.asarray(v, 'f8'), np.asarray(t, 'i8'), 2000, .12, .5)])[0]; a = zgrzej(np.asarray(r[0], 'f8'), np.asarray(r[1], 'i8'), 1e-4); D2.bryla(i, 'LP', *a, 'kosc', cel=10**7, bl=.003, lt=1, p=3, l=LU, widok=w, sc=dict(mm=82, ukryj=SAMO, pokaz=[i]))
    if l == 'd': sv = sc[cKDTree(v).query(a[0])[1]]; b = zwarta(a[0], a[1][(sv[a[1]] < .5).all(1)]); L_('p-zb-zebodol', [(odsun(*b, .16), b[1])], cel=10**7, bl=.003, widok=[30, 56], sc=dict(mm=72, ukryj=SAMO, pokaz=['p-zb-czesc-zebodolowa']))
print('zęby złożone', round(time.time()-t0), 's', flush=True)
exec(open(T3+'/pok_src/zb_zloz_slin.py').read())
# sceny: jedna na pozycję, na wierzchu pliku; linie i punkty rodzeństwa (oraz rodzeństwa rodzica) schowane, żeby nie prześwitywały
ROD, DZ_ = {}, {}
def _rod(q, r=None): ROD[q['id']] = r; DZ_[q['id']] = [c['id'] for c in q.get('c', [])]; [_rod(c, q['id']) for c in q.get('c', [])]
[_rod(q) for q in DRZ]; LIN = {q['i'] for P in R.P for q in P.e+P.pk if not q['i'].startswith('p-sl-przew')}-KOTW|{'p-zb-wiezadlo-zebodolowo-zebowe'}; WID = {}
for P in R.P:
    for q in P.b+P.e+P.pk:
        if 'sc' in q: s_ = q.pop('sc'); R.sc.setdefault(q['i'], s_)
        if q.get('widok') and q['i'] not in WID: WID[q['i']] = q['widok']
for i, s_ in R.sc.items():
    r = ROD.get(i); q = [x for x in DZ_.get(r, []) if x != i]+(DZ_.get(ROD.get(r), []) if r and ROD.get(r) else [])+(DZ_[ROD.get(ROD.get(r))] if r and ROD.get(r) and ROD.get(ROD.get(r)) in DZ_ else []); q = [x for x in q if x in LIN and x != i]
    if i.startswith('p-zb') and i not in ZIDS and i not in ('p-zb-uzebienie-stale', 'p-zb-siekacze', 'p-zb-kly', 'p-zb-przedtrzonowe', 'p-zb-trzonowe', 'p-zb-zwarcie'): q = q+['zuchwa', 'szczeka', 'zwacz', 'policzkowy']
    if i.startswith('p-z'): q = q+SLI+['p-sl-przewody-podj-mniejsze']
    if i.startswith('p-zb') or i.startswith('p-sl') or i == 'p-zeby': s_['ukryj'] = list(dict.fromkeys(list(s_.get('ukryj', []))+q))
# etapy: rodzeństwo i dzieci wybranej pozycji dostają podpis tylko wtedy, gdy to, na czym leżą, stoi w tej scenie (inaczej kropka wisiałaby w pustce)
MODI = {'p-zb-budowa-zeba', 'p-zb-szkliwo', 'p-zb-zebina', 'p-zb-kostniwo', 'p-zb-miazga', 'p-zb-ozebna', 'p-zb-korona', 'p-zb-szyjka', 'p-zb-korzen', 'p-zb-wierzcholek-korzenia', 'p-zb-komora', 'p-zb-kanal', 'p-zb-uchylki-komory', 'p-zb-otwor-szczytowy', 'p-zb-wklinowanie', 'p-zb-wiezadlo-zebodolowo-zebowe', 'p-zb-wlokna-okrezne', 'p-zb-wlokna-dziaslowo-zebowe', 'p-zb-wlokna-miedzyzebowe'}; WLA = {'p-zb-wyrostek-zebodolowy', 'p-zb-czesc-zebodolowa', 'p-zb-zwarcie-nozycowate', 'p-zb-zwarcie-obcegowate', 'p-zb-zwarcie-dachowkowate', 'p-zb-wzor', 'p-zb-luk-gorny', 'p-zb-luk-dolny'}; STO = {'p-zb-zebodol': 'p-zb-czesc-zebodolowa'}
DRZE = {k: cKDTree(np.concatenate([D[k][x][0][::7] for x in 'kr'])) for k in ST}; PKT = {}
for P in R.P:
    for o in P.O:
        for b_ in P.b:
            if b_['ob'] == o['ob']: PKT.setdefault(b_['i'], []).append(np.asarray(o['v'])[::3]); break
    for q in P.e: PKT.setdefault(q['i'], []).append(np.asarray(q['os'], float))
ETAP = {}
for i, L in PKT.items():
    if not i.startswith('p-zb') or i in ZIDS: continue
    if i in MODI: ETAP[i] = {'model'}
    elif i.startswith('p-zb-ml-') or i == 'p-zb-guzek-boczny': ETAP[i] = {'mleczne'}
    elif i in WLA: ETAP[i] = {i}
    elif i in STO: ETAP[i] = {STO[i]}
    elif i.startswith('p-zb-antagonista') or i in ('p-zb-zgryz', 'p-zb-plaszczyzna-zucia'): ETAP[i] = {'antagonizm'} if 'antag' in i else {i}
    else: v = np.concatenate(L); nb_ = np.array([DRZE[k].query(v)[0] for k in ST]); aj = nb_.argmin(0); ETAP[i] = {k for j, k in enumerate(ST) if (aj == j).mean() > .09}
for k in ST: ETAP[ID[k]] = {k}
def stoi(i, s_):
    pk_, u = set(s_.get('pokaz') or []), set(s_.get('ukryj', [])); w = {i}
    if 'zb-m-zebina' in pk_: w.add('model')
    if i.startswith('p-zb-antagonista'): w.add('antagonizm')
    if any(x.startswith('p-zb-ml-') for x in pk_) or i in ('p-zb-uzebienie-mleczne',): w.add('mleczne')
    w |= {x for x in pk_ if x in WLA}; w |= {k for k in ST if ID[k]+'-korona' in pk_ or (not pk_ and ID[k] not in u)}; return w
def dzieci(i): return [x for c in DZ_.get(i, []) for x in [c]+dzieci(c)]
for i, s_ in R.sc.items():
    if not i.startswith('p-zb'): continue
    w = stoi(i, s_); blisko = [x for x in DZ_.get(ROD.get(i), []) if x != i]+dzieci(i); s_['ukryj'] = list(dict.fromkeys(list(s_.get('ukryj', []))+[x for x in blisko if x in ETAP and len(ETAP[x] & w) < .6*len(ETAP[x])]))
# ślinianka przyuszna: podpis tylko tego, co z danej strony widać (dół zażuchwowy i część głęboka leżą pod gruczołem, torebka jest osobną powłoką)
BOK_ = ['p-sl-dol-zazuchwowy', 'p-sl-torebka', 'p-sl-przy-gleboka', 'p-sl-przy-wyrostek-gardlowy']; WNE = ['p-sl-dol-zazuchwowy', 'p-sl-torebka', 'p-sl-przy-powierzchowna']
POD_ = ['p-sl-trojkat-podzuchwowy', 'p-sl-blaszka-zewnetrzna', 'p-sl-blaszka-wewnetrzna', 'p-sl-dolek-podszczekowy']
for i, L in (*[(i, POD_) for i in ('p-sl-podszczekowa', 'p-sl-pods-glowna', 'p-sl-pods-wyrostek-gorny', 'p-sl-pow-gorno-boczna', 'p-sl-pow-dolno-boczna', 'p-sl-pow-przysrodkowa', 'p-sl-przewod-podszczekowy')], ('p-sl-komora-podszczekowa', ['p-sl-dolek-podszczekowy']), *[(i, BOK_) for i in ('p-sl-przyuszna', 'p-sl-przy-powierzchowna', 'p-sl-przy-wyrostek-szyjny', 'p-sl-przewod-przyuszniczy', 'p-sl-przyuszna-dodatkowa', 'p-sl-splot-przyuszniczy')], ('p-sl-przy-gleboka', WNE), ('p-sl-przy-wyrostek-gardlowy', WNE), ('p-sl-dol-zazuchwowy', ['p-sl-torebka', 'p-sl-przy-powierzchowna', 'p-sl-przy-wyrostek-szyjny', 'p-sl-przy-gleboka', 'p-sl-przy-wyrostek-gardlowy']), ('p-sl-torebka', ['p-sl-dol-zazuchwowy', 'p-sl-przy-powierzchowna', 'p-sl-przy-wyrostek-szyjny', 'p-sl-przy-gleboka', 'p-sl-przy-wyrostek-gardlowy', 'p-sl-przyuszna']), ('p-sl-komora', ['p-sl-torebka', 'p-sl-dol-zazuchwowy']), ('p-zb-pow-przysrodkowa', ['p-zb-pow-boczna']), ('p-zb-pow-boczna', ['p-zb-pow-przysrodkowa']), ('p-sl-szczelina-komory', ['p-sl-pow-gorno-boczna', 'p-sl-pow-dolno-boczna', 'p-sl-pow-przysrodkowa', 'p-sl-pods-glowna', 'p-sl-pods-wyrostek-gorny', 'p-sl-blaszka-zewnetrzna', 'p-sl-trojkat-podzuchwowy', 'p-sl-dolek-podszczekowy'])):
    if i in R.sc: R.sc[i]['ukryj'] = list(dict.fromkeys(R.sc[i].get('ukryj', [])+[x for x in L if x != i]))
    else: print('brak sceny', i)
R.zapisz(); print(round(time.time()-t0), 's')
