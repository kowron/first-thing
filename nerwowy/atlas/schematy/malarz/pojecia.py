#!/usr/bin/env python3
"""Własne rysunki do schematów pojęciowych: pęcherzyki mózgowia (cewa nerwowa przecięta wzdłuż) i typy neuronów. Bez wzorca z obcych rycin.
  python3 malarz/pojecia.py pecherzyki neurony
Wysokość kształtu (mapa h) daje normalne i światło jak w pozostałych podkładach; jednostki płytki = jednostki rysunku."""
import io, json, sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
TU = Path(__file__).resolve().parent.parent; sys.path[:0] = [str(TU/'malarz')]
from malarz import rgb

class Kartka:
    def __init__(s, u0, v0, u1, v1, px=4.4, ziarno=3):
        s.g, s.px, s.r = (u0, v0, u1, v1), px, np.random.default_rng(ziarno); s.H, s.W = int((v1-v0)*px), int((u1-u0)*px); s.C = np.zeros((s.H, s.W, 3))+.9; s.A = np.zeros((s.H, s.W)); y, x = np.mgrid[:s.H, :s.W]; s.U, s.V = u0+x/px, v0+y/px
    def szum(s, mm, sx=1.): a = nd.gaussian_filter(s.r.standard_normal((s.H, s.W)), (mm*s.px/2, mm*sx*s.px/2)); return a/a.std()
    def swiatlo(s, h, sila=1.):
        gy, gx = np.gradient(h*sila); n = np.sqrt(gx*gx+gy*gy+(1/s.px)**2); return (gx*.45+gy*.60+(1/s.px)*.66)/n if False else np.clip((-gx*-.45-gy*-.60*-1*0+gx*.45+gy*.60+.66/s.px)/n, -1, 1)
    def kladz(s, C, a, cien=0, dy=1.2):
        if cien: c = nd.shift(nd.gaussian_filter(np.clip(a, 0, 1), cien*s.px), (dy*s.px, 0), order=1)*(1-a)*.30; s.C = s.C*(1-c[..., None])+rgb('#4A2E50')*c[..., None]; s.A = np.maximum(s.A, c)
        s.C = s.C*(1-a[..., None])+C*a[..., None]; s.A = np.maximum(s.A, a)
    def bryla(s, h, ciem, sred, jas, cien=1.2, blask=.12, plam=.03, grudki=0):
        """kształt z mapy wysokości: 0 poza nim"""
        a = np.clip(nd.gaussian_filter((h > 0).astype(float), .8), 0, 1); hh = nd.gaussian_filter(h, .9); gy, gx = np.gradient(hh, 1/s.px); n = np.sqrt(gx*gx+gy*gy+1); l = (gx*.45+gy*.62+.64)/n; m = np.clip((l+.35)/1.35, 0, 1)[..., None]; K = np.where(m < .5, rgb(ciem)+(rgb(sred)-rgb(ciem))*m*2, rgb(sred)+(rgb(jas)-rgb(sred))*(m*2-1)); K = K*(1+plam*s.szum(.8)[..., None]-grudki*np.clip(s.szum(1.4)*.6, -.3, 1)[..., None]*np.clip((hh-2.5)/2, 0, 1)[..., None])+blask*np.clip(l, 0, 1)[..., None]**18; s.kladz(np.clip(K, 0, 1), a, cien)
    def nic(s, h, P, w):
        """dopisuje do mapy wysokości zwężającą się gałązkę: punkty i szerokości (promienie)"""
        P = np.asarray(P, float); w = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(w))), np.atleast_1d(w))
        for (a, b, ra, rb) in zip(P[:-1], P[1:], w[:-1], w[1:]):
            m = max(ra, rb)+.6; x0, x1 = int((min(a[0], b[0])-m-s.g[0])*s.px), int((max(a[0], b[0])+m-s.g[0])*s.px)+2; y0, y1 = int((min(a[1], b[1])-m-s.g[1])*s.px), int((max(a[1], b[1])+m-s.g[1])*s.px)+2; x0, y0 = max(0, x0), max(0, y0)
            if x1 <= x0 or y1 <= y0: continue
            U, V = s.U[y0:y1, x0:x1], s.V[y0:y1, x0:x1]; d = b-a; L = max(1e-9, d@d); t = np.clip(((U-a[0])*d[0]+(V-a[1])*d[1])/L, 0, 1); r = ra+(rb-ra)*t; q = r*r-(U-a[0]-t*d[0])**2-(V-a[1]-t*d[1])**2; h[y0:y1, x0:x1] = np.maximum(h[y0:y1, x0:x1], np.sqrt(np.maximum(q, 0)))
    def zapisz(s, id_, opis):
        from PIL import Image; N = 2; H, W = s.H//N*N, s.W//N*N; p = lambda a: a[:H, :W].reshape(H//N, N, W//N, N, -1).mean((1, 3)); A = p(s.A)[..., 0]; C = p(s.C*s.A[..., None])/np.maximum(A, 1e-3)[..., None]; O = np.dstack([C, A]); im = Image.fromarray((np.clip(O, 0, 1)*255+.5).astype('u1'), 'RGBA'); b = io.BytesIO(); im.save(b, 'WEBP', quality=84, alpha_quality=92, method=6); (TU/'podklady'/f'{id_}.webp').write_bytes(b.getvalue()); g = [round(float(x), 1) for x in s.g]
        (TU/'plytki/wolumen'/f'{id_}.js').write_text(f'// Zrobione przez malarz/pojecia.py – nie poprawiać ręcznie. {opis} Rysunek własny.\nexport default {{ id: {json.dumps(id_)}, zdjecie: {{ g: {json.dumps(g)} }}, bezOdbicia: 1, pole: {json.dumps(g)}, drogi: {{}}, pola: [] }};\n')
        S_ = TU/'podklady/spis.json'; J = json.loads(S_.read_text()); J[id_] = dict(skrot='pojecia', g=g, kb=round(len(b.getvalue())/1024, 1)); S_.write_text('{\n'+',\n'.join(json.dumps(k)+': '+json.dumps(J[k], separators=(',', ':'), ensure_ascii=False) for k in sorted(J))+'\n}\n'); print(id_, im.size, len(b.getvalue())//1024, 'KB')

def smin(a, b, k): h = np.clip(.5+.5*(b-a)/k, 0, 1); return b*(1-h)+a*h-k*h*(1-h)
BARWY = {'prz': '#8FA9CE', 'mie': '#D9A271', 'sro': '#7FB79F', 'tyl': '#BE8468', 'rdz': '#C9808C', 'cew': '#C9B79E'}
def pecherzyki():
    K = Kartka(-128, -84, 128, 88, px=8); U, V = K.U, K.V
    def cewa(v0, elip, rura, scian, barwy, laczniki=(), polk=None):
        """elip: [(u, v, a, b, grubość ściany)], rura: (od u, do u, promień); barwy: [(do u, kolor)]"""
        od = lambda e, z: (np.sqrt(((U-e[0])/max(.5, e[2]-z))**2+((V-v0-e[1])/max(.5, e[3]-z))**2)-1)*min(e[2], e[3])
        ru = lambda r: np.maximum(np.abs(V-v0+1.5*np.sin((U-rura[0])*.05))-r, rura[0]-U)
        Z, W_ = ru(rura[2]), ru(rura[2]*.34)
        for e in elip: Z = smin(Z, od(e, 0), 5); W_ = smin(W_, od(e, e[4]), 3.2)
        for (a0, b0, a1, b1, r0) in laczniki: d = np.array([a1-a0, b1-b0]); tt = np.clip(((U-a0)*d[0]+(V-v0-b0)*d[1])/(d@d), 0, 1); W_ = smin(W_, np.hypot(U-a0-tt*d[0], V-v0-b0-tt*d[1])-r0, 2.4)
        Z = Z+.2*K.szum(9); a = np.clip(.5-Z*K.px, 0, 1); konc = np.clip((rura[1]-U)/12, 0, 1); a = a*konc
        kol = np.zeros((K.H, K.W, 3)); sum_ = np.zeros((K.H, K.W)); pop = -1e3
        for do, c in barwy: w = np.clip((U-pop)/3+.5, 0, 1)*np.clip((do-U)/3+.5, 0, 1); kol += rgb(c)*w[..., None]; sum_ += w; pop = do
        kol = kol/np.maximum(sum_, 1e-3)[..., None]
        if polk is not None: q = nd.gaussian_filter((polk(V-v0) & (U < -50)).astype(float), 1.2*K.px)[..., None]; kol = kol*(1-q)+rgb(BARWY['prz'])*q
        mies = rgb('#E9D6C6'); T_ = mies*.42+kol*.58
        gy, gx = np.gradient(nd.gaussian_filter(Z, 2)); fi = np.arctan2(gy, gx); pr = nd.gaussian_filter(K.r.standard_normal((K.H, K.W)), .7*K.px/2); wl = pr/pr.std(); T_ = T_*(1+.045*wl[..., None]+.03*K.szum(3)[..., None]); br = np.exp(-(Z/1.1)**2)+.8*np.exp(-(W_/.9)**2)*(W_ > 0); T_ = T_*(1-.36*np.clip(br, 0, 1)[..., None])
        # światło komory: wgłębione, ciemniejsze przy górnej ścianie
        gl = np.clip(-W_/7, 0, 1); J = rgb('#5A3E48')*(1-gl[..., None])+rgb('#8E6A72')*gl[..., None]; J = J*(1-.35*np.clip(nd.shift((W_ > 0).astype(float), (3.2*K.px, 2*K.px), order=0), 0, 1))[..., None] if False else J*(1-.38*nd.gaussian_filter(nd.shift((W_ > 0).astype(float), (2.6*K.px, 1.6*K.px), order=0), 1.2*K.px)[..., None]); j = np.clip(.5-W_*K.px, 0, 1)[..., None]; K.kladz(np.clip(T_*(1-j)+J*j, 0, 1), a, 2.2, 2.4)
    # trzy pęcherzyki pierwotne
    cewa(-46, [(-88, 0, 27, 20, 5.4), (-36, 0, 19, 15, 5), (16, 0, 28, 19, 5)], (-90, 124, 8.4), 4, [(-60, BARWY['prz']), (-15, BARWY['sro']), (48, BARWY['tyl']), (999, BARWY['cew'])])
    # pięć pęcherzyków wtórnych: kresomózgowie z parzystymi półkulami
    cewa(44, [(-92, -21, 33, 15, 5), (-92, 21, 33, 15, 5), (-78, 0, 19, 15, 4.8), (-34, 0, 17, 13, 5), (4, 0, 21, 19, 4.6), (42, 0, 21, 15, 4.4)], (-76, 124, 8), 4, [(-999, BARWY['prz']), (-52, BARWY['mie']), (-16, BARWY['sro']), (24, BARWY['tyl']), (66, BARWY['rdz']), (999, BARWY['cew'])], [(-88, -17, -78, -4, 2.6), (-88, 17, -78, 4, 2.6)], lambda v: np.abs(v) > 11.5+.10*np.maximum(0, U+92))
    K.zapisz('pecherzyki', 'Cewa nerwowa przecięta wzdłuż: trzy pęcherzyki pierwotne i pięć wtórnych.')

def neurony():
    K = Kartka(-170, -70, 170, 66, px=7.6, ziarno=11); r = K.r; FI = ('#4E3A78', '#8E74BC', '#D3C3EA'); OS = ('#8A6420', '#DDB65A', '#FBEFC4')
    def galaz(h, p, kat, dl, w, ile, rozrz=.5, glab=3, gest=.55):
        """drzewko dendrytów: krótkie odcinki z lekkim błądzeniem i rozwidleniami"""
        P = [np.array(p, float)]; k = kat
        for i in range(ile): k += r.normal(0, .16); P.append(P[-1]+dl/ile*np.array([np.cos(k), np.sin(k)]))
        K.nic(h, P, [w, w*.55]);
        if glab: [galaz(h, P[j], k+z*r.uniform(.35, .35+rozrz), dl*r.uniform(.5, .72), w*.55, max(4, ile-1), rozrz, glab-1) for j, z in ((ile, 1), (ile, -1), *(((ile*2//3, r.choice([-1, 1])),) if r.random() < gest else ()))]
    def os_(P, w=1.5, osl=True, dl=15):
        """akson: cienka nić, a na niej osłonka przerywana węzłami"""
        from scipy.interpolate import splprep, splev; P = np.asarray(P, float); t = splprep(P.T, s=0, k=min(3, len(P)-1))[0]; X = np.array(splev(np.linspace(0, 1, 160), t)).T; h = np.zeros((K.H, K.W)); K.nic(h, X, [w*.62, w*.42]); K.bryla(h, *FI, cien=.8); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(X, axis=0), axis=1))]
        if osl:
            h = np.zeros((K.H, K.W)); u = 7.
            while u+dl < d[-1]-3: q = X[(d >= u) & (d <= u+dl)]; K.nic(h, q, [w*.8, w*1.35, w*1.4, w*1.35, w*.8]); u += dl+1.8
            K.bryla(h, *OS, cien=.8, blask=.2)
        return X[-1], np.arctan2(*(X[-1]-X[-6])[::-1])
    def konc(p, k, n=4, dl=9): h = np.zeros((K.H, K.W)); [(lambda q: (K.nic(h, [p, (p+q)/2+r.normal(0, .8, 2), q], [.5, .35]), K.nic(h, [q, q+.1], [1.25, 1.25])))(np.array(p)+dl*r.uniform(.7, 1.1)*np.array([np.cos(k+a), np.sin(k+a)])) for a in np.linspace(-.7, .7, n)]; K.bryla(h, *FI, cien=.6)
    def cialo(h, p, a, b=None): p = np.array(p, float); b = b or a; m = min(a, b); [K.nic(h, [p+[r.normal(0, .12*m), z*(b-m)+r.normal(0, .1*m)], p+[r.normal(0, .12*m), z*(b-m)*.3+.01]], [m*r.uniform(.86, 1), m*r.uniform(.86, 1)]) for z in (-1, 1, -.4, .4)]; h[:] = np.where(h > 0, nd.gaussian_filter(h, 1.5*K.px), 0); h[h < .9] = 0
    def jadro(p, q): p = np.array(p, float)+[q*.3, -q*.15]; f = np.hypot((K.U-p[0])/1.1, K.V-p[1]); a = np.clip((q*1.2-f)/1.1, 0, 1)*.5; K.C = K.C*(1-a[..., None])+rgb('#CDBCE8')*a[..., None]; a = np.exp(-((f-q*1.05)/.45)**2)*.34; K.C = K.C*(1-a[..., None])+rgb('#5B4490')*a[..., None]; b = np.clip((q*.2-np.hypot(K.U-p[0]+q*.3, K.V-p[1]-q*.25))/.5, 0, 1)*.55; K.C = K.C*(1-b[..., None])+rgb('#5B4490')*b[..., None]
    # jednobiegunowa
    c = np.array([-146., -20]); e, k = os_([c+[0, 5], c+[1, 22], c+[-3, 40], c+[2, 62]], 1.4); konc(e, k); h = np.zeros((K.H, K.W)); cialo(h, c, 7.6, 8.6); K.nic(h, [c+[0, 5], c+[.4, 13]], [3, 1]); K.bryla(h, *FI, grudki=.11); jadro(c+[0, -1], 3)
    # dwubiegunowa
    c = np.array([-98., -2]); e, k = os_([c+[0, 6], c+[-2, 22], c+[1, 42]], 1.2); konc(e, k); h = np.zeros((K.H, K.W)); cialo(h, c, 6, 9); K.nic(h, [c+[0, 5], c+[0, 13]], [3, .9]); K.nic(h, [c-[0, 5], c-[-.6, 16], c-[-.2, 28]], [3, 1.1, .9]); [galaz(h, c-[-.2, 28], -np.pi/2+a, 13, .8, 5, glab=1) for a in (-.5, 0, .5)]; K.bryla(h, *FI, grudki=.11); jadro(c, 2.7)
    # pozornie jednobiegunowa
    c = np.array([-47., -30]); os_([c+[0, 22], c+[-7, 30], c+[-15, 46], c+[-17, 76]], 1.4); e, k = os_([c+[0, 22], c+[7, 30], c+[14, 46], c+[17, 74]], 1.4); konc(e, k); h = np.zeros((K.H, K.W)); cialo(h, c, 9.4); K.nic(h, [c+[0, 6], c+[1, 14], c+[0, 23]], [3.4, 1.5, 1.4]); K.bryla(h, *FI, grudki=.11); jadro(c, 3.4)
    # wielobiegunowa z długim aksonem
    c = np.array([38., -14]); e, k = os_([c+[0, 9], c+[3, 26], c+[0, 44], c+[4, 70]], 1.7, dl=13); konc(e, k, 5, 7); h = np.zeros((K.H, K.W)); K.nic(h, [c+[0, -9], c+[0, 1], c+[0, 7]], [4.4, 9.8, 6.4]); h[:] = np.where(h > 0, nd.gaussian_filter(h, 1.5*K.px), 0); h[h < .9] = 0; K.nic(h, [c+[0, 5], c+[.4, 14]], [4, 1.2]); [galaz(h, c+6*np.array([np.cos(a), np.sin(a)]), a, d, w, 7) for a, d, w in ((-1.57, 21, 2.7), (-2.6, 21, 2.1), (-.5, 21, 2.1), (2.75, 19, 1.9), (.4, 19, 1.9))]; K.bryla(h, *FI, grudki=.11); jadro(c-[0, .5], 3.6)
    # wielobiegunowa z krótkim aksonem
    c = np.array([124., -2]); h = np.zeros((K.H, K.W)); cialo(h, c, 7); [galaz(h, c+5*np.array([np.cos(a), np.sin(a)]), a, 15, 1.7, 6, glab=2) for a in np.linspace(0, 2*np.pi, 7)[:-1]+.35]; K.bryla(h, *FI, grudki=.11); jadro(c, 3); h = np.zeros((K.H, K.W)); P = [c+[1, 6], c+[5, 17], c+[1, 26]]; K.nic(h, P, [1, .7]); [galaz(h, P[-1], 1.57+a, 12, .7, 5, glab=1) for a in (-.8, 0, .8)]; K.bryla(h, *OS, cien=.6)
    K.zapisz('neurony', 'Neuron jedno-, dwu-, pozornie jednobiegunowy i dwa wielobiegunowe.')
def fotoreceptory():
    """Trzy pręciki i czopek z komórkami, do których dochodzą; te same miejsca co w plytki/czopek-i-precik.js"""
    K = Kartka(-96, -112, 88, 132, px=8, ziarno=5); R_ = ('#7A3F55', '#C47E92', '#EBC0CB'); C_ = ('#6A3862', '#AE7197', '#E2BDD5'); W_ = ('#8A5A3E', '#D6A27C', '#F3D6B8'); KO = ('#4E3A78', '#8E74BC', '#D3C3EA'); N_ = ('#7A6A58', '#CDBBA2', '#F2E7D6'); GW = ('#7C4A62', '#C48FA6', '#EDCBD8')
    obly = lambda w, kon, r: np.where(kon > 0, w-(r-np.sqrt(np.maximum(r*r-np.maximum(0, r-kon)**2, 0))), -1)      # zaokrąglone końce
    def walec(x, y0, y1, w0, w1, krazki=0, wzdluz=0):
        """bryła obrotowa o pionowej osi: krążki (człon zewnętrzny) albo podłużne prążkowanie (mitochondria)"""
        s = np.clip((K.V-y0)/(y1-y0), 0, 1); w = w0+(w1-w0)*s; w = obly(w, np.minimum(K.V-y0, y1-K.V), min(3.4, w0, w1)); h = np.sqrt(np.maximum(w*np.abs(w)-(K.U-x)**2, 0))
        if krazki: h = h*(1-.075*(np.sin(2*np.pi*(K.V+.018*(K.U-x)**2)/krazki) > .1))
        if wzdluz: h = h*(1+.035*np.sin((K.U-x)*2.6+K.szum(5)*.5)*np.sin(K.V*.9+K.szum(4)*.6))
        return h
    def nic(P, w, k=N_):
        from scipy.interpolate import CubicSpline; P = np.array(P, float); u = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; h = np.zeros((K.H, K.W)); K.nic(h, CubicSpline(u, P, bc_type='natural')(np.linspace(0, u[-1], 40)) if len(P) > 2 else P, w); K.bryla(h, *k, cien=.7)
    def kula(p, a, b, k, jad=None): h = np.sqrt(np.maximum(1-((K.U-p[0])/a)**2-((K.V-p[1])/b)**2, 0))*min(a, b); K.bryla(h, *k, grudki=.06); (lambda f: (setattr(K, 'C', K.C*(1-.72*f[..., None])+rgb(jad)*(.72*f)[..., None])))(np.clip((1-((K.U-p[0]-.4)/(a*.62))**2-((K.V-p[1])/(b*.62))**2)*2.2, 0, 1)) if jad else None
    for x in (-62, -42, -22):
        nic([[x, -46], [x, -36]], 1.1); nic([[x, -6], [x, 16]], 1.); nic([[x, 28], [x+1, 48]], 1.); K.bryla(walec(x, -96, -44, 6, 6, krazki=2.5), *R_, blask=.16); K.bryla(walec(x, -39, -3, 5.6, 6.4, wzdluz=1), *W_); kula((x, 22), 6, 8, GW, '#5D3F63'); kula((x+1, 51), 4.8, 5.4, W_)
    nic([[-61, 55], [-52, 63], [-43, 68], [-40, 74]], 1.); nic([[-41, 55], [-40, 74]], 1.); nic([[-21, 55], [-30, 63], [-37, 68], [-40, 74]], 1.); nic([[-40, 87], [-37, 96], [-26, 102]], 1.1)
    x = 30; nic([[x, -45], [x, -36]], 1.3); nic([[x, -4], [x, 6]], 1.4); nic([[x, 17], [x, 47]], 1.3); nic([[x, 55], [x, 74]], 1.3); nic([[x, 88], [x, 104]], 1.3)
    K.bryla(walec(x, -74, -44, 2.4, 8, krazki=2.5), *C_, blask=.16); q = np.clip((K.V+40)/36, 0, 1); w = 7.6+5.2*np.sin(np.pi*np.clip(q, 0, 1))**.8; w = obly(w, np.minimum(K.V+40, -4-K.V), 5.5); h = np.sqrt(np.maximum(w*np.abs(w)-(K.U-x)**2, 0))*(1+.035*np.sin((K.U-x)*2.4+K.szum(5)*.5)*np.sin(K.V*.9+K.szum(4)*.6)); K.bryla(h, *W_)
    kula((x, 9), 8, 10, GW, '#4E3058'); s = np.clip((K.V-43)/13, 0, 1); w = obly(5.5+8.5*s*s*(3-2*s), np.minimum(K.V-43, 57-K.V), 4.); h = np.sqrt(np.maximum(1-(K.U-x)**2/np.maximum(w, .1)**2, 0))*np.minimum(w, 7)*(w > 0); K.bryla(h, *W_)
    for p in ((-40, 80), (30, 80)): kula(p, 7, 9, KO, '#5A4288')
    nic([[37, 113], [48, 120], [80, 122]], [1.5, 1.2, 1.]); nic([[-15, 109], [-4, 119], [30, 123]], [1.4, 1.1, .9])
    for p in ((31, 109), (-23, 106)): kula(p, 10.6, 9, KO, '#5A4288')
    K.zapisz('fotoreceptory', 'Trzy pręciki i czopek z komórkami dwubiegunowymi i zwojowymi.')

def odnoga():
    """półksiężyc odnogi mózgu: pęczki włókien przecięte w poprzek, istota czarna z ciemnymi komórkami, skrawek nakrywki; kształt jak w plytki/odnoga-z-bliska.js"""
    from scipy.spatial import cKDTree; from skimage.draw import polygon; from scipy.interpolate import CubicSpline
    K = Kartka(-199, -99, 199, 143, px=5.4, ziarno=9); r = K.r
    DW = [[-150, -20], [-110, 10], [-55, 40], [0, 50], [55, 40], [110, 10], [150, -20]]; ZW = [[-156, -6], [-122, 56], [-64, 98], [0, 110], [64, 98], [122, 58], [156, -8]]; SN = [[-152, -22], [-108, -4], [-55, 20], [0, 28], [55, 20], [108, -4], [152, -22]]; NA = [[-150, -24], [-124, -62], [-60, -74], [0, -78], [60, -74], [124, -62], [150, -24]]
    g = lambda L: CubicSpline(np.arange(len(L)), np.array(L, float))(np.linspace(0, len(L)-1, 160)); maska = lambda P: (lambda m, rc: (m.__setitem__(rc, 1.), nd.gaussian_filter(m, 1.2))[1])(np.zeros((K.H, K.W)), polygon((P[:, 1]-K.g[1])*K.px, (P[:, 0]-K.g[0])*K.px, (K.H, K.W)))
    od, sn, na = maska(np.r_[g(DW), g(ZW)[::-1]]), maska(np.r_[g(SN), g(DW)[::-1]]), maska(np.r_[g(NA), g(SN)[::-1]]); caly = np.clip(od+sn+na, 0, 1)
    def pecz(n, a, rozm):                                                     # komórki Woronoja: pęczki rozdzielone cienkimi przegrodami
        P = np.c_[r.uniform(-199, 199, n), r.uniform(-99, 143, n)]
        for _ in range(3): d, i = cKDTree(P).query(np.c_[K.U[::4, ::4].ravel(), K.V[::4, ::4].ravel()]); s = np.bincount(i, minlength=n).clip(1); P = np.c_[np.bincount(i, K.U[::4, ::4].ravel(), n)/s, np.bincount(i, K.V[::4, ::4].ravel(), n)/s]
        d, i = cKDTree(P).query(np.c_[(K.U+.5*K.szum(5)).ravel(), (K.V+.5*K.szum(5)).ravel()], k=2); return ((d[:, 1]-d[:, 0]).reshape(K.H, K.W), r.standard_normal(n)[i[:, 0]].reshape(K.H, K.W))
    e, b = pecz(1500, 0, 0); f, c = pecz(9000, 0, 0); peczek = np.clip(e/1.5, 0, 1)*(.72+.28*np.clip(f/.7, 0, 1)); T_ = rgb('#CDB79A')*(1-peczek[..., None])+rgb('#F6EDDC')*peczek[..., None]; T_ = T_*(1+.022*b[..., None]+.018*c[..., None]+.012*K.szum(2)[..., None])
    w = np.sin(K.V*.34+K.U*.05+2.2*K.szum(26)); T_ = T_*(1+.018*w[..., None])
    S_ = rgb('#A98A7E')*(1+.05*K.szum(1.2)[..., None]+.05*K.szum(9)[..., None]); N_ = rgb('#DCC7B6')*(1+.035*K.szum(1.4)[..., None]+.03*K.szum(14)[..., None]+.03*np.sin(np.hypot(K.U, (K.V+200)*1.3)*.5+K.szum(18)*1.6)[..., None])
    kom = np.zeros((K.H, K.W)); L = np.c_[r.uniform(-140, 140, 900), r.uniform(-25, 52, 900)]
    for x, y in L:
        j, k = int((y-K.g[1])*K.px), int((x-K.g[0])*K.px)
        if sn[j, k] < .98: continue
        a, bb, fi = r.uniform(1., 1.9), r.uniform(.7, 1.1), r.uniform(0, 3.1); q = slice(max(0, j-14), j+15), slice(max(0, k-14), k+15); u, v = K.U[q]-x, K.V[q]-y; m = 1-((u*np.cos(fi)+v*np.sin(fi))/a)**2-((v*np.cos(fi)-u*np.sin(fi))/bb)**2; kom[q] = np.maximum(kom[q], np.clip(m*1.6, 0, 1))
    S_ = S_*(1-.8*kom[..., None])+rgb('#3A2A28')*(.8*kom)[..., None]
    od_, sn_, na_ = (x[..., None] for x in (od, sn, na)); C = (T_*od_+S_*sn_+N_*na_)/np.maximum(od_+sn_+na_, 1e-3); br = np.exp(-(nd.distance_transform_edt(caly > .5)/K.px/1.6)**2); C = C*(1-.36*br[..., None])
    gr = np.abs(np.gradient(nd.gaussian_filter(od, 2))[0])+np.abs(np.gradient(nd.gaussian_filter(sn, 2))[0]); C = C*(1-.9*np.clip(gr, 0, .22)[..., None]); K.kladz(np.clip(C, 0, 1), caly, 3, 3); K.zapisz('odnoga-tkanka', 'Odnoga mózgu w poprzek: pęczki włókien, istota czarna, skrawek nakrywki.')

if __name__ == '__main__':
    for x in sys.argv[1:]: globals()[x]()
