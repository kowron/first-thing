"""Malowane ściany klocków skóry: powierzchnia cięcia jak w preparacie (naskórek z warstwami komórek, brodawki, pęczki kolagenu, zraziki tłuszczu z przegrodami, powięź, mięsień, a w nich przecięte mieszki, gruczoły, naczynia i ciałko blaszkowate) → ../bryly/skora_sciany.npz, ../bryly/skora_obraz.webp.
Kształty warstw biorą się z tych samych funkcji co bryły (licz_skora.py, palec.py), a przecięte twory z samych brył (../bryly/skora.npz), więc obraz zgadza się z klockiem.
Cztery ściany są malowane: przednia i prawa klocka owłosionego, tylna i lewa klocka z opuszki palca; pozostałe cztery biorą obraz z bocznych, dopasowany do przebiegu warstw. python3 licz_sciany.py (ok. 2 min)"""
import sys; from pathlib import Path; TU = Path(__file__).resolve().parent; sys.path[:0] = [str(TU), str(TU.parent), str(TU.parent/'_obwod_robocze')]; sys.argv = sys.argv[:1]
T_ = (TU/'licz_skora.py').read_text(); exec(T_[:T_.index('def zraziki(')]); fp = falki(rng, 12, 9, 22); T_ = (TU/'palec.py').read_text(); exec(T_[:T_.index('SPp = pow2(p_sp)')])
from malarz_ciecia import Ciecie, wielokaty, trojkaty, miks, kl, gst; import trimesh; from trimesh.ray.ray_pyembree import RayMeshIntersector
A = {k[3:]: {**b, 'v': b['v']-P0} for k, b in wczytaj_tk('skora').items()}; PX = .04; Z0, Z1 = -54.3, 1.7; ZB = -46.05; POW = lambda x, y: -47.5+.35*fp(x, y)
def zwarty(L):
    """mięsień przywłosowy jako jeden spłaszczony pęczek, który dopiero u góry rozchodzi się na krótkie ścięgienka; L – pięć dawnych, osobnych pasm"""
    C = [np.asarray(v[:-2]).reshape(-1, 9, 3).mean(1) for v, t, n in L]; n = min(map(len, C)); C = np.array([c[np.linspace(0, len(c)-1, n).round().astype(int)] for c in C]); os_ = C.mean(0); u = np.linspace(0, 1, n); H = []; r_ = np.random.default_rng(len(os_))
    for k, (a_, b_) in enumerate([(0, 0), *[(np.cos(f), np.sin(f)) for f in np.linspace(0, 2*np.pi, 7, endpoint=False)]]): bok_ = .40*np.sin(np.pi*np.clip(u*.92+.10, 0, 1))**.7+.42*np.clip((u-.80)/.20, 0, 1)**1.5; H.append(rura(os_+np.c_[a_*bok_*.55, b_*bok_*.75, a_*bok_*.35], (.27*np.sin(np.pi*np.clip(u*.88+.10, 0, 1))**.55+.03)*r_.uniform(.9, 1.1), 9))
    return zloz(*H)
MPN = zloz(*[zwarty(MP[i:i+5]) for i in range(0, len(MP), 5)]); A['przywlosowe'] = dict(zip('vtn', MPN))
# ——— ściany: nazwa → (punkt na ścianie dla współrzędnej s, normalna, szerokość) ———
SC = {'przod': (lambda s: (s, np.full_like(s, -YM)), (0, -1, 0), XM), 'prawa': (lambda s: (np.full_like(s, XM), s), (1, 0, 0), YM), 'tyl': (lambda s: (s, np.full_like(s, YM)), (0, 1, 0), XM), 'lewa': (lambda s: (np.full_like(s, -XM), s), (-1, 0, 0), YM)}
SRW = lambda x, y: .35*fa(x, y)-1.5
# granice warstw od góry (z malejąco): nazwa warstwy leży między granicą swoją a następną
GRAN = {'': [('zrog', gora), ('ziarn', lambda x, y: gora(x, y)-.34), ('kolcz', lambda x, y: gora(x, y)-.58), ('podst', lambda x, y: sp_kol(x, y)+.25), ('brodawki', sp_kol), ('podbrodawkowa', lambda x, y: SRW(x, y)-.9), ('siateczkowata', lambda x, y: SRW(x, y)-4.6), ('tluszcz', gr_sp), ('powiez', lambda x, y: x*0+ZB), ('miesien', POW), (None, lambda x, y: x*0-54.2)],
    'p-': [('p-zrog', p_gora), ('p-jasna', b1), ('p-ziarn', b2), ('p-kolcz', b3), ('p-podst', lambda x, y: p_sp(x, y)+.41), ('p-brodawki', p_sp), ('p-podbrodawkowa', lambda x, y: x*0-9.9), ('p-siateczkowata', lambda x, y: x*0-13.2), ('tluszcz', gr_sp), ('powiez', lambda x, y: x*0+ZB), ('miesien', POW), (None, lambda x, y: x*0-54.2)]}
def granice(pre, sc, s):
    """wysokości granic na ścianie sc w punktach s; każda następna niżej od poprzedniej"""
    x, y = SC[sc][0](np.asarray(s, float)); G = np.array([f(x, y)*np.ones(len(s)) for _, f in GRAN[pre]]); return np.minimum.accumulate(G-np.arange(len(G))[:, None]*1e-3, axis=0)
def przekroj(k, sc, P):
    """maska: gdzie płaszczyzna ściany przecina bryłę k (liczba owinięć wzdłuż promienia, więc bryły mogą się przenikać)"""
    b = A[k]; f, n, w = SC[sc]; s, z = P.X-w, P.Y+Z0; n = np.array(n, float); m = trimesh.Trimesh(b['v'], b['t'], process=False); x, y = f(s.ravel()); Q = np.c_[x, y, z.ravel()]-n*.25; o = np.abs(b['v']@n-(w if False else (YM if n[1] else XM))) < 3; W = np.zeros(len(Q), int)
    if not o.any(): return W.reshape(P.ks) > 0
    u = b['v'][o][:, 0 if n[1] else 1]; zz = b['v'][o][:, 2]; j = np.flatnonzero((s.ravel() > u.min()-.3) & (s.ravel() < u.max()+.3) & (z.ravel() > zz.min()-.3) & (z.ravel() < zz.max()+.3)); R = RayMeshIntersector(m); fn = m.face_normals@n
    for c in np.array_split(j, max(1, len(j)//200000)):
        it, ir = R.intersects_id(Q[c], np.tile(n, (len(c), 1)), multiple_hits=True, max_hits=24); np.add.at(W, c[ir], np.sign(fn[it]).astype(int))
    return (W > 0).reshape(P.ks)
def komorki2(P, mm, dl, kat, fala, ziarno):
    """pola wydłużone wzdłuż kierunku kat (stopnie, może być tablicą): (odległość od brzegu, numer, położenie w poprzek)"""
    r = np.random.default_rng(ziarno); a = np.radians(kat); w = fala*P.szum(6*mm); X_, Y_ = P.X+w*.9*mm, P.Y+w*.6*mm+.35*fala*mm*P.szum(2.2*mm); u, v = X_*np.cos(a)+Y_*np.sin(a), -X_*np.sin(a)+Y_*np.cos(a); L = 1.6*(P.szer+P.wys); n = int(L*L/(mm*dl)*1.0); Q = np.c_[r.uniform(-L, L, n*4)/dl, r.uniform(-L, L, n*4)/mm]; q = np.stack([u/dl, v/mm], -1).reshape(-1, 2); d, i = cKDTree(Q).query(q, k=2, workers=-1); return ((d[:, 1]-d[:, 0])*mm/2).reshape(P.ks), i[:, 0].reshape(P.ks), (v/mm-Q[i[:, 0], 1].reshape(P.ks))
def kolagen(P, mm, ziarno, jasno='#EFD9CB', srednio='#DDB3A2', szpara='#B9806F'):
    """skóra właściwa: przeplecione, faliste pęczki kolagenu – jedne wzdłuż cięcia, z prążkami włókien, inne przecięte w poprzek"""
    a1, i1, p1 = komorki2(P, mm, mm*5.5, 14, .8, ziarno); a2, i2, p2 = komorki2(P, mm*.9, mm*4.5, -21, .8, ziarno+1); a3, i3, p3 = komorki2(P, mm*.85, mm*1.1, 0, .5, ziarno+2); w1_, w2_ = P.szum(mm*2.6), P.szum(mm*2.2); m1 = gst(-.12, .12, w1_); m3 = gst(1.05, 1.25, w2_)
    def war(a, i, p, pr): L = P.los(i % 9973, 1.3); s = np.sin(p*17+4*L+1.2*P.szum(.9))*pr; b = miks(srednio, jasno, kl(.42+.34*(L-.5)+.16*s+.25*gst(0, mm*.3, a))); return miks(b, szpara, np.exp(-(a/(.075*mm+.03))**2)*(.30+.55*P.los(i % 7919, 2.2))), .34+.36*np.sqrt(kl(a/(mm*.4)))+.05*s
    A1, H1 = war(a1, i1, p1, 1.); A2, H2 = war(a2, i2, p2, 1.); A3, H3 = war(a3, i3, p3, .25); b = A1*m1[..., None]+A2*(1-m1[..., None]); h = H1*m1+H2*(1-m1); b = b*(1-m3[..., None])+A3*m3[..., None]; h = h*(1-m3)+H3*m3; return b*(1+.02*P.szum(.16)[..., None]), h
def jaderka(P, m, na_mm2, r, barwa, ziarno, spl=1.6, moc=.75):
    """jądra komórek rozsiane w polu m"""
    q = np.random.default_rng(ziarno); n = int(P.szer*P.wys*na_mm2); C = np.c_[q.uniform(0, P.szer, n), q.uniform(0, P.wys, n)]; f = q.uniform(0, np.pi, n); d, i = cKDTree(C).query(np.stack([P.X, P.Y], -1).reshape(-1, 2), distance_upper_bound=r*spl*1.6); ok = np.isfinite(d); i = np.minimum(i, n-1); dx, dy = P.X.ravel()-C[i, 0], P.Y.ravel()-C[i, 1]; u, v = dx*np.cos(f[i])+dy*np.sin(f[i]), -dx*np.sin(f[i])+dy*np.cos(f[i]); e = np.where(ok, np.hypot(u/(r*spl), v/r), 9).reshape(P.ks); P.klad(gst(1.15, .75, e)*m*moc, barwa)
def nablonek(P, m, mm, barwa, brzeg, jadro, ani=(1., 1.), gdzie=1.):
    """wieloboczne komórki z jaśniejszą granicą i jądrem"""
    d, i, r = P.komorki(mm, ani, .25); L = P.los(i); b = miks(barwa[0], barwa[1], kl(.45+.7*(L-.5)+.10*P.szum(.5))); b = miks(b, brzeg, np.exp(-(d/(.09*mm+.012))**2)*.75); b = miks(b, jadro, gst(.36, .22, r)*.62*gdzie); P.klad(m, b, .45+.22*np.sqrt(kl(d/(.4*mm)))+.03*(L-.5))
def naskorek(P, G, pre):
    """warstwy naskórka od powierzchni; G – maski warstw, D – głębokość"""
    if not pre:
        d = G['zrog'][1]; w = np.sin(d*46+2.4*P.szum(1.6, 3.)+.8*P.szum(.3)); P.klad(G['zrog'][0], miks('#EBD3BA', '#D2A88D', kl(.40+.32*w+.12*P.szum(.6))), .5+.16*w); nablonek(P, G['ziarn'][0], .26, ('#C39A93', '#A87C7C'), '#D9B8AC', '#7E565E', (1.9, .75)); jaderka(P, G['ziarn'][0], 26, .024, '#6E4A56', 3, 1., .6); nablonek(P, G['kolcz'][0], .25, ('#E6B9A9', '#D9A093'), '#F1D6C8', '#96606A', (1.25, .9)); nablonek(P, G['podst'][0], .17, ('#B97F74', '#A2675F'), '#D0A092', '#6F4450', (.75, 1.35))
    else:
        d = G['p-zrog'][1]; f = d*4.6+1.5*P.szum(3.5, 2.5)+.45*P.szum(.7, 3.); w = .5+.5*np.sin(f*2*np.pi); b = miks('#EFDDC0', '#DDBB95', kl(.30+.42*w**3+.16*P.szum(2.)+.25*gst(1.2, 0, d))); b = miks(b, '#C49A72', gst(1.6, 2.6, P.szum(.16, 9.))*.30); P.klad(G['p-zrog'][0], b, .42+.20*(1-w**3)); P.klad(G['p-jasna'][0], miks('#F6EBD6', '#EAD6BA', kl(.4+.25*P.szum(.35, 8.))), .66)
        nablonek(P, G['p-ziarn'][0], .34, ('#C8A096', '#AE8280'), '#DDBFB2', '#7E565E', (1.9, .75)); jaderka(P, G['p-ziarn'][0], 34, .030, '#6A4552', 3, 1., .7); nablonek(P, G['p-kolcz'][0], .33, ('#EBC1B0', '#DDA799'), '#F6E0D3', '#9A6670', (1.1, .95)); nablonek(P, G['p-podst'][0], .23, ('#BD8478', '#A66C63'), '#D6A99A', '#6F4450', (.7, 1.4))
def przekroje(P, sc, pre):
    """naczynia, nerwy i gruczoły przecięte ścianą – z samych brył; zwraca maski tych, które mają swoją nazwę"""
    M = {}
    def rurowe(L, sciana_, swiatlo, gr, krew=None, moc=1.):
        m = np.logical_or.reduce([przekroj(k, sc, P) for k in L if k in A]); m = nd.gaussian_filter(m.astype('f4'), .16/PX) > .5; d = nd.gaussian_filter(P.odl(m), .9); z = .7*PX; P.klad(gst(.32, .02, nd.distance_transform_edt(~m)*PX)*(~m)*.55, '#E6CDB9', .5); P.klad(m*moc, sciana_, .62); P.klad(gst(gr-z, gr+z, d)*moc, swiatlo, .22); krew and P.klad(gst(gr+.02, gr+.30, d)*.7*moc, krew, .16); P.klad(m*np.exp(-(d/.05)**2)*.5, '#8A5E50'); return m
    if pre == '': rurowe(['chl-podskorny', 'chl-gleb', 'chl-podnask'], '#CDB79C', '#EADFCB', .06)
    rurowe(['zyl-skorna']+(['zyl-podbr'] if not pre else []), '#BFA3A0', '#7A7592', .10, '#5C587C'); rurowe(['tet-skorna', 'tet-powiez']+(['tet-podbr'] if not pre else []), '#DDA996', '#AE544A', .17, '#863831')
    if not pre: rurowe(['klebki-nacz'], '#D3978A', '#9E463F', .10)
    m = przekroj('nerwy', sc, P) if not pre else np.zeros(P.ks, bool); d = P.odl(m); P.klad(m, '#EBDCB6', .6); P.klad(gst(.05, .11, d)*(P.komorki(.16)[2] < .42), '#D3B15F', .7)
    for k in ((pre+'pot-cialo'), (pre+'pot-przewod'), (pre+'pot-sruba')):
        m = przekroj(k, sc, P); M[k] = m; d = P.odl(m); g = .20 if 'cialo' in k else .11; P.klad(gst(.30, .02, nd.distance_transform_edt(~m)*PX)*(~m)*.5, '#EBD2C2', .5); e, i, r = P.komorki(.15); b = miks('#D7A3A0', '#C08487', kl(.4+.6*(P.los(i)-.5))); b = miks(b, '#7F4C5C', gst(.42, .25, r)*.6); P.klad(m, b, .6); P.klad(gst(g-.03, g+.04, d), '#F0DDCF', .22); P.klad(m*np.exp(-(d/.04)**2)*.5, '#8C5A58')
    if sc in ('przod', 'prawa') and not pre:
        m = przekroj('przywlosowe', sc, P); m = nd.binary_closing(np.pad(m, 12), iterations=8)[12:-12, 12:-12] | m; M['przywlosowe'] = m; a_, i_, p_ = komorki2(P, .16, 2.4, 62, .5, 71); b = miks('#BF7C6C', '#A05A4E', kl(.45+.8*(P.los(i_)-.5))); b = miks(b, '#DDAE9C', np.exp(-(a_/.03)**2)*.8); P.klad(m, b, .45+.2*kl(a_/.07)); jaderka(P, m, 7, .035, '#6B3A40', 9, 3., .7)
        m = przekroj('lojowe', sc, P) & ~M.get('_mieszek', np.zeros(P.ks, bool)); M['lojowe'] = m; d = P.odl(m); e, i, r = P.komorki(.42, (1, 1), .4); L = P.los(i); b = miks('#F3E5BF', '#E3CB95', kl(.42+.7*(L-.5)+.16*np.sin(P.szum(.12)*3))); b = miks(b, '#C7A266', np.exp(-(e/.04)**2)*.6); b = miks(b, '#9C6E58', gst(.22, .12, r)*.6); P.klad(m, b, .42+.25*np.sqrt(kl(e/.2))); P.klad(m*gst(.17, .07, d), '#C99A7C', .5); P.klad(m*np.exp(-(d/.04)**2)*.55, '#9A6A54')
    return M
def mieszek(P):
    """mieszek włosa przecięty wzdłuż (włos 1 stoi na przedniej ścianie): pochewki, włos z rdzeniem, cebulka i brodawka"""
    x, z = P.X-XM, P.Y+Z0; Q = np.stack([x, np.full_like(x, -17.), z], -1).reshape(-1, 3); dd, i = cKDTree(w1['A']).query(Q, workers=-1); r = r_m(w1['t'], w1['L'])[i]; ro = (dd/r).reshape(P.ks); dd = dd.reshape(P.ks); r = r.reshape(P.ks); m = (ro < 1) & (z < gora(x, np.full_like(x, -17.))-.02); e = w1['A'][-1]; dl = e-w1['A'][-8]; dl /= np.linalg.norm(dl); al = ((Q-e)@dl); rp = np.linalg.norm(Q-e-al[:, None]*dl, axis=1).reshape(P.ks); al = al.reshape(P.ks); ceb = (rp-np.interp(al, [-5.2, -3.6, -2.2, -1.2, -.4, .1], [.42, .85, 1.5, 1.9, 1.7, .6]) < 0) & (al < .1) & (al > -5.); brod = (rp-np.interp(al, [-2.1, -1.6, -.8, 0, .4], [.05, .5, .72, .5, .45]) < 0) & (al > -2.1) & (al < .35)
    P.klad(m, *kolagen(P, .35, 40, '#EFDCCD', '#DDB9A8')); nablonek(P, m & (ro < .84), .19, ('#E3B4A2', '#CF9484'), '#F0D3C4', '#8E5660', (.8, 1.2)); P.klad(m*gst(.50, .47, ro)*gst(.33, .36, ro), miks('#F2E2BE', '#DDBE8C', kl(.5+.4*P.szum(.12, 1.)))); P.klad(m*np.exp(-((ro-.84)/.025)**2)*.8, '#B98473'); wl = (m | ((ro < 1) & (z < .35))) & (dd < .42) & ~(al > -3.); b = miks('#6B4C39', '#4A3226', kl(.5+.3*P.szum(.10)+.8*gst(.18, .40, dd))); b = miks(b, '#8A6A50', gst(.13, .06, dd)*.6); P.klad(wl, b, .7-.2*gst(.2, .42, dd))
    c_ = ceb & (m | (al > -3)); nablonek(P, c_, .16, ('#9C6A58', '#7C4C40'), '#B98672', '#4E2E30', (.8, 1.2)); P.klad(c_*gst(-2.6, -4.4, al)*(rp < .42), '#5A3E30', .6); P.klad(brod, miks('#E0A392', '#CC8676', kl(.5+.2*P.szum(.3))), .5); jaderka(P, brod, 14, .04, '#8E4E50', 12); P.klad(brod*gst(1.0, 1.4, P.szum(.28))*.8, '#9C3F38'); P.klad((np.exp(-(P.odl(brod)/.05)**2)*brod)*.6, '#8A4B40'); wsz = m | c_ | brod; P.klad(wsz*np.exp(-(P.odl(wsz)/.06)**2)*.5, '#A87462'); return dict(mieszek1=wsz & ~c_ & ~brod & ~wl, cebulka1=c_ & ~brod & ~wl, brodawka1=brod, wlos=wl)
def cialko(P, c, bok=1):
    """ciałko blaszkowate przecięte przez środek: torebka, coraz gęstsze blaszki, kolba wewnętrzna z włóknem osiowym"""
    x, z = (P.X-XM-c[0])*bok, P.Y+Z0-c[2]; e = np.sqrt((x/PA)**2+(z/PC)**2); f = np.arctan2(z/PC, x/PA); e = e*(1+.012*np.sin(3*f+1)+.010*np.sin(5*f)); m = e < 1; nr = 13.*(1-np.maximum(1-e, 0)**1.25); fala = .10*P.szum(.7); k = nr+fala; lam = np.abs(((k+.5) % 1)-.5); gru = .10+.05*P.zmienna(1.2, 0, 1); b = miks('#F0E4D3', '#E2CDB9', kl(.45+.35*np.sin(np.floor(k+.5)*2.1)+.15*P.szum(.3))); lin = np.exp(-(lam/gru)**2); b = miks(b, '#B08D78', lin*.85); h = .60-.30*lin; P.klad(gst(1.09, 1.0, e), '#D9BFA6', .5); P.klad(m, b, h)
    jaderka(P, m & (lam < .22) & (e > .3), 7, .035, '#7E5560', 21, 3., .6); kol = np.hypot(np.maximum(np.abs(x+.4)-PA*.46, 0), z) < .62; P.klad(gst(.05, .0, -(P.odl(kol)-.0)+.05)*kol, miks('#EAD0BE', '#D9B5A2', kl(.5+.35*np.sin(z*26)+.1*P.szum(.3))), .55); P.klad(kol*np.exp(-(P.odl(kol)/.06)**2)*.6, '#A67C6A'); os = (np.abs(z+.05*np.sin(x*2.)) < .10) & (x > -PA*.42) & (x < PA*1.02); P.klad(nd.gaussian_filter(os.astype('f4'), 1.), '#D3AA58', .75); P.klad(gst(.05, .0, np.abs(e-.985))*.7, '#A98067'); return m
def dotykowe(P):
    """ciałka dotykowe w co drugiej brodawce przeciętej ścianą: torebka, poprzecznie ułożone komórki i wijące się między nimi włókno; w pozostałych brodawkach pętle naczyń"""
    M, N_ = np.zeros(P.ks, bool), np.zeros(P.ks, bool)
    for p in TYL[::2]:
        zt = float(p_sp(*p)); x, z = P.X-XM-p[0], P.Y+Z0-(zt-.92); e = np.sqrt((x/.47)**2+(z/.86)**2); m = e < 1
        if not m.any(): continue
        w = z*6.2+.5*np.sin(x*7+p[0]); L = .5+.5*np.sin(w*2*np.pi/1.15); P.klad(gst(1.16, 1.0, e), '#C99C8C', .5); P.klad(m, miks('#F6E9DA', '#C99A86', L), .45+.2*L); P.klad(m*gst(.80, .95, L)*(P.szum(.10) > .2)*.7, '#8A5964'); wi = np.abs(x-.24*np.sin(z*8.5)) < .045; P.klad(wi*(e < .86)*.95, '#CF9F45', .75); P.klad(np.exp(-((e-.96)/.06)**2)*.7, '#A4736A'); M |= m
        n_ = (np.abs(x-.10*np.sin(z*2.1)-.12*(z < 0)) < .055) & (z < -.7) & (z > -3.4); P.klad(nd.gaussian_filter(n_.astype('f4'), .7), '#D6AE5C', .7)
    for p in TYL[1::2]:
        zt = float(p_sp(*p)); x, z = P.X-XM-p[0], P.Y+Z0-zt; h = np.where(z > -.62, np.abs(np.hypot(x, z+.62)-.20), np.abs(np.abs(x)-.20-.04*np.sin(z*3))); m = (h < .065) & (z > -3.4) & (z < -.2); P.klad(nd.gaussian_filter((h < .13).astype('f4')*(z > -3.4)*(z < -.2), .8)*.7, '#E3B5A5', .5); P.klad(nd.gaussian_filter(m.astype('f4'), .6), miks('#B0605A', '#85687C', gst(-.05, .05, x)), .62); N_ |= (np.abs(x) < .42) & (z > -3.3) & (z < -.25)
    return M, N_
def maluj(sc, pre):
    f, n, w = SC[sc]; P = Ciecie(2*w, Z1-Z0, PX, {'przod': 51, 'prawa': 52, 'tyl': 53, 'lewa': 54}[sc]); s = P.X[:, 0]-w; z = P.Y+Z0; Gz = granice(pre, sc, s); nz = [q for q, _ in GRAN[pre]]; G = {q: ((z <= Gz[i][:, None]) & (z > Gz[i+1][:, None]), Gz[i][:, None]-z, z-Gz[i+1][:, None]) for i, q in enumerate(nz[:-1])}; g0, gs, gg = Gz[0][:, None], Gz[nz.index(pre+'brodawki')][:, None], Gz[nz.index('tluszcz')][:, None]
    P.kol[:] = (.87, .72, .63); b, h = kolagen(P, 1.25, 61); P.klad(z < gs+.1, b, h); b, h = kolagen(P, .55, 63, '#F0D8CC', '#E0B5A6', '#C48E80'); sr = Gz[nz.index(pre+'siateczkowata')][:, None]; P.kol = P.kol*(1-.16*(z < gs+.1)[..., None])+np.array([.925, .83, .75], 'f4')*.16*(z < gs+.1)[..., None]; P.klad((z < gs+.1)*gst(sr-1.6, sr+1.2, z+.6*P.szum(2.)), b, h); jaderka(P, (z < gs)*1. * (z > gg), 1.3, .045, '#8A5560', 31, 2.6, .55); jaderka(P, (z < gs)*gst(sr-1, sr+1, z), 2.6, .04, '#8A5560', 32, 1.6, .5)
    # tkanka podskórna: zraziki z drobnych komórek, między nimi troczki
    t, ht = P.tluszcz(1.45); t = t*.60+np.array([.955, .885, .765], 'f4')*.40; D, j, _ = P.komorki(7.2, (1., 1.25), 1.3); D = np.minimum(D, (gg-z)+.05); sze = .20+.34*P.zmienna(4., 0, 1); tl = z < gg; P.klad(tl, t, ht); tro = tl & (D < sze); a_, i_, p_ = komorki2(P, .30, 3., 90, .9, 66); bt = miks('#EFE1CE', '#D3B89E', kl(.42+.7*(P.los(i_ % 997)-.5)+.25*np.exp(-(a_/.05)**2))); P.klad(gst(sze+.07, sze-.07, D)*tl, bt, .5+.1*kl(a_/.1)); P.klad(tl*np.exp(-((D-sze-.05)/.10)**2)*.35, '#B98F5C')
    bp, hp = P.powiez(); P.klad(G['powiez'][0], bp, hp); mk = 1. if sc in ('przod', 'tyl') else 0.; bm, hm = P.miesien(1.5, (1., 1.), mk, ('#A65A4E', '#86413A')); P.klad(z < Gz[nz.index('miesien')][:, None], bm, hm); P.klad(np.exp(-((z-Gz[nz.index('miesien')][:, None])/.12)**2)*.6, '#C9A691')
    naskorek(P, G, pre); M = {}
    if (sc, pre) == ('przod', ''): mm = mieszek(P); M.update(mm); wn = np.logical_or.reduce(list(mm.values())); K_ = P.kol.copy(), P.h.copy()
    M.update(przekroje(P, sc, pre))
    if (sc, pre) == ('przod', ''): P.kol[wn], P.h[wn] = K_[0][wn], K_[1][wn]; [M.__setitem__(q, M[q] & ~wn) for q in list(M) if q not in mm]; M['blaszkowate'] = cialko(P, PAC)
    if (sc, pre) == ('tyl', 'p-'): M['p-dotykowe'], M['p-petle'] = dotykowe(P)
    if (sc, pre) == ('tyl', 'p-'): M['blaszkowate-b'] = cialko(P, PA2, -1)
    W = {q: G[q][0] for q in nz[:-1]}; tro &= G['tluszcz'][0]; W['troczki'] = tro; W['tluszcz'] = W['tluszcz'] & ~tro; W.update({'+'+q: v for q, v in M.items() if v.any()}); P.kol *= (1-.10*np.exp(-np.maximum(g0-z, 0)/.10))[..., None]; return P, W
TYL = BP[np.abs(BP[:, 1]-17) < .5]
PAC, PA, PC, PA2 = np.array([15.5, -17.0, -34.]), 5.0, 3.3, np.array([-12., 17., -34.5]); PW = np.array([-13.4, 0., -34.5])          # PW – to samo ciałko widziane w całości (węzeł „nerwy i ciałka”)
def zapisz_2x2(plik, P, jakosc=56):
    """cztery płótna w dwóch rzędach (bok obrazu do 4096 pikseli – tyle na pewno przyjmie karta graficzna tabletu); zwraca dla każdego (u0, v0, du/mm, dv/mm)"""
    from PIL import Image; a, b = P[0].ks[0]+4+P[1].ks[0], P[0].ks[1]+4; K = np.zeros((a, 2*b, 4), 'f4'); R = []
    for i, p in enumerate(P): x, y = (P[0].ks[0]+4)*(i % 2), b*(i//2); q = np.pad(np.dstack([p.kol, p.h]), ((0, 4 if i % 2 == 0 else 0), (0, 4), (0, 0)), mode='edge'); K[x:x+q.shape[0], y:y+q.shape[1]] = q; R.append((x/a, y/2/b, 1/(p.px*a), 1/(p.px*2*b)))
    Image.fromarray((np.nan_to_num(np.clip(K, 0, 1)).transpose(1, 0, 2)[::-1]*255+.5).astype('u1'), 'RGBA').save(plik, 'WEBP', quality=jakosc, alpha_quality=40, method=6, exact=True); print(Path(plik).name, (a, 2*b), f'{Path(plik).stat().st_size/1024:.0f} KB'); return R
def plaszcz(W, sc, P, uv, o=.05):
    """maski → płaskie siatki na ścianie, z miejscem na obrazie"""
    f, n, w = SC[sc]; n = np.array(n, float); B_ = {}
    for q, m in W.items():                                                                                   # „+” – twór leżący na warstwie: jego wycinek jest odrobinę wyżej, a warstwa pod nim nie ma dziury
        q, o_ = (q[1:], o+.03) if q[0] == '+' else (q, o)
        L = wielokaty(nd.gaussian_filter(np.where(m, 1., -1.).astype('f4'), .7), -w, Z0, PX, blad=.03, najm=.05)
        if not L: continue
        p, t = trojkaty(L); x, y = f(p[:, 0]*(1+o_/w)); v = np.c_[x, y, p[:, 1]]+n*o_; fl = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]])@n < 0; t[fl] = t[fl][:, ::-1]; B_[q] = dict(v=v, t=t, n=np.tile(n, (len(v), 1)), u=np.c_[uv[0]+(p[:, 0]+w)*uv[2], uv[1]+(p[:, 1]-Z0)*uv[3]])
    return B_
def dopasuj(pre, sc, skad, uv, warstwy, krok=.3, o=.05):
    """ściana bez własnego obrazu: paski warstw wzięte ze ściany skad, naciągnięte na przebieg warstw na tej ścianie"""
    f, n, w = SC[sc]; n = np.array(n, float); w2 = SC[skad][2]; s = np.linspace(-w, w, int(2*w/krok)+1); s2 = np.abs(((s+w) % (4*w2))-2*w2)-w2; s2 = np.clip(s2, -w2+.05, w2-.05); GA, GB = granice(pre, sc, s), granice(pre, skad, s2); nz = [q for q, _ in GRAN[pre]]; B_ = {}
    for i, q in enumerate(nz[:-1]):
        if q not in warstwy: continue
        k = max(2, int(np.ptp([GA[i].max(), GA[i+1].min()])/4)); a = np.linspace(0, 1, k+1); zA, zB = GA[i][:, None]*(1-a)+GA[i+1][:, None]*a, GB[i][:, None]*(1-a)+GB[i+1][:, None]*a; x, y = f(np.repeat(s, k+1)*(1+o/w)); v = np.c_[x, y, zA.ravel()]+n*o; j = np.arange(len(s)*(k+1)).reshape(len(s), k+1); t = np.concatenate([np.stack([j[:-1, :-1], j[1:, :-1], j[1:, 1:]], -1).reshape(-1, 3), np.stack([j[:-1, :-1], j[1:, 1:], j[:-1, 1:]], -1).reshape(-1, 3)]); fl = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]])@n < 0; t[fl] = t[fl][:, ::-1]; B_[q] = dict(v=v, t=t, n=np.tile(n, (len(v), 1)), u=np.c_[uv[0]+(np.repeat(s2, k+1)+w2)*uv[2], uv[1]+(zB.ravel()-Z0)*uv[3]])
    return B_
if __name__ == '__main__':
    WL_ = [('przod', ''), ('prawa', ''), ('tyl', 'p-'), ('lewa', 'p-')]; PL = {}; MA = {}
    for q in WL_: PL[q], MA[q] = maluj(*q); print(q, {k: int(m.sum()) for k, m in MA[q].items()}, flush=True)
    R = zapisz_2x2(TU.parent/'bryly/skora_obraz.webp', [PL[q] for q in WL_]); UV = dict(zip(WL_, R)); OUT = {}
    def dodaj_(D):
        for k, b_ in D.items(): OUT.setdefault(k, []).append(b_)
    WS = ('tluszcz', 'troczki', 'powiez', 'miesien')
    for q in WL_: dodaj_({k: b_ for k, b_ in plaszcz(MA[q], q[0], PL[q], UV[q]).items() if q != ('lewa', 'p-') or k not in WS or True})
    gorne = lambda pre: [q for q, _ in GRAN[pre][:-4]]
    for sc in ('tyl', 'lewa'): dodaj_(dopasuj('', sc, 'prawa', UV[('prawa', '')], gorne('')))
    for sc in ('przod', 'prawa'): dodaj_(dopasuj('p-', sc, 'lewa', UV[('lewa', 'p-')], gorne('p-')))
    B_ = {}
    for k, L in OUT.items():
        o = 0; T = []
        for b_ in L: T.append(b_['t']+o); o += len(b_['v'])
        B_['sk-'+k+'-c'] = dict(v=np.concatenate([b_['v'] for b_ in L])+P0, t=np.concatenate(T), n=np.concatenate([b_['n'] for b_ in L]), u=np.concatenate([b_['u'] for b_ in L]), a=np.full(o, .97))
    B_['sk-przywlosowe'] = dict(v=MPN[0]+P0, t=MPN[1], n=MPN[2], a=ao(MPN, zas=3.), w=np.clip(.35+.25*fc(MPN[0][:, 0]*2, MPN[0][:, 1]*3), 0, 1))
    # całe ciałko blaszkowate z wyciętą ćwiartką: na obu ścianach wycięcia ten sam malowany przekrój
    I = trimesh.creation.icosphere(5, 1.); n = np.asarray(I.vertices); f = np.maximum(n[:, 1], -n[:, 2]); g = przytnij(n, np.asarray(I.faces), f+1e-4, n, 0.); k = np.array([PA, PC, PC])*1.0; v, n = np.asarray(g[0])*k, np.asarray(g[2])/k; n /= np.linalg.norm(n, axis=1)[:, None]; B_['sk-blaszkowate-w'] = dict(v=v+PW+P0, t=zwrot(v, np.asarray(g[1]), n), n=n, a=np.full(len(v), .97), w=np.clip(.30+.22*np.sin(np.abs(v[:, 0])*5+.6*fc(v[:, 1], v[:, 2]))+.10*fc(v[:, 0], v[:, 2]), 0, 1))
    uv = UV[('przod', '')]; V, N, T, UU, o = [], [], [], [], 0
    for n_, os1 in (((0, -1., 0), 2), ((0, 0, 1.), 1)):                                                      # ściana pionowa (górna połowa przekroju) i pozioma (przednia połowa)
        r, fi = np.meshgrid(np.linspace(0, 1, 9), np.linspace(0, np.pi, 41), indexing='ij'); a, b = (r*np.cos(fi)*PA*.995).ravel(), (r*np.sin(fi)*PC*.995).ravel(); v = np.zeros((len(a), 3)); v[:, 0] = a; v[:, os1] = b if os1 == 2 else -b; j = np.arange(9*41).reshape(9, 41); t = np.concatenate([np.stack([j[:-1, :-1], j[1:, :-1], j[1:, 1:]], -1).reshape(-1, 3), np.stack([j[:-1, :-1], j[1:, 1:], j[:-1, 1:]], -1).reshape(-1, 3)]); n = np.tile(n_, (len(v), 1)); V.append(v); N.append(n); T.append(zwrot(v, t, n)+o); UU.append(np.c_[uv[0]+(a+PAC[0]+XM)*uv[2], uv[1]+(b+PAC[2]-Z0)*uv[3]]); o += len(v)
    B_['sk-blaszkowate-wc'] = dict(v=np.concatenate(V)+PW+P0, t=np.concatenate(T), n=np.concatenate(N), u=np.concatenate(UU), a=np.full(o, .97))
    q = rurki([[(-2, -11.5, -30, .34), (-5.4, -8.2, -32.8, .31), (-6.9, -3.4, -34.2, .28), (-8.1, PW[1], -34.5, .24), (-8.6, PW[1], -34.5, .22)]], 9, .5); B_['sk-nerw-blaszk'] = dict(v=q[0]+P0, t=q[1], n=q[2], a=np.full(len(q[0]), .94))
    zapisz_tk('skora_sciany', B_)
