"""POK zeby 1/4: zęby jako pola wokselowe → cache/pok_zb_zeby.pkl (siatki koron i korzeni, ramki, linie bruzd) i cache/pok_zb_pola.npz (pola wybranych zębów do przekrojów).
Zarys, długość i ustawienie zęba – z bazy BodyParts3D; powierzchnia żucia (guzki, bruzdy, listewki), guzek zębowy, wklęsłość językowa, ząbki sieczne, rowki korzeni – własne, według Bochenka t. III s. 54–66.
Trzecie trzonowce i zęby mleczne – z przekształcenia podobnych zębów i własnych guzków. Układ lokalny zęba: m = przyśrodkowo (ku przodowi łuku), b = na zewnątrz (warga, policzek), h = ku powierzchni żucia (0 = szyjka).
  python3 pok_src/zb_zeby.py [nazwa zęba …]"""
import sys, os, time, pickle; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wt_pole import *; from nar_p import tnij, kapsula, Pw, odsun, tasma, plachta, grubo
from multiprocessing import Pool
M = -.65; LU = 2*M; H_ = .2; PKL = T3+'/cache/pok_zb_zeby.pkl'
NZ = ['i1', 'i2', 'c', 'p1', 'p2', 'm1', 'm2', 'm3']; ANG = dict(i1='central secondary incisor', i2='lateral secondary incisor', c='secondary canine', p1='first secondary premolar', p2='second secondary premolar', m1='first secondary molar', m2='second secondary molar')
KOR = dict(g=dict(i1=10.8, i2=9.8, c=9.9, p1=8.6, p2=8.2, m1=7.6, m2=7.2, m3=6.6), d=dict(i1=9.2, i2=9.6, c=11.5, p1=8.8, p2=8.2, m1=7.6, m2=7.2, m3=6.8))      # wysokość korony
def s_(x): return 1/(1+np.exp(-np.clip(x, -30, 30)))
def gx(a, b, k): return -gmin(-a, -b, k)
DLU = dict(gi1=26, gi2=24.4, gc=27.6, gp1=24.6, gp2=23.6, di1=22.4, di2=23.6, dc=26, dp2=25.8)      # długość całego zęba (s. 55–58: kieł górny ok. 27 mm i najdłuższy, przyśrodkowy górny większy od bocznego, dolne mniejsze od górnych)
SZE = dict(gi1=(1.03, 1.02), gi2=(.93, .96), dp1=(.94, .93), dp2=(1.07, 1.06), di1=(.97, 1), di2=(1.03, 1))      # poprawka szerokości i grubości korony (s. 55, 58)
KRZ = dict(gm1=(3.3, 1.2, 2.2, 1.3), gm2=(-1.1, .5, .8, 1.9), dm1=(1.5, .7), dm2=(2.0, 1.2))      # rozbieżność korzeni: górne (przód–tył, policzkowe, podniebienny) – ku zewnątrz, dolne (przedni ku tyłowi, tylny ku przodowi) (s. 60–63)
def ksztalt(k, x):
    """wymiary i układ korzeni według książki; x – wierzchołki w układzie zęba"""
    x = x.copy(); h = x[:, 2]; hk = h.max(); m, b = SZE.get(k, (1, 1)); x[:, 0] *= m; x[:, 1] *= b
    if k in DLU: x[:, 2] = np.where(h < 0, h*(DLU[k]-hk)/-h.min(), h)
    if k in KRZ:
        q = KRZ[k]; h = x[:, 2]; t = np.clip((-h-3.6)/(-h.min()-3.6), 0, 1)
        if k[0] == 'g': w = s_((x[:, 1]+.6)/.45); x[:, 0] += w*np.tanh(x[:, 0]/.8)*np.where(x[:, 0] > 0, q[0], q[3])*t; x[:, 1] += (w*q[1]-(1-w)*q[2])*t
        else: w = s_(x[:, 0]/.35); x[:, 0] += (-w*q[0]+(1-w)*q[1])*t**1.2
    return x
def bazowe():
    """siatki bazy i ramki lokalne: {klucz: dict(v lokalne, t, o, R)} (R: wiersze m, b, h; świat = o + x·R)"""
    Z = {}
    for l, w in (('g', 'upper'), ('d', 'lower')):
        s = -1 if l == 'g' else 1; Q = {}
        for n, a in ANG.items():
            v, t = wczytaj(f'Left {w} {a} tooth'); z = v[:, 2]*s; lo, hi = z.min(), z.max(); d = hi-lo; ko = v[z > hi-.33*d].mean(0); kk = v[z < lo+.3*d].mean(0); a_ = (ko-kk)/np.linalg.norm(ko-kk); Q[n] = [v, t, ko, a_]
        C = [Q[n][2] for n in ANG]; C = [C[0]*[-1, 1, 1]+[LU, 0, 0]]+C; C.append(2*C[-1]-C[-2])
        for i, n in enumerate(ANG):
            v, t, ko, a_ = Q[n]; m = C[i]-C[i+2]; m = m-a_*(m@a_); m /= np.linalg.norm(m); b = np.cross(a_, m); b *= np.sign(b@(ko-np.array([M, -150, ko[2]]))); R_ = np.stack([m, b, a_]); x = (v-ko)@R_.T; h0 = x[:, 2].max()-KOR[l][n]; o = ko+a_*h0; x[:, 2] -= h0
            sr = x[(x[:, 2] > 2) & (x[:, 2] < 6)]; d = np.r_[(sr.max(0)+sr.min(0))[:2]/2, 0]; x -= d; o = o+d@R_+a_*dict(di1=1.2, di2=1.1, dc=.5, gi1=.6, gi2=.5).get(l+n, 0); Z[l+n] = dict(v=ksztalt(l+n, x), v0=x, t=t, o=o+dict(dp1=.3, dp2=.3).get(l+n, 0)*m-dict(gi1=.15, gi2=.1).get(l+n, 0)*m, R=R_)
        # trzecie trzonowce: kształt drugiego, mniejszy, za drugim w łuku
        q = Z[l+'m2']; x = q['v0'].copy(); h = x[:, 2]; sk = (.86, .95, .9) if l == 'g' else (.88, .95, .92); x = x*sk; x[:, 2] = np.where(x[:, 2] < 0, x[:, 2]*(.80 if l == 'g' else .74), x[:, 2]); g = np.clip(-x[:, 2]/9, 0, 1); x[:, 0] = x[:, 0]*(1-.42*g)-g*(2.2 if l == 'g' else .6); x[:, 1] *= 1-.35*g
        w2 = np.ptp(q['v'][(q['v'][:, 2] > 2)], 0)[0]; w3 = np.ptp(x[x[:, 2] > 2], 0)[0]; pr = Z[l+'m1']['o']-q['o']; kier = -pr/np.linalg.norm(pr); kier = kier+np.array([-.10 if l == 'g' else .10, 0, -.16 if l == 'g' else .20]); kier /= np.linalg.norm(kier); R3 = q['R'].copy()
        if l == 'd': k = np.radians(-14); m, b, a_ = R3; R3 = np.stack([m*np.cos(k)-a_*np.sin(k), b, a_*np.cos(k)+m*np.sin(k)])         # ustawiony prosto, w szeregu z pozostałymi (pochylenie to już zatrzymanie, odmiana)
        Z[l+'m3'] = dict(v=x, t=q['t'], o=q['o']+kier*((w2+w3)/2*.97), R=R3)
    return Z
# guzki: (położenie m, b w ułamkach połowy szerokości; obniżenie szczytu mm; nachylenie zboczy) – s. 57–63, 66; listewki: (od, do, obniżenie)
GUZ = dict(
 gp1=([(.05, .52, 0, .95), (.0, -.55, .75, .95)], [((.62, .45), (.55, -.45), 1.55), ((-.62, .45), (-.55, -.45), 1.55)]), gp2=([(.05, .52, .05, .9), (.05, -.54, .1, .9)], [((.62, .45), (.55, -.45), 1.35), ((-.62, .45), (-.55, -.45), 1.35)]),
 dp1=([(.05, .30, 0, .8), (.15, -.62, 2.6, .9)], [((.60, .25), (.45, -.55), 2.0), ((-.62, .25), (-.35, -.55), 2.1), ((.05, .30), (.15, -.62), 2.1)]), dp2=([(.05, .42, 0, .85), (.15, -.56, .7, .9)], [((.62, .35), (.55, -.45), 1.5), ((-.62, .35), (-.5, -.45), 1.5)]),
 gm1=([(.46, .52, .1, .95), (-.42, .50, .25, .95), (.38, -.46, 0, .85), (-.52, -.56, .7, 1.05)], [((.78, .35), (.74, -.35), 1.5), ((-.80, .35), (-.80, -.40), 1.5), ((.38, -.46), (-.42, .50), 1.15)]),
 gm2=([(.46, .52, .1, .95), (-.44, .48, .35, .95), (.18, -.50, 0, .85), (-.62, -.52, 1.3, 1.2)], [((.78, .35), (.70, -.35), 1.5), ((-.78, .32), (-.70, -.40), 1.6), ((.18, -.50), (-.44, .48), 1.2)]),
 gm3=([(.42, .48, .1, .95), (-.42, .42, .5, 1.), (.0, -.48, .15, .85)], [((.76, .32), (.55, -.40), 1.4), ((-.74, .28), (-.50, -.40), 1.5)]),
 dm1=([(.56, .50, .45, 1.05), (.0, .56, .55, 1.1), (-.72, .34, .9, 1.25), (.46, -.54, 0, .95), (-.44, -.54, .1, .95)], [((.86, .32), (.82, -.35), 1.6), ((-.90, .10), (-.80, -.40), 1.7)]),
 dm2=([(.46, .52, .35, .95), (-.46, .50, .45, .95), (.46, -.54, 0, .95), (-.46, -.54, .1, .95)], [((.82, .35), (.80, -.35), 1.5), ((-.82, .32), (-.80, -.35), 1.55)]),
 dm3=([(.48, .50, .3, .95), (-.30, .54, .45, 1.05), (-.74, .12, .9, 1.25), (.42, -.52, 0, .95), (-.42, -.52, .2, .95)], [((.80, .33), (.78, -.35), 1.5)]),
 gd1=([(.40, .50, .1, 1.05), (-.42, .46, .35, 1.1), (.10, -.52, .1, .95)], [((.72, .35), (.60, -.38), 1.1), ((-.72, .33), (-.52, -.40), 1.2)]),
 dd1=([(.52, .50, .5, 1.15), (-.40, .50, .6, 1.15), (.50, -.52, 0, 1.05), (-.42, -.52, .3, 1.05)], [((.80, .35), (.78, -.35), 1.1), ((-.80, .33), (-.76, -.35), 1.2)]))
GUZ['gd2'] = GUZ['gm1']; GUZ['dd2'] = GUZ['dm1']
def pole_zeba(a):
    """(klucz, rodzaj, siatka lokalna v, t, wysokość korony, czy mleczny) → pole f zęba na siatce lokalnej, szyjka hc, opis"""
    kl, rz, v, t, hk, ml = a; t0 = time.time(); t = t[:, ::-1] if objetosc(v, t) < 0 else t; l = kl[0]; lo, hi = v.min(0)-2.2, v.max(0)+[2.2, 2.2, 2.4]; S = Siatka3(lo, hi, H_); f = gf(np.clip(S.odl(S.bryla(v, t)), -6, 6).astype('f4'), 1.5); X, Y, Z_ = np.meshgrid(*S.osie(), indexing='ij', sparse=True); ax = S.osie()
    prz = [i for i in 'icp' if rz[0] == i] or ['m']; prz = prz[0]; kz = v[(v[:, 2] > .25*hk) & (v[:, 2] < .85*hk)]; MD = np.ptp(kz[:, 0])/2; BL = np.ptp(kz[:, 1])/2; cm = (kz[:, 0].max()+kz[:, 0].min())/2; cb = (kz[:, 1].max()+kz[:, 1].min())/2; q = (X-cm)/MD; w = (Y-cb)/BL; op = dict(MD=MD, BL=BL, cm=cm, cb=cb, hk=hk, G=[])
    if prz in 'pm':
        hs = .52*hk; k = int(np.argmin(abs(ax[2]-hs))); p = gf(f[:, :, k], 1.5)[:, :, None]; e = np.clip(Z_-hs, 0, None)/(hk-hs); fe = np.where(Z_ > hs, p+.35*e**2, f); f = np.where(Z_ > hs-1, f+(fe-f)*np.clip((Z_-hs+1)/1.2, 0, 1), f)      # bok korony przedłużony do powierzchni żucia
        gz, ls = GUZ[l+rz]; W = np.full(q.shape[:1]+w.shape[1:2]+(1,), -9.)
        for gm, gb, ob, na in gz: d = np.sqrt((X-cm-gm*MD)**2+(Y-cb-gb*BL)**2+.30); W = -gmin(-W, -(hk-ob-na*(d-.55)*.96), .20); op['G'].append((cm+gm*MD, cb+gb*BL, hk-ob))
        op['L'] = []
        for A, B, ob in ls: A = np.array([cm+A[0]*MD, cb+A[1]*BL]); B = np.array([cm+B[0]*MD, cb+B[1]*BL]); D = B-A; u = np.clip(((X-A[0])*D[0]+(Y-A[1])*D[1])/(D@D), 0, 1); d = np.sqrt((X-A[0]-u*D[0])**2+(Y-A[1]-u*D[1])**2+.08); W = -gmin(-W, -(hk-ob-.95*(d-.28)), .18); op['L'].append((A, B, hk-ob))
        op['W'] = W[:, :, 0].astype('f4'); f = gx(f, (Z_-W)*.76, .62)
        if rz in ('m1', 'd2') and l == 'g': f = gmin(f, np.sqrt(((X-cm-.42*MD)/1.7)**2+((Y-cb+1.0*BL)/.85)**2+((Z_-.60*hk)/1.55)**2)*1.0-1.0, .5); op['car'] = (cm+.42*MD, cb-1.02*BL, .60*hk)          # guzek Carabella (s. 60)
        if l == 'd' and prz == 'm': xz = cm+(.27 if rz in ('m1', 'd2', 'm3') else .0)*MD; f = np.maximum(f, .42-np.sqrt((X-xz)**2+(np.maximum(np.abs(Y-cb-BL*1.0)-.9, 0))**2+((Z_-.60*hk)*.75)**2)+0*f); op['sl'] = (xz, .60*hk); f = gx(f, .55-np.sqrt((X-xz)**2+(np.maximum(cb+BL*1.0-Y, 0))**2*.6+(np.maximum(.70*hk-Z_, 0))**2+.02), .5)      # otwór ślepy i bruzda policzkowa
        if rz == 'p2' and l == 'g':      # korzeń pojedynczy, silnie wyżłobiony (s. 58): stożek o przekroju owalnym zamiast dwóch ramion z bazy
            lo_ = v[:, 2].min(); H = np.linspace(lo_+.3, -1.5, 24); ob_ = np.array([[*(lambda q: ((q[:, 0].max()+q[:, 0].min())/2, (q[:, 1].max()+q[:, 1].min())/2, np.ptp(q[:, 0])/2, np.ptp(q[:, 1])/2))(v[abs(v[:, 2]-c_) < 1.1])] for c_ in H]); a0 = ob_[-1]; w_ = np.clip((H-lo_)/(-1.5-lo_), 0, 1); ob_[:, 2] = np.minimum(ob_[:, 2], a0[2]*(.36+.64*w_**.7)); ob_[:, 3] = np.minimum(ob_[:, 3]*1.0, a0[3]*(.30+.70*w_**.62)); ob_ = gf1(ob_, 2, axis=0, mode='nearest')
            c0, c1, a1, b1 = [np.interp(ax[2], H, ob_[:, j])[None, None] for j in range(4)]; re_ = np.sqrt(((X-c0)/a1)**2+((Y-c1)/b1)**2); fe = (re_-1)*np.minimum(a1, b1)*.9; dn_ = lo_+1.5; kul = np.sqrt((X-c0)**2+((Y-c1)*.75)**2+np.clip(dn_-Z_, 0, None)**2)-1.5; fe = np.where(Z_ < dn_, np.maximum(fe, kul), fe); w_ = s_((-Z_-2.4)/.45); f = f*(1-w_)+fe*w_
        if rz == 'd2' and l == 'd': f = gmin(f, np.sqrt(((X-cm-.42*MD)/1.7)**2+((Y-cb-.93*BL)/.8)**2+((Z_-1.2)/.9)**2)*.8-.8, .8); op['gb'] = (cm+.42*MD, cb+BL, 1.2)      # bardzo słaby guzek boczny (s. 66)
        if rz == 'd1': f = gmin(f, np.sqrt(((X-cm-.35*MD)/1.9)**2+((Y-cb-.84*BL)/1.1)**2+((Z_-1.3)/1.1)**2)*1.1-1.1, .8); op['gb'] = (cm+.35*MD, cb+BL, 1.3)      # guzek boczny zęba mlecznego (s. 66)
    else:
        jz = s_(-(Y-cb+.05*BL)/.35); wa = 1-jz; hg = np.clip(Z_/hk, 0, 1); sr = rz == 'c'; dz = l == 'd'
        f = f+(.62 if not dz else .34)*(.6 if sr else 1)*np.exp(-(q/.50)**2-((Z_-.60*hk)/(.27*hk))**2)*jz                                   # wklęsłość powierzchni językowej
        f = f-(.55 if not dz else .22)*(1.25 if sr else 1)*(1.3 if ml else 1)*np.exp(-(q/.42)**2-((Z_-.20*hk)/(.105*hk))**2)*jz                                     # guzek zębowy
        for sg in (-1, 1): f = f-.14*np.exp(-((q-sg*.80)/.16)**2)*np.exp(-((Z_-.58*hk)/(.28*hk))**2)*jz
        if sr:
            m0 = cm+.16*MD; f = f-.34*np.exp(-((X-m0)/.75)**2)*s_((Z_-.32*hk)/.8)*wa-.30*np.exp(-((X-m0)/.62)**2)*s_((Z_-.35*hk)/.6)*jz; W = hk-.10-np.where(X > m0, .86*(X-m0), .66*(m0-X))-0*Z_; W = np.minimum(W, hk-.25+.0*X); op['wz'] = (m0, cb, hk)
        else:
            if not dz and not ml: f = f-(.15 if rz == 'i1' else .085)*(np.cos((q)*np.pi*2.35)*.5+.5)*s_((Z_-.45*hk)/.9)*wa*(np.abs(q) < 1)       # trzy listewki wargowe
            zb = 0 if ml else (.68 if rz == 'i1' and not dz else .14); W = hk-.12-zb*(.5-.5*np.cos(q*np.pi*2.35))-.95*np.clip(-q-.62, 0, 1)**2*4*(.55 if dz and rz == 'i1' else 1)-.35*np.clip(q-.74, 0, 1)**2*4*(1 if not dz else .6)+(.08*np.sin(q*5) if ml else 0)+0*Z_       # ząbki sieczne, kąt boczny zaokrąglony
        f = gx(f, (Z_-W)*.9, .35); op['W'] = None
        if rz == 'i2' and not dz and not ml: P0 = np.array([cm, cb-.62*BL, .30*hk]); f = np.maximum(f, .42-np.sqrt((X-P0[0])**2+(np.maximum(np.abs(Y-P0[1])-1.1, 0))**2+((Z_-P0[2])*.8)**2)); op['os'] = tuple(P0)       # otwór ślepy (s. 55)
    if prz in 'icp' and not ml: kk = v[(v[:, 2] < -3) & (v[:, 2] > -8)]; cr = kk.mean(0) if len(kk) else np.zeros(3); f = f+(.62 if rz == 'p2' and l == 'g' else .42)*np.exp(-((Y-cr[1])/.75)**2)*s_((-Z_-3.2)/1.)*s_((Z_-v[:, 2].min()-2.2)/1.)*s_((np.abs(X-cr[0]-(X*0))-.55)/.3)         # rowki podłużne korzenia
    A = dict(i=1.25, c=1.2, p=.75, m=.42)[prz]*(.75 if ml else 1); hc = A*(np.clip(q, -1.3, 1.3)**2-np.clip(w, -1.3, 1.3)**2)*np.ones_like(Z_); hc = (hc if hc.shape == f.shape else np.broadcast_to(hc, f.shape))
    op['A'] = A; print(kl, S.k, 'MD', round(2*MD, 1), 'BL', round(2*BL, 1), round(time.time()-t0, 1), 's', flush=True); return kl, S, f.astype('f4'), op
def taubin(v, t, ile=6):
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); import scipy.sparse as sp; W = sp.csr_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(v),)*2); W = sp.diags(1/np.maximum(np.asarray(W.sum(1)).ravel(), 1))@W
    for _ in range(ile): v = v+.5*(W@v-v); v = v-.52*(W@v-v)
    return v
def szyjka(op, P): q = np.clip((P[..., 0]-op['cm'])/op['MD'], -1.3, 1.3); w = np.clip((P[..., 1]-op['cb'])/op['BL'], -1.3, 1.3); return op['A']*(q**2-w**2)
def siatki(a):
    kl, S, f, op, ml = a; X, Y, Z_ = np.meshgrid(*S.osie(), indexing='ij', sparse=True); q = np.clip((X-op['cm'])/op['MD'], -1.3, 1.3); w = np.clip((Y-op['cb'])/op['BL'], -1.3, 1.3); hc = op['A']*(q**2-w**2); f = gf(f, .55); u = Z_-hc
    fk = f-.13*np.clip(u/1.2, 0, 1)-(.42*np.exp(-((u-.9)/.75)**2) if ml else .05*np.exp(-((u-.6)/.6)**2)); K = gx(fk, -u, .08); R_ = np.maximum(f, u-.16); o = []
    for F in (K, R_): v, t = S.pow(F); v, t = bez_okruchow(v, t, .1); o.append((taubin(v, t), t))
    return kl, o
def swiat(z, P): return z['o']+np.asarray(P, float)@z['R']
def lok(z, P): return (np.asarray(P, float)-z['o'])@z['R'].T
if __name__ == '__main__':
    t0 = time.time(); Z = bazowe(); Zd = [(k, k[1:], Z[k]['v'], Z[k]['t'], KOR[k[0]][k[1:]], 0) for k in Z]
    # zęby mleczne: wzór (ząb stały), docelowa szerokość, grubość, wysokość korony, długość korzenia; ustawione wzdłuż łuku zębów stałych
    ML = dict(g=[('i1', 'i1', 6.5, 5.0, 6.2, 9.5), ('i2', 'i2', 5.2, 4.6, 5.8, 9.8), ('c', 'c', 6.8, 6.4, 6.6, 12), ('d1', 'm1', 7.2, 8.4, 5.4, 9), ('d2', 'm1', 8.6, 9.6, 5.9, 10)], d=[('i1', 'i1', 4.3, 4.0, 5.2, 8.5), ('i2', 'i2', 4.7, 4.4, 5.8, 9), ('c', 'c', 5.8, 5.3, 6.6, 10.5), ('d1', 'm1', 8.0, 7.0, 5.9, 9), ('d2', 'm1', 9.8, 8.6, 5.8, 9.8)])
    for l in 'gd':
        C = np.array([Z[l+n]['o']+Z[l+n]['R'][2]*KOR[l][n]*.5 for n in NZ]); C = np.concatenate([(C[:2]*[-1, 1, 1]+[LU, 0, 0])[::-1], C]); os_ = krzywa(C, .2); i0 = int(np.argmin(abs(os_[:, 0]-M)+99*(os_[:, 1] > -160))); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(os_, axis=0), axis=1))]; s -= s[i0]; poz = .1
        for n, wz, md, bl, hk, dk in ML[l]:
            z = Z[l+wz]; x = z['v0'].copy(); k = x[(x[:, 2] > 2) & (x[:, 2] < 6)]; h = x[:, 2].copy(); x[:, 0] *= md/np.ptp(k[:, 0]); x[:, 1] *= bl/np.ptp(k[:, 1]); x[:, 2] = np.where(h > 0, h*hk/KOR[l][wz], h*dk/-h.min()); g = np.clip(-x[:, 2]/dk, 0, 1)
            if n[0] == 'd': x[:, 0] += np.sign(x[:, 0])*g**.8*(1-g*.25)*1.6*(1 if l == 'd' else (x[:, 1] > 0)); x[:, 1] += np.sign(x[:, 1])*g*(1.4 if l == 'g' else 0)      # korzenie szeroko rozchylone (s. 66)
            else: rr = 1-.12*g; x[:, 0] *= rr; x[:, 1] *= rr
            u = poz+md/2; poz += md*1.01; P = np.array([np.interp(u, s, os_[:, j]) for j in range(3)]); T = np.array([np.interp(u-1.5, s, os_[:, j])-np.interp(u+1.5, s, os_[:, j]) for j in range(3)]); nb = min(NZ[:7], key=lambda q: np.linalg.norm(Z[l+q]['o']+Z[l+q]['R'][2]*4-P)); a_ = Z[l+nb]['R'][2]*.45+np.array([0, 0, -1 if l == 'g' else 1])*.55; a_ /= np.linalg.norm(a_); m = T-a_*(T@a_); m /= np.linalg.norm(m); b = np.cross(a_, m); b *= np.sign(b@Z[l+nb]['R'][1])
            P = P+a_*1.7; Z['m'+l+n] = dict(v=x, t=z['t'], o=P-a_*hk*.5, R=np.stack([m, b, a_])); Zd.append((l+n+'!', n, x, z['t'], hk, 1))
    with Pool(4) as p: W = p.map(pole_zeba, sorted(Zd, key=lambda a: -len(a[2])), chunksize=1)
    F = {}; print('pola', round(time.time()-t0), 's')
    for kl, S, f, op in W: F['m'+kl[:-1] if kl[-1] == '!' else kl] = (S, f, op)
    # dotarcie: ząb dolny nie wchodzi w górny (powierzchnie starcia)
    for ml in ('', 'm'):
        for kd in [k for k in F if k.startswith(ml+'d') and (ml or k[0] != 'm')]:
            S, f, op = F[kd]; P = S.punkty(); u = P[..., 2] > op['hk']*.2; Pw = swiat(Z[kd], P[u]); g = np.full(len(Pw), 9.)
            for kg in [k for k in F if k.startswith(ml+'g') and (ml or k[0] != 'm') and np.linalg.norm(Z[k]['o']-Z[kd]['o']) < 24]: Sg, fg, og = F[kg]; g = np.minimum(g, probka(Sg, np.pad(fg, 0), lok(Z[kg], Pw)))
            n = float((np.minimum(g, 9)[f[u] < 0] < -.05).sum()*H_**3); gl = float(-min(0, g[f[u] < 0].min())); f[u] = np.maximum(f[u], .10-g); F[kd] = (S, f, op); print(kd, 'wspólna objętość z górnymi mm3', round(n, 1), 'głębokość', round(gl, 2))
    print('dotarte', round(time.time()-t0), 's', flush=True)
    with Pool(4) as p: G = dict(p.map(siatki, [(k, *F[k], k[0] == 'm') for k in F], chunksize=1))
    D = {k: dict(o=Z[k]['o'], R=Z[k]['R'], op=F[k][2], k=(swiat(Z[k], G[k][0][0]), G[k][0][1] if np.linalg.det(Z[k]['R']) > 0 else G[k][0][1][:, ::-1]), r=(swiat(Z[k], G[k][1][0]), G[k][1][1] if np.linalg.det(Z[k]['R']) > 0 else G[k][1][1][:, ::-1])) for k in F}
    pickle.dump(D, open(PKL, 'wb')); pickle.dump({k: (F[k][0].x0, F[k][0].h, F[k][0].k, F[k][1]) for k in F}, open(T3+'/cache/pok_zb_pola.pkl', 'wb')); print('gotowe', round(time.time()-t0), 's', len(D))
