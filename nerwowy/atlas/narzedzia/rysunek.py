"""Szybki podgląd bez przeglądarki: rzut równoległy brył ciała i nerwów z podziałką w milimetrach (z obrazka da się odczytać współrzędne).

    from rysunek import *
    W = Widok(az=0, el=0, srodek=(200, -80, 1200), szer=260, wys=360, px=900)   # az 0 = od przodu, 90 = od lewego boku, 180 = od tyłu
    W.bryly(['kosc-ramienna', 'lopatka'])                       # pełne;  W.bryly([...], duch=.2) – półprzezroczyste
    W.rura(P, r, kolor, nazwa='n. promieniowy')                 # nerw; zakryte odcinki rysują się blado
    W.punkt(p, 'kłykieć');  W.zapisz('x.png');  arkusz([W1, W2], 'ark.png')
"""
import sys
from pathlib import Path
import numpy as np, numba as nb
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, str(Path(__file__).resolve().parent))
import cialo as C

BARWY = dict(kosc=(.90, .87, .80), chrzastka=(.72, .80, .86), miesien=(.74, .45, .42), sciegno=(.86, .84, .78), narzad=(.80, .62, .56), mozg=(.86, .74, .72), oko=(.8, .85, .9), skora=(.92, .80, .72), zyla=(.45, .52, .75), zenskie=(.85, .62, .66))
KROJE = ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf']


def kroj(r):
    for k in KROJE:
        if Path(k).exists(): return ImageFont.truetype(k, r)
    return ImageFont.load_default(r)


@nb.njit(cache=True, fastmath=True)
def _raster(X, Y, Z, N, A, T, nrT, zb, nb_, ab, ib, H, W, tyl):
    """bufor głębi najbliższej warstwy: normalna, ao, numer obiektu"""
    for k in range(len(T)):
        a, b, c = T[k]; xa, ya, xb, yb, xc, yc = X[a], Y[a], X[b], Y[b], X[c], Y[c]
        P = (xb-xa)*(yc-ya)-(xc-xa)*(yb-ya)
        if P == 0 or (P > 0 and not tyl): continue                       # ekran ma y w dół, więc przód ma pole ujemne
        x0 = max(0, int(np.floor(min(xa, xb, xc)))); x1 = min(W-1, int(np.ceil(max(xa, xb, xc)))); y0 = max(0, int(np.floor(min(ya, yb, yc)))); y1 = min(H-1, int(np.ceil(max(ya, yb, yc))))
        if x0 > x1 or y0 > y1: continue
        q = 1/P
        for y in range(y0, y1+1):
            for x in range(x0, x1+1):
                px, py = x+.5, y+.5; w0 = ((xb-px)*(yc-py)-(xc-px)*(yb-py))*q; w1 = ((xc-px)*(ya-py)-(xa-px)*(yc-py))*q; w2 = 1-w0-w1
                if w0 < -1e-6 or w1 < -1e-6 or w2 < -1e-6: continue
                z = w0*Z[a]+w1*Z[b]+w2*Z[c]
                if z < zb[y, x]:
                    zb[y, x] = z; ab[y, x] = w0*A[a]+w1*A[b]+w2*A[c]; ib[y, x] = nrT[k]
                    for j in range(3): nb_[y, x, j] = w0*N[a, j]+w1*N[b, j]+w2*N[c, j]


def siatka_rury(P, r, boki=10):
    """siatka rury wzdłuż osi (ramka równoległa) z zaokrąglonym końcem"""
    P = np.asarray(P, float); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); T = np.gradient(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]
    n = np.cross(T[0], [0, 0, 1.]); n = np.cross(T[0], [0, 1., 0]) if np.linalg.norm(n) < .1 else n; a = np.linspace(0, 2*np.pi, boki, endpoint=False); V, Q = [], []
    for i in range(len(P)):
        n = n-T[i]*np.dot(n, T[i]); n /= max(np.linalg.norm(n), 1e-9); b = np.cross(T[i], n); k = np.cos(a)[:, None]*n+np.sin(a)[:, None]*b; V.append(P[i]+r[i]*k); Q.append(k)
    m = len(P); i = np.arange(m-1)[:, None]*boki; j = np.arange(boki)[None]; j2 = (j+1) % boki
    F = np.concatenate([np.stack([i+j, i+j2, i+boki+j], -1).reshape(-1, 3), np.stack([i+j2, i+boki+j2, i+boki+j], -1).reshape(-1, 3)])
    return np.concatenate(V), F.astype('i4'), np.concatenate(Q)


class Widok:
    def __init__(s, az=0, el=0, srodek=(0, -90, 800), szer=900, wys=None, px=900, ss=2, tytul=None, przekroj=None):
        """szer/wys w mm; px = szerokość obrazu; przekroj = (punkt, normalna): chowa to, co po stronie normalnej (np. ((40,0,0),(1,0,0)))"""
        a, e = np.radians(az), np.radians(el); s.R = np.array([np.cos(a), np.sin(a), 0]); s.U = np.array([-np.sin(a)*np.sin(e), np.cos(a)*np.sin(e), np.cos(e)]); s.F = np.array([-np.sin(a)*np.cos(e), np.cos(a)*np.cos(e), -np.sin(e)])
        s.az, s.el, s.c, s.szer, s.wys = az, el, np.array(srodek, float), szer, wys or szer; s.W, s.H, s.ss, s.sk = px, int(px*s.wys/szer), ss, px/szer; s.tytul = tytul or f'az {az} el {el}'
        s.pelne, s.duchy, s.rury, s.pkt, s.lin, s.prz = [], [], [], [], [], przekroj
    def rzut(s, P):
        """mm → piksele obrazu i głębokość"""
        Q = np.atleast_2d(np.asarray(P, float))-s.c; return np.stack([s.W/2+(Q@s.R)*s.sk, s.H/2-(Q@s.U)*s.sk, Q@s.F], 1)
    def bryly(s, ids, str_='L', kolor=None, duch=None, obie=False):
        """ids: lista identyfikatorów, nazwa grupy ('kosc', 'miesien'…) albo jeden identyfikator"""
        if isinstance(ids, str): ids = C.grupa(ids, str_) if ids in BARWY else [ids]
        for i in ids:
            for st in ([str_, 'P'] if obie else [str_]):
                try: v, t, n, ao = C._jedna(i, st); o = C._szukany(i, st)[1]
                except KeyError: print('brak bryły', i, file=sys.stderr); continue
                if obie and st == 'P' and o['str'] != 'P': continue
                q = s.rzut(v); 
                if q[:, 0].max() < 0 or q[:, 0].min() > s.W or q[:, 1].max() < 0 or q[:, 1].min() > s.H: continue
                (s.pelne if duch is None else s.duchy).append((v, t, n, ao, kolor or BARWY.get(o['g'], (.8, .8, .8)), duch or 1))
        return s
    def siatka(s, v, t, kolor=(.8, .8, .8), duch=None):
        n = np.zeros_like(v, dtype=float); f = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]])
        for k in range(3): np.add.at(n, t[:, k], f)
        n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; (s.pelne if duch is None else s.duchy).append((np.asarray(v, 'f4'), t, n, np.ones(len(v), 'f4'), kolor, duch or 1)); return s
    def rura(s, P, r=1.5, kolor=(.93, .68, .10), nazwa=None, u=.5): s.rury.append((np.asarray(P, float), r, kolor, nazwa, u)); return s
    def punkt(s, p, nazwa='', kolor=(20, 80, 200)): s.pkt.append((np.asarray(p, float), nazwa, kolor)); return s
    def linia(s, P, kolor=(60, 60, 200)): s.lin.append((np.asarray(P, float), kolor)); return s
    def _warstwa(s, L, tyl=False):
        H, W = s.H*s.ss, s.W*s.ss; zb = np.full((H, W), 1e9, 'f4'); nb_ = np.zeros((H, W, 3), 'f4'); ab = np.zeros((H, W), 'f4'); ib = np.full((H, W), -1, 'i4')
        for k, (v, t, n, ao, _, _) in enumerate(L):
            if s.prz is not None:
                z = (v-np.array(s.prz[0], float))@np.array(s.prz[1], float) <= 0; t = t[z[t].all(1)]
                if not len(t): continue
            q = s.rzut(v); _raster(q[:, 0].astype('f4')*s.ss, q[:, 1].astype('f4')*s.ss, q[:, 2].astype('f4'), n.astype('f4'), ao.astype('f4'), t.astype('i4'), np.full(len(t), k, 'i4'), zb, nb_, ab, ib, H, W, tyl or s.prz is not None)
        return zb, nb_, ab, ib
    def obraz(s):
        L1 = s.R*-.45+s.U*.62-s.F*.64; L1 /= np.linalg.norm(L1)
        def swiatlo(n, ao, kol):
            n = n/np.maximum(np.linalg.norm(n, axis=-1), 1e-6)[..., None]; n = np.where((n@s.F)[..., None] > 0, -n, n); d = np.clip((n@L1+.35)/1.35, 0, 1); f = 1-np.clip(-(n@s.F), 0, 1); return np.clip(kol*((.42+.68*d)*(.45+.55*ao))[..., None]*(1-.35*f[..., None]**3), 0, 1), f
        H, W = s.H*s.ss, s.W*s.ss; g = np.linspace(0, 1, H)[:, None, None]; im = np.broadcast_to(np.array([.985, .98, .99])*(1-g)+np.array([.93, .925, .95])*g, (H, W, 3)).copy()
        zb, nb_, ab, ib = s._warstwa(s.pelne); m = ib >= 0
        if m.any():
            kol = np.array([q[4] for q in s.pelne])[ib[m]]; c, _ = swiatlo(nb_[m], ab[m], kol); im[m] = c
            e = np.zeros_like(m)                                                 # cienki obrys na uskokach głębi
            for ax in (0, 1): d = np.abs(np.diff(np.where(m, zb, 1e4), axis=ax)); k = d > 6; e |= np.pad(k, ((0, 1), (0, 0)) if ax == 0 else ((0, 0), (0, 1)))
            im[e] *= .62
        zr = np.full((H, W), 1e9, 'f4')
        if s.rury:
            R = []
            for P, r, kol, _, _ in s.rury: v, t, n = siatka_rury(P, np.maximum(np.atleast_1d(r), .75/s.sk)); R.append((v, t, n, np.ones(len(v)), kol, 1))
            zr, nr, ar, ir = s._warstwa(R, True); m = ir >= 0; kol = np.array([q[4] for q in R])[ir[m]]; c, f = swiatlo(nr[m], ar[m], kol); wid = zr[m] < zb[m]+.3; al = np.where(wid, 1, .38)[:, None]; c = np.where(wid[:, None], c*(1-.45*np.clip(f-.55, 0, 1)[:, None]), kol*.8); im[m] = im[m]*(1-al)+c*al
        if s.duchy:
            zd, nd, ad, idn = s._warstwa(s.duchy); m = (idn >= 0) & (zd < np.minimum(zb, 1e8)); kol = np.array([q[4] for q in s.duchy])[idn[m]]; a0 = np.array([q[5] for q in s.duchy])[idn[m]]; c, f = swiatlo(nd[m], ad[m], kol); al = np.clip(a0+(1-a0)*.75*f**2.2, 0, 1)[:, None]; im[m] = im[m]*(1-al)+c*al
        o = Image.fromarray((np.clip(im, 0, 1)*255).astype('u1')).resize((s.W, s.H), Image.LANCZOS); s._opisy(o, zb); return o
    def _opisy(s, o, zb):
        d = ImageDraw.Draw(o); k = kroj(12); kr = next(q for q in (1, 2, 5, 10, 20, 50, 100, 200) if q*s.sk >= 38); osie = 'xyz'
        def os_(kier, ile, poziom):                                       # podziałka tej osi ciała, która jest najbliżej kierunku brzegu
            j = int(np.argmax(np.abs(kier)))
            if abs(kier[j]) < .8: return
            a = s.c[j]-ile/2/s.sk/abs(kier[j]); b = s.c[j]+ile/2/s.sk/abs(kier[j]); q = np.ceil(a/kr)*kr
            while q <= b:
                p = ((q-s.c[j])/1)*kier[j]*s.sk; 
                if poziom: x = s.W/2+p; d.line([(x, s.H-6), (x, s.H)], fill=(90, 80, 110)); d.text((x, s.H-20), f'{q:.0f}', fill=(90, 80, 110), font=k, anchor='mt')
                else: y = s.H/2-p; d.line([(0, y), (6, y)], fill=(90, 80, 110)); d.text((9, y), f'{q:.0f}', fill=(90, 80, 110), font=k, anchor='lm')
                q += kr
            if poziom: d.text((s.W-6, s.H-24), osie[j]+' mm', fill=(90, 80, 110), font=k, anchor='rb')
            else: d.text((6, 22), osie[j]+' mm', fill=(90, 80, 110), font=k)
        os_(s.R, s.W, True); os_(s.U, s.H, False); d.text((6, 4), s.tytul, fill=(50, 40, 70), font=kroj(14))
        for P, kol in s.lin: d.line([tuple(q[:2]) for q in s.rzut(P)], fill=kol, width=1)
        zaj = []
        def podpis(x, y, t, kol):
            f = kroj(13); b = d.textbbox((0, 0), t, font=f); w, h = b[2]-b[0], b[3]-b[1]
            for dx, dy in ((8, -6), (8, 10), (-w-8, -6), (-w-8, 10), (8, -24), (8, 26), (-w-8, -24), (-w-8, 26), (8, 42), (-w-8, 42)):
                q = (x+dx, y+dy-h/2, x+dx+w, y+dy+h/2)
                if q[0] > 0 and q[2] < s.W and q[1] > 0 and q[3] < s.H and not any(q[0] < z[2]+2 and q[2] > z[0]-2 and q[1] < z[3]+2 and q[3] > z[1]-2 for z in zaj): break
            zaj.append(q); d.line([(x, y), (q[0]-2 if q[0] > x else q[2]+2, y+dy)], fill=kol); d.text((q[0], y+dy), t, fill=(20, 10, 40), font=f, anchor='lm', stroke_width=3, stroke_fill=(255, 255, 255))
        for P, r, kol, naz, u in s.rury:
            if not naz: continue
            q = s.rzut(P); w = np.where((q[:, 0] > 10) & (q[:, 0] < s.W-10) & (q[:, 1] > 10) & (q[:, 1] < s.H-10))[0]
            if len(w): x, y, _ = q[w[int(u*(len(w)-1))]]; podpis(x, y, naz, tuple(int(c*160) for c in kol))
        for p, naz, kol in s.pkt:
            x, y, z = s.rzut(p)[0]
            if 0 <= x < s.W and 0 <= y < s.H:
                d.ellipse([x-3, y-3, x+3, y+3], fill=kol, outline=(255, 255, 255))
                if naz: podpis(x, y, naz, kol)
    def zapisz(s, plik): s.obraz().save(plik); return plik


def arkusz(widoki, plik, kol=None, jakosc=88):
    """kilka widoków na jednym obrazku"""
    I = [w if isinstance(w, Image.Image) else w.obraz() for w in widoki]; kol = kol or min(len(I), 3); rz = [I[i:i+kol] for i in range(0, len(I), kol)]; W = max(sum(i.width+6 for i in r) for r in rz); H = sum(max(i.height for i in r)+6 for r in rz); o = Image.new('RGB', (W, H), (120, 110, 135)); y = 0
    for r in rz:
        x = 0
        for i in r: o.paste(i, (x, y)); x += i.width+6
        y += max(i.height for i in r)+6
    o.save(plik, quality=jakosc); return plik


# ——— przekrój przez ciało (jak warstwa tomografii): najlepszy sposób, żeby zobaczyć, między czym biegnie nerw ———
@nb.njit(cache=True)
def _odcinki(Q, T):
    """przecięcia trójkątów z płaszczyzną trzecia współrzędna = 0 → [x0, y0, x1, y1]"""
    W = np.empty((len(T), 4)); n = 0
    for k in range(len(T)):
        m = 0; q = np.empty(4)
        for j in range(3):
            a, b = T[k, j], T[k, (j+1) % 3]; za, zb = Q[a, 2], Q[b, 2]
            if (za < 0) != (zb < 0):
                t = za/(za-zb)
                if m < 2: q[2*m] = Q[a, 0]+(Q[b, 0]-Q[a, 0])*t; q[2*m+1] = Q[a, 1]+(Q[b, 1]-Q[a, 1])*t
                m += 1
        if m == 2: W[n] = q; n += 1
    return W[:n].copy()


@nb.njit(cache=True)
def _wypelnij(S, M, nr, nowy):
    """wypełnienie parzystością w wierszach; nowy: tylko wolne piksele"""
    H, W = M.shape
    for y in range(H):
        X = np.empty(64); n = 0; yc = y+.5
        for k in range(len(S)):
            y0, y1 = S[k, 1], S[k, 3]
            if (y0 <= yc) != (y1 <= yc) and n < 64: X[n] = S[k, 0]+(S[k, 2]-S[k, 0])*(yc-y0)/(y1-y0); n += 1
        X[:n].sort()
        for j in range(0, n-1, 2):
            for x in range(max(0, int(np.ceil(X[j]-.5))), min(W, int(np.floor(X[j+1]-.5))+1)):
                if not nowy or M[y, x] < 0: M[y, x] = nr


class Przekroj:
    """Przekrój płaszczyzną os = poziom: Przekroj('z', 1200, srodek=(190, -75), szer=130). Widok: z – od dołu jak w tomografii (przód u góry, lewa strona ciała po prawej); x – od lewego boku; y – od przodu.
    Można też podać dowolną płaszczyznę: Przekroj(punkt=(x,y,z), wzdluz=(kx,ky,kz), szer=60) – prostopadle do kierunku, np. nerwu."""
    def __init__(s, os='z', poziom=0, srodek=(0, 0), szer=150, px=700, punkt=None, wzdluz=None, nazwy=True, naczynia=True, str_='L', tytul=None):
        if punkt is not None:
            s.n = np.array(wzdluz, float); s.n /= np.linalg.norm(s.n); s.c = np.array(punkt, float); g = np.array([0, -1., 0]) if abs(s.n[1]) < .9 else np.array([0, 0, 1.]); s.U = g-s.n*(g@s.n); s.U /= np.linalg.norm(s.U); s.R = np.cross(s.U, s.n); s.R *= np.sign(s.R[np.argmax(np.abs(s.R))]); s.tytul = tytul or f'prostopadle w ({s.c[0]:.0f}, {s.c[1]:.0f}, {s.c[2]:.0f})'
        else:
            j = 'xyz'.index(os); s.n = np.eye(3)[j]; o = [k for k in range(3) if k != j]; s.c = np.zeros(3); s.c[j] = poziom; s.c[o[0]], s.c[o[1]] = srodek
            s.R, s.U = {'z': ((1, 0, 0), (0, -1, 0)), 'x': ((0, 1, 0), (0, 0, 1)), 'y': ((1, 0, 0), (0, 0, 1))}[os]; s.R, s.U = np.array(s.R, float), np.array(s.U, float); s.tytul = tytul or f'{os} = {poziom}'
        s.szer, s.px, s.sk, s.nazwy, s.str_, s.nacz = szer, px, px/szer, nazwy, str_, naczynia; s.nerwy, s.pkt = [], []
    def nerw(s, P, r=1.5, nazwa='', kolor=(235, 160, 0)): s.nerwy.append((np.asarray(P, float), np.atleast_1d(np.asarray(r, float)), nazwa, kolor)); return s
    def punkt(s, p, nazwa=''): s.pkt.append((np.asarray(p, float), nazwa)); return s
    def _q(s, P): d = np.asarray(P, float)-s.c; return np.stack([s.px/2+(d@s.R)*s.sk, s.px/2-(d@s.U)*s.sk, d@s.n], -1)
    def _przebicia(s, P, r):
        q = s._q(P); z = q[:, 2]; r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r)
        for i in np.where((z[:-1] < 0) != (z[1:] < 0))[0]: t = z[i]/(z[i]-z[i+1]); yield q[i, :2]+(q[i+1, :2]-q[i, :2])*t, r[i]
    def obraz(s):
        M = np.full((s.px, s.px), -1, 'i4'); ob = []; pol = s.szer*.75
        kolej = {'skora': 0, 'mozg': 3, 'narzad': 2, 'zenskie': 2, 'zyla': 5, 'miesien': 4, 'sciegno': 4, 'chrzastka': 6, 'kosc': 7, 'oko': 3}
        for (i, st), (p, o) in sorted(C.spis().items(), key=lambda a: kolej.get(a[1][1]['g'], 1)):
            b = np.array(o['b'][:3])-s.c
            if abs(b@s.n) > o['b'][3] or np.hypot(b@s.R, b@s.U) > o['b'][3]+pol: continue
            v, t = C.siatka(i, st); S = _odcinki(s._q(v), t)
            if len(S) < 3: continue
            m0 = M.copy(); _wypelnij(S, M, len(ob), False); w = M == len(ob)
            if o['g'] == 'skora': M[:] = np.where(w, len(ob), m0)
            if w.sum() > 12: ob.append((i+('' if st != 'P' else ' P'), o['g']))
            else: M[:] = m0
        kol = np.array([(246, 243, 250)]+[tuple(int(c*(255 if g != 'skora' else 250)) for c in (BARWY.get(g, (.8, .8, .8)) if g != 'skora' else (.97, .92, .87))) for _, g in ob], 'u1'); im = kol[M+1]
        e = np.zeros(M.shape, bool); e[:-1] |= M[:-1] != M[1:]; e[:, :-1] |= M[:, :-1] != M[:, 1:]; im = np.where(e[..., None], (90, 60, 70), im).astype('u1'); o = Image.fromarray(im); d = ImageDraw.Draw(o); f = kroj(11)
        kr = next(q for q in (1, 2, 5, 10, 20, 50, 100) if q*s.sk >= 38)
        for kier, poz in ((s.R, True), (s.U, False)):
            j = int(np.argmax(np.abs(kier)))
            if abs(kier[j]) < .8: continue
            a, b = sorted((s.c[j]-s.szer/2/kier[j], s.c[j]+s.szer/2/kier[j])); q = np.ceil(a/kr)*kr
            while q <= b:
                w = (q-s.c[j])*kier[j]*s.sk
                if poz: d.line([(s.px/2+w, s.px-6), (s.px/2+w, s.px)], fill=0); d.text((s.px/2+w, s.px-19), f'{q:.0f}', fill=(60, 50, 90), font=f, anchor='mt')
                else: d.line([(0, s.px/2-w), (6, s.px/2-w)], fill=0); d.text((9, s.px/2-w), f'{q:.0f}', fill=(60, 50, 90), font=f, anchor='lm')
                q += kr
            d.text((s.px-6, s.px-22) if poz else (6, 20), 'xyz'[j]+' mm', fill=(60, 50, 90), font=f, anchor='rb' if poz else 'la')
        if s.nazwy:
            for k, (i, g) in enumerate(ob):
                if g == 'skora': continue
                y, x = np.where(M == k)
                if len(x) > 160: j = np.argmin((x-x.mean())**2+(y-y.mean())**2); d.text((x[j], y[j]), i, fill=(40, 20, 60), font=f, anchor='mm', stroke_width=2, stroke_fill=(255, 255, 255))
        if s.nacz:
            for i, L in C._naczynia().items():
                for c in L:
                    if i.startswith('z-') and len(L) > 4: continue
                    for P in ([c['P'], c['P']*[-1, 1, 1]] if c['s'] == 'L' and c['lustro'] and not any(k['s'] == 'P' and k['cz'] == c['cz'] for k in L) and i not in ('t-podobojczykowa', 't-szyjna-wspolna') else [c['P']]):
                      for q, r in s._przebicia(P, c['r']):
                        if 0 < q[0] < s.px and 0 < q[1] < s.px:
                            R = max(2, r*s.sk); k = (200, 30, 35) if i[0] != 'z' else (60, 80, 190); d.ellipse([q[0]-R, q[1]-R, q[0]+R, q[1]+R], fill=k, outline=(255, 255, 255))
                            if r > .5: d.text((q[0]+R+2, q[1]), i, fill=k, font=kroj(9), anchor='lm', stroke_width=2, stroke_fill=(255, 255, 255))
        for P, r, naz, k in s.nerwy:
            for q, R in s._przebicia(P, r):
                R = max(3, R*s.sk); d.ellipse([q[0]-R, q[1]-R, q[0]+R, q[1]+R], fill=k, outline=(60, 30, 0))
                if naz: d.text((q[0]+R+3, q[1]), naz, fill=(130, 70, 0), font=kroj(12), anchor='lm', stroke_width=3, stroke_fill=(255, 255, 255))
        for p, naz in s.pkt: q = s._q(p); d.ellipse([q[0]-3, q[1]-3, q[0]+3, q[1]+3], fill=(0, 120, 60)); d.text((q[0]+6, q[1]), naz, fill=(0, 90, 40), font=kroj(12), anchor='lm', stroke_width=3, stroke_fill=(255, 255, 255))
        d.text((6, 4), s.tytul, fill=(50, 40, 70), font=kroj(14)); return o
