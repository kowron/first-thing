"""Powieki lewego oka warstwami: skóra z rzęsami i brwią, mięsień okrężny, tarczki z gruczołami, więzadła, przegroda, spojówka, gałka; narząd łzowy; brzeg oczodołu → ../bryly/powieki.npz. Ok. 3 min."""
from uklad import *; from scipy.spatial import cKDTree
ROB = Path('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zm'); ROB.mkdir(parents=True, exist_ok=True); K = .25; S = Siec((-23.5, 30), (-22, 30), (-6, 37), K); P = S.punkty(); ks = S.ks; U, V = np.meshgrid(S.o[0], S.o[1], indexing='ij'); rng = np.random.default_rng(3); B = {}
W = skora_w(U, V); G = np.gradient(nd.gaussian_filter(W, 1.2), K); g = np.sqrt(1+G[0]**2+G[1]**2)[..., None]; w3 = P[:, 2].reshape(ks); dw = (w3-W[..., None])/g; ro = np.linalg.norm(P, axis=1).reshape(ks); sz = np.broadcast_to(szpara(U, V)[..., None], ks).astype('f4'); pr = np.broadcast_to(wycinek(U, V)[..., None], ks).astype('f4')
gora = np.broadcast_to((V > np.interp(U.ravel(), [-14.2, 12.7], [-.9, .7]).reshape(U.shape))[..., None], ks); u3, v3 = np.broadcast_to(U[..., None], ks), np.broadcast_to(V[..., None], ks)
szum = lambda mm, z=1: (lambda q: q/q.std())(nd.zoom(nd.gaussian_filter(rng.normal(size=tuple(n//3+2 for n in ks)), mm/K/3), 3, order=1)[:ks[0], :ks[1], :ks[2]]).astype('f4')
# ——— powieka jako całość: od skóry po powierzchnię przy gałce, z obłym brzegiem ———
cala = smax(smax(dw, RG+.18-ro, .35), .15-sz, .9).astype('f4'); E = np.maximum(-cala, 0)                                    # E – głębokość pod powierzchnią (w przybliżeniu)
dskora = -dw; GR = .72+.55*np.clip((np.abs(sz)-9)/8, 0, 1)
def daj(id, d, ile, zasieg=6., moc=1., zasl=None, w=None, ao=None, **kw):
    v, t, n = S.siatka(d, ile=ile, **kw); b = dict(v=v, t=t, n=n); b['a'] = cien(v, n, [(v, t)]+(zasl or []), zasieg, 48, moc, od=.04) if ao is None else np.full(len(v), ao); b['w'] = np.zeros(len(v)) if w is None else np.clip(w(v, n), 0, 1); B[id] = b; return b
nadS = lambda F, v: S.nad(F, v)
# skóra: do szarej linii na brzegu powieki; z tyłu – jej spód
skora = smax(smax(smax(cala, dskora-GR, .15), pr, .2), 14.9-ro-6*np.clip(np.abs(sz)-1.4, 0, 1), .25); b_ = smax(smax(smax(cala, ro-15.0-6*np.clip(np.abs(sz)-1.4, 0, 1), .12), RG+.42-ro, .1), sz-1.7, .3)                      # tylna połowa wolnego brzegu, od szarej linii do spojówki
czerw = lambda v, n: .62*np.exp(-np.clip(nadS(sz, v), 0, 9)/1.1)+.16*np.exp(-np.hypot(v[:, 0]+13, v[:, 1]+2)/5)+.10*nadS(szum(1.6), v)+.10
b = daj('skora', skora, 52000, 5, .62, w=czerw)
b = daj('brzeg', b_, 9000, 3, .8, zasl=[(b['v'], b['t'])]); vv = b['v']; us_ = np.round((vv[:, 0]+10.6)/.72)*.72-10.6; yb = np.where(vv[:, 1] > np.interp(vv[:, 0], [-14.2, 12.7], [-.9, .7]), np.interp(us_, KG[:, 0], KG[:, 1]), np.interp(us_, KD[:, 0], KD[:, 1])); b['w'] = np.clip(.15+.85*np.exp(-(np.hypot(vv[:, 0]-us_, np.linalg.norm(vv, axis=1)-RG-1.15)/.13)**2)*(np.abs(vv[:, 1]-yb) < .5)*(np.abs(vv[:, 0]) < 10.3), 0, 1)
# tkanka podskórna: gruba od brwi i policzka, na powiekach prawie jej nie ma
tk_ = np.clip((np.abs(sz)-10)/6, 0, 1); gl = GR+.02+(3.4+.45*szum(1.1)+.3*szum(2.4))*tk_-.25*(1-tk_); tl = smax(smax(GR+.03-dskora, dskora-gl, .3), pr+.15+.2*np.abs(szum(.9)), .25); daj('podskorna', tl, 15000, 4, .8)
# ——— mięsień okrężny: pęczki wokół szpary; część powiekowa cienka, oczodołowa grubsza ———
gm = .55+.75*np.clip((np.abs(sz)-7)/6, 0, 1); pod = GR+.05+np.clip((np.abs(sz)-10)/6, 0, 1)*2.6; pecz = .11*np.sin(np.abs(sz)*6.6+1.4*np.sin(u3*.35+v3*.2)+1.1*szum(2.5)); mo = smax(smax(np.abs(dskora-pod-gm*.5)-gm*.5-pecz*np.clip(gm, 0, 1), .55-np.abs(sz)-9*(sz < 0), .4), pr+.9, .3); mo = smax(mo, RG+1.9-ro, .2)
b = daj('okrezny', mo, 40000, 3, .9); vv = b['v']; b['w'] = np.mod((np.abs(nadS(sz, vv))+.35*np.sin(vv[:, 0]*.35+vv[:, 1]*.2))/26, 1)*.98; b['czesc'] = nadS(sz, vv)
# ——— tarczki: półksiężyce na gałce, w środku gruczoły ———
def tarczka(L, wys, znak):
    """odległość w planie od obrysu tarczki: od brzegu powieki do łuku o największej wysokości wys"""
    x = np.linspace(-10, 11, 60); y0 = np.interp(x, L[:, 0], L[:, 1]); s = (x-x[0])/(x[-1]-x[0]); y1 = nad_brzegiem(x, L, znak, wys*np.sin(np.pi*np.clip(s, 0, 1))**.8, RG+1.1)[:, 1]; O = np.r_[np.c_[x, y0+znak*.55], np.c_[x, y1+znak*.55][::-1]]
    from skimage.draw import polygon2mask; H = .1; gx, gy = np.arange(-16, 16, H), np.arange(-14, 18, H); m = polygon2mask((len(gx), len(gy)), (O-[gx[0], gy[0]])/H); d = (nd.distance_transform_edt(~m)-nd.distance_transform_edt(m))*H; return nd.map_coordinates(nd.gaussian_filter(d, 1.5), np.stack([(U-gx[0])/H, (V-gy[0])/H]).reshape(2, -1), order=1, mode='nearest').reshape(U.shape)
R1, R2 = RG+.62, RG+1.62
for id, L, wys, znak, ile in (('gorna', KG, 9.4, 1, 34), ('dolna', KD, 4.7, -1, 24)):
    o = np.broadcast_to(tarczka(L, wys, znak)[..., None], ks); x = np.linspace(-10.6, 11, ile+1); y0 = np.interp(u3, L[:, 0], L[:, 1])+znak*.55; s = np.clip((u3+10)/21, 0, 1); hh = np.abs(nad_brzegiem(u3, L, znak, wys*np.sin(np.pi*s)**.8, RG+1.1)[..., 1]-y0); kr = (u3+10.6)/(21.6/ile); f = np.abs(kr-np.round(kr)); st = np.abs(v3-y0)/np.maximum(hh, .1); gr = np.where((st > .04) & (st < .9), .5-.5*np.cos(np.pi*np.clip(f/.42, 0, 1)), 1.)          # rowki między gruczołami
    d = smax(smax(ro-R2-.10*(1-gr), R1-ro, .25), o, .4); b = daj('tarczka-'+id, d, 15000, 4, .8); v = b['v']; k_ = (v[:, 0]+10.6)/(21.6/ile); ff = np.abs(k_-np.round(k_)); yy = np.interp(v[:, 0], L[:, 0], L[:, 1])+znak*.55; h_ = np.abs(nad_brzegiem(v[:, 0], L, znak, wys*np.sin(np.pi*np.clip((v[:, 0]+10)/21, 0, 1))**.8, RG+1.1)[:, 1]-yy); s_ = np.abs(v[:, 1]-yy)/np.maximum(h_, .1); jag = .5+.5*np.sin(s_*h_*5.2+k_*2.1)
    b['w'] = np.clip(np.where((s_ > .03) & (s_ < .92), np.clip(1.15-ff/(.20+.13*jag), 0, 1), 0), 0, 1)*(np.linalg.norm(v, axis=1) > R2-.35)*.85
# ——— spojówka: powiek, sklepienia i gałki ———
al = np.degrees(np.arctan2(np.hypot(P[:, 0], P[:, 1]), P[:, 2])).reshape(ks); SG, SD = 76., 62.; skl = np.where(gora, SG, SD)-9*np.clip(np.abs(u3)/14, 0, 1)**2; sp = smax(smax(ro-RG-.52, RG+.2-ro, .1), smax(.35-sz, (al-skl)*.23, .3), .15)
sp = smax(sp, np.abs(u3)-11.9, .5)
naczynka = lambda v, n: np.clip(.38+.30*(np.abs(nadS(szum(.8), v)) < .16)+.12*nadS(szum(2.), v), 0, 1)
daj('spojowka-powiek', sp, 15000, 5, .9, w=naczynka); fo = np.abs(np.hypot((ro-RG-.32)/1., (al-skl)*.23)-.48)-.14; fo = smax(smax(fo, (skl-al)*.23-.05, .1), np.abs(u3)-11.9, .5); daj('sklepienie', fo, 9000, 3, .7, w=naczynka)
# ——— kąt przyśrodkowy: mięsko, fałd półksiężycowaty, brodawki i punkty łzowe ———
def elips(s0, r, sm=0.): q = np.linalg.norm((P-s0)/r, axis=1).reshape(ks); return (q-1)*min(r)
mi = smin(elips([-11.7, -.75, 7.2], [1.9, 1.45, 1.75]), elips([-12.7, -.9, 8.0], [1.1, .85, 1.0]), .5)+.10*szum(.45)+.05*szum(.3); daj('miesko', mi, 5000, 3, 1., zasl=[(B['skora']['v'], B['skora']['t'])], w=lambda v, n: .45+.3*nadS(szum(.6), v))
luk = linia([(-9.2, 3.0, 8.9, .25), (-9.9, 1.6, 8.45, .55), (-10.1, -.4, 8.35, .7), (-9.7, -2.2, 8.65, .55), (-8.9, -3.6, 9.2, .25)], .2); dd, ii = cKDTree(luk[:, :3]*[1, 1, 1.]).query(P, workers=-1); fa = (dd-luk[ii, 3]).reshape(ks); fa = smin(fa, smax(ro-RG-.34, np.maximum(np.hypot(u3+12.6, v3+.4)-2.9, 5.6-w3), .3), .5); fa = smax(fa, RG-.2-ro, .1); daj('fald', fa, 5000, 2.5, .9, zasl=[(B['miesko']['v'], B['miesko']['t'])], w=naczynka)
PG, PD = np.array([-9.35, 2.9]), np.array([-8.75, -3.55]); pkt = lambda q, dz: np.array([*q, float(skora_w(np.array([q[0]]), np.array([q[1]]))[0])+dz]); PUNKTY = {}
for id, q, zn in (('g', PG, 1), ('d', PD, -1)):
    w0 = float(W0(np.array([q[0]]), np.array([q[1]]))[0]); c = np.array([q[0], q[1]-zn*.05, w0-1.25]); PUNKTY[id] = c; os_ = np.array([-.10, -zn*.80, .45]); os_ /= np.linalg.norm(os_); a1 = np.cross(os_, [1., 0, 0]); a1 /= np.linalg.norm(a1); a2 = np.cross(os_, a1)                                   # stożek z otworkiem na szczycie, zwrócony ku jeziorku
    pf = np.array([(-.35, 1.0), (.0, .86), (.22, .66), (.40, .50), (.50, .38), (.52, .28), (.47, .20), (.30, .16), (-.05, .15)]); f_ = np.linspace(0, 2*np.pi, 28, endpoint=False); v = np.concatenate([c+os_*h+np.outer(np.cos(f_), a1)*r+np.outer(np.sin(f_), a2)*r for h, r in pf]); t = np.array([x for i in range(len(pf)-1) for k in range(28) for x in ((i*28+k, i*28+(k+1) % 28, (i+1)*28+k), (i*28+(k+1) % 28, (i+1)*28+(k+1) % 28, (i+1)*28+k))]); n = normalne(v, t); s_ = np.sign(((v[:28]-c)*n[:28]).sum()); n *= s_; r_ = np.repeat(pf[:, 1], 28); B['brodawka-'+id] = dict(v=v, t=zwrot(v, t, n), n=n, a=np.where(r_ < .22, .12, 1.), w=np.where(r_ < .3, .9, .3))
# ——— narząd łzowy ———
def rurka(id, L, krok=.35, boki=14, **kw): q = linia(L, krok); v, t, n = rura(q[:, :3], q[:, 3] if q.shape[1] == 4 else q[:, 3:5], boki); B[id] = dict(v=v, t=t, n=n, a=np.full(len(v), .95), w=np.zeros(len(v)), **kw)
SAC = [(-15.0, 2.6, 8.4, .5, .4), (-15.1, 1.6, 8.5, 1.7, 1.2), (-15.2, -1.5, 8.7, 2.35, 1.5), (-15.2, -5, 8.6, 2.4, 1.55), (-15.1, -8.4, 8.0, 2.0, 1.45), (-15.2, -10.4, 7.6, 1.5, 1.25)]
PRZ = [(-15.2, -10.2, 7.6, 1.5, 1.3), (-15.4, -13, 7.0, 1.45, 1.3), (-15.8, -17, 5.9, 1.45, 1.35), (-15.9, -21.5, 4.2, 1.5, 1.4), (-15.3, -25.2, 2.8, 1.7, 1.5), (-14.9, -28.0, 1.7, 2.1, 1.2)]
rurka('woreczek', SAC, .3, 26); rurka('przewod-nosowo-lzowy', PRZ, .4, 22)
KANG = [(*PUNKTY['g'], .18), (PUNKTY['g'][0]-.15, PUNKTY['g'][1]+1.0, PUNKTY['g'][2]-.55, .30), (PUNKTY['g'][0]-.55, PUNKTY['g'][1]+1.75, PUNKTY['g'][2]-.9, .62), (-11.2, 3.5, 9.6, .36), (-13.0, 1.6, 9.2, .33), (-14.3, .1, 8.9, .34)]; KAND = [(*PUNKTY['d'], .18), (PUNKTY['d'][0]-.1, PUNKTY['d'][1]-1.0, PUNKTY['d'][2]-.55, .30), (PUNKTY['d'][0]-.5, PUNKTY['d'][1]-1.7, PUNKTY['d'][2]-.9, .62), (-10.8, -4.3, 9.6, .36), (-12.8, -2.5, 9.2, .33), (-14.3, -.7, 8.9, .34)]
for id, L in (('g', KANG), ('d', KAND)): rurka('kanalik-'+id, L, .2, 12)
gv, gt = obj('FJ1299'); gv = lok(gv); import trimesh, wspolne_siec as WS; m = trimesh.Trimesh(gv, gt[:, ::-1] if trimesh.Trimesh(gv, gt).volume < 0 else gt, process=True); mk = WS.wypelnij(S, m); dg = nd.gaussian_filter((nd.distance_transform_edt(~mk)-nd.distance_transform_edt(mk)).astype('f4')*K, 1.2); pk = rng.uniform(m.bounds[0]-1, m.bounds[1]+1, (330, 3)); q, _ = cKDTree(pk).query(P[(np.abs(dg) < 2.5).ravel()], k=2); zr = np.zeros(ks, 'f4'); zr[np.abs(dg) < 2.5] = np.exp(-((q[:, 1]-q[:, 0])/.32)**2); dg = dg+.42*zr-.25; roz = ro-RG-2.5-.12*(v3-8)
for id, d in (('gruczol-oczodolowa', smax(dg, .35-roz, .4)), ('gruczol-powiekowa', smax(dg-.2, roz+.05, .4))): daj(id, d, 9000, 2.5, 1.1, w=lambda v, n: .5+.35*nadS(szum(.9), v))
zapisz = {}
for k, b in B.items(): zapisz['pow-'+k] = {**{q: x for q, x in b.items() if q in 'taw'}, 'v': cialo(b['v']), 'n': kier(b['n'])}
np.savez(ROB/'pow_pola.npz', cala=cala, skora=skora.astype('f4'), tl=tl.astype('f4'), mo=mo.astype('f4'), sp=sp.astype('f4'), fo=fo.astype('f4'), dw=dw.astype('f4'), ro=ro.astype('f4'), sz=sz, pr=pr, okr=B['okrezny']['czesc']); zapisz_tk('powieki', zapisz); [print(k, len(b['t'])) for k, b in B.items()]; np.savez(ROB/'pow_punkty.npz', **PUNKTY)
if __name__ == '__main__':
    sys.path.insert(0, str(ROB)); from ren import ren; KOL = {'skora': '#E5BFA9', 'podsk': '#EAD3A0', 'okre': '#B4574C', 'tarcz': '#E6DCC8', 'spoj': '#DDA296', 'skle': '#D58F82', 'tward': '#EFEAE2', 'rogo': '#8FA3AE', 'mies': '#C9776C', 'fald': '#D99A8E', 'brod': '#E0A998', 'wor': '#8FB3C4', 'przew': '#86A9BC', 'kana': '#9CC0CF', 'grucz': '#D9A58C'}; kol = lambda q: next((x for y, x in KOL.items() if q.startswith(y)), '#ccc')
    L = lambda *a: [(b['v'][:, [0, 2, 1]]*[1, -1, 1], zwrot(b['v'], b['t'], b['n']), kol(q)) for q, b in B.items() if q.startswith(a)]
    ren(ROB/'p0.png', L('skora', 'podsk', 'tward', 'rogo', 'mies', 'fald', 'brod', 'spoj'), -12, 6, (2, -10, 2), 58, ao=16); ren(ROB/'p1.png', L('okre', 'tward', 'rogo', 'mies', 'fald', 'grucz', 'spoj'), -12, 6, (2, -10, 2), 58, ao=16); ren(ROB/'p2.png', L('tarcz', 'tward', 'rogo', 'spoj', 'skle', 'mies', 'fald', 'brod', 'wor', 'przew', 'kana', 'grucz'), -20, 8, (0, -8, 0), 52, ao=16); ren(ROB/'p3.png', L('skora', 'tward', 'rogo', 'mies', 'fald', 'brod', 'spoj'), -20, 4, (-10, -10, -.5), 16, ao=24)
