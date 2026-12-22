# Brzuszek: żołądek po Wigilii. Okienko w ścianie, w środku dokładnie 12 potraw; wokół reszta układu pokarmowego.
from pioro import *
import kropki
defs, o = [], []
E = .55
def pl(t, step=.7): return poly(t, step)
def cl(P_): return line(spline(P_, closed=False), .7)
RIM = '#04180f'

# ---------- kształty narządów ----------
STO = pl('178,64* 170,84 162,106 156,128 148,148 134,161 118,167 105,168* 101,178 101,190* 112,199 130,213 158,227 196,234 236,225 270,199 291,161 297,117 287,75 264,45 233,35 206,43 194,60*')
ESO = [(181, -330), (181, -160), (181, -40), (180, 20), (182, 44), (187, 70)]
LIV = pl('11,112 15,78 34,49 72,30 118,25 158,31 190,44* 194,52 183,66 170,86 157,104 144,113.5* 134,121 118,137 99,155 77,172 54,183 33,182 18,163 11,138')
GAL = pl('86,150 97,146 108,152 111,166 107,181 97,188 87,182 82,168')
SPL = pl('286,84 300,92 311,112 312,138 303,158 290,166 284,150 284,110')

def tube(P_, w, N=0, dep=.17, ph=0):
    """cewa; N – liczba wypukleń (haustra)"""
    L = resample(cl(P_), max(60, N*14 if N else 90)); n = len(L); T = np.linspace(0, 1, n); Nn = normals(L)
    W_ = np.array([(w(t) if callable(w) else w) for t in T])/2
    if N: W1 = W_*(1-dep*(1-np.abs(np.sin(np.pi*(T*N+ph)))**.6)); W2 = W_*(1-dep*(1-np.abs(np.sin(np.pi*(T*N+ph+.12)))**.6))
    else: W1 = W2 = W_
    a = L+Nn*W1[:, None]; b = L-Nn*W2[:, None]
    g = unary_union([Polygon([a[i], a[i+1], b[i+1], b[i]]).buffer(.03) for i in range(n-1)])
    for q, r in ((L[0], W_[0]*.97), (L[-1], W_[-1]*.97)): g = g.union(Point(q).buffer(r, 12))
    return g.buffer(.6).buffer(-.6), L, Nn, W_, T

COL = [(54, 328), (47, 304), (44, 276), (43, 248), (47, 226), (62, 222), (82, 236), (112, 252), (150, 261), (196, 263), (236, 254), (266, 236), (287, 212), (303, 206), (309, 222), (307, 252), (303, 284), (294, 314), (274, 333), (248, 332), (226, 326), (206, 331), (190, 345), (184, 368)]
colG, cL, cN, cW, cT = tube(COL, lambda t: 27-5*sm(.62, 1, t), 33, .2)
cec = pl('42,318 40,334 48,346 62,345 70,333 68,318')
colG = colG.union(cec).buffer(.8).buffer(-.8)
APP = [(58, 343), (62, 353), (73, 356), (84, 350), (92, 352)]
DUO = [(106, 179), (92, 176), (78, 181), (70, 196), (68, 216), (74, 234), (90, 243), (116, 244), (142, 240)]
PAN = pl('84,190 94,188 104,193 116,206 130,216 140,228 128,236 108,236 92,235 82,226 79,208')
# jelito cienkie: wężownica w trzech piętrach i kilka pętli z przodu
# jelito cienkie: rzędy falują równolegle (ta sama faza), więc leżą jeden na drugim jak pętle na krezce
wv = lambda x, y, a=4.6: y+a*math.sin(2*math.pi*(x-70)/54)+1.6*math.sin(x*.21+y)
def row(x0, x1, y, a=4.6, st=9): return [(x, wv(x, y, a)) for x in np.arange(x0, x1, st if x1 > x0 else -st)]
SI = [[(214, 262)]+row(232, 92, 279)+[(80, 281), (74.5, 289), (82, 297)],
      [(74, 288), (80, 296)]+row(94, 256, 298)+[(268, 300), (274, 309), (266, 318)],
      [(274, 306), (268, 316)]+row(256, 98, 317.5)+[(86, 318), (74, 314), (60, 312)]]
SJ_ = [[(100, 322), (90, 330), (94, 340)]+row(106, 200, 337.5, 3.6)]
MEZ = pl('96,276 160,270 232,270 268,290 270,320 236,334 180,346 110,344 88,326 80,298')
defs += [rad('brS', 0, 0, 1, [(0, '#fbffd8'), (.3, '#e2f98f'), (.62, '#b9e055'), (.86, '#86b638'), (1, '#5d8a2a')], tf='matrix(150 0 0 160 200 78)'),
         rad('brL', 0, 0, 1, [(0, '#7fd39a'), (.4, '#3f9d68'), (.78, '#1f6e47'), (1, '#114a31')], tf='matrix(170 0 0 150 70 62)'),
         lin('brC', 30, 210, 300, 350, [(0, '#fbffe2'), (.45, '#e9f6bb'), (.8, '#c3d98a'), (1, '#93b062')]),
         lin('brI', 60, 270, 280, 345, [(0, '#cdf07c'), (.5, '#a7d556'), (1, '#6fa339')]),
         lin('brE', 170, 0, 194, 0, [(0, '#e9fbb2'), (.4, '#c3e66f'), (1, '#6f9a35')]),
         lin('brG', 84, 148, 110, 188, [(0, '#f6f28b'), (.5, '#d5cf4b'), (1, '#8c9126')]),
         lin('brP', 80, 188, 138, 236, [(0, '#fff3b8'), (1, '#cda95a')])]
SHD = 'opacity=".45"'
allg = unary_union([STO, LIV, colG, tube(ESO, 15)[0]])
o.append(el(dgeom(affinity.translate(allg, 5, 8), 1.2), '#031109', SHD))
R_ = lambda id, g, fill, sh, **k: relief(id, dgeom(g, k.pop('e', E), k.pop('c', 62)), fill, k.pop('v', (-.62, -.78)), sh, k.pop('rim', RIM), k.pop('hi', '#fff'), defs=defs, **k)
o.append(R_('brSp', SPL, '#7c5a86', '#4d3560', s=4, st=9, hw=1.2, hop=.4))
# jelito cienkie
def plicae(P_, w, step=9):
    L = resample(cl(P_), 400); Nn = normals(L); D = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))]; d = []
    for q in np.arange(6, D[-1]-4, step):
        i = int(np.searchsorted(D, q)); p, n_ = L[i], Nn[i]*(1 if Nn[i][1] > 0 or (abs(Nn[i][1]) < .2 and Nn[i][0] > 0) else -1); t_ = np.array([-n_[1], n_[0]])
        a = p+n_*w*.44; b = p+n_*w*.02; c_ = p+n_*w*.26+t_*2.4; d.append(f'M{num(a[0])} {num(a[1])}Q{num(c_[0])} {num(c_[1])} {num(b[0])} {num(b[1])}')
    return f'<path d="{"".join(d)}" fill="none" stroke="#4f8229" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>'
o.append(el(dgeom(MEZ, 1), '#1d4a22'))
for q, P_ in enumerate(SJ_+SI): o.append(R_(f'brI{q}', tube(P_, 18.6)[0], 'url(#brI)', '#4f8229', s=4.4, st=8.5, hw=1.4, hop=.8, v=(-.3, -.95), stip='kC', post=plicae(P_, 18.6)))
# trzustka (głowa) i dwunastnica
def lumpy(g, amp, n, seed):
    c = np.array(resample(np.array(g.exterior.coords), 300)); N_ = normals(c); sg = 1 if ((np.array(g.centroid.coords[0])-c[50])@N_[50]) < 0 else -1; nz = noise1(seed, 30)
    return Polygon([tuple(c[k]+sg*N_[k]*amp*(abs(math.sin(math.pi*(n*k/299+.4*nz(k/299))))**.7-.4)) for k in range(299)]).buffer(0)
PAN = lumpy(PAN, 3.2, 17, 3)
o.append(R_('brPa', PAN, 'url(#brP)', '#a07a35', s=3, st=7, hw=1.1, hop=.7, post='<path d="M88 199q5-3 9 1t8 2M85 209q6-4 10 1t10 3 9 6M86 219q6-3 10 1t10 2 10 5 10 3M93 229q6-3 10 0t10 2 10 2M99 194q3 4 1 9M108 206q3 4 0 9M96 214q3 4 1 8M118 220q2 4-1 9M106 222q2 4 0 8" stroke="#a9803a" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".6"/>'))
defs.append(lin('brDu', 60, 170, 130, 250, [(0, '#eefba4'), (.5, '#c2e562'), (1, '#8fbe45')]))
o.append(R_('brD', tube(DUO, lambda t: 19-2*t)[0], 'url(#brDu)', '#5d8a2a', s=4, st=8, hw=1.5, hop=.85))
# okrężnica
o.append(R_('brW', tube(APP, lambda t: 8.5-2.5*t)[0], 'url(#brC)', '#7f9a50', s=2, st=4, hw=.9, hop=.8))
fold, hf = [], []
N = 33
for k in range(1, N):
    i = int(k/N*(len(cL)-1)); p, n_, w = cL[i], cN[i], cW[i]; t_ = cL[min(i+1, len(cL)-1)]-cL[i-1]; t_ = t_/np.linalg.norm(t_)
    for sd, ln in ((1, .95), (-1, .55)):
        a = p+n_*w*sd; b = p+n_*w*sd*(1-ln)+t_*1.6; c = p+n_*w*sd*(1-ln*.5)+t_*2.6
        fold.append(f'M{num(a[0])} {num(a[1])}Q{num(c[0])} {num(c[1])} {num(b[0])} {num(b[1])}')
tae = [tuple(p) for p in cL-cN*(cW*.22)[:, None]]
post = f'<path d="{"".join(fold)}" fill="none" stroke="#6f8c44" stroke-width="1.7" stroke-linecap="round" opacity=".8"/><path d="{dl(tae, .6)}" fill="none" stroke="#8fac5c" stroke-width="3.6" opacity=".55"/><path d="{dl(tae, .6)}" fill="none" stroke="#fdffee" stroke-width="2.2"/>'
o.append(R_('brK', colG, 'url(#brC)', '#83a052', s=3.6, st=8, hw=1.5, hop=.95, post=post, e=.6))
# przełyk i żołądek
o.append(R_('brO', tube(ESO, lambda t: 15+5*sm(.84, 1, t))[0], 'url(#brE)', '#5d8a2a', s=3, st=7, hw=1.2, hop=.7, v=(-.95, -.3), post='<path d="M176 6V52M181 4V58" stroke="#5d8a2a" stroke-width="1" opacity=".5"/>'))
o.append(el(dgeom(affinity.translate(STO, 2.5, 6), .9), '#031109', 'opacity=".4"'))
o.append(R_('brZ', STO, 'url(#brS)', '#54812a', s=6, st=15, hw=2, hop=.85))

# ---------- okienko ----------
CAV = STO.buffer(-12.5).buffer(-5).buffer(5)
if isinstance(CAV, MultiPolygon): CAV = max(CAV.geoms, key=lambda g: g.area)
CAV = CAV.difference(box(80, 100, 122, 240)).buffer(-6).buffer(6)
def wavy(g, amp, n, seed):
    c = np.array(resample(np.array(g.exterior.coords), 260)); N_ = normals(c); nz = noise1(seed, 17)
    return Polygon([tuple(c[i]+N_[i]*amp*(math.sin(2*math.pi*n*i/260)+.6*nz(i/260))) for i in range(259)]).buffer(0)
RUG = wavy(CAV, 1.5, 21, 3)
defs += [rad('brW1', 0, 0, 1, [(0, '#fff8d2'), (.35, '#ffe590'), (.7, '#f7bd4d'), (1, '#c9772a')], tf='matrix(98 0 0 98 218 122)'),
         lin('brB', 0, 186, 0, 226, [(0, '#e0274f'), (.3, '#b3123c'), (1, '#6b0626')])]
o.append(el(dgeom(CAV.buffer(3.4), .7), '#f4ffc4')); o.append(el(dgeom(affinity.translate(CAV.buffer(1.7), -.5, -1.4), .7), '#5d8a2a'))
defs.append(f'<path id="brV" d="{dgeom(RUG, .5)}"/><clipPath id="brVc"><use href="#brV"/></clipPath>')
o.append('<use href="#brV" fill="url(#brW1)"/>')

# ---------- potrawy (rysowane wokół 0,0) ----------
f = {}
DZ = 'M0-17.5C9-18.5 17-12 17-3.500 17 4 14 10.500 9.500 14.500 6.500 17 3.800 14.500 4.600 10.500 5.200 7 3.400 4.600 0 4.600-3.400 4.600-5.200 7-4.600 10.500-3.800 14.500-6.500 17-9.500 14.500-14 10.500-17 4-17-3.500-17-12-9-18.500 0-17.500z'
DZI = 'M0-14.800C7.500-15.600 14.200-10.300 14.200-3 14.200 3.200 11.900 8.600 8.600 11.800 7.200 12.600 7 11.600 7.300 9.800 7.900 5 4.800 1.900 0 1.900-4.800 1.900-7.900 5-7.300 9.800-7 11.600-7.200 12.600-8.600 11.800-11.900 8.600-14.200 3.200-14.200-3-14.200-10.300-7.500-15.600 0-14.800z'
def dzwonko(x, y, a, s=1):   # jedno dzwonko; kręg z wyrostkami zamiast krążka z kropką (dwa krążki wyglądały jak oczy)
    return (f'<g transform="translate({x} {y})rotate({a})scale({s})"><path d="{DZ}" fill="#5e2a07" transform="translate(.8 4.200)"/><path d="{DZ}" fill="#a9581a"/><path d="{DZI}" fill="#eeb45f"/>'
      '<path d="M0-13.500C6.500-14.200 12.600-9.400 12.700-3 12.700-7 7.500-10.600 1-10.600-6-10.600-11.500-7-12.700-2-13-9-6.700-14.200 0-13.500z" fill="#fbe0a2"/>'
      '<path d="M-2.800-14C-5.400-11-6.400-7-5.600-3.600M2.800-14C5.400-11 6.400-7 5.600-3.600M-6.800-12.600C-9.600-9-10.200-4-9-.8M6.800-12.600C9.600-9 10.200-4 9-.8M-11-8.600C-12.800-4.500-12.400.5-10.400 4.600M11-8.600C12.800-4.500 12.400.5 10.400 4.600M-12.400 2C-11.600 5.500-10.400 8-8.800 10M12.400 2C11.600 5.500 10.400 8 8.800 10" fill="none" stroke="#c0752a" stroke-width="1" stroke-linecap="round" opacity=".8"/>'
      '<path d="M0-12.600V-1.400M0-2.400C-3.400-2.400-6.200-.6-8 2.600M0-2.400C3.400-2.400 6.200-.6 8 2.600" fill="none" stroke="#b87434" stroke-width="2.600" stroke-linecap="round" opacity=".55"/><path d="M0-12.600V-1.400M0-2.400C-3.400-2.400-6.200-.6-8 2.600M0-2.400C3.400-2.400 6.200-.6 8 2.600" fill="none" stroke="#fffaf0" stroke-width="1.500" stroke-linecap="round"/><path d="M-2.300-4.300C-1-3.500 1-3.500 2.300-4.300 1.700-3 1.700-1.800 2.300-.6 1-1.300-1-1.300-2.300-.6-1.700-1.800-1.700-3-2.300-4.300z" fill="#fffaf0" stroke="#b87434" stroke-width=".7" stroke-linejoin="round"/>'
      '<path d="M-13.500-10.500C-10.500-15-5-17-1-16.400" fill="none" stroke="#ffe2a6" stroke-width="1.500" stroke-linecap="round" opacity=".8"/></g>')
f['karp'] = ('<ellipse cx="0" cy="5.500" rx="44" ry="19.500" fill="#8e9cc0"/><ellipse cx="0" cy="3" rx="44" ry="19.500" fill="#f7faff"/><ellipse cx="0" cy="3" rx="40.500" ry="16.900" fill="none" stroke="#5f82bd" stroke-width="1.300"/><ellipse cx="0" cy="3.600" rx="35" ry="13.600" fill="#d3def1"/><ellipse cx="0" cy="4.600" rx="35" ry="12.800" fill="#eef3fc"/>'
  '<path d="M-22 3Q-28 1-33 3M-26 2q-3-3-7-3M-24 5q-5 1-8 5M-27 7q-4-1-6 1" fill="none" stroke="#6f9636" stroke-width="1.900" stroke-linecap="round"/>'
  '<g transform="translate(24 7)rotate(-14)"><circle r="8.200" cy="1.600" fill="#b98a18" opacity=".6"/><circle r="8.200" fill="#e8b92a"/><circle r="6.800" fill="#fff3b0"/><path d="M0 0V-5.800M0 0l5-2.900M0 0l5 2.900M0 0V5.800M0 0l-5 2.900M0 0l-5-2.900" stroke="#efc53c" stroke-width="1.300"/></g>'
  +dzwonko(-3, -4, -7, 1.3))
f['pierog'] = ('<path d="M-17 5C-17-7-9-13 1-13 11-13 18-6 17 5 12 9-11 9-17 5z" fill="#fbe7bb"/><path d="M-17 5C-12 9 12 9 17 5 17 2 16-1 15-3 6 3-8 3-16-2-17 0-17 3-17 5z" fill="#e2b874"/>'
  '<path d="M-17 4q-3-4 0-7-1-4 3-6 1-4 5-4 2-3 6-1 4-2 7 1 5 0 6 4 4 2 3 6 3 4 0 7" fill="none" stroke="#d29b52" stroke-width="2.6" stroke-linejoin="round"/><path d="M-10-4Q-3-9 6-7" stroke="#fffbec" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-7 1.500l2.600-2.200M-1.500 3.600l3 .4M2.500-3l1.600-2.400M7.500 2.500l2.600-1" stroke="#b26a28" stroke-width="1.500" stroke-linecap="round"/><path d="M-2-1.500h.1M5 .5h.1" stroke="#fff3d0" stroke-width="2" stroke-linecap="round"/>')
f['makowiec'] = ('<path d="M-16 1C-16-9-8-14 1-14 11-14 17-7 17 2 16 10 9 14 0 14-10 14-16 9-16 1z" fill="#a85a22"/><path d="M-13.500 1C-13.500-7-7-11.500 1-11.500 9-11.500 14.500-6 14.500 2 13.500 9 8 12 0 12-8 12-13.500 8-13.500 1z" fill="#ffe7b4"/>'
  '<path d="M1 1.500C3-.5 5 2 3 4.500 0 7.500-5 5-5 0-5-5 1-7.500 6-5.500 11-3 11 4 7 8 1 12-8 9-10 2-11-3-8-8-3-9" fill="none" stroke="#2d2338" stroke-width="3.3" stroke-linecap="round"/><path d="M-14-6C-10-14-1-16 7-13 13-11 16-6 16-3 13-5 12-1 9-3 7-7 4-4 1-6-2-9-4-5-7-6-10-7-11-2-14-6z" fill="#fff"/>')
f['piernik'] = ('<path d="M0 14C-10 7-16 1-16-6-16-12-9-15-4-12-2-11-1-9 0-7 1-9 2-11 4-12 9-15 16-12 16-6 16 1 10 7 0 14z" fill="#8a431a"/><path d="M0 12C-9 5.500-14 0-14-6-14-10-8-13-4-10.500-2-9 0-7 0-5 0-7 2-9 4-10.500 8-13 14-10 14-6 14 0 9 5.500 0 12z" fill="#b8662c"/>'
  '<path d="M0 8.500C-7 3-10.500-1-10.500-5.500-10-8.500-6-9.500-3-7.500-1-6 0-3.500 0-2 0-3.500 1-6 3-7.500 6-9.500 10-8.500 10.500-5.500 10.500-1 7 3 0 8.500z" fill="none" stroke="#fffaf0" stroke-width="1.6" stroke-dasharray="1.800 1.700" stroke-linecap="round"/><path d="M0 4.500l-3.500-3.500 1.500-2 2 1.500 2-1.500 1.500 2z" fill="#e23b45"/>')
f['grzyb'] = ('<path d="M-5-1C-6 6-8 9-8 13-4 17 5 17 8 13 8 9 6 6 5-1z" fill="#ffefce"/><path d="M2 0C4 6 4 11 3 16 6 15.500 8 14 8 13 8 9 6 6 5-1z" fill="#d9b684"/><path d="M-17-1C-17-11-8-16 0-16 9-16 17-10 17-1 13 3-13 3-17-1z" fill="#8c4719"/><path d="M-17-1C-13 3 13 3 17-1 17-2 17-3 16.500-4.500 8 0-8 0-16.500-4.500-17-3-17-2-17-1z" fill="#5c2a0c"/><path d="M-11-7C-8-12-3-13 2-13" stroke="#e0a266" stroke-width="2.400" stroke-linecap="round" fill="none"/>')
f['sledz'] = ('<path d="M-14-4C-13-11-5-13 2-12 11-11 16-6 15 1 14 9 6 12-2 11-10 10-15 4-14-4z" fill="#5f7ea6"/><path d="M-11-4C-10-9-4-10 2-9 9-8 12.500-4 12 1 11 7 5 9-1 8-8 7-12 2-11-4z" fill="#dbe7f2"/><path d="M0 0C2-2 5 0 4 3 2 6-4 5-6 1-7-4-2-7 3-6 8-5 9-1 8 3" fill="none" stroke="#7d9abf" stroke-width="2.200" stroke-linecap="round"/>'
  '<path d="M-19 7L18-9" stroke="#8a5a22" stroke-width="1.700" stroke-linecap="round"/><ellipse cx="13" cy="9" rx="7" ry="4.500" fill="none" stroke="#f3e3f4" stroke-width="2.200"/><ellipse cx="13" cy="9" rx="7" ry="4.500" fill="none" stroke="#b07cb8" stroke-width=".7"/>')
f['golabek'] = ('<path d="M-20 2C-21-6-14-11-4-11 8-12 19-9 20-1 20 7 12 11 0 11-12 11-19 9-20 2z" fill="#a9cb63"/><path d="M-20 2C-19 9-12 11 0 11 12 11 20 7 20-1 14 5-10 7-20 2z" fill="#6f9636"/><path d="M-16-3C-6-1 6-4 17-3M-9-9C-8-4-9 4-12 9M4-10C7-4 6 4 3 10" fill="none" stroke="#e8f6b4" stroke-width="1.400" stroke-linecap="round"/><path d="M-13-8C-6-11 4-10 11-8 8-4 5-7 1-5-3-3-7-6-13-8z" fill="#c9502c"/>')
f['groch'] = ('<path d="M-14 4C-12-3-5-5 1-4 8-6 14-2 15 4 10 9-9 9-14 4z" fill="#e8edae"/><path d="M-12 3C-7-1-2 6 3 1 6-2 10 4 13 2M-9 6C-4 3 1 8 8 5" fill="none" stroke="#a9b558" stroke-width="1.500" stroke-linecap="round"/>'
  +''.join(f'<circle cx="{x}" cy="{y}" r="3.600" fill="#8fb52c"/><circle cx="{x-1}" cy="{y-1.2}" r="1.300" fill="#e6f7a0"/>' for x, y in ((-9, -3), (-1, -6), (7, -4), (-14, 1), (3, 1), (12, 0))))
f['kluski'] = ('<path d="M-17 3C-16-6-6-9 1-8 10-9 18-4 17 4 12 9-12 9-17 3z" fill="#e2b45f"/><path d="M-14 3C-13-5-1-8 5-4 10 0 2 6-4 3-8 0-2-5 5-3M-15 5C-7 9 4 5 13 6M-8-6C2-9 14-6 15 2M-12 0C-8 6 6 8 12 1" fill="none" stroke="#fff1cf" stroke-width="3" stroke-linecap="round"/>'
  '<path d="M-11-2h.1M-7 2h.1M-3-5h.1M1 1h.1M5-6h.1M8 0h.1M12 3h.1M-4 6h.1M4 5h.1M-13 4h.1M10-4h.1M0-2h.1" stroke="#2d2338" stroke-width="1.900" stroke-linecap="round"/>')
f['kompot'] = ('<path d="M-12 3C-14-5-7-10 0-9 7-8 9-2 7 4 4 10-9 10-12 3z" fill="#5a2a55"/><path d="M-8-5C-5-1-7 4-4 7M-1-8C1-3-1 2 2 6" stroke="#2f1230" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M-9-2C-8-5-5-7-2-7" stroke="#b782b0" stroke-width="1.700" stroke-linecap="round" fill="none"/>'
  '<circle cx="14" cy="1" r="9" fill="#e27a1c"/><circle cx="14" cy="1" r="7.300" fill="#ffd27a"/><path d="M14 1V-5M14 1l5.200-3M14 1l5.200 3M14 1V7M14 1L8.800 4M14 1L8.800-2" stroke="#f08a24" stroke-width="1.500"/>')
f['chleb'] = ('<path d="M-22 5C-23-8-11-15 1-15 14-15 23-7 22 5 20 13-20 13-22 5z" fill="#c4762e"/><path d="M-22 5C-20 13 20 13 22 5 22 3 22 1 21.500-1 12 7-12 7-21.500-1-22 1-22 3-22 5z" fill="#86430f"/><path d="M-12-5C-9-9-6-11-3-12M-3-3C0-7 3-9 7-10M6-1C9-4 12-6 15-6" stroke="#fbe3b0" stroke-width="3.300" stroke-linecap="round" fill="none"/><path d="M-17-2C-15-7-12-10-8-12" stroke="#f0b570" stroke-width="1.700" stroke-linecap="round" fill="none"/>')
f['uszko'] = ('<path d="M-9 2C-9-5-4-8 0-8 5-8 9-5 9 2 5 6-5 6-9 2z" fill="#ffeecb"/><path d="M-9 2C-13 1-13-4-9-4M9 2C13 1 13-4 9-4" fill="#ffeecb" stroke="#d9a866" stroke-width="1"/><path d="M-9 2C-5 6 5 6 9 2 5 3-5 3-9 2z" fill="#d9a866"/><path d="M-4-4Q0-6 3-4" stroke="#fff" stroke-width="1.500" fill="none" stroke-linecap="round"/>')
import re
f = {k: re.sub(r'(\.\d*?[1-9])0+(?=\D)|\.0+(?=\D)', lambda m_: m_.group(1) or '', v) for k, v in f.items()}
def put(k, x, y, a=0, s=1):
    t = f'translate({num(x)} {num(y)})' + (f'rotate({a})' if a else '') + (f'scale({num(s,2)})' if s != 1 else '')
    return f'<g transform="{t}">{f[k]}</g>'
# cień pod potrawą: ta sama sylwetka jest zbyt ciężka, wystarcza ciepła plama
def cs(x, y, rx, ry): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#a4520f" opacity=".2"/>'
FOOD_BACK = ''.join([cs(238, 74, 26, 8), put('chleb', 236, 62, -8), cs(196, 104, 16, 6), put('piernik', 195, 92, -14), cs(268, 109, 17, 6), put('makowiec', 268, 95, 12),
   put('kluski', 226, 95, -4, .92), cs(231, 142, 42, 8), put('karp', 229, 127, -5, .98), cs(271, 164, 15, 6), put('sledz', 270, 155, 8),
   cs(178, 171, 16, 6), put('grzyb', 176, 160, -16), cs(215, 171, 20, 6), put('golabek', 217, 160, 6), cs(251, 182, 17, 6), put('pierog', 256, 173, 14), put('pierog', 238, 184, -8, .96), put('kompot', 192, 184, -6), put('groch', 152, 186, -8)])
SOUP = pl('90,197 112,195 134,198 156,194 180,198 206,195 232,199 256,194 280,197* 300,240* 90,240*')
SOUPT = 'M112 195.500C120 194 128 198 134 198 142 198 148 194 156 194 165 194 172 198 180 198 190 198 197 195 206 195 216 195 223 199 232 199 242 199 248 194 256 194 264 194 272 196 280 197'.replace('.500', '.5')
FOOD = (f'<g clip-path="url(#brVc)">{FOOD_BACK}{el(dgeom(SOUP, .6), "url(#brB)", "opacity=\".94\"")}<path d="{SOUPT}" fill="none" stroke="#ff8aa0" stroke-width="1.7" opacity=".9"/>'
        f'{put("uszko", 166, 205, -6)}{put("uszko", 204, 212, 5)}{put("uszko", 240, 206, -4)}<path d="M178 215q8 3 14 0M216 222q8 2 13-1M146 208q5 3 10 1" stroke="#ff6d8c" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".7"/>'
        f'<use href="#brV" fill="none" stroke="#7a3208" stroke-width="7" opacity=".3"/></g>')
o.append(FOOD)
# fałdy błony śluzowej na brzegu okienka i połysk
c = np.array(resample(np.array(CAV.exterior.coords), 420)); N_ = normals(c); cen = np.array(CAV.centroid.coords[0]); sg = 1 if ((cen-c[100])@N_[100]) > 0 else -1
nz = noise1(5, 40); nb = 37
ins_ = [tuple(c[k]+sg*N_[k]*(2.2+3.6*abs(math.sin(math.pi*(nb*k/419+.35*nz(k/419))))**.7*(1+.35*nz(k/419*.5+.2)))) for k in range(419)]
FRL = CAV.buffer(.8).difference(Polygon(ins_).buffer(0))
o.append(el(dgeom(affinity.translate(FRL, .8, 2).intersection(CAV), .55), '#7a3208', 'opacity=".4"'))
o.append(R_('brFr', FRL, '#c5e86f', '#7fae38', s=1.3, st=2, hw=.8, hop=.9, stip=None, rim=None, e=.42))
# ---------- wątroba i pęcherzyk (z przodu) ----------
o.append(R_('brGa', GAL, 'url(#brG)', '#77791c', s=3, st=7, hw=1.3, hop=.8))
o.append(el(dgeom(affinity.translate(LIV, 2, 6), .9), '#031109', 'opacity=".4"'))
fal = [[(146, 113), (141, 92), (139, 68), (143, 44), (150, 31)]]
post = ('<path d="'+dl(cl(fal[0]), .4)+'" fill="none" stroke="#0d3f29" stroke-width="2.6" stroke-linecap="round" opacity=".75"/><path d="'+dl(cl([(x-1.8, y) for x, y in fal[0]]), .4)+'" fill="none" stroke="#a9ecbb" stroke-width="1.1" stroke-linecap="round" opacity=".8"/>'
        '<ellipse cx="58" cy="70" rx="38" ry="19" fill="url(#brHl)" transform="rotate(-28 58 70)"/><ellipse cx="160" cy="48" rx="20" ry="8" fill="url(#brHl)" opacity=".7" transform="rotate(16 160 48)"/>')
defs.append(rad('brHl', .5, .5, .5, [(0, '#dcffe2', .6), (.6, '#b8f2c6', .2), (1, '#b8f2c6', 0)], units=False))
o.append(R_('brLi', LIV, 'url(#brL)', '#0d3f29', s=6, st=15, hw=1.6, hop=.7, hi='#c9f7d3', post=post))
BASE = f'<svg viewBox="0 0 320 360"><defs>{"".join(defs)}</defs>{"".join(o)}</svg>'
if __name__ == '__main__':
    open('podglad/brzuszek.html', 'w').write(f'<style>body{{margin:0;background:#0f3d2b}}svg{{position:absolute;left:0;top:0;width:100vw;height:112.5vw}}</style><svg style="width:0;height:0"><defs>{kropki.DEFS}</defs></svg>'+BASE)
    print('baza', len(BASE), 'potrawy', len(FOOD), 'defs', sum(map(len, defs)))
