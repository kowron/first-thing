"""Wycinek języka z jedną brodawką okoloną, przecięty przez jej środek, w prawdziwej wielkości: rowek, kubki smakowe w jego ścianach, gruczoły surowicze pod dnem, nerw → ../bryly/jezyk_brodawka.npz, ../bryly/jezyk_przekroj.npz"""
import sys, io; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1])]
from _bryly_wspolne import *; from scipy.spatial import cKDTree; from PIL import Image
ROB = Path('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zm'); ROB.mkdir(parents=True, exist_ok=True); rng = np.random.default_rng(21); Q = np.load(ROB/'jezyk_oko.npz'); OK = Q['oko'][1]; G, SK = Q['GRZ'], Q['SK']; i = int(np.searchsorted(SK, OK[1])); T = G[i+8]-G[i-8]; T /= np.linalg.norm(T)
EA, EB, EC = np.array([1., 0, 0]), np.array([0, T[0], T[1]]), np.array([0, -T[1], T[0]]); EC = EC*np.sign(EC[2]); C0 = np.array([OK[0], *G[i]])-EC*.35; R0, ROW, GL = 1.28, .20, 1.22                                             # promień brodawki, szerokość i głębokość rowka
do = lambda a, b, c: C0+np.outer(np.ravel(a), EA)+np.outer(np.ravel(b), EB)+np.outer(np.ravel(c), EC)
def rozrzut(n, d, r):
    W = []
    for p in rng.uniform(-r, r, (40000, 2)):
        if np.hypot(*p) < r and all((p[0]-q[0])**2+(p[1]-q[1])**2 > d*d for q in W): W.append(p)
        if len(W) >= n: break
    return np.array(W)
NIT = rozrzut(400, .52, 5.2); NIT = NIT[np.hypot(*NIT.T) > R0+ROW+.95]; HN = rng.uniform(.38, .62, len(NIT))
def wys(a, b):
    """wysokość powierzchni nad poziomem podstawy (bez rowka)"""
    r = np.hypot(a, b); h = .24*np.exp(-((r-R0-ROW-.42)/.30)**2)*(r > R0+ROW/2); d, k = cKDTree(NIT).query(np.c_[a.ravel()-.10, b.ravel()-.16]); d, k = d.reshape(a.shape), k.reshape(a.shape); return h+HN[k]*np.clip(1-(d/.30)**1.35, 0, 1)*np.clip((r-R0-ROW-.6)/.35, 0, 1)
def pole(a, b, c, h):
    """odległość od powierzchni wycinka: ujemna w tkance"""
    r = np.hypot(a, b); teren = (c-h)*.85; rw = np.maximum(np.abs(r-R0-ROW/2-.05*np.clip(-c, 0, 1.3))-(ROW/2+.05*np.clip(c+.35, 0, .6)), -c-GL); teren = smax(teren, -rw, .10); br = smax(r-R0+.05*np.clip(c+.2, 0, 1), c-.30-.05*np.cos(np.clip(r/R0, 0, 1)*np.pi), .22); return np.where(r < R0+ROW/2, np.minimum(br, teren), teren)
K = .055; S = Siec((-4.3, 4.3), (-4.3, 4.3), (-2.9, 1.15), K); q = S.punkty().reshape(*S.ks, 3); a, b, c = q[..., 0], q[..., 1], q[..., 2]; h = np.repeat(wys(a[:, :, 0], b[:, :, 0])[:, :, None], S.ks[2], 2); d = pole(a, b, c, h); r = np.hypot(a, b); d = np.where(c < -GL-.2, np.minimum(d, np.maximum(d, -1)), d); blok = smax(smax(d, r-4.0-.05*np.sin(np.arctan2(b, a)*9), .12), -2.65-c, .12); v, t, n = S.siatka(blok, ile=70000); an = cien(v, n, [(v, t)], 1.6, 40, 1.)
r_ = np.hypot(v[:, 0], v[:, 1]); s1 = nd.gaussian_filter(rng.standard_normal(S.ks).astype('f4'), 4); s1 /= s1.std(); plam = S.nad(s1, v); bokF = np.clip((r_-3.85)/.12, 0, 1)*np.clip((-.35-v[:, 2])/.1, 0, 1); gora = v[:, 2]-.0; w = np.clip(.42+.10*plam-.36*np.clip((v[:, 2]-.12)/.4, 0, 1)*(r_ > R0+ROW+.3)+.35*np.clip((-.1-v[:, 2])/.5, 0, 1)*(r_ < R0+ROW+.2), 0, 1); w = np.where(r_ < R0, np.clip(.50+.12*plam, 0, 1), w); w = w*(1-bokF)+bokF*np.clip(.6+.25*np.sin(v[:, 2]*14+plam), 0, 1)
W = czesci(v, t, n, {'blok-brodawka': np.where(v[:, 2] > -1.3, R0+ROW*.55-r_, -1.), 'blok': np.zeros(len(v))}, a=an, w=w); MX = np.stack([EA, EB, EC], 1); zapisz_tk('jezyk_brodawka', {'je-'+k: {**x, 'v': do(*x['v'].T), 'n': x['n']@MX.T} for k, x in W.items()}, krok=.0005)
# ——— zdjęcie przekroju w płaszczyźnie a = 0 ———
PX = .0042; bb, cc = np.arange(-4.3, 4.3, PX), np.arange(-2.9, 1.15, PX); ks = (len(bb), len(cc)); B_, C_ = np.meshgrid(bb, cc, indexing='ij'); H_ = np.repeat(wys(np.zeros(len(bb)), bb)[:, None], ks[1], 1); dz = pole(np.zeros(ks), B_, C_, H_); dz = smax(smax(dz, np.abs(B_)-4.0, .1), -2.65-C_, .1); tkn = dz < 0; edt = nd.distance_transform_edt
nab = pole(np.zeros(ks), B_, C_, H_) < 0; D = edt(np.pad(nab, 30, mode='edge'))[30:-30, 30:-30]*PX; n_ = lambda mm: szum2(ks, mm, PX, rng); s0, s1, s2, s3, s4 = n_(.012), n_(.03), n_(.08), n_(.25), n_(.8); mies = lambda a, b, t: rgb(a)*(1-np.clip(t, 0, 1)[..., None])+rgb(b)*np.clip(t, 0, 1)[..., None]; kol = np.zeros((*ks, 3), 'f4'); juz = np.zeros(ks, bool); pola = {}; rb = np.abs(B_); przy = (rb > R0-.14) & (rb < R0+ROW+.16) & (C_ < -.02) & (C_ > -GL-.1); wbr = rb < R0+ROW/2
def maluj(nz, m, b, lum=0.): m = m & ~juz & tkn; kol[m] = np.broadcast_to(b, kol.shape)[m]*(1+np.broadcast_to(lum, ks)[m][:, None]); juz[m] = True; pola[nz] = pola.get(nz, np.zeros(ks, bool)) | m
gr_ = np.where(przy, .105, np.where(wbr, .15+.085*np.sin(B_*13+.8*s4), .20+.10*np.sin(B_*11+1.2*s4)+.25*np.clip(H_-.2, 0, 1)))+.008*s2; NB = lambda: 'brodawki okolone'; czym = np.where(wbr & (C_ > -1.35), 1, 0)
# kubki smakowe: jajowate, w nabłonku obu ścian rowka, otworkiem do rowka
KUB = [(zn*(R0-.050), c0) for zn in (-1, 1) for c0 in np.arange(-GL+.10, -.16, .062)]+[(zn*(R0+ROW+.055), c0) for zn in (-1, 1) for c0 in np.arange(-GL+.14, -.52, .085)]
for b0, c0 in KUB:
    b0 += rng.normal()*.003; c0 += rng.normal()*.005; m = np.zeros(ks, bool); i0, j0 = int((b0+4.3)/PX), int((c0+2.9)/PX); o = int(.06/PX); sl = (slice(i0-o, i0+o), slice(j0-o, j0+o)); u, w_ = (B_[sl]-b0)/.040, (C_[sl]-c0)/.024; e = u*u+w_*w_*(1+.35*np.sign(b0)*np.sign(R0+ROW/2-abs(b0))*u); m[sl] = e < 1; f = np.zeros(ks); f[sl] = e; pas = np.zeros(ks); pas[sl] = np.sin(w_*7.5+u*.4); jad = np.zeros(ks, bool); jad[sl] = (np.abs(u+.15) < .22) & (np.abs(np.sin(w_*5.2+.5)) > .72) & (e < .6); maluj('kubki smakowe', m & jad, rgb('#8A5A78')); maluj('kubki smakowe', m & (f > .80), rgb('#B98A86')); maluj('kubki smakowe', m, mies('#F3DEC2', '#E2BE9B', .45+.4*pas), .02*s0)
jd = n_(.0105); jadra = (jd > 1.25); warst = np.clip(D/np.maximum(gr_, .02), 0, 1.2); nb = (D < gr_); rog = nb & (D < .035+.12*np.clip(H_-.15, 0, 1)) & ~wbr & ~przy
for nz, m in (('brodawki okolone', czym == 1), ('brodawki nitkowate', (czym == 0) & (rb > R0+ROW+.55)), ('_nabłonek', czym == 0)):
    maluj(nz, rog & m, mies('#F4E8D6', '#E8D2B6', .4+.4*np.sin(D*900+s2)), .03*s0); c_ = mies('#EDBDB0', '#CF827E', warst**1.6+.10*s1); c_ = np.where((jadra & (warst > .25))[..., None], c_*.5+rgb('#8E4F6E')*.5, c_); maluj(nz, nb & (D < gr_-.016) & m, c_, .02*s0); maluj(nz, nb & m, mies('#A9587A', '#8C4468', .5+.4*s0))
# nerw: pień od dołu, w brodawce rozchodzi się wachlarzem do kubków; naczynia; gruczoły surowicze z przewodami do dna rowka
def kreska(nz, P, r, c1, c2, wl=60.):
    q = linia(np.c_[np.zeros(len(P)), np.array(P, float)], .01)[:, 1:]; dd, k = cKDTree(q).query(np.c_[B_.ravel(), C_.ravel()], distance_upper_bound=.15); dd = np.where(np.isfinite(dd), dd, 9).reshape(ks); rr = np.interp(np.minimum(k, len(q)-1), [0, len(q)], np.atleast_1d(r)[[0, -1]]).reshape(ks); m = dd < rr; maluj(nz, m & (dd > rr*.74), rgb(c2)); maluj(nz, m, mies(c1, c2, .3+.35*np.sin(dd*wl*4+s1)), .03*s0)
NG = 'gałęzie językowe nerwu językowo-gardłowego'; kreska(NG, [(.55, -2.9), (.30, -2.3), (.05, -1.75), (0, -1.3), (-.02, -.75)], (.085, .045), '#F0DCA0', '#C9A251')
for zn in (-1, 1):
    for c1 in (-.95, -.52, -.12): kreska(NG, [(zn*.01, -1.55+c1*.25), (zn*.30, -1.25+c1*.45), (zn*.66, -.72+c1*.62), (zn*.92, -.45+c1*.72)], (.026, .013), '#EFD890', '#CDA552', 90)
for b0, c0 in KUB:
    zn = np.sign(b0)
    if abs(b0) < R0 and rng.uniform() < .66: c1 = -.45+.72*min((-.95, -.52, -.12), key=lambda q: abs(-.45+.72*q-c0)); kreska(NG, [(zn*(.80+rng.uniform(-.1, .1)), c1*.92+rng.normal()*.03-.05), (zn*(.98+rng.uniform(-.05, .05)), (c0+c1)/2+rng.normal()*.04), (b0-zn*.05, c0)], (.009, .005), '#EFD890', '#CDA552', 90)
for b0, c0, ra, rb_, kt, ty in [(rng.uniform(-3.8, 3.8), rng.uniform(-1.9, -.42), rng.uniform(.030, .075), rng.uniform(.5, .95), rng.uniform(0, 3.1), rng.integers(0, 2)) for _ in range(34)]+[(-.62, -1.75, .085, .8, .3, 0), (-.80, -1.62, .095, .5, .8, 1), (.72, -1.7, .07, .8, 2, 0)]:                    # naczynka przecięte w poprzek i na skos: ściana i krew w świetle
    u, w_ = (B_-b0)*np.cos(kt)+(C_-c0)*np.sin(kt), -(B_-b0)*np.sin(kt)+(C_-c0)*np.cos(kt); e = np.hypot(u/ra, w_/(ra*rb_))+.05*s1; gd = (D > gr_+.05); maluj('_naczynia', gd & (e < (.55 if ty == 0 else .80)), mies('#A63A34', '#7E2826', .4+.3*s1)); maluj('_naczynia', gd & (e < 1), mies('#D08C7E', '#B4655C', .5+.4*np.sin(e*22)))
for zn in (-1, 1): kreska(NG, [(zn*.1, -1.95), (zn*.9, -1.72), (zn*1.45, -1.55), (zn*1.75, -1.2), (zn*1.68, -.85)], (.028, .010), '#EFD890', '#CDA552', 90)
for P, r, k1, k2 in () and (([(-.65, -2.9), (-.45, -2.1), (-.38, -1.3), (-.42, -.5), (-.62, -.12)], (.045, .016), '#C2463C', '#8E2C28'), ([(-.95, -2.9), (-.70, -2.0), (-.62, -1.2), (-.75, -.45)], (.055, .02), '#6E6FA8', '#4C4C80'), ([(.75, -2.4), (.62, -1.5), (.55, -.6), (.72, -.15)], (.03, .013), '#C2463C', '#8E2C28'), ([(-3.6, -1.1), (-3.0, -.72), (-2.4, -.60), (-1.9, -.45)], (.03, .012), '#C2463C', '#8E2C28'), ([(3.7, -1.0), (3.1, -.70), (2.5, -.62), (2.0, -.5)], (.034, .012), '#6E6FA8', '#4C4C80')): kreska('_naczynia', P, r, k1, k2)
GS = 'gruczoły surowicze języka'
for zn in (-1, 1): kreska(GS, [(zn*(R0+ROW/2), -GL-.0), (zn*(R0+ROW/2+.04), -GL-.22), (zn*(R0+.32), -GL-.55), (zn*(R0+.55), -GL-.8)], (.030, .036), '#E9D7DD', '#A97C9C')
gz = np.zeros(ks, bool)
for b0, c0, ra, rb_ in ((-2.05, -2.02, .80, .36), (2.15, -2.0, .85, .38), (-1.1, -2.2, .42, .26), (1.35, -2.25, .5, .27)): gz |= ((B_-b0)/ra)**2+((C_-c0)/rb_)**2 < 1+.18*s3
PG = np.array([p for p in np.c_[rng.uniform(-4, 4, 9000), rng.uniform(-2.8, -1.4, 9000)]]); W_ = []; siat = {}
for p in PG:
    k = (int(p[0]//.085), int(p[1]//.085))
    if any((o[0]-p[0])**2+(o[1]-p[1])**2 < .085**2 for i in (-1, 0, 1) for j in (-1, 0, 1) for o in siat.get((k[0]+i, k[1]+j), [])): continue
    siat.setdefault(k, []).append(p); W_.append(p)
dg, _k = cKDTree(np.array(W_)).query(np.c_[B_.ravel(), C_.ravel()], k=2); d1, d2 = dg[:, 0].reshape(ks), dg[:, 1].reshape(ks); sc = (d2-d1); maluj(GS, gz & (sc > .012) & (d1 < .008), rgb('#F4E6EC')); maluj(GS, gz & (sc > .012) & (d1 > .030) & (np.abs(np.sin(np.arctan2(C_, B_)*0+s0*1.2)) > .82), rgb('#6E3F76')); maluj(GS, gz & (sc > .012), mies('#C9A0C0', '#A77BA6', (d1/.045)+.15*s1), .03*s0); maluj(GS, gz, mies('#EBD6CE', '#DDBDB4', .5+.4*s1))
# mięśnie na dnie: pęczki podłużne i poprzeczne; reszta – tkanka łączna z falistym kolagenem
dno = C_ < -1.98+.16*s4+.05*s3-.30*np.exp(-(B_/.8)**2); pocz = np.minimum(np.abs(n_(.20)), np.abs(n_(.20))) < .16; pas = np.sin((B_*.35+C_)*170+2.2*s3); maluj('_mięśnie', dno & pocz, mies('#EFD5C4', '#E0BBA6', .5+.4*s1), .02*s0); maluj('_mięśnie', dno, mies('#C1675C', '#93403A', .40+.22*pas+.2*s2), .03*s0)
fal = np.sin((C_*1.0+.12*np.sin(B_*6+s4))*75+3.0*s3+1.2*s2); kap = n_(.02) > 2.55; maluj('_naczynia', kap & (D > .1), rgb('#B5524A')); br_ = (czym == 1); c_ = mies('#F1D3C4', '#DDA99B', .42+.26*fal+.14*s2); maluj('brodawki okolone', br_, c_, .02*s0); maluj('_tkanka', tkn, c_, .02*s0)
kol *= (1-.22*np.exp(-edt(tkn)*PX/.02))[..., None]; j = edt(~juz, return_distances=False, return_indices=True); kol = kol[tuple(j)]; KU = nd.binary_closing(pola['kubki smakowe'], iterations=int(.030/PX)); pola = {k: (KU if k == 'kubki smakowe' else m & ~KU) for k, m in pola.items()}; N = {k: m for k, m in pola.items() if m.sum()*PX*PX > .01}; f = io.BytesIO(); Image.fromarray((np.clip(kol, 0, 1)*255+.5).astype('u1')).save(f, 'WEBP', quality=92, method=6)
np.savez_compressed(Path(__file__).resolve().parents[1]/'bryly/jezyk_przekroj.npz', zdj=np.frombuffer(f.getvalue(), 'u1'), p0=do(0, -4.3, -2.9)[0], u=EB, v=EC, px=PX, ks=ks, srodek=C0, nazwy=np.array(list(N)), **{f'm{i}': np.packbits(m) for i, m in enumerate(N.values())}); print(ks, {k: round(float(m.sum()*PX*PX), 2) for k, m in N.items()}, len(f.getvalue())//1024, 'KB')
im = np.where(tkn[..., None], kol, .86); Image.fromarray((np.clip(im, 0, 1).transpose(1, 0, 2)[::-1]*255).astype('u1')).save(ROB/'sek_br.png')
