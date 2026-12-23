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
    m = k[1]; cg, ck = dict(i=(320, 190), c=(360, 220), p=(410, 230), m=(580, 400))[m]; b = D[k]['R'][1]; bm = b if m in 'ic' else b+D[k]['R'][0]*.25
    for x, bar, cel in (('k', 'szkliwo', cg), ('r', 'zab', ck)): v, t = D[k][x]; R.bryla(ID[k]+('-korona' if x == 'k' else '-korzen'), 'LP', v, t, bar, w=ID[k], cel=cel, bl=.25, l=LU, p=2, lt=0, widok=widok(bm), sc=dict(mm=46))
for k in MLE:
    m = k[2]; cg, ck = dict(i=(180, 100), c=(200, 110), d=(320, 240))[m]
    for x, bar, cel in (('k', 'szkliwo', cg), ('r', 'zab', ck)): v, t = D[k][x]; D2.bryla(ID[k]+('-korona' if x == 'k' else '-korzen'), 'LP', v, t, bar, w=ID[k], cel=cel, bl=.12, l=LU, p=3, lt=1, widok=widok(D[k]['R'][1]), sc=dict(mm=46, ukryj=SAMO, pokaz=OB(MLE)))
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
L_('p-zb-pow-zucia', [lat(k, 'k', zuc) for k in ST if k[0] == 'd'], cel=800, st='L', widok=[0, 66], sc=sc_d, ob='p-zb-pow-zucia-dolne')
L_('p-zb-pow-wargowa', [lat(k, 'k', FP['zew']) for k in prz_], bar='plat1', cel=440, widok=[24, 4], sc=dict(ukryj=USTA, mm=60)); L_('p-zb-pow-policzkowa', [lat(k, 'k', FP['zew'], nzuc) for k in bok_], bar='plat2', cel=700, widok=[66, 4], sc=dict(ukryj=USTA, mm=66))
L_('p-zb-pow-podniebienna', [lat(k, 'k', FP['wew'], nzuc) for k in ST if k[0] == 'g'], bar='plat3', cel=640, widok=[-30, -64], sc=sc_g); L_('p-zb-pow-jezykowa', [lat(k, 'k', FP['wew'], nzuc) for k in ST if k[0] == 'd'], bar='plat4', cel=640, widok=[-30, 62], sc=sc_d)
for i, F_, ks, bar in (('przysrodkowa', 'prz', prz_, 'plat1'), ('boczna', 'tyl', prz_, 'plat2'), ('przednia', 'prz', bok_, 'plat3'), ('dalsza', 'tyl', bok_, 'plat4')): L_('p-zb-pow-'+i, [lat(k, 'k', FP[F_], nzuc) for k in ks if k[0] == 'd'], bar=bar, cel=300, widok=[62 if ks is prz_ else 40, 58], sc=dict(ukryj=USTA+GOR, mm=52))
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
for k in ('gi1', 'gi2', 'di1', 'di2'):
    op = D[k]['op']; v = lok(D[k], gest(k)[0]); P = [v[np.argmax(v[:, 2]-9*np.maximum(abs(v[:, 0]-op['cm']-u*op['MD'])-.35, 0))] for u in np.linspace(-.72, .72, 9)]; P = np.array(P); P[:, 1] = gf1(P[:, 1], 1.5, mode='nearest'); P[:, 2] = gf1(P[:, 2], .6, mode='nearest')+.1; D2_ = swiat(D[k], P); E2.linia('p-zb-krawedz-sieczna', 'LP', rowno(krzywa(D2_, .5), .5), .28, l=LU, p=3, widok=[14, 8], sc=dict(mm=46, ukryj=USTA))
oi = D['gi1']['op']; wi = widok(D['gi1']['R'][1])
L_('p-zb-zabki-sieczne', [lat('gi1', 'k', lambda m, b, h, op: np.abs(Q(m, op))-.90, lambda m, b, h, op: .1-W_(b, op)+.9*np.clip(h/op['hk']-.8, 0, 1), lambda m, b, h, op: .42*op['hk']-h)], cel=260, widok=[8, 2], sc=dict(mm=24, ukryj=USTA))
for u in (-.46*1.85, 0, .46*1.85): E2.linia('p-zb-zabki-sieczne', 'L', na('gi1', [[oi['cm']+u*oi['MD'], 6, h*oi['hk']] for h in (.45, .6, .75, .9, .985)]), .16, l=LU, p=3)
p, n = pt('gi2', D['gi2']['op']['os']); wj = widok(-D['gi2']['R'][1]); E2.punkt('p-zb-otwor-slepy-siekacza', 'LP', p, n=-D['gi2']['R'][1]-.25*D['gi2']['R'][2], r=.9, l=LU, p=3, widok=[wj[0], min(wj[1], -34)], sc=dict(mm=28, ukryj=USTA+DOL))
# kły
for k in ('gc', 'dc'): op = D[k]['op']; mm0, _, hh0 = op['wz']; L_('p-zb-wierzcholek-kla', [lat(k, 'k', lambda m, b, h, op: op['hk']-1.35-h+.12*(m-op['wz'][0])**2)], cel=70, st='LP', widok=[30, 4], sc=dict(mm=40, ukryj=USTA), ob='p-zb-wierzcholek-'+k)
op = D['gc']['op']; m0 = op['wz'][0]
for sg in (1, -1): E2.linia('p-zb-grzebienie-kla', 'LP', na('gc', [[m0+.0*h, op['cb']+sg*5, h*op['hk']] for h in (.97, .85, .7, .55, .40, .30)]), .2, l=LU, p=3, widok=widok(D['gc']['R'][1]), sc=dict(mm=30, ukryj=USTA))
# guzki, listewki, bruzdy
def guz(k, j, r, x=1.): g = D[k]['op']['G'][j]; return lat(k, 'k', lambda m, b, h, op: np.hypot(m-g[0], (b-g[1])*x)-r, lambda m, b, h, op: g[2]-2.6-h)
P4 = ['gp1', 'gp2']; sp = dict(mm=34, ukryj=USTA+DOL)
L_('p-zb-guzek-policzkowy', [guz(k, 0, 1.9) for k in P4], cel=130, widok=[50, -58], sc=sp); L_('p-zb-guzek-jezykowy', [guz(k, 1, 1.7 if k != 'dp1' else 1.3) for k in P4], cel=130, widok=[50, -58], sc=sp)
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
for q in ([(wy[0], d+e), wy, pc, wl, (wl[0], d-e)], [dol_('dm2', *sr_('dm2', 0, 2), 1.4), pc, dol_('dm2', *sr_('dm2', 1, 3), 1.4)]): E2.linia('p-zb-bruzda-krzyzowa', 'L', dolina('dm2', q), .19, l=LU, p=3, **wK)
L_('p-zb-guzek-piaty', [guz('dm1', 2, 1.75)], cel=110, st='LP', widok=[70, 50], sc=dict(mm=26, ukryj=USTA+GOR)); q = dol_('dm1', D['dm1']['op']['cm']+.62*D['dm1']['op']['MD'], D['dm1']['op']['cb'], 1.); L_('p-zb-dolek-przedni', [lat('dm1', 'k', lambda m, b, h, op: np.hypot(m-q[0], b-q[1])-.95, lambda m, b, h, op: .4*op['hk']-h)], cel=60, st='LP', widok=[60, 58], sc=dict(mm=24, ukryj=USTA+GOR))
for k in ('dm1', 'dm2'): op = D[k]['op']; p, n = pt(k, (op['sl'][0], op['cb']+op['BL'], op['sl'][1])); E2.punkt('p-zb-otwor-slepy-trzonowca', 'LP', p, n=D[k]['R'][1], r=.85, l=LU, p=3, widok=widok(D[k]['R'][1]), sc=dict(mm=34, ukryj=USTA))
L_('p-zb-guzek-zebowy', [lat(k, 'k', lambda m, b, h, op: np.sqrt(((m-op['cm'])/(.44*op['MD']))**2+((h-.20*op['hk'])/(.16*op['hk']))**2)-1, FP['wew']) for k in ('gi1', 'gi2', 'gc', 'dc')], cel=240, widok=[168, -40], sc=dict(mm=52, ukryj=USTA+DOL))
L_('p-zb-guzek-boczny', [lat(k, 'k', lambda m, b, h, op: np.sqrt(((m-op['gb'][0])/1.9)**2+((h-op['gb'][2])/1.3)**2)-1, FP['zew']) for k in ('mgd1', 'mdd1')], cel=140, st='LP', widok=[62, 4], sc=dict(mm=40, ukryj=SAMO, pokaz=OB(MLE)))
# korzenie
sk = lambda k: dict(widok=widok(D[k]['R'][1]), sc=dict(mm=34, ukryj=USTA))
L_('p-zb-korzen-policzkowy-przedni', [lat('gm1', 'r', lambda m, b, h, op: h+3.6, lambda m, b, h, op: -m-.2, lambda m, b, h, op: -b-.3)], bar='plat1', cel=150, **sk('gm1')); L_('p-zb-korzen-policzkowy-tylny', [lat('gm1', 'r', lambda m, b, h, op: h+3.6, lambda m, b, h, op: m+.2, lambda m, b, h, op: -b-.3)], bar='plat2', cel=150, **sk('gm1'))
L_('p-zb-korzen-podniebienny', [lat('gm1', 'r', lambda m, b, h, op: h+3.6, lambda m, b, h, op: b+.6)], bar='plat3', cel=170, widok=widok(-D['gm1']['R'][1]+[0, .5, 0]), sc=dict(mm=34, ukryj=USTA))
L_('p-zb-korzen-przedni', [lat('dm1', 'r', lambda m, b, h, op: h+3.2, lambda m, b, h, op: -m-.4)], bar='plat1', cel=170, **sk('dm1')); L_('p-zb-korzen-tylny', [lat('dm1', 'r', lambda m, b, h, op: h+3.2, lambda m, b, h, op: m+.8)], bar='plat2', cel=170, **sk('dm1'))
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
for sg, r_ in ((1, .75), (-1, 2.2)):
    cx = op['cm']+sg*op['MD']*1.03; a = np.linspace(0, np.pi/2, 12); c0 = np.array([cx-sg*r_, op['hk']+.12-r_]); E2.linia('p-zb-cecha-kata', 'L', pw.linia(swiat(D[k], np.array([[c0[0]+sg*r_, 6, c0[1]-2.2], *[[c0[0]+sg*r_*np.cos(x), 6, c0[1]+r_*np.sin(x)] for x in a], [c0[0]-sg*1.6, 6, c0[1]+r_]])), .35, .15), .26, l=LU, p=3, widok=wi, sc=dict(mm=24, ukryj=USTA+[i for i in GOR+DOL if i != ID[k]]))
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
        za, zb = D[l+a], D[l+b]; hk = min(za['op']['hk'], zb['op']['hk']); P = [(swiat(za, [za['op']['cm']-za['op']['MD'], za['op']['cb']+za['op']['BL']*.45, u*hk])+swiat(zb, [zb['op']['cm']+zb['op']['MD'], zb['op']['cb']+zb['op']['BL']*.45, u*hk]))/2 for u in (.10, .35, .6, .85)]; E2.linia('p-zb-szczeliny-miedzyzebowe', 'LP', np.array(P), .24, l=LU, p=3, widok=[30, 2], sc=dict(mm=70, ukryj=USTA, pokaz=OB(ST)))
top = np.array([swiat(D[k], [g[0], g[1], g[2]]) for k in ST if k[1] in 'pm' for g in D[k]['op']['G']]+[swiat(D[k], [0, 0, D[k]['op']['hk']]) for k in ST if k[1] in 'ic']); A = lambda x, y: np.c_[np.ones(len(x)), y+150, (y+150)**2, (y+150)**3, (x-M)**2]; wsp = np.linalg.lstsq(A(top[:, 0], top[:, 1]), top[:, 2], rcond=None)[0]
kr = rowno(krzywa(np.concatenate([[(M, -184, 0)], [np.r_[(swiat(D['g'+n], [0, D['g'+n]['op']['BL']+3.5, 4]))[:2], 0] for n in NZ[1:]], [(30, -124, 0)]]), 1.), 1.5); n_ = 13; V, T = [], []
for s in np.linspace(0, 1, n_): V.append(np.c_[M+(kr[:, 0]-M)*s, kr[:, 1]+0*s])
V = np.array(V).reshape(-1, 2); m_ = len(kr); T = np.array([(i*m_+j, (i+1)*m_+j, i*m_+j+1) for i in range(n_-1) for j in range(m_-1)]+[(i*m_+j+1, (i+1)*m_+j, (i+1)*m_+j+1) for i in range(n_-1) for j in range(m_-1)]); V = np.c_[V, A(V[:, 0], V[:, 1])@wsp]
V, T = upr_(V, T, 150); V, T = grubo(V, T, .5); D2.bryla('p-zb-plaszczyzna-zucia', 'LP', V, T, 'przewod', cel=10**7, bl=.003, lt=1, p=3, l=LU, widok=[38, 14], sc=dict(mm=80, ukryj=USTA+['p-sl-podjezykowa'], pokaz=OB(ST))); R.scena('p-zb-zwarcie', widok=[62, 2], mm=70, ukryj=USTA+['p-zb-zwarcie-nozycowate', 'p-zb-zwarcie-obcegowate', 'p-zb-plaszczyzna-zucia'], pokaz=OB(ST))
s = PR['siekacze']; BW = dict(szkliwo='szkliwo', zebina='zebina', kostniwo='cement', miazga='miazga'); CW = dict(szkliwo=320, zebina=250, kostniwo=190, miazga=130); gk = s['gszkliwo'][0]; dk = s['dszkliwo'][0]; gt = gk[gk[:, 2].argmin()]; dt = dk[dk[:, 2].argmax()]; sty = lambda dy, dz: np.array([0, dy, dz])
# zwarcie nożycowate: dolny siekacz dosunięty do powierzchni podniebiennej górnego
from scipy.spatial import cKDTree
dy = 0.
for _ in range(60):
    if cKDTree(gk[abs(gk[:, 0]-gk[:, 0].max()) < 2]).query(dk+[0, dy, 0])[0].min() < .18: break
    dy -= .08
print('nożycowate: przykrycie', round(float(dt[2]-gt[2]), 1), 'mm, dosunięcie', round(dy, 2)); ob_ = sty(gt[1]-dt[1]+.15, gt[2]-dt[2]-.12)
for i, dd in (('p-zb-zwarcie-nozycowate', sty(dy, 0)), ('p-zb-zwarcie-obcegowate', ob_)):
    for n, b in BW.items():
        for l in 'gd': v, t = s[l+n]; D2.bryla(f'{i}-{l}-{n}', 'S', v+(dd if l == 'd' else 0), t, b, w=i, cel=CW[n], bl=.08, lt=1, p=3, widok=[90, 2], sc=dict(mm=50, ukryj=SAMO))
def ostre(m, cel, bl=.05, os_=0, x0=None):
    """rozdziela płaską ścianę przekroju od reszty bryły (własne normalne i światło), żeby cięcie było równe i ostre"""
    v, t = m; x0 = v[:, os_].max() if x0 is None else x0; r = uprosc([(np.asarray(v, 'f8'), np.asarray(t, 'i8'), cel, bl, .5)])[0]; v, t = zgrzej(np.asarray(r[0], 'f8'), np.asarray(r[1], 'i8'), 1e-4); pl = (v[t][:, :, os_] > x0-.02).all(1)
    if not pl.any() or pl.all(): return v, t
    a, b = zwarta(v, t[pl]), zwarta(v, t[~pl]); return polacz_(b, a)
# ——— model zęba w zębodole (przekrój) ———
m = PR['model']; ZM = m['_']['z']; X0 = float(ZM['o'][0]); MOD = ['zb-m-'+x for x in ('szkliwo', 'zebina', 'kostniwo', 'miazga', 'kosc', 'ozebna', 'dziaslo')]; bez = lambda *x: [q for q in MOD if q[5:] not in x]; SM = lambda mm=34, w=(84, 8), **k: dict(widok=list(w), sc=dict(mm=mm, ukryj=SAMO, pokaz=k.get('pokaz', MOD)))
for n, bar, i, cel in (('szkliwo', 'szkliwo', 'p-zb-szkliwo', 1050), ('zebina', 'zebina', 'p-zb-zebina', 900), ('kostniwo', 'cement', 'p-zb-kostniwo', 720), ('miazga', 'miazga', 'p-zb-miazga', 580), ('ozebna', 'dziaslo', 'p-zb-ozebna', 680), ('kosc', 'droga', 'p-zb-budowa-zeba', 600), ('dziaslo', 'warga', None, 520)):
    v, t = ostre(m[n], cel) if n != 'miazga' else m[n]; D2.bryla('zb-m-'+n, 'S', v, t, bar, w=i, tlo=0 if i else 1, cel=cel if n == 'miazga' else 10**7, bl=.05 if n == 'miazga' else .003, lt=1, p=3, **SM())
for i, n, cel, bar in (('p-zb-korona', 'korona', 420, 'plat1'), ('p-zb-szyjka', 'szyjka', 170, 'obszar'), ('p-zb-korzen', 'korzen', 420, 'plat4'), ('p-zb-wierzcholek-korzenia', 'wierzcholek', 110, 'obszar')): D2.bryla(i, 'S', *ostre(m[n], cel, .08), bar, cel=10**7, bl=.003, lt=1, p=3, **SM())
pw = Pw(*m['miazga']); v, t = m['jama']; hm = lambda P: P[:, 2]-ZM['o'][2]; mm_ = lambda P: ZM['o'][1]-P[:, 1]
sr1 = lambda P: np.abs(mm_(P)+.1)-6.2          # tylko ząb środkowy
L_('p-zb-komora', [tnij(v, t, lambda P: -2.7-hm(P), sr1)], bar='jama', cel=360, bl=.06, **SM(26, pokaz=bez('miazga'))); L_('p-zb-kanal', [tnij(v, t, lambda P: hm(P)+2.7, sr1)], bar='przewod', cel=360, bl=.06, **SM(26, pokaz=bez('miazga')))
v, t = m['miazga']; Rg = m['_']['rog']; L_('p-zb-uchylki-komory', [(lambda a: (odsun(a[0], a[1], .06), a[1]))(tnij(v, t, lambda P, B=B: np.linalg.norm(P-B, axis=1)-2.1, sr1)) for A, B in Rg], cel=260, bl=.05, **SM(24)); 
kan = m['_']['kan']
for K in kan: q = K[-3]+[.1, 0, 0]; E2.punkt('p-zb-otwor-szczytowy', 'S', q, n=[.6, 0, -1], r=.75, p=3, **SM(26))
for K, dv in zip(kan, (1, -1)):       # tętniczka i żyła w kanale i komorze
    for kol, o_ in (('t', -.12), ('z', .14)): q = rowno(krzywa(np.concatenate([K[::-6], [K[0]+[0, dv*.4, 2.2]], [K[0]+[0, dv*.9, 4.0]]]), .4), .4); q = np.concatenate([[K[-1]+[0, o_, -2.2]], q]); q[:, 1] += o_; q[:, 0] = X0+.50; E2.linia('p-zb-miazga', 'S', q, .10, kol, p=3)
# włókna na przekroju: kontury korzenia (f = 0) i ściany zębodołu
z = np.load(T3+'/cache/pok_zb_modelsdf.npz'); f, u, x0, hh = z['f'], z['u'], z['x0'], float(z['h']); ib = int(round((-.08-x0[1])/hh)); f2, u2, nr = gf(f[:, ib], .8), u[:, ib], z['nr'][:, ib]; gr_ = np.stack(np.gradient(f2, hh), -1); from scipy.ndimage import map_coordinates as mc; pr_ = lambda F, P: mc(np.asarray(F, 'f8'), ((np.asarray(P)-[x0[0], x0[2]])/hh).T, order=1, mode='nearest'); ko = lambda P: np.array([X0+.07+0*P[:, 0], ZM['o'][1]-P[:, 0], ZM['o'][2]+P[:, 1]]).T
def pasma(L, r=.075, n=3): S_ = [tasma(rowno(np.array(q), max(.2, np.linalg.norm(np.diff(np.array(q), axis=0), axis=1).sum()/n)), [1, 0, 0], r*2, r*1.4, 4) for q in L]; return polacz_(*S_)
W1 = []; NK = {}
for c in find_contours(f2, 0.):
    P = c*hh+[x0[0], x0[2]]; P = rown(P, max(8, int(np.linalg.norm(np.diff(P, axis=0), axis=1).sum()/.42)))
    for p in P:
        uu = float(pr_(u2, [p])[0]); 
        if uu > -1.9 or abs(p[0]) > 8.3: continue
        n = np.array([pr_(gr_[..., 0], [p])[0], pr_(gr_[..., 1], [p])[0]]); n /= np.linalg.norm(n)+1e-9; w = np.clip((-uu-1.9)/11, 0, 1); t_ = np.array([0, 1.]); sk_ = np.interp(w, [0, .18, .35, .8, 1], [-.5, -.1, .25, .55, .15]); W1.append(ko(np.array([p-n*.10, p+n*.24+t_*sk_*.28, p+n*.55+t_*sk_*.62])))
L_('p-zb-wiezadlo-zebodolowo-zebowe', [pasma(W1, .07, 2)], bar='wiezadlo', cel=99999, bl=.01, **SM(26))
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
        if len(P) > 40: P = rown(P[np.argmax(np.linalg.norm(np.diff(np.concatenate([P[-1:], P]), axis=0), axis=1)):], 26); OK_.append(np.c_[X0+P[:, 1]+.1, ZM['o'][1]-P[:, 0], np.full(26, ZM['o'][2]+hz)])
L_('p-zb-wlokna-okrezne', [tasma(q, [0, 0, 1], .30, .22, 4) for q in OK_ if np.linalg.norm(q[0]-q[-1]) > 2 or 1], bar='wiezadlo', cel=99999, bl=.01, widok=[56, 34], sc=dict(mm=20, ukryj=SAMO, pokaz=bez('dziaslo')))
q = min((p for c in find_contours(f2, .22) for p in (c*hh+[x0[0], x0[2]])), key=lambda p: abs(float(pr_(u2, [p])[0])+5)+9*(p[0] < 2)+9*(abs(p[0]) > 7)); E2.punkt('p-zb-wklinowanie', 'S', ko(np.array([q]))[0], n=[1, 0, 0], r=.8, p=3, **SM(28))
BZ = dict(widok=[84, 8], mm=30, ukryj=SAMO+['p-zb-korona', 'p-zb-szyjka', 'p-zb-korzen', 'p-zb-wierzcholek-korzenia', 'p-zb-komora', 'p-zb-kanal', 'p-zb-uchylki-komory', 'p-zb-korzen-policzkowy-przedni', 'p-zb-korzen-policzkowy-tylny', 'p-zb-korzen-podniebienny', 'p-zb-korzen-przedni', 'p-zb-korzen-tylny', 'p-zb-rowki-korzenia', 'p-zb-wklinowanie'], pokaz=MOD)
for b in D2.P.b:
    if b['i'] == 'p-zb-budowa-zeba': b['sc'] = BZ
R.scena('p-zb-osadzenie', widok=[62, 6], mm=74, ukryj=USTA+CIALO+['p-zb-zebodol', 'p-zb-ozebna', 'p-zb-wiezadlo-zebodolowo-zebowe', 'p-zb-wlokna-okrezne', 'p-zb-wlokna-dziaslowo-zebowe', 'p-zb-wlokna-miedzyzebowe', 'p-zb-wklinowanie'], pokaz=OB(ST))
# kości z zębodołami
for l, i, w in (('g', 'p-zb-wyrostek-zebodolowy', [22, -40]), ('d', 'p-zb-czesc-zebodolowa', [22, 44])):
    v, t, sc = KO[l]; r = uprosc([(np.asarray(v, 'f8'), np.asarray(t, 'i8'), 1430, .3, .5)])[0]; a = zgrzej(np.asarray(r[0], 'f8'), np.asarray(r[1], 'i8'), 1e-4); D2.bryla(i, 'LP', *a, 'kosc', cel=10**7, bl=.003, lt=1, p=3, l=LU, widok=w, sc=dict(mm=82, ukryj=SAMO))
    if l == 'd': sv = sc[cKDTree(v).query(a[0])[1]]; b = zwarta(a[0], a[1][(sv[a[1]] < .5).all(1)]); L_('p-zb-zebodol', [(odsun(*b, .16), b[1])], cel=10**7, bl=.003, widok=[30, 56], sc=dict(mm=72, ukryj=SAMO, pokaz=['p-zb-czesc-zebodolowa']))
print('zęby złożone', round(time.time()-t0), 's', flush=True)
exec(open(T3+'/pok_src/zb_zloz_slin.py').read())
# sceny: jedna na pozycję, na wierzchu pliku; linie i punkty rodzeństwa (oraz rodzeństwa rodzica) schowane, żeby nie prześwitywały
ROD, DZ_ = {}, {}
def _rod(q, r=None): ROD[q['id']] = r; DZ_[q['id']] = [c['id'] for c in q.get('c', [])]; [_rod(c, q['id']) for c in q.get('c', [])]
[_rod(q) for q in DRZ]; LIN = {q['i'] for P in R.P for q in P.e+P.pk if not q['i'].startswith('p-sl-przew')}; WID = {}
for P in R.P:
    for q in P.b+P.e+P.pk:
        if 'sc' in q: s_ = q.pop('sc'); R.sc.setdefault(q['i'], s_)
        if q.get('widok') and q['i'] not in WID: WID[q['i']] = q['widok']
for i, s_ in R.sc.items():
    r = ROD.get(i); q = [x for x in DZ_.get(r, []) if x != i]+(DZ_.get(ROD.get(r), []) if r and ROD.get(r) else [])+(DZ_[ROD.get(ROD.get(r))] if r and ROD.get(r) and ROD.get(ROD.get(r)) in DZ_ else []); q = [x for x in q if x in LIN and x != i]
    if i.startswith('p-zb') and i not in ZIDS and i not in ('p-zb-uzebienie-stale', 'p-zb-siekacze', 'p-zb-kly', 'p-zb-przedtrzonowe', 'p-zb-trzonowe', 'p-zb-zwarcie'): q = q+['zuchwa', 'szczeka', 'zwacz', 'policzkowy']
    if i.startswith('p-z'): q = q+SLI+['p-sl-przewody-podj-mniejsze']
    if i.startswith('p-zb') or i.startswith('p-sl') or i == 'p-zeby': s_['ukryj'] = list(dict.fromkeys(list(s_.get('ukryj', []))+q))
R.zapisz(); print(round(time.time()-t0), 's')
