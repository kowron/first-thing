#!/usr/bin/env python3
"""Zdjęcia przekrojów poprzecznych rdzenia i maski pól → ../bryly/rdzen_przekroje.npz. Wszystko liczone z kształtów w _rdzen_przekroj.py i z szumu (pęczki włókien, przegródki, komórki ruchowe, naczynka)."""
import sys, io; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D)]
from _rdzen_siatki import *; from _rdzen_malarz import *; from PIL import Image, ImageDraw
ROB = Path(__import__('os').environ.get('ATLAS_ROB') or __import__('tempfile').gettempdir())/'rdzen'; ROB.mkdir(parents=True, exist_ok=True)                     # podglądy, poza repozytorium
def lustro(q): return np.r_[q, (q*[-1, 1])[::-1]]
def maska(q, lo, px, ks, ss=3):
    im = Image.new('1', (ks[0]*ss, ks[1]*ss)); ImageDraw.Draw(im).polygon([tuple(p) for p in (np.asarray(q)-lo)/px*ss], fill=1); return np.asarray(im).T.reshape(ks[0], ss, ks[1], ss).mean((1, 3)).astype('f4')
def przekroj(z, px=.02, zapas=.25, ziarno=5, drogi=False, wlasne=True):
    """(obraz (u, v, 3), maski {nazwa: bool}, lo) – u w lewo, v ku tyłowi, mm względem osi rdzenia; drogi=True – pola długich dróg delikatnie zabarwione (z lewej wstępujące, z prawej zstępujące)"""
    a, b = (float(q) for q in ab(z)); lo = np.array([-a-zapas, -b-zapas]); ks = (int(2*(a+zapas)/px)+1, int(2*(b+zapas)/px)+1); rng = np.random.default_rng(ziarno); U = lo[0]+np.arange(ks[0])*px; V = lo[1]+np.arange(ks[1])*px; UU, VV = np.meshgrid(U, V, indexing='ij'); S2 = lambda mm: szum2(ks, mm, px, rng)
    rd = maska(lustro(obrys(z, 90, 14)), lo, px, ks); sz = maska(lustro(obrys_szary(z, 14)), lo, px, ks); G_ = szara(z)*[a, b]; au = np.abs(UU); d_out = nd.distance_transform_edt(rd > .5)*px; ds = nd.distance_transform_edt(sz < .5)*px-nd.distance_transform_edt(sz >= .5)*px       # ds < 0 w istocie szarej
    szyja = np.interp(z, [1300, 1350, 1400, 1480], [.12, .5, 1, 1]); ledz = np.interp(z, [1040, 1075, 1120, 1150], [1, 1, .8, 0]); m = min(1, a/5)
    # twór siatkowaty: wyrostki istoty szarej między włóknami przy szyjce i podstawie rogu tylnego
    c = (G_[8]+G_[9]*1.4)/2.4; w_r = np.exp(-(((au-c[0]-.30*m)/(.62*m))**2+((VV-c[1])/(.95*m))**2)**1.4)*(.25+.75*szyja)*(ds > -.4); siec = np.minimum(np.abs(S2(.42)), np.abs(S2(.34))); siec = np.clip(1-siec/.30, 0, 1)*np.clip(1-ds/(.95*m), 0, 1)
    brz = .045+.02*S2(.5); g = 1/(1+np.exp((ds+.035*S2(.30)+.03*S2(.9))/brz.clip(.03, .09))); g = np.maximum(g, np.clip(siec*w_r*1.35, 0, .92)*(ds < 1.0*m)); g *= rd > .5
    # ——— istota biała: jasnokremowa, poprzecznie przecięte włókna, promieniste przegródki od opony miękkiej ———
    kat = np.arctan2(UU/a, -VV/b); R = np.hypot(UU/a, VV/b); q = (kat+np.pi)/(2*np.pi); n_ = 2400; s1 = nd.gaussian_filter1d(rng.standard_normal((n_, 9)), 5, axis=0, mode='wrap'); s1 = nd.gaussian_filter1d(s1, .8, axis=1, mode='nearest'); s1 /= s1.std(); prz = nd.map_coordinates(s1, [(q*n_+7*S2(1.5)).ravel() % (n_-1), (R*8).clip(0, 8).ravel()], order=1, mode='wrap').reshape(ks); wl = S2(.075); sr = S2(.8); du = S2(3.2)
    im = np.ones((*ks, 3), 'f4')*rgb('#F3E7D4'); lum = 1+.021*wl+.016*sr+.018*du-.055*np.clip(prz-1.05, 0, 2.2)*np.clip(1.25-d_out/(1.9*m), 0, 1)+.012*prz; tylny = (VV > 0) & (kat*0+au < np.interp(VV, G_[[16, 14, 13, 12, 11], 1], G_[[16, 14, 13, 12, 11], 0]+.02)); 
    lis = np.exp(-(((au-(G_[11, 0]+UB(z))/2)/(.42*m))**2+((VV-(G_[11, 1]+b*.93)/2)/(.62*m))**2))*(ds > 0); mies(im, lis*.75, '#DCCBBB'); lum += -.02*lis
    # pęczki własne: pas tuż przy istocie szarej, trochę ciemniejszy
    pw = np.exp(-(np.clip(ds, 0, 9)/(.42*m))**2)*(g < .5); mies(im, pw*.30, '#DEC9B5')
    im *= (1+(lum-1)[..., None]*np.array([.8, 1, 1.25], 'f4'))
    pola = {}; polo = lambda nz, M_: pola.__setitem__(nz, M_ & (rd > .5)) if M_.any() else None; biala = (g < .5) & (rd > .5); phi = np.degrees(np.arctan2(au/a, -(VV-.02*b)/b)); d_sz = np.clip(ds, 0, 99); rho = d_sz/np.maximum(d_sz+d_out, 1e-6); fg = np.degrees(np.arctan2(UB(z)/a, -np.sqrt(max(0, 1-(UB(z)/a)**2)))); ftyl = (VV > G_[15, 1]) & (au < np.interp(VV, np.r_[G_[[15, 14, 13, 12, 11], 1], b], np.r_[G_[[15, 14, 13, 12, 11], 0], UB(z)])); gran = UB(z)*.47*np.clip((VV-G_[15, 1])/(b*.95-G_[15, 1]), 0, 1)**.75
    if drogi:
        nas = lambda M_, k, w: mies(im, nd.gaussian_filter((M_ & biala).astype('f4'), 3.2)*w*(1+.10*wl+.07*sr)*(biala), k)
        for nz, (f0, f1, r0, r1, kol, wst) in DROGI.items():
            strona = UU > 0 if wst else UU < 0; M_ = (phi+2.6*S2(1.4) > f0) & (phi+2.6*S2(1.4) < f1) & (rho+.02*S2(.8) > r0) & (rho < r1) & ~ftyl & strona; nas(M_, kol, .40); polo(nz, M_ & biala)
        kp = au < .20*a*np.clip((-VV/b-.05)*1.3, 0, 1); M_ = kp & (VV < G_[0, 1]-.25) & (UU < 0); nas(M_, '#E58497', .46); polo('droga korowo-rdzeniowa przednia', M_ & biala); M_ = (UU < 0) & ~kp & (phi < 17) & (rho < .66) & (VV < G_[0, 1]-.2); nas(M_, '#C5304F', .34); polo('droga pokrywowo-rdzeniowa', M_ & biala)
        for nz, M_, kol in (('pęczek smukły', ftyl & (au < gran) & (UU > 0), '#234E94'), ('pęczek klinowaty', ftyl & (au >= gran) & (UU > 0), '#4A69B0')): nas(M_, kol, .38); polo(nz, M_ & biala)
        nas((lis > .55) & biala, '#8F8A78', .25)
    # ——— istota szara: różowoszara, w rogu przednim ziarnista, na szczycie tylnego jaśniejsza czapka istoty galaretowatej ———
    zr = S2(.11); pl = S2(.6); sza = np.ones((*ks, 3), 'f4')*rgb('#C39C8D'); sza *= (1+.030*zr+.030*pl+.02*du)[..., None]; h = np.clip((VV-G_[13, 1])/max(.3, G_[11, 1]-G_[13, 1]), 0, 1); gal = np.clip(1+ds/(.42*m*(1+.7*ledz)), 0, 1)*np.clip((h-.30)/.30, 0, 1); gal = nd.gaussian_filter(np.maximum(gal, np.clip((h-.78)/.12, 0, 1)*.8)*(sz > .3), 2.5); mies(sza, gal*.72, '#DDC3B4')
    sza *= (1-.035*np.clip(1-np.abs(ds+.10)/.10, 0, 1))[..., None]
    # wiązki włókien wchodzące do rogu (jasne smugi) i spoidła
    sm = np.clip(prz-.7, 0, 2)*np.exp(-((ds+.25)/.32)**2); mies(sza, sm*.20, '#EAD6C6'); sp = np.exp(-(np.abs(UU)/(.8*m))**2); jx = nd.gaussian_filter1d(S2(.12), 14, axis=0); mies(sza, np.clip(jx/jx.std()*.5+.3, 0, 1)*sp*.35*(VV < G_[16, 1]*.9), '#E6CFBF')
    # komórki: skupienia ciemnych kropek w jądrach
    jm = {}
    for nz, (f, _r, _z, kol) in JADRA.items():
        if not jest(nz, z): continue
        cu, cv = f(z)*[a, b]; ru, rv = grub_jadra(nz, z); e = ((au-cu)/ru)**2+((VV-cv)/rv)**2+.18*S2(.5); jm[nz] = (e < 1) & (g > .55); w = np.clip(1.25-e, 0, 1); mies(sza, w*.17, kol); ile = int(np.pi*ru*rv*(26 if kol == RUCH else 28)); r0 = .046 if kol == RUCH else .032
        for zn in (1, -1):
            for _ in range(ile):
                t, ro = rng.uniform(0, 6.28), np.sqrt(rng.uniform(0, .92)); u_, v_ = zn*(cu+ru*ro*np.cos(t)), cv+rv*ro*np.sin(t); r_ = r0*rng.uniform(.65, 1.3); i, j = int((u_-lo[0])/px), int((v_-lo[1])/px); k = int(r_/px*2.4)+2
                if not (k < i < ks[0]-k and k < j < ks[1]-k): continue
                X_, Y_ = np.meshgrid(np.arange(-k, k+1), np.arange(-k, k+1), indexing='ij'); al = rng.uniform(0, 3.14); ex = rng.uniform(1, 1.7); w_ = np.exp(-((((X_*np.cos(al)+Y_*np.sin(al))/ex)**2+(X_*np.sin(al)-Y_*np.cos(al))**2)*(px/r_)**2)**1.6)*(.62 if kol == RUCH else .42); mies(sza[i-k:i+k+1, j-k:j+k+1], w_, {RUCH: '#6E3E38', CZUC: '#6A5663', AUT: '#4C6B58', PRZ: '#8A5A2E'}[kol])
    im = im*(1-g[..., None])+sza*g[..., None]
    # włókna korzeni brzusznych: jasne smugi od rogu przedniego przez istotę białą do pola korzeniowego
    for zn in (1, -1):
        for k in range(5):
            p0 = G_[4]*(1-k/6)+G_[5]*(k/6); p1 = np.array([float(UK(z))+(k-2)*.30*m, 0]); p1[1] = -b*np.sqrt(max(0, 1-(p1[0]/a)**2))+.05; t = np.clip(((au-p0[0])*(p1-p0)[0]+(VV-p0[1])*(p1-p0)[1])/((p1-p0)@(p1-p0)), 0, 1); dl = np.hypot(au-p0[0]-t*(p1-p0)[0]-.10*np.sin(t*3.14)*(k-2)*.3, VV-p0[1]-t*(p1-p0)[1]); mies(im, np.exp(-(dl/.055)**2)*.42*(np.sign(UU) == zn)*(rd > .5), '#FBF3E4'); mies(im, np.exp(-((dl-.085)/.03)**2)*.10*(np.sign(UU) == zn)*(rd > .5), '#A98C79')
    # przegrody: pośrodkowa tylna i (w szyi) pośrednia; kanał środkowy z wyściółką
    linia = lambda q_, sz_, w_, k: mies(im, np.exp(-(q_/sz_)**2)*w_*(rd > .5), k); fl = .018*S2(.7); linia(np.where(VV > G_[16, 1]-.02, UU+fl, 9), .032, .62, '#A98877')
    if POSR(z) > .05: linia(np.where((VV > G_[14, 1]+.32*(b-G_[14, 1])) & ftyl, au-gran+fl, 9), .030, .42*float(POSR(z))/.3, '#AE8E7D')
    kr = np.interp(z, [1040, 1060, 1110, 1200, 1300, 1400, 1480], [.36, .26, .20, .13, .13, .19, .20]); el = np.interp(z, [1100, 1250, 1400], [.75, 1, 1.35]); vk = (G_[0, 1]+G_[16, 1])/2; rk = np.hypot(UU/el**.5, (VV-vk)*el**.5); mies(im, np.exp(-(np.clip(rk-kr*1.0, 0, 9)/(.10))**2)*.55*(rk > kr*.5), '#A97E72'); mies(im, 1/(1+np.exp((rk-kr*.74)/.018)), '#4A2E2C')
    # naczynka
    K = np.argwhere((rd > .5) & (d_out > .25) & (rk > .6))
    for i, j in K[rng.integers(0, len(K), int(len(K)*px*px/2.6))]:
        r_ = rng.lognormal(np.log(.034), .35); k = int(r_/px*2.2)+2
        if k < i < ks[0]-k and k < j < ks[1]-k: X_, Y_ = np.meshgrid(np.arange(-k, k+1), np.arange(-k, k+1), indexing='ij'); mies(im[i-k:i+k+1, j-k:j+k+1], np.exp(-((X_**2+Y_**2)*(px/r_)**2)**1.5)*.62, '#8C4139')
    # brzeg: opona miękka
    im *= (1-.17*np.exp(-d_out/.16))[..., None]; mies(im, np.exp(-((d_out-.03)/.05)**2)*.55, '#A8796A'); im = np.clip(im, 0, 1)
    # ——— pola do dotyku ———
    gr_ = (g >= .5) & (rd > .5); q7 = lambda i, j: (lambda A, B: (VV-A[1])*(B[0]-A[0])-(au-A[0])*(B[1]-A[1]))(G_[i], G_[j]); przed = gr_ & (q7(1, 7) < 0); tyl = gr_ & (q7(14, 9) > 0) & (VV > G_[14, 1]-.1) & (au > G_[14, 0]*.55); srod = gr_ & ~przed & ~tyl & (au < G_[1, 0]*1.25); bok = gr_ & ~przed & ~tyl & ~srod; P2 = {}
    fp = np.degrees(np.arctan2(UK(z)/a, 1.)); przs = biala & (phi < fp+9) & ~ftyl & (VV < G_[1, 1]); spb = biala & (au < .30*a) & (VV > -b+GLEB_P(z)+.05) & (VV < G_[0, 1]+.05)
    if not drogi: P2 |= {'sznur przedni': przs, 'sznur boczny': biala & ~przs & ~ftyl}; P2 |= {'pęczek smukły': biala & ftyl & (au < gran), 'pęczek klinowaty': biala & ftyl & (au >= gran)} if POSR(z) > .05 else {'sznur tylny': biala & ftyl}
    P2 |= {'droga grzbietowo-boczna': biala & (lis > .52)}
    if wlasne and not drogi:
        pas = biala & (ds < .30*m) & (lis < .5); P2 |= {'pęczek własny sznura przedniego': pas & przs, 'pęczek własny sznura bocznego': pas & ~przs & ~ftyl, 'pęczek własny sznura tylnego': pas & ftyl}
        if z > ZAK['Th10'][1]: P2['pęczek międzypęczkowy'] = biala & ftyl & (np.abs(au-np.where(POSR(z) > .05, gran, UB(z)*.40)-.10*m) < .13*m) & (VV > G_[14, 1]+.25) & (VV < b*.72)
        if z < ZAK['Th6'][1]: P2['pęczek przegrodowo-brzeżny'] = biala & ftyl & ((d_out < .24*m) if z > ZAK['Th12'][1] else (np.hypot(au/(.42*m), (VV-(G_[16, 1]+b)/2)/(.30*(b-G_[16, 1]))) < 1) if z > ZAK['S1'][0] else ((au < .75*m*np.clip((VV-b*.55)/(b*.4), 0, 1))))
    P2 |= {'spoidło białe': spb, 'róg przedni rdzenia kręgowego': przed, 'róg tylny rdzenia kręgowego': tyl, 'istota pośrednia środkowa': srod, ('róg boczny rdzenia kręgowego' if ZAK['Th1'][0] > z > ZAK['Th12'][1]-3 else 'istota pośrednia boczna'): bok}
    if szyja > .4: P2['twór siatkowaty rdzenia kręgowego'] = (w_r > .45) & (rd > .5) & (ds > -.05) & (ds < .8)
    P2 |= jm if wlasne else {}; P2 |= {'przegroda pośrodkowa tylna': (np.abs(UU) < .05) & (VV > G_[16, 1]+.05) & (rd > .5), 'kanał środkowy rdzenia kręgowego': rk < kr*1.25}
    if drogi: P2 = {k: w for k, w in P2.items() if k in ('róg przedni rdzenia kręgowego', 'róg tylny rdzenia kręgowego', 'istota pośrednia środkowa', 'istota pośrednia boczna', 'droga grzbietowo-boczna')}
    calosc = {'istota biała': biala} if drogi else {}
    return im, {**calosc, **pola, **{k: w & (rd > .5) for k, w in P2.items() if w.any()}}, lo, rd > .5
def zapisz(W, nz, im, M_, p0, u, v, px):
    b = io.BytesIO(); Image.fromarray((np.clip(im, 0, 1)*255+.5).astype('u1')).save(b, 'WEBP', quality=94, method=5); W |= {f'{nz}|zdj': np.frombuffer(b.getvalue(), 'u1'), f'{nz}|p0': np.asarray(p0, float), f'{nz}|u': np.asarray(u, float), f'{nz}|v': np.asarray(v, float), f'{nz}|px': px, f'{nz}|ks': im.shape[:2], f'{nz}|nazwy': np.array(list(M_))}; W |= {f'{nz}|m{i}': np.packbits(m) for i, m in enumerate(M_.values())}
def jeden(W, nz, z, px=.022, **k):
    """przekrój we właściwym miejscu ciała: płaszczyzna prostopadła do osi rdzenia"""
    im, M_, lo, rd = przekroj(z, px, **k); e = rama(z)[1][0]; zapisz(W, nz, im, M_, P(z, lo[0], lo[1]), (1, 0, 0), e, px)
ROZ = {'C6': (8.6, -5.9), 'Th6': (-7.6, -5.9), 'L4': (8.6, 5.9), 'S3': (-7.6, 5.9)}; ZC = {'C6': 1405., 'Th6': 1270., 'L4': 1100., 'S3': 1075.}; SROD = np.array([-.65, -30., 1270.])                          # cztery plastry w jednej płaszczyźnie, w tej samej skali
def cztery(W, nz, px=.024, **k):
    lo = np.array([-14.4, -11.6]); ks = (int(31/px), int(23/px)); im = np.zeros((*ks, 3), 'f4')+rgb('#C9B5A6'); MM = {}
    for p, z in ZC.items():
        q, M_, l, rd = przekroj(z, px, ziarno=5+list(ZC).index(p), **k); o = np.rint((np.array(ROZ[p])+l-lo)/px).astype(int); s = tuple(slice(a, a+b) for a, b in zip(o, rd.shape)); im[s][rd] = q[rd]
        for n, m in M_.items(): MM.setdefault(n, np.zeros(ks, bool))[s] |= m
    zapisz(W, nz, im, MM, SROD+[lo[0], lo[1], 0], (1, 0, 0), (0, 1, 0), px)
if __name__ == '__main__':
    W = {}; jeden(W, 'odc', 1427.4, wlasne=False); jeden(W, 'klocek', 1404.); jeden(W, 'drogi', 1404., drogi=True); cztery(W, 'cztery'); np.savez_compressed(D/'bryly/rdzen_przekroje.npz', **W); print({k: len(w)//1024 for k, w in W.items() if k.endswith('zdj')}, (D/'bryly/rdzen_przekroje.npz').stat().st_size//1024, 'KB')
    for nz in ('klocek', 'drogi', 'cztery'): Image.open(io.BytesIO(W[nz+'|zdj'].tobytes())).transpose(Image.TRANSPOSE).save(ROB/f'prz-{nz}.png')
