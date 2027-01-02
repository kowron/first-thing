"""Region kg: żyły kończyny górnej i ściany bocznej tułowia (Bochenek t. V, s. 490–504, 544). Uruchom: python3 zyly_src/kg.py && python3 lib/zyly.py sprawdz kg
Oś zaczyna się przy UJŚCIU. Pomoce i pomiary: zyly_src/kg_nar_z.py; głębokie – wzdłuż gotowych tętnic (tetnice/kg.json), skórne – kotwice ks(poziom, kąt) pod skórą.
Okolica łokcia (s. 498–500): LEWA = typ M (60%): pośrodkowa odłokciowa + pośrodkowa odpromieniowa; PRAWA = typ N (8%): jedna skośna ż. pośrodkowa łokcia. PRAWA_N=False → po obu stronach typ M (wtedy bez z-posrodkowa-lokcia)."""
from kg_nar_z import *
PRAWA_N = True
Tt = {k: tetnica(k) for k in ('t-pachowa', 't-ramienna', 't-promieniowa', 't-lokciowa')}
# ═════════ PNIE: podobojczykowa → pachowa → ramienna przyśrodkowa (jedna wspólna krzywa)
KZ, KZP = np.array([25.5, -117.5, 1346.5]), np.array([-26.5, -118, 1347])
SUB = [tuple(KZ), (35, -113, 1349), (50, -109, 1346), (63, -109, 1339.6), (75, -109, 1332.6)]
Pp, rp = Tt['t-pachowa']; Q = obokN(Pp, rp, 4.6, (-.35, -.9, -.45), 1.2)[4:]; Q = Q[Q[:, 0] > 84]; Q = Q[::4]
Pr, rr_ = Tt['t-ramienna']; Rm = obokN(Pr, rr_, (2.7, 2.4, 2, 1.8), (-1, -.35, 0), .5)
PACH_ = ws((75, -109, 1332.6), Q[:-1], (144.6, -89.6, 1259))
o_sub, o_pach, o_rm = lancuch(SUB, PACH_, ws(PACH_[-1], Rm[8:][::4], Rm[-1]))
OB = Pow(['re:^Left (clavicle|scapula|humerus|first rib|second rib|third rib)$'], lekko=6000)
def pien(P, r): return gladz(uloz(P, r, OB, .5, .5, 14, 3., 0., krok=1.6), None, 1.2)
o_pach = pien(o_pach, (4.9, 4.7, 4.3, 3.8)); o_pach[0] = PACH_[0]
o_sub = uloz(o_sub, (5.2, 4.9), OB, .2, .3, 10, 6., 0., krok=1.6); o_sub = gladz(o_sub, None, 1.5)
SUBO = dod('z-podobojczykowa', o_sub, (5.2, 5.1, 5., 4.9), lustro=False, p=1, bul=.03, widok=[15, 5])
dod('z-podobojczykowa-prawa', ws(KZP, lus(o_sub)[4:]), (5.3, 5.2, 5., 4.9), st='P', p=1, bul=.03, widok=[-15, 5])
PACH = dod('z-pachowa', ws(SUBO[-1], o_pach[1:]), (4.9, 4.7, 4.3, 3.8), p=1, bul=.03, widok=[10, 0]); KP = PACH[-1]
# ═════════ żż. ramienne: przyśrodkowa (grubsza powyżej ujścia ż. odłokciowej) i boczna, z mostkami
o_rm = uloz(ws(KP, o_rm[3:]), (3., 2.8, 2.2, 1.9, 1.8), KOSCI, .5, .35, st0=2.)
RA = dod('z-ramienne', o_rm, (3.1, 2.9, 2.5, 1.95, 1.85, 1.8, 1.75), cz=0, p=1, widok=[-30, 0])
Rl = obokN(Pr, rr_, 1.8, (1, -.25, 0), .45)
RB = dod('z-ramienne', uloz(ws(KP, (150.5, -90.5, 1251), (157.5, -86.5, 1236), Rl[14:][::2], Rl[-1]), (2., 1.8, 1.7), KOSCI, .5, .35, st0=4.), (2.1, 1.8, 1.75, 1.7), cz=1, p=1, widok=[-30, 0])
def mostek(id, A, B, P, r, i, rm, cz, zn=1, n=None, st='L', **k):
    """poprzeczne zespolenie między dwiema żyłami towarzyszącymi: z wierzchołka i osi A do B, z przodu (zn=1) albo z tyłu (−1) tętnicy P"""
    a = A[i]; b = B[np.argmin(np.linalg.norm(B-(a+(0, 0, (-1.5 if i % 2 else 1.5))), axis=1))]; j = int(np.argmin(np.linalg.norm(P-(a+b)/2, axis=1))); t = P[min(len(P)-1, j+1)]-P[max(0, j-1)]; m = np.cross(t, a-b); m /= max(np.linalg.norm(m), 1e-9); m *= (1 if m@np.array(n if n is not None else (0, -1., 0)) > 0 else -1)*zn
    c = P[j]+m*(np.atleast_1d(r)[min(j, len(np.atleast_1d(r))-1)]+rm+.35); dod(id, krzywa([a, (a+c)/2+m*rm*.6, c, (b+c)/2+m*rm*.6, b], .6), rm, st, cz, od=id, bul=0, krok=1., p=3, **k)
for j, f in enumerate((.2, .36, .5, .63, .77, .9)): mostek('z-ramienne', RA, RB, Pr, rr_, int(f*len(RA)), .75, 20+j, 1 if j % 2 else -1)
# ═════════ przedramię: żż. promieniowe i łokciowe, spływ w zgięciu łokciowym
KA, KB = RA[-1], RB[-1]
def para2(id, P, r, rz, N, ja, jb, cz=0, od=None, skok=6, konA=None, konB=None, mosty=0, bez=(), pp=None, S_=KOSCI, o=.35, nm=None, **k):
    """dwie żyły towarzyszące tętnicy P: N i −N; ja/jb = dopięcia (punkty na osi rodzica)"""
    A, B = obokN(P, r, rz, N, .3), obokN(P, r, rz, -np.array(N, float), .3); w = []
    for X, jj, kn, c in ((A, ja, konA, 0), (B, jb, konB, 1)):
        X = ws(jj, X[skok:]) if kn is None else ws(jj, X[skok:-4], kn); w.append(dod(id, uloz(krzywa(X[::2] if len(X) > 14 else X, 1.), rz, S_, o, .25, 12, st0=2.5, st1=2. if kn is not None else 0, bez=bez), rz, cz=cz+c, od=od, **({'p': pp} if pp else {}), **k))
    for j in range(mosty): mostek(id, w[0], w[1], P, r, int((j+.75)/(mosty+.4)*min(len(w[0]), len(w[1]))), float(np.atleast_1d(rz)[-1])*.62, cz+20+j, 1 if j % 2 else -1, n=nm)
    return w
Po, ro = Tt['t-promieniowa']; Pl, rl = Tt['t-lokciowa']
PRB, PRA = para2('z-promieniowe', Po, ro, (1.35, 1.15, 1., .9), (1, .1, 0), RB[-1], RB[-4], skok=7, mosty=6, widok=[25, 0], pp=2)
LOA, LOB = para2('z-lokciowe', Pl, rl, (1.4, 1.2, 1.05, .9), (-1, .1, 0), RA[-1], RA[-4], skok=7, mosty=6, widok=[-10, 0], pp=2)
# splot spływu: połączenie obu par w rozwidleniu tętnicy
dod('z-lokciowe', krzywa([LOB[5], (LOB[5]+PRA[5])/2+(0, -1.2, -2), PRA[5]], .7), .85, cz=30, od='z-lokciowe', bul=0, p=3)
dod('z-lokciowe', krzywa([RA[-3], (RA[-3]+RB[-3])/2+(0, -4.2, 1), RB[-3]], .7), 1.1, cz=31, od='z-ramienne', bul=0, p=3)
# żż. międzykostne: wspólny pień do spływu w zgięciu łokciowym, pary przednie (na błonie) i tylne (między warstwami prostowników)
Pw, rw = tetnica('t-miedzykostna-wspolna'); G = obokN(Pl, rl, 1.2, (.25, 1, 0), .3); i0 = int(np.argmin(np.linalg.norm(Pl-Pw[0], axis=1)))
MW = dod('z-miedzykostne', uloz(krzywa(ws(LOB[2], G[5:i0:3], obokN(Pw, rw, 1.2, (0, .5, 1), .3)[2:], Pw[-1]+(1.4, .6, -2.5)), 1.), 1.2, KOSCI, .3, .25, st0=3., st1=1.), (1.3, 1.2, 1.1), cz=0, od='z-lokciowe', p=3, widok=[-20, 0])
Pmp, rmp = tetnica('t-miedzykostna-przednia'); Pmt, rmt = tetnica('t-miedzykostna-tylna')
MP = para2('z-miedzykostne', Pmp[:int(len(Pmp)*.86)], rmp, (.8, .7, .5), (1, 0, 0), MW[-1], MW[-2], cz=1, od='z-miedzykostne', skok=6, mosty=4, pp=3, o=.15, widok=[0, 0])
MT = para2('z-miedzykostne', Pmt[:int(len(Pmt)*.9)], rmt, (.8, .7, .5), (1, 0, 0), MW[-1], MW[-2], cz=3, od='z-miedzykostne', skok=6, pp=3, o=.15, widok=[170, 0])
# ż. głęboka ramienia i żż. poboczne łokciowe
def tow(id, tet, r, N, start, cz=0, tcz=0, skok=3, do=1., st1=0., S_=KOSCI, o=.35, **k):
    P, q = tetnica(tet, 'L', tcz); P, q = P[:max(4, int(len(P)*do))], q[:max(4, int(len(P)*do))]; X = obokN(P, q, r, N, .3); return dod(id, uloz(krzywa(ws(start, X[skok:]), 1.), r, S_, o, .25, 12, st0=2.), r, cz=cz, **k)
GL = tow('z-gleboka-ramienia', 't-gleboka-ramienia', (1.7, 1.5, 1.2), (.2, 1, .6), wz('z-ramienne', (156, -80, 1226), cz=0), p=2, widok=[170, 0])
_q, _ = tetnica('t-poboczna-promieniowa'); dod('z-gleboka-ramienia', uloz(krzywa(ws(GL[-1], obokN(_q, _, .8, (.4, .6, .8), .3)[4:int(len(_q)*.75)]), 1.), (1., .8, .5), KOSCI, .3, .25, st0=2.), (1., .8, .5), cz=1, od='z-gleboka-ramienia', p=3)
_q, _ = tetnica('t-poboczna-srodkowa'); dod('z-gleboka-ramienia', uloz(krzywa(ws(GL[-2], obokN(_q, _, .8, (-1, .4, 0), .3)[4:int(len(_q)*.75)]), 1.), (.95, .75, .5), KOSCI, .3, .25, st0=2.), (.95, .75, .5), cz=2, od='z-gleboka-ramienia', p=3)
tow('z-poboczne-lokciowe', 't-poboczna-lokciowa-gorna', (1.2, 1., .6), (-.6, .8, 0), wz('z-ramienne', (163, -76, 1208), cz=0), cz=0, do=.9, p=3, widok=[-32, 0])
tow('z-poboczne-lokciowe', 't-poboczna-lokciowa-dolna', (1.1, .9, .6), (-.4, -.6, .8), wz('z-ramienne', (192, -87, 1087), cz=0), cz=1, p=3, widok=[-35, 0])
_q, _ = tetnica('t-poboczna-lokciowa-dolna', cz=1); dod('z-poboczne-lokciowe', uloz(krzywa(ws(szuk('z-poboczne-lokciowe', cz=1)[0]['os'][3*4:3*5], obokN(_q, _, .7, (-.7, 0, .8), .3)[4:]), 1.), (.8, .65, .45), KOSCI, .3, .25, st0=1.5), (.8, .65, .45), cz=2, od='z-poboczne-lokciowe', p=3)

# ═════════ RĘKA GŁĘBOKA: łuki podwójne
Pg, rg = tetnica('luk-dloniowy-gleboki'); Pp_, rp_ = tetnica('luk-dloniowy-powierzchowny')
KREKA = Pow(['re:^Left (scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate|radius|ulna)$', 're:^Left (first|second|third|fourth|fifth) metacarpal bone', 're:phalanx of left (thumb|index|middle|ring|little)'], lekko=5000)
def wpl(P): T = np.gradient(P, axis=0); return np.cross(T, [0, 1., 0])              # prostopadle do łuku w płaszczyźnie dłoni
LGB, LGA = para2('z-luk-dloniowy-gleboki', Pg, rg, (.8, .7, .6), wpl(Pg), PRB[-1], PRA[-1], skok=2, mosty=3, pp=3, S_=KREKA, o=.15, widok=[0, 0], nm=(0, -1, 0))
LPA, LPB = para2('z-luk-dloniowy-powierzchowny', Pp_, rp_, (.85, .75, .6), wpl(Pp_), LOB[-1], LOA[-1], skok=2, mosty=3, pp=3, S_=KREKA, o=.15, widok=[0, 0], nm=(0, -1, 0))
_q, _ = tetnica('g-dloniowa-powierzchowna'); dod('z-luk-dloniowy-powierzchowny', uloz(krzywa(ws(LPA[-1], obokN(_q, _, .6, (1, 0, 0), .3)[::-1][3:-3:2], wz('z-promieniowe', _q[0], cz=0)), 1.), .6, KREKA, .15, .2, st0=2., st1=2.), .6, cz=5, od='z-luk-dloniowy-powierzchowny', p=3)      # zespolenie z żż. promieniowymi
_q, _ = tetnica('g-dloniowa-gleboka'); dod('z-luk-dloniowy-gleboki', uloz(krzywa(ws(LGA[-1], obokN(_q, _, .55, (-.5, 0, -1), .3)[::-1][2:-2:2], wz('z-lokciowe', _q[0], cz=0)), .8), .55, KREKA, .15, .2, st0=2., st1=2.), .55, cz=5, od='z-luk-dloniowy-gleboki', p=3)                   # zespolenie z żż. łokciowymi
SD = {}
for n in (1, 2, 3):
    P, q = tetnica('tt-dloniowe-srodrecza', cz=n); A = min(LGA, key=lambda p: np.linalg.norm(p-P[0])); B = min(LGB, key=lambda p: np.linalg.norm(p-P[0]))
    for j, (s0, N) in enumerate(((A, (1, 0, 0)), (B, (-1, 0, 0)))): lk = 'z-luk-dloniowy-gleboki'; SD[n, j] = dod('z-dloniowe-srodrecza', uloz(krzywa(ws(s0, obokN(P, q, .5, N, .25)[3:-1]), .9), (.55, .5, .42), KREKA, .1, .2, st0=1.5), (.55, .5, .42), cz=2*n-1+j, p=4, bul=.05, widok=[0, 0])
def palec_dl(i, bok, t1=.62):
    """bliższy członek palca: ż. dłoniowa palca tuż przy t. właściwej, od strony dłoni i środka"""
    return [pk(PP[i], t, bok*g_, 2.6) for t, g_ in ((.12, 132), (.36, 138), (t1, 142))]
for n in (1, 2, 3):
    P, q = tetnica('tt-dloniowe-wspolne-palcow', cz=n); s0 = min(LPB, key=lambda p: np.linalg.norm(p-P[min(3, len(P)-1)])); X = obokN(P, q, .65, (0, -1, .2) if n != 2 else (.4, -1, .2), .25); G = dod('z-dloniowe-palcow', uloz(krzywa(ws(s0, X[4:]), .9), (.75, .7, .65), None, 0, .2, st0=1.5), (.75, .7, .65), cz=n, p=4, bul=.05, widok=[0, 0])
    for j, (i, b) in enumerate(((n, -1), (n+1, 1))): dod('z-dloniowe-palcow', uloz(krzywa(ws(G[-1], palec_dl(i, b)), .9), (.62, .5, .38), KREKA, .2, .2, st0=1.), (.62, .5, .38), cz=10+2*n+j, od='z-dloniowe-palcow', p=4, bul=.05)
P, q = tetnica('tt-dloniowe-wlasciwe-palcow', cz=7); s0 = min(LPB, key=lambda p: np.linalg.norm(p-P[3])); X = obokN(P[:int(len(P)*.42)], q, .6, (1, -.6, 0), .25); dod('z-dloniowe-palcow', uloz(krzywa(ws(s0, X[5:], palec_dl(4, -1)[1:]), .9), (.65, .55, .38), KREKA, .2, .2, st0=1.5), (.65, .55, .38), cz=4, p=4, bul=.05)
P, q = tetnica('tt-dloniowe-wlasciwe-palcow', cz=8); s0 = LPB[-1]; dod('z-dloniowe-palcow', uloz(krzywa(ws(s0, (s0+SR[0].p(.9, -.55, 1.15, 3.2))/2+(0, -1, -1), SR[0].p(.9, -.55, 1.15, 3.2), palec_dl(0, -1)[1:]), .9), (.65, .55, .38), KREKA, .2, .2, st0=1.5), (.65, .55, .38), cz=5, p=4, bul=.05)

# ═════════ ŻYŁY SKÓRNE RAMIENIA I PRZEDRAMIENIA
SKW = lambda P: np.clip((1212-P[:, 2])/34., 0, 1)                                       # w bruździe naramienno-piersiowej i w okolicy ujścia żyła leży głęboko
def skor(id, P, r, z, st='L', cz=0, fal=1.1, dl=38., k0=True, k1=False, waga=None, luz=(1.6, 4.), wyg=1.6, wygk=0, **k):
    """żyła skórna: krzywa przez punkty → falowanie → pod skórę"""
    P = krzywa(P, 1.5); Q = rowno(P, 2.); Q = fala(Q, fal, dl, z) if fal else Q; Q = skorna(Q, r, waga, k0, k1, luz, wyg=wyg)
    if k0: Q[0] = P[0]
    if k1: Q[-1] = P[-1]
    Q = uloz(Q, r, None, 0, .25, 8, st0=4. if k0 else 0., st1=4. if k1 else 0., krok=1.6)          # od tętnic (ich drobne gałęzie podskórne)
    if wygk: Q = gladz(rowno(Q, 1.6), None, wygk)                                            # łagodzenie zygzaków po odsunięciu od tętnic
    return dod(id, Q if st == 'L' else lus(Q), r, st, cz, **k)
UJ = wz('z-pachowa', (112, -106, 1322))                                                 # ujście ż. odpromieniowej: ok. 2,5–3 cm poniżej obojczyka
A0, A1 = np.array([238.5, 0, 787.]), np.array([281.5, 0, 787.])                       # końce łuku grzbietowego śródręcza
K_ODL, K_ODP = grz(234, 796, 3.2), grz(281.5, 800, 3.6)
ODP = skor('z-odpromieniowa', [UJ, UJ+(5, -5.5, -3.5), (125.5, -119.6, 1312.4), (133.5, -124.8, 1307.2), (141.4, -128.6, 1300.4), (149.4, -127.8, 1291.6), (157.5, -124, 1282.6), (172, -114.5, 1265), (187, -104, 1246), (197.5, -96, 1228)]+[ks(z, a, 5) for z, a in
    [(1205, 64), (1180, 72), (1150, 74), (1122, 69), (1095, 62), (1067, 53), (1040, 45), (1012, 39), (984, 37), (956, 42), (930, 54), (903, 67), (876, 82), (850, 98), (830, 110), (815, 119)]]+[K_ODP], (3., 2.75, 2.6, 2.4, 2.35, 2.3, 2.2, 2.05, 1.95), 11, waga=SKW, k1=True, luz=(1.6, 4.4), p=1, widok=[25, 0], fal=1.3, dl=46, wygk=3.)
RS = wz('z-ramienne', (162, -80, 1208), cz=0)
SKB = lambda P: np.clip((1112-P[:, 2])/45., 0, 1)                                       # od połowy ramienia pod powięzią
ODL = skor('z-odlokciowa', [RS, (164, -79.5, 1196), (166.2, -75, 1180), (169, -70.5, 1160), (171.5, -67, 1139), (174, -65.5, 1118), (175.5, -65, 1098), (175.5, -66, 1080)]+[ks(z, a, 5) for z, a in
    [(1062, -90), (1042, -86), (1015, -84), (985, -84), (955, -82), (925, -79), (898, -77), (872, -78), (848, -84), (828, -94), (811, -110)]]+[K_ODL], (2.75, 2.8, 2.8, 2.65, 2.4, 2.25, 2.1, 1.9, 1.8), 12, waga=SKB, k1=True, luz=(1.6, 4.4), p=1, widok=[-25, 0], fal=1.3, dl=50)
def zv(id, z, st='L', cz=0): P = oska(szuk(id, st if szuk(id, st, cz) else 'L', cz)[0]); return P[np.argmin(abs(P[:, 2]-z))]
# ── okolica łokciowa
def srodk(st, typ):
    lu = dict(st=st, lustro=False) if st == 'L' else dict(st=st); s = lus if st == 'P' else (lambda x: np.array(x)); O = 'z-odlokciowa'; C = 'z-odpromieniowa'; PA = 'z-posrodkowa-przedramienia'; z0 = 200 if st == 'P' else 0
    dol = [(966, 5), (940, 3), (914, 2), (888, 1), (862, -1), (838, 2)]; NAD_ = dlon(255, 806, 2.6)
    if typ == 'M':
        W = ks(994, -4, 4.5); a, b = zv(O, 1062), zv(C, 1058)
        MO = skor('z-posrodkowa-odlokciowa', [a, ks(1050, -72, 5), ks(1033, -50, 5), ks(1012, -24, 5), W], (2.7, 2.6, 2.55), 31+z0, k1=True, fal=.8, p=1, widok=[-10, 0], **lu)
        skor('z-posrodkowa-odpromieniowa', [b, ks(1046, 42, 5), ks(1030, 28, 5), ks(1012, 12, 5), W], (1.75, 1.65, 1.6), 32+z0, k1=True, fal=.7, p=1, widok=[10, 0], **lu)
        PRZ = skor(PA, [W, ks(981, 3, 4.5)]+[ks(z, k, 3.5) for z, k in dol]+[NAD_], (2.55, 2.1, 1.8, 1.6, 1.4, 1.2), 33+z0, od='z-posrodkowa-odlokciowa', k1=True, luz=(1.2, 3.4), p=1, widok=[0, 0], fal=1.2, **lu); G0 = MO; gid = 'z-posrodkowa-odlokciowa'; pp = (-28, 1018)
    else:
        a, b = zv(O, 1064), zv(C, 972)
        MO = skor('z-posrodkowa-lokcia', [a, ks(1052, -73, 5), ks(1036, -48, 5), ks(1018, -20, 5), ks(1000, 8, 5), ks(985, 26, 5), b], (2.7, 2.6, 2.5, 2.3, 2.15), 41, k1=True, fal=.8, p=1, widok=[10, 0], **lu)
        PRZ = skor(PA, [s(wz('z-posrodkowa-lokcia', s(ks(1016, -17, 5)))), ks(1000, -12, 4.5), ks(983, -4, 4.5)]+[ks(z, k, 3.5) for z, k in dol]+[NAD_], (1.5, 1.45, 1.35, 1.25, 1.15), 42, od='z-posrodkowa-lokcia', k1=True, luz=(1.2, 3.4), p=1, widok=[0, 0], fal=1.2, **lu); G0 = MO; gid = 'z-posrodkowa-lokcia'
    MO, PRZ = s(MO), s(PRZ)
    # ż. pośrodkowa głęboka łokcia: otworem w powięzi do żż. ramiennych
    q = MO[np.argmin(abs(MO[:, 2]-1030))]; e = RA[np.argmin(abs(RA[:, 2]-1040))]; P = krzywa([q, q+(1.5, 4, -1), (q+e)/2+(1, 1, -2.5), e+(-1, -2.5, 0), e], .8); dod('z-posrodkowa-gleboka-lokcia', s(P), (1.35, 1.25, 1.2), cz=0, od=gid, p=2, bul=.03, widok=[-15 if st == 'L' else 15, 0], **lu)
    # sieć przedramienia: skośne połączenia i dopływy ż. pośrodkowej
    for c, (z1, id2, z2, m, r) in enumerate([(952, C, 905, [(930, 24)], 1.), (925, O, 880, [(904, -36)], .95), (890, C, 846, [(870, 38)], .8), (862, O, 828, [(846, -48)], .75)], 1):
        e = s(zv(id2, z2)); e = np.array(e) if st == 'P' and not len(szuk(id2, 'P')) else e; e = e*np.sign(e[0]) if False else e
        a_ = PRZ[np.argmin(abs(PRZ[:, 2]-z1))]; e = zv(id2, z2); skor(PA, [a_]+[ks(z, k, 4) for z, k in m]+[e], (r, r*.85, r*.9), 50+c+z0, cz=c, od=PA, k1=True, p=3, fal=1.4, dl=30, **lu)
    for c, (z1, m, r) in enumerate([(972, [(958, -14), (940, -24), (918, -32)], .8), (900, [(886, -12), (868, -22), (850, -30)], .7), (872, [(858, 12), (842, 20), (824, 26)], .65)], 6):
        a_ = PRZ[np.argmin(abs(PRZ[:, 2]-z1))]; skor(PA, [a_]+[ks(z, k, 4) for z, k in m], (r, r*.6), 60+c+z0, cz=c, od=PA, p=4, fal=1., dl=24, **lu)
    # sieć skórna dłoni (na rozcięgnie): 5 pasm wachlarzowato od zgięcia ręki i poprzeczki na przemian = wieloboczne oczka
    X = [[250, 244, 238, 235, 233, 231, 230], [252, 249, 247, 245, 244, 243, 243], [255, 256, 257, 257, 257, 257, 257], [258, 263, 267, 269, 270, 271, 271], [260, 269, 277, 281, 283, 284, 284]]; Zr = [799, 790, 780, 769, 758, 746, 735]; g = np.random.default_rng(5); N = {}
    for k, xx in enumerate(X):
        for j, z in enumerate(Zr): N[k, j] = dlon(xx[j]+(g.uniform(-1.6, 1.6) if j else 0), z+g.uniform(-2.2, 2.2)+(2.5 if (j+k) % 2 else -2.5), 1.9)
    p0 = PRZ[-1]; SI = {}
    for k in (2, 0, 1, 3, 4): SI[k] = s(skor(PA, [p0]+[N[k, j] for j in range(0 if k != 2 else 1, 7)], (.8, .65, .5) if k in (1, 2, 3) else (.7, .55, .42), 70+k+z0, cz=20+k, od=PA, fal=0, luz=(.9, 1.7), wyg=.8, p=4, **lu))
    c = 30
    for j in range(1, 7):
        for k in range(4):
            if (j+k) % 2 or j == 6: a_, e = (SI[u][np.argmin(np.linalg.norm(SI[u]-N[u, j], axis=1))] for u in (k, k+1)); skor(PA, [a_, (a_+e)/2+(0, 0, g.uniform(-2, 2)), e], (.5, .45, .5), 80+c+z0, cz=c, od=PA, k1=True, fal=0, luz=(.9, 1.7), wyg=.5, p=4, bul=0, **lu); c += 1
    return SI
SI = srodk('L', 'M'); srodk('P', 'N' if PRAWA_N else 'M')
# ── żyły dodatkowe i sieć tylna przedramienia
DOD = skor('z-odpromieniowa-dodatkowa', [zv('z-odpromieniowa', 1022)]+[ks(z, a, 4.5) for z, a in [(1006, 56), (984, 74), (958, 92), (930, 108), (902, 124), (874, 140), (846, 152), (822, 162)]]+[grz(262, 796, 3)], (1.75, 1.65, 1.5, 1.3, 1.1), 21, k1=False, p=2, widok=[80, 0], fal=1.4)
OTY = skor('z-odlokciowa-tylna-przedramienia', [zv('z-odlokciowa', 1046)]+[ks(z, a, 4.5) for z, a in [(1028, -103), (1004, -122), (976, -138), (946, -148), (916, -152), (886, -152), (858, -148), (832, -140), (810, -136)]]+[grz(241, 795, 3)], (1.7, 1.6, 1.45, 1.25, 1.05), 22, p=2, widok=[-140, 0], fal=1.4)
for c, (z1, m, z2, r) in enumerate([(968, [(948, 122), (934, 160)], 920, .85), (912, [(894, 158), (880, 180)], 868, .8), (862, [(846, 176)], 836, .7)], 1): skor('z-odpromieniowa-dodatkowa', [DOD[np.argmin(abs(DOD[:, 2]-z1))]]+[ks(z, a, 4) for z, a in m]+[OTY[np.argmin(abs(OTY[:, 2]-z2))]], (r, r*.85, r*.9), 100+c, cz=c, od='z-odpromieniowa-dodatkowa', k1=True, p=3, fal=1.3, dl=28)
skor('z-odpromieniowa-dodatkowa', [DOD[np.argmin(abs(DOD[:, 2]-900))], ks(886, 108, 4), zv('z-odpromieniowa', 868)], (.8, .7, .75), 104, cz=4, od='z-odpromieniowa-dodatkowa', k1=True, p=3, fal=0)
skor('z-odlokciowa-tylna-przedramienia', [OTY[np.argmin(abs(OTY[:, 2]-898))], ks(882, -122, 4), zv('z-odlokciowa', 862)], (.8, .7, .75), 105, cz=1, od='z-odlokciowa-tylna-przedramienia', k1=True, p=3, fal=0)
skor('z-odlokciowa-tylna-przedramienia', [OTY[np.argmin(abs(OTY[:, 2]-990))], ks(972, -118, 4), ks(950, -112, 4), ks(926, -112, 4)], (.8, .45), 106, cz=2, od='z-odlokciowa-tylna-przedramienia', p=4)
# drobne dopływy ramienia i barku (s. 497: „drobniejsze żyły powierzchowne przedramienia, ramienia oraz barku”)
for c, (z1, m, r) in enumerate([(1248, [(1238, 52), (1228, 72), (1214, 92), (1196, 108)], 1.05), (1176, [(1162, 92), (1142, 108), (1118, 122), (1092, 130)], 1.), (1130, [(1114, 88), (1094, 98), (1070, 104), (1048, 106)], .9), (1100, [(1086, 38), (1068, 24), (1052, 14)], .75)], 2): skor('z-odpromieniowa', [zv('z-odpromieniowa', z1)]+[ks(z, a, 5) for z, a in m], (r, r*.75, .42), 110+c, cz=c, od='z-odpromieniowa', p=3, luz=(1.6, 4.4))
for c, (z1, m, r) in enumerate([(1100, [(1086, -72), (1068, -52), (1050, -36)], .8), (1092, [(1078, -122), (1060, -142), (1034, -154)], .9), (1000, [(986, -64), (968, -50), (948, -42)], .75)], 1): skor('z-odlokciowa', [zv('z-odlokciowa', z1)]+[ks(z, a, 5) for z, a in m], (r, r*.75, .42), 120+c, cz=c, od='z-odlokciowa', p=3, luz=(1.6, 4.4))
# zespolenie z ż. szyjną zewnętrzną: przez obojczyk
_e = [c for c in json.load(open(T3+'/zyly/glowa.json'))['nacz'] if c['id'] == 'z-szyjna-zewnetrzna' and c['str'] == 'L' and c['cz'] == 0]
E_ = oska(_e[0]) if _e else np.array([[55.3, -98, 1369.3]]); E_ = E_[np.argmin(abs(E_[:, 2]-1372))]
OBJ = Pow(['Left clavicle']); s0 = zv('z-odpromieniowa', 1302); P = krzywa([s0, (128, -128, 1317), (112, -124, 1332), (98, -118, 1346), (84, -110, 1357), (69, -103, 1366), E_], 1.2)
P = skorna(P, .85, lambda q: np.clip(luk(q)/16, 0, 1), k1=True, luz=(1.2, 2.6)); P = uloz(P, .85, OB, .3, .3, 8, st0=4., st1=4.); dod('z-odpromieniowa', gladz(P, None, 1.5), (1., .85, .8, .85), cz=1, od='z-odpromieniowa', p=3, widok=[10, 15])

# ═════════ GRZBIET RĘKI
SIEC = 'z-siec-grzbietowa-reki' if 'z-siec-grzbietowa-reki' in TT else 'z-luk-grzbietowy-srodrecza'; C0 = 0        # sieć żylna grzbietowa ręki: osobny węzeł, gdy pojawi się w mapa_zyl.json (wymienianka ma ją jako osobną pozycję)
LGR = 'z-luk-grzbietowy-srodrecza'; GSR = 'z-grzbietowe-srodrecza'
LUK = skor(LGR, [ODP[-1], grz(282.5, 788, 3), grz(280.5, 776, 3), grz(274.5, 766, 3), grz(265, 760, 3), grz(255, 759.5, 3), grz(245.5, 764, 3), grz(238.5, 772.5, 3), grz(234.5, 784, 3), ODL[-1]], (1.85, 1.75, 1.7, 1.75, 1.8), 130, k1=True, fal=.7, dl=30, luz=(1.1, 2.6), p=2, widok=[175, 0])
kon = lambda P, z, x=None: P[np.argmin(abs(P[:, 2]-z)+(0 if x is None else abs(P[:, 0]-x)))]
# węzły między palcami J0…J4: tu schodzą się łuki grzbietowe sąsiednich palców
J = {0: pk(SR[1], .97, 62, 2.2), 4: pk(SR[4], .97, -62, 2.2)}
for n in (1, 2, 3): J[n] = (pk(PP[n], .02, -35, 2.2)+pk(PP[n+1], .02, 35, 2.2))/2+(0, 0, 4)
st_ = {1: kon(LUK, 773, 279), 2: kon(LUK, 761, 268), 3: kon(LUK, 760, 254), 4: kon(LUK, 766, 243)}; sr_ = {1: (284, 748), 2: (273, 742), 3: (256, 741), 4: (242, 746)}; DG = {}
for n in (1, 2, 3, 4): a_ = st_[n]; DG[n] = skor(GSR, [a_, grz(*sr_[n], 3), J[n-1]], (1.5, 1.35, 1.25), 140+n, cz=n, fal=1., dl=26, luz=(1.1, 2.4), wyg=1.2, p=2 if n in (2, 3) else 3, widok=[175, 0])
SAL = skor('z-odlokciowa-palca-malego', [ODL[-1], pk(SR[4], .2, -78, 3), pk(SR[4], .5, -76, 3), pk(SR[4], .78, -72, 2.6), J[4]], (1.6, 1.45, 1.25), 150, fal=.8, dl=26, luz=(1.7, 3.), p=2, widok=[-150, 0])
# siatka grzbietowa: skośne połączenia między żż. grzbietowymi śródręcza
for c, (A, za, B, zb) in enumerate([(DG[1], 752, DG[2], 742), (DG[2], 737, DG[3], 746), (DG[3], 744, DG[4], 735), (DG[4], 752, SAL, 742)], 1): a_, e = kon(A, za), kon(B, zb); skor(SIEC, [a_, (a_+e)/2+(0, 3, (-1)**c*1.5), e], (.9, .8, .9), 155+c, cz=c+C0, od=GSR, k1=True, fal=0, luz=(1.1, 2.4), p=3, bul=.04, widok=[175, 0])
for c, (A, x, zl, m) in enumerate([(DOD, 267, 761, (268, 779)), (OTY, 246, 764, (243, 781)), (DOD, 252, 760, (256, 777))], 5):
    a_ = LUK[np.argmin(np.hypot(LUK[:, 0]-x, LUK[:, 2]-zl))]; skor(SIEC, [a_, grz(*m, 3), A[-1]], (1., .85, .95), 160+c, cz=c+C0, od=LGR, k1=True, fal=.8, dl=20, luz=(1.1, 2.4), p=3, bul=.04, widok=[175, 0])     # podłużne oczka między łukiem a żyłami grzbietu przedramienia
# łuki grzbietowe palców (II–V) i podłużne żyłki do paznokcia
DKON = {n: (DG[n+1][-1] if n < 4 else SAL[-1]) for n in range(5)}; LGP = {}
def pal(id, L, r, z, cz, od, k1=False, **k):
    """żyłka palca przez punkty pk (już pod skórą)"""
    P = gladz(krzywa(L, .8), None, 1.); return dod(id, P, r, cz=cz, od=od, bul=k.pop('bul', .04), **k)
najb = lambda A, q: A[np.argmin(np.linalg.norm(A-q, axis=1))]
for i in (1, 2, 3, 4):
    K, S_, D_ = PP[i], PS[i], PD[i]; LGP[i] = pal(GSR, [DKON[i-1], pk(K, .2, 52), pk(K, .4, 34), pk(K, .52, 0), pk(K, .4, -34), pk(K, .2, -52), DKON[i]], (.95, .85, .8, .85, .95), 0, 10+i, GSR, p=3, widok=[175, 0]); w = []
    for j, b in enumerate((1, -1)): w.append(pal(GSR, [najb(LGP[i], pk(K, .45, 26*b))]+[pk(K, .7, 27*b), pk(K, .93, 36*b), pk(S_, .25, 27*b), pk(S_, .6, 25*b), pk(S_, .92, 32*b), pk(D_, .22, 36*b), pk(D_, .58, 60*b, 1.2)], (.64, .54, .4), 0, 20+2*i+j, GSR, p=4))
    for u, (kk, t) in enumerate(((S_, .28), (S_, .72), (D_, .18))): q = pk(kk, t, 0, 1.4); a_, e = najb(w[0], q), najb(w[1], q); pal(GSR, [a_, q+kk.a*1.4, e], .42, 0, 40+3*i+u, GSR, p=4, bul=0)
# ż. odpromieniowa kciuka: brzeg promieniowy kciuka; po stronie łokciowej słabsza żyłka i łuki
KC = pal('z-odpromieniowa-kciuka', [ODP[-1], pk(SR[0], .16, 40, 3.2), pk(SR[0], .4, 46, 3), pk(SR[0], .78, 50, 2.6), pk(PP[0], .12, 50, 2.2), pk(PP[0], .5, 42, 2), pk(PP[0], .9, 46, 1.8), pk(PD[0], .3, 48, 1.6), pk(PD[0], .62, 72, 1.4)], (1.8, 1.65, 1.4, 1.05, .5), 0, 0, None, p=2, bul=.08, widok=[140, 0])
K2 = pal('z-odpromieniowa-kciuka', [najb(KC, pk(SR[0], .6, 48, 2.8)), pk(SR[0], .78, 10, 2.4), pk(SR[0], .97, -28, 2.2), pk(PP[0], .3, -38, 2), pk(PP[0], .7, -36, 1.8), pk(PD[0], .15, -44, 1.6), pk(PD[0], .58, -76, 1.3)], (.95, .75, .45), 0, 1, 'z-odpromieniowa-kciuka', p=3)
for u, t in enumerate((.26, .7)): q = pk(PP[0], t, 0, 1.7); pal('z-odpromieniowa-kciuka', [najb(KC, q), q+PP[0].a*1.8, najb(K2, q)], .55, 0, 2+u, 'z-odpromieniowa-kciuka', p=4, bul=0)
# żż. międzygłowowe: z sieci dłoniowej po bokach palców (od opuszki) wokół podstawy palca na grzbiet; łuki dłoniowe palców i żż. międzypalcowe
MG = 'z-miedzyglowowe-reki'; B_ = {}
for i in (1, 2, 3, 4):
    K, S_, D_ = PP[i], PS[i], PD[i]
    for j, b in enumerate((1, -1)): B_[i, b] = pal(MG, [najb(LGP[i], pk(K, .16, 54*b)), pk(K, .22, 80*b), pk(K, .28, 108*b), pk(K, .4, 134*b), pk(K, .62, 146*b), pk(K, .9, 142*b), pk(S_, .3, 146*b), pk(S_, .7, 144*b), pk(D_, .1, 146*b), pk(D_, .45, 152*b), pk(D_, .8, 168*b, 1.8)], (.75, .66, .54, .4), 0, 2*i-1+j, GSR, p=3, bul=0, widok=[25, -4])
    q = pk(K, .33, 180, 1.8); pal(MG, [najb(B_[i, 1], pk(K, .4, 134)), q, najb(B_[i, -1], pk(K, .4, -134))], (.52, .47, .52), 0, 10+i, MG, p=4, bul=0)
    for u, (kk, t) in enumerate(((K, .8), (S_, .5), (D_, .32))): q = pk(kk, t, 180, 1.6); pal(MG, [najb(B_[i, 1], q), q+kk.a*1.3, najb(B_[i, -1], q)], .4, 0, 20+3*i+u, MG, p=4, bul=0)
for i in (1, 2, 3): a_, e = najb(B_[i, -1], pk(PP[i], .3, -115)), najb(B_[i+1, 1], pk(PP[i+1], .3, 115)); pal(MG, [a_, (a_+e)/2+(0, -.4, 1.2), e], (.52, .47, .52), 0, 40+i, MG, p=4, bul=0)
# żż. przeszywające: z łuku głębokiego / żż. dłoniowych śródręcza przez przestrzenie międzykostne do żż. grzbietowych śródręcza
for n in (1, 2, 3):
    P, q = tetnica('luk-dloniowy-gleboki--gg-przeszywajace', cz=n); X = obokN(P, q, .6, (0, 0, -1), .3); e = DG[n+1][np.argmin(np.linalg.norm(DG[n+1]-(P[-1]+(0, 4, 0)), axis=1))]; s0 = LGA[np.argmin(np.linalg.norm(LGA-P[0], axis=1))]
    dod('z-przeszywajace-reki', uloz(krzywa(ws(s0, X[1:-1:2], (X[-1]+e)/2, e), .8), .68, KREKA, .1, .2, st0=1.5, st1=1.5), (.72, .65, .7), cz=n+1, p=3, bul=.04, widok=[110, 15])
s0 = LGB[1]; e = DG[1][np.argmin(np.linalg.norm(DG[1]-(s0+(0, 10, -14)), axis=1))]; dod('z-przeszywajace-reki', uloz(krzywa([s0, s0+(3.5, 2, -4), (s0+e)/2+(1.5, 1, 0), e], .8), .7, KREKA, .2, .2, st0=1.5, st1=1.5), (.75, .7, .75), cz=1, p=3, bul=.04)

# ═════════ BARK I ŚCIANA TUŁOWIA
PB = 'z-piersiowo-barkowa'; Pt, qt = tetnica('t-piersiowo-barkowa'); s0 = wz('z-odpromieniowa', (122, -117, 1314), cz=0); W = np.array([101., -113.5, 1322.5])
TB = dod(PB, uloz(krzywa([s0, (113, -119.5, 1317), W], 1.), (1.6, 1.5), OB, .6, .3, st0=2.5), (1.65, 1.55, 1.5), cz=0, p=2, widok=[10, 5])
for c, (t, tc, r, N, d) in enumerate([('g-piersiowa', 0, (1.2, .9, .5), (-1, -.3, 0), .95), ('g-piersiowa', 1, (1., .8, .45), (-1, -.3, 0), .95), ('g-barkowa', 0, (1.05, .9, .5), (0, -.6, -1), .85), ('g-podobojczykowa', 0, (.8, .6, .4), (0, -.3, -1), .9), ('g-piersiowa', 2, (.9, .7, .42), (1, -.3, .4), .92)], 1):
    P, q = tetnica(t, 'L', tc); P, q = P[:int(len(P)*d)], q; X = obokN(P, q[:len(P)], r, N, .35); s0 = TB[-1] if c in (1, 2, 4) else TB[-3]; i0 = int(np.argmin(np.linalg.norm(X-s0, axis=1))); m = np.arange(len(X)) > i0; m &= np.linalg.norm(X-s0, axis=1) > 7; dod(PB, uloz(krzywa(ws(s0, X[m][::2], X[-1]), 1.), r, OB, .5, .3, st0=2.), r, cz=c, od=PB, p=3, widok=[10, 5])
def prostuj(P, s):                                                                       # mocne wygładzenie esowatych zagięć z miękkim dojściem do obu końców
    l = luk(P); w = np.clip(np.minimum(l, l[-1]-l)/22., 0, 1)[:, None]; w = w*w*(3-2*w); return gladz(P*(1-w)+gladz(P, None, s)*w, None, 2.)
PBO = 'z-piersiowa-boczna'; Pb, qb = tetnica('t-piersiowa-boczna'); ZEBRA = Pow(['re:^Left (second|third|fourth|fifth|sixth|seventh|eighth|ninth) rib$', 'Left serratus anterior'], lekko=6000)
X = obokN(Pb, qb, (1.7, 1.5, 1.2, .8), (.2, -1, 0), 1.9); PBC = dod(PBO, uloz(prostuj(rowno(uloz(krzywa(ws(wz('z-pachowa', (136, -96, 1296)), (134.5, -99.5, 1291), X[10:-3][::3]), 1.2), (1.8, 1.5, 1.2, .8), ZEBRA, .6, .35, st0=4.), 1.5), 13.), (1.8, 1.5, 1.2, .8), None, 0, .3, 10, st0=4., g=1.2), (1.9, 1.7, 1.35, 1., .7), cz=0, p=2, widok=[45, 0])
for c in (1, 2): P, q = tetnica('t-piersiowa-boczna', 'L', c); X = obokN(P, q, .8, (0, 0, -1), .3); s0 = PBC[np.argmin(np.linalg.norm(PBC-P[0]-(0, 0, -3), axis=1))]; dod(PBO, uloz(krzywa(ws(s0, X[4:-2][::2]), 1.), (.95, .75, .45), ZEBRA, .5, .3, st0=2.), (.95, .75, .45), cz=c, od=PBO, p=3)
# splot żylny otoczki: wieniec wokół brodawki (109, −217, 1200), dwa pierścienie i promieniste dopływy, wszystko w tkance podskórnej
BR = np.array([109., 0, 1200.5]); SO = 'z-splot-otoczki'
def ota(a, r_, gl=2.6): a = np.radians(a); return tul(BR[0]+r_*np.cos(a), BR[2]+r_*np.sin(a), gl)
AW = 200.                                                                               # kąt 0 = w bok (ku pasze), 90 = w górę
g = np.random.default_rng(9); k0 = 28.; s0 = PBC[np.argmin(abs(PBC[:, 2]-1226))]
DO = skor(SO, [s0, (132.5, -141, 1226.5), (135, -160, 1225), (134, -183, 1221), ota(k0, 21), ota(k0, 13.)], (1.25, 1.1, 1.), 300, fal=.8, dl=30, waga=lambda P: np.clip((-150-P[:, 1])/22., 0, 1), p=2, widok=[25, 0], cz=0)
blis = lambda A, q: A[np.argmin(np.linalg.norm(A-q, axis=1))]
W1 = [k0+a+g.uniform(-6, 6)*(a > 0) for a in range(0, 360, 40)]; R1 = [11.5+g.uniform(-1.6, 1.6) for _ in W1]; W2 = [k0+a+g.uniform(-5, 5)*(a > 0) for a in range(0, 360, 30)]; R2 = [21+g.uniform(-2.2, 2.4) for _ in W2]
PI = skor(SO, [DO[-1]]+[ota(a, r_) for a, r_ in zip(W1[1:], R1[1:])]+[DO[-1]+(0, 0, .01)], (.85, .75, .7, .75, .85), 301, cz=1, od=SO, k1=True, fal=0, luz=(.9, 2.), wyg=.5, p=2, bul=.05)
q0 = blis(DO, ota(k0, 21)); P2 = skor(SO, [q0]+[ota(a, r_) for a, r_ in zip(W2[1:], R2[1:])]+[q0+(0, 0, .01)], (.95, .8, .75, .8, .95), 302, cz=2, od=SO, k1=True, fal=0, luz=(.9, 2.2), wyg=.5, p=2, bul=.05)
for c, a in enumerate((66, 100, 141, 178, 222, 262, 300, 340), 3): skor(SO, [blis(P2, ota(k0+a+7, 21)), ota(k0+a+(3 if c % 2 else -1), 16.3), blis(PI, ota(k0+a-6, 11.5))], (.6, .52, .58), 303+c, cz=c, od=SO, k1=True, fal=0, luz=(.9, 2.), wyg=.4, p=3, bul=0)   # skośne połączenia obu wieńców
for c, (a, q1, d) in enumerate([(62, 37, 9), (118, 34, -8), (232, 36, 9), (284, 40, -9), (330, 36, 8)], 17): T_ = skor(SO, [blis(P2, ota(k0+a, 21)), ota(k0+a+d*.4, 28), ota(k0+a+d, q1), ota(k0+a+d*.6, q1+11)], (.68, .58, .42), 320+c, cz=c, od=SO, fal=.3, dl=14, luz=(.9, 2.4), p=4, bul=0); skor(SO, [T_[len(T_)//2], ota(k0+a-d*.9, q1+2), ota(k0+a-d*1.4, q1+10)], (.48, .38), 330+c, cz=c+10, od=SO, fal=.2, dl=12, luz=(.9, 2.4), p=4, bul=0)
_k = [c for c in json.load(open(T3+'/zyly/klatka.json'))['nacz'] if c['id'] == 'z-piersiowe-wewn--gg-przeszywajace' and c['str'] == 'L']; ZP = min((oska(c)[-1] for c in _k), key=lambda e: np.linalg.norm(e-(40, -200, 1215))) if _k else tul(45, 1215)
s0 = blis(P2, ota(178, 21)); skor(SO, [s0, ota(173, 29), ota(177, 42), (tul(ZP[0]+10, ZP[2]+3) if ZP[0] < 60 else tul(62, 1212)), ZP], (.8, .65, .6), 350, cz=16, od=SO, k1=True, fal=.9, dl=26, p=3)                    # zespolenie z żż. piersiowymi wewnętrznymi (gałąź przeszywająca)
# żż. piersiowo-nabrzuszne: podskórnie od pachy po przednio-bocznej ścianie tułowia do rozworu odpiszczelowego (na większej przestrzeni podwójne)
PN = 'z-piersiowo-nabrzuszne'; Tn, _ = tetnica('t-nabrzuszna-powierzchowna'); HI = np.array([60.5, -150, 806.])
def bok(z, a, gl=3.2):
    """skóra tułowia na wysokości z w kierunku a (0 = przód, 90 = bok) od osi tułowia"""
    k = np.array([np.sin(np.radians(a)), -np.cos(np.radians(a)), 0]); h = SK.promien((8., -95., z), k); return h[0]-k*gl
s0 = PBC[np.argmin(abs(PBC[:, 2]-1262))]
TN = skor(PN, [s0, s0+(3.5, -5, -9), (134, -128, 1236)]+[bok(z, a) for z, a in [(1205, 62), (1172, 62), (1138, 60), (1104, 57), (1070, 54), (1036, 51), (1002, 48), (968, 45), (934, 41), (900, 36), (868, 31), (842, 27)]]+[tul(63, 818), tul(HI[0], HI[2]+3)], (1.75, 1.65, 1.5, 1.45, 1.4, 1.4, 1.45, 1.5), 340, cz=0, waga=lambda P: np.clip((1262-P[:, 2])/45., 0, 1), fal=2.2, dl=60, luz=(1.6, 4.4), p=1, widok=[45, 0])
bt = lambda A, z: A[np.argmin(abs(A[:, 2]-z))]
TN2 = skor(PN, [bt(TN, 1186)]+[bok(z, a) for z, a in [(1166, 70), (1136, 74), (1100, 73), (1064, 70), (1028, 67), (992, 64), (958, 60), (926, 52)]]+[bt(TN, 894)], (1.25, 1.1, 1.05, 1.1, 1.2), 341, cz=1, od=PN, k1=True, fal=2., dl=52, p=2, widok=[60, 0], luz=(1.6, 4.4))
for c, (A, za, B, zb) in enumerate([(TN, 1112, TN2, 1090), (TN2, 1046, TN, 1024), (TN, 978, TN2, 958)], 2): a_, e = bt(A, za), bt(B, zb); skor(PN, [a_, (a_+e)/2+(0, 0, 3), e], (.85, .75, .85), 342+c, cz=c, od=PN, k1=True, fal=.8, dl=20, p=3)
for c, (z1, m, r) in enumerate([(1080, [tul(92, 1068), tul(76, 1050), tul(64, 1030), np.array([56., -205, 1009])], .95), (1010, [tul(89, 999), tul(78, 978), np.array([64., -193, 956])], .9), (934, [tul(77.5, 927), tul(66, 920), np.array([53., -190, 916])], .85), (1150, [tul(100, 1136), tul(82, 1120), tul(66, 1112)], .8)], 5): skor(PN, [bt(TN, z1)]+m, (r, r*.75, .5 if c == 8 else .6), 350+c, cz=c, od=PN, k1=c < 8, fal=1.4, dl=34, p=3)
# żż. żebrowo-pachowe: w siedmiu górnych przestrzeniach z żż. międzyżebrowych tylnych przez ścianę do ż. piersiowo-nabrzusznej (najwyższe – do ż. piersiowej bocznej)
KL_ = {}
for c in json.load(open(T3+'/zyly/klatka.json'))['nacz']:
    if c['str'] == 'L' and c['id'] in ('z-miedzyzebrowa-gorna-lewa', 'z-miedzyzebrowe-tylne-lewe') and c['cz'] < 9: KL_[1 if c['cz'] == 0 else c['cz']] = oska(c)
ZP_ = 'z-zebrowo-pachowe'; ZB_ = Pow(['re:^Left (first|second|third|fourth|fifth|sixth|seventh|eighth|ninth) rib$'], lekko=7000)
for n in (7, 6, 5, 4, 3, 2, 1):                                                        # najpierw te do ż. piersiowo-nabrzusznej: droga krwi w silniku idzie za egzemplarzem o najmniejszym cz, więc najniższa (VII) ma cz 0
    if n not in KL_: continue
    M = KL_[n]; y = -98 if n < 4 else -112; m = M[M[:, 1] < -70] if (M[:, 1] < -70).any() else M; j = m[np.argmin(abs(m[:, 1]-y))]
    A, i_ = (PBC, PBO) if n <= 3 else (TN, PN); z0 = {1: 1284, 2: 1270, 3: 1256, 4: 1237, 5: 1206, 6: 1172, 7: 1136}[n]; s0 = bt(A, z0); k = j-np.array([8, -95, j[2]]); k[2] = 0; k /= np.linalg.norm(k); d = np.linalg.norm(s0-j)
    q = j+k*8+(0, 0, -5); P = krzywa([s0, s0*.66+q*.34+(0, 0, 2+.04*d), s0*.3+q*.7+(0, 0, 1.5), q, j+k*3+(0, 0, -3), j], 1.); dod(ZP_, uloz(P, (.95, .85, .8), ZB_, .15, .3, st0=2., st1=1.5), (.95, .85, .8), cz=0 if n == 7 else n, od=i_, p=3, widok=[80, 0])
R.zapisz()
