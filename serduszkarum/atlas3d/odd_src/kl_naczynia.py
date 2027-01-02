"""Naczynia płuc: tt. i żż. płucne z gotowych regionów tętnic i żył, przypisane do nazw układu oddechowego; oskrzelowe; dorysowane gałęzie 7."""
from kl_rury import *
def _wcz(f): return {(c['id'], c['str'], c['cz']): (np.array(c['os'], float).reshape(-1, 3), np.array(c['r'], float)) for c in json.load(open(T3+'/'+f))['nacz']}
def _naj(R, p, kol, st, bez=()):
    b = None
    for c in R.L:
        if c['k'].get('kol') != kol or c['s'] not in (st, 'S') or c['k'].get('l') or c['i'] in bez: continue
        d = rzut(p, c['P'])[0]
        if b is None or d < b[0]: b = (d, (c['i'], c['s'], c['cz']))
    return b
class _Cz(dict):
    def __call__(s, i, st): k = (i, st); s[k] = s.get(k, -1)+1; return s[k]
def naczynia(R):
    T, V = _wcz('tetnice/klatka.json'), _wcz('zyly/klatka.json'); cz = _Cz()
    def d(id, st, Pr, kol, od=None, p=3, pocz=0, kon=1, **k):
        P, r = tnij(*Pr, pocz, kon); n = cz(id, st)
        if od is None: b = _naj(R, P[0], kol, st); od = b[1] if b and b[0] < 12 else None
        R.dodaj(id, st, P, r, od=od, cz=n, kol=kol, p=p, **k); return (id, st, n)
    # ——— tętnice płucne
    pp = d('o-pien-plucny', 'S', (T['pien-plucny', 'S', 0][0], np.minimum(T['pien-plucny', 'S', 0][1], 13.9)), 't', p=2, widok=[10, 5]); A = {c: v for (i, s, c), v in T.items() if i == 't-plucna-prawa'}; B = {c: v for (i, s, c), v in T.items() if i == 't-plucna-lewa'}
    u = rzut(A[2][0][0], A[0][0])[1]; q = d('o-t-plucna-prawa', 'P', A[0], 't', pp, 2, 0, u, widok=[-10, 5]); d('o-czesc-miedzyplatowa-p', 'P', A[0], 't', q, 2, u, 1, widok=[-60, 5]); d('o-t-plucna-prawa', 'P', A[9], 't', q, 3)
    u = rzut(B[8][0][0], B[0][0])[1]; q = d('o-t-plucna-lewa', 'L', B[0], 't', pp, 2, 0, u, widok=[20, 10]); d('o-czesc-miedzyplatowa-l', 'L', B[0], 't', q, 2, u, 1, widok=[70, 5])
    u = rzut(A[8][0][0], A[2][0])[1]
    for c, i in ((12, 'o-tps-szczytowa-p'), (14, 'o-tps-szczytowa-p'), (13, 'o-tps-tylna-gorna-p'), (10, 'o-tps-przednia-p'), (11, 'o-tps-przednia-p'), (1, 'o-tps-tylna-dolna-p')): d(i, 'P', A[c], 't')
    m = d('o-tps-plata-srodkowego', 'P', A[2], 't', None, 3, 0, u); d('o-tps-przysrodkowa', 'P', A[2], 't', m, 3, u, 1); d('o-tps-przysrodkowa', 'P', A[8], 't', m); d('o-tps-boczna', 'P', A[5], 't')
    for c, i in ((3, 'o-tps-gorna-pd'), (4, 'o-tps-gorna-pd'), (15, 'o-tps-podst-tylna'), (16, 'o-tps-podst-tylna'), (17, 'o-tps-podst-boczna')): d(i, 'P', A[c], 't')
    for c, i in ((13, 'o-tps-szczytowa-l'), (14, 'o-tps-tylna-l'), (7, 'o-tps-przednia-zstepujaca'), (12, 'o-tps-przednia-boczna'), (8, 'o-tps-jezyczka-gorna'), (6, 'o-tps-jezyczka-dolna'), (10, 'o-tps-gorna-pd'), (11, 'o-tps-gorna-pd'), (3, 'o-tps-podst-tylna'), (5, 'o-tps-podst-tylna'), (1, 'o-tps-podst-boczna'), (4, 'o-tps-podst-boczna'), (2, 'o-tps-podst-przednia'), (9, 'o-tps-podst-przednia')): d(i, 'L', B[c], 't')
    for st, i, c, bok, id_ in (('P', 'o-os8-p', 0, -1, 'o-tps-podst-przednia'), ('P', 'o-os8-p', 1, -1, 'o-tps-podst-przednia'), ('P', 'o-os7-p', 0, -1, 'o-tps-podst-przysrodkowa'), ('L', 'o-os7-l', 0, 1, 'o-tps-podst-przysrodkowa')):      # gałąź podstawowa przyśrodkowa: wzdłuż oskrzela 7, po jego bocznej stronie (s. 122)
        P, r = os_(R, i, c); Q = P[2:]+[bok*2.6, 2.2, .6]; b = _naj(R, Q[0], 't', st); k = next(x for x in R.L if (x['i'], x['s'], x['cz']) == b[1]); x = rzut(Q[0], k['P'])[2]; R.dodaj(id_, st, krzywa(np.vstack([x, Q[1::3], Q[-1:]]), 2.5), [1.9 if '8' in i else 1.5, .7], od=b[1], cz=cz(id_, st), kol='t', p=3)
    # ——— żyły płucne
    for st, s in (('P', 'prawa'), ('L', 'lewa')):
        G = {c: v for (i, x, c), v in V.items() if i == 'z-plucna-gorna-'+s}; D = {c: v for (i, x, c), v in V.items() if i == 'z-plucna-dolna-'+s}
        g = d('o-z-plucna-gorna', st, G.pop(0), 'z', p=2, widok=[-25 if st == 'P' else 25, 5]); dd = d('o-z-plucna-dolna', st, D.pop(0), 'z', p=2, widok=[-150 if st == 'P' else 150, 0])
        dol = {4, 5, 6, 9, 10, 11, 16, 17, 19} if st == 'P' else {3, 12, 15, 16}
        for c in sorted(G): d(('o-zms-plata-srodkowego' if st == 'P' else 'o-zms-jezyczka') if c in dol else 'o-zms-gorne', st, G[c], 'z', p=3 if G[c][1][0] > 1.2 else 4)
        gp, dp = ((10, 11), (3,)) if st == 'P' else ((1,), (8,))
        for c in gp: d('o-zpd-pien-gorny', st, D.pop(c), 'z', dd, 3, widok=[-150 if st == 'P' else 150, 0])
        for c in dp: d('o-zpd-pien-dolny', st, D.pop(c), 'z', dd, 3, widok=[-150 if st == 'P' else 150, 0])
        for c in sorted(D): d('o-zms-dolne', st, D[c], 'z', p=3 if D[c][1][0] > 1.2 else 4)
    # ——— naczynia oskrzelowe
    for (i, s, c), v in sorted(T.items()):
        if i == 'gg-oskrzelowe': R.dodaj('o-gg-oskrzelowe-tylne', s, *v, od=None if c == 0 else ('o-gg-oskrzelowe-tylne', s, 0), cz=c, kol='t', p=3, widok=[180, 5])
        if i == 't-piersiowa-wewn--gg-oskrzelowe': R.dodaj('o-gg-oskrzelowe-przednie', s, *v, cz=c, kol='t', p=3, widok=[0, 5])
    n = 0; pw = {}
    for (i, s, c), v in sorted(V.items(), key=lambda a: (a[0][0], a[0][2] % 10*0+(a[0][2] >= 10), a[0][2])):
        if i in ('z-oskrzelowe', 'z-rg--oskrzelowe'):
            st = 'P' if v[0][-1][0] < 0 else 'L'; b = [(rzut(v[0][0], x['P'])[0], (x['i'], x['s'], x['cz'])) for x in R.L if x['i'] == 'o-zz-oskrzelowe']; b = min(b) if b else (99, None); R.dodaj('o-zz-oskrzelowe', st, *v, od=b[1] if c >= 10 and b[0] < 5 else None, cz=cz('o-zz-oskrzelowe', st), kol='z', p=3)
    R.dodaj('o-zz-oskrzelowe', 'L', krzywa([(19.4, -60, 1262), (24, -62, 1262), (31, -66, 1262), (38, -67, 1257), (46, -68, 1251)], 2), [.9, .4], cz=cz('o-zz-oskrzelowe', 'L'), kol='z', p=3)      # tylna lewa do ż. nieparzystej krótkiej (dodatkowej)
    # ——— tchawica: tętnica z t. tarczowej dolnej, żyła, n. krtaniowy wsteczny w rowku między tchawicą a przełykiem (s. 80–81)
    P0 = next(c for c in R.L if c['i'] == 'o-tchawica')['P']; ax = lambda z: np.array([np.interp(z, P0[::-1, 2], P0[::-1, k]) for k in (0, 1)]+[z])
    for st, z in (('L', 1), ('P', -1)):
        for j, (kol, a, w, r, z0, z1) in enumerate((('t', 9.8, 2.5, .65, 1388, 1322), ('z', 11.2, -1.5, .75, 1384, 1318), ('n', 8.4, 6.6, .7, 1394, 1306 if z > 0 else 1340))): R.dodaj('o-naczynia-tchawicy', st, [ax(q)+[z*(a+.7*np.sin(q/9.)), w, 0] for q in np.arange(z0, z1, -4)], [r, r*.6 if kol != 'n' else r], cz=j, kol=kol, p=3, widok=[z*60, 5])
        for j, q in enumerate((1376, 1360, 1344, 1330)): R.dodaj('o-naczynia-tchawicy', st, krzywa([ax(q)+[z*9.8, 2.5, 0], ax(q-2)+[z*9.3, -4, 0], ax(q-3)+[z*5, -9.4, 0], ax(q-3.5)+[z*1, -10.6, 0]], 1.5), [.45, .25], cz=5+j, od=('o-naczynia-tchawicy', st, 0), dociagnij=False, kol='t', p=4)
if __name__ == '__main__':
    R = Rury(); oskrzela(R); naczynia(R); L = R.json(); n = 0
    for c, q in zip(R.L, L):
        if c['k'].get('kol') and c['od'] is None: print('korzeń', c['i'], c['s'], c['cz'])
    print(len(L), 'rur', len({c['i'] for c in L}), 'id'); os.makedirs(T3+'/odd', exist_ok=True); json.dump(dict(v=1, e=L, b=[], pk=[]), open(T3+'/odd/klatka.json', 'w'), separators=(',', ':')); print(os.path.getsize(T3+'/odd/klatka.json')//1024, 'KB')
