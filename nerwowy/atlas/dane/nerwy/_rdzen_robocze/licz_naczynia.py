#!/usr/bin/env python3
"""Naczynia rdzenia → ../bryly/rdzen_naczynia.npz: tętnice rdzeniowe, korzeniowe, gałęzie rdzeniowe, wieniec, żyły rdzeniowe i korzeniowe – własne przebiegi po powierzchni rdzenia według opisu (t. IV, s. 414–420); tętnica kręgowa i sploty żylne kręgosłupa z osi atlasu naczyń (serduszkarum/atlas3d, tylko do czytania)."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1])]
from _rdzen_siatki import *; import cialo as C; from _bryly_wspolne import czysta; from scipy.ndimage import gaussian_filter1d as gf
W = {}; d_ = lambda *q: dict(zip('vtn', q)); los = np.random.default_rng(12); ZN = {'L': 1, 'P': -1}
def na(z, th, r, zn=1):
    """punkt na powierzchni rdzenia (th w stopniach: 0 przód, 180 tył), naczynie o promieniu r leży na niej, lekko zagłębione"""
    z = np.atleast_1d(np.asarray(z, float)); th = np.radians(np.broadcast_to(np.asarray(th, float), z.shape)); r = np.broadcast_to(np.asarray(r, float), z.shape); L = []
    for a, b, c in zip(z, th, r):
        if a < 1036: L.append(P(a, .25*zn, -.75-c)); continue
        u, v = brzeg(a, np.array([b])); m = np.hypot(u, v); L.append(P(a, zn*float(u[0]*(1+c*.62/m[0])), float(v[0]*(1+c*.62/m[0]))))
    return np.array(L)
def faluj(n, amp, okres, rng): q = np.random.default_rng(rng).normal(0, 1, n+8); q = gf(q, okres); return (q/q.std()*amp)[4:-4][:n]
S_ = {}
# ——— tętnica rdzeniowa przednia: z dwóch korzeni jedno naczynie, wzdłuż szczeliny pośrodkowej, miejscami rozdwojone, grubsza tam, gdzie dochodzą tętnice korzeniowe ———
KP = {'P1': ('C4', 'P'), 'P2': ('C6', 'L'), 'P3': ('C8', 'P'), 'P4': ('Th4', 'L'), 'P5': ('Th8', 'P'), 'P6': ('L1', 'L'), 'P7': ('L4', 'P')}                 # tętnice korzeniowe przednie, które dochodzą do rdzenia (średnio 6–8); L1 po lewej – wielka
KT = {'T1': ('C3', 'L'), 'T2': ('C6', 'P'), 'T3': ('Th1', 'L'), 'T4': ('Th6', 'P'), 'T5': ('Th10', 'L'), 'T6': ('L2', 'P')}                                          # tylne (średnio 4–8)
def wejscie(p, tyl): zg, zd = ZAK[p]; return zg*.55+zd*.45+(2.5 if p != 'L1' else 9)
ZP = {k: wejscie(p, 0) for k, (p, s) in KP.items()}; ZT_ = {k: wejscie(p, 1) for k, (p, s) in KT.items()}
Z = np.arange(1486, 1033, -1.1); gru = lambda z, Q, r0, dr, w: r0+dr*sum(np.exp(-((z-q)/w)**2) for q in Q); rp = gru(Z, [ZP['P2'], ZP['P6'], ZP['P6']-12], .34, .17, 14)+np.where(Z < ZP['P6'], .10, 0)+np.interp(Z, [1380, 1486], [0, .1]); fa = faluj(len(Z), .34, 5, 3)*np.interp(Z, [1040, 1060, 1480], [.3, 1, .7])
def przednia(z, f=0.):
    """przed szczeliną, nie w niej"""
    z = np.atleast_1d(z); r = np.interp(z, Z[::-1], rp[::-1]); w = np.interp(z, Z[::-1], fa[::-1])+f; a, b = ab(np.maximum(z, 1036)); return np.where((z > 1036)[:, None], P(z, w, -b-r*.35+.10), P(z, w*.5, -1.0-r))
WYSPY = [(1452, 1436), (1398, 1386), (1346, 1331), (1262, 1248), (1194, 1181), (1158, 1147), (1101, 1090)]; A = []
glow = np.ones(len(Z), bool)
for a, b in WYSPY:
    m = (Z < a) & (Z > b); glow &= ~m; q = np.linspace(a+1, b-1, 16); h = np.sin(np.linspace(0, np.pi, 16))**.7*.62; [A.append((przednia(q, zn*h), .26)) for zn in (1, -1)]
i = np.nonzero(glow)[0]; [A.append((przednia(Z[k]), rp[k])) for k in np.split(i, np.nonzero(np.diff(i) > 1)[0]+1) if len(k) > 2]
KREG = {s: next(np.array(c['P'], float) for c in C._naczynia()['t-kregowa'] if c['s'] in (s, 'S')) if s == 'L' else None for s in 'L'}; KREG['P'] = KREG['L']*[-1, 1, 1]+[-1.3, 0, 0]
for s, zn in ZN.items():                                                     # dwa korzenie z tętnic kręgowych, zbiegają się w linii pośrodkowej
    q = KREG[s]; k = q[(np.abs(q[:, 2]-1500)).argmin()]; A.append((krzywa(np.array([k, [zn*3.6-.65, -84.5, 1496], [zn*1.7-.65, -78, 1490.5], przednia(1485.5)[0]]), .8), (.42, .44, .44)))
S_['t-rdz-przednia'] = A; S_['t-koncowa'] = [(przednia(np.linspace(1048, 1024, 16)), (.42, .46, .4, .3))]
# ——— tętnice rdzeniowe tylne: po jednej z każdej strony; niżej gałąź przyśrodkowa i grubsza boczna, po obu stronach linii korzeni grzbietowych ———
def kt_tyl(z, dl):
    z = np.atleast_1d(z); a, b = ab(z); u = UB(z)+dl; return 180-np.degrees(np.arctan2(u/a, np.sqrt(np.clip(1-(u/a)**2, .01, 1))))
B_ = []
for s, zn in ZN.items():
    z = np.arange(1478, 1047, -1.3); r = gru(z, [ZT_[k] for k in KT if KT[k][1] == s], .24, .12, 13); f = faluj(len(z), .16, 4, 5+zn); B_.append((na(z, kt_tyl(z, .72+f), r, zn), r)); z2 = np.arange(1424, 1064, -1.3); f2 = faluj(len(z2), .13, 4, 9+zn); przer = np.sin(z2*.055+zn) > -.75; i = np.nonzero(przer)[0]
    [B_.append((na(z2[k], kt_tyl(z2[k], -.62+f2[k]), .17, zn), .17)) for k in np.split(i, np.nonzero(np.diff(i) > 1)[0]+1) if len(k) > 5]
    q = KREG[s]; k = q[(np.abs(q[:, 2]-1494)).argmin()]; B_.append((krzywa(np.array([k, [zn*10.2-.65, -75, 1492], [zn*8.4-.65, -66, 1487], na(1478, kt_tyl(1478, .72), .3, zn)[0]]), .8), (.36, .34, .30)))
S_['t-rdz-tylna'] = B_; S_['luk'] = [(krzywa(np.r_[na(np.linspace(1047.5, 1042, 5), np.linspace(125, 78, 5), .24, zn), przednia([1038.5])], .5), (.26, .28, .30)) for zn in (1, -1)]
# ——— gałęzie rdzeniowe w każdym otworze; tętnice korzeniowe idą z korzeniami, niektóre aż do rdzenia ———
def otwor(p, zn): return O_[p]*[zn, 1, 1]+([0, 0, 0] if zn > 0 else [-1.3, 0, 0])
G, KP_, KW, KT__ = [], [], [], []; T = lambda p, zn, dy=0: (lambda E: E*[zn, 1, 1]+([0, dy, 0] if zn > 0 else [-1.3, dy, 0]))(przebicie(p))
for i, p in enumerate(POZIOMY[:29]):
    for s, zn in ZN.items():
        f = otwor(p, zn); k = np.array(WYJ[p])*[zn, 1, 1]; g = gr(p); G.append((krzywa(np.array([f+k*(12 if i < 19 else 10)+[0, -1.8, 2.6], f+k*6+[0, -1.9, 1.8], f+[0, -1.2*g-.5, 1.5*g+.3], f+[-zn*1.8, -.4*g-.3, 1.2*g+.8]]), .9), (.62, .55, .46, .36)))
for k, (p, s) in KP.items():
    zn = ZN[s]; z = ZP[k]; f = otwor(p, zn); E = T(p, zn, -.6); g = gr(p); wl = p == 'L1'; r = .60 if wl else .30; a, b = ab(z); m = przednia(z)[0]; U = P(z-1.2, zn*a*.62, -b*.80-r); L_ = [f+[-zn*1.8, -.4*g-.3, 1.2*g+.8], E]
    if wl: zz = np.linspace(E[2]+8, z-10, 5); L_ += [P(q, zn*(float(ab(max(q, 1036))[0])*.80+.6), -float(ab(max(q, 1036))[1])*.72-1.9) for q in zz]; h = P(z+3.2, zn*.9, -b-r-.12); L_ += [P(z-4, zn*a*.62, -b*.80-r-.5), P(z+2.4, zn*2.0, -b-r-.35), P(z+4.4, zn*1.1, -b-r-.30), h, m+[0, -.05, -1.6]]                 # wielka: wstępuje i zawraca ostrym łukiem w dół
    else: L_ += [U, P(z-.1, zn*.9, -b-r*.9), m]
    (KW if wl else KP_).append((krzywa(np.array(L_), .7), (r*.95, r, r, r*.92)))
for k, (p, s) in KT.items():
    zn = ZN[s]; z = ZT_[k]; f = otwor(p, zn); E = T(p, zn, .8); g = gr(p); r = .27; q = na(z, kt_tyl(z, .72), r, zn)[0]; a, b = ab(z); KT__.append((krzywa(np.array([f+[-zn*1.8, .8*g, 1.2*g+.8], E, P(z-2.2, zn*(a*.86), b*.62+r), q]), .7), (.26, .27, .27, .25)))
S_['gg-rdz'] = G; S_['t-korz-p'] = KP_; S_['t-korz-wielka'] = KW; S_['t-korz-t'] = KT__
# ——— wieniec naczyniowy: poprzeczne połączenia trzech pni i krótkie, cienkie podłużne ———
V = []; z = 1470.
while z > 1050:
    for zn in (1, -1):
        zz_ = z+los.uniform(-2, 2); th = np.linspace(4, float(kt_tyl(zz_, .72)[0]), 18); q = zz_+gf(los.normal(0, 1, 18), 3)*2.6+np.linspace(0, los.uniform(-2.6, 2.6), 18); r = los.uniform(.10, .15); V.append((na(q, th, r, zn), (r*1.3, r, r*.85, r, r*1.2)))
        if los.random() < .6: q2 = np.arange(zz_, zz_-los.uniform(6, 13), -1.); V.append((na(q2, los.uniform(45, 105)+faluj(len(q2), 5, 2, int(z)), .09, zn), .09))
        zz_ -= 3; th = np.linspace(float(kt_tyl(zz_, -.62)[0]), 178, 8); V.append((na(zz_+gf(los.normal(0, 1, 8), 2)*1.4, th, .09, zn), .09))
    z -= los.uniform(6.5, 10)
S_['wieniec'] = V
# ——— żyły rdzeniowe zewnętrzne: kręte, nieregularne pnie podłużne i siatka między nimi; niezależnie od tętnic ———
def pien_z(th, amp, r, a=1476, b=1040, rng=1, okres=4., zn=1): q = np.arange(a, b, -1.); f = faluj(len(q), amp, okres, rng); return (na(q, np.where(np.isscalar(th), th, 0)+f, r, zn), r+.10*np.abs(faluj(len(q), .5, 9, rng+50)))
def przes(q, dy): return q+[0, dy, 0]
Zt = [pien_z(180, 9, .40, rng=21), pien_z(180, 22, .22, 1440, 1180, 22), pien_z(158, 7, .20, 1330, 1090, 23), pien_z(158, 7, .20, 1460, 1290, 24, zn=-1)]; Zp = [pien_z(9, 5, .34, rng=25), pien_z(24, 7, .2, 1400, 1200, 26), pien_z(24, 7, .2, 1300, 1080, 27, zn=-1)]
Zx = []; z = 1466.
while z > 1052:
    zn = los.choice([1, -1]); a = float(178-los.uniform(0, 20)); b = float(los.uniform(8, 30)); th = np.linspace(a, b, 20); Zx.append((na(z+gf(los.normal(0, 1, 20), 2.6)*3.2, th, .13, zn), (.18, .13, .12, .15))); z -= los.uniform(9, 15)
S_['z-rdz'] = [*Zt, *Zp, *Zx]
ZKP = [('C2', 'L'), ('C5', 'P'), ('C7', 'L'), ('Th2', 'P'), ('Th5', 'L'), ('Th7', 'P'), ('Th11', 'L'), ('L2', 'L'), ('L5', 'P'), ('S2', 'L')]; ZKT = [('C1', 'P'), ('C4', 'L'), ('C7', 'P'), ('Th2', 'L'), ('Th4', 'P'), ('Th8', 'L'), ('Th9', 'P'), ('L1', 'P'), ('L3', 'L'), ('S1', 'P')]; KP2, KT2, KW2 = [], [], []
for co, L0 in (('p', ZKP), ('t', ZKT)):
    for p, s in L0:
        zn = ZN[s]; z = float(np.mean(ZAK[p]))-1; f = otwor(p, zn); g = gr(p); dy = -1. if co == 'p' else 1.4; E = T(p, zn, dy); a, b = ab(z); wl = p == 'L2' and co == 'p'; r = .52 if wl else .27; st = na(z+1, 10 if co == 'p' else 176, r, zn)[0]; U = P(z-1.5, zn*a*.7, (-b*.78-r if co == 'p' else b*.80+r)); L_ = [st, U]
        if z-E[2] > 26: L_ += [P(q, zn*(float(ab(max(q, 1036))[0])+1.0), -2.6 if co == 'p' else 2.6) for q in np.linspace(z-12, E[2]+9, 4)]
        L_ += [E, f+[-zn*1.4, dy*g*.9, -.9*g-.5], f+np.array(WYJ[p])*[zn, 1, 1]*7+[0, dy, -1.4]]; (KW2 if wl else KP2 if co == 'p' else KT2).append((krzywa(np.array(L_), .7), (r*.9, r, r*1.05, r*1.1)))
S_['z-korz-p'], S_['z-korz-t'], S_['z-korz-wielka'] = KP2, KT2, KW2
# ——— z atlasu naczyń: tętnica kręgowa i sploty żylne kręgosłupa ———
def z_atlasu(id, w=lambda c: True, grub=1., rmin=.4):
    L = []
    for c in C._naczynia()[id]:
        q = np.array(c['P'], float); r = np.array(c['r'], float)*grub
        if len(q) > 2 and w(q): L.append((krzywa(q, 1.), np.maximum(r, rmin)))
        if c['s'] == 'L' and len(q) > 2 and w(q): L.append((krzywa(q*[-1, 1, 1]+[-1.3, 0, 0], 1.), np.maximum(r, rmin)))
    return L
S_['t-kregowa'] = z_atlasu('t-kregowa', grub=.84); SW = z_atlasu('z-sploty-kregowe-wewnetrzne', grub=.82)
def poza_workiem(q, r):
    """splot leży w jamie nadtwardówkowej: to, co wchodziłoby w worek, odsuwa się na jego powierzchnię"""
    d, a, b = worek(np.maximum(q[:, 2], ZW)); u, v = q[:, 0]-x0(q[:, 2]), q[:, 1]-ys(q[:, 2])-d; rr = np.interp(np.linspace(0, 1, len(q)), np.linspace(0, 1, len(r)), r); k = np.hypot(u/(a+rr+.25), v/(b+rr+.25)); m = np.where((k < 1) & (q[:, 2] > 878), 1/np.maximum(k, .2), 1); w = q.copy(); w[:, 0] = x0(q[:, 2])+u*m; w[:, 1] = ys(q[:, 2])+d+v*m; return gf(w, 1.2, axis=0, mode='nearest')
S_['splot-wewn'] = [(poza_workiem(q, r), r) for q, r in SW]; S_['splot-zewn'] = z_atlasu('z-sploty-kregowe-zewnetrzne', grub=.8)
def dziel(L, f):
    """z każdej osi te odcinki, na których f(punkty) jest prawdą"""
    W_ = []
    for q, r in L:
        q = np.asarray(q, float); r = np.interp(np.linspace(0, 1, len(q)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); m = np.r_[False, f(q), False].astype(int); a, b = np.nonzero(np.diff(m) == 1)[0], np.nonzero(np.diff(m) == -1)[0]; W_ += [(q[i:j], r[i:j]) for i, j in zip(a, b) if j-i > 3]
    return W_
ty = lambda q: q[:, 1]-ys(q[:, 2]); S_['splot-widok'] = dziel(S_['splot-wewn'], lambda q: (q[:, 2] > 1401) | (ty(q) < -1.)); S_['splot-zewn-widok'] = dziel(S_['splot-zewn'], lambda q: (ty(q) < -3) | (q[:, 0] < -9))
KR_ = {'t-kregowa': (10, .06), 'splot-wewn': (7, .14), 'splot-zewn': (6, .22), 'splot-widok': (7, .14), 'splot-zewn-widok': (6, .22), 'wieniec': (4, .07), 'gg-rdz': (6, .1), 'z-rdz': (6, .06), 't-rdz-przednia': (8, .05), 't-korz-wielka': (9, .04)}
for k, L in S_.items(): b_, e = KR_.get(k, (6, .06)); W[k] = d_(*tubki([(q, r) for q, r in L if len(q) > 2], b_, e, 6.))
W.pop('splot-zewn'); zapisz_tk('rdzen_naczynia', W, krok=.004); print({k: len(b['t']) for k, b in W.items()})
