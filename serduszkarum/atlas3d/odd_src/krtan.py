"""Krtań (i gardło krtaniowe): chrząstki z częściami, połączenia, mięśnie, jama krtani jako pole odległości (woksele). Paczka odd-krtan."""
from nar_g import *
P = Paczka('odd-krtan'); M = -.65; LU = 2*M                    # płaszczyzna pośrodkowa krtani x = M; lustro x' = LU − x
def X(v): return v[:, 0]-M
def f_(x): return pliki(x)[0]
def naj(v, ma, f): i = np.where(ma)[0]; return v[i[np.argmin(f[i])]]
def nor(v, t, k, prog): n = normalne(v, t); return prog-n@(np.array(k, float)/np.linalg.norm(k))
def wzorzec(v, t, cel, bl=.25): r = uprosc([(np.asarray(v, 'f8'), np.asarray(t, 'i8'), cel, bl, .5)])[0]; return zgrzej(np.asarray(r[0], 'f8'), np.asarray(r[1], 'i8'), 1e-4)
GOT = 1e7          # siatki już uproszczone: łatki cięte z tych samych trójkątów co podłoże nie przenikają się z nim i mają równe brzegi
def obsz(id_, st, S, *F, cel=GOT, d=.28, gest=0, bar='obszar', lt=1, gr=0., **k):
    v, t = tnij(*(zagesc(*S, gest)[:2] if gest else S), *F)
    if not len(t): print('PUSTY OBSZAR', id_); return
    k_, l = skladowe(v, t); c = np.bincount(l, minlength=k_); v, t = zwarta(v, t[c[l] >= .12*c.max()]); v = odsun(v, t, d); v, t = grubo(v, t, gr) if gr else (v, t); P.bryla(id_, st, v, t, bar, cel=cel, l=LU, bl=.12, lt=lt, **k)
def odl(S): tr = cKDTree(zagesc(S[0], S[1], .3)[0]); return lambda v: tr.query(v)[0]
sceny = {}
W0, WB, WT, WG, WP = [0, 8], [90, 5], [180, 10], [0, 70], [90, 0]    # kierunki patrzenia
WYPK = ['o-przedsionek-krtani', 'o-jama-posrednia', 'o-jama-podglosniowa', 'o-kieszonka-krtaniowa', 'o-woreczek-krtaniowy', 'o-czesc-nosowa-gardla', 'o-czesc-ustna-gardla', 'o-czesc-krtaniowa-gardla']          # wypełnienia: w przekroju ściany rysuje jedno ciągłe światło (swiatlo-krtani, swiatlo-gardla)
WLOK = ['o-stozek-sprezysty', 'o-wiezadlo-pierscienno-tarczowe', 'o-blona-czworokatna', 'o-wiezadlo-glosowe', 'o-wiezadlo-kieszonki', 'o-zachylek-gruszkowaty']; SLUZ = ['o-blona-sluzowa-krtani', 'o-przedsionek-krtani', 'o-jama-posrednia', 'o-jama-podglosniowa', 'o-kieszonka-krtaniowa', 'o-woreczek-krtaniowy', 'o-fald-glosowy', 'o-fald-kieszonki', 'o-wargi-glosowe', 'o-guzek-naglosniowy', 'o-gruczoly-krtaniowe', 'o-naglosnia', 'o-zachylek-gruszkowaty', 'o-fald-nalewkowo-naglosniowy', 'o-guzek-rozkowaty', 'o-guzek-klinowaty', 'o-szpara-glosni', 'o-czesc-miedzybloniasta', 'o-czesc-miedzychrzastkowa', 'o-szpara-przedsionka', 'swiatlo-krtani']+WYPK[5:]
TNW = dict(tnij=[1, 0, 0, round(-M, 2)], ukryj=SLUZ+['o-m-tarczowo-naglosniowy', 'o-m-tarczowo-nalewkowy-zewnetrzny', 'o-m-nalewkowo-naglosniowy', 'o-m-pierscienno-nalewkowy-boczny', 'o-m-kieszonki-krtaniowej', 'o-m-glosowy', 'o-m-nalewkowo-glosowy', 'o-m-tarczowo-glosowy', 'o-chrzastka-klinowata', 'o-fald-jezykowo-naglosniowy-posrodkowy', 'o-faldy-jezykowo-naglosniowe-boczne', 'o-faldy-gardlowo-naglosniowe', 'o-dolek-naglosniowy'])          # przekrój bez śluzówki: błony, więzadła, powierzchnie chrząstek od środka
TNIJ = dict(tnij=[1, 0, 0, round(-M, 2)], ukryj=WLOK+WYPK+['o-gruczoly-krtaniowe', 'o-chrzastka-klinowata', 'o-faldy-gardlowo-naglosniowe', 'o-fald-jezykowo-naglosniowy-posrodkowy', 'o-faldy-jezykowo-naglosniowe-boczne', 'o-dolek-naglosniowy'])                          # zostaje lewa połowa (x ≥ M): przyśrodek widać od prawej strony
WC = [-90, 6]
# ---------------------------------------------------------------- chrząstki
T = baza_('Thyroid cartilage', .8, .5); C = baza_('Cricoid cartilage', .8, .5); E = baza_('Epiglottis', .8, .3); A = baza_('Left arytenoid cartilage', .35, .25); RO = baza_('Left corniculate cartilage', .3, .2); KL = baza_('Left cuneiform cartilage', .3, .2); G = baza_('FJ3201', 1.2, .5); Tw, Cw, Aw, Ew = wzorzec(*T, 2700), wzorzec(*C, 1900), wzorzec(*A, 900), wzorzec(*E, 1700)
P.bryla('o-chrzastka-tarczowata', 'S', *Tw, 'chrzastka', cel=GOT, p=2, widok=[25, 8]); P.bryla('o-chrzastka-pierscieniowata', 'S', *Cw, 'chrzastka', cel=GOT, p=2, widok=[150, 15])
P.bryla('o-chrzastka-naglosniowa', 'S', *Ew, 'chrzastka', cel=GOT, p=2, widok=[180, 15]); P.bryla('o-chrzastki-nalewkowate', 'LP', *Aw, 'chrzastka', cel=GOT, l=LU, p=2, widok=[180, 15])
P.bryla('o-chrzastki-rozkowate', 'LP', *RO, 'chrzastka', cel=300, l=LU, p=2, widok=[180, 20]); P.bryla('o-chrzastka-klinowata', 'LP', *KL, 'chrzastka', cel=260, l=LU, p=2, widok=[180, 25])
v, t = T; x = X(v); nT = normalne(v, t); rg = (v[:, 1] > -97.5) & (v[:, 2] > 1417.5); rd = (v[:, 1] > -98) & (v[:, 2] < 1399.2)
F_rg = lambda q: np.maximum(-97.5-q[:, 1], 1417.5-q[:, 2]); F_rd = lambda q: np.maximum(-98.-q[:, 1], q[:, 2]-1399.2); F_ply = lambda q: np.maximum.reduce([1.2-X(q), -F_rg(q), -F_rd(q)])
obsz('o-plytka-tarczowatej', 'LP', Tw, F_ply, widok=[50, 5]); obsz('o-rog-gorny', 'LP', Tw, lambda q: np.maximum(F_rg(q), -X(q)), widok=[100, 5]); obsz('o-rog-dolny', 'LP', Tw, lambda q: np.maximum(F_rd(q), -X(q)), widok=[110, 0])
zew = (.86, -.5, 0)
def zN(S, k, pr): n = normalne(*S); tr = cKDTree(S[0]); return lambda q: pr-n[tr.query(q)[1]]@(np.array(k, float)/np.linalg.norm(k))
obsz('o-powierzchnia-zewnetrzna-tarcz', 'LP', Tw, lambda q: np.maximum(F_ply(q), zN(T, zew, .2)(q)), widok=[55, 5]); obsz('o-powierzchnia-wewnetrzna-tarcz', 'LP', Tw, lambda q: np.maximum(F_ply(q), zN(T, zew, -.2)(q)*-1), widok=[-100, 10], sc=TNW)
def grzbiet(S, u, w, zakres, maska=None, znak=1, krok=1.):
    """linia skrajnych (wzdłuż osi w) punktów siatki w kolejnych pasach osi u"""
    v = S[0]; L = []; a, b = zakres
    for s in np.arange(min(a, b), max(a, b)+.01, krok):
        m = np.abs(v[:, u]-s) < krok*.75
        if maska is not None: m &= maska
        if m.any(): L.append(v[np.where(m)[0][np.argmax(znak*v[m][:, w])]])
    return np.array(L if a < b else L[::-1])
def gl(P_, n=3, krok=.5, od=None, nad=.3):
    from scipy.ndimage import gaussian_filter1d as g
    Q = np.array(P_, float); a, b = Q[0].copy(), Q[-1].copy(); Q = g(Q, n*.5, axis=0, mode='nearest'); Q[0], Q[-1] = a, b; Q = rowno(krzywa(Q, krok), krok)
    if od is not None: Q = Q+od*nad
    return Q
mt = ~rg & ~rd; UP = np.array([0, 0, 1.])
L = grzbiet(T, 0, 2, (M+2.5, 17.4), mt & (v[:, 1] < -96.5)); P.linia('o-brzeg-gorny-tarcz', 'LP', gl(L, od=UP), .5, l=LU, widok=[40, 25])
L = grzbiet(T, 0, 2, (M-6.5, M+6.5), mt & (v[:, 1] < -108)); wc = L[np.argmin(L[:, 2])]; P.linia('o-wciecie-tarczowe-gorne', 'S', gl(L, 2, od=UP), .55, widok=[0, 20])
L = grzbiet(T, 0, 2, (M+.6, 16.), mt & (v[:, 1] < -97.), -1); P.linia('o-brzeg-dolny-tarcz', 'LP', gl(L, od=-UP), .5, l=LU, widok=[40, -15])
L = grzbiet(T, 2, 1, (1399.6, 1417.2), x > 5); P.linia('o-brzeg-tylny-tarcz', 'LP', gl(L, od=np.array([0, 1., 0])), .5, l=LU, widok=[140, 5])
L = grzbiet(T, 2, 1, (1395., wc[2]-.3), np.abs(x) < 1.6, -1, .7); L[:, 0] = M; P.linia('o-kat-tarczowatej', 'S', gl(L, od=np.array([0, -1., 0])), .6, widok=[20, 5])
wyn = L[np.argmin(L[:, 1])]; obsz('o-wyniosc-krtaniowa', 'S', Tw, kula(L[-1]+[0, 0, -2.4], 5.2), lambda q: q[:, 1]+117.2, gest=1.5, p=2, widok=[30, 5])
zT = Pw(*T); gg = zT.rzut((40, -98, 1417.), (-1, 0, 0)); gg = gg[0] if len(gg) else np.array([18, -97, 1417]); gd = zT.rzut((14, -140, 1398.8), (0, 1, 0)); 
Ld = grzbiet(T, 0, 2, (M+1, 15.), mt & (v[:, 1] < -99.), -1); gd = Ld[np.argmin(np.linalg.norm(Ld-[10.5, -106, 1396], axis=1))]
P.linia('o-kresa-skosna', 'LP', zT.linia([gg+[0, -1.2, -1.], (gg+gd)/2+[3.5, -2.5, 0], gd+[.6, -.4, 1.2]], .6, .3), .55, l=LU, widok=[60, 5]); print('guzki', gg, gd, 'wcięcie', wc, 'wyniosłość', wyn)
obsz('o-guzek-tarczowy-gorny', 'LP', Tw, kula(gg+[0, -.8, -.8], 2.), gest=1.1, widok=[70, 5]); obsz('o-guzek-tarczowy-dolny', 'LP', Tw, kula(gd+[.4, -.3, .8], 2.), gest=1.1, widok=[50, 0])
# pierścieniowata
v, t = C; x = X(v); F_l = lambda q: q[:, 1]+101.3
obsz('o-luk-pierscieniowatej', 'S', Cw, F_l, widok=[0, 10]); obsz('o-plytka-pierscieniowatej', 'S', Cw, lambda q: -F_l(q), widok=[180, 15])
L = grzbiet(C, 2, 1, (1388.6, 1402.8), np.abs(x) < 1., 1, .8); L[:, 0] = M; P.linia('o-grzebien-posrodkowy', 'S', gl(L, od=np.array([0, 1., 0])), .6, widok=[180, 5])
def obwod(S, znak, n=72, sr=(M, -102.)):
    v = S[0]; a = np.arctan2(v[:, 1]-sr[1], v[:, 0]-sr[0]); r = np.hypot(v[:, 1]-sr[1], v[:, 0]-sr[0]); L = []
    for s in np.linspace(-np.pi, np.pi, n, endpoint=False):
        m = np.abs((a-s+np.pi) % (2*np.pi)-np.pi) < np.pi/n*1.3
        if m.any(): L.append(v[np.where(m)[0][np.argmax(znak*v[m][:, 2])]])
    L = np.array(L); from scipy.ndimage import gaussian_filter1d as g; return g(L, 1.2, axis=0, mode='wrap')
def petla(L): return np.vstack([L, L[:1]])
Bg, Bd = obwod(C, 1), obwod(C, -1); P.linia('o-brzeg-gorny-pierscien', 'S', rowno(petla(Bg+[0, 0, .3]), .8), .5, widok=[20, 35]); P.linia('o-brzeg-dolny-pierscien', 'S', rowno(petla(Bd-[0, 0, .3]), .8), .5, widok=[20, -25])
dA, dC, dT, dR = odl(A), odl(C), odl(T), odl(RO); obsz('o-powierzchnia-stawowa-nalewkowa', 'LP', Cw, lambda q: np.maximum(dA(q)-1.5, -X(q)), widok=[170, 40], sc=dict(ukryj=['o-chrzastki-nalewkowate', 'o-m-nalewkowy-poprzeczny', 'o-m-nalewkowy-skosny']))
# nalewkowata
v, t = A; lo, hi = v.min(0), v.max(0); print('nalewkowata', lo.round(1), hi.round(1)); nA = lambda k, p_: zN(A, k, p_)
obsz('o-podstawa-nalewkowatej', 'LP', Aw, nA((0, 0, -1), .45), widok=[150, -30]); obsz('o-powierzchnia-tylna-nalewk', 'LP', Aw, nA((0, 1, .1), .5), widok=[180, 10])
obsz('o-powierzchnia-przysrodkowa-nalewk', 'LP', Aw, nA((-1, 0, 0), .55), widok=[-90, 10], sc=TNW); FPB = lambda q: np.maximum(nA((.72, -.68, .1), .35)(q), lo[2]+.9-q[:, 2]); obsz('o-powierzchnia-przednio-boczna', 'LP', Aw, FPB, widok=[50, 15], sc=dict(ukryj=['o-chrzastka-tarczowata']))
wg = v[np.argmin(v[:, 1])]; wm = v[np.argmax(v[:, 0]*1.+v[:, 1]*.55-v[:, 2]*.35)]; sz = v[np.argmax(v[:, 2])]; print('wyr. głosowy', wg, 'mięśniowy', wm, 'szczyt', sz)
UT = dict(ukryj=['o-chrzastka-tarczowata']); obsz('o-wyrostek-glosowy', 'LP', Aw, lambda q: q[:, 1]-(wg[1]+3.), widok=[60, 35], sc=UT); obsz('o-wyrostek-miesniowy', 'LP', Aw, kula(wm, 2.3), gest=.7, widok=[150, 15]); obsz('o-szczyt-nalewkowatej', 'LP', Aw, lambda q: sz[2]-1.7-q[:, 2], widok=[150, 20])
zA = Pw(*A); kp = np.array([.72, -.68, .1]); kp /= np.linalg.norm(kp); bok = np.cross(UP, kp); sA = np.array([(wg[0]+wm[0])/2, (wg[1]+wm[1])/2, 0])
def naA(u, w):      # punkt powierzchni przednio-bocznej: u = 0 przód … 1 tył, w = 0 dół … 1 góra
    p = sA+(u-.5)*np.linalg.norm((wm-wg)[:2])*np.array([wm[0]-wg[0], wm[1]-wg[1], 0])/np.linalg.norm((wm-wg)[:2]); p[2] = lo[2]+w*(hi[2]-lo[2]); q = zA.rzut(p+kp*12, -kp); return q[0] if len(q) else zA.naj(p)[0][0]
kA = [naA(.38, .62), naA(.55, .72), naA(.72, .58), naA(.72, .42), naA(.5, .36)]; P.linia('o-grzebien-lukowaty', 'LP', zA.linia(kA, .3, .2), .28, l=LU, widok=[50, 15], sc=UT)
obsz('o-wzgorek', 'LP', Aw, kula(naA(.36, .6), .95), gest=.45, widok=[50, 15], sc=UT); obsz('o-dolek-trojkatny', 'LP', Aw, kula(naA(.57, .55), 1.0), gest=.45, widok=[50, 15], sc=UT); obsz('o-dolek-podluzny', 'LP', Aw, kula(naA(.5, .2), 1.25), gest=.45, widok=[50, 10], sc=UT)
# nagłośniowa
v, t = E; x = X(v); obsz('o-powierzchnia-przednia-nagl', 'S', Ew, zN(E, (0, -1, .1), .25), widok=[0, 20], sc=dict(szklo=['o-blona-tarczowo-gnykowa', 'o-cialo-tluszczowe-krtani'])); obsz('o-powierzchnia-tylna-nagl', 'S', Ew, zN(E, (0, 1, .1), .25), widok=[180, 15])
obsz('o-czesc-nadgnykowa', 'S', Ew, lambda q: 1429.-q[:, 2], widok=[160, 15]); obsz('o-czesc-podgnykowa', 'S', Ew, lambda q: q[:, 2]-1429., widok=[160, 15]); obsz('o-szypulka-naglosni', 'S', Ew, lambda q: q[:, 2]-(v[:, 2].min()+4.2), widok=[160, 20])
Lb = grzbiet(E, 2, 0, (1412.5, 1436.5), None, 1, 1.); P.linia('o-brzegi-boczne-nagl', 'LP', gl(Lb, od=np.array([1., 0, 0])), .45, l=LU, widok=[150, 15]); szE = v[np.argmax(v[:, 2])]; szy = v[np.argmin(v[:, 2])]; print('nagłośnia góra', szE, 'szypułka', szy)
# ---------------------------------------------------------------- połączenia
LB = baza_('Left lateral thyrohyoid ligament', .7, .4); cz = LB[0].mean(0); P.bryla('o-wiezadlo-tarczowo-gnykowe-boczne', 'LP', *LB, 'wiezadlo', cel=260, l=LU, p=3, widok=[120, 5])
Fz = lambda q: np.linalg.norm((q-cz)/[1.5, 1.5, 2.6], axis=-1)-1; import trimesh; ik = trimesh.creation.icosphere(3, 1.); P.bryla('o-chrzastka-ziarnowata', 'LP', ik.vertices*[1.75, 1.75, 3.]+cz, np.array(ik.faces, 'i8'), 'chrzastka', cel=180, l=LU, p=3, widok=[120, 5], sc=dict(szklo=['o-wiezadlo-tarczowo-gnykowe-boczne']))
TH = baza_('Left thyrohyoid membrane', 1.2, .8); P.bryla('o-blona-tarczowo-gnykowa', 'LP', *TH, 'blona', cel=700, l=LU, p=2, widok=[45, 10]); MD = baza_('Median thyrohyoid ligament', 1.2, .8); P.bryla('o-wiezadlo-tarczowo-gnykowe-posrodkowe', 'S', *MD, 'wiezadlo', cel=420, p=3, widok=[0, 10])
zTH = Pw(*TH); ot = zTH.rzut((40, -104, 1426), (-1, -.25, 0)); ot = ot[0] if len(ot) else zTH.naj((15.5, -103, 1426))[0][0]; P.punkt('o-otwor-naczyn-krtaniowych', 'LP', ot, zew, 1.6, l=LU, widok=[70, 10])
HEz = plachta([[(M+a, -124.2+abs(a)*.12, 1429.8) for a in (-8, -4, 0, 4, 8)], [(M+a*.92, -118.4+abs(a)*.05, 1429.4) for a in (-8, -4, 0, 4, 8)], [(M+a*.8, -113.0+abs(a)*.16, 1429.6) for a in (-8, -4, 0, 4, 8)]], 1.5, 1.1); P.bryla('o-wiezadlo-gnykowo-naglosniowe', 'S', *HEz, 'wiezadlo', cel=420, p=3, widok=WC, sc=TNW)          # od powierzchni przedniej chrząstki nagłośniowej poziomo do trzonu kości gnykowej
P.bryla('o-wiezadlo-pierscienno-tarczowe', 'S', *baza_('Median cricothyroid ligament', 1., .7), 'wiezadlo', cel=380, p=2, widok=[0, 5]); CE = baza_('Left conus elasticus', 1., .7); P.bryla('o-stozek-sprezysty', 'LP', *CE, 'blona', cel=760, l=LU, p=3, widok=[-90, 12], sc=TNW)
kat = np.array([M+.55, -115.3, 1404.3]); VL = krzywa([kat, (kat+wg)/2+[.15, 0, .05], wg+[.1, .6, 0]], .8); P.bryla('o-wiezadlo-glosowe', 'LP', *tasma(VL, (0, 0, 1), [1.1, 1.3, 1.1], .8), 'wiezadlo', cel=260, l=LU, p=2, widok=[180, 72], sc=dict(szklo=['o-chrzastka-tarczowata'], tnij=[0, 0, -1, 1403.8]))
kK = np.array([M+.9, -115.6, 1408.2]); kN = naA(.55, .62); VK = krzywa([kK, (kK+kN)/2+[.7, 0, .2], kN], .8); P.bryla('o-wiezadlo-kieszonki', 'LP', *tasma(VK, (0, .1, 1), [1., .9, 1.], .7), 'wiezadlo', cel=240, l=LU, p=3, widok=WC, sc=TNW)
bE = [Lb[np.argmin(np.abs(Lb[:, 2]-z))] for z in (1431, 1423, 1416, 1411.5)]; ro = RO[0][np.argmax(RO[0][:, 2])]; gA = krzywa([bE[0], (bE[0]*.55+ro*.45)+[1.1, 0, -1.2], ro+[.5, -.6, .2]], .8); dA_ = krzywa([bE[3]+[0, -.6, -.4], (bE[3]+kN)/2+[.6, 0, -1.2], kN+[0, 0, .4]], .8); sr1 = krzywa([bE[1], (bE[1]*.5+ro*.5)+[1.1, 0, -2.2], ro*.6+sz*.4+[.4, -.5, 0]], .8); sr2 = krzywa([bE[2], (bE[2]*.5+sz*.5)+[.9, 0, -2.], sz+[.3, -.4, -.6]], .8)
CZ = plachta([gA, sr1, sr2, dA_], .5, 1.1); P.bryla('o-blona-czworokatna', 'LP', *CZ, 'blona', cel=700, l=LU, p=3, widok=WC, sc=TNW)
P.bryla('o-wiezadlo-tarczowo-naglosniowe', 'S', *tasma(krzywa([szy+[0, 0, .8], (M, -117.2, 1407.6), (M, -118.2, 1405.6)], .5), (0, 1, .3), [1.6, 1.5, 1.8], .9), 'wiezadlo', cel=160, p=3, widok=WC, sc=TNW)
# stawy
obsz('o-staw-pierscienno-nalewkowy', 'LP', polacz(A, C), lambda q: np.maximum(np.maximum(dA(q), dC(q))-2.1, -X(q)), cel=260, d=.45, bar='blona', lt=0, widok=[160, 20])
z1 = zA.naj((M+2.6, -95, lo[2]+1.2))[0][0]; z2 = Pw(*C).naj((M+3.0, -92, 1400.6))[0][0]; P.bryla('o-wiezadlo-pierscienno-nalewkowe-tylne', 'LP', *tasma(krzywa([z2, (z1+z2)/2+[0, .5, .2], z1], .5), (0, 1, .4), [2.4, 1.8, 1.4], .6), 'wiezadlo', cel=140, l=LU, p=3, widok=[175, 10], sc=dict(ukryj=['o-m-nalewkowy-poprzeczny', 'o-m-nalewkowy-skosny', 'o-m-pierscienno-nalewkowy-tylny']))
m = (T[0][:, 1] > -98) & (X(T[0]) > 4); rdK = T[0][np.where(m)[0][np.argmin(T[0][m][:, 2])]]; zC = Pw(*C); print('koniec rogu dolnego', rdK)
obsz('o-staw-pierscienno-tarczowy', 'LP', polacz(T, C), lambda q: np.maximum(np.maximum(dT(q), dC(q))-1.5, -X(q)), lambda q: q[:, 2]-1398., cel=260, d=.45, bar='blona', lt=0, widok=[120, 0])
for id_, od, do in (('przednie', [.4, -1.2, .8], (0, -8, -.5)), ('boczne', [.6, 0, .3], (0, -4.2, -3.6)), ('tylne', [0, 1., 1.4], (-3.5, 2.5, 6))): a = rdK+od; b, _, n = zC.naj(a+np.array(do)); b = b[0]+n[0]*.3; P.bryla('o-wiezadlo-rogowo-pierscienne-'+id_, 'LP', *tasma(krzywa([a, (a+b)/2+n[0]*.7, b], .5), n[0], [1.5, 1.4, 2.2], .6), 'wiezadlo', cel=140, l=LU, p=4, widok=[{'przednie': 80, 'boczne': 100, 'tylne': 150}[id_], 0])
obsz('o-wiezozrost-nalewkowo-rozkowy', 'LP', polacz(A, RO), lambda q: np.maximum(dA(q), dR(q))-1.0, cel=120, d=.25, bar='wiezadlo', widok=[160, 20])
B2 = Bd.copy(); B3 = Bd*[1, 1, 1]-[0, 0, 3.6]; B3[:, :2] = (Bd[:, :2]-[M, -102])*1.0+[M, -102]; R_ = plachta([petla(B2), petla((B2+B3)/2-[0, 0, .1]), petla(B3)], .7, 1.2); P.bryla('o-wiezadlo-pierscienno-tchawicze', 'S', *R_, 'wiezadlo', cel=520, p=3, widok=[20, 0])
gC = C[0][np.where(np.abs(X(C[0])) < 1)[0]]; gC = gC[np.argmax(gC[:, 2]+gC[:, 1]*.6)]; y0 = gC+[0, 1.3, 1.0]; P.bryla('o-wiezadla-rozkowo-gardlowe', 'LP', *tasma(krzywa([ro+[0, .4, -.2], (ro+y0)/2+[.2, .9, .2], y0+[.15, 0, 0]], .6), (0, 1, 0), [.9, .9, 1.1], .6), 'wiezadlo', cel=160, l=LU, p=4, widok=[165, 10]); P.bryla('o-wiezadlo-pierscienno-gardlowe', 'S', *tasma(krzywa([y0, y0+[0, 2.2, -3], y0+[0, 3.8, -8]], .6), (0, 1, .2), [1.4, 2.4, 3.4], .6), 'wiezadlo', cel=160, p=4, widok=[165, 10])
# ---------------------------------------------------------------- mięśnie
UTS = dict(szklo=['o-chrzastka-tarczowata']); MI = dict(l=LU, p=2)
def mie(id_, x_, w, cel=700, st='LP', puch=0., **k): v, t = baza_(x_, .7, .35, puch, okruchy=.0005); P.bryla(id_, st, v, t, 'miesien', cel=cel, widok=w, bl=.25, **{**MI, **k}); return v, t
mie('o-m-pierscienno-nalewkowy-tylny', 'Left posterior crico-arytenoid', [180, 10], 800); mie('o-m-pierscienno-nalewkowy-boczny', 'Left lateral crico-arytenoid', [80, 15], 600, sc=UTS); mie('o-m-nalewkowy-poprzeczny', 'Transverse arytenoid', [180, 10], 700, 'S'); mie('o-m-nalewkowy-skosny', 'Left oblique arytenoid', [180, 10], 600)
TA = mie('o-m-tarczowo-nalewkowy-zewnetrzny', 'FJ2784', [80, 15], 700, sc=UTS); mie('o-m-tarczowo-naglosniowy', 'FJ2785', [80, 15], 800, sc=UTS); mie('o-m-nalewkowo-naglosniowy', 'Left aryepiglotticus', [140, 20], 600)
mie('o-czesc-prosta', 'Straight part of left cricothyroid', [35, 0], 520); mie('o-czesc-skosna', 'Oblique part of left cricothyroid', [60, 0], 620)
# ---------------------------------------------------------------- jama krtani: półszerokość światła w(y, z)
h = .3; S3 = Siatka3((M-9.6, -121, 1383), (M+9.6, -88, 1442), h); Q = S3.punkty(); QX = np.abs(Q[..., 0]-M); Qy, Qz = Q[..., 1], Q[..., 2]
def li(z, *w): a = np.array(w, float); return np.interp(z, a[:, 0], a[:, 1])
yp = li(Qz, (1383, -109.6), (1390, -109.4), (1397, -111.6), (1402, -114.), (1404.3, -115.), (1408, -115.2), (1411, -114.3), (1414, -112.6), (1420, -110.3), (1428, -109.2), (1437.5, -109.4)); yt = li(Qz, (1383, -94.6), (1392, -95.4), (1400, -96.4), (1404.3, -96.9), (1408, -97.4), (1413, -97.6), (1437.5, -97.6))
u = np.clip((Qy-yp)/np.maximum(yt-yp, .1), 0, 1); yw = -102.6
krag = np.sqrt(np.clip(1-(2*u-1)**2, 0, 1)); gwd = li(Qz, (1383, 8.4), (1391, 8.0), (1396, 6.9), (1400, 4.6), (1403, 2.4), (1404.3, 1.5), (1405.2, 2.)); szp = np.interp(u, [0, .06, .66, .84, 1], [.3, .4, 1.4, 1.25, .5]); mies = li(Qz, (1396, 0), (1404, 1)); w1 = gwd*((1-mies)*krag+mies*szp)
F1 = np.maximum.reduce([QX-w1, yp-Qy, Qy-yt, Qz-1405.0])
w2 = li(Qz, (1406.6, 2.5), (1408.2, 2.3), (1410, 2.8), (1413, 3.6), (1420, 4.8), (1430, 5.8), (1438, 5.8))*np.interp(u, [0, .12, .5, .82, 1], [.34, .8, 1., .8, .34]); wej = (Qz-1438.4)-(Qy+109.6)*(1412.6-1438.4)/(-97.4+109.6)      # płaszczyzna wejścia: szczyt nagłośni → wcięcie międzynalewkowe
F2 = np.maximum.reduce([QX-w2, yp-Qy, Qy-yt, 1407.7-Qz, wej*.45])
kie = lambda s: kapsula([(M+3.4, -112.6, 1406.1), (M+4.4, -108.5, 1406.1), (M+4.1, -103.6, 1406.0)], [1.25, 1.5, 1.05], .5)(Q*[1, 1, 1] if s > 0 else (Q-[M, 0, 0])*[-1, 1, 1]+[M, 0, 0]); wor = lambda s: kapsula([(M+4.6, -111.2, 1406.4), (M+5.8, -112., 1409.4), (M+6.3, -112.2, 1412.2)], [1.05, 1., .75], .4)(Q if s > 0 else (Q-[M, 0, 0])*[-1, 1, 1]+[M, 0, 0])
KI, WO = kie(1), wor(1); KIP, WOP = kie(-1), wor(-1); szr = np.maximum.reduce([QX-np.interp(u, [0, .1, .6, .8, 1], [1.6, 3.4, 3.8, 2.6, .8]), yp+.9-Qy, Qy+99.6, 1405.0-Qz, Qz-1407.9])
from scipy.ndimage import gaussian_filter as gf
KIE = gmin(KI, WO, .5); KIEP = gmin(KIP, WOP, .5); LUM = gmin(gmin(gmin(F1, F2, .5), szr, .4), np.minimum(KIE, KIEP), .5); TK = cKDTree(np.concatenate([zagesc(*q_, .45)[0] for q_ in (A, C, T, RO, *[baza_(n_, .7, .35, okruchy=.0005) for n_ in ('Left lateral crico-arytenoid', 'Left aryepiglotticus', 'Transverse arytenoid', 'Median cricothyroid ligament')])])); bl = LUM < 1.5; dk = np.full(LUM.shape, 9.); dk[bl] = TK.query(np.stack([QX[bl]+M, Qy[bl], Qz[bl]], 1))[0]
LUM = np.maximum(LUM, np.where(bl, np.where(Qz < 1400, 1.25, .7)-dk, -9)); LUM = np.minimum(LUM, np.maximum(gmin(szr, np.minimum(KIE, KIEP), .4), .35-dk)); LUM = gf(S3.odl(gf(LUM, .7) < 0), 1.)
from scipy.ndimage import map_coordinates as mcz
def lum_(p): return mcz(LUM, ((p-S3.x0)/S3.h).T, order=1, mode='nearest')
def wypchnij(v, m=.8):
    """odsuwa punkty wchodzące do światła krtani (albo w śluzówkę) pod śluzówkę"""
    v = v.copy()
    for _ in range(14):
        w = np.all((v > S3.x0+.5) & (v < S3.x0+np.array(S3.k)*S3.h-.5), 1); f = np.where(w, lum_(v), 9.); i = np.where(f < m)[0]
        if not len(i): break
        v[i, 0] += np.where(v[i, 0] >= M, 1, -1)*np.maximum(.25, (m-f[i])*.9)          # zawsze w bok: światło leży przyśrodkowo od mięśni
    return v
SZT = ('o-wiezadlo-glosowe', 'o-wiezadlo-kieszonki')
def brzeg_x(z_):
    """boczny brzeg światła krtani na wysokości z_: y → x"""
    ys = np.arange(-117., -97., .5); xs = np.arange(M, M+8, .05); W_ = []
    for a in ys: f = lum_(np.stack([xs, np.full(len(xs), a), np.full(len(xs), z_)], 1)); W_.append(xs[np.argmax(f > 0)] if f[0] < 0 else M+.3)
    return ys, gf(np.array(W_), 1.5, mode='nearest')
def przesun(v, wzor, z_, odstep, dz):
    """układa cienką strukturę wzdłuż brzegu fałdu: środek przekroju (1 mm wzdłuż y) w odległości `odstep` od światła"""
    ys, xs = brzeg_x(z_); sr = np.array([(lambda q: (q.min()+q.max())/2 if len(q) else np.nan)(wzor[np.abs(wzor[:, 1]-a) < .8][:, 0]) for a in ys]); ok = ~np.isnan(sr); return v+np.stack([np.interp(v[:, 1], ys, xs)+odstep-np.interp(v[:, 1], ys[ok], gf(sr[ok], 1., mode='nearest')), 0*v[:, 0], 0*v[:, 0]+dz], 1)
WZ = {o_['ob']: o_['v'].copy() for o_ in P.O if o_['ob'] in SZT}; UST = {'o-wiezadlo-glosowe': (1403.8, 1.35, -.5), 'o-wiezadlo-kieszonki': (1408.7, 1.3, 0.)}
for o_ in P.O:
    if o_['ob'] in SZT: o_['v'] = przesun(o_['v'], WZ[o_['ob']], *UST[o_['ob']])
    elif o_['bar'] in ('miesien', 'wiezadlo', 'blona', 'chrzastka') and o_['ob'] not in ('o-chrzastka-tarczowata', 'o-chrzastka-pierscieniowata', 'o-chrzastka-naglosniowa', 'o-chrzastki-nalewkowate'): o_['v'] = wypchnij(o_['v'])
# m. głosowy: masa mięśniowa w wardze głosowej, bocznie i poniżej więzadła głosowego; jego części wg Goerttlera (s. 58, ryc. 37)
yg_, xg_ = brzeg_x(1403.8); bx = lambda a, yy_=yg_, xx_=xg_: float(np.interp(a, yy_, xx_)); LGL = lambda t_: (lambda p: np.array([bx(p[1])+1.35, p[1], p[2]-.5]))(VL[int(round(t_*(len(VL)-1)))])          # więzadło głosowe: t = 0 przy chrząstce tarczowatej, 1 przy wyrostku głosowym
VO = tasma(krzywa([(max(bx(-114.6)+1.9, M+1.9), -114.4, 1402.9), (bx(-111)+2.75, -111, 1402.4), (bx(-107)+3.0, -107, 1402.2), (bx(-103.4)+3.0, -103.4, 1402.6), (wg[0]+2.0, wg[1]+2.0, 1403.9)], .7), (1, 0, .1), [1.5, 2.9, 3.4, 3.2, 1.6], [1.2, 2.1, 2.3, 2.1, 1.1], 12); P.bryla('o-m-glosowy', 'LP', *VO, 'miesien', cel=460, l=LU, p=2, widok=[180, 74], sc=dict(szklo=['o-chrzastka-tarczowata'], tnij=[0, 0, -1, 1403.6], ukryj=WYPK))
GOE = dict(szklo=['o-chrzastka-tarczowata', 'o-chrzastka-naglosniowa'], pokaz=['o-wiezadlo-glosowe'], ukryj=['o-m-glosowy', 'o-m-tarczowo-nalewkowy-zewnetrzny', 'o-m-tarczowo-naglosniowy', 'o-m-nalewkowo-naglosniowy', 'o-m-kieszonki-krtaniowej', 'o-m-pierscienno-nalewkowy-boczny', 'o-m-nalewkowy-poprzeczny', 'o-m-nalewkowy-skosny', 'kosc-gnykowa']+WYPK)
nag_ = []
for t_, u_ in ((.12, .86), (.36, .70), (.62, .54), (.88, .38)): a_ = wg+(wm-wg)*t_; a_ = np.array([a_[0]+.3, a_[1]-.5, lo[2]+.9]); b_ = LGL(u_)+[.35, 0, -.1]; nag_.append(tasma(krzywa([a_, (a_+b_)/2+[.55, 0, -.5], b_], .6), (0, .2, 1), [1.1, 1.2, .6], [.8, .9, .5], 8))
P.bryla('o-m-nalewkowo-glosowy', 'LP', *polacz(*nag_), 'miesien', cel=620, l=LU, p=3, lt=0, widok=[180, 74], sc=GOE); tag_ = []
for dz_, dx_, u_ in ((.8, 1.3, .34), (.8, 2.1, .56), (-2.0, 1.2, .30), (-2.0, 2.1, .50)): a_ = np.array([kat[0]+dx_, kat[1]+.5+dx_*.55, kat[2]+dz_]); b_ = LGL(u_)+[.35, 0, .3*np.sign(dz_)]; tag_.append(tasma(krzywa([a_, (a_+b_)/2+[.5, 0, dz_*.25], b_], .6), (0, .2, 1), [1.0, 1.1, .6], [.8, .9, .5], 8))
P.bryla('o-m-tarczowo-glosowy', 'LP', *polacz(*tag_), 'miesien', cel=620, l=LU, p=3, lt=0, widok=[180, 74], sc=GOE)
yk_, xk_ = brzeg_x(1409.4); bk = lambda a: bx(a, yk_, xk_); mk = krzywa([(kN[0]+1., kN[1]-.2, 1409.2), (max(bk(-103)+2.3, 4.2), -103, 1409.6), (max(bk(-108)+2.4, 3.8), -108, 1409.8), (max(bk(-112)+2.2, 2.8), -112, 1409.9), (M+2.3, -114.6, 1410.)], .7); P.bryla('o-m-kieszonki-krtaniowej', 'LP', *tasma(mk, (1, .1, .3), [1.2, 2.2, 2.4, 2., 1.2], .8), 'miesien', cel=240, l=LU, p=3, widok=[80, 20], sc=UTS)          # rozproszone włókna w fałdzie kieszonki (s. 61)
def polowki(id_, F, cel, **k):
    """piętro jamy krtani: dwie zamknięte połowy, żeby w przekroju pośrodkowym wybrane piętro miało widoczną, barwną powierzchnię"""
    v, t = S3.pow(gf(np.maximum(F, .32-(Q[..., 0]-M)), .6)); v = wygladz(v, t, .4); v[:, 0] = np.maximum(v[:, 0], M+.06); P.bryla(id_, 'S', *polacz((v, t), lustro(v, t, LU)), 'przewod', cel=cel, bl=.2, **k)
P.bryla('swiatlo-krtani', 'S', *(lambda S_: (wygladz(*S_, .5), S_[1]))(S3.pow(gf(LUM, .7))), 'jama', cel=2600, bl=.2); P.b = [b for b in P.b if b['i'] != 'swiatlo-krtani']          # jedno ciągłe światło krtani: ściany w przekroju
def polep(id_, st, F, bar, cel, **k): v, t = S3.pow(gf(F, .7)); v = wygladz(v, t, .5); P.bryla(id_, st, v, t, bar, cel=cel, l=LU, bl=.2, **k); return v, t
polowki('o-przedsionek-krtani', np.maximum(LUM, 1407.9-Qz), 1100, p=2, widok=WC, sc=TNIJ); polowki('o-jama-posrednia', np.maximum.reduce([LUM, Qz-1407.6, 1404.3-Qz]), 900, p=2, widok=WC, sc=TNIJ); polowki('o-jama-podglosniowa', np.maximum.reduce([LUM, Qz-1404.0]), 900, p=2, widok=WC, sc=TNIJ)
polep('o-kieszonka-krtaniowa', 'LP', np.maximum(KIE, M+1.8-Q[..., 0]), 'przewod', 420, p=2, widok=WC, sc=TNIJ); polep('o-woreczek-krtaniowy', 'LP', np.maximum(WO, 1407.4-Qz), 'obszar', 200, p=3, widok=[80, 15], sc=UTS)
plk = lambda z, a: np.maximum(LUM, np.abs(Qz-z)-a); GO = dict(tnij=[0, 0, -1, 1405.0], ukryj=WYPK); GOK = dict(tnij=[0, 0, -1, 1408.6], ukryj=WYPK)
polep('o-szpara-glosni', 'S', plk(1404.2, .45), 'obszar', 260, p=2, widok=[180, 75], sc=GO); polep('o-czesc-miedzybloniasta', 'S', np.maximum(plk(1404.2, .6), Qy-yw), 'obszar', 200, p=3, widok=[180, 75], sc=GO); polep('o-czesc-miedzychrzastkowa', 'S', np.maximum(plk(1404.2, .6), yw-Qy), 'obszar', 160, p=3, widok=[180, 75], sc=GO); polep('o-szpara-przedsionka', 'S', plk(1407.7, .45), 'obszar', 260, p=3, widok=[180, 75], sc=GOK)
lm = S3.pow(LUM); lm = (wygladz(*lm, .6), lm[1][:, ::-1]); bs = tnij(*lm, lambda q: 1384.6-q[:, 2], lambda q: (q[:, 2]-1437.2)-(q[:, 1]+109.6)*(1411.6-1438.4)/(-97.4+109.6)); bs = (bs[0]-normalne(*bs)*.35, bs[1]); P.bryla('o-blona-sluzowa-krtani', 'S', *grubo(*bs, .7), 'sluzowka', cel=4000, bl=.14, p=2, widok=WC, sc=TNIJ); vlP = kapsula(VL, 1.0); vkP = kapsula(VK, 1.0)            # ściana światła widziana od środka
wn = lambda q, z: q[None]
obsz('o-fald-glosowy', 'LP', lm, lambda q: np.maximum.reduce([vlP(q)-.9, -X(q)+.0, q[:, 2]-1405.5]), cel=640, d=.16, gr=.3, lt=0, bar='sluzowka', p=1, widok=[-90, 12], sc=TNIJ)
obsz('o-fald-kieszonki', 'LP', lm, lambda q: np.maximum.reduce([vkP(q)-1.1, -X(q)+.0, 1406.7-q[:, 2]]), cel=640, d=.16, gr=.3, lt=0, bar='sluzowka', p=2, widok=[-90, 12], sc=TNIJ)
wa = kapsula([(M+3.0, -113.6, 1402.9), (M+4.2, -108, 1402.6), (M+4.4, -102.4, 1402.6)], [1.7, 2.3, 1.9], .6)(Q); polep('o-wargi-glosowe', 'LP', np.maximum.reduce([wa, .05-LUM, M+.2-Q[..., 0]]), 'sluzowka', 520, p=2, widok=[180, 75], sc=dict(tnij=[0, 0, -1, 1406.], ukryj=WYPK))
P.punkt('o-przednia-plamka-zolta', 'LP', kat+[.2, .3, .3], (0, .3, 1), .7, l=LU, widok=[180, 65], sc=GO); P.punkt('o-tylna-plamka-zolta', 'LP', wg+[-.1, .2, .4], (-.3, 0, 1), .7, l=LU, widok=[180, 65], sc=GO)
# nagłośnia ze śluzówką, fałdy i guzki wejścia
SE = Siatka3((M-11, -119, 1411), (M+11, -104, 1441), .35); Ez = SE.odl(SE.bryla(*E)); nag = gf(np.maximum(Ez-.95, 1416-SE.punkty()[..., 2]), 1.2); vn, tn = SE.pow(nag); P.bryla('o-naglosnia', 'S', wygladz(vn, tn, .9), tn, 'sluzowka', cel=1400, p=1, widok=[165, 15])
def fald(id_, st, pts, n, szer, gr, cel=260, **k): v, t = tasma(krzywa(pts, .7), n, szer, gr, 10); P.bryla(id_, st, v, t, 'sluzowka', cel=cel, l=LU, **k); return v, t
fbr = krzywa([bE[0]+[.3, .2, 1.4], bE[0]*.62+ro*.38+[1.5, 0, .2], bE[0]*.28+ro*.72+[1.3, 0, .1], ro+[.5, -.4, .4]], .7); fb2 = krzywa([bE[1]+[.5, .3, 0], bE[1]*.6+ro*.4+[1.9, 0, -2.6], bE[1]*.28+ro*.72+[1.8, 0, -1.8], sz+[.7, -.5, .3]], .7); fb3 = krzywa([bE[2]+[.5, .3, -.6], bE[2]*.6+sz*.4+[1.8, 0, -2.6], bE[2]*.28+sz*.72+[1.7, 0, -2.2], sz+[.9, -.8, -2.4]], .7)
fp = plachta([rown(fbr, 24), rown(fb2, 24), rown(fb3, 24)], 0, 1.); fp = (wypchnij(fp[0], 1.0), fp[1]); fp = grubo(wygladz(*fp, .8), fp[1], 1.3); P.bryla('o-fald-nalewkowo-naglosniowy', 'LP', *polacz(tasma(fbr, (.9, .25, .1), [2.2, 2.6, 2.6, 2.2], [1.4, 1.7, 1.9, 1.7], 10), fp), 'sluzowka', cel=700, l=LU, p=2, widok=[150, 35])          # od brzegów bocznych nagłośni do wierzchołka nalewkowatej (s. 45)
jez = Pw(*baza_('Tongue', 2.5, 1.)); jz = lambda x_, z_: (lambda q: q[0] if len(q) else np.array([x_, -114., z_]))(jez.rzut((x_, -80, z_), (0, -1, 0))); j0 = np.array([M, -118., 1437.6]); jL = np.array([M+7.6, -117., 1437.6]); eP = np.array([M, -111.8, 1435.2])
fald('o-fald-jezykowo-naglosniowy-posrodkowy', 'S', [eP, (eP+j0)/2+[0, 0, -2.2], j0], (1, 0, 0), [3.2, 2.6, 3.4], [.9, .8, 1.1], p=2, widok=[180, 50], sc=dict(szklo=['jezyk'])); eL = bE[0]+[-.8, -.8, 3.]; fald('o-faldy-jezykowo-naglosniowe-boczne', 'LP', [eL, (eL+jL)/2+[1., 0, -1.6], jL], (1, .4, 0), [2.6, 2.2, 3.], [.8, .8, 1.], p=3, widok=[180, 50], sc=dict(szklo=['jezyk']))
gb = np.array([15.5, -95.5, 1437.5]); fald('o-faldy-gardlowo-naglosniowe', 'LP', [eL+[.7, .6, 0], (eL+gb)/2+[.4, .6, -1.4], gb], (0, .5, 1), [2.4, 2., 2.6], [.8, .8, 1.], p=3, widok=[180, 45])
P.bryla('o-wiezadlo-jezykowo-naglosniowe', 'S', *tasma(krzywa([eP+[0, -.2, -1.5], (eP+j0)/2+[0, 0, -3.], j0+[0, -.8, -1.2]], .7), (0, .3, 1), [2.2, 2., 2.4], .8), 'wiezadlo', cel=180, p=3, widok=WC, sc=dict(TNW, szklo=['o-fald-jezykowo-naglosniowy-posrodkowy']))
SV = Siatka3((M+.8, -124, 1428), (M+10.5, -106, 1443), .35); q = SV.punkty(); mid = (eP+j0)/2; vF = np.linalg.norm((q-[M+4.4, mid[1]+.4, 1436.6])/[3.3, max(2.2, abs(eP[1]-j0[1])*.42), 3.6], axis=-1)-1; v, t = SV.pow(np.maximum(vF*2.5, (q[..., 2]-1438.4))); P.bryla('o-dolek-naglosniowy', 'LP', v, t, 'obszar', cel=320, l=LU, p=2, widok=[180, 50], sc=dict(szklo=['jezyk']))
gz = lambda id_, c_, r, **k: P.bryla(id_, 'LP', ik.vertices*r+c_, np.array(ik.faces, 'i8'), 'sluzowka', cel=200, l=LU, ob=k.pop('ob', id_), **k)
gz('o-guzek-rozkowaty', ro+[.1, 0, -.4], [1.5, 1.6, 1.7], p=2, widok=[175, 35]); kl = KL[0].mean(0); gz('o-guzek-klinowaty', kl+[.2, 0, .5], [1.35, 1.5, 1.9], p=2, widok=[175, 35])
wm_ = krzywa([ro+[-.2, .2, -.2], (M+1.2, -96.3, ro[2]-2.6), (M, -96.4, ro[2]-3.4), (M-1.2, -96.3, ro[2]-2.6), (LU-ro[0]+.2, ro[1]+.2, ro[2]-.2)], .4); P.linia('o-wciecie-miedzynalewkowe', 'S', wm_, .5, widok=[180, 30])
obsz('o-guzek-naglosniowy', 'S', lm, kula((M, -113.6, 1411.6), 2.7), lambda q: q[:, 1]+110., cel=200, d=0, gr=.5, lt=0, bar='sluzowka', p=3, widok=WC, sc=TNIJ)
gE = np.array([bE[0]+[.3, 0, 1.], *[E[0][np.argmin(np.abs(X(E[0])-a)*3-E[0][:, 2]*.6)] for a in (6., 4., 2., 0.)]]); pr = np.vstack([gE, (gE[:-1]*[-1, 1, 1]+[LU, 0, 0])[::-1]]); al = krzywa([bE[0]+[.6, .2, .6], bE[0]*.62+ro*.38+[1.7, 0, .8], ro+[.5, -.3, 1.]], .8); wejsc = np.vstack([al[::-1], gE[1:], (gE[1:-1]*[-1, 1, 1]+[LU, 0, 0])[::-1], al*[-1, 1, 1]+[LU, 0, 0], wm_[::-1]]); P.linia('o-wejscie-do-krtani', 'S', gl(rowno(wejsc, 1.), 3), .45, p=2, widok=[180, 45])
# ciało tłuszczowe, zachyłek gruszkowaty, gruczoły
ST = Siatka3((M-9, -127, 1405), (M+9, -107, 1434), .4); q = ST.punkty(); from shapely.geometry import Polygon; import shapely
pf = Polygon([(-123.2, 1427.6), (-123.6, 1423.6), (-122.4, 1417), (-120.6, 1411.6), (-118.4, 1409.8), (-116.6, 1410.6), (-115.4, 1415), (-114.4, 1420), (-113.4, 1427.4)]); g2 = q[0, :, :, 1:]; pp = shapely.points(g2.reshape(-1, 2)); d2 = np.where(shapely.contains(pf, pp), -1, 1)*shapely.distance(pf.exterior, pp); d2 = d2.reshape(g2.shape[:2])[None]; Fk = d2+((q[..., 0]-M)/6.6)**2*2.4; Fk = np.maximum(Fk, .4-ST.odl(ST.bryla(*E))); Fk = np.maximum(Fk, .7-cKDTree(zagesc(*MD, .5)[0]).query(q)[0]); Fk = np.maximum(Fk, .5-ST.odl(ST.bryla(*T))); v, t = ST.pow(gf(Fk, 1.)); P.bryla('o-cialo-tluszczowe-krtani', 'S', wygladz(v, t, .8), t, 'gruczol', cel=700, p=3, widok=WC, sc=TNW)
SG = Siatka3((M+5, -112, 1391), (M+18.5, -90, 1428), .4); q = SG.punkty(); g = kapsula([(14.2, -101.5, 1424), (12.6, -101.2, 1417), (11.2, -99.6, 1409), (9.6, -96.8, 1401), (7.6, -93.6, 1395)], [3.4, 3.3, 2.7, 2.0, 1.2], 1.)(q); lum2 = lambda q_: np.abs(q_[..., 0]-M); g = np.maximum(g, .7-SG.odl(SG.bryla(*T))); g = np.maximum(g, .6-SG.odl(SG.bryla(*C))); v, t = SG.pow(gf(g, 1.1)); k_, l_ = skladowe(v, t); v, t = zwarta(v, t[l_ == np.argmax(np.bincount(l_))]); P.bryla('o-zachylek-gruszkowaty', 'LP', wygladz(v, t, .8), t, 'obszar', cel=560, l=LU, p=2, lt=0, widok=[165, 34], sc=dict(ukryj=['o-czesc-krtaniowa-gardla']))
rng = np.random.default_rng(3); gr = []; ik2 = trimesh.creation.icosphere(1, 1.); lx, ly, lz = lm[0][:, 0]-M, lm[0][:, 1], lm[0][:, 2]
for ma_, n_ in (((lz > 1413) & (lz < 1430) & (ly < -103) & (lx > .5), 6), ((lz > 1408.2) & (lz < 1411.4) & (lx > 1.4) & (ly > -113) & (ly < -99.5), 5), ((lz > 1406) & (lz < 1411) & (ly > -99) & (lx > .3), 3)):          # na powierzchni błony śluzowej: górne (nagłośnia, przedsionek), środkowe (fałd kieszonki), tylne (między nalewkowatymi); wargi głosowe bez gruczołów (s. 49)
    kan = lm[0][ma_]; zb = [kan[rng.integers(len(kan))]]
    while len(zb) < n_: d_ = cKDTree(np.array(zb)).query(kan)[0]; k_ = np.where(d_ > .8*d_.max())[0]; zb.append(kan[k_[rng.integers(len(k_))]])
    gr += [(ik2.vertices*.46+c_, np.array(ik2.faces, 'i8')) for c_ in zb]
P.bryla('o-gruczoly-krtaniowe', 'LP', *polacz(*gr), 'gruczol', cel=1400, l=LU, p=4, widok=[-90, 10], sc=TNIJ)
# ---------------------------------------------------------------- naczynia i nerwy krtani
D3 = json.load(open(T3+'/dane3d.json'))['e']
def tet(id_t, id_o, kol='t', kon=None, **k):
    for e in D3:
        if e['i'] == id_t and e['s'] in 'LS':
            o = np.array(e['os'], float).reshape(-1, 3)/20; r = np.array(e['r'], float)/50
            if e['s'] == 'L':
                for s in 'LP': P.linia(id_o, s, o if s == 'L' else o*[-1, 1, 1], r, kol=kol, **k)
            else: P.linia(id_o, 'S', o, r, kol=kol, **k)
def nerw(id_, pts, r, kol='n', st='LP', l=0., **k): P.linia(id_, st, rowno(krzywa(pts, .8), .9), r, kol=kol, l=l, **k)
if __name__ == '__main__' or True:
    NK = 'o-naczynia-krtani'; kw = dict(p=3, widok=[70, 8])
    for i in ('t-krtaniowa-gorna', 'g-pierscienno-tarczowa', 't-krtaniowa-dolna'): tet(i, NK, **kw)
    ox = ot+[1.2, 0, 1.4]
    nerw(NK, [(23.6, -93.5, 1442), (21.8, -98, 1434), ox, ot+[-1.6, 0, .2], (12.2, -104, 1420), (9.6, -101, 1413)], [.75, .7, .65, .6, .45, .3], l=LU, **kw)       # n. krtaniowy górny, gałąź wewnętrzna
    nerw(NK, [(23.4, -94, 1436), (22.8, -96.5, 1428), (21.6, -101, 1412), (17.5, -106, 1399), (10.8, -108.5, 1395)], [.5, .45, .4, .3], l=LU, **kw)                               # gałąź zewnętrzna → m. pierścienno-tarczowy
    nerw(NK, [(13.8, -89.2, 1372), (13.5, -90, 1379), (12.4, -91.2, 1388), (11.8, -94.2, 1394.5), (10.6, -99, 1400), (8.8, -101.5, 1403)], [.7, .65, .55, .35], l=LU, **kw)   # n. krtaniowy wsteczny
if __name__ == '__main__':
    print(P.zapisz()); json.dump(P.dane(), open(T3+'/odd_src/_krtan.json', 'w'), ensure_ascii=False); print('obiektów', len(P.O), 'rur', len(P.e), 'punktów', len(P.pk))
    if '-v' in sys.argv: raise SystemExit
    c = (M, -106, 1411); pc = [(-30, 12, *c, 62), (-90, 0, *c, 60), (180, 20, *c, 56), (180, 60, *c, 44)]; CH = '^o-(chrzast|m-|czesc-(pro|sko)|wiezadlo-(p|r|t)|blona-(t|cz)|stozek)'
    podglad(P, T3+'/podglad/odd/kr1.png', [(30, 8, *c, 62), (90, 0, *c, 60), (180, 15, *c, 56), (200, 45, *c, 44)], tylko=CH+'|guzek-kl', bez='naglosniowe-|-gl')
    podglad(P, T3+'/podglad/odd/kr2.png', [(-90, 4, *c, 56), (-90, 4, M, -106, 1407, 26), (180, 50, *c, 40), (150, 20, *c, 50)], tylko='.', bez='powierz|plytka|luk|szpara|zachylek|podstawa|jama|przedsionek|miedzy|naczynia|kieszonka-|naczyn|nadgn|podgn|rog-|kresa|brzeg|staw|guzek-t|czesc|szypul|wejscie|grzeb|szczyt|wyrostek|naglosnia$', tnij_=((1, 0, 0), -M-.02))
    podglad(P, T3+'/podglad/odd/kr3.png', [(180, 72, *c, 30), (180, 72, *c, 30.1), (-90, 5, *c, 60), (180, 35, *c, 60)], tylko='sluzowa|fald-g|fald-k|warg|szpara-g|tarczowata$|wiezadlo-glos|nalewkowate$|m-glosowy|kieszonka-|podgl|przedsionek-k|posrednia', szkl=['tarczowata'], tnij_=((0, 0, -1), 1405.6))
