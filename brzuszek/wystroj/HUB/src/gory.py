# Pasmo Tatr: teren z sieci grani (grań główna -> żebra -> żeberka), rzut z niskiego punktu, światło z lewej, tony jak w gwaszu.
# x: -1400..1400 (środek strony = 0), sy: wysokość nad dołem strony w jednostkach (1 = 1 px na komputerze)
from pioro import *
from scipy import ndimage
ST = 1.5; X0, X1, D = -1400, 1400, 600; VAL = 196; SE, CE = .15, .985
LIGHT = np.array([-.78, -.40, .50]); LIGHT = LIGHT/np.linalg.norm(LIGHT)
# sylwetka grani: (x, wysokość na ekranie); boki wysokie – otaczają karty, środek niższy, cały widoczny pod kartami
GRAN = [(-1400, 520), (-1290, 566), (-1180, 520), (-1060, 612), (-960, 556), (-880, 590), (-790, 668), (-722, 590), (-662, 622), (-604, 528), (-548, 552), (-486, 452), (-424, 474), (-356, 398), (-292, 432), (-232, 384), (-164, 414), (-92, 360),
        (-34, 378), (34, 408), (96, 434), (152, 388), (208, 374), (266, 412), (322, 386), (386, 456), (448, 410), (508, 494), (560, 476), (632, 622), (684, 566), (752, 660), (828, 584), (900, 618), (1000, 560), (1100, 640), (1210, 570), (1300, 590), (1400, 510)]
rn = random.Random(41)
def h_of(sy, y): return (sy-VAL-y*SE)/CE
seg = []            # (x0,y0,h0,x1,y1,h1,stromość)
crest = []
for k, (x, sy) in enumerate(GRAN):
    y = 430+34*math.sin(x/170.)+rn.uniform(-22, 22); crest.append((x, y, h_of(sy, y)))
# grań: dodatkowe załamania między punktami
C2 = []
for a, b in zip(crest, crest[1:]):
    C2.append(a); m = max(1, int(abs(b[0]-a[0])/34))
    for j in range(1, m):
        t = j/m; e = math.sin(math.pi*t); C2.append((a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t+rn.uniform(-9, 9), a[2]+(b[2]-a[2])*t-e*abs(b[2]-a[2])*.10+rn.uniform(-6, 6)))
C2.append(crest[-1])
for a, b in zip(C2, C2[1:]): seg.append((*a, *b, 1.18))
def zebro(x, y, h, az, spad, L, lvl, s):
    """żebro schodzące ku patrzącemu; az – odchylenie w bok (stopnie)"""
    n = max(2, int(L/(74 if lvl == 0 else 46))); p = (x, y, h)
    for j in range(n):
        az += rn.uniform(-13, 13); l = L/n; r = math.radians(az)
        q = (p[0]+math.sin(r)*l, p[1]-math.cos(r)*l, p[2]-spad*l*(1+rn.uniform(-.45, .45)))
        if lvl == 0 and rn.random() < .3: q = (q[0], q[1], q[2]+7)
        seg.append((*p, *q, s))
        if lvl < (2 if abs(x) < 760 and rn.random() < .45 else 1) and q[2] > 18:
            for sd in ((1, -1) if lvl == 0 and rn.random() < .35 else (1,) if (j+lvl) % 2 else (-1,)):
                zebro(*q, az+sd*rn.uniform(42, 66), spad*rn.uniform(1.15, 1.5), min(L*rn.uniform(.28, .5), q[2]/.62), lvl+1, s*1.04)
        p = q
        if p[2] < 2: break
for k, (x, y, h) in enumerate(crest):
    lok = (k == 0 or h >= crest[k-1][2]) and (k == len(crest)-1 or h >= crest[k+1][2])
    if lok:
        zebro(x, y, h, rn.uniform(-16, 16), .52, h/.56, 0, 1.16)
        if h > 190: zebro(x, y, h*.99, rn.choice([-1, 1])*rn.uniform(34, 52), .6, h/.72, 0, 1.18)
    else: zebro(x, y, h, rn.uniform(-26, 26), .74, h/.9, 1, 1.2)
gx = np.arange(X0-60, X1+60, ST); gy = np.arange(-300, D, ST)
XX, YY = np.meshgrid(gx, gy); H = np.full(XX.shape, -50.)
def nz1(seed, n=256):
    r = np.random.RandomState(seed); v = r.rand(n)*2-1
    def f(t): t = np.mod(t, n); i = t.astype(int); u = t-i; u = u*u*(3-2*u); return v[i % n]*(1-u)+v[(i+1) % n]*u
    return f
for q, (x0, y0, h0, x1, y1, h1, s) in enumerate(seg):
    R = max(h0, h1, 1)/s+40
    i0, i1 = np.searchsorted(gx, (min(x0, x1)-R, max(x0, x1)+R)); j0, j1 = np.searchsorted(gy, (min(y0, y1)-R, max(y0, y1)+R))
    if i1 <= i0 or j1 <= j0: continue
    xx, yy = XX[j0:j1, i0:i1], YY[j0:j1, i0:i1]; dx, dy = x1-x0, y1-y0; L2 = dx*dx+dy*dy+1e-9; L = math.sqrt(L2)
    t = ((xx-x0)*dx+(yy-y0)*dy)/L2; tc = np.clip(t, 0, 1); d = np.hypot(xx-(x0+tc*dx), yy-(y0+tc*dy))
    # żlebki biegnące w dół stoków, prostopadle do grani
    n1 = nz1(q*7+1); w = tc*L/24+np.arctan2(yy-y0, xx-x0)*(t < 0)*1.5
    cor = 1+.17*np.abs(n1(w))*np.clip(d/26, 0, 1)-.04
    h = h0+(h1-h0)*tc-s*d*cor-.0012*d*d*0
    H[j0:j1, i0:i1] = np.maximum(H[j0:j1, i0:i1], h)
rs = np.random.RandomState(3)
def fbm(sc, o=3):
    out = np.zeros(H.shape); a = 1
    for k in range(o):
        g = rs.rand(int(H.shape[0]/(sc/2**k))+4, int(H.shape[1]/(sc/2**k))+4); z = ndimage.zoom(g, (H.shape[0]/(g.shape[0]-3), H.shape[1]/(g.shape[1]-3)), order=3)[:H.shape[0], :H.shape[1]]; out += a*(z-.5); a *= .5
    return out
H = H+fbm(46)*6*np.clip(H/60, 0, 1); H = np.maximum(H, fbm(60)*10-2)
H = ndimage.gaussian_filter(H, .7)
hy, hx = np.gradient(H, ST); N = 1/np.sqrt(hx**2+hy**2+1); lam = (-hx*LIGHT[0]-hy*LIGHT[1]+LIGHT[2])*N
# cień rzucony: marsz w stronę światła
sh = np.zeros(H.shape); lx, ly, lz = LIGHT
for k in range(1, 46):
    d = k*4.; ox, oy = lx*d/math.hypot(lx, ly)/ST, ly*d/math.hypot(lx, ly)/ST
    S = ndimage.shift(H, (-oy, -ox), order=1, mode='nearest'); sh = np.maximum(sh, S-(H+d*lz/math.hypot(lx, ly)))
lit = np.clip(lam, -1, 1)-np.clip(sh/9, 0, 1)*.5
# rzut na ekran (malarz: od najbliższych)
SH = 720; T = np.full((SH, len(gx)), np.nan); Z = np.full((SH, len(gx)), np.nan); HH = np.full((SH, len(gx)), np.nan); cur = np.zeros(len(gx))+VAL-30; cols = np.arange(len(gx))
for j in range(len(gy)):
    sy = VAL+H[j]*CE+gy[j]*SE; up = sy > cur
    if not up.any(): continue
    a = cur.astype(int); b = sy.astype(int); m = int((b-a)[up].max())
    for q in range(1, m+1):
        r = a+q; ok = up & (r <= b) & (r < SH); c = cols[ok]; T[r[ok], c] = lit[j, ok]; Z[r[ok], c] = gy[j]; HH[r[ok], c] = H[j, ok]
    cur = np.where(up, sy, cur)
np.savez_compressed('czesci/gory.npz', T=T, Z=Z, HH=HH, gx=gx, top=cur)
print('segmentów', len(seg), 'grań', cur.min(), cur.max())
