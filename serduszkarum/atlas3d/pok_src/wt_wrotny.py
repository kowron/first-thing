"""Region „watroba”: żyła wrotna (pień z częściami i gałęziami), tętnica wątrobowa właściwa, korzenie i zespolenia żyły wrotnej, głowa meduzy (t. V s. 536–543) – osie z danych atlasu żył i z pok/naczynia.json. licz_wr() → (B, E, LIN, PK)"""
from wt_zolc import *
def licz_wr(druk=print):
    B, E, LIN, PK = {}, [], [], []; TE, ZY = json.load(open(T3+'/dane3d.json'))['e'], json.load(open(T3+'/dane3d_zyly.json'))['e']; NZ = json.load(open(T3+'/pok/naczynia.json'))['z']['e'] if os.path.exists(T3+'/pok/naczynia.json') else []; zam = {(c['zam'][0], c['zam'][1], c['zam'][2] or 0): c for c in NZ if c.get('zam') and c.get('os')}
    osi = lambda c: (np.array(c['os'], float).reshape(-1, 3)/20, np.array(c['r'], float)/50)
    def dane(L, i, cz=0, s=None):
        for c in L:
            if c['i'] == i and c.get('cz', 0) == cz and (s is None or c.get('s', 'S') == s): return osi(zam.get((i, c.get('s', 'S'), cz), c) if L is ZY else c)
        raise KeyError((i, cz))
    def dod(i, P, r, kol='z', od=False, krok=1.8, bar=None, **k): Q = krzywa(P, krok); E.append(dict(i=i, P=Q, r=np.interp(dl(Q)/dl(Q)[-1], dl(P)/dl(P)[-1], r), kol=kol, od=od, cz=sum(e['i'] == i for e in E), **({'bar': bar} if bar else {}), **{'p': 3, 'lt': 1, **k})); return len(E)-1
    WR, GL = 'zyla-wrotna', 'zyla-watrobowa'      # dorzecze żyły wrotnej: morskie; żył głównych: niebieskie
    # ——— pień z gałęziami i korzeniami; oś od wnęki ku początkowi
    P, r = dane(ZY, 'z-wrotna'); r = np.maximum(r, 7.6); n0 = dod('p-w-zyla-wrotna', P, r, bar=WR, widok=[-34, 4]); P0, r0 = E[n0]['P'], E[n0]['r']; druk('pień ż. wrotnej mm', round(dl(P0)[-1]))
    T_ = P0[-1]-P0[-2]; dod('p-w-zyla-wrotna', np.array([P0[-1], P0[-1]+T_*.06, P0[-1]+T_*.12]), np.full(3, r0[-1]), od=[n0, 1.], bar=WR, krok=.1)      # ciąg dalszy, żeby pień nie zwężał się w szpic
    P, r = dane(ZY, 'z-wrotna--g-prawa', 1); dod('p-w-zyla-wrotna', P, r*1.12, od=[n0, 0.], bar=WR, widok=[-34, 4]); P, r = dane(ZY, 'z-wrotna--g-lewa', 1); dod('p-w-zyla-wrotna', P, r*1.05, od=[n0, 0.], bar=WR, widok=[-34, 4])
    P, r = dane(ZY, 'z-krezkowa-gorna'); m = P[:, 2] > 975; n1 = dod('p-w-kz-krezkowa-gorna', P[m], np.maximum(r[m], 5.4), od=[n0, 1.], bar=WR, krok=2.6, widok=[-8, 6]); P, r = dane(ZY, 'z-sledzionowa', 1); n2 = dod('p-w-kz-sledzionowa', P, r, od=[n0, 1.], bar=WR, krok=2.6, widok=[4, 14]); Ps = E[n2]['P']
    P, r = dane(ZY, 'z-krezkowa-dolna'); m = P[:, 2] > 940; j = np.argmin(np.linalg.norm(Ps-P[0], axis=1)); dod('p-w-kz-krezkowa-dolna', np.vstack([Ps[j], P[m][1:]]), r[m], od=[n2, round(float(dl(Ps)[j]/dl(Ps)[-1]), 4)], bar=WR, krok=2.6, widok=[8, 4])
    for i, a, b, w in (('p-w-zw-sieciowa', 0., .60, [-34, 4]), ('p-w-zw-zadwunastnicza', .60, .82, [-34, 4]), ('p-w-zw-zatrzustkowa', .82, 1., [150, 10])):
        Q, q = tnij(P0, r0, a, b); m = max(5, int(dl(Q)[-1]/2.2)); Q = rowno(Q, dl(Q)[-1]/m); q = np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(q)), q); B[i] = dict(zip('vt', rurka(Q, q+.4, 20)), i=i, bar='obszar', tr=None, p=3, lt=1, widok=w)
    B['pien-wrotnej'] = dict(zip('vt', lacz([rurka(P0, r0*.95, 18)]+[rurka(E[n_]['P'], E[n_]['r']*.95, 14) for n_ in (2, 3)])), i='p-w-zyla-wrotna', bar='segment6', tr=620, p=2, lt=1)
    # ——— tętnica wątrobowa właściwa z gałęziami i początkiem od wspólnej
    P, r = dane(TE, 't-watrobowa-wspolna'); P2, r2 = dane(TE, 't-watrobowa-wlasciwa'); n3 = dod('p-w-tetnica-watrobowa', P2, r2*1.1, kol='t', krok=1.4, widok=[52, 4])
    for g in ('prawa', 'lewa'): P, r = dane(TE, 't-watrobowa-wlasciwa--g-'+g, 1); dod('p-w-tetnica-watrobowa', P, r*1.1, kol='t', od=[n3, 1.], krok=1.4, widok=[52, 4])
    # ——— zespolenia: gotowe osie obu układów
    def kopia(i, id_, bar, cz=None, war=None, sk=1., s=None, **k):
        n = 0
        for c in ZY:
            q = c.get('cz', 0)
            if c['i'] != id_ or (cz is not None and q not in cz) or (s and c.get('s') != s): continue
            P, r = osi(zam.get((id_, c.get('s', 'S'), q), c)); m = war(P) if war else np.ones(len(P), bool); P, r = P[m], r[m]
            if len(P) > 2 and dl(P)[-1] > 5: dod(i, P, np.maximum(r*sk, .55), bar=bar, krok=2.4, **k); n += 1
        for c in NZ if cz is None else ():
            if c.get('i') == id_ and c.get('os') and not (c.get('zam') and any(z_['i'] == id_ for z_ in ZY)): P, r = osi(c); dod(i, P, np.maximum(r*sk, .55), bar=bar, krok=2.4, **k); n += 1
        druk('  ', i, id_, n)
    i, k = 'p-w-zesp-przelykowe', dict(widok=[30, 6]); kopia(i, 'z-zoladkowa-lewa', WR, (1,), sk=1.1, **k); kopia(i, 'z-zoladkowa-lewa--gg-przelykowe', WR, sk=1.5, **k); kopia(i, 'z-przelykowe', GL, (3, 4, 16, 17, 18, 19), sk=1.4, **k); kopia(i, 'z-nk--przelykowe', GL, (0, 1, 10, 11, 12, 13), sk=1.4, **k); kopia(i, 'z-nieparzysta', GL, war=lambda P: (P[:, 2] < 1215) & (P[:, 2] > 1095), sk=.8, **k); kopia(i, 'z-nieparzysta-krotka', GL, war=lambda P: P[:, 2] > 1095, **k)
    i, k = 'p-w-zesp-odbytnicze', dict(widok=[-24, 6]); kopia(i, 'z-odbytnicza-gorna', WR, range(0, 17), sk=1.25, **k); kopia(i, 'z-odbytnicze-srodkowe', GL, (0, 1, 2), sk=1.1, **k); kopia(i, 'z-odbytnicze-dolne', GL, (1, 2, 3, 11, 12, 13), sk=1.1, **k)
    i, k = 'p-w-zesp-pepkowe', dict(widok=[26, 6]); kopia(i, 'z-przypepkowe', WR, (1, 2), sk=1.15, **k); kopia(i, 'z-przypepkowe', GL, range(3, 21), sk=1., **k)
    i, k = 'p-w-zesp-zaotrzewnowe', dict(widok=[172, 6]); kopia(i, 'z-zaotrzewnowe-jelit', WR, sk=1.9, **k)
    for q in ('z-nerkowa-prawa', 'z-nerkowa-lewa', 'z-nerkowa', 'z-jadrowa-prawa', 'z-jadrowa-lewa'): kopia(i, q, GL, range(20) if 'nerk' in q else (0, 1, 11), war=lambda P: P[:, 2] > 925, **k)
    for c in ZY:      # głowa meduzy: te same żyły skórne, zgrubiałe i wężowate
        if c['i'] == 'z-przypepkowe' and c.get('cz') in range(3, 21):
            P, r = osi(c); P = rowno(P, 1.6); l = dl(P); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; b_ = np.cross(T, [0, -1., 0]); b_ /= np.linalg.norm(b_, axis=1)[:, None]; gl_ = c['cz'] < 11; P = P+b_*(np.sin(l/(5.2 if gl_ else 4.2)+c['cz'])*np.clip(l/12, 0, 1)*(2.6 if gl_ else 1.6))[:, None]+[0, -.4, 0]; dod('p-w-glowa-meduzy', P, np.linspace(2.3, 1.0, len(P)) if gl_ else np.linspace(1.3, .8, len(P)), bar=GL, krok=2.2, widok=[-8, 4])
    return B, E, LIN, PK
if __name__ == '__main__':
    import pickle, time; t0 = time.time(); W = licz_wr(); pickle.dump(W, open(T3+'/cache/pok_wt_6.pkl', 'wb')); print(round(time.time()-t0), 's', len(W[1]), 'rur')
