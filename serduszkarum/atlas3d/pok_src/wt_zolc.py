"""Region „watroba”: drogi żółciowe (przewody, pęcherzyk z częściami, przekrój podłużny pęcherzyka i szyjki, zastawka, uchyłek Vatera, zwieracze), naczynia śródwątrobowe z danych atlasu.
licz() → (B, E, LIN, PK): bryły, rury [{i, P, r, kol|bar, od, …}], linie, punkty"""
from wt_watroba import *; import json, re
BRODAWKA = np.array([-48.5, -117., 1020]); BRODAWKA_M = np.array([-47., -121., 1045])
WSP = [(-48.5, -117, 1020), (-47.2, -117, 1021.4), (-45.2, -116.8, 1023.4), (-42.6, -116.4, 1026.4), (-39.5, -115.8, 1030), (-36, -114.6, 1035), (-32.5, -112.6, 1041.5), (-30, -111.6, 1049), (-28.6, -111.8, 1056.5), (-27.8, -113.4, 1063), (-27.3, -115.8, 1069.2), (-27, -119.2, 1075.6), (-26.8, -125.6, 1081), (-26.6, -133, 1084.6), (-26.4, -141.2, 1087.8)]      # od ujścia ku górze; za opuszką dwunastnicy i ponad jej górnym brzegiem (nie przez ścianę)
WAT = [(-26.4, -141.2, 1087.8), (-26.2, -143, 1090.8), (-25.9, -144.4, 1094), (-25, -146.5, 1099), (-24, -148, 1105)]
PECH = [(-26.4, -141.2, 1087.8), (-28.6, -143.4, 1089), (-30.4, -144.8, 1091.2), (-31.4, -144.8, 1094), (-32.2, -142.6, 1096.3), (-32.4, -139.6, 1096.2), (-31.8, -136.9, 1093), (-31, -136, 1089.5)]
def galezie():
    """przewody śródwątrobowe z bazy: osie od wnęki w głąb; (pr = gałęzie prawej, le = lewej)"""
    from tetnice import os_z_siatki
    G = []
    for kt, wz, st in (('p', 're:tributary of right hepatic biliary', (-28, -146, 1106)), ('l', 're:tributary of left hepatic biliary', (0, -155, 1127)), ('l', None, None)):
        if wz is None: continue
        for f in pliki(wz):
            if f == 'FJ1883': continue
            for g in os_z_siatki(f, start=np.array(st, float)):
                P, r = np.array(g['os'], float), np.atleast_1d(np.array(g['r'], float)); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r)
                if len(P) > 2 and dl(P)[-1] > 8: G.append([kt, P, r])
    return G
def licz_zolc(INF, druk=print):
    B, E, LIN, PK = {}, [], [], []; D = INF['D']; v, t, N = INF['v'], INF['t'], INF['N']
    def rura(i, P, r, krok=2.2, bar='zolc', od=None, **k): P = np.array(P, float); r_ = np.atleast_1d(np.array(r, float)); Q = krzywa(P, krok); l = dl(Q)/dl(Q)[-1]; k0 = np.array([l[np.argmin(np.linalg.norm(Q-p, axis=1))] for p in P]); k0[0], k0[-1] = 0, 1; R_ = np.interp(l, k0, r_) if len(r_) == len(P) else np.interp(l, np.linspace(0, 1, len(r_)), r_); E.append(dict(i=i, P=Q, r=R_, od=od, **({'bar': bar} if bar else {}), **k)); return len(E)-1
    # ——— droga główna i dodatkowa; oś od ujścia
    n0 = rura('p-z-przewod-zolciowy', WSP, [1.0, 1.9, 2.7, 1.9, 2.0, 2.3, 2.45, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5], p=2, od=False, widok=[-22, 6]); n1 = rura('p-z-przewod-watrobowy', WAT, [2.5, 2.1, 2., 2.05, 2.1], od=[n0, 1.], p=2, widok=[-14, 6]); n2 = rura('p-z-przewod-pecherzykowy', PECH, [1.5, 1.45, 1.5, 1.45, 1.5, 1.55, 1.7, 2.1], krok=1.6, od=[n0, 1.], p=2, widok=[-60, 8])
    np_ = rura('p-z-galaz-prawa', [(-24, -148, 1105), (-27.5, -148.4, 1107.6), (-32, -147.6, 1109.4), (-36.5, -148.4, 1111)], [1.9, 1.8, 1.7, 1.5], od=[n1, 1.], p=2, widok=[-10, -50]); nl = rura('p-z-galaz-lewa', [(-24, -148, 1105), (-20.5, -150.4, 1108.4), (-15, -152.4, 1112.4), (-9, -154, 1117.4), (-3, -156, 1123), (2, -156.6, 1127.4)], [1.9, 1.75, 1.65, 1.6, 1.5, 1.4], od=[n1, 1.], p=2, widok=[-10, -50])
    G = sorted(galezie(), key=lambda g: -dl(g[1])[-1]); wst = {'p': [np_], 'l': [nl]}; ile = 0
    rodz = {'p': 0, 'l': 0}; zost = list(G)
    for _ in range(4):      # gałęzie doczepiane po kolei do najbliższej już ustawionej osi
        dal = []
        for kt, P, r in zost:
            K = [(np.min(np.linalg.norm(E[n]['P']-P[0], axis=1)), n, 0) for n in wst[kt]]+[(np.min(np.linalg.norm(E[n]['P']-P[-1], axis=1)), n, 1) for n in wst[kt]]; d, n, ko = min(K)
            if d > 7: dal.append((kt, P, r)); continue
            P_, r_ = (P[::-1], r[::-1]) if ko else (P, r); j = np.argmin(np.linalg.norm(E[n]['P']-P_[0], axis=1)); q = E[n]['P'][j]; P_ = np.vstack([q, P_[1:]]) if d < 3 else np.vstack([q, P_]); r_ = np.r_[r_[0], r_[1:]] if d < 3 else np.r_[r_[0], r_]; r_ = np.clip(r_*.95, .55, 1.6); r_ = np.minimum(r_, E[n]['r'][j]*.98); P_ = np.stack([gf1(P_[:, c], .8, mode='nearest') for c in range(3)], 1); P_[0] = q; m = rura('p-z-wewnatrzwatrobowe', P_[::2] if len(P_) > 7 else P_, r_[::2] if len(P_) > 7 else r_, krok=3.2, od=[n, round(float(dl(E[n]['P'])[j]/dl(E[n]['P'])[-1]), 4)], cz=ile, p=4, lt=1, widok=[-12, 8]); wst[kt].append(m); ile += 1
        zost = dal
    druk('gałęzie śródwątrobowe', ile, 'odrzucone', len(zost))
    # gałązka płata ogoniastego → gałąź lewa
    rura('p-z-wewnatrzwatrobowe', [(-9, -154, 1117.4), (-7, -148.5, 1122), (-3, -141, 1128), (0, -133, 1132), (0, -124, 1132), (-2, -118, 1131)], [1., .9, .85, .8, .75, .6], krok=3., od=[nl, .53], cz=ile, p=4, lt=1)
    # ——— części przewodu wspólnego (mankiety) i twory u ujścia
    P0, r0 = E[n0]['P'], E[n0]['r']; l0 = dl(P0); L = l0[-1]; druk('przewód żółciowy wspólny', round(L), 'mm; wątrobowy', round(dl(E[n1]['P'])[-1]), 'pęcherzykowy', round(dl(E[n2]['P'])[-1]))
    z_ = P0[:, 2]; u = lambda h: float(l0[np.argmin(np.abs(z_-h))]/L); gr = [(0., u(1027.2)), (u(1027.2), u(1057.5)), (u(1057.5), u(1078.5)), (u(1078.5), 1.)]
    def mankiet(i, P, r, a, b, d=.32, bar='obszar', **k): Q, q = tnij(P, r, a, b); m = max(5, int(dl(Q)[-1]/1.6)); Q = rowno(Q, dl(Q)[-1]/m); q = np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(q)), q); B[i] = dict(zip('vt', rurka(Q, q+d, 14)), i=i, bar=bar, tr=None, **{'p': 3, 'lt': 1, **k})
    for i, (a, b), w in zip(('p-z-cz-srodscienna', 'p-z-cz-trzustkowa', 'p-z-cz-zadwunastnicza', 'p-z-cz-naddwunastnicza'), gr, ([-8, -4], [172, 8], [150, 14], [-72, 8])): mankiet(i, P0, r0, a, b, widok=w)
    mankiet('p-z-uchylek-vatera', P0, r0, 0., 6.4/L, .45, p=4, widok=[-10, -8]); a = l0/L; Q, q = tnij(P0, r0, .6/L, 8.5/L); Q = rowno(Q, dl(Q)[-1]/10); q = np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(q)), q); k = []      # zwieracz Oddiego: pierścienie coraz grubsze ku ujściu
    T = np.gradient(Q, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]
    def pierscien(c, k_, R, r, m=16, w=5): k_ = np.array(k_, float)/np.linalg.norm(k_); x = np.cross(k_, [.2, .9, .3]); x /= np.linalg.norm(x); y = np.cross(k_, x); f = np.linspace(0, 2*np.pi, m, endpoint=False); g = np.linspace(0, 2*np.pi, w, endpoint=False); e = np.cos(f)[:, None]*x+np.sin(f)[:, None]*y; V = c+(R+r*np.cos(g))[None, :, None]*e[:, None]+(r*np.sin(g))[None, :, None]*k_; I = np.arange(m*w).reshape(m, w); a, b, c_, d = I, np.roll(I, -1, 0), np.roll(np.roll(I, -1, 0), -1, 1), np.roll(I, -1, 1); return V.reshape(-1, 3), np.concatenate([np.c_[a.ravel(), b.ravel(), c_.ravel()], np.c_[a.ravel(), c_.ravel(), d.ravel()]])
    for j in range(len(Q)): h = np.interp(j, [0, len(Q)-1], [1.05, .45]); k.append(pierscien(Q[j], T[j], q[j]+h*.75, h*.62))
    B['p-z-zwieracz-oddiego'] = dict(zip('vt', lacz(k)), i='p-z-zwieracz-oddiego', bar='miesien', tr=850, bl=.06, p=4, lt=0, widok=[-14, -6])
    # ——— pęcherzyk żółciowy
    h = .7; lo, hi = np.array([-74., -216, 1024]), np.array([-24., -124, 1098]); S2 = Siatka3(lo, hi, h); G_ = S2.punkty(); Pp, rp = pecherzyk(); from scipy.interpolate import PchipInterpolator as pc
    Q = krzywa(Pp, .8); l = dl(Q)/dl(Q)[-1]; lp = np.array([l[np.argmin(np.linalg.norm(Q-p, axis=1))] for p in Pp]); lp[0], lp[-1] = 0, 1; rr = pc(lp, rp)(l); g = G_.reshape(-1, 3); F = np.full(len(g), 60.); Us = np.zeros(len(g))
    for j in range(0, len(Q), 2): d = np.linalg.norm(g-Q[j], axis=1)-rr[j]; m = d < F; F[m] = d[m]; Us[m] = l[j]
    wyp = np.linalg.norm((g-[-47.4, -139.6, 1079.4]), axis=1)-5.4; F = gmin(F, wyp, 3.); F = F.reshape(S2.k).astype('f4'); Us = gf(Us.reshape(S2.k).astype('f4'), 1.5)      # wypuklenie szyjki po stronie prawej
    F = gf(F, 1.); vp, tp = S2.pow(F); vp = wygladz(vp, tp, 1.6); Np = normalne(vp, tp); up = probka(S2, Us, vp); B['p-pecherzyk-zolciowy'] = dict(v=vp, t=tp, i='p-pecherzyk-zolciowy', bar='zolc', tr=1150, p=1, lt=0, widok=[-24, -14])
    for i, a, b, w, bb in (('p-pz-dno', -1, .22, [-10, 0], 'plat2'), ('p-pz-trzon', .22, .60, [-72, -6], 'plat3'), ('p-pz-szyjka', .60, 2, [-70, 10], 'plat4')):
        f = np.minimum(up-a, b-up)*60; a_, b_ = przytnij(vp, tp, gladkie(f, tp, 3)); nn = Np[cKDTree(vp).query(a_)[1]]; B[i] = dict(v=a_+nn*.45, t=b_, i=i, bar=bb, tr=420, n0=nn, p=3, lt=1, widok=w)
    # ——— przekrój podłużny: ściana w warstwach, siatka fałdów, fałd szyjki (gotowy model otwarty, widok od prawej)
    ax = Pp[5]-Pp[1]; ns = np.cross(ax, [0, 0, 1.]); ns /= np.linalg.norm(ns); ns = ns if ns[0] > 0 else -ns; osx = np.stack([np.interp(probka(S2, Us, g), l, Q[:, c]) for c in range(3)], 1); pl = -(((g-osx)@ns)+.0).reshape(S2.k)       # zostaje połowa lewa (ku płatowi czworobocznemu)
    pl = gf(pl.astype('f4'), 1.5); wat = probka(S, D, g).reshape(S2.k)      # odległość od wątroby: strona przytwierdzona
    S3_ = Siatka3(np.array([-74., -216, 1024]), np.array([-24., -124, 1098]), .55); g3 = S3_.punkty().reshape(-1, 3); pr3 = lambda A_: probka(S2, A_, g3).reshape(S3_.k).astype('f4'); F3, U3, pl3, wat3 = gf(pr3(F), 1.), pr3(Us), pr3(pl), probka(S, D, g3).reshape(S3_.k).astype('f4')
    vin, tin = S2.pow(F+3.4); rng = np.random.default_rng(3); K = []
    for j in rng.permutation(len(vin)):
        if all(np.linalg.norm(vin[j]-vin[a]) > 5.4 for a in K): K.append(j)
    d2 = np.sort(cKDTree(vin[K]).query(g3, k=2)[0], 1); grz = np.exp(-((d2[:, 1]-d2[:, 0])/1.35)**2).reshape(S3_.k)*np.clip((.86-U3)*8, 0, 1); K3 = []
    for j in rng.permutation(len(vin))[:4000]:
        if all(np.linalg.norm(vin[j]-vin[a]) > 2.7 for a in K3): K3.append(j)
    d3 = np.sort(cKDTree(vin[K3]).query(g3, k=2)[0], 1); grz = np.maximum(grz, .42*np.exp(-((d3[:, 1]-d3[:, 0])/.9)**2).reshape(S3_.k)*np.clip((.8-U3)*8, 0, 1)).astype('f4')
    gru = np.interp(U3, [0, .58, .74, .9, 1], [1., 1., .72, .42, .36]).astype('f4'); fc = np.linalg.norm(g3-[-42.6, -139., 1083.6], axis=1).reshape(S3_.k); sier = mx(np.abs((g3-[-42.2, -139.6, 1082.6])@np.array([-.62, .35, .70])).reshape(S3_.k)-.6, fc-4.8); UK_ = .885      # sierpowaty fałd szyjki; tu kończy się przekrój
    T_UK = (U3-UK_)*70      # równe cięcie w poprzek szyjki
    sluz = mx(F3+2.95*gru, -(F3+(4.3+1.7*grz)*gru), pl3, T_UK); mies = mx(F3+1.25*gru, -(F3+2.95*gru), pl3, T_UK); suro = mx(F3, -(F3+1.25*gru), pl3, 2.6-wat3+0*F3, T_UK)
    for i, f, bb, tr in (('p-pz-sluzowka', sluz, 'sluzowka', 2000), ('p-pz-miesniowka', mies, 'miesien', 900), ('p-pz-surowicza', suro, 'otrzewna', 700)):
        a, b = S3_.pow(gf(f, .55)); a, b = bez_okruchow(a, b, .05); a = wygladz(a, b, .45); B[i] = dict(v=a, t=b, i=i, bar='krezka' if bb == 'otrzewna' else bb, tr=tr, p=2, lt=1, model='pech', widok=[-78, 6]); nn = normalne(a, b); B['wybor-'+i[5:]] = dict(v=a+nn*.32, t=b, i=i, bar='obszar', tr=int(tr*.62), p=2, lt=1, model='pech')
    a, b = S3_.pow(gf(mx(sier, F3+1.6, pl3-.6), .55)); a, b = bez_okruchow(a, b, .1); B['p-pz-fald-szyjki'] = dict(v=wygladz(a, b, .5), t=b, i='p-pz-fald-szyjki', bar='obszar', tr=220, p=2, lt=1, model='pech', widok=[-78, 6])
    a, b = przytnij(vp, tp, (up-UK_)*60); a, b = bez_okruchow(a, b, .2); ed = np.concatenate([b[:, [0, 1]], b[:, [1, 2]], b[:, [2, 0]]]); kl_ = {(int(p), int(q_)) for p, q_ in ed}; br = np.array([e for e in kl_ if (e[1], e[0]) not in kl_]); c0 = a[br[:, 0]].mean(0); dn = np.c_[br[:, 1], br[:, 0], np.full(len(br), len(a))]; B['koniec-szyjki'] = dict(v=np.vstack([a, c0]), t=np.vstack([b, dn]), i='p-pz-szyjka', bar='zolc', tr=260, p=2, lt=1)      # dalszy, lejkowato zwężony ciąg szyjki aż do przewodu pęcherzykowego
    # ——— przewód pęcherzykowy otwarty: rynienka i 9 półksiężycowatych fałdzików na przemian (zastawka wężownicowata)
    P2, r2 = E[n2]['P'], E[n2]['r']; P2 = rowno(P2, .5); r2 = np.interp(np.linspace(0, 1, len(P2)), np.linspace(0, 1, len(r2)), r2); l2 = dl(P2); T2 = np.gradient(P2, axis=0); T2 /= np.linalg.norm(T2, axis=1)[:, None]; k = np.array([-.94, -.3, .1]); E1 = k-T2*(T2@k)[:, None]; E1 /= np.linalg.norm(E1, axis=1)[:, None]; E2 = np.cross(T2, E1); FL = []
    for j, s_ in enumerate(np.linspace(5, l2[-1]-3.5, 9)):
        m = np.argmin(np.abs(l2-s_)); f0 = j*np.pi+.5*np.sin(j); f = f0+np.linspace(-1.55, 1.55, 15); R = r2[m]*.98; zew = P2[m]+R*(np.cos(f)[:, None]*E1[m]+np.sin(f)[:, None]*E2[m])+T2[m]*(np.linspace(-1, 1, 15)[:, None]*.55); wew = P2[m]+(R*(1-1.15*np.cos((f-f0)*.98)))[:, None]*(np.cos(f)[:, None]*E1[m]+np.sin(f)[:, None]*E2[m])+T2[m]*(np.linspace(-1, 1, 15)[:, None]*.55); U = np.stack([zew, .5*zew+.5*wew, wew]); FL.append(plyta(U+T2[m]*.16, U-T2[m]*.16))
    B['p-z-zastawka'] = dict(zip('vt', lacz(FL)), i='p-z-zastawka', bar='sluzowka', tr=850, bl=.05, p=2, lt=1, widok=[-72, 4])
    f = np.linspace(-1.95, 1.95, 15)+np.pi; ii = np.arange(2, len(P2)-2, 2); U = P2[ii, None]+(r2[ii]+.35)[:, None, None]*(np.cos(f)[None, :, None]*E1[ii, None]+np.sin(f)[None, :, None]*E2[ii, None]); V = P2[ii, None]+(r2[ii]-.02)[:, None, None]*(np.cos(f)[None, :, None]*E1[ii, None]+np.sin(f)[None, :, None]*E2[ii, None]); B['rynienka-przewodu'] = dict(zip('vt', plyta(U, V)), i=None, bar='zolc', tr=900, bl=.06, tlo=1)
    # ——— naczynia śródwątrobowe z danych atlasu (te same osie)
    def z_atlasu(plik, wz, i, kol, prog=0., bar=None):
        d = json.load(open(T3+'/'+plik))['e']; ix = [n for n, c in enumerate(d) if re.match(wz, c['i'])]; mp = {}
        for n in ix:
            c = d[n]; P = np.array(c['os'], float).reshape(-1, 3)/20; r = np.array(c['r'], float)/50
            if r.max() < prog or dl(P)[-1] < 6: continue
            w = probka(S, D, P)
            if c['i'] == 'z-wrotna': P, r = P[w < 40][:8], r[w < 40][:8]
            od = c.get('od'); s_ = max(1, len(P)//int(max(4, dl(P)[-1]/4))); j = np.unique(np.r_[np.arange(0, len(P), s_), len(P)-1]); mp[n] = len(E); E.append(dict(i=i, P=P[j], r=r[j], kol=kol, od=[mp[od[0]], od[1]] if od and od[0] in mp else False, cz=len(mp)-1, p=3, widok=[-10, 8], **({'bar': bar} if bar else {})))
        druk(i, len(mp), 'odcinków')
    z_atlasu('dane3d_zyly.json', r'z-wrotna(--g-(prawa|lewa))?$', 'p-w-rozg-wrotnej', 'z', .75); z_atlasu('dane3d.json', r't-watrobowa-wlasciwa(--g-(prawa|lewa))?$', 'p-w-rozg-tetnicy', 't', .7); z_atlasu('dane3d_zyly.json', r'z-watrobowe$', 'p-w-zyly-watrobowe', 'z', 1.2, bar='zyla-watrobowa')
    # twory wnęki i naczynia wymienione w Łacinie: krótkie odcinki, widoczne po wybraniu
    def odc(plik, i, cz, i2, kol, war, w, cz2=0):
        for c in json.load(open(T3+'/'+plik))['e']:
            if c['i'] == i and c.get('cz', 0) == cz:
                P, r = np.array(c['os'], float).reshape(-1, 3)/20, np.array(c['r'], float)/50; m = war(P); P, r = P[m], r[m]
                if len(P) > 1: Q = krzywa(P, 1.6); l, lp = dl(Q)/dl(Q)[-1], dl(P)/dl(P)[-1]; E.append(dict(i=i2, P=Q, r=np.interp(l, lp, r), kol=kol, od=False, cz=cz2, p=3, lt=1, widok=w)); return
        druk('brak odcinka', i, cz)
    for cz2, cz in enumerate((1, 2)): odc('dane3d_zyly.json', 'z-przypepkowe', cz, 'p-w-zyly-przypepkowe', 'z', lambda P: P[:, 2] > 962, [24, -6], cz2)
    n0_ = len(E); dz_ = json.load(open(T3+'/dane3d.json'))['e']
    for cz2, c in enumerate([c for c in dz_ if c['i'] == 't-pecherzykowa']): P = np.array(c['os'], float).reshape(-1, 3)/20; r = np.maximum(np.array(c['r'], float)/50, .5); E.append(dict(i='p-pz-tetnica', P=P, r=r, kol='t', od=False, cz=cz2, p=3, lt=1, widok=[-24, -14]))
    for ob, i, n in (('wneka-przewod', 'p-z-przewod-watrobowy', n1), ('wneka-galaz-prawa', 'p-z-galaz-prawa', np_), ('wneka-galaz-lewa', 'p-z-galaz-lewa', nl)): B[ob] = dict(zip('vt', rurka(E[n]['P'], E[n]['r']*.97, 12)), i=i, bar='zolc', tr=None, p=2, lt=1)
    return B, E, LIN, PK
if __name__ == '__main__':
    import pickle, time, re; t0 = time.time(); INF = pickle.load(open(T3+'/cache/pok_wt_1.pkl', 'rb'))[3]; B, E, LIN, PK = licz_zolc(INF); pickle.dump((B, E, LIN, PK), open(T3+'/cache/pok_wt_2.pkl', 'wb')); print(round(time.time()-t0), 's'); [print('  ', k, len(o['t'])) for k, o in B.items()]
