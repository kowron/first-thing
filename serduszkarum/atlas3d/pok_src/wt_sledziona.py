"""Region „watroba”: śledziona według t. V s. 89–106 – bryła z wrębami i wnęką, powierzchnie, brzegi, końce, torebka i otrzewna, korzeń, więzadło wieszadłowe, kieszonka, rzut na klatkę piersiową. licz_sl() → (B, E, LIN, PK)"""
from wt_trzustka import *
AX = np.array([.30, -.84, -.45]); AX = AX/np.linalg.norm(AX)      # długa oś: od końca tylnego (przyśrodkowo, ku górze) do przedniego (bocznie, ku dołowi)
def licz_sl(druk=print):
    B, E, LIN, PK = {}, [], [], []
    vb, tb = wczytaj('Spleen'); vb, tb, n0_ = zagesc(vb, tb, 2.); wa = np.full(len(vb), .03); wa[:n0_] = 1; vb = wygladz(vb, tb, 2., wa); h = .9; G = Siatka3(vb.min(0)-7, vb.max(0)+7, h); P_ = G.punkty(); g = P_.reshape(-1, 3); D = gf(G.odl(G.bryla(vb, tb)).astype('f4'), 1.6)
    d_ = lambda q, P: Pow(list(q)).najblizej(P)[1]
    def pola(v, t):      # podział powierzchni: trz > 0 trzewna; ner > 0 nerkowa; okr > 0 okrężnicza
        N = normalne(v, t); gl = lambda f, n=4: gladkie(f, t, n); ku = np.array([40., -95, 1080])-v; ku /= np.linalg.norm(ku, axis=1)[:, None]; trz = gl(np.einsum('ij,ij->i', N, ku), 34)-.02; dz, dn = d_(('Stomach',), v), d_(('Left kidney',), v); s_ = v@AX; s_ = (s_-s_.min())/np.ptp(s_); return N, gl, trz, gl(dz-dn, 14), s_, dn
    def brzegi(v, t, trz):      # pętla między powierzchnią przeponową a trzewną → brzeg górny (z przodu) i dolny (z tyłu)
        q = max(izolinie(v, t, trz, 60), key=lambda a: len(a[0]))[0]; q = rowno(q, 2.)[:-1]; q = np.stack([gf1(q[:, c], 4.5, mode='wrap') for c in range(3)], 1); s = q@AX; ia, ib = sorted((int(np.argmin(s)), int(np.argmax(s)))); a, b = q[ia:ib+1], np.vstack([q[ib:], q[:ia+1]]); a, b = (a, b) if a[:, 1].mean()-a[:, 2].mean()*.6 < b[:, 1].mean()-b[:, 2].mean()*.6 else (b, a); a, b = (k if k[0]@AX < k[-1]@AX else k[::-1] for k in (a, b)); return a, b
    v, t = G.pow(D); N, gl, trz, ner, s_, dn = pola(v, t); gor, dol = brzegi(v, t, trz)
    # wręby: 4 karby wcięte w brzeg górny (s. 93: zwykle 3–4), płytsze ku końcom
    lg = dl(gor)/dl(gor)[-1]; Kv = cKDTree(v); WR = []
    for u, gl_, r_ in ((.34, 5., 1.5), (.47, 7., 1.8), (.60, 7.5, 1.9), (.735, 5.5, 1.6)):
        k = int(np.argmin(np.abs(lg-u))); T_ = gor[min(k+3, len(gor)-1)]-gor[max(k-3, 0)]; T_ /= np.linalg.norm(T_); p = gor[k]; m = Kv.query_ball_point(p, 9.); n_ = N[m].mean(0); n_ -= T_*(n_@T_); n_ /= np.linalg.norm(n_); x_ = np.cross(T_, n_); d = g-p; zt, zn, zx = d@T_, d@n_, d@x_; kl = np.abs(zt+.10*zn)-r_*np.clip((zn+gl_)/gl_, 0, 1.6)**.75; F = np.where(zn > -gl_, kl, np.hypot(np.maximum(-gl_-zn, 0), np.abs(zt)))+np.maximum(np.abs(zx)-11, 0); D = gmax(D, -F.reshape(G.k).astype('f4'), 1.3); WR.append((p, T_, n_))
    # wnęka: nieregularna szczelina na powierzchni żołądkowej, wzdłuż granicy z nerkową; od niej zaczyna się brzeg pośredni
    zy = json.load(open(T3+'/dane3d_zyly.json'))['e']; tt_ = json.load(open(T3+'/dane3d.json'))['e']; os_a = lambda c: (np.array(c['os'], float).reshape(-1, 3)/20, np.array(c['r'], float)/50); KZ = [os_a(c)[0] for c in zy if c['i'] == 'z-sledzionowa' and c.get('cz') in range(2, 8)]; Kv = cKDTree(v); kon = np.array([p[np.argmin(Kv.query(p)[0])] for p in KZ]); druk('wejścia żył', kon.round(0).tolist())
    def slad(poz, us, tr_=.04):      # linia na powierzchni trzewnej w stałej odległości od granicy z nerkową
        L = [];
        for u in us: m = np.where((np.abs(s_-u) < .014) & (trz > tr_))[0]; L.append(v[m[np.argsort(np.abs(ner[m]-poz))[:4]]].mean(0)) if len(m) > 4 else None
        return np.stack([gf1(np.array(L)[:, c], 2.4, mode='nearest') for c in range(3)], 1)
    WL = slad(-11., np.linspace(.24, .66, 26)); druk('wnęka–wejścia żył mm', cKDTree(WL).query(kon)[0].round())
    for _ in range(2): WL = v[Kv.query(WL, k=5)[1]].mean(1); WL = np.stack([gf1(WL[:, c], 1.5, mode='nearest') for c in range(3)], 1)
    WL = krzywa(WL, 1.); lw = np.linspace(0, 1, len(WL)); wr = (2.5+.8*np.sin(lw*17)+.5*np.sin(lw*31+1))*np.sin(np.linspace(.12, np.pi-.12, len(WL)))**.5; dw, jw = cKDTree(WL).query(g); D = gmax(D, -(dw-wr[jw]).reshape(G.k).astype('f4'), 1.6)
    v, t = G.pow(gf(D, .8)); v, t = bez_okruchow(v, t, .1); v = wygladz(v, t, 1.); x, y, z = v.T; Kv = cKDTree(v); q = (v-v.mean(0))@np.linalg.svd(v-v.mean(0), full_matrices=False)[2].T; druk('śledziona cm3', round(objetosc(v-v.mean(0), t)/1000), 'wymiary mm', np.ptp(q, axis=0).round())
    N, gl, trz, ner, s_, dn = pola(v, t); B['p-sledziona'] = dict(v=v, t=t, i='p-sledziona', bar='sledziona', tr=1900, bl=.2, p=1, lt=0, widok=[-46, 8])
    def latka(i, f, bar='obszar', o=.55, tr=380, n=4, okr=.12, wys=60, **k):
        f = bez_wysp(gl(f, n), t, wys); a, b = przytnij(v, t, f)
        if len(b) < 10: druk('PUSTA', i); return f
        a, b = bez_okruchow(a, b, okr); a = brzeg_gladki(a, b, v, N, 8); j = Kv.query(a, k=3)[1]; nn = N[j].mean(1); nn /= np.linalg.norm(nn, axis=1)[:, None]; B[i] = dict(v=a+nn*o, t=b, i=i, bar=bar, tr=tr, n0=nn, **{'p': 3, 'lt': 1, **k}); return f
    def linia(i, P, r=.75, gl_=2.5, o=.8, **k):
        P = rowno(P, 2.2); P = np.stack([gf1(P[:, c], gl_, mode='nearest') for c in range(3)], 1); q = Kv.query(P, k=4)[1]; n = N[q].mean(1); n /= np.linalg.norm(n, axis=1)[:, None]; P = P+n*(np.einsum('ij,ij->i', v[q].mean(1)-P, n)+o)[:, None]; LIN.append(dict(i=i, P=P, r=r, **{'l': 1, 'p': 3, **k}))
    # powierzchnia okrężnicza: dół powierzchni trzewnej przy końcu przednim
    dok = gl(d_(('Transverse colon', 'Descending colon'), v), 10); okr = np.minimum((s_-.745)*55, gl(-N[:, 2], 30)*14+7.5-0*dok); ner_ = np.minimum(ner*.8, -okr); zol = np.minimum(-ner*.8, -okr)
    latka('p-s-powierzchnia-przeponowa', -trz*10, tr=560, widok=[96, 8], okr=.3); latka('p-s-powierzchnia-trzewna', trz*10, tr=620, widok=[-52, 2], okr=.3); latka('p-s-pole-zoladkowe', np.minimum(trz*10, zol), tr=460, widok=[-34, 8]); latka('p-s-powierzchnia-nerkowa', np.minimum(trz*10, ner_), tr=360, widok=[-112, 2]); latka('p-s-powierzchnia-okreznicza', np.minimum(trz*10, okr), tr=260, n=16, widok=[-30, -40])
    dwn = cKDTree(WL).query(v); latka('p-s-wneka', wr[dwn[1]]*1.12-dwn[0], tr=300, n=1, wys=15, okr=.2, o=.45, widok=[-50, 4]); latka('p-s-pole-trzustkowe', np.minimum.reduce([trz*12, 6.4-gl(d_(('Parenchyma of pancreas',), v), 6), dwn[0]-3.4]), tr=140, wys=6, o=.9, widok=[-40, -8])
    latka('p-s-koniec-tylny', (.13-s_)*90, tr=220, widok=[-168, 30], okr=.3); latka('p-s-koniec-przedni', (s_-.87)*90, tr=220, widok=[52, -8], okr=.3)
    gor, dol = brzegi(v, t, trz); druk('brzegi', round(dl(gor)[-1]), round(dl(dol)[-1])); c_ = lambda L, a, b: L[int(len(L)*a):int(len(L)*b)]
    # brzeg górny prowadzony po krawędzi także przez wręby
    linia('p-s-brzeg-gorny', c_(gor, .12, .95), gl_=1.2, widok=[34, 10]); linia('p-s-brzeg-dolny', c_(dol, .08, .93), gl_=11., widok=[150, -4]); f = np.min([np.hypot((v-p)@T_*1.0, np.maximum(-((v-p)@n_)-8, 0)*2) for p, T_, n_ in WR], 0); blisko = np.min([np.linalg.norm(v-p, axis=1) for p, _, _ in WR], 0); latka('p-s-wreby', np.minimum(3.-f, 8.-blisko), tr=420, n=1, wys=6, okr=.02, o=.4, widok=[34, 10])
    linia('p-s-brzeg-posredni', slad(0., np.linspace(.12, .76, 34)), gl_=3., widok=[-70, 4])
    # otrzewna i torebka: powłoka z okienkiem; wnęka bez otrzewnej
    oc = v[np.argmin(np.linalg.norm(v-[v[:, 0].max()-6, v[:, 1].mean()-6, v[:, 2].mean()+4], axis=1))]; e1 = AX; okno = np.sqrt((((v-oc)@AX)/22)**2+(np.linalg.norm((v-oc)-np.outer((v-oc)@AX, AX), axis=1)/14)**2)-1; okno = np.where(np.linalg.norm(v-oc, axis=1) > 40, 3., okno)
    ow = np.minimum(okno*14, dwn[0]-wr[dwn[1]]*1.0-.6); a, b = przytnij(v, t, gl(ow, 2)); a, b = bez_okruchow(a, b, .1); nn = N[Kv.query(a, k=3)[1]].mean(1); nn /= np.linalg.norm(nn, axis=1)[:, None]; B['p-s-surowicza'] = dict(v=a+nn*1.5, t=b, i='p-s-surowicza', bar='otrzewna', tr=900, p=3, lt=1, widok=[78, 10])
    latka('p-s-torebka', -okno*14+2., 'blona', o=.9, tr=260, n=2, widok=[78, 10])
    # korzeń: spłaszczony pas od tylnej ściany brzucha do wnęki, z naczyniami i ogonem trzustki
    WK = rowno(WL, dl(WL)[-1]/15)[:16]; baz = np.stack([np.linspace(a_, b_, 16) for a_, b_ in ((44., 50.), (-90., -100.), (1092., 1064.))], 1); nk = Pow(['Left kidney']); q_, d__, n__ = nk.najblizej(baz); baz = q_+n__*3.; U = []; WKn = N[Kv.query(WK)[1]]
    for u in np.linspace(0, 1, 12): w = u*u*(3-2*u); p = baz*(1-w)+WK*w+np.outer(np.sin(np.pi*u)*np.ones(16), [-1., -4.5, 1.]); q_, d__, n__ = nk.najblizej(p); zn = np.einsum('ij,ij->i', p-q_, n__); p = p+n__*np.maximum(3.-zn, 0)[:, None]; U.append(p)
    U = np.stack(U); U = np.stack([gf1(gf1(U[..., c], 1.2, axis=0, mode='nearest'), 1.5, axis=1, mode='nearest') for c in range(3)], -1); du, dv = np.gradient(U, axis=0), np.gradient(U, axis=1); nn = np.cross(du, dv); nn /= np.linalg.norm(nn, axis=2)[..., None]; gr = 1.6*np.ones(U.shape[:2]); gr[:, 0] = gr[:, -1] = .5; druk('korzeń dł. mm', round(float(np.median(np.linalg.norm(np.diff(U, axis=0), axis=2).sum(0)))))
    B['p-s-korzen'] = dict(zip('vt', plyta(U+nn*gr[..., None], U-nn*gr[..., None])), i='p-s-korzen', bar='otrzewna', tr=420, p=3, lt=1, widok=[-34, 14])
    KU = cKDTree(np.vstack([U.reshape(-1, 3), WL]))
    for D_, i_, kol in ((tt_, 't-sledzionowa', 't'), (zy, 'z-sledzionowa', 'z')):
        mp = {}; ix = [n for n, c in enumerate(D_) if c['i'] == i_]
        for n in ix:
            P, r = os_a(D_[n]); cz = D_[n].get('cz', 0); od = D_[n].get('od')
            if cz == 1:
                k = P[:, 0] > 38; P, r = P[k], r[k]
            if len(P) < 2 or dl(P)[-1] < 3: continue
            s0 = dict(i='p-s-korzen', P=P, r=r, kol=kol, od=False, p=3, lt=1, widok=[-34, 14], cz=len(E))
            if od and od[0] in mp: u = od[1]; u = u if mp[od[0]][1] is None else max(0., (u-mp[od[0]][1])/(1-mp[od[0]][1])); s0['od'] = [mp[od[0]][0], round(u, 4)]
            l0 = None
            if cz == 1: P0 = os_a(D_[n])[0]; l0 = 1-dl(P)[-1]/dl(P0)[-1]
            mp[n] = (len(E), l0); E.append(s0)
    # więzadło wieszadłowe: fałd z przepony do końca tylnego
    pr = Pow('Diaphragm'); kt = v[np.argmin(v@AX)]; m = np.where((s_ < .16) & (trz < .35))[0]; P = c_(gor, .0, .16)[::-1]; P = np.vstack([P, c_(dol, .0, .13)[1:]]); P = rowno(np.stack([gf1(P[:, c], 2., mode='nearest') for c in range(3)], 1), dl(P)[-1]/17)[:18]; kier = np.array([-.55, .15, .95]); kier /= np.linalg.norm(kier); wys = 19*np.sin(np.linspace(.5, np.pi-.35, len(P)))**.6; q_, d__, _ = pr.najblizej(P+kier*wys[:, None]); cel = np.where((d__ < 14)[:, None], q_, P+kier*wys[:, None]); cel = np.stack([gf1(cel[:, c], 1.8, mode='nearest') for c in range(3)], 1); U = np.stack([P*(1-u)+cel*u+N[Kv.query(P)[1]]*(3.2*np.sin(np.pi*u)*(1-u)) for u in np.linspace(0, 1, 7)], 1); du, dv = np.gradient(U, axis=0), np.gradient(U, axis=1); nn = np.cross(du, dv); nn /= np.maximum(np.linalg.norm(nn, axis=2), 1e-6)[..., None]; druk('wieszadłowe: do przepony mm', d__.round(0).tolist())
    B['p-s-wiezadlo-wieszadlowe'] = dict(zip('vt', plyta(U+nn*.5, U-nn*.5)), i='p-s-wiezadlo-wieszadlowe', bar='blona', tr=None, p=3, lt=1, widok=[-20, 14])
    # kieszonka: miseczka pod końcem przednim
    kp = v[np.argmax(s_)]; os2 = AX*.55+np.array([.12, .0, -.83]); os2 /= np.linalg.norm(os2); sr = v[s_ > .80].mean(0); e1 = np.cross(os2, [0, 1., 0]); e1 /= np.linalg.norm(e1); e2 = np.cross(os2, e1); U = []; f = np.linspace(0, 2*np.pi, 37)
    for th in np.radians(np.r_[2, np.linspace(9, 104, 11)]):
        k = np.cos(th)*os2+np.sin(th)*(np.cos(f)[:, None]*e1+np.sin(f)[:, None]*e2); w = np.arange(0, 60, .5); r = np.array([w[::-1][np.argmax(probka(G, D, sr+kk*w[:, None])[::-1] < 0)] for kk in k]); r = gf1(r[:-1], 2.2, mode='wrap'); r = np.r_[r, r[:1]]; U.append(sr+k*(r+2.2+4.*(np.degrees(th)/104)**4)[:, None])
    U = np.stack(U); gm = np.stack([sr]*1); nn = U-sr; nn /= np.linalg.norm(nn, axis=2)[..., None]; a, b = plyta(U+nn*.5, U-nn*.5); B['p-s-kieszonka'] = dict(v=a, t=b, i='p-s-kieszonka', bar='blona', tr=420, bl=.1, p=3, lt=1, widok=[40, 22])
    # rzut na ścianę klatki piersiowej: obrys narządu przeniesiony od osi tułowia na powierzchnię żeber
    ze = Pow(['Left eighth rib', 'Left ninth rib', 'Left tenth rib', 'Left eleventh rib']); O_ = np.array([10., -70.]); fi = np.degrees(np.arctan2(y-O_[1], x-O_[0])); from scipy.spatial import ConvexHull; pt = np.c_[fi, z]; hu = pt[ConvexHull(pt).vertices]; hu = np.vstack([hu, hu[:1]]); u = np.linspace(0, 1, 90); lh = np.r_[0, np.cumsum(np.linalg.norm(np.diff(hu, axis=0), axis=1))]; hu = np.stack([np.interp(u*lh[-1], lh, hu[:, c]) for c in range(2)], 1); hu = np.stack([gf1(hu[:-1, c], 3., mode='wrap') for c in range(2)], 1); wsz = np.vstack([siatka('re:^Left (seventh|eighth|ninth|tenth|eleventh) rib$')[0]]); fw = np.degrees(np.arctan2(wsz[:, 1]-O_[1], wsz[:, 0]-O_[0])); rw = np.hypot(wsz[:, 0]-O_[0], wsz[:, 1]-O_[1]); L = []
    for a_, h_ in hu: m = (np.abs((fw-a_+180) % 360-180) < 5) & (np.abs(wsz[:, 2]-h_) < 13); L.append([a_, h_, np.percentile(rw[m], 97) if m.sum() > 8 else np.nan])
    L = np.array(L); k_ = np.isfinite(L[:, 2]); L[:, 2] = np.interp(np.arange(len(L)), np.where(k_)[0], L[k_, 2]); L[:, 2] = gf1(L[:, 2], 3., mode='wrap')+1.8; P = np.c_[O_[0]+L[:, 2]*np.cos(np.radians(L[:, 0])), O_[1]+L[:, 2]*np.sin(np.radians(L[:, 0])), L[:, 1]]; LIN.append(dict(i='p-s-rzut', P=np.vstack([P, P[:4]]), r=1.3, l=1, p=3, widok=[128, 6]))
    for nz in ('ninth', 'tenth', 'eleventh'): vz = siatka(f'Left {nz} rib')[0]; m = (np.degrees(np.arctan2(vz[:, 1]-O_[1], vz[:, 0]-O_[0])) > fi.min()) & (np.degrees(np.arctan2(vz[:, 1]-O_[1], vz[:, 0]-O_[0])) < fi.max()); druk(nz, 'żebro nad śledzioną: z', vz[m, 2].min().round(), vz[m, 2].max().round())
    druk('śledziona z', z.min().round(), z.max().round(), 'koniec tylny', kt.round(), 'przedni', kp.round())
    return B, E, LIN, PK
if __name__ == '__main__':
    import pickle, time; t0 = time.time(); W = licz_sl(); pickle.dump(W, open(T3+'/cache/pok_wt_5.pkl', 'wb')); print(round(time.time()-t0), 's', len(W[1]), 'rur'); [print('  ', k, len(o['t'])) for k, o in W[0].items()]
