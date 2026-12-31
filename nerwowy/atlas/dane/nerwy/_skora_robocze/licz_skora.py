"""Klocek skóry owłosionej i klocek skóry opuszki palca (rzeźba własna) → ../bryly/skora.npz (w układzie ciała). szybko – rzadsza sieć do podglądu"""
from wspolne_skora import *; SZ = 'szybko' in sys.argv; rng = np.random.default_rng(4); B = {}; K = .55 if SZ else .34; pasuj = lambda *a: np.clip(np.max(a, 0), 0, 1)
def dod(id, q, w=None, a=None, **k): v, t, n = q[:3]; w = w(v, n) if callable(w) else np.zeros(len(v)) if w is None else w; w = np.broadcast_to(np.asarray(w, float), (len(v),)).copy(); B[id] = dict(v=v, t=t, n=n, a=ao(q, **k) if a is None else a, w=np.clip(w, 0, 1)); print(id, len(t), flush=True)
# ——— powierzchnie skóry owłosionej ———
WL = [dict(o=(-7.0, -17.0), L=33.0, k=-.24, ky=0.), dict(o=(15.0, -4.5), L=30., k=-.25, ky=.04), dict(o=(-17.5, 5.5), L=31., k=-.22, ky=-.03), dict(o=(3.5, 7.0), L=29., k=-.26, ky=.02), dict(o=(21.8, 11.0), L=30., k=-.24, ky=.0)]; OW = np.array([w['o'] for w in WL])
PRZEDY = lambda p: not (abs(p[0]-15.5) < 6.5 and p[1] < -9) and not (abs(p[0]+12) < 6.5 and p[1] > 9) and not (abs(p[0]+9.5) < 4 and p[1] < -13)
PUNK = rozrzut(6.2, rng, XM+8, YM+8); PUNK = np.r_[PUNK[np.min(np.linalg.norm(PUNK[:, None]-OW[None], axis=2), 1) > 4.2], OW+[[1.6, 1.4]]]; drz = cKDTree(PUNK); BR = rozrzut(1.95, rng, XM+3, YM+3); drb = cKDTree(BR); wb = rng.uniform(.55, 1.1, len(BR)); fa, fb, fc = falki(rng, 20, 9, 26), falki(rng, 20, 5, 12), falki(rng, 24, 1.2, 4)
def bruzdki(x, y): d, _ = drz.query(np.stack([x+.5*fb(x, y), y+.5*fb(y, x)], -1), k=2); return np.exp(-((d[..., 1]-d[..., 0])/.55)**2)
def gora(x, y): dw = np.min([np.hypot(x-o[0]-.2, y-o[1]) for o in OW], 0); return .35*fa(x, y)-.62*bruzdki(x, y)+.06*fc(x, y)-1.5*np.exp(-(dw/1.25)**2)+.35*np.exp(-((dw-2.4)/1.1)**2)
def wzg(x, y): d, i = drb.query(np.stack([x, y], -1)); return wb[i]*np.exp(-(d/.62)**2)
sp_kol = lambda x, y: gora(x, y)-1.62+.78*wzg(x, y)-.12*fb(x, y)                                                                  # granica naskórka i skóry właściwej
def w_nask(q): v, h = q[0], q[3]; return v, h
q = plyta(gora, lambda x, y: gora(x, y)-.34, .5 if SZ else .45, 2); dod('zrog', q, w=.18+.30*bruzdki(q[0][:, 0], q[0][:, 1])+.10*fc(q[0][:, 0], q[0][:, 1]), zas=3.)
q = plyta(lambda x, y: gora(x, y)-.36, lambda x, y: gora(x, y)-.58, .95, 1); dod('ziarn', q, a=np.full(len(q[0]), .95)); q = plyta(lambda x, y: gora(x, y)-.60, lambda x, y: sp_kol(x, y)+.26, .62, 2); dod('kolcz', q, w=q[3]*.7, zas=2.); q = plyta(lambda x, y: sp_kol(x, y)+.24, sp_kol, .60, 1); dod('podst', q, w=.5+.3*fc(q[0][:, 0]*2, q[0][:, 1]*2), zas=2.)
# ——— włosy ———
def os_wlosa(w, od=0.): t = np.linspace(od, w['L'], 90); x0, y0 = w['o']; return np.c_[x0+w['k']*t+.0022*t*t*np.sign(w['k'])*-.6, y0+w['ky']*t, -t], t
r_m = lambda t, L: np.interp(t/L, [0, .05, .14, .35, .6, .80, .87, .93, .98, 1.0], [1.55, 1.10, 1.20, 1.42, 1.62, 1.72, 2.15, 2.55, 2.1, .9])
ML, MK, MC, MB, SHA, GL_, ZAK = [], [], [], [], [], [], []
for nr, w in enumerate(WL):
    A, t = os_wlosa(w); sz = 15+rng.uniform(-3, 4); s_ = np.linspace(0, sz, 26); kier = np.array([-w['k']*1.0+rng.uniform(.1, .3), rng.uniform(-.15, .2) if nr else -.10, 1.]); SHA.append(rura(np.array([A[0]+kier*u+np.array([.018*u*u, 0, -.004*u*u]) for u in s_]), np.linspace(.42, .20, 26), 10)); MK.append(rura(A[:int(90*.90)], np.full(int(90*.90), .42), 10))
    if nr: ML.append(rura(A, r_m(t, w['L']), 26))
    e = A[-1]; dl = A[-1]-A[-8]; dl /= np.linalg.norm(dl); w['A'], w['t'] = A, t
    if nr: zz = np.linspace(-4.6, .15, 22); MC.append(rura(e+dl*zz[:, None], np.interp(zz, [-4.6, -3.4, -2.2, -1.2, -.4, .15], [.42, .8, 1.5, 1.85, 1.75, .9]), 20)); zb = np.linspace(-1.9, .2, 14); MB.append(rura(e+dl*zb[:, None], np.interp(zb, [-1.9, -1.4, -.7, 0, .2], [.12, .55, .72, .55, .4]), 14))
# włos 1 stoi na przedniej ścianie i jest przecięty wzdłuż: warstwy mieszka, cebulka, brodawka
w1 = WL[0]; S1 = Siec((-19, -3), (-19.6, -13.6), (-37, 1.5), .22 if SZ else .13); P = S1.punkty(); dd, i = cKDTree(w1['A']).query(P, workers=-1); r = r_m(w1['t'], w1['L'])[i]; ro = dd/r; przod = -(P[:, 1]+17.0); m1 = np.maximum(dd-r, przod); m1 = np.maximum(m1, P[:, 2]-gora(P[:, 0], P[:, 1])+.02); e = w1['A'][-1]; dl = e-w1['A'][-8]; dl /= np.linalg.norm(dl); al = (P-e)@dl; rp = np.linalg.norm(P-e-al[:, None]*dl, axis=1); ceb = rp-np.interp(al, [-5.2, -3.6, -2.2, -1.2, -.4, .1], [.42, .85, 1.5, 1.9, 1.7, .6]); ceb = np.maximum(np.maximum(ceb, al-.1), -al-5.); brod = np.maximum(rp-np.interp(al, [-2.1, -1.6, -.8, 0, .4], [.05, .5, .72, .5, .45]), np.maximum(-al-2.1, al-.35)); q3 = lambda a: a.reshape(S1.ks)
m1 = np.maximum(m1, -np.minimum(ceb-.03, np.where(ro*r < .40, ro*r-.42, 9)))
v, t, n = S1.siatka(nd.gaussian_filter(q3(m1).astype('f4'), .5), ile=26000); _, i = cKDTree(w1['A']).query(v); rr = np.linalg.norm(v-w1['A'][i], axis=1)/r_m(w1['t'], w1['L'])[i]; cz = np.clip(-n[:, 1]*1.4-.3, 0, 1); pier = np.interp(rr, [.24, .30, .40, .44, .48, .74, .79, .84, 1.], [.1, .35, .30, .95, .55, .62, .95, .22, .12]); dod('mieszek1', (v, t, n), w=pier*cz+(1-cz)*.2, zas=2.5)
v, t, n = S1.siatka(nd.gaussian_filter(q3(np.maximum(np.maximum(ceb, przod+.05), -(brod-.02))).astype('f4'), .4), ile=7000); dod('cebulka1', (v, t, n), w=lambda v, n: .35+.35*np.sin(np.linalg.norm(v-e, axis=1)*5)*.5+.2, zas=2.); v, t, n = S1.siatka(nd.gaussian_filter(q3(np.maximum(brod, przod-.12)).astype('f4'), .4), ile=2500); dod('brodawka1', (v, t, n), zas=2.)
dod('mieszki', zloz(*ML), w=lambda v, n: .3+.12*fc(v[:, 0], v[:, 2]), zas=4.); dod('korzenie', zloz(*MK), a=np.full(sum(len(x[0]) for x in MK), .95)); dod('cebulki', zloz(*MC), w=.45); dod('brodawki-wl', zloz(*MB)); dod('lodygi', zloz(*SHA), zas=3.)
# gruczoły łojowe i mięśnie przywłosowe
def gron(rng, n=15):
    s = Siec((-4, 4), (-3.4, 3.4), (-4.2, 4), .3 if SZ else .2); p = s.punkty(); d = np.full(len(p), 9.); C = [np.array([1.5, 0, 1.6])]
    for _ in range(n): c = rng.normal(size=3)*[1.15, 1.0, 1.25]+[-.3, 0, -.5]; d = smin(d, np.linalg.norm(p-c, axis=1)-rng.uniform(.75, 1.15), .16)
    L = linia([(0, 0, .3, .55), (1.3, 0, 1.7, .48), (2.9, 0, 3.0, .34)], .15); dl_, j = cKDTree(L[:, :3]).query(p); d = smin(d, dl_-L[j, 3], .3); return s.siatka(nd.gaussian_filter(d.reshape(s.ks).astype('f4'), .4), ile=2400)
GN = [gron(np.random.default_rng(30+i)) for i in range(3)]; G_, MP = [], []
for nr, w in enumerate(WL):
    A = w['A']; j = int(9.2/w['L']*90); str_ = 1 if nr != 2 else 1
    for zn, gl in ((1, 9.2), (-1, 10.0)) if nr != 0 else ((1, 9.0), (-1, 11.0)):
        v, t, n = GN[(nr+(zn > 0)) % 3]; j = int(gl/w['L']*90); c, s = np.cos(.5*nr), np.sin(.5*nr)*.5; v2 = v*[-1., 1, 1]*.95 if zn > 0 else v*.88; n2 = n*[-1., 1, 1] if zn > 0 else n; o_ = A[j]+[zn*3.6, -.4 if nr == 0 else rng.uniform(-.6, .6), 0]; G_.append((v2+o_, zwrot(v2, t, n2), n2))
    j = int(17.5/w['L']*90); a_ = A[j]+[1.3, 0, 0]; b_ = np.array([min(a_[0]+11.0, 23.6), a_[1]+(.2 if nr == 0 else rng.uniform(-1.5, 1.5)), -3.3]); s1 = a_*.5+b_*.5+[.9, 0, -1.6]; H = []
    for f in np.linspace(-1, 1, 5): H.append(linia([(*(a_+[0, f*.45, f*.55]), .30), (*(s1+[0, f*.5, f*.6]), .42), (*(b_+[f*.9, f*.8, .2*f]), .16)], .8))
    MP += [rura(h[:, :3], h[:, 3], 9) for h in H]
dod('lojowe', zloz(*G_), w=lambda v, n: .35+.25*fc(v[:, 0]*1.5, v[:, 2]*1.5), zas=2.5); q = zloz(*MP); m_ = len(MP[0][0]); dod('przywlosowe', q, w=np.concatenate([np.r_[np.tile(np.abs(np.linspace(-1, 1, 9, endpoint=False)), (len(x[0])-2)//9), .5, .5]*.95 for x in MP]), zas=3.)
# ——— gruczoły potowe: kłębek na granicy tkanki podskórnej, przewód ku powierzchni, w naskórku śruba ———
def klebek(rng, R=2.3, dl=92, r=.36):
    p, k, W = np.zeros(3), rng.normal(size=3), []
    for _ in range(int(dl/.5)): k = k*.80+rng.normal(size=3)*.62-p*.30*(np.linalg.norm(p/[1.15, 1, .85]) > R*.72); k /= np.linalg.norm(k); p = p+k*.5; W.append(p.copy())
    W = np.array(W)
    for _ in range(60):                                                                                                    # zwoje rozpychają się, zamiast się przenikać
        T = cKDTree(W); par = T.query_pairs(r*2.05, output_type='ndarray'); par = par[np.abs(par[:, 0]-par[:, 1]) > 3]
        if not len(par): break
        d = W[par[:, 0]]-W[par[:, 1]]; l = np.linalg.norm(d, axis=1)[:, None]+1e-6; f = d/l*(r*2.05-l)*.28; np.add.at(W, par[:, 0], f); np.add.at(W, par[:, 1], -f); W = nd.gaussian_filter1d(W, .7, axis=0)
    return W-W.mean(0)
def potowy(o, zk, rng, top, gr_n, zd, ob=3.2, rs=.42):
    """kłębek w (o, zk), przewód w skórze właściwej i śruba w naskórku; zwraca trzy rurki"""
    W = klebek(rng)+[o[0], o[1], zk]; g = W[-1]; zt = float(top(np.array(o[0]), np.array(o[1]))); zp = zd(o[0], o[1]); kr = linia([(*g, .3), (g[0]*.7+o[0]*.3, g[1]*.7+o[1]*.3, g[2]+2.2, .26), (o[0]+.35, o[1]+.2, (g[2]+zp)/2, .24), (o[0]-.25, o[1], zp-2, .24), (o[0], o[1], zp+.02, .24)], .5); tt = np.linspace(0, 1, 70); fi = 2*np.pi*ob*tt; am = rs*np.sin(np.pi*np.clip(tt*1.12, 0, 1))**.6; sr = np.c_[o[0]+am*np.cos(fi), o[1]+am*np.sin(fi), zp+(zt+.05-zp)*tt]; W = W[::2]; return rura(W, np.full(len(W), .36), 8), rura(kr[:, :3], kr[:, 3], 9), rura(sr, np.linspace(.22, .30, 70), 8)
def grupa_pot(GP, top, zd, pre, **k):
    H = [potowy(o, zk, np.random.default_rng(60+i), top, 0, zd, **k) for i, (o, zk) in enumerate(GP)]; dod(pre+'pot-cialo', zloz(*[h[0] for h in H]), w=lambda v, n: .4+.2*fc(v[:, 0]*2, v[:, 2]*2), zas=2.5); dod(pre+'pot-przewod', zloz(*[h[1] for h in H]), zas=2.); dod(pre+'pot-sruba', zloz(*[h[2] for h in H]), zas=2.)
POT = [((5.2, -17.2), -22.5), ((-19.5, -10.5), -24), ((20.5, -11.0), -23), ((-6.5, 11.5), -25)]; grupa_pot(POT, gora, lambda a, b: float(sp_kol(np.array(a), np.array(b))), '', ob=1.6, rs=.22)
# ——— skóra właściwa, tkanka podskórna, powięź, mięsień ———
S = Siec((-XM-.8, XM+.8), (-YM-.8, YM+.8), (-55.5, 1.6), K); P = S.punkty().reshape(*S.ks, 3); x, y, z = P[..., 0], P[..., 1], P[..., 2]; XY = P[:, :, 0, :2]; klocek = np.max([np.abs(x)-XM, np.abs(y)-YM], 0); pow2 = lambda f: np.repeat(f(XY[..., 0], XY[..., 1])[:, :, None], S.ks[2], 2)
def szumK(mm, s=0): a = nd.gaussian_filter(np.random.default_rng(90+s).standard_normal(S.ks).astype('f4'), mm/K/2.2); return a/a.std()
fg = falki(rng, 14, 8, 20); gr_sp = lambda a, b: -18.4+1.5*fg(a, b)+1.0*fa(b, a); G2 = pow2(gr_sp)
def zraziki(rozm, ziarno, plas=(1, 1, 1.25), lim=(-49, -14)):
    """zraziki tłuszczu: komórki Voronoi i przegrody między nimi; w środku drobne komórki tłuszczowe"""
    r_ = np.random.default_rng(ziarno); n = int(56*42*(lim[1]-lim[0])/rozm**3*1.1); C = np.c_[r_.uniform(-28, 28, n), r_.uniform(-21, 21, n), r_.uniform(*lim, n)]; Q_ = P.reshape(-1, 3)/plas; T = cKDTree(C/plas); d, _ = T.query(Q_, k=2, workers=-1); przeg = (d[:, 1]-d[:, 0]).reshape(S.ks); n2 = int(52*36*(lim[1]-lim[0])/1.35**3); D = np.c_[r_.uniform(-26, 26, n2), r_.uniform(-18, 18, n2), r_.uniform(*lim, n2)]; d2, _ = cKDTree(D).query(P.reshape(-1, 3), workers=-1); return przeg, d2.reshape(S.ks)
def organy(*ids, zap=.12):
    """odległość od rurek i brył wbudowanych w klocek (na przybliżonych wierzchołkach) – robią sobie miejsce w tkance"""
    return None
def warstwy(pre, sp, gran, zr, ZB, grz_pow, wyn=0.):
    """bryły skóry właściwej (sp – granica z naskórkiem, gran – z tkanką podskórną) i tłuszczu z przegrodami"""
    SP, GR = pow2(sp), pow2(gran); skw = smax(np.maximum(z-SP+.03, GR-z), klocek, .35); wl_ = szumK(.9, 3); pecz = np.abs(szumK(1.7, 1))-.55*np.abs(szumK(2.6, 2)); gleb = np.clip((SP-3.0-z)/3, 0, 1); skw = skw+gleb*(.34*np.clip(.45-pecz, 0, .45)*2)*np.clip(1-np.abs(klocek)/1.2, 0, 1)                                       # pęczki klejorodne rzeźbią ściany klocka
    przeg, kom = zraziki(*zr); tl = smax(np.maximum(z-GR+.05, ZB-z), klocek, .35); grub = .30; wal = np.clip(przeg/1.6, 0, 1); ZR = smax(tl, grub-przeg, .5); ZR = ZR-.42*np.clip(1-kom/.72, 0, 1)**.7*np.clip((przeg-grub)/.6, 0, 1)*np.clip(1-np.abs(klocek)/1.0, 0, 1); TR = np.maximum(tl+.28, przeg-grub-.06); return skw, ZR, TR, przeg, kom, pecz
skw, ZR, TR, przeg, kom, pecz = warstwy('', sp_kol, gr_sp, (7.6, 5), -46.0, None)
# miejsce na przecięty mieszek, cebulki, kłębki i ciałka przy ścianach
def odejmij(F_, *obj_, zap=.10):
    for v, r_ in obj_: d_, _ = cKDTree(v).query(P.reshape(-1, 3)[np.abs(F_.ravel()) < 3], distance_upper_bound=r_+1.5); m = np.full(F_.size, 9.); m[np.abs(F_.ravel()) < 3] = np.minimum(d_, 9); F_ = np.maximum(F_, r_-m.reshape(S.ks))
    return F_
dw, i = cKDTree(w1['A']).query(P.reshape(-1, 3), distance_upper_bound=4.); i = np.minimum(i, 89); mi = np.where(np.isfinite(dw), np.minimum(dw, 9)-r_m(w1['t'], w1['L'])[i], 9).reshape(S.ks); PAC = np.array([15.5, -17.0, -34.]); PA, PC = 5.0, 3.3; pac = (np.sqrt(((x-PAC[0])/PA)**2+((y-PAC[1])/PC)**2+((z-PAC[2])/PC)**2)-1)*PC
skw = np.maximum(skw, -mi+.02); PA2 = np.array([-12., 17., -34.5]); pac = np.minimum(pac, (np.sqrt(((x-PA2[0])/PA)**2+((y-PA2[1])/PC)**2+((z-PA2[2])/PC)**2)-1)*PC); ZR = np.maximum(np.maximum(ZR, -mi+.02), -pac+.05); TR = np.maximum(np.maximum(TR, -mi+.02), -pac+.05)
def skw_w(SP): return lambda v, n: np.clip(.30+.30*np.clip((-S.nad(pecz, v)+.35), -.6, 1)*np.clip((SP(v)-3-v[:, 2])/2, 0, 1)+.30*np.clip(1-(SP(v)-v[:, 2])/3.0, 0, 1), 0, 1)
SPv = lambda f: (lambda v: f(v[:, 0], v[:, 1]))
def dermis(pre, F_, sp, gran, zp, zq, sr):
    q = S.siatka(nd.gaussian_filter(F_.astype('f4'), .45), ile=60000 if SZ else 52000); v, t, n = q; a = ao(q, zas=5.); w = skw_w(SPv(sp))(v, n); g = sr(v[:, 0], v[:, 1])-v[:, 2]; W = czesci(v, t, n, {pre+'brodawki': zp-g, 'r': g-zp}, a=a, w=w); r = W.pop('r'); g = sr(r['v'][:, 0], r['v'][:, 1])-r['v'][:, 2]; W.update(czesci(r['v'], r['t'], r['n'], {pre+'podbrodawkowa': zq-g, pre+'siateczkowata': g-zq}, a=r['a'], w=r['w'])); B.update(W)                    # dwa cięcia po kolei, każde po jednej równej granicy; print({k: len(b['t']) for k, b in W.items()}, flush=True)
dermis('', skw, sp_kol, gr_sp, .9, 4.6, lambda a, b: .35*fa(a, b)-1.5)
wt = lambda v, n: np.clip(.18+.55*np.clip(1-S.nad(przeg, v)/1.1, 0, 1)+.18*np.clip((S.nad(kom, v)-.45)/.4, 0, 1), 0, 1); q = S.siatka(nd.gaussian_filter(ZR.astype('f4'), .4), ile=70000 if SZ else 62000, najw='duze' if 0 else False); dod('tluszcz', q, w=wt, zas=4.); q = S.siatka(nd.gaussian_filter(TR.astype('f4'), .45), ile=40000 if SZ else 29000, najw='duze'); dod('troczki', q, w=lambda v, n: .35+.3*S.nad(szumK(1.2, 7), v), zas=4.)
fp = falki(rng, 12, 9, 22); q = plyta(lambda a, b: -46.1+.35*fp(a, b), lambda a, b: -47.5+.35*fp(a, b), 1.2, 2); dod('powiez', q, w=.4+.3*np.sin(q[0][:, 0]*2.2+q[0][:, 1]*1.4+fc(q[0][:, 0], q[0][:, 1])), zas=4.)
# mięsień: pęczki włókien wzdłuż x, na ścianie bocznej widać ich przekroje
r_ = np.random.default_rng(7); CM = np.c_[r_.uniform(-19, 19, 420), r_.uniform(-56, -46, 420)]; dm, im = cKDTree(CM).query(np.stack([y, z], -1).reshape(-1, 2), k=2); wm = r_.uniform(0, 1, 420); szc = (dm[:, 1]-dm[:, 0]).reshape(S.ks); mm = np.maximum(np.maximum(z+47.6-.35*pow2(fp), -54.2-z), klocek)+.32*np.exp(-(szc/.45)**2); q = S.siatka(nd.gaussian_filter(mm.astype('f4'), .5), ile=18000); dod('miesien', q, w=lambda v, n: np.clip(wm[cKDTree(CM).query(v[:, 1:])[1]]*.55+.45*np.exp(-(S.nad(szc, v)/.5)**2), 0, .97), zas=4.)
# ——— ciałko blaszkowate przecięte przez środek (prawdziwa wielkość: ok. 1 mm) ———
def blaszkowate(id, c, a_, c_, ciete=True, krok=.16, zn=1):
    s = Siec((c[0]-a_-1, c[0]+a_+1), (c[1]-c_-1, c[1]+c_+1), (c[2]-c_-1, c[2]+c_+1), .3 if SZ else krok); p = s.punkty(); e = np.sqrt(((p[:, 0]-c[0])/a_)**2+((p[:, 1]-c[1])/c_)**2+((p[:, 2]-c[2])/c_)**2); d = (e-1)*c_; d = np.maximum(d, -(p[:, 1]-c[1])*zn-.02-.10*np.sin(e*46)*np.clip((e-.18)*9, 0, 1)) if ciete else d-.05*np.sin(p[:, 0]*3); v, t, n = s.siatka(nd.gaussian_filter(d.reshape(s.ks).astype('f4'), .45), ile=15000 if ciete else 6000); e = np.sqrt(((v[:, 0]-c[0])/a_)**2+((v[:, 1]-c[1])/c_)**2+((v[:, 2]-c[2])/c_)**2); dod(id, (v, t, n), w=np.where(e < .16, .95, .35+.42*np.sin(e*46)) if ciete else .3, zas=3.)
blaszkowate('blaszkowate', PAC, PA, PC); blaszkowate('blaszkowate-b', PA2, PA, PC, zn=-1)
# ——— naczynia ———
def nacz(id, L, boki=7, krok=.8, **k): q = rurki(L, boki, krok); dod(id, q, a=np.full(len(q[0]), .94), **k)
def pion(p, z0, z1, r0, r1, rng, od=1.0): return [(p[0]+rng.normal()*od, p[1]+rng.normal()*od, z0, r0), (p[0]+rng.normal()*od, p[1]+rng.normal()*od, z0*.6+z1*.4, (r0+r1)/2), (p[0]+rng.normal()*od*.4, p[1]+rng.normal()*od*.4, z0*.2+z1*.8, r1*1.1), (p[0], p[1], z1, r1)]
def petle(sp, PKT, dz, ile, rng, r=.075, wys=.55):
    H, V = [], []
    for p in PKT[:ile]: zt = float(sp(np.array(p[0]), np.array(p[1])))-.18; o = rng.uniform(0, 6.28); u = np.array([np.cos(o), np.sin(o)])*.17; H.append([(p[0]-u[0]*1.5, p[1]-u[1]*1.5, zt-dz, r*1.2), (p[0]-u[0]*1.1, p[1]-u[1]*1.1, zt-wys, r), (p[0], p[1], zt, r), (p[0]+u[0]*1.1, p[1]+u[1]*1.1, zt-wys, r*1.1), (p[0]+u[0]*1.5, p[1]+u[1]*1.5, zt-dz, r*1.4)])
    return H
def naczynia(pre, sp, gran, zbr, PK, dzp, rz, wysp, r_petli):
    rg = np.random.default_rng(44); zS = lambda a, b: gran(a, b)+.4; L1 = siec(-45.2, 11, .62, rg, .5); L2 = siec(zS, 9.5, .50, rg, .7); L3 = siec(lambda a, b: sp(a, b)-zbr, 4.6, .20, rg, .25); PI = [p for p in rozrzut(11.5, rg) if PRZEDY(p)]; nacz(pre+'tet-powiez', L1); nacz(pre+'tet-skorna', L2+[pion(p, -45, float(zS(*p)), .5, .42, rg, 1.6) for p in PI[:5]]); nacz(pre+'tet-podbr', L3+[pion(p, float(zS(*p)), float(sp(*p))-zbr, .36, .2, rg, .8) for p in rozrzut(7.5, rg)[:16]]); nacz(pre+'petle', petle(sp, PK, dzp, rz, rg, r_petli, wysp), 5, .5)
    V1 = siec(lambda a, b: sp(a, b)-zbr-1.0, 3.6, .27, rg, .3); V2 = siec(lambda a, b: zS(a, b)-1.1, 8.6, .66, rg, .7); nacz(pre+'zyl-podbr', V1+[pion(p, float(zS(*p))-1, float(sp(*p))-zbr-1, .46, .27, rg, .8) for p in rozrzut(8.5, rg)[:12]]); nacz(pre+'zyl-skorna', V2+[pion(p, -45, float(zS(*p))-1, .66, .6, rg, 1.5) for p in [p for p in rozrzut(13, rg) if PRZEDY(p)][:4]]); return PI
naczynia('', sp_kol, gr_sp, 2.6, BR[(np.abs(BR[:, 0]) < 24.6) & (np.abs(BR[:, 1]) < 16.6)], 2.4, 300, .55, .080)
def glomus(c, rng, R=1.0, r=.26): W = klebek(rng, R, 17, r)+c; return [[(*p, r) for p in W[::2]], [(*W[0], r), (W[0][0]+.6, W[0][1], W[0][2]-1.4, .3), (c[0]+1.8, c[1]+.4, c[2]-3.6, .36)], [(*W[-1], r*1.25), (W[-1][0]-.8, W[-1][1], W[-1][2]-1.2, .36), (c[0]-1.6, c[1]-.3, c[2]-3.8, .42)]]
nacz('klebki-nacz', [q for i, c in enumerate([(-1.5, -16.4, -10.5), (9.5, 3, -11), (-15, -2, -10.5)]) for q in glomus(np.array(c), np.random.default_rng(80+i))], 8, .3)
rl = np.random.default_rng(55); nacz('chl-podnask', siec(lambda a, b: sp_kol(a, b)-3.9, 5.4, .22, rl, .4)); nacz('chl-gleb', siec(lambda a, b: gr_sp(a, b)+2.0, 9., .42, rl, .8)+[pion(p, float(gr_sp(*p))+2, float(sp_kol(*p))-3.9, .32, .22, rl) for p in rozrzut(10, rl)[:8]]); nacz('chl-podskorny', siec(-40.5, 12.5, .72, rl, .9)+[pion(p, -40.5, float(gr_sp(*p))+2, .6, .42, rl, 1.6) for p in [p for p in rozrzut(14, rl) if PRZEDY(p)][:4]])
# ——— nerwy i ciałka końcowe ———
rn = np.random.default_rng(66); NP = lambda a, b: sp_kol(a, b)-3.2; SN = siec(NP, 5.8, .17, rn, .3); PIEN = [[(24.8, -12, -42.5, .75), (17, -13, -41, .72), (6, -12.6, -36.5, .66), (-2, -11.5, -30, .6), (-4, -9, -22, .5), (-3, -7, -12, .40), (-1.5, -6, -5.2, .26)], [(6, -12.6, -36.5, .46), (10, -8, -28, .40), (12, -5, -18, .34), (11, -3, -8, .26), (10.5, -2, -5, .2)], [(-2, -11.5, -30, .42), (-9, -4, -25, .38), (-14, 1, -15, .30), (-13, 3, -5.4, .2)], [(-2, -11.5, -30, .40), (2, 0, -24, .34), (4, 8, -14, .28), (5, 9, -5.4, .2)], [(17, -13, -41, .34), (20.5, -15.6, -37, .30), (20.4, -16.8, -34.3, .24), (16.5, -17.0, -34, .20)], [(-9, -4, -25, .3), (-9, 6, -34, .26), (-6.6, 13, -35.6, .24), (-7.2, 16.8, -34.8, .2), (-11, 17.0, -34.5, .17)]]
nacz('nerwy', SN+PIEN, 8, .7)
WZ, MER, KRA, RUF, BUL, KLN, ZW, NIC = [], [], [], [], [], [], [], []; PB = BR[(np.abs(BR[:, 0]) < 23.5) & (np.abs(BR[:, 1]) < 16)]; PB = PB[rn.permutation(len(PB))]
for p in PB[:46]: zt = float(sp_kol(*p)); g = float(gora(*p)); a_ = rn.normal(size=2)*.8; WZ += [[(p[0]+a_[0], p[1]+a_[1], zt-3.3, .11), (p[0]+a_[0]*.3, p[1]+a_[1]*.3, zt-1.0, .085), (p[0]+.15, p[1], zt+.25, .06), (p[0]+.3, p[1]+.1, min(zt+.9, g-.45), .04)], [(p[0]+a_[0]*.3, p[1]+a_[1]*.3, zt-1.0, .07), (p[0]-.35, p[1]-.2, zt+.0, .05), (p[0]-.5, p[1]-.3, min(zt+.7, g-.5), .035)]]
def kulka(c, s, m=10): f, g = np.meshgrid(np.linspace(0, 2*np.pi, m, endpoint=False), np.linspace(.12, np.pi-.12, max(6, m*2//3))); N = np.stack([np.cos(f)*np.sin(g), np.sin(f)*np.sin(g), np.cos(g)], -1); k = N.shape[0]; v = (N*s+c).reshape(-1, 3); i = np.arange((k-1)*m).reshape(k-1, m); j = np.roll(i, -1, 1); t = np.concatenate([np.stack([i, j, j+m], -1).reshape(-1, 3), np.stack([i, j+m, i+m], -1).reshape(-1, 3), np.stack([np.zeros(m-2, int), np.arange(1, m-1), np.arange(2, m)], -1), (k-1)*m+np.stack([np.zeros(m-2, int), np.arange(1, m-1), np.arange(2, m)], -1)]); n = (N/np.array(s)).reshape(-1, 3); n /= np.linalg.norm(n, axis=1)[:, None]; return v, zwrot(v, t, n), n
for p in PB[50:90]:                                                                                                       # łąkotki dotykowe: płaskie krążki pod podstawą naskórka, po kilka na gałązce
    for _ in range(4): o = p+rn.normal(size=2)*.55; zt = float(sp_kol(*o))+.16; MER.append(kulka((o[0], o[1], zt), (.16, .16, .055), 7)); NIC.append([(p[0], p[1], float(sp_kol(*p))-1.8, .07), (o[0], o[1], zt-.5, .05), (o[0], o[1], zt-.05, .04)])
for c in [(-1.8, -16.6, -4.0), (9, -16.3, -4.6), (19, -9, -4.4), (-12, 4, -4.2), (0, 12, -4.5), (-21, -14, -4.4)]: KRA.append(kulka(c, (.42, .40, .46), 16)); NIC.append([(c[0]+.8, c[1]+.8, c[2]-2.2, .13), (c[0]+.1, c[1]+.1, c[2]-.9, .11), (*c, .09)])
def ruff(c, ku, dl, r0, rg):
    ku = np.array(ku, float); ku /= np.linalg.norm(ku); H = []
    for k in range(9): f = 2*np.pi*k/9; a_ = np.cross(ku, [0, 0, 1.]); a_ /= np.linalg.norm(a_); b_ = np.cross(ku, a_); t = np.linspace(-1, 1, 24); ob = np.sqrt(np.clip(1-t*t, 0, 1))*r0+.05; H.append(rura(np.array(c)+ku*(t*dl/2)[:, None]+a_*(ob*np.cos(f+t*1.2))[:, None]+b_*(ob*np.sin(f+t*1.2))[:, None], np.full(24, .15), 7))
    return zloz(*H)
for c, ku in [((-17.5, -16.3, -13.0), (1, .05, .12)), ((13.5, -16.2, -12.5), (1, 0, -.10)), ((6, 6, -13), (1, .3, .05))]: RUF.append(ruff(c, ku, 8.0, .72, rn)); NIC += [[(c[0]+1.2, c[1]+1, c[2]-4.5, .24), (c[0]+.4, c[1]+.3, c[2]-1.8, .2), (c[0], c[1], c[2], .14)]]+[[(c[0], c[1], c[2], .12), (c[0]+s_*1.6, c[1]+rn.normal()*.25, c[2]+rn.normal()*.3, .09), (c[0]+s_*3.2, c[1]+rn.normal()*.2, c[2]+s_*ku[2]*3.2, .05)] for s_ in (-1, 1)]
for c in [(-20.5, -16.6, -27.5), (3, 4, -28), (21.5, 3, -30)]: BUL.append(kulka(c, (.62, .60, 1.05), 18)); NIC.append([(c[0]+1.2, c[1]+.6, c[2]-3.6, .2), (c[0]+.2, c[1]+.1, c[2]-1.6, .16), (c[0], c[1], c[2]-.4, .12)])
for i, c in enumerate([(10.8, -16.4, -8.6), (-22, -4, -8.4)]): KLN += [[(*p, .085) for p in (klebek(np.random.default_rng(120+i), .62, 15, .09)+c)[::2]], [(c[0]+.6, c[1]+.6, c[2]-3, .17), (c[0]+.1, c[1]+.1, c[2]-.9, .13), (*c, .09)]]
for nr, w in enumerate(WL):                                                                                               # zakończenia nerwowe włosa: pierścień i palisada poniżej gruczołu łojowego
    j = int(14.2/w['L']*90); c = w['A'][j]; ax = w['A'][j-6]-w['A'][j]; ax /= np.linalg.norm(ax); a_ = np.cross(ax, [0, 1., 0]); a_ /= np.linalg.norm(a_); b_ = np.cross(ax, a_); R = r_m(np.array(14.2), w['L'])+.10
    for k_, h in ((0, 0), (1, .45), (2, .9)): f = np.linspace(0, 2*np.pi, 26); ZW.append([(*(c+ax*(h+.12*np.sin(f_*2))+a_*R*np.cos(f_)+b_*R*np.sin(f_)), .085) for f_ in f])
    for f_ in np.linspace(0, 2*np.pi, 14, endpoint=False): ZW.append([(*(c+ax*u+a_*(R+.02)*np.cos(f_)+b_*(R+.02)*np.sin(f_)), .07) for u in (-.5, .8, 2.0, 3.1)])
    ZW.append([(c[0]+3.6, c[1]+1.6, c[2]-6.2, .22), (c[0]+2.3, c[1]+.9, c[2]-3, .19), (*(c+a_*R*np.cos(.3)+b_*R*np.sin(.3)), .11)])
nacz('wolne', WZ, 6, .3); dod('lakotki', zloz(*MER), a=np.full(sum(len(x[0]) for x in MER), .95)); dod('kolby', zloz(*KRA), w=.3); dod('ruffini', zloz(*RUF), w=.35, zas=1.5); dod('bulawkowate', zloz(*BUL), w=.3); nacz('klebki-nerw', KLN, 7, .22); nacz('zak-wlosa', ZW, 5, .5); nacz('nici', NIC, 6, .5)
if '--bez-palca' not in sys.argv: exec(open(Path(__file__).with_name('palec.py')).read())
zapisz_tk('skora', {'sk-'+k: {**b, 'v': b['v']+P0} for k, b in B.items()}); print('razem', sum(len(b['t']) for b in B.values()))
if __name__ == '__main__':
    sys.path.insert(0, str(ROB)); from ren import ren; KO = {'zrog': '#E7C3AE', 'ziarn': '#B98A9A', 'kolcz': '#E0A296', 'podst': '#A5695C', 'mieszek1': '#D9A08E', 'cebulka': '#8A6350', 'brodawka1': '#C9605A', 'brodawki-wl': '#C9605A', 'mieszki': '#D9A08E', 'korzenie': '#5A4030', 'lodygi': '#5A4030', 'lojowe': '#E8D08A', 'przywl': '#B4574C', 'pot-': '#D9B0A0', 'brodawki': '#E6B8A8', 'siatecz': '#E3BFA8', 'podbro': '#E0AE9E', 'brodawkowa': '#E0AE9E', 'tluszcz': '#EBC25F', 'troczki': '#EFE0CC', 'powiez': '#DAD2C6', 'miesien': '#A9483E', 'blaszk': '#E4DAC4', 'tet': '#BE3A34', 'petle': '#C8504A', 'zyl': '#5B62A6', 'klebki-nacz': '#B04A6A', 'chl': '#8DB08A'}; kol = lambda k: next((c for p, c in KO.items() if k.startswith(p)), '#E8CF7A'); L = lambda f: [(b['v'], b['t'], kol(k)) for k, b in B.items() if not k.startswith('p-') and f(k)]
    ren(ROB/'sk0.png', L(lambda k: True), 26, 20, (0, 0, -22), 92, W=1100, H=1000, ao=10); wn = lambda k: not k.startswith(('zrog', 'ziarn', 'kolcz', 'podst', 'siatecz', 'podbro', 'brodawkowa', 'tluszcz', 'troczki', 'powiez', 'miesien')) and k != 'brodawki'; ren(ROB/'sk1.png', L(wn), 22, 14, (0, 0, -22), 78, W=1100, H=1000, ao=8); ren(ROB/'sk2.png', L(lambda k: True), 6, 8, (-6, -17, -8), 26, W=1100, H=1000, ao=10)
    if any(k.startswith('p-') for k in B): PW = ('tluszcz', 'troczki', 'powiez', 'miesien', 'blaszkowate-b', 'tet-skorna', 'zyl-skorna'); Lp = [(b['v'], b['t'], kol(k[2:] if k.startswith('p-') else k)) for k, b in B.items() if k.startswith('p-') or k in PW]; ren(ROB/'sk3.png', Lp, 206, 20, (0, 0, -24), 78, W=1100, H=1000, ao=10); ren(ROB/'sk4.png', Lp, 186, 10, (-2, 17, -8), 24, W=1100, H=1000, ao=10); ren(ROB/'sk5.png', [(b['v'], b['t'], '#E7C3AE') for k, b in B.items() if k.startswith('wzor')], 0, 10, (0, 0, -20), 74, W=1100, H=1000, ao=6)
