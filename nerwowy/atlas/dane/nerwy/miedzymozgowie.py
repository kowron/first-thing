"""Międzymózgowie z zewnątrz: od dołu, od góry i od tyłu (t. IV, s. 263–268, 272; ryc. 151, 153, 170, 171). Kształty: bryly/miedzymozgowie.npz (liczy je _miedzymozgowie_robocze/licz_bryly.py)."""
from _wspolne import *
from nerwy import *
import mozgowie as M
import _miedzymozgowie as W
from scipy.spatial import cKDTree
B = wczytaj_bryly('miedzymozgowie', pelne=True)

# ——— 1. kadr i tło ———
WZG = {'blaszka-przytwierdzona': 'brak', 'blaszka-przytwierdzona-z-zewnatrz': 'pelny', 'wzgorze-wlasna': 'brak', 'poduszka-wzgorza': 'brak', 'wzgorze-z-zewnatrz': 'pelny', 'poduszka-z-zewnatrz': 'pelny'}          # tu wzgórze ma szczelinę komory trzeciej pośrodku; bryły podstawy stykają się w linii środkowej
O = Okolica('miedzymozgowie', 'Międzymózgowie z zewnątrz', widok=dict(
    podstawa=True, tkanka=True, kr='Międzymózgowie', nazwa='całość', cel=(0.2, -79.4, 1536.9), szer=116.8, wys=85.5, niski=dict(cel=(0.5, -79.2, 1535.8), szer=182.4, wys=79.1), rozplyw=1, az=128, el=20, poziom=4,
    tel=dict(cel=(0, -84, 1541), szer=66, wys=100), pion=dict(cel=(0, -84, 1545), szer=92, wys=80),
    glebokosc=[dict(id='kora', n='kora', tlo={'*': 'brak', 'kora': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny'}, podpisy=['płat czołowy', 'płat ciemieniowy', 'płat potyliczny', 'płat skroniowy', 'móżdżek']),
               dict(id='miedzymozgowie', n='międzymózgowie', start=True)]),
    tlo={**WZG, 'kora': .06, 'pien': 'pelny', 'komora-trzecia': 'brak', 'komora-trzecia-odlew': 'pelny', '*-jadra-ogoniastego': 'brak',
         **dict.fromkeys(('mozdzek', 'komory', 'cialo-modzelowate', 'sklepienie', 'hipokamp', 'wyspa', 'istota-biala', 'spoidlo-przednie', '*-torebki-wewnetrznej', 'powierzchnia-*', 'kolo-tetnicze-mozgu', 'warstwa-obwodowa-wzgorza', 'blaszka-rdzenna-*', 'jadro-siatkowate-wzgorza', 'jadro-niskowzgorzowe', 'warstwa-niepewna', 'pole-h-forela', 'peczek-*', 'polowa-*', 'podwzgorze-calosc', 'przegroda-blaszka', 'slup-sklepienia', 'zachylek-*'), 'brak')})

# ——— 2. bryły ———
def b(pl, klucz, mat='jadro', strona='S', **kw): v, t, n = (B[klucz][k] for k in 'vtn'); return O.bryla(pl, v, t, n=n, mat=mat, strona=strona, **kw)
def druga(pl, id, klucz, **kw): v, t, n = (B[klucz][k] for k in 'vtn'); O.dolacz(pl, id, v, t, n=n, **{'strona': 'L+P', 'mat': 'jadro', 'zr': 'allen', **kw}); O.B[id]['n'] = pl          # nazwa daje bryle naturalną barwę
druga('wzgórze', 'wzgorze-z-zewnatrz', 'wzg-reszta', czesc=True, barwa='#D3AFA8'); druga('poduszka wzgórza', 'poduszka-z-zewnatrz', 'wzg-poduszka', czesc=True, barwa='#A9849A'); b('guzek przedni wzgórza', 'wzg-guzek', strona='L+P', czesc=True, zr='allen', barwa='#F1D6CC')
druga('komora trzecia', 'komora-trzecia-odlew', 'komora-trzecia-odlew', strona='S', mat='plyn', zr='bp3d'); O.B['komora-trzecia-odlew'].update(n='#8AAAB3', barwa='#8AAAB3')          # odlew w barwie przejrzystej żywicy, jak w okolicy komór
P = dict(zr='bp3d')
b('zrost międzywzgórzowy', 'zrost', **P)
b('prążek rdzenny wzgórza', 'prazek-rdzenny', 'wlokna', 'L+P', prazki='przod-tyl'); b('taśma wzgórza', 'tasma-wzgorza', 'wlokna', 'L+P', barwa='#D9A86C')
b('trójkąt uzdeczki', 'trojkat-uzdeczki', strona='L+P', zr='allen', barwa='#D891B6'); b('spoidło uzdeczek', 'spoidlo-uzdeczek', 'wlokna'); b('szyszynka', 'szyszynka', barwa=M.barwa('szyszynka'), **P); b('spoidło tylne', 'spoidlo-tylne', 'wlokna', **P)
# wzgórki i ich ramiona są w okolicy pnia (pien_mozgu.py)
b(None, 'podwzgorze', bryla_='podwzgorze-gorna-czesc', czesc=True, barwa='#D6B9EF', **P); b('guz popielaty', 'guz-popielaty', czesc=True, barwa='#A58AD8', **P); b('lejek', 'lejek', barwa='#C99AD8', **P); b('ciała suteczkowate', 'ciala-suteczkowate', 'biala', 'L+P', **P); b('przysadka', 'przysadka', barwa='#C97F9A', **P)
O.z_podstawy('podwzgórze', 'podwzgorze-gorna-czesc', 'guz-popielaty', 'lejek', 'ciala-suteczkowate', strona='S')
b('blaszka krańcowa', 'blaszka-krancowa', 'wlokna'); b('korzeń boczny pasma wzrokowego', 'korzen-boczny', 'wlokna', 'L+P'); b('korzeń przyśrodkowy pasma wzrokowego', 'korzen-przysrodkowy', 'wlokna', 'L+P', barwa='#D9A86C')
def powierzchnie(grub=2.4):
    """cztery powierzchnie wzgórza jako łupiny o gładkim, zaokrąglonym brzegu: pole każdej strony jest wygładzone na siatce, zanim ją wytnie"""
    import trimesh; m = trimesh.Trimesh(np.concatenate([B[k]['v'] for k in ('wzg-reszta', 'wzg-poduszka', 'wzg-guzek')]), np.concatenate([np.asarray(B[k]['t'], int)+o for k, o in zip(('wzg-reszta', 'wzg-poduszka', 'wzg-guzek'), np.cumsum([0, len(B['wzg-reszta']['v']), len(B['wzg-poduszka']['v'])]))]), process=False); m.merge_vertices(merge_norm=True, merge_tex=True, digits_vertex=2); m = m.subdivide(); v, t = np.asarray(m.vertices, float), np.asarray(m.faces); n = M.normalne(v, t)
    w_ = np.bincount(t.ravel(), np.repeat(m.area_faces, 3), len(v)); dr_ = cKDTree(v)
    def gl(f, s):
        """średnia ważona odległością (mm): brzeg pola nie zależy od układu trójkątów"""
        y = np.empty(f.shape)
        for i, L in enumerate(dr_.query_ball_point(v, 2.6*s)): L = np.array(L); k = np.exp(-((v[L]-v[i])**2).sum(1)/(2*s*s))*w_[L]; y[i] = k@f[L]/k.sum()
        return y
    n_ = gl(n, 2.6); n_ /= np.linalg.norm(n_, axis=1)[:, None]; q = {'gorna': n_@[-.1, .1, 1.], 'przysrodkowa': n_@[-1.05, 0, -.1], 'dolna': n_@[-.1, -.1, -1.]-.05, 'boczna': n_@[1.05, 0, -.15]}; W_ = {}
    for k in q:
        x = W.przytnij(v, t, gl((q[k] > np.max([w for j, w in q.items() if j != k], 0)).astype(float), 3.2)-.5, n, .06); c = trimesh.Trimesh(x[0], x[1], process=False); cz = max(trimesh.graph.connected_components(c.face_adjacency, nodes=np.arange(len(c.faces))), key=len); u = np.unique(x[1][cz]); nr = np.zeros(len(x[0]), int); nr[u] = np.arange(len(u)); y = M.uprosc(x[0][u], nr[x[1][cz]], 2400, x[2][u]); W_[k] = W.lupina(*y[:3], grub)
    return W_
for k, q in powierzchnie().items(): B['pow-'+k] = dict(zip('vtn', q))
for nz, k in (('górna', 'gorna'), ('przyśrodkowa', 'przysrodkowa'), ('dolna', 'dolna'), ('boczna', 'boczna')): b(f'powierzchnia {nz} wzgórza', 'pow-'+k, strona='L+P', zr='allen', barwa=dict(gorna='#F3E9DC', przysrodkowa='#C9A594', dolna='#8F7464', boczna='#DDBFA8')[k]); O.B[f'powierzchnia-{k}-wzgorza']['n'] = 'wzgórze'

# ——— 3. linie i naczynia na brzegu bocznym wzgórza, koło tętnicze ———
SK = W.linia('prążek krańcowy', lambda q: q[q[:, 2] > q[:, 2].max()-1.5].mean(0), z_od=4); gl = lambda P: gladz(krzywa(P, 1.), 3.)
v, t, n = M.rury([(gl(SK+[-1.3, 0, .3]), [.25, .42, .5, .5, .3])], boki=8); O.bryla('żyła wzgórzowo-prążkowiowa', v, t, n=n, mat='tkanka', strona='L+P'); O.B['zyla-wzgorzowo-prazkowiowa'].update(n='#7D88A0', barwa='#7D88A0')
b('taśma naczyniówkowa', 'tasma-naczyniowkowa', 'wlokna', 'L+P', barwa='#D9A86C'); druga('blaszka przytwierdzona', 'blaszka-przytwierdzona-z-zewnatrz', 'blaszka-przytwierdzona', mat='wlokna')
def naczyn(id, a=0., b_=1., cz=0): P_, r = os_naczynia(id, cz); u = np.linspace(0, 1, len(P_)); k = (u >= a) & (u <= b_); return P_[k], np.asarray(r)[k]
L = [naczyn('t-laczaca-tylna'), naczyn('t-przednia-mozgu', 0, .14), naczyn('t-laczaca-przednia', 0, .55), naczyn('t-tylna-mozgu', 0, .22), naczyn('t-szyjna-wewnetrzna', .93, 1.)]; v, t, n = M.rury(L, boki=8); O.bryla('koło tętnicze mózgu', v, t, n=n, mat='naczynie', strona='L+P', czesc=True)

# ——— 4. miejsca ———
srd = lambda y, z: (-.65, y, z)
O.miejsce('biegun przedni wzgórza', (7.5, -98.3, 1562), prom=2.5, poziom=4); O.miejsce('biegun tylny wzgórza', (15, -62.2, 1552), prom=3, poziom=4)
O.miejsce('otwór międzykomorowy', (2.6, -97.6, 1560.2), prom=2, poziom=3)
O.miejsce('bruzda guzowo-lejkowa', (1.8, -100.4, 1538.4), prom=1.6, poziom=4); O.miejsce('wyniosłość woreczkowa', srd(-97.4, 1539.6), prom=1.6, poziom=4, strona='S')
O.miejsce('jama przegrody przezroczystej', srd(-110, 1566), prom=2, poziom=4, strona='S')
O.karta('zrost międzywzgórzowy', uwaga='bywa różnej wielkości i postaci, a czasem go brak', strony='270')

# ——— 5. widoki ———
O.dodaj_widok('s-miedzymozgowie-od-dolu', 'od dołu', az=21, el=-42, cel=(0.6, -82.7, 1531.2), szer=115.2, wys=84.4, niski=dict(cel=(0.4, -82.0, 1530.4), szer=179.9, wys=78.0), rozplyw=1, tel=dict(cel=(1, -92, 1538), szer=56, wys=84), pion=dict(cel=(0, -97, 1538), szer=80, wys=80), gleb=False, rozsun=1, tlo={'kora': .07, 'mozdzek': 'brak', 'prazek-krancowy': 'brak'})
O.widok.update(rozsun={'przysadka': (0, 6, -12), 'powierzchnia-gorna-wzgorza': (0, 0, 9), 'powierzchnia-przysrodkowa-wzgorza': (-11, 0, 0), 'powierzchnia-dolna-wzgorza': (0, 0, -8), 'powierzchnia-boczna-wzgorza': (11, 0, 0)}, rozsunNazwy=['na miejscu', 'odsunięte'], rozsunStart=0)
O.dodaj_widok('s-miedzymozgowie-od-gory', 'od góry', az=172, el=56, cel=(-3.5, -79.9, 1556.3), szer=132.8, wys=97.3, niski=dict(cel=(-3.4, -78.8, 1555.5), szer=207.4, wys=89.9), rozplyw=1, tel=dict(cel=(0, -80, 1553), szer=62, wys=92), gleb=False, tlo={'kora': .05, 'mozdzek': 'pelny', '*-jadra-ogoniastego': 'pelny'},
              podpisy=['wzgórze', 'komora trzecia', 'guzek przedni wzgórza', 'poduszka wzgórza', 'prążek rdzenny wzgórza', 'prążek krańcowy', 'szyszynka', 'jądro ogoniaste', 'trójkąt uzdeczki', 'blaszka przytwierdzona', 'zrost międzywzgórzowy', 'spoidło uzdeczek', 'spoidło tylne', 'żyła wzgórzowo-prążkowiowa', 'taśma naczyniówkowa', 'taśma wzgórza', 'wzgórki górne', 'wzgórki dolne', 'głowa jądra ogoniastego', 'trzon jądra ogoniastego', 'ogon jądra ogoniastego'])          # części jądra ogoniastego na końcu listy: bez nich atlas nie pokazałby całości
O.dodaj_widok('s-wzgorze-powierzchnie', 'powierzchnie wzgórza', az=214, el=20, cel=(12, -80, 1555), szer=92, wys=54, tel=dict(cel=(11, -80, 1553), szer=66, wys=92), prawa='brak', gleb=False, rozsun=.6,
              tlo={'*': 'brak', 'kora': .05, 'mozdzek': 'brak', 'pien': 'brak', 'komory': 'brak', **{k: v for k, v in WZG.items() if v == 'pelny' and 'blaszka' not in k}, 'guzek-przedni-wzgorza': 'pelny', 'powierzchnia-*': 'pelny', 'cialo-kolankowate-*': 'pelny'})
for w_ in (O.widok['tlo'], *(q['tlo'] for q in O.widok['widoki'] if q.get('tlo'))): w_.update({'nerw-wzrokowy': 'brak', 'nerw-okoruchowy': 'brak', 'korzenie-nerwu-iii': 'pelny'})
next(q for q in O.widok['widoki'] if q['id'] == 's-wzgorze-powierzchnie')['tlo']['korzenie-nerwu-iii'] = 'brak'
if __name__ == '__main__': O.zapisz()
