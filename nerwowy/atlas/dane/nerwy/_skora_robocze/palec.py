# ——— klocek z opuszki palca: listewki, gruby naskórek z warstwą jasną, dwa rzędy brodawek pod każdą listewką, ciałka dotykowe; tłuszcz, powięź i mięsień wspólne z klockiem owłosionym, a przodem jest tu tylna ściana (y = +17). Wczytywane z licz_skora.py ———
rp = np.random.default_rng(15); fh = falki(rp, 16, 1.4, 4); OD = lambda y: 1.5*np.sin(y*.10+.5)+.010*y*y; FAZA = lambda x, y: 2*np.pi/5.*(x+OD(y)); grz = lambda x, y: (.5+.5*np.cos(FAZA(x, y)))**.6
PORY = np.array([(5*k-OD(yy), yy) for k in range(-6, 8) for yy in np.arange(-15.4+(k % 3)*1.3, 17.2, 4.7)+rp.normal(size=1)*.5]); PORY = PORY[(np.abs(PORY[:, 0]) < 24.6)]; dpo = cKDTree(PORY)
def p_gora(x, y): d, _ = dpo.query(np.stack([x, y], -1)); return 1.15*grz(x, y)-1.15+.05*fh(x, y)-.55*np.exp(-(d/.34)**2)
BP = np.array([(5*k+zn*1.22-OD(yy)+rp.normal()*.10, yy+rp.normal()*.12*(yy < 16.5)) for k in range(-6, 8) for zn in (-1, 1) for yy in 17.0-2.05*np.arange(18)-(.9 if (k+zn) % 4 == 1 else 0)*0]); BP = BP[np.abs(BP[:, 0]) < 25.6]; dbp = cKDTree(BP); wbp = rp.uniform(.8, 1.1, len(BP))
def p_sp(x, y): d, i = dbp.query(np.stack([x, y], -1)); return -9.1+2.35*wbp[i]*np.exp(-(d/.72)**4*.9)-.45*np.cos(FAZA(x, y))-.10*fh(x, y)
b1 = lambda x, y: -4.9+.30*np.cos(FAZA(x, y)); b2 = lambda x, y: b1(x, y)-.55; b3 = lambda x, y: b2(x, y)-.75; k_ = .55 if SZ else .48
q = plyta(p_gora, lambda x, y: b1(x, y)+.03, k_, 9); vz = q[0]; luski = np.sin(vz[:, 2]*9+1.2*fh(vz[:, 0], vz[:, 1])+.6*fc(vz[:, 0], vz[:, 2])); dod('p-zrog', q, w=np.where((np.abs(vz[:, 0]) > XM-.01) | (np.abs(vz[:, 1]) > YM-.01), .30+.22*luski, .42-.34*grz(vz[:, 0], vz[:, 1])), zas=2.5)
q = plyta(b1, lambda x, y: b2(x, y)+.03, .8, 1); dod('p-jasna', q, a=np.full(len(q[0]), .97)); q = plyta(b2, lambda x, y: b3(x, y)+.03, .8, 1); dod('p-ziarn', q, w=.5+.4*fc(q[0][:, 0]*2, q[0][:, 1]*2+q[0][:, 2]*3), a=np.full(len(q[0]), .96)); q = plyta(b3, lambda x, y: p_sp(x, y)+.42, k_, 5); dod('p-kolcz', q, w=.15+.7*q[3]+.1*fc(q[0][:, 0]*1.6, q[0][:, 2]*1.6+q[0][:, 1]), zas=2.); q = plyta(lambda x, y: p_sp(x, y)+.40, p_sp, k_, 1); dod('p-podst', q, w=.5+.35*fc(q[0][:, 0]*2, q[0][:, 1]*2+q[0][:, 2]*2), zas=2.)
SPp = pow2(p_sp); sk2 = smax(np.maximum(z-SPp+.03, G2-z), klocek, .3); gl2 = np.clip((SPp-4.5-z)/3, 0, 1); sk2 = sk2+gl2*(.34*np.clip(.45-pecz, 0, .45)*2)*np.clip(1-np.abs(klocek)/1.2, 0, 1); dermis('p-', sk2, p_sp, gr_sp, 2.9, 6.2, lambda a, b: a*0-7.0)
TYL = BP[np.abs(BP[:, 1]-17) < .5]; WEW = BP[np.abs(BP[:, 1]) < 16.4]; WEW = WEW[rp.permutation(len(WEW))]
MEI, MN = [], []
def meissner(p, zt, r=np.random.default_rng(5)):
    H = []; n = 6
    for k in range(n): u = (k+.5)/n; s = np.sin(np.pi*(.12+.76*u))**.7; f = r.uniform(0, 3.1); H.append(kulka((p[0]+.03*np.cos(f*3), p[1]+.03*np.sin(f*3), zt-.32-1.05*u), (.27*s, .25*s, .115), 8))
    return zloz(*H)
for j, p in enumerate(np.r_[TYL[::2], WEW[:46]]): zt = float(p_sp(*p)); MEI.append(meissner(p, zt)); MN += [[(p[0]+.6, p[1]-.5, zt-4.6, .12), (p[0]+.25, p[1]-.15, zt-2.6, .10), (p[0]+.02, p[1], zt-1.35, .08)], [(p[0]+.24, p[1], zt-1.5, .04), (p[0]-.27, p[1], zt-1.1, .035), (p[0]+.26, p[1], zt-.8, .035), (p[0]-.2, p[1], zt-.5, .03)]]
dod('p-dotykowe', zloz(*MEI), w=.4, a=np.full(sum(len(q_[0]) for q_ in MEI), .95)); PKT = np.r_[TYL[1::2], WEW[70:230]]; nacz('p-petle', petle(p_sp, PKT, 3.6, 400, rp, .085, 1.5), 5, .45); nacz('p-tet-podbr', siec(lambda a, b: p_sp(a, b)*0-13.2, 4.6, .21, rp, .3)+[pion(p, float(gr_sp(*p))+.4, -13.2, .36, .2, rp, .8) for p in rozrzut(8, rp)[:12]]); nacz('p-zyl-podbr', siec(lambda a, b: a*0-14.2, 3.9, .28, rp, .3)+[pion(p, float(gr_sp(*p))-.6, -14.2, .44, .27, rp, .8) for p in rozrzut(9, rp)[:10]])
GP = [PORY[i] for i in np.lexsort((np.abs(PORY[:, 0]),)) if PORY[i, 1] > 0]; TP = [(5*k-OD(17.1), 17.1) for k in (-2, 1, 3)]; IN = [tuple(PORY[i]) for i in rp.permutation(len(PORY)) if abs(PORY[i, 1]) < 13][:7]; grupa_pot([(o, -21.5-rp.uniform(0, 4)) for o in TP+IN], p_gora, lambda a, b: float(p_sp(np.array(a), np.array(b))), 'p-', ob=6.5, rs=.52)
MR, WN = [], []
for p in np.r_[TYL[1::3], WEW[230:262]]:
    for _ in range(3): o = p+rp.normal(size=2)*[.7, .5]; zt = float(p_sp(*o))+.26; MR.append(kulka((o[0], o[1], zt), (.18, .18, .06), 7)); WN.append([(p[0]+.5, p[1]-.4, zt-3.2, .07), (o[0], o[1], zt-.6, .05), (o[0], o[1], zt-.06, .04)])
for p in np.r_[TYL[::3], WEW[262:300]]: zt = float(p_sp(*p)); WN.append([(p[0]-.8, p[1]-.4, zt-4.2, .10), (p[0]-.5, p[1]-.1, zt-1.6, .08), (p[0]-.35, p[1], zt+.3, .06), (p[0]-.2, p[1], zt+1.5, .04)])
dod('p-lakotki', zloz(*MR), a=np.full(sum(len(q_[0]) for q_ in MR), .95)); nacz('p-wolne', WN, 5, .5); nacz('p-nici', MN, 5, .45); nacz('p-nerwy', siec(lambda a, b: a*0-13.6, 6.4, .19, rp, .3)+[[(-2, 3, -30, .5), (1, 9, -22, .4), (3, 13, -16, .3), (3.5, 15, -13.6, .22)], [(-2, 3, -30, .42), (-9, 8, -23, .36), (-14, 12, -17, .28), (-15, 14, -13.6, .2)]], 7, .7)
# ——— trzy wzory listewek jako trzy pola (listewki co 0,5 mm; całość pomniejszona trzy razy) ———
OKR = 1.05; SK_ = 13.
def wz_luk(u, v): return v-.46*np.exp(-(u/.40)**2)*np.exp(-((v+.10)/.60)**2)
def wz_wir(u, v): r = np.sqrt((u*1.05)**2+((v-.12)*.86)**2); return smin(r, 1.02+.80*(v+.55)+.10*u*u*0, .16)*-1.
def wz_petla(u, v): c = np.array([-.10, .22]); k = np.array([.62, -.78]); a_ = (u-c[0])*k[0]+(v-c[1])*k[1]; b_ = -(u-c[0])*k[1]+(v-c[1])*k[0]; r = np.where(a_ > 0, np.abs(b_), np.hypot(a_*.92, b_)); return smin(r, 1.30+.92*(v+.40)+.55*u, .16)*-1.
owal = lambda x, y: (x*np.sqrt(1-(y/12.5)**2/2), y*np.sqrt(1-(x/9.5)**2/2))
for nr, (id, F_) in enumerate((('wzor-petla', wz_petla), ('wzor-wir', wz_wir), ('wzor-luk', wz_luk))):
    def gw(x, y, F_=F_, nr=nr): x, y = owal(x, y); u, v = x/9.5, y/12.5; f = F_(u+.012*np.sin(v*9), v+.012*np.sin(u*8)); e = np.clip(1-(u*u+v*v)**1.4, 0, 1); return 2.6*e**.42+.30*((.5+.5*np.cos(2*np.pi*f*12.5/OKR))**.7)*np.clip(e*8, 0, 1)
    q = plyta(gw, lambda x, y: np.full_like(x, -.6), .30 if SZ else .17, 2, 9.5, 12.5, spod=False); v = q[0].copy(); v[:, 0], v[:, 1] = owal(v[:, 0], v[:, 1]); u_, v_ = v[:, 0]/9.5, v[:, 1]/12.5; t = q[1]; q = (v, t, normalne(v, zwrot(v, t, q[2]))); f = F_(u_+.012*np.sin(v_*9), v_+.012*np.sin(u_*8)); w_ = .62-.5*(.5+.5*np.cos(2*np.pi*f*12.5/OKR)); x2 = np.c_[v[:, 0]+(nr-1)*22.5, v[:, 2], v[:, 1]]; n2 = np.c_[q[2][:, 0], q[2][:, 2], q[2][:, 1]]; x2[:, 1] = -x2[:, 1]; n2[:, 1] = -n2[:, 1]; x2[:, 2] -= 20; dod(id, (x2, zwrot(x2, t, n2), n2), w=w_, a=np.clip(.72+.28*(.5+.5*np.cos(2*np.pi*f*12.5/OKR)), 0, 1))
