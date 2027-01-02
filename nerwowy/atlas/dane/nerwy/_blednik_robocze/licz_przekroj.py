"""Ślimak przecięty wzdłuż osi wrzecionka (płaszczyzna zawiera oś i pion): zdjęcie z pól błędnika i rysunku tkanek w każdym z pięciu przekrojów kanału → ../bryly/slimak_przekroj.npz"""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1])]
from _bryly_wspolne import *; import io, trimesh; from PIL import Image; from scipy.spatial import cKDTree as KD
ROB = Path('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zm'); ROB.mkdir(parents=True, exist_ok=True); Q = np.load(ROB/'blednik_pola.npz'); BAS, OSL = Q['BAS'], Q['OSL']; T = Siec((0, 1), (0, 1), (0, 1), .1); T.p0 = Q['p0']; rng = np.random.default_rng(5); edt = nd.distance_transform_edt
PX = .0085; e_o = OSL; e_p = np.array([0, 0, 1.])-OSL*OSL[2]; e_p /= np.linalg.norm(e_p); nn = np.cross(e_o, e_p); oo, pp = np.arange(-4.3, 4.1, PX), np.arange(-5.6, 5.4, PX); ks = (len(oo), len(pp)); O_, P_ = np.meshgrid(oo, pp, indexing='ij'); X = BAS+O_.reshape(-1, 1)*e_o+P_.reshape(-1, 1)*e_p; fV, fT = (T.nad(nd.gaussian_filter(Q[k], .6), X, 3).reshape(ks) for k in ('fV', 'fT'))
sz = [szum2(ks, a, PX, rng) for a in (.012, .045, .14, .45, 1.2)]; mies = lambda a, b, t: rgb(a)*(1-np.clip(t, 0, 1)[..., None])+rgb(b)*np.clip(t, 0, 1)[..., None]; kol = np.zeros((*ks, 3), 'f4'); juz = np.zeros(ks, bool); czyje = {}
def maluj(nz, m, b, lum=0.):
    m = m & ~juz; kol[m] = (b if getattr(b, 'ndim', 1) == 3 else np.broadcast_to(b, kol.shape))[m]*(1+np.broadcast_to(lum, ks)[m][:, None]); juz[m] = True; czyje[nz] = czyje.get(nz, np.zeros(ks, bool)) | m
# ——— blaszka na płaszczyźnie: po jednym odcinku na każdy przekrój kanału, od wrzecionka do ściany ———
s = trimesh.Trimesh(Q['bv'], Q['bt'], process=False).section(nn, BAS); R = []
fk = KD(Q['bv'])
for q in s.discrete:
    a, b = (q-BAS)@e_o, (q-BAS)@e_p; f = Q['fr'][fk.query(q)[1]]
    if np.hypot(np.ptp(a), np.ptp(b)) < .35: continue
    R.append(np.c_[a, b, f])
W = []
for q in R:
    zn = np.sign(np.median(q[:, 1])) or 1; lo, hi = np.percentile(np.abs(q[:, 1]), [2, 98]); B_ = np.linspace(lo, hi, 9); L = np.array([[np.median(q[np.abs(np.abs(q[:, 1])-x) < (hi-lo)/9+.03, 0]) if (np.abs(np.abs(q[:, 1])-x) < (hi-lo)/9+.03).any() else np.nan, zn*x] for x in B_]); L = L[np.isfinite(L[:, 0])]
    if len(L) > 3 and hi-lo > .4: W.append(L)
print(len(W), 'przekrojów kanału', [L[[0, -1]].round(2).tolist() for L in W])
lum = np.minimum(fV, fT); jasno = lum < -.02; K_ = (np.hypot(O_-.2, P_-.1) < 9)
for L in W:
    A, Z = L[0], L[-1]; os_ = Z-A; dl = np.linalg.norm(os_); os_ = os_/dl; pr = np.array([-os_[1], os_[0]]); wV = np.median(fV[(np.hypot(O_-(A+Z)[0]/2-pr[0]*.25, P_-(A+Z)[1]/2-pr[1]*.25) < .12)]); pr = pr if wV < np.median(fV[(np.hypot(O_-(A+Z)[0]/2+pr[0]*.25, P_-(A+Z)[1]/2+pr[1]*.25) < .12)]) else -pr
    x = ((O_-A[0])*os_[0]+(P_-A[1])*os_[1])/dl; y = (O_-A[0])*pr[0]+(P_-A[1])*pr[1]; tt_ = ((L-A)@os_)/dl; wsp = np.polyfit(tt_, (L-A)@pr, 2); y = y-np.polyval(wsp, np.clip(x, 0, 1)); tu = (x > -.35) & (x < 1.45) & (np.abs(y) < 1.4) & (lum < .45); s_ = dl                                   # x: 0 – wrzecionko, 1 – ściana; y: w stronę schodów przedsionka
    # wał spiralny (więzadło) z prążkiem naczyniowym, blaszka kostna, błona podstawna, narząd spiralny, błona pokrywająca, błona przedsionkowa
    wal = tu & (x > .97-.0*y) & (np.abs(y-.18) < .62) & ((x-.97)*s_ < .30*np.clip(1-((y-.18)/.62)**2, 0, 1)); maluj('przewód ślimakowy', wal & ((x-.97)*s_ < .06) & (y > .05) & (y < .60), mies('#B4504A', '#8E3B38', .5+.4*sz[1]), .05*sz[0]); maluj('kanał spiralny ślimaka', wal, mies('#E6CDB6', '#CFA98C', .4+.3*np.sin(y*46+x*20)+.2*sz[1]), .04*sz[0])
    bl = tu & (x > -.1) & (x < .54) & (np.abs(y+.01) < .078-.045*np.clip(x, 0, 1)); nerw = bl & (np.abs(y+.01) < .020); maluj('blaszka spiralna kostna', nerw, rgb('#E6CC82'), .08*sz[0]); maluj('blaszka spiralna kostna', bl, mies('#EFE4CB', '#D9C6A2', .4+.3*sz[1]), .03*sz[0]); rab = tu & (x > .40) & (x < .565) & (y >= 0) & (y < .115*np.sin(np.pi*np.clip((x-.40)/.165, 0, 1))**.5); maluj('przewód ślimakowy', rab, mies('#DDB8A6', '#C99683', .5+.3*sz[1]), .03*sz[0])
    bp = tu & (x >= .52) & (x < 1.0) & (np.abs(y+.012) < .014); maluj('narząd spiralny', bp, rgb('#C9A98F')); X0, ww = .665, .105; kop = np.clip(1-((x-X0)/ww)**2, 0, 1)**.55*.135*np.clip(s_, .7, 1.15)*(1+.25*np.clip((x-X0)/ww, -1, 1)); org = tu & (y > 0) & (y < kop) & (np.abs(x-X0) < ww); tun = org & (((x-X0+.022)*s_/.030)**2+((y-.040)/.036)**2 < 1); maluj('narząd spiralny', tun, rgb('#E9EFEF')); rz = org & (np.abs(np.sin((x-X0)*s_*175+.6*sz[1])) < .34) & (y > kop*.45); maluj('narząd spiralny', rz, rgb('#8E4A52')); maluj('narząd spiralny', org, mies('#D9948A', '#C77A74', y/.14+.2*sz[1]), .05*sz[0])
    pok = tu & (x > .50) & (x < .765) & (np.abs(y-(kop+.022+.05*np.clip((.56-x)/.06, 0, 1))) < .013+.010*np.sin(np.pi*np.clip((x-.5)/.265, 0, 1))); maluj('narząd spiralny', pok, rgb('#E8DCC4'), .03*sz[0]); lin = (x-.46)*s_*.98; bprz = tu & (np.abs(y-lin*.92-.045) < .0105) & (x > .455) & (y < .80); maluj('przewód ślimakowy', bprz & (x < 1.0), rgb('#B98A80'))
    duct = tu & (x > .455) & (x < 1.0) & (y > 0) & (y < lin*.92+.045); maluj('przewód ślimakowy', duct & (lum < .10), mies('#CADADF', '#BACDD4', .4+.25*sz[3]), .006*sz[1])
sV, sT = jasno & (fV < fT), jasno & (fT <= fV); maluj('schody przedsionka', sV, mies('#F0E7CF', '#E8DCBF', .4+.3*sz[3]), .006*sz[1]); maluj('schody bębenka', sT, mies('#E9DAC4', '#DFCDB4', .4+.3*sz[3]), .006*sz[1])
sluz = (lum < .035) & (lum >= -.02); maluj('kanał spiralny ślimaka', sluz, rgb('#CFA08F'), .05*sz[0])
# ——— wrzecionko: gąbczasta kość z włóknami nerwu, zwoje przy podstawach blaszek ———
wew = np.zeros(ks, bool); from skimage.draw import polygon2mask; ob = sorted([L[0] for L in W], key=lambda a: a[0]); g_ = [a for a in ob if a[1] > 0]; d_ = [a for a in ob if a[1] < 0]; wie = [(-4.3, 1.35), (-2.6, 1.25), *[(a[0], a[1]+.02) for a in g_], (ob[-1][0]+.35, 0), *[(a[0], a[1]-.02) for a in d_[::-1]], (-2.6, -1.25), (-4.3, -1.35)]; wew = polygon2mask(ks, np.c_[(np.array(wie)[:, 0]-oo[0])/PX, (np.array(wie)[:, 1]-pp[0])/PX]) & ~juz
for L in W: a = L[0]; zn = np.sign(a[1]); c = a+np.array([-.16, -zn*.17]); q = np.hypot((O_-c[0])/.22, (P_-c[1])/.15); kom = np.abs(szum2(ks, .035, PX, rng)); maluj('zwój spiralny', (q < 1) & ~juz, np.where((kom < .45)[..., None], rgb('#D9A95C'), rgb('#EFDDAE')), .05*sz[0])
wl = np.sin(P_*70/(1+.10*np.clip(O_+4, 0, 9))+1.6*sz[3]); rdz = wew & (np.abs(P_) < .82-.10*np.clip(O_+3, 0, 6)); maluj('część ślimakowa nerwu przedsionkowo-ślimakowego', rdz, mies('#EFDDAA', '#DCC07E', .45+.4*wl+.15*sz[1]), .03*sz[0]); jam = np.abs(sz[2])+.5*np.abs(sz[1]); maluj('wrzecionko', wew, mies('#EADCC0', '#D8C39C', .4+.3*sz[2])*np.where(jam < .34, .72, 1.)[..., None], .03*sz[0])
# ——— kość torebki błędnikowej: zbita, z drobnymi naczyniami ———
kosc = (lum < 1.25+.18*sz[4]) & ~juz | (wew & ~juz); naczk = (szum2(ks, .05, PX, rng) > 2.3); maluj('ślimak', kosc, mies('#F1E7D0', '#E2D2B2', .35+.25*sz[3]+.12*sz[2]), .02*sz[0]); kol[kosc & naczk] = rgb('#B5705C'); kr = np.exp(-np.clip(lum, 0, 9)/.05)*(~jasno); kol *= (1-.10*kr*(czyje['ślimak']))[..., None]
juz = nd.binary_opening(juz, iterations=3); d = edt(juz)*PX; kol *= (1-.22*np.exp(-d/.03))[..., None]; j = edt(~juz, return_distances=False, return_indices=True); kol = kol[tuple(j)]
N = {'kanał spiralny ślimaka': 'ślimak', 'narząd spiralny': 'narząd spiralny'}; Mk = {}
for k, m in czyje.items(): Mk[N.get(k, k)] = (Mk.get(N.get(k, k), np.zeros(ks, bool)) | m) & juz
b = io.BytesIO(); Image.fromarray((np.clip(kol, 0, 1)*255+.5).astype('u1')).save(b, 'WEBP', quality=93, method=6); np.savez_compressed(Path(__file__).resolve().parents[1]/'bryly/slimak_przekroj.npz', zdj=np.frombuffer(b.getvalue(), 'u1'), p0=BAS+e_o*oo[0]+e_p*pp[0], u=e_o, v=e_p, px=PX, nazwy=np.array(list(Mk)), ks=ks, **{f'm{i}': np.packbits(m) for i, m in enumerate(Mk.values())}); print({k: round(float(m.sum()*PX*PX), 2) for k, m in Mk.items()})
im = np.where(juz[..., None], kol, .85); Image.fromarray((np.clip(im, 0, 1).transpose(1, 0, 2)[::-1]*255).astype('u1')).save(ROB/'sek3.png')
