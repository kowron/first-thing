"""GRA, SWIAT-USTA 2/2: z pola sali → siatka wnętrza z barwami i wypalonym zacienieniem, korony zębów, nagłośnia; plus pole w postaci surowej dla usta_mapy.mjs.
python3 gra/narzedzia/usta_siatka.py → cache/su_siatka.json, cache/su_pole.raw"""
import sys, os, json, base64, pickle, time; T3 = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, T3+'/gra/narzedzia')
from usta_pole import *; import fast_simplification as fs; from skimage.measure import marching_cubes, label
N = np.load(T3+'/cache/su_pole.npz'); L = N['L'].astype('f4'); x0 = N['x0']; ZE = N['zeby'].astype('f4'); RD = np.random.default_rng(3)
def pr(F, P): return mc_(F, ((np.asarray(P)-x0)/H).T, order=1, mode='nearest')
lab = label(L < 0); i0 = tuple(np.round((np.array([M, -140, 1466])-x0)/H).astype(int)); L = np.where((L < 0) & (lab != lab[i0]), .6, L); L = np.where((Zg < 1383.5), 9, L); L[:, :, :int((1384-x0[2])/H)] = 9; tik('jedna jama', (L < 0).sum()/8, 'mm3')
# brodawki okolone: 9 w linii V przed bruzdą graniczną; pod każdą wycięte gniazdo, w które gra wstawia dokładną bryłę (brodawka, rowek, wał)
okp = np.array(N['oko']); OKO = []; Lb = L.copy()
for i, (px, py, _) in enumerate(okp):
    for sg in ((1,) if i == 0 else (1, -1)):
        X0 = (px-M)*sg; yy = py-.9; ii = int(round((X0+M-x0[0])/H)); jj = int(round((yy-x0[1])/H)); kol_ = L[ii, jj]; kk = [k for k in range(int((1440-x0[2])/H), int((1470-x0[2])/H)) if kol_[k-1] >= 0 > kol_[k]][0]; zz = x0[2]+(kk-1)*H+H*kol_[kk-1]/(kol_[kk-1]-kol_[kk]); R = 1.55 if i == 0 else 1.45-.09*i; e = 3; gz1 = (np.argmax(L[ii-e, jj-1:jj+2] < 0)*0, 0)
        hz = lambda a, b: (lambda c: (lambda k: x0[2]+(k-1)*H+H*c[k-1]/(c[k-1]-c[k]))([k for k in range(int((1436-x0[2])/H), int((1472-x0[2])/H)) if c[k-1] >= 0 > c[k]][-1]))(L[a, b]); nx_ = -(hz(ii+4, jj)-hz(ii-4, jj))/(8*H); ny_ = -(hz(ii, jj+4)-hz(ii, jj-4))/(8*H); nn = np.array([nx_, ny_, 1.]); nn /= np.linalg.norm(nn); c = np.array([X0+M, yy, zz]); OKO.append([*c.round(3), *nn.round(4), round(R, 3)])
        d = np.stack([Xz+M-c[0]+0*Yg+0*Zg, Yg-c[1]+0*Xz+0*Zg, Zg-c[2]+0*Xz+0*Yg], -1); hh = d@nn; rr = np.sqrt(np.maximum((d**2).sum(-1)-hh**2, 0)); L = np.minimum(L, np.maximum(rr-(R+.75), np.abs(hh)-1.9))
v, t, _, _ = marching_cubes(np.pad(L, 1, constant_values=9.), 0., allow_degenerate=False); v = (v-1)*H+x0; tik('siatka', len(t)); v = v.astype('f4')
keep = v[:, 2] > 1384.6; t = t[keep[t].all(1)]
v, t = fs.simplify(v, t.astype('i4'), target_count=int(sys.argv[1]) if len(sys.argv) > 1 else 58000, agg=4); u_t = np.unique(t); m = np.full(len(v), -1); m[u_t] = np.arange(len(u_t)); v, t = v[u_t], m[t]; tik('po uproszczeniu', len(v), len(t))
g = np.stack(np.gradient(gf(L, .7), H), -1)
def norm_(P): n = np.stack([pr(g[..., k], P) for k in range(3)], -1); return -n/np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-6)   # ku światłu
n = norm_(v); a, b, c = v[t].transpose(1, 0, 2); fn = np.cross(b-a, c-a); 
if (np.einsum('ij,ij->i', fn, n[t].mean(1)) > 0).mean() < .5: t = t[:, ::-1]
L = Lb; LZ = np.maximum(L, -ZE); LZ = gf(LZ, .5)          # światło z zębami – do zacienienia i zderzeń
def ao_(P, n):
    s = 0
    for d, w in ((.8, .22), (2., .28), (4.5, .28), (9., .22)): s = s+w*np.clip(-pr(LZ, P+n*d)/d, 0, 1)
    r = rng_kier(P, n); return np.clip(.15+.55*s/.75+.45*r, 0, 1)
def rng_kier(P, n, ile=26, D=16.):          # odsłonięcie: ile kierunków półkuli wychodzi na 16 mm bez zderzenia
    k = RD.normal(size=(ile, 3)); k /= np.linalg.norm(k, axis=1, keepdims=True); o = np.zeros(len(P)); wsum = np.zeros(len(P))
    for q in k:
        c = n@q; d = np.where(c[:, None] < 0, -q, q); c = np.abs(c); T = np.full(len(P), .7); zywe = np.ones(len(P), bool)
        for _ in range(9): f = -pr(LZ, P+d*T[:, None]); zywe &= f > .12; T = np.where(zywe & (T < D), T+np.maximum(f, .3)*.95, T)
        o += c*np.clip(T/D, 0, 1); wsum += c
    return (o/wsum)**.8
ao = ao_(v, n); tik('zacienienie', ao.min().round(2), ao.mean().round(2))
# ——— obszary: najbliższa bryła rozstrzyga o barwie i rodzaju śluzówki
F = {k: pr(N[k].astype('f4'), v-n*.35) for k in ('J', 'GL', 'GU', 'SP', 'BK', 'dP', 'D2')}; x = v[:, 0]-M; ax_ = np.abs(x); y, z = v[:, 1], v[:, 2]; bg = N['bg']; yg = np.interp(ax_, np.abs(bg[:, 0]-M), bg[:, 1], right=bg[-1, 1]-3)
s1 = lambda q, e=.5: np.clip(.5-q/e/2, 0, 1); jez = s1(F['J']-.5, .5)*(z > 1428); dz = np.clip(s1(F['GL']-.45, .5)+s1(F['GU']-.45, .5), 0, 1)*(1-jez)*(y < -124); pod = s1(F['dP']-.5, .6)*(F['D2'] < 1)*(y < -129)*(1-jez); mk = s1(F['SP']-.4, .6)*(1-pod); mg = np.zeros(len(v)); C0, u0, w0, o0 = N['mig']
q = np.c_[ax_, y, z]-C0; mg = np.clip(1.6-np.sqrt((q@u0/9.6)**2+(q@w0/4.9)**2+(q@o0/5.2)**2), 0, .4)/.4*s1(F['BK']-.6, .5)*(1-jez); przed = jez*np.clip((yg-y)/.6+.5, 0, 1)*np.clip((n[:, 2]+.05)/.35, 0, 1)*(z > 1448); tyl = jez*np.clip((y-yg)/.8, 0, 1)
B = lambda h: np.array([int(h[i:i+2], 16)/255 for i in (0, 2, 4)])**2.2; kol = np.tile(B('e2766f'), (len(v), 1)); 
def na(w, h): global kol; w = np.clip(w, 0, 1)[:, None]; kol = kol*(1-w)+B(h)*w
na(np.clip((-168-y)/6, 0, 1)*.6, 'c94f58'); na(jez, 'd8646a'); na(przed, 'e07d7c'); na(tyl, 'd46a68'); na(mk, 'e8857a'); na(dz, 'f09a92'); na(pod, 'f6b8a8'); na(mg, 'd9626a'); na(np.clip((1440-z)/14, 0, 1)*.7, 'e27a72'); na(np.clip((z-1474)/6, 0, 1)*(y > -124), 'c8505a')
# brzeg przydziąsłowy jaśniejszy, dno rowków ciemniejsze; subtelna zmienność
zd = pr(ZE, v+n*.2); na(dz*np.exp(-(np.clip(zd-.2, 0, 9)/1.0)**2)*.35, 'ffc4b8'); kol *= (.93+.14*RD.random((40, 40, 40)).astype('f4')[(v[:, 0]*.2).astype(int) % 40, (v[:, 1]*.2).astype(int) % 40, (v[:, 2]*.2).astype(int) % 40])[:, None]*0+1
wk = np.clip(pr(gf(LZ, .8)-gf(LZ, 3.2), v)/.55, -1, 1)*(z < 1486)          # wklęsłość (+) i grzbiety (−)
na(np.clip(wk, 0, 1)*(.42-.36*pod)*(1-mg*.4), 'a5333f'); na(np.clip(-wk, 0, 1)*.38*(1-pod), 'ffcdbd')
# dołki nagłośniowe: ciemniejsza, głęboka śluzówka bez guzków migdałka (granica z nasadą języka widoczna z grzbietu)
wdo = np.maximum(np.clip((YB(ax_)-y-.5)/2.2, 0, 1)*np.clip((1438.6-z)/2.5, 0, 1), .85*np.clip((1446.5-z)/6.5, 0, 1)*np.clip((-112.2-y)/2., 0, 1)*np.clip((11.5-ax_)/2.5, 0, 1))*np.clip((z-1416.5)/2, 0, 1); fal = np.clip((1.9-ax_)/.7, 0, 1)*np.clip((y+119.5)/.7, 0, 1)*wdo; na(wdo*(1-fal)*(.90-.5*np.clip(-wk, 0, 1)), '7c1c38'); na(fal, 'e4857a'); ao = ao*(1-.46*wdo*(1-fal)); na(np.clip((1418.5-z)/3, 0, 1)*np.clip((5.6-ax_)/1.5, 0, 1)*np.clip((-104-y)/3, 0, 1)*.7, '7c1f3c')          # i wejście do krtani
# ruch podniebienia miękkiego: 0 przy kości, 1 na brzegu wolnym; języczek
sm_ = lambda a, b, q: (lambda t: t*t*(3-2*t))(np.clip((q-a)/(b-a), 0, 1)); bl = np.minimum(F['SP'], F['BK']); rp = np.clip((y+129)/20, 0, 1)*(1-sm_(.9, 3.4, bl))*np.maximum(sm_(1452, 1468, z), 1-sm_(3.2, 5.5, ax_))*(1-sm_(9.0, 17.5, ax_))*(z < 1486)*(1-sm_(-103.6, -101.2, y))*sm_(1.12, 1.75, np.sqrt((q@u0/9.6)**2+(q@w0/4.9)**2+(q@o0/5.2)**2)); mix = np.stack([przed, np.clip(dz+pod, 0, 1), rp, np.clip(tyl*(1-wdo)+mg, 0, 1)], 1)
def koduj(a): a = np.ascontiguousarray(a); return base64.b64encode(a.tobytes()).decode()
def morton(P): q = ((P-P.min(0))/np.ptp(P, axis=0).max()*1023).astype('i8'); r = np.zeros(len(P), 'i8'); [r.__ior__(((q[:, k] >> b_) & 1) << (3*b_+k)) for b_ in range(10) for k in range(3)]; return r
def kolejnosc(t):
    """spacer po sąsiadach (ostatnia krawędź najpierw) – sąsiednie trójkąty dzielą wierzchołki, więc indeksy są małe"""
    E = {}
    for i, (a, b, c) in enumerate(t.tolist()):
        for e in ((a, b), (b, c), (c, a)): E.setdefault((min(e), max(e)), []).append(i)
    byl = np.zeros(len(t), bool); o = []; T = t.tolist()
    for s0 in np.argsort(morton(v_g[t].mean(1)), kind='stable'):
        if byl[s0]: continue
        st = [int(s0)]
        while st:
            i = st.pop()
            if byl[i]: continue
            byl[i] = True; o.append(i); a, b, c = T[i]
            for e in ((a, b), (b, c), (c, a)):
                for j in E[(min(e), max(e))]:
                    if not byl[j]: st.append(j)
    return np.array(o)
def znak(t):          # indeks → odległość od najwyższego dotąd użytego numeru (0 = nowy wierzchołek)
    h = 0; o = []
    for i in t.ravel().tolist():
        o.append(h-i)
        if i == h: h += 1
    return np.array(o)
def pakuj(v, t, n, **atr):
    global v_g; v_g = v
    lo, hi = v.min(0), v.max(0); t = t[kolejnosc(t)]; _, i = np.unique(t.ravel(), return_index=True); kol_ = t.ravel()[np.sort(i)]; m = np.full(len(v), -1); m[kol_] = np.arange(len(kol_)); t = m[t]; dl = lambda a: np.diff(a.astype('i4'), axis=0, prepend=np.zeros((1,)+a.shape[1:], 'i4'))
    KP = 4095*max(1, 1); p = np.round((v[kol_]-lo)/(hi-lo)*KP).astype('i4'); o = dict(q=KP, qn=24, nv=len(kol_), nt=len(t), lo=[round(float(a), 3) for a in lo], hi=[round(float(a), 3) for a in hi], p=koduj(dl(p).astype('i4').astype('u2').T), n=koduj(np.clip(np.round(n[kol_]*24), -24, 24).astype('i1').T), i=koduj(znak(t).astype('u2').view('u1').reshape(-1, 2).T.copy()), w=1); 
    for k, a in atr.items(): o[k] = koduj((np.round(np.clip(a[kol_], 0, 1)*42)*6).clip(0, 252).astype('u1').T)
    return o
O = {'sala': pakuj(v, t, n, k=np.c_[np.sqrt(np.clip(kol, 0, 1)), ao], m=mix)}; tik('sala spakowana', len(json.dumps(O))//1024, 'KB')
# ——— korony zębów (lewa strona; prawa z lustra), w postawie gry
Zb = pickle.load(open(T3+'/cache/pok_zb_zeby.pkl', 'rb')); O['zeby'] = []
for k_, d in Zb.items():
    if k_[0] == 'm' : continue
    from scipy.spatial import cKDTree; V0, T0 = d['k']; V0 = np.asarray(V0, 'f8'); fn = np.cross(V0[T0[:, 1]]-V0[T0[:, 0]], V0[T0[:, 2]]-V0[T0[:, 0]]); n0 = np.zeros_like(V0); [np.add.at(n0, T0[:, j], fn) for j in range(3)]; zn = np.sign((((V0[T0].mean(1)-V0.mean(0))*fn).sum(1)).sum()); V0t = cKDTree(V0); n0 /= np.maximum(np.linalg.norm(n0, axis=1, keepdims=True), 1e-9); n0 = n0*zn; V, T = V0, T0; V, T = fs.simplify(V.astype('f4'), T.astype('i4'), target_count=900 if k_[1] == 'm' else 520, agg=4); e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); fn = np.cross(V[T[:, 1]]-V[T[:, 0]], V[T[:, 2]]-V[T[:, 0]]); nv = np.zeros_like(V)
    for j in range(3): np.add.at(nv, T[:, j], fn)
    if (((V[T].mean(1)-V.mean(0))*fn).sum(1) > 0).mean() < .5: T = T[:, ::-1]; nv = -nv
    dd_, jj_ = V0t.query(V, k=24); nv = (n0[jj_]*np.exp(-(dd_/.45)**2)[..., None]).sum(1); nv /= np.maximum(np.linalg.norm(nv, axis=1, keepdims=True), 1e-9); hk = d['op']['hk']; h = ((V-d['o'])@d['R'][2])/hk
    if k_[0] == 'd': V2 = otworz(V, 1.); nv = otworz(nv+np.array([0, PST[0], PST[1]]), 1.)-np.array([0, PST[0], PST[1]]); V = V2
    a_ = ao_(V, nv); O['zeby'].append(dict(id=k_, **pakuj(V, T, nv, k=np.c_[np.clip(h, 0, 1), a_])))
tik('zęby', sum(z['nt'] for z in O['zeby'])*2)
# nagłośnia: cienki, sprężysty listek (Bochenek III 110, 142): obrys i zagięcie zmierzone na siatce atlasu (o-naglosnia; narzedzia/nagl_pomiar.mjs), grubość ok. 1,5 mm, brzeg wolny ku górze i lekko ku językowi; w spoczynku odchylona od nasady języka, więc między nimi są dołki nagłośniowe
def nagl_zegnij(P, K, b=(-117.4, 1417.5), A=(.656, .755), Lu=20.):          # to samo gięcie co w usta-material.js i fizyka.js
    d = P[:, 1:]-np.array(b); u = d@np.array(A); w = d[:, 0]*A[1]-d[:, 1]*A[0]; f = K*u/Lu; l = Lu/K; U = np.where(u > 0, l*np.sin(f)-w*np.sin(f), u); W = np.where(u > 0, l*(1-np.cos(f))+w*np.cos(f), w); return np.c_[P[:, 0], b[0]+U*A[0]+W*A[1], b[1]+U*A[1]-W*A[0]]
uu = np.array([-5., -3, -1.5, 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 21.5, 22.8, 23.7, 24.2, 24.4]); XX = np.array([1.6, 2.8, 4.2, 5.5, 6.9, 7.5, 8.0, 8.15, 8.25, 8.35, 8.2, 7.95, 7.45, 6.55, 5.4, 3.95, 2.5, 1.3, .05])
from scipy.interpolate import PchipInterpolator as Pch
fX = Pch(uu, XX); fc = Pch([-5, 0, 4, 8, 14, 20, 24.4], [.4, .1, -.05, -.6, -1.25, -1.8, -2.6]); fb = Pch([-5, 0, 4, 8, 14, 18, 24.4], [.2, 1.2, 2.2, 2.9, 2.6, 2.2, 1.5]); fg = Pch([-5, 0, 4, 9, 18, 24.4], [2.8, 2.4, 1.9, 1.55, 1.35, 1.0])
nu_, na_ = 34, 22; us = -5+29.4*(1-(1-np.linspace(0, 1, nu_+1))**1.35); al = np.cos(np.linspace(np.pi, 0, na_+1)); P_, T_ = [], []          # zagęszczone przy brzegach
for strona in (-1, 1):
    b0 = len(P_)
    for u in us:
        for a in al: x_ = a*float(fX(u)); h_ = .5*float(fg(u))*max(1-abs(a)**2.6, 0)**.5*min(1, ((24.4-u)/1.6+.02))**.5; P_.append((x_, float(fc(u))+float(fb(u))*(x_/8.)**2+strona*h_, u))
    for i in range(nu_):
        for k in range(na_): a, b, c, d = b0+i*(na_+1)+k, b0+i*(na_+1)+k+1, b0+(i+1)*(na_+1)+k, b0+(i+1)*(na_+1)+k+1; T_ += [(a, c, b), (b, c, d)] if strona > 0 else [(a, b, c), (b, d, c)]
P_ = np.array(P_)*[.95, .95, .86]; A_ = np.array([.656, .755]); V = np.c_[P_[:, 0]+M, -117.4+P_[:, 2]*A_[0]+P_[:, 1]*A_[1], 1417.5+P_[:, 2]*A_[1]-P_[:, 1]*A_[0]]; V = nagl_zegnij(V, .40); from trimesh import Trimesh
_, j1, j2 = np.unique(np.round(V, 3), axis=0, return_index=True, return_inverse=True); V = V[j1]; T = j2.ravel()[np.array(T_)]; T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]
if objetosc(V, T) < 0: T = T[:, ::-1]
tm = Trimesh(V, T, process=False); nn_ = np.asarray(tm.vertex_normals); O['naglosnia'] = pakuj(np.asarray(V), np.asarray(T), nn_, k=np.c_[np.ones(len(V)), np.ones(len(V))]); print('nagłośnia', len(V), 'wierzchołków', len(T), 'trójkątów', V.min(0).round(1), V.max(0).round(1))
O['m'] = M; O['oko'] = OKO; O['krypty'] = np.round(N['krypty'], 2).tolist(); O['mig'] = np.round(N['mig'], 3).tolist()
O['guzki'] = np.round(N['PJ'], 2).tolist()
json.dump(O, open(T3+'/cache/su_siatka.json', 'w'), separators=(',', ':')); LZ = np.clip(LZ*16, -127, 127).round().astype('i1'); LZ.tofile(T3+'/cache/su_pole.raw'); json.dump(dict(x0=[float(a) for a in x0], h=H, k=list(LZ.shape), oko=N['oko'].tolist(), oslepy=N['oslepy'].tolist(), bg=N['bg'].tolist()), open(T3+'/cache/su_pole.json', 'w')); tik('koniec', os.path.getsize(T3+'/cache/su_siatka.json')//1024, 'KB')
