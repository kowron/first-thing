"""Mała PRÓBKA danych układu oddechowego dla silnika (zanim regiony oddadzą swoje): cache/odd_proba/proba.json + cialo/wyjscie/odd-proba.json (bez wpisu w spis.json).
python3 odd_src/_proba_silnik.py → cache/dane3d_odd_proba.json"""
import sys, os, json, pickle, shutil
T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d'; sys.path[:0] = [T3+'/cialo', T3+'/lib']; K = T3+'/cache/odd_proba'; os.makedirs(K, exist_ok=True)
import numpy as np, obiekty, buduj
O = obiekty.O; Pk = 'odd-proba'; obiekty.SPIS[:] = []; b = []
def dod(id, zr, bar, mat, tr, para=False, dl=1.2, sk=.8, **k): O(Pk, id, id, '', zr, 'odd', mat, 2, tr, para, dl, sk, **k); b.append(dict(i=id, s='L' if para else k.get('strona', 'S'), pak=Pk, ob=id, bar=bar))
dod('o-chrzastka-tarczowata', 'Thyroid cartilage', 'chrzastka', 'chrzastka', 2200); dod('o-chrzastka-pierscieniowata', 'FJ2769', 'chrzastka', 'chrzastka', 1400); dod('o-chrzastki-nalewkowate', '~ arytenoid cartilage', 'chrzastka', 'chrzastka', 500, 1, .7, .4); dod('o-chrzastka-naglosniowa', 'Epiglottis', 'chrzastka', 'chrzastka', 700)
dod('o-m-pierscienno-nalewkowy-tylny', '~ posterior crico-arytenoid', 'miesien', 'miesien', 500, 1); dod('o-m-pierscienno-nalewkowy-boczny', '~ lateral crico-arytenoid', 'miesien', 'miesien', 400, 1)
dod('o-malzowina-dolna', '~ inferior nasal concha', 'sluzowka', 'narzad', 700, 1); dod('o-lemiesz', 'Vomer', 'kosc', 'kosc', 700); dod('o-chrzastka-przegrody-nosa', 'Septal nasal cartilage', 'chrzastka', 'chrzastka', 700)
for i, s, p, t, br in (('o-plat-gorny-l', 'L', 1, 2600, 'plat4'), ('o-plat-dolny-l', 'L', 3, 2600, 'plat5'), ('o-plat-gorny-p', 'P', 1, 2400, 'plat1'), ('o-plat-srodkowy', 'P', 2, 1600, 'plat2'), ('o-plat-dolny-p', 'P', 3, 2400, 'plat3')): dod(i, None, br, 'narzad', t, f='pluco1', arg=[s, p], strona=s)
# łatki na chrząstce tarczowatej: wycinki siatki odsunięte o 0,3 mm
import modele, siatki
def latka(s, zr, wzor):
    v, t = siatki.wczytaj(zr); v, t, _ = siatki.zagesc(v, t, 1.1); v = siatki.wygladz(v, t, .6); n = siatki.normalne(v, t); c = v[t].mean(1); m = eval(wzor, dict(x=c[:, 0], y=c[:, 1], z=c[:, 2], nx=n[t].mean(1)[:, 0], abs=np.abs)); u = np.unique(t[m]); q = np.full(len(v), -1); q[u] = np.arange(len(u)); return v[u]+n[u]*.35, q[t[m]]
modele.latka = latka
for i, w in (('o-plytka-tarczowatej', '(abs(x)>4)&(z<1422)&(z>1400)'), ('o-rog-gorny', '(abs(x)>12)&(z>1421)'), ('o-rog-dolny', '(abs(x)>8)&(z<1399)&(y>-104)'), ('o-wyniosc-krtaniowa', '(abs(x)<4)&(y<-112)')): dod(i, None, 'obszar', 'narzad', 500, f='latka', arg=['Thyroid cartilage', w], strona='S')
if '--dane' not in sys.argv: buduj.WYJ = K+'/'; buduj.zbuduj(Pk); shutil.copyfile(K+'/odd-proba.json', T3+'/cialo/wyjscie/odd-proba.json')
D = pickle.load(open(T3+'/cache/odd_kl_drzewa.pkl', 'rb')); e = []
def rura(i, s, G, od=None, cz=0, lim=99, **k):
    n = 0
    for j, g in enumerate(G[:lim]):
        P, r = np.array(g['os'], float), np.array(g['r'], float)
        if len(P) < 2: continue
        e.append(dict(i=i, s=s, **({'cz': cz+n} if cz+n else {}), **({'od': od} if od and not n else {}), os=np.round(P*20).astype(int).ravel().tolist(), r=np.round(r*50).astype(int).tolist(), **k)); n += 1
def odwroc(G, p): 
    P = np.array(G[0]['os']); return [dict(G[0], os=P[::-1], r=np.array(G[0]['r'])[::-1])] if np.linalg.norm(P[0]-p) > np.linalg.norm(P[-1]-p) else G[:1]
T = odwroc(D['Trachea'], np.array([0, -100, 1390])); rura('o-tchawica', 'S', T, p=1); kon = np.array(T[0]['os'])[-1]
for n, i, s in (('Right main bronchus proper', 'o-oskrzele-glowne-prawe', 'P'), ('Left main bronchus', 'o-oskrzele-glowne-lewe', 'L')): rura(i, s, odwroc(D[n], kon), p=1)
for k, G in D.items():
    if k.startswith('o-os'): s = k[-1].upper(); gl = np.array(next(x for x in e if x['i'] == ('o-oskrzele-glowne-prawe' if s == 'P' else 'o-oskrzele-glowne-lewe'))['os']).reshape(-1, 3)/20; q = min(([np.linalg.norm(gl-np.array(G[0]['os'])[z], axis=1).min(), z] for z in (0, -1)))[1]; H = [dict(g, os=np.array(g['os'])[::-1] if q else g['os'], r=np.array(g['r'])[::-1] if q else g['r']) for g in G]; rura(k, s, H, lim=6)
t = np.linspace(0, 1, 30); rura('o-linia-mostkowa-przednia' if 0 else 'o-kresa-skosna', 'L', [dict(os=np.c_[13+3*t, -112+9*t, 1424-22*t], r=np.full(30, .5))], l=1)
json.dump(dict(v=1, e=e, b=b, pk=[dict(i='o-otwor-nosowo-lzowy', s='L', x=[12, -160, 1490], n=[1, 0, 0], r=1.5)], sc={'o-szkielet-krtani': dict(tnij=[1, 0, 0, 1], widok=[-90, 6])} if '--sc' in sys.argv else {}), open(K+'/proba.json', 'w'))
import odd; s = json.load(open(K+'/spis.json')) if os.path.exists(K+'/spis.json') else None; odd.sklej(kat=K+'/reg', wyjscie=T3+'/cache/dane3d_odd_proba.json', paczki=K) if os.path.isdir(K+'/reg') and not shutil.copyfile(K+'/proba.json', K+'/reg/klatka.json') is None else print('brak katalogu')
