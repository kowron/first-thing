"""POK usta: jama ustna, język, podniebienie, migdałki, gardło → pok/usta.json + cialo/wyjscie/pok-usta.json (narządy) i pok-usta-2.json (części, wnętrza, modele)
  python3 pok_src/us_pola.py (raz, 60 s: pola i światło)  →  python3 pok_src/usta.py (ok. 60 s)  →  python3 lib/pok.py sklej && python3 lib/pok.py sprawdz usta
  części: us_pola (wokselowe światło i bryły), us_jezyk, us_gardlo, us_usta; drzewo: usta_drzewo.py; podgląd bez silnika: us_podglad.py; w silniku: bash pok_src/podglad.sh pokusta …"""
import sys, os, time, pickle; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from us_pola import *; import us_pola, nar_p, wlokna; from nar_p import Region; import zol_wlokna as WL; from baza import rura as rura0
t0 = time.time(); R = Region('usta'); D2 = R.paczka(2); Q = pickle.load(open(T3+'/cache/us_pola.pkl', 'rb')); W, Pl = Q['W'], Q['Pl']; pole_ = np.load(T3+'/cache/us_pola.npz'); WLK = {}; G = {}
SW_ = ('warga', 'droga', 'sluzowka', 'krete', 'dziaslo', 'jezyk', 'miazga')
def B(id_, st, m, bar, p2=0, tlo=0, i=None, cel=1200, bl=.3, **k):
    if k.get('lt') and bar in SW_ and not tlo: k.setdefault('sw', 1)          # część z tej samej tkanki co otoczenie: po wyborze barwa wyróżnienia (silnik)
    v, t = np.asarray(m[0], 'f8'), np.asarray(m[1], 'i8')
    if len(m) > 2: WLK[id_] = (cKDTree(v), np.asarray(m[2], float), dict(sz=int(min(255, m[3])), dl=int(min(255, m[4]))))
    if not len(t): print('PUSTE', id_); return
    if p2 and cel < 1e6 and id_ not in ('us-swiatlo',): cel, bl = max(60, int(cel*.35)), bl*2.05          # drugi budżet trójkątów
    if cel < 1e6 and len(t) <= cel: cel = 10**7
    if cel >= 1e6: bl = .005
    G[id_] = (v, t, bar); (D2 if p2 else R).bryla(id_, st, v, t, bar, w=i, tlo=tlo, cel=cel, bl=bl, l=LU, **k)
def ob(id_, S_, *F, cel=260, d=.35, st='S', bar='obszar', bl=.2, **k):
    if id_ == 'p-zachylek-gardlowy': print('zachyłek', [(int((np.asarray(f(S_[0])) < 0).sum())) for f in F])
    v, t = tnij(*S_, *F)
    if not len(t): print('PUSTY OBSZAR', id_); return
    k_, l = skladowe(v, t); c = np.bincount(l, minlength=k_); v, t = zwarta(v, t[c[l] >= .12*c.max()]); B(id_, st, (odsun(v, t, d), t), bar, p2=1, lt=1, p=3, cel=cel, bl=bl, **k)
def dl_(P, r):
    """odległość od łamanej P (X, y, z) minus promień r (w węzłach): funkcja punktów siatki"""
    P = np.asarray(P, float); r = np.broadcast_to(np.asarray(r, float), (len(P),)); Q = rown(krzywa(P, .6), max(12, 4*len(P))); u = np.linspace(0, 1, len(Q)); s_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; rr = np.interp(u, s_/s_[-1], r)
    def f(v):
        X = v-[M, 0, 0]; w = np.full(len(X), 1e9)
        for a, b, ra, rb in zip(Q[:-1], Q[1:], rr[:-1], rr[1:]): e = b-a; t = np.clip((X-a)@e/max(e@e, 1e-9), 0, 1); w = np.minimum(w, np.linalg.norm(X-a-t[:, None]*e, axis=1)-ra-(rb-ra)*t)
        return w
    return f
def pas(id_, P, r, *F, cel=220, d=.3, st='S', **k): ob(id_, E['swiatlo_od'], dl_(P, r), *F, cel=cel, d=d, st=st, bl=.08, **k)          # łatka na ścianie światła wzdłuż linii P
KOTW = []
def kot(id_, m, p, st='LP'):
    """miejsce podpisu: najbliższy punkt siatki m (maleńki punkt, na którym staje kropka)"""
    q, _, n = Pw(np.asarray(m[0], 'f8'), np.asarray(m[1], 'i8')).naj([p]); KOTW.append((id_, st, q[0]+n[0]*.15, n[0]))
def pol(m): v, t = m; c = v[t].mean(1)[:, 0] > M; return zwarta(v, t[c])
def wzor(m, cel, bl=.25): r = uprosc([(np.asarray(m[0], 'f8'), np.asarray(m[1], 'i8'), cel, bl, .5)])[0]; return zgrzej(np.asarray(r[0], 'f8'), np.asarray(r[1], 'i8'), 1e-4)
def oba(m):
    v, t = np.asarray(m[0], 'f8'), np.asarray(m[1], 'i8'); q = (np.concatenate([v, v*[-1, 1, 1]+[LU, 0, 0]]), np.concatenate([t, t[:, ::-1]+len(v)])); return q if len(m) < 3 else (*q, np.concatenate([m[2], m[2]]), *m[3:])
from scipy.ndimage import map_coordinates
probka = lambda F, v: map_coordinates(F, ((v-S.x0)/H).T, order=1, mode='nearest')
class _S:
    def __getitem__(s, k): return {'S': S, 'ox': ox, 'oy': oy, 'oz': oz, 'Y': Y, 'Z': Z}[k]
PRZEG = ['lemiesz', 'kosc-sitowa', 'malzowina-dolna']; JAMY = ['p-jama-gardla', 'p-gardlo-czesc-nosowa', 'p-gardlo-czesc-ustna', 'p-gardlo-czesc-krtaniowa', 'p-jama-ustna-wlasciwa', 'p-przedsionek-ust', 'p-jama-policzkowa']
BROD = ['p-brodawki-nitkowate', 'p-brodawki-stozkowate', 'p-brodawki-grzybowate', 'p-brodawki-okolone', 'p-brodawki-lisciaste', 'p-mieszki-jezykowe', 'p-wal-kolisty']; U_GORA = ['p-podniebienie-twarde', 'p-podniebienie-miekkie', 'p-luk-jezykowo-podniebienny', 'p-luk-gardlowo-podniebienny', 'p-migdalek-podniebienny', 'p-dziaslo-gorne', 'p-zeby', 'zeby-gorne']; U_DOL = ['p-dziaslo-dolne', 'zeby-dolne']; ZW_ = ['p-zwieracz-gorny', 'p-zwieracz-srodkowy', 'p-zwieracz-dolny', 'p-szew-gardla', 'p-przestrzen-pozagardlowa']; U_TYL = ['p-gardlo', 'p-m-gardlowo-podniebienny', 'p-m-rylcowo-gardlowy', 'p-m-trabkowo-gardlowy']+ZW_
MPOD = ['p-m-dzwigacz-podniebienia', 'p-m-naprezacz-podniebienia', 'p-m-jezykowo-podniebienny', 'p-m-gardlowo-podniebienny', 'p-m-jezyczka', 'p-m-trabkowo-gardlowy']; MWN = MPOD+['p-m-brodkowo-jezykowy', 'p-m-gnykowo-jezykowy', 'p-m-rylcowo-jezykowy', 'p-m-podluzny-gorny', 'p-m-podluzny-dolny', 'p-m-poprzeczny-jezyka', 'p-m-pionowy-jezyka', 'p-m-rylcowo-gardlowy']; kk = 12.8/114; nr_ = np.hypot(1, kk); OTP = [0, round(-1/nr_, 5), round(-kk/nr_, 5), round((-103.9+kk*1500)/nr_, 3)]
_sw = uprosc([(W['swiatlo'][0], W['swiatlo'][1], 60000, .08, .5)])[0]; _sw = zgrzej(np.asarray(_sw[0], 'f8'), np.asarray(_sw[1], 'i8'), 1e-4); swo = (_sw[0], _sw[1][:, ::-1]); zL = Pw(*_sw); strop = lambda y: zL.rzut((M, y, 1492), (0, 0, 1))[0]
E = dict(kot=kot, pas=pas, oba=oba, probka=probka, swiatlo_od=swo, zL=zL, strop=strop, G=G, R=R, B=B, D2=D2, Pl=Pl, W=W, pole=pole_, ob=ob, pol=pol, wzor=wzor, J=wzor(W['jezyk'], 2050, .18), Jp=gf(pole_['J'].astype('f4'), .5), S_=_S(), rura=lambda P, r, n: (lambda q: (q[0].astype('f8'), q[1].astype('i8')))(rura0(np.array(P), np.broadcast_to(np.array(r, float), (len(P),)), n)), BROD=BROD, U_GORA=U_GORA, U_DOL=U_DOL, U_TYL=U_TYL, ZW_=ZW_, U_BOK=['p-m-policzkowy'], U_WN=JAMY+['p-m-gnykowo-jezykowy_'], M_ZEW=['p-m-brodkowo-jezykowy', 'p-m-gnykowo-jezykowy', 'p-m-rylcowo-jezykowy'],
    ST=dict(tnij=[1, 0, 0, -1.4], ukryj=PRZEG+BROD+MWN), CN=dict(tnij=[1, 0, 0, -1.4], ukryj=PRZEG+MWN), OT=dict(tnij=OTP, ukryj=JAMY+MWN+['p-przelyk']), OT2=dict(tnij=[*OTP[:3], round((-117.5+kk*1500)/nr_, 3)], ukryj=JAMY+MWN+['p-przelyk']), OT1=dict(tnij=[*OTP[:3], round((-106.5+kk*1500)/nr_, 3)], ukryj=JAMY+MWN+['p-przelyk']), DO=dict(mm=36, ukryj=U_GORA+U_TYL+MPOD, pokaz=['us-dolki', 'us-naglosnia', 'p-mieszki-jezykowe', 'p-jezyk']), CZ=dict(tnij=[0, 1, 0, 146.5], ukryj=BROD+MWN), CZ1=dict(tnij=[1, 0, 0, -1.4], ukryj=PRZEG+BROD+['p-jezyk', 'p-zeby', 'zeby']),
    OD=dict(mm=82, ukryj=['p-jezyk', 'p-dziaslo-dolne', 'zuchwa', 'zeby-dolne', 'p-gardlo']+BROD+ZW_, pokaz=['p-dziaslo-gorne', 'p-podniebienie-twarde', 'p-podniebienie-miekkie', 'p-luk-jezykowo-podniebienny', 'p-luk-gardlowo-podniebienny', 'p-migdalek-podniebienny', 'p-jezyczek', 'us-bok', 'ZGORNE']))
E['FA'] = dict(mm=72, ukryj=['p-jezyk', 'p-dziaslo-dolne', 'p-dziaslo-gorne', 'zuchwa', 'p-zeby', 'zeby']+BROD, pokaz=['us-bok', 'us-jezyk-opuszczony', 'us-gardlo-tyl', 'p-podniebienie-twarde', 'p-podniebienie-miekkie', 'p-jezyczek', 'p-luk-jezykowo-podniebienny', 'p-luk-gardlowo-podniebienny', 'p-migdalek-podniebienny'])
B('p-jezyk', 'S', E['J'], 'jezyk', p=1, cel=1e7, widok=[38, 30]); import us_jezyk, us_gardlo, us_usta
us_jezyk.dodaj(E); print('język', round(time.time()-t0), 's'); us_gardlo.dodaj(E); print('gardło', round(time.time()-t0), 's'); us_usta.dodaj(E); print('usta', round(time.time()-t0), 's')
# ——— tła scen: światło (przekroje), nagłośnia, język przyciśnięty ku dołowi, tylna ściana gardła widziana przez cieśń
B('us-swiatlo', 'S', W['swiatlo'], 'jama', p2=0, tlo=1, cel=5800, bl=.7); B('us-naglosnia', 'S', zodd('o-naglosnia'), 'sluzowka', p2=1, tlo=1, cel=700, bl=.1)
v = E['J'][0].copy(); u = np.clip((-112-v[:, 1])/24, 0, 1); u = u*u*(3-2*u); v[:, 2] -= 12.5*u*np.clip((v[:, 2]-1434)/22, 0, 1); B('us-jezyk-opuszczony', 'S', (v, E['J'][1]), 'jezyk', p2=1, tlo=1, cel=900, bl=.35)
ts = tnij(*W['w-sluzowa'], lambda q: q[:, 2]-1476, lambda q: 1434-q[:, 2], lambda q: -103-q[:, 1]); B('us-gardlo-tyl', 'S', ts, 'sluzowka', p2=1, tlo=1, cel=420, bl=.3)
bok_ = [krzywa([(M+x+4.2*np.clip((-122-y)/10, 0, 1)-2.*np.clip((y+106)/8, 0, 1), y, z) for z, x in ((1442.5, 18.4), (1448, 19.4), (1454, 19.9), (1460, 19.5), (1465.5, 18.2), (1470, 15.6), (1472.5, 12.4))], 1.2) for y in np.linspace(-133, -98, 13)]; B('us-bok', 'LP', plachta(bok_, 1.4, .9), 'sluzowka', p2=1, tlo=1, cel=760, bl=.25)          # boczna ściana cieśni gardła, w którą wtapiają się łuki i brzeg podniebienia
# ——— sceny pozycji zbiorczych
SC = R.scena; ST, OT = E['ST'], E['OT']; WK = JAMY+E['MP']+E['M_ZEW']+['p-m-podluzny-dolny', 'p-m-podluzny-gorny', 'p-m-poprzeczny-jezyka', 'p-m-pionowy-jezyka', 'p-m-policzkowy', 'p-przestrzen-pozagardlowa', 'p-m-rylcowo-gardlowy']
B('p-jama-ustna', 'S', W['j-usta'], 'plat2', p2=1, p=2, lt=1, cel=1500, bl=.4, widok=[-90, 4]); SC('p-jama-ustna', tnij=ST['tnij'], widok=[-90, 4], mm=120, ukryj=PRZEG+WK+BROD); SC('p-podniebienie', widok=[0, -70], **{**E['OD'], 'mm': 88, 'ukryj': E['OD']['ukryj']+E['MP']}); SC('p-wargi', widok=[-52, 5], tnij=[1, 0, 0, 6.], mm=92, ukryj=E['ST']['ukryj']+['p-m-policzkowy', 'p-bruzda-nosowo-wargowa', 'p-bruzda-brodkowo-wargowa', 'p-katy-ust', 'p-szpara-ustna', 'p-mm-proste-wargi', 'p-kolo-tetnicze-ust', 'p-ciesn-gardla', 'p-warga-czesc-skorna', 'p-warga-czesc-sluzowa', 'p-warga-czesc-kosmkowata', 'p-rynienka-wargowa', 'p-guzek-wargi-gornej', 'p-m-okrezny-ust', 'p-gruczoly-wargowe'], pokaz=['p-warga-czesc-posrednia']); SC('p-policzki', widok=[70, 6], mm=118, jedna=1, pelne=['zuchwa', 'szczeka', 'kosc-jarzmowa'], ukryj=['zwacz', 'slinianka-przyuszna', 'szeroki-szyi'], pokaz=['p-policzek-skora', 'p-poduszeczka-tluszczowa', 'p-powiez-policzkowo-gardlowa', 'p-gruczoly-policzkowe', 'p-gruczoly-trzonowe', 'p-policzek-blona-sluzowa', 'p-zeby', 'p-dziaslo-gorne', 'p-dziaslo-dolne']); SC('p-dziasla', widok=[24, 4], mm=88, pokaz=['p-zeby'])
SC('p-okolica-podjezykowa', **{k: v for k, v in E['PU'].items()}); SC('p-przepona-jamy-ustnej', widok=[24, -42], mm=95, szklo=['zuchwa', 'p-dziaslo-dolne'], ukryj=['p-jezyk']+U_GORA+BROD); SC('p-brodawki-jezykowe', widok=[0, 58], mm=62, ukryj=U_GORA, pokaz=['us-naglosnia', 'p-jezyk']); SC('p-faldy-jezykowo-naglosniowe', widok=[172, 52], **E['DO']); SC('p-gruczoly-jezyka', widok=[70, 16], mm=78, szklo=['p-jezyk'], ukryj=U_GORA+BROD+U_DOL)
MZ = dict(mm=100, ukryj=['p-jezyk', 'p-dziaslo-dolne', 'p-dziaslo-gorne']+U_GORA+BROD, szklo=['zuchwa', 'p-zeby', 'zeby', 'szczeka', 'slinianka', 'p-slinianki', 'p-m-zuchwowo-gnykowy'])
SC('p-miesnie-jezyka', widok=[80, 8], **{**MZ, 'ukryj': MZ['ukryj']+['p-m-poprzeczny-jezyka', 'p-m-pionowy-jezyka']}); SC('p-miesnie-zewnetrzne-jezyka', widok=[80, 6], **MZ); SC('p-miesnie-wewnetrzne-jezyka', widok=[8, 8], **E['WEW']); SC('p-miesnie-podniebienia', widok=[166, 14], **E['PT'])
SC('p-gardlo', widok=[-90, 4], tnij=ST['tnij'], mm=170, ukryj=PRZEG+WK+BROD); SC('p-pierscien-gardlowy', widok=[-34, 14], mm=78, ukryj=['p-jezyk', 'p-gardlo', 'p-podniebienie-miekkie', 'p-podniebienie-twarde', 'p-luk-jezykowo-podniebienny', 'p-luk-gardlowo-podniebienny', 'p-dziaslo-gorne', 'p-dziaslo-dolne']+ZW_+E['MP']+['p-m-rylcowo-gardlowy'], szklo=['zuchwa'], pokaz=['p-migdalek-podniebienny', 'p-migdalek-gardlowy', 'p-migdalek-trabkowy', 'p-mieszki-jezykowe'])
SC('p-sciana-gardla', widok=[180, 4], **E['WS']); SC('p-miesnie-gardla', widok=[160, 6], mm=140); SC('p-zwieracze-gardla', widok=[150, 6], mm=135, ukryj=['p-m-rylcowo-gardlowy']); SC('p-dzwigacze-gardla', widok=[165, 8], mm=125, szklo=ZW_[:3]+['p-gardlo'], pokaz=['p-m-gardlowo-podniebienny'])
pg = [(0, -112.5, 1447), (8, -112, 1448.5), (14.4, -110.4, 1451), (15.4, -108.4, 1458), (14.6, -106.6, 1468), (12, -105.4, 1482), (10.6, -106, 1491), (7.4, -104, 1497), (0, -103.8, 1498)]; q = krzywa([(M+a, b, c) for a, b, c in pg], 1.); R.linia('p-pierscien-gardlowy', 'S', np.vstack([q, (q*[-1, 1, 1]+[LU, 0, 0])[::-1]]), 1.1, p=3, lt=0, widok=[-34, 14])
# ——— linie i punkty rodzeństwa i potomków nie zaśmiecają scen większych pozycji
DRZ = {}
def spis(n, od=None): DRZ[n['id']] = (od, [c['id'] for c in n.get('c', [])]); [spis(c, n['id']) for c in n.get('c', [])]
[spis(n) for n in json.load(open(T3+'/pok_dane/usta.json'))['wezly']]; DRZ['p-jama-ustna'][1].extend(['p-jezyk', 'p-podniebienie']); potom = lambda i: [i]+[x for c in DRZ[i][1] for x in potom(c)]; DUZE = {'p-jama-ustna', 'p-jezyk', 'p-gardlo', 'p-gardlo-czesc-nosowa', 'p-wargi', 'p-podniebienie', 'p-podniebienie-miekkie', 'p-przedsionek-ust', 'p-gardlo-blona-wloknista', 'p-powierzchnia-dolna-jezyka', 'p-trzon-jezyka', 'p-gardlo-czesc-krtaniowa', 'p-podniebienie-twarde'}; LIN = {e['i'] for P_ in R.P for e in P_.e } | {e['i'] for P_ in R.P for e in P_.pk}
for P_ in R.P:
    for q in (P_.b, P_.e, P_.pk):
        for c in q:
            i = c['i']; od = DRZ[i][0]; ro = LIN & set(DRZ[od][1] if od in DRZ else []) if od in DUZE or od is None else set(); d = (ro | (LIN & set(potom(i)) if i in DUZE else set()))-{i}
            if i != 'p-jama-ustna' and not (c.get('sc') or {}).get('tnij'): d = set(d) | {'p-jama-ustna', 'p-jama-ustna-wlasciwa', 'p-przedsionek-ust', 'p-jama-policzkowa'}
            d = d-{i}
            if d: sc = dict(c.get('sc') or {}); sc['ukryj'] = list(dict.fromkeys(list(sc.get('ukryj') or [])+sorted(d-set(sc.get('pokaz') or ())))); c['sc'] = sc
for i in ('p-jama-ustna', 'p-gardlo', 'p-podniebienie'): R.sc[i]['ukryj'] = list(dict.fromkeys(R.sc[i]['ukryj']+sorted(LIN & set(potom(i)))))
R.sc['p-okolica-podjezykowa']['ukryj'] = R.sc['p-okolica-podjezykowa']['ukryj']+['p-szpara-ustna', 'p-ciesn-gardla']; R.sc['p-jezyk'] = dict(mm=82, ukryj=E['M_ZEW']+['p-m-podluzny-dolny', 'p-m-podluzny-gorny', 'p-m-poprzeczny-jezyka', 'p-m-pionowy-jezyka']+sorted(LIN & set(potom('p-jezyk')))+['p-szpara-ustna', 'p-ciesn-gardla'], widok=[38, 30])
fz = T3+'/pok/zeby.json'
if os.path.exists(fz):          # „p-zeby” w moich scenach = zęby stałe regionu zeby (każdy ząb to osobna bryła)
    zb = [c for c in json.load(open(fz))['b'] if re_.match(r'p-zb-(siekacz|kiel|przedtrzonowy|trzonowy)-(gorny|dolny)', c['i']) and not c.get('lt')]; OBZ, IDZ = sorted({c.get('ob', c['i']) for c in zb if not str(c.get('ob')).endswith('korzen')}), sorted({c['i'] for c in zb});          # w scenach same korony: korzenie tkwią w kości
    print('zęby w scenach:', len(OBZ))
    if OBZ:
        for sc in [c['sc'] for P_ in R.P for q in (P_.b, P_.e, P_.pk) for c in q if c.get('sc')]+list(R.sc.values()):
            if 'ZGORNE' in (sc.get('pokaz') or []): sc['pokaz'] = [x for x in sc['pokaz'] if x != 'ZGORNE']+[x for x in OBZ if '-gorny' in x]
            for k, L in (('pokaz', OBZ), ('ukryj', IDZ), ('szklo', IDZ)):
                if 'p-zeby' in (sc.get(k) or []): sc[k] = [x for x in sc[k] if x != 'p-zeby']+L+(['p-zeby'] if k != 'pokaz' else [])
fz = T3+'/pok/zeby.json'          # linie i przewody regionu zeby nie rysują się w przekrojach całej jamy ustnej (po zmianie regionu zeby puścić usta.py jeszcze raz)
if os.path.exists(fz):
    dz = json.load(open(fz)); LZ = sorted({c['i'] for k in ('e', 'pk') for c in dz.get(k, [])})
    for i in ('p-jama-ustna', 'p-gardlo', 'p-podniebienie', 'p-jezyk', 'p-miesnie-wewnetrzne-jezyka', 'p-okolica-podjezykowa'): R.sc[i]['ukryj'] = list(dict.fromkeys(list(R.sc[i].get('ukryj') or [])+LZ)); print('linie regionu zeby w ukryj:', len(LZ)) if i == 'p-jama-ustna' else None
if os.path.exists(fz):          # szkliste przewody ślinianek nie przecinają scen, w których nic do nich nie uchodzi
    RZ = sorted({c['i'] for c in dz.get('e', []) if not c.get('l') and not c.get('lt')}); print('rury regionu zeby:', RZ)
    zost = ('p-brodawka-slinowa-gorna', 'p-brodawka-podjezykowa', 'p-fald-podjezykowy'); wid_ = set()
    for sc, i in [(c['sc'], c['i']) for P_ in R.P for q in (P_.b, P_.e, P_.pk) for c in q if c.get('sc')]+[(sc, i) for i, sc in R.sc.items()]:
        if i not in zost and id(sc) not in wid_: wid_.add(id(sc)); sc['ukryj'] = list(dict.fromkeys(list(sc.get('ukryj') or [])+RZ+[x for x in ('p-lancuch-okolomigdalkowy', 'p-splot-gardlowy', 'p-kolo-tetnicze-ust', 'p-sploty-zylne-gardla') if x != i]+(['p-wargi'] if not re_.match('p-(warg|wargi|rynien|guzek-w|katy|bruzda-(nos|brod)|szpara|kolo|m-okr|mm-pro|gruczoly-war)', i) else [])))
for id_, st, p, n in KOTW:          # miejsca podpisów: scena ta sama co przy bryle
    w = next((c for P_ in R.P for c in P_.b if c['i'] == id_), {}); D2.P.punkt(id_, st, p, n=n, r=.05, l=LU, p=3, lt=1, **({'widok': w['widok']} if w.get('widok') else {}))
for i, q in R.sc.items():
    if not q.get('tnij'): q['ukryj'] = list(dict.fromkeys((q.get('ukryj') or [])+['p-jama-ustna', 'p-jama-ustna-wlasciwa', 'p-przedsionek-ust', 'p-jama-policzkowa']))
# ——— zapis z włóknami mięśni
_w3 = [(m[0], *wlokna.wlokna(m[0], np.asarray(m[1], 'i8'))) for m in E['ms3'] if len(m[1])]; WLK['us-w-miesnie'] = (cKDTree(np.concatenate([q[0] for q in _w3])), np.concatenate([q[1] for q in _w3])*[1, 1, 1, 0], _w3[0][2])
def zlacz(ob_, L): WLK[ob_] = (cKDTree(np.concatenate([q[0] for q in L])), np.concatenate([np.asarray(q[1], float) for q in L]), L[0][2])
zlacz('us-wew-miesnie', [(np.asarray(m[0]), np.asarray(m[2], float)*[1, 1, 1, 0], dict(sz=int(min(255, m[3])), dl=int(min(255, m[4])))) for m in E['PRZW']])
BEZ_SC = ('p-zwieracz', 'p-m-gardlowo-podniebienny', 'p-m-zuchwowo')
def fw(ob_, v, t):
    if ob_ in WLK: tr, w, d = WLK[ob_]; return w[tr.query(v)[1]], d
    try: w, d = wlokna.wlokna(v, np.asarray(t, 'i8')); return (w*[1, 1, 1, 0] if ob_.startswith(BEZ_SC) else w), d
    except Exception as e: return np.tile([0, 128, 128, 0.], (len(v), 1)), dict(sz=20, dl=40)
R.P[0].zapisz = lambda: WL.zapisz(R.P[0], fw); D2.P.zapisz = lambda: WL.zapisz(D2.P, fw)
pickle.dump(dict(b=G, e=[dict(i=e['i'], os=e['os'], r=e['r']) for P_ in R.P for e in P_.e]), open(T3+'/cache/pok_usta.pkl', 'wb')); R.zapisz(); print('razem', round(time.time()-t0), 's'); tr = sorted(((o['nt']*(2 if o.get('l') is not None else 1), o['id']) for k in ('pok-usta', 'pok-usta-2') for o in json.load(open(f'{T3}/cialo/wyjscie/{k}.json'))['ob']), reverse=True); print('najcięższe', tr[:46]); print('małe', sum(a for a, _ in tr[46:]))
