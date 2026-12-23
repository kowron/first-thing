"""POK zoladek: przełyk, żołądek, dwunastnica, jelito czcze i kręte → pok/zoladek.json + cialo/wyjscie/pok-zoladek.json (całe narządy) i pok-zoladek-2.json (części, wnętrza, warstwy)
  python3 pok_src/zoladek.py [--od-nowa]     części: zol_os, zol_petle (oś i ułożenie jelita), zol_cewy (cewy), zol_brzuch (żołądek), zol_wnetrza (modele otwarte, warstwy, wycinki)"""
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zol_lib import *; import nar_p; from nar_p import Region; from zol_cewy import *; import zol_brzuch as ZB; import pickle
t0 = time.time(); R = Region('zoladek'); D2 = R.paczka(2); G = {}      # G: siatki do podglądu
def B1(ob, v, t, bar, **k): G[ob, 'S'] = dict(v=v, t=t); R.bryla(k.pop('i', ob), 'S', v, t, bar, ob=ob, **k)
def B2(ob, v, t, bar, **k): G[ob, 'S'] = dict(v=v, t=t); D2.bryla(k.pop('i', ob), 'S', v, t, bar, ob=ob, **k)      # tlo=1 – obiekt sceny bez własnej pozycji
def L_(i, P, r=.7, **k): k.setdefault('lt', 1); R.linia(i, 'S', P, r, **k)
ZEBRA = ['zebr', 'chrzastk', 'mostek', 'wyrostek-mie']
# ——————————————————————————————— PRZEŁYK
CP = przelyk(); LP = CP['s'][-1]; sz = lambda z: float(np.interp(-z, -CP['P'][:, 2], CP['s'])); sP = dict(mm=150, szklo=['serce', 'komory', 'przedsionek', 'pluco'])
CP14 = przelyk(2.5, 14); B1('p-przelyk', *cewa_lekka(CP14, 0, LP, 0, (4., 13.)), 'przelyk', cel=99999, bl=.01, p=1, widok=[35, 6])
CPg = przelyk(1.5, 36)
for i, a, b, w in (('p-przelyk-czesc-szyjna', 1393, 1332, [40, 8]), ('p-przelyk-czesc-piersiowa', 1332, ZB.WPU[2]+22, [60, 5]), ('p-przelyk-czesc-brzuszna', ZB.WPU[2]+22, ZB.WPU[2]-1, [20, 5])): B2(i, *lata2(CPg, sz(a), sz(b), .55, 8.), 'obszar', cel=99999, bl=.01, lt=1, p=3, widok=w, sc=dict(mm=110 if a != 1332 else 200))
for i, z, h, w in (('p-przelyk-zwezenie-gorne', Z_ZW[0], 7, [40, 5]), ('p-przelyk-zwezenie-srodkowe', Z_ZW[1], 8, [30, 5]), ('p-przelyk-zwezenie-dolne', Z_ZW[2], 7, [25, 5])): B2(i, *lata2(CPg, sz(z+h), sz(z-h), .6, 3.6), 'obszar', cel=99999, bl=.01, lt=1, p=3, widok=w, sc=dict(mm=90, **(dict(pelne=['zyla-xx'], szklo=['serce', 'komory', 'przedsionek', 'pluco', 'mostek', 'zebr']) if i.endswith('srodkowe') else {})))
B2('p-przelyk-ampulka', *lata2(CPg, sz(1196), sz(1154), .6, 6.), 'obszar', cel=99999, bl=.01, lt=1, p=3, widok=[25, 5], sc=dict(mm=100))
# rozwór przełykowy: owalny pierścień mięśnia przepony wokół przełyku
u = np.linspace(0, 2*np.pi, 49); c0, _ = punkt_na(CP, sz(ZB.WPU[2]+20), 0); s0 = sz(ZB.WPU[2]+20); O_ = np.array([punkt_na(CPg, s0, a, 2.2)[0] for a in u]); L_('p-rozwor-przelykowy', O_, .9, p=3, widok=[10, 30], sc=dict(mm=90)); fq = lambda od, dz: np.array([punkt_na(CPg, s0+dz, a, od)[0] for a in u])
B2('p-rozwor-przelykowy-pierscien', *plyta(np.stack([fq(1.6, -1.6), fq(9, 1.5), fq(15, 5)], 1), np.stack([fq(1.6, 1.4), fq(9, 4.5), fq(15, 7.5)], 1)), 'miesien', i='p-rozwor-przelykowy', cel=300, lt=1, p=3, widok=[10, 30], sc=dict(mm=90))
# nerwy błędne: lewy na przednią, prawy na tylną ścianę przełyku i żołądka (s. 166, 244)
def po(C, S_, K_, od=1.1): return np.array([punkt_na(C, a, np.radians(b), od)[0] for a, b in zip(S_, K_)])
# ——————————————————————————————— ŻOŁĄDEK
f = T3+'/cache/pok_zol_brzuch.pkl'
if os.path.exists(f) and '--od-nowa' not in sys.argv: Z = pickle.load(open(f, 'rb'))
else: Z = ZB.wszystko(); pickle.dump(Z, open(f, 'wb'))
v, t, n = Z['v'], Z['t'], Z['n']; print('żołądek', round(time.time()-t0), 's', Z['obj'])
B1('p-zoladek', v, t, 'zoladek', cel=1800, bl=.6, p=1, widok=[4, 16], sc=dict(mm=175))
def lz(i, F, w, bar='obszar', od=.95, **k): a, b = przytnij(v+n*od, t, F); a, b = bez_okruchow(a, b, .08); cel = int(np.clip(pole(a, b)/50, 100, 460)); B2(i, a, b, bar, cel=cel, bl=.5, lt=1, p=3, widok=w, sc=dict(mm=k.pop('mm', 170)), **k)
for i, (F, w) in Z['laty'].items(): lz(i, F, w)
Z['linie']['p-wpust'] = (np.array([punkt_na(CPg, sz(ZB.WPU[2])+.5, a, 1.1)[0] for a in np.linspace(0, 2*np.pi, 33)]),   .85, [-12, 46])
for i, (P, r, w) in Z['linie'].items(): L_(i, P, r, p=2 if 'krzywizna' in i else 3, widok=w, sc=dict(mm=170 if 'krzywizna' in i else 80))
for i, (x, nn, r, w) in Z['punkty'].items(): R.punkt(i, 'S', x, n=nn, r=r, p=3, widok=w, sc=dict(mm=130))
Q = Z['rzut']
for i, S_, K_, zP, k in (('p-n-bledny-lewy', (1274, 1250, 1220, 1190, 1160, 1135, 1122), (62, 48, 30, 18, 8, 2, 0), Z['nerw_l'], [20, 8]), ('p-n-bledny-prawy', (1274, 1250, 1220, 1190, 1160, 1135, 1122), (238, 222, 205, 192, 186, 182, 180), Z['nerw_p'], [170, 5])):
    P = po(CPg, [sz(q) for q in S_], K_, 1.2); R.naczynie(i, 'S', rowno(krzywa(np.vstack([P, zP[0]]), 2.), 3.), [1.3, 1.1], 'n', lt=1, p=3, widok=k, sc=dict(mm=190))
    for g in zP[1:]: R.naczynie(i, 'S', g, [.8, .3], 'n', lt=1, p=3, widok=k)
# ——————————————————————————————— DWUNASTNICA
CD = dwun(); LD = CD['s'][-1]; print('dwunastnica', round(LD), 'mm'); B1('p-dwunastnica', *cewa_lekka(CD, 0, LD, 15, (3., 6.5)), 'jelito', cel=99999, bl=.01, p=1, widok=[-12, 8], sc=dict(mm=135))
CDg = dwun(1.5, 36)
for i, k, w in (('p-dwunastnica-czesc-gorna', 'gorna', [-25, 15]), ('p-opuszka-dwunastnicy', 'opuszka', [-25, 15]), ('p-dwunastnica-zgiecie-gorne', 'zg_gorne', [-40, 12]), ('p-dwunastnica-czesc-zstepujaca', 'zstep', [-20, 5]), ('p-dwunastnica-zgiecie-dolne', 'zg_dolne', [-15, -5]), ('p-dwunastnica-czesc-pozioma', 'pozioma', [0, 0]), ('p-dwunastnica-czesc-wstepujaca', 'wstep', [10, 5])):
    a, b = DW[k]; B2(i, *lata2(CDg, a, min(b, LD), .6, 4.2, 16), 'obszar', cel=99999, bl=.01, lt=1, p=3, widok=w, sc=dict(mm=110))
B2('p-zgiecie-dwunastniczo-jelitowe', *lata2(CDg, LD-14, LD, .7, 3.6, 16), 'obszar', cel=99999, bl=.01, lt=1, p=3, widok=[20, 10], sc=dict(mm=80))
# mięsień Treitza: od lewej odnogi przepony przy pniu trzewnym (za trzustką) wachlarzem do górnego brzegu zgięcia
gora = [punkt_na(CDg, LD-q, k, .3)[0] for q, k in ((20, 0), (13, 0), (6, 0), (0, 0))]; kk = [max(range(36), key=lambda j: punkt_na(CDg, LD-q, CDg['kat'][j])[0][2]) for q in (20, 13, 6, 0)]; gora = np.array([punkt_na(CDg, LD-q, CDg['kat'][j], .2)[0] for q, j in zip((20, 13, 6, 0), kk)]); p0 = np.array([[7.5, -107, 1077.], [10, -106.5, 1078], [12.5, -106, 1078], [15, -105, 1077.]])
sr = (gora*.45+p0*.55)+np.array([0, 7., 0]); B2('p-m-wieszadlowy-dwunastnicy', *nar_p.plachta([p0, sr, gora], 1.7, 1.6), 'miesien', cel=260, lt=1, p=3, widok=[60, 12], sc=dict(mm=95, szklo=['zoladek', 'watroba', 'trzustka', 'okreznica']))
# ——————————————————————————————— JELITO CZCZE I KRĘTE
CJ, GR = jelito();  LJ = CJ['s'][-1]; print('jelito krezkowe', round(LJ), 'mm, granica', round(GR)); import zol_wnetrza as ZW
JO, KO = ZW.okna(CJ, GR); print('okna: czcze', JO, 'kręte', KO)      # odcinki, które w scenach wnętrza są otwarte
def cz(ob, i, a, b, bar, cel, **k): B1(ob, *cewa_lekka(CJ, max(0, a-1.), min(b+1., LJ)), bar, i=i, cel=99999, bl=.01, p=1, **k)
s_ = dict(mm=230); PJ = 'p-jelito-czcze'; PK_ = 'p-jelito-krete'
cz('p-jelito-czcze', PJ, 0, JO[0], 'jelito', 2150, widok=[12, 8]); cz('p-jelito-czcze-2', PJ, JO[0], JO[1], 'jelito', 330, widok=[12, 8]); cz('p-jelito-czcze-3', PJ, JO[1], GR, 'jelito', 750, widok=[12, 8])
cz('p-jelito-krete', PK_, GR, KO[0], 'krete', 2000, widok=[-6, 4]); cz('p-jelito-krete-2', PK_, KO[0], KO[1], 'krete', 330, widok=[-6, 4]); cz('p-jelito-krete-3', PK_, KO[1], LJ, 'krete', 2350, widok=[-6, 4])
brz = lambda k, od: np.array([punkt_na(CJ, a, k, od)[0] for a in np.arange(3, LJ-3, 6.)]); L_('p-brzeg-krezkowy', brz(0, .3), .8, p=3, widok=[160, 10], sc=dict(mm=230)); L_('p-brzeg-wolny', brz(np.pi, .3), .8, p=3, widok=[5, 5], sc=dict(mm=230))
L_('p-nasada-krezki', nasada(), 1.1, p=2, widok=[5, 8], sc=dict(mm=230, szklo=['zoladek', 'watroba', 'okreznica'], ukryj=[PJ, PK_]))
K = krezka(CJ); a_, b_ = K+0, None; n_ = np.cross(np.gradient(K, axis=0), np.gradient(K, axis=1)); n_ = norma(n_); wg = np.linspace(1.1, .45, K.shape[1])[None, :, None]; B2('p-krezka-jelita', *plyta(K+n_*wg, K-n_*wg), 'krezka', cel=2200, bl=1.8, p=2, lt=0, widok=[10, 14], sc=dict(mm=250, ukryj=[PJ, PK_]))
# uchyłek Meckela: brzeg wolny, w modelu ok. 40 cm od zastawki (na skróconym jelicie odpowiada to 50–100 cm)
sM = ZW.miejsce_uchylka(CJ, LJ); p0, k0 = punkt_na(CJ, sM, np.pi, -3.); g_ = np.array([0, 0, -.35]); PM = krzywa([p0, p0+k0*12, p0+k0*24+g_*8, p0+k0*34+g_*24, p0+k0*40+g_*42], 2.); rM = np.interp(np.linspace(0, 1, len(PM)), [0, .12, .5, .85, .95, 1], [9.0, 7.2, 6.6, 6.4, 5., 2.6]); B2('p-uchylek-kretniczy', *rurka(PM, rM, 16), 'krete', cel=300, lt=1, p=3, widok=ZW.wid(k0+np.array([.45, 0, 0])), sc=dict(mm=110, pokaz=[PK_, PK_+'-2', PK_+'-3']))
# ——————————————————————————————— WNĘTRZA, WARSTWY, WYCINKI, WĘZŁY
E = dict(R=R, B2=B2, L_=L_, Z=Z, CP=CP, CPg=CPg, CD=CD, CJ=CJ, GR=GR, LJ=LJ, JO=JO, KO=KO, sz=sz, PJ=PJ, PK_=PK_, po=po, G=G); ZW.dodaj(E)
pickle.dump(G, open(T3+'/cache/pok_zol.pkl', 'wb')); print('geometria', round(time.time()-t0), 's'); import zol_wlokna as WL; fw = WL.pasuje(E); D2.P.zapisz = lambda: WL.zapisz(D2.P, fw); R.zapisz(); print('razem', round(time.time()-t0), 's')
