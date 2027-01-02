# część skryptu zeby.py (exec): ślinianki – bryły, łatki, przewody, powięzie, komory, sceny, tor
from zb_slin import UJ_G, UJ_D
T_ = dict(ukryj=['p-sl-przyuszna']); G_ = lambda k: SL[k][:2]; MU = ['zuchwa']
def Lb(id_, m, bar, cel, st='L', **k):
    v, t = m; k_, l_ = skladowe(v, t); n_ = np.bincount(l_, minlength=k_); v, t = zwarta(v, t[n_[l_] >= .06*n_.max()]) if id_ != 'p-sl-podj-mniejsze' else (v, t); D2.bryla(id_, st, v, t, bar, cel=cel, bl=k.pop('bl', .15), lt=1, p=3, l=LU, **k)
def upr(m, cel, bl=.12): r = uprosc([(np.asarray(m[0], 'f8'), np.asarray(m[1], 'i8'), cel, bl, .5)])[0]; return zgrzej(np.asarray(r[0], 'f8'), np.asarray(r[1], 'i8'), 1e-4)
UP = {k: upr(G_(k), c) for k, c in (('pu_przyuszna', 1400), ('po_podszczekowa', 850), ('po_podjezykowa', 500))}; G_ = lambda k: UP.get(k) or SL[k][:2]; CL = dict(cel=10**7, bl=.003)          # łatki tnie się z tej samej siatki, którą widać – nic nie przebija
for i, m_, c in (('sl-zwacz', SL['pu__zw'][:2], 360), ('sl-zuchwowo-gnykowy', wczytaj('Left mylohyoid'), 200), ('sl-dwubrzuscowy', wczytaj('re:^Left digastric$'), 260), ('sl-mostkowy', tnij(*wczytaj('Left sternocleidomastoid'), lambda P: 1440-P[:, 2]), 240)): (R if i == 'sl-zwacz' else D2).bryla(i, 'S', *m_, 'miesien', tlo=1, cel=c, bl=.3)          # mięśnie tła scen
# żuchwa i żwacz pełne: gruczoł widać tam, gdzie leży – na gałęzi żuchwy i za nią
wp = dict(widok=[82, 2], sc=dict(mm=92, pelne=['zuchwa'], pokaz=['sl-zwacz'], ukryj=['p-sl-komora', 'p-sl-splot-przyuszniczy']))
v, t = G_('pu_przyuszna'); R.bryla('p-sl-przyuszna', 'LP', v, t, 'slinianka', cel=10**7, bl=.003, l=LU, p=1, lt=0, **wp)
v, t = G_('po_podszczekowa'); R.bryla('p-sl-podszczekowa', 'LP', v, t, 'slinianka', cel=10**7, bl=.003, l=LU, p=1, lt=0, widok=[66, -22], sc=dict(mm=74, ukryj=['p-sl-przyuszna', 'p-sl-komora-podszczekowa', 'p-sl-szczelina-komory']+GOR+DOL))
v, t = G_('po_podjezykowa'); R.bryla('p-sl-podjezykowa', 'LP', v, t, 'slinianka', cel=10**7, bl=.003, l=LU, p=2, lt=0, widok=[-58, 24], sc=dict(mm=58, ukryj=USTA+['p-sl-przyuszna']+GOR, pokaz=['sl-zuchwowo-gnykowy']))
R.scena('p-slinianki', widok=[70, -2], mm=104, pelne=['zuchwa'], pokaz=['sl-zwacz', 'sl-zuchwowo-gnykowy'], ukryj=['p-sl-komora', 'p-sl-splot-przyuszniczy', 'p-sl-komora-podszczekowa', 'p-sl-szczelina-komory']+GOR+DOL)
# ——— przyuszna: części ———
v, t = G_('pu_przyuszna'); sc1 = dict(mm=84, pelne=['zuchwa'], pokaz=['sl-zwacz'], ukryj=['p-sl-przewod-przyuszniczy', 'p-sl-przyuszna-dodatkowa']); d3 = lambda a, d=.3: (odsun(a[0], a[1], d), a[1])
gr_b = lambda P: 50.2-P[:, 0]                      # < 0 = bocznie od gałęzi żuchwy
Lb('p-sl-przy-powierzchowna', d3(tnij(v, t, gr_b, lambda P: 1454-P[:, 2])), 'plat1', 10**7, bl=.003, widok=[82, 4], sc=sc1); Lb('p-sl-przy-gleboka', d3(tnij(v, t, lambda P: P[:, 0]-50.2, lambda P: 38-P[:, 0], lambda P: 1454-P[:, 2])), 'plat3', 10**7, bl=.003, widok=[-160, 4], sc=sc1)
Lb('p-sl-przy-wyrostek-szyjny', d3(tnij(v, t, lambda P: P[:, 2]-1453)), 'plat2', 10**7, bl=.003, widok=[82, 0], sc=sc1); Lb('p-sl-przy-wyrostek-gardlowy', d3(tnij(v, t, lambda P: P[:, 0]-38, lambda P: 1469-P[:, 2])), 'plat5', 10**7, bl=.003, widok=[-30, 14], sc=dict(mm=70, ukryj=['p-sl-przewod-przyuszniczy', 'zuchwa', 'skrzydlowy-przysrodkowy']+USTA))
Lb('p-sl-dol-zazuchwowy', G_('pu_dol'), 'obszar', 300, widok=[108, 4], sc=dict(mm=92, ukryj=['p-sl-przyuszna', 'p-sl-przewod-przyuszniczy', 'p-sl-przyuszna-dodatkowa']+GOR+DOL+USTA, pelne=['zuchwa', 'kosc-skroniowa'], pokaz=['sl-mostkowy']))
Lb('p-sl-torebka', G_('pu_torebka'), 'blona', 400, widok=[78, 2], sc=dict(mm=88, ukryj=['p-sl-przewod-przyuszniczy', 'p-sl-przyuszna-dodatkowa']))
# komora: przekrój poziomy; obrys komory, naczynia i nerw w gruczole
ZK = 1476.; kv, kt = G_('pu_komora')
def obrys(v, t, os_, w):
    """najdłuższa pętla przecięcia siatki płaszczyzną x[os_] = w"""
    import trimesh; q = trimesh.Trimesh(v, t, process=False).section(plane_origin=np.eye(3)[os_]*w, plane_normal=np.eye(3)[os_]); L = sorted(q.discrete, key=lambda P: -np.linalg.norm(np.diff(P, axis=0), axis=1).sum()); return L[0]
def pet(P, krok=1.): P = rowno(P, krok); return np.stack([gf1(P[:, j], 1.2, mode='wrap') for j in range(3)], 1)[list(range(len(P)))+[0]]
DALEKO = sorted({b_['i'] for r_ in ('zoladek', 'grube', 'watroba', 'otrzewna') if os.path.exists(T3+f'/pok/{r_}.json') for b_ in json.load(open(T3+f'/pok/{r_}.json'))['b'] if not b_.get('lt') and b_.get('p', 3) < 3})          # narządy brzucha, które w tym widoku (z góry) prześwitywałyby obok przekroju głowy
sK = dict(tnij=[0, 0, -1, ZK], widok=[0, 84], mm=62, ukryj=['p-sl-splot-przyuszniczy', 'p-sl-przewod-przyuszniczy']+DALEKO, pelne=['zwacz', 'skrzydlowy-przysrodkowy', 'mostkowo-obojczykowo', 'dwubrzuscowy', 'rylcowo', 'zuchwa', 'kosc-skroniowa']); wK2 = dict(widok=[0, 84], sc=sK)
E2.linia('p-sl-komora', 'LP', pet(obrys(kv, kt, 2, ZK))-[0, 0, .3], .42, l=LU, p=3, **wK2)
for kol, P, r in (('t', [(41, -90, 1452), (42.5, -90, 1465), (43, -89, ZK-.05)], 1.9), ('z', [(47.5, -91, 1452), (47.5, -90, 1465), (48, -89, ZK-.05)], 1.7), ('n', [(50, -98, 1455), (51.5, -95, 1466), (52.6, -91.5, ZK-.05)], 1.0)): E2.linia('p-sl-komora', 'LP', rowno(krzywa(np.array(P, float), 1.), 1.5), r, kol, l=LU, p=3, **wK2)
# splot przyuszniczy: pasma od pnia ku przodowi (nerw twarzowy)
pg = Pw(*G_('pu_przyuszna')); W0 = [(45.5, -80, 1488), (49, -82.5, 1484.5), (52, -87, 1481)]
for K in ([(54, -95, 1489), (56.5, -104, 1498), (58, -110, 1505)], [(54.5, -96, 1486), (58, -108, 1491), (60, -121, 1494)], [(54.5, -96, 1481), (57, -108, 1481), (57.5, -122, 1480)], [(53, -95, 1473), (52.5, -106, 1463), (49.5, -119, 1452)], [(52, -93, 1470), (50.5, -99, 1456), (47, -104, 1441)]): E2.linia('p-sl-splot-przyuszniczy', 'LP', rowno(krzywa(np.array(W0+K, float), 1.), 1.5), [.9, .8, .55, .4], 'n', l=LU, p=3, widok=[84, 2], sc=dict(mm=80, szklo=['p-sl-przyuszna']))
# przewód przyuszniczy: od ujścia przez m. policzkowy, po żwaczu, do przedniego brzegu gruczołu (ok. 1 cm pod łukiem jarzmowym)
zw = Pw(*SL['pu__zw']); naz = lambda y, z, d=1.9: (lambda q: np.array([q[0][0]+d, y, z]))(zw.rzut([90, y, z], [-1, 0, 0])); r_ = 1.35
PP = np.array([UJ_G, UJ_G+[3.4, -1.3, 1.2], (39, -146, 1470), (46, -148.2, 1476), naz(-142.5, 1481.5)+[.4, -.8, 0], naz(-135, 1484.5), naz(-127, 1485.3), naz(-120, 1485)+[-.3, 0, 0], naz(-114, 1484.4)+[-.3, 0, 0], naz(-109, 1483.8)+[.2, 0, 0]]); PP = rowno(krzywa(PP, .6), 1.); dlg = np.linalg.norm(np.diff(PP, axis=0), axis=1).sum(); print('przewód przyuszniczy', round(dlg), 'mm')
R.rura('p-sl-przewod-przyuszniczy', 'LP', PP, [.75, r_, r_, r_, 1.2, 1.], l=LU, od=False, bar='slinianka', p=2, widok=[72, 2], sc=dict(mm=84, pokaz=['sl-zwacz']))
# dodatkowa: 6 zrazików nad przewodem
S_ = Siatka3([44, -148, 1478], [70, -118, 1500], .35); P_ = S_.punkty().reshape(-1, 3); from zb_slin import E as EL, iso, zrazy; g = np.full(len(P_), 9.)
for y, z, r in ((-141, 1486.2, 1.9), (-137.6, 1489, 2.5), (-134, 1490.5, 2.2), (-133.6, 1487.9, 1.9), (-130, 1490.3, 2.3), (-126.6, 1489, 1.8), (-143.6, 1485.8, 1.2)): c = naz(y, z, .9); g = gmin(g, EL(P_, c, (r*.62, r, r*.85)), .3)
Lz = iso(S_, g+zrazy(P_, .25, 1.6), .5, 4, .01); R.bryla('p-sl-przyuszna-dodatkowa', 'LP', *Lz, 'slinianka', cel=300, bl=.08, l=LU, p=3, lt=0, widok=[72, 4], sc=dict(mm=56, pokaz=['sl-zwacz']))
# ——— podszczękowa ———
dG, dW = cKDTree(SL['po_glowna'][0]), cKDTree(SL['po_wyrostek'][0]); import swiatlo; _v, _t = G_('po_podszczekowa'); _f = swiatlo.rozmyj(np.clip(dG.query(_v)[0]-dW.query(_v)[0], -3, 3), _t, 2, .5); MAIN, WYR = tnij(_v, _t, _f), tnij(_v, _t, -_f)
su = ['p-sl-przyuszna']+GOR+DOL+USTA; v, t = G_('po_podszczekowa'); sP = dict(mm=62, ukryj=su); Lb('p-sl-pods-glowna', d3(MAIN), 'plat1', 10**7, bl=.003, widok=[60, -24], sc=sP); Lb('p-sl-pods-wyrostek-gorny', d3(WYR), 'plat2', 10**7, bl=.003, widok=[-52, 34], sc=dict(mm=56, ukryj=su, pokaz=['sl-zuchwowo-gnykowy']))
c0 = np.array([26.5, 0, 1438.5]); kat = lambda a: (lambda P: np.sin(np.radians(a))*(P[:, 0]-c0[0]-.18*(P[:, 1]+124))-np.cos(np.radians(a))*(P[:, 2]-c0[2]))           # > 0 po prawej stronie promienia o kącie a
gv, gt_ = SL['po_glowna'][:2]
for i, a, b, bar, w in (('p-sl-pow-gorno-boczna', 5, 100, 'plat1', [58, 24]), ('p-sl-pow-dolno-boczna', -112, 5, 'plat2', [50, -44]), ('p-sl-pow-przysrodkowa', 100, 248, 'plat3', [-70, 6])): Lb(i, d3(tnij(*MAIN, lambda P: kat(a)(P), lambda P: -kat(b)(P))), bar, 10**7, bl=.003, widok=w, sc=dict(mm=56, ukryj=su+(['zuchwa'] if i != 'p-sl-pow-dolno-boczna' else [])))
KZ = [(6, -164.5, 1421.5), (14, -157, 1422.5), (20, -150.5, 1424.5), (28, -141, 1430), (33.5, -134, 1433.5), (38, -125, 1439), (39.5, -114, 1443), (40, -106, 1447)]; KD = [(5, -160, 1427), (7, -149, 1427), (9, -138, 1427.5), (12, -126, 1429.5), (17, -117, 1433), (25, -109, 1439), (33, -100, 1447), (37, -96, 1452)]; pt_v, pt_t = plachta([KZ, [tuple((np.array(a)+b)/2-[0, 0, 1.2]) for a, b in zip(KZ, KD)], KD], 0, 1.2)
Lb('p-sl-trojkat-podzuchwowy', (pt_v, pt_t[:, ::-1]), 'obszar', 200, widok=[40, -52], sc=dict(mm=84, ukryj=['p-sl-podszczekowa', 'p-sl-przewod-podszczekowy']+su, pelne=['zuchwa', 'kosc-gnykowa'], pokaz=['sl-dwubrzuscowy', 'sl-zuchwowo-gnykowy']))
# powięź: blaszka zewnętrzna (żuchwa – pod gruczołem – kość gnykowa) i wewnętrzna (kresa żuchwowo-gnykowa – przyśrodkowo od gruczołu – kość gnykowa)
pw_g = Pw(gv, gt_); zu_v, zu_t = wczytaj('Mandible'); YB = np.linspace(-141, -112, 8); gn = lambda y: np.array([np.interp(y, [-141, -126, -98], [7, 11.5, 18.5]), max(y, -127), np.interp(y, [-141, -122, -98], [1430.5, 1433, 1438])])
def przekr(y): m_ = abs(gv[:, 1]-y) < 1.2; return gv[m_] if m_.any() else gv[abs(gv[:, 1]-np.clip(y, gv[:, 1].min()+2, gv[:, 1].max()-2)) < 1.2]*[1, 0, 1]+[0, y, 0]
def skraj(y, a, d): q = przekr(y); k = np.array([np.cos(np.radians(a)), 0, np.sin(np.radians(a))]); p = q[np.argmax(q@k)]; return np.array([p[0], y, p[2]])+k*d
dolz = lambda y: (lambda q: np.array([q[q[:, 2].argmin()][0]+1.2, y, q[:, 2].min()+1.5]))(zu_v[(abs(zu_v[:, 1]-y) < 1.6) & (zu_v[:, 0] > 5)]); kre = lambda y: np.array([np.interp(y, [-141, -132, -122, -112], [17.5, 21, 25, 31]), y, np.interp(y, [-141, -132, -122, -112], [1446.5, 1451.5, 1455, 1456])])
Z1 = [[dolz(y) for y in YB], [skraj(y, -25, .8) for y in YB], [skraj(y, -65, .8) for y in YB], [skraj(y, -100, .8) for y in YB], [gn(y) for y in YB]]; Z2 = [[kre(y) for y in YB], [skraj(y, 150, .35) for y in YB], [skraj(y, 185, .35) for y in YB], [skraj(y, 215, .4) for y in YB], [gn(y)+[0, 0, .6] for y in YB]]
sB = dict(mm=62, tnij=[0, 1, 0, 128], widok=[0, 4], ukryj=['p-sl-przyuszna']+USTA, pelne=['zuchwa', 'zuchwowo-gnykowy', 'dwubrzuscowy', 'kosc-gnykowa'])
Lb('p-sl-blaszka-zewnetrzna', plachta(Z1, .55, 1.3), 'obszar', 300, widok=[56, -26], sc=dict(sB)); Lb('p-sl-blaszka-wewnetrzna', plachta(Z2, .45, 1.3), 'blona', 260, widok=[-50, 4], sc=dict(sB))
ck = SL['po_komora']; q = pet(obrys(*ck[:2], 1, -127.95)); E2.linia('p-sl-komora-podszczekowa', 'LP', q+[0, .3, 0], .36, l=LU, p=3, widok=[0, 4], sc=dict(sB, mm=50))
# szczelina: wydłużony otwór w blaszce wewnętrznej przy tylnym brzegu m. żuchwowo-gnykowego (nie pierścień)
bl_v, bl_t = plachta(Z2, .45, 1.3); pB = Pw(bl_v, bl_t); sB_, _, sN = pB.naj(np.array([[23.4, -121.2, 1450.8]])); sN = sN[0]*(1 if sN[0][0] < 0 else -1); oL = np.array([0, .93, -.36]); oL = oL-sN*(oL@sN); oL /= np.linalg.norm(oL); oK = np.cross(sN, oL); a_ = np.linspace(0, 2*np.pi, 33); ob_s = np.array([sB_[0]+oL*5.2*np.cos(x)+oK*1.25*np.sin(x)*abs(np.sin(x))**.3 for x in a_]); ob_s = pB.naj(ob_s)[0]+sN*.75
E2.linia('p-sl-szczelina-komory', 'LP', ob_s, .24, l=LU, p=3, widok=[-64, 40], sc=dict(mm=48, ukryj=su+['p-sl-podszczekowa', 'p-sl-podjezykowa'], pokaz=['sl-zuchwowo-gnykowy', 'p-sl-blaszka-wewnetrzna'])); sr_s = ob_s[:-1].mean(0); D2.bryla('p-sl-szczelina-komory', 'LP', *grubo(np.concatenate([ob_s[:-1], [sr_s]]), np.array([(i, (i+1) % 32, 32) for i in range(32)]), .12), 'miazga', cel=10**7, bl=.003, lt=1, p=3, l=LU)
# dołki na wewnętrznej ścianie żuchwy
zv, zt = zagesc(zu_v, zu_t, 1.2)[:2]; m_ = zv[zt].mean(1); zt = zt[(m_[:, 0] > 1) & (m_[:, 1] < -108) & (m_[:, 2] < 1462)]; zv, zt = zwarta(zv, zt); zn = normalne(zv, zt)
def dolek(m, prog, bar, id_, **k): d = cKDTree(m[0]).query(zv)[0]; c = m[0].mean(0); do = np.einsum('ij,ij->i', zn, (c-zv)/np.linalg.norm(c-zv, axis=1)[:, None]); f_ = np.maximum(d-prog, (.15-do)*4); import swiatlo; f_ = swiatlo.rozmyj(f_, zt, 6, .6); a = tnij(zv, zt, f_); k_, l_ = skladowe(*a); n_ = np.bincount(l_, minlength=k_); a = zwarta(a[0], a[1][n_[l_] >= .3*n_.max()]); Lb(id_, d3(a, .2), bar, 220, bl=.08, **k)
sD = lambda mm, *u: dict(mm=mm, ukryj=su+list(u), pelne=['zuchwa'])
dolek(SL['po_glowna'][:2], 3.4, 'obszar', 'p-sl-dolek-podszczekowy', widok=[-62, 6], sc=sD(70, 'p-sl-podszczekowa', 'p-sl-podjezykowa', 'zuchwowo-gnykowy')); dolek(G_('po_podjezykowa'), 2.6, 'obszar', 'p-sl-dolek-podjezykowy', widok=[-40, 16], sc=sD(64, 'p-sl-podjezykowa', 'p-sl-podszczekowa'))
# przewody: podszczękowy (nad m. żuchwowo-gnykowym, przyśrodkowo od podjęzykowej) i podjęzykowe
sd = dict(mm=60, ukryj=USTA+['p-sl-przyuszna']+GOR, pokaz=['sl-zuchwowo-gnykowy'])
PS = rowno(krzywa(np.array([UJ_D, UJ_D+[.5, .8, -1.0], (4.2, -156.5, 1446.6), (6.8, -150.5, 1448.8), (9.9, -143.5, 1451.4), (13.2, -136.5, 1454.2), (16.8, -129.5, 1456.6), (20.6, -123.2, 1456.0), (23.8, -119.8, 1451), (24.6, -120.6, 1446.5)]), .5), .9); print('przewód podszczękowy', round(np.linalg.norm(np.diff(PS, axis=0), axis=1).sum()), 'mm')
R.rura('p-sl-przewod-podszczekowy', 'LP', PS, [.5, 1., 1.05, 1.05, 1.05, 1., .8], l=LU, od=False, bar='slinianka', p=2, widok=[-64, 24], sc=dict(sd))
PJ = rowno(krzywa(np.array([UJ_D+[.75, .55, -.1], UJ_D+[1.6, 1.4, -1.2], (5.6, -157, 1446.4), (8, -154.5, 1447.4), (10, -151.8, 1448.2)]), .4), .7); R.rura('p-sl-przewod-podj-wiekszy', 'LP', PJ, [.34, .6, .6, .5], l=LU, od=False, bar='slinianka', p=3, widok=[-60, 26], sc=dict(sd, mm=44))
Lb('p-sl-podj-wieksza', d3(tnij(*G_('po_podjezykowa'), lambda P: (P[:, 1]+151.5)+.32*(P[:, 0]-11)), .2), 'plat1', 10**7, bl=.003, widok=[-46, 34], sc=dict(sd, mm=48)); Lb('p-sl-podj-mniejsze', G_('po_mniejsze'), 'plat3', 420, bl=.10, widok=[-58, 28], sc=dict(sd, mm=44))
for c in SL['po__mn']: gk_ = np.array([c[0]-1.7, c[1]-.3, max(c[2]+2.6, 1455.2)]); E2.linia('p-sl-przewody-podj-mniejsze', 'LP', rowno(krzywa(np.array([gk_, (gk_+c)/2+[-.35, 0, .3], c]), .3), .4), .27, l=LU, p=3, widok=[-58, 28], sc=dict(sd, mm=40))
# ——— tor wnętrza (GRA.md): od gruczołu do ujścia ———
NZW = {}; _w = lambda q: (NZW.__setitem__(q['id'], q['n']), [_w(c) for c in q.get('c', [])]); [_w(q) for q in json.load(open(T3+'/pok_dane/zeby.json'))['wezly']]
def tor_(i, P, r, gl, uj, un, pk=()): P = rowno(P[::-1], 3.); n = len(P); return dict(id=i, n=NZW[i], os=np.round(P, 1).tolist(), r=np.round(np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r[::-1])*.75, 2).tolist(), laczy=[gl, 'p-jama-ustna'], punkty=[dict(s=round(a, 3), id=b, n=NZW.get(b, c)) for a, b, c in pk]+[dict(s=1., id=uj, n=un)])
json.dump(dict(tory=[tor_('p-sl-przewod-przyuszniczy', PP, [.75, r_, r_, r_, 1.2, 1.], 'p-sl-przyuszna', 'p-brodawka-slinowa-gorna', 'brodawka przyusznicza – ujście', [(.45, 'p-sl-przyuszna-dodatkowa', '')]), tor_('p-sl-przewod-podszczekowy', PS, [.5, 1., 1.05, 1.05, 1.], 'p-sl-podszczekowa', 'p-brodawka-podjezykowa', 'brodawka podjęzykowa – ujście', [(.2, 'p-sl-szczelina-komory', '')]), tor_('p-sl-przewod-podj-wiekszy', PJ, [.34, .6, .6], 'p-sl-podjezykowa', 'p-brodawka-podjezykowa', 'brodawka podjęzykowa – ujście')]), open(T3+'/pok/tor_zeby.json', 'w'), ensure_ascii=False, separators=(',', ':'))
