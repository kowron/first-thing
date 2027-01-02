"""Korzenie, zwoje i pnie 31 nerwów rdzeniowych jako pęczki nitek (t. IV, s. 63–66; t. V, s. 10–14): nici korzenia brzusznego wychodzą z pasma szerokości 1–2 mm w 2–3 rzędach i z przerwami między korzeniami, grzbietowe – jedną linią, bez przerw. Dolne schodzą w worku jako ogon koński."""
from _rdzen_przekroj import *; from nerwy import krzywa
GRUB = dict(C1=.75, C2=1.25, C3=1.1, C4=1.2, C5=1.6, C6=1.8, C7=1.95, C8=1.8, Th1=1.4, L1=1.25, L2=1.4, L3=1.55, L4=1.7, L5=1.8, S1=1.75, S2=1.4, S3=1.1, S4=.8, S5=.6, Co=.45)
gr = lambda p: GRUB.get(p, 1.)
WYJ = {**{p: (.80, -.42, -.42) for p in POZIOMY[:4]}, **{p: (.70, -.48, -.52) for p in POZIOMY[4:8]}, 'C8': (.74, -.55, -.38), 'Th1': (.72, -.66, -.2), **{p: (.88, .12, -.3) for p in POZIOMY[9:20]}, **{p: (.62, -.2, -.75) for p in POZIOMY[20:25]}, **{p: (.45, -.62, -.64) for p in POZIOMY[25:]}}
ZDL, ZPR = ([.45, 1, 2], [2.8, 5.6, 8.4]), ([.45, 1, 2], [1.05, 1.95, 2.8])      # długość i promień zwoju według grubości korzenia
O_ = {p: np.array(OTWOR[p], float) for p in POZIOMY}
def przebicie(p):
    """gdzie korzenie przebijają worek: bok worka trochę powyżej otworu (niżej – bardziej skośnie)"""
    f = O_[p]; i = POZIOMY.index(p); dz = np.interp(i, [0, 1, 2, 7, 14, 19, 24, 26, 30], [-4.5, -2.5, 0, 3, 4, 6, 11, 13, 8]); z = max(f[2]+dz, ZW+4+max(0, 30-i)*.6); d, a, b = worek(z); return np.array([float(x0(z))+a*(.96 if z > 880 else .7), float(ys(z)+d)+np.interp(i, [0, 8, 14, 20, 26], [-1.5, -1, 1, 0, 0]), z])
def start(p, co, k):
    """miejsce wyjścia nici: k 0–1 wzdłuż segmentu, → (z, u, v)"""
    zg, zd = ZAK[p]
    if co == 'g': z = zg+(zd-zg)*(.03+.94*k); u = float(UB(z)); a, b = ab(z); th = np.pi-np.arcsin(min(.95, u/a)); uu, vv = brzeg(z, th); return z, float(uu), float(vv)-.12
    z = zg+(zd-zg)*(.13+.74*k); a, b = ab(z); u = float(UK(z)); return z, u, None
def sciezki(p, co, ile=6, los=None, fala=1.):
    """osie nici jednego korzenia od powierzchni rdzenia do zwoju: lista (n, 3)"""
    los = los or np.random.default_rng(NR[p]*7+(co == 'g')); f = O_[p]; E = przebicie(p); g = gr(p); W = []; i = POZIOMY.index(p); zn = 1 if co == 'g' else -1; dl = ZAK[p][1]-E[2]; ka = np.linspace(0, 1, ile)
    for j, k in enumerate(ka):
        z, u, v = start(p, co, k); a, b = ab(z); m = min(1, a/4.)
        if co == 'b': u += (-.42, .1, .5)[j % 3]*m*(.9 if ile > 3 else .5); th = np.arcsin(np.clip(u/a, 0, .95)); uu, vv = brzeg(z, th); v = float(vv)+.12; u = float(uu)
        A = P(z, u, v); r_ = np.array([np.cos(j*2.4), np.sin(j*2.4)])*np.sqrt((j+.5)/ile); wys = z-E[2]; L = [A]
        n = np.array([u/a**2, v/b**2]); n /= np.linalg.norm(n); q = P(z-np.clip(.14*wys, -1, 5), u+n[0]*.5, v+n[1]*.5); q[0] += (E[0]-q[0])*.12; L.append(q)
        kon = np.array([0, zn*g*.42, 0]); sk = .42*g
        if wys > 26 and i >= 18:                                             # ogon koński: nić schodzi obok rdzenia, potem w swoim miejscu worka – im niższy nerw, tym bliżej środka i tyłu
            t = (i-18)/12; Z = np.linspace(z-wys*.16, E[2]+max(7, wys*.07), max(3, int(wys/26)+1))
            for zz in Z:
                d, aw, bw = worek(zz); aa, bb = ab(max(zz, 1036)); s = np.clip((z-zz)/wys, 0, 1); fx = np.interp(t, [0, .35, .7, 1], [.82, .60, .30, .10]); x = fx*aw; y = d+bw*(np.interp(t, [0, .4, .75, 1], [-.36, -.10, .28, .42])+zn*.18)
                if zz > 1036: rr = np.hypot(x/(aa+1.1), (y-0)/(bb+1.)); x, y = (x/rr, y/rr) if rr < 1 else (x, y)
                fa = los.normal(0, 1, 2)*[.42, .34]
                L.append(P(zz, max(.35, x+r_[0]*sk*1.5+fa[0]), y+r_[1]*sk*1.3+fa[1]))
        elif wys > 9:
            for s in ((.45,) if wys < 20 else (.3, .62)):
                zz = z-wys*s; aa, bb = ab(max(zz, 1036)); d, aw, bw = worek(zz); ux = max(u+(E[0]-float(x0(zz))-u)*s**1.6, 0); vy = v*(1-s**1.4)+(E[1]-float(ys(zz)))*s**1.4; ro = np.hypot(ux/(aa+.75), vy/(bb+.75)); ux, vy = (ux/ro, vy/ro) if ro < 1 else (ux, vy); L.append(P(zz, ux+r_[0]*sk*.8, vy+r_[1]*sk*.8))
        L.append(E+kon*.9+np.array([0, r_[0], r_[1]])*sk*.75+[-1.2, 0, 1.2]); kz, zz_, rz = np.array(WYJ[p]), np.interp(g, *ZDL), np.interp(g, *ZPR)
        if co == 'g': L += [f+[-2.6, .5, 1.6]+np.array([.2*r_[0], r_[0], r_[1]])*sk*.7, f+[1., .35, .3]+np.array([0, r_[0], r_[1]])*sk*.55]
        else: L += [f+[-3.2, -rz*.62, 1.7]+np.array([.2*r_[0], r_[0], r_[1]])*sk*.8, f+kz*zz_*.08+[0, -rz*1.02-.25*g, .1]+np.array([0, .5*r_[0], r_[1]])*sk*.8, f+kz*zz_*.62+[0, -rz*.62, 0]+np.array([0, .5*r_[0], r_[1]])*sk*.7, f+kz*(zz_*1.02+1)+np.array([0, r_[0], r_[1]])*sk*.35]
        W.append(krzywa(np.array(L), .8))
    return W
def zwoj(p, n=22, b=14):
    """zwój rdzeniowy: wrzecionowate zgrubienie korzenia grzbietowego w otworze"""
    g = gr(p); f = O_[p]; dl = np.interp(g, *ZDL); r = np.interp(g, *ZPR); k = np.array(WYJ[p]); s = np.linspace(-1, 1, n); E = przebicie(p); t0 = f-E; t0 /= np.linalg.norm(t0); os_ = f+[0, .5+.12*g, .3]+np.outer(np.where(s < 0, s, 0)*dl*.62, t0*.6+k*.4)+np.outer(np.where(s >= 0, s, 0)*dl*.62, k); return os_, np.maximum(r*np.clip(1-np.abs(s)**2.3, 0, 1)**.55, .5*g), k
def pien(p, dl=9.):
    """pień przechodzący w początek gałęzi brzusznej – jedna, cieniejąca rura"""
    f, k, g = O_[p], np.array(WYJ[p]), gr(p); z = np.interp(g, *ZDL); br = k+[.1, -.15, -.12]; br /= np.linalg.norm(br); a = f+k*(z*.95+2.6); return [(np.array([f+k*z*.42, f+k*z*.95, a, a+k*2+br*1.5, a+k*2+br*dl]), (g*.78, g*.95, g*.95, g*.86, g*.8))]
def galezie(p, dl=9.):
    f, k, g = O_[p], np.array(WYJ[p]), gr(p); a = f+k*(np.interp(g, *ZDL)*.95+2.); gt = np.array([k[0]*.55, .8, k[2]*.8]); gt /= np.linalg.norm(gt); return [(np.array([a-k*.8, a+k*.4+gt*1.2, a+gt*3.4, a+gt*(3.4+dl*.55)+[0, 0, -1.4]]), (g*.42, g*.5, g*.48, g*.44))]
NIC = [(0, float(ys(z)), z) for z in (1036., 1022)]+[(0, float(ys(z))+1.2, z) for z in (1000., 960)]+[(0, float(ys(z))+.6, z) for z in (925., 900)]+[(0, float(ys(z)), z) for z in (884., 872)]
NIC_O = [(0, float(ys(z)), z) for z in (872., 858, 845, 832, 822)]+[(0, -2.6, 813), (0, -4.2, 806)]        # nić opony twardej: dalej kanałem krzyżowym do kości guzicznej
