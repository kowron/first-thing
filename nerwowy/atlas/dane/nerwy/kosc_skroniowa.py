"""Kość skroniowa – nerwy VII i VIII, jama bębenkowa (t. V, s. 170–172, 208–224)."""
from _wspolne import *
from pathlib import Path
from nerwy import *
from _obwod import *
from _bryly_wspolne import wczytaj_tk, tk
# prawdziwa kość skroniowa otwarta wzdłuż nerwu twarzowego: od przewodu słuchowego wewnętrznego przez kolanko i ścianę jamy bębenkowej do otworu rylcowo-sutkowego. Bryły, malowane cięcie i nerwy w kanałach liczy _obwod_robocze/licz_skroniowa.py; kosteczki i mięśnie jamy bębenkowej są wspólne z okolicą ucha
B = wczytaj_tk('skroniowa'); OE = 'openear'; KO, KC, SL, SC, SK, NE, NC, VIII = '#E6D9BF', '#B98F72', '#CF9486', '#A3574D', '#DDB59F', '#E3AC45', '#A8742A', '#E8C983'
UCHO = ['mloteczek', 'kowadelko', 'strzemiaczko', 'staw-kowadelkowo-mloteczkowy', 'staw-kowadelkowo-strzemiaczkowy', 'miesien-strzemiaczkowy-ucha']; WSZ = ['ks-'+k for k in B]
O = Okolica('kosc_skroniowa', 'Kość skroniowa – nerwy VII i VIII, jama bębenkowa', widok=dict(cel=(33, -83, 1501.8), szer=92, wys=57, pion=dict(cel=(33, -83, 1501.8), szer=78, wys=62), kartaGora=.58, tel=dict(cel=(34, -83, 1501), szer=66, wys=62), az=14, el=9, bok='L', prawa='brak', naturalne=1, tkanka=True, gleb=False, poziom=4, dookola='calosc', trwaly=1, stoj=1, napisow=10, zostan=[*WSZ, *UCHO], nazwa='droga nerwu twarzowego',
    takze=['kosc-skroniowa', 'komorki-sutkowe', 'jama-bebenkowa', 'slimak', 'przewod-sluchowy-zewnetrzny-kostny', 'blona-bebenkowa', 'mloteczek', 'kowadelko', 'strzemiaczko'],
    podpisy=['zwój kolanka', 'kolanko nerwu twarzowego', 'nerw skalisty większy', 'struna bębenkowa', 'nerw twarzowy', 'część ślimakowa nerwu przedsionkowo-ślimakowego', 'komórki sutkowe', 'jama bębenkowa', 'nerw pośredni', 'nerw uszny tylny', 'kanał nerwu twarzowego', 'otwór rylcowo-sutkowy', 'przewód słuchowy wewnętrzny', 'ślimak', 'błona bębenkowa', 'nerw strzemiączkowy']),
    tlo={**CICHO, 'ks': 'pelny', **dict.fromkeys(WSZ, 'pelny'), **dict.fromkeys(UCHO, 'pelny')})
NM = {}; O.obraz((Path(__file__).parent/'bryly/skroniowa_obraz.webp').read_bytes(), .2)
def b(pl, k, c, c2=None, nowa=False, mk=None, zr=OE, **kw): return tk(O, pl, 'ks-'+k, B[k], c, c2, strona='L', zr=zr, nowa=nowa or pl is None, mk=mk, grupa='ks', **kw)
takze = lambda k, *L: [O.pola_ciecia.setdefault(slug(pl), [pl, []])[1].append('ks-'+k) for pl in L]
b('kość skroniowa', 'kosc', KO, KC, mk=.22); b('kość skroniowa', 'ciecie', KO, mk=.4); b('komórki sutkowe', 'komorki', '#E2CBB3', '#B07B66', mk=.5); b('jama bębenkowa', 'jama', SL, SC, mk=1.2); b('przewód słuchowy zewnętrzny kostny', 'przewod-zewn', SK, '#B9796A', mk=.6); b('przewód słuchowy wewnętrzny', 'przewod-wewn', KO, KC, mk=.3); b('ślimak', 'slimak', '#EBDCC6', KC, mk=.5); b('błona bębenkowa', 'blona', '#DCD5CE', mk=.9)
b('kanał nerwu twarzowego', 'kanal', '#E3CFB2', KC, nowa=True, mk=.4, poziom=2, s_='215')
# ——— nerw twarzowy z gałęziami ———
b('nerw twarzowy', 'vii-poczatek', NE, NC, mk=.8); b('nerw twarzowy', 'vii-kanal', NE, NC, mk=.8); b('kolanko nerwu twarzowego', 'kolanko', NE, NC, nowa=True, mk=.8, poziom=2, s_='215'); takze('kolanko', 'nerw twarzowy')
b('zwój kolanka', 'zwoj-kolanka', '#A793CF', nowa=True, mk=.8, poziom=2, s_='212, 215'); b('nerw skalisty większy', 'skalisty-wiekszy', NE, mk=.8); b('nerw pośredni', 'posredni', '#EBC36A', mk=.8); b('struna bębenkowa', 'struna', '#EBC36A', nowa=True, mk=.8, poziom=2, s_='216–217'); b('nerw strzemiączkowy', 'strzemiaczkowy', '#EBC36A', nowa=True, mk=.8, poziom=3, s_='216')
for k, nm in (('kolanko', 'kolanko nerwu twarzowego'), ('zwoj-kolanka', 'zwój kolanka'), ('skalisty-wiekszy', 'n. skalisty większy'), ('struna', 'struna bębenkowa'), ('strzemiaczkowy', 'n. strzemiączkowy'), ('posredni', 'n. pośredni'), ('uszny-tylny', 'n. uszny tylny'), ('dwubrzuscowa', 'g. dwubrzuścowa')): NM[k] = nm          # po wybraniu nerwu twarzowego świecą także jego gałęzie, każda ze swoim podpisem
b('nerw uszny tylny', 'uszny-tylny', NE, mk=.8); b('nerw twarzowy', 'dwubrzuscowa', NE, mk=.8)
# ——— nerw przedsionkowo-ślimakowy: na dnie przewodu słuchowego wewnętrznego dzieli się na dwie części ———
b('część ślimakowa nerwu przedsionkowo-ślimakowego', 'slimakowy', VIII, '#B08F4E', mk=.8); b('część przedsionkowa nerwu przedsionkowo-ślimakowego', 'przedsionkowy', '#DDB970', '#A5823F', nowa=True, mk=.8, poziom=2, s_='170'); takze('slimakowy', 'nerw przedsionkowo-ślimakowy'); takze('przedsionkowy', 'nerw przedsionkowo-ślimakowy')
O.nerw('nerw przedsionkowo-ślimakowy', DROGI['nerw-przedsionkowo-slimakowy'], r=(1.35, 1.2), poziom=2, wlokna='c', s_='170–172', seg='VIII', skr='n. przedsionkowo-ślimakowy (VIII)', w_kosci=[(.35, 1)], omin=False)          # rurka dla podstawy czaszki; tutaj widać bryły z przewodu
# ——— karty (s. 212–217) ———
O.karta('struna bębenkowa', skad='n. twarzowy, tuż nad otworem rylcowo-sutkowym', czuje='smak z przodu języka', droga=['cofa się ku górze własnym kanalikiem w kości', 'łukiem przez jamę bębenkową, między młoteczkiem a kowadełkiem', 'opuszcza ją szczeliną skalisto-bębenkową', 'dochodzi od tyłu do n. językowego'], strony='216–217')
O.karta('nerw strzemiączkowy', skad='zstępujący odcinek n. twarzowego', porusza='m. strzemiączkowy', strony='216')
O.karta('zwój kolanka', opis='ciała komórek czuciowych nerwu twarzowego; ich wypustki ku mózgowiu tworzą nerw pośredni', strony='212–215')
O.karta('kolanko nerwu twarzowego', opis='tu nerw zawraca ku tyłowi niemal pod kątem prostym i oddaje nerw skalisty większy', strony='215')
O.karta('kanał nerwu twarzowego', opis='ok. 30 mm w kości: w bok i do przodu, kolankiem do tyłu, ścianą jamy bębenkowej i w dół do otworu rylcowo-sutkowego', strony='215')
for k, nm in NM.items(): O.B['ks-'+k]['nm'] = nm; k in ('kolanko', 'dwubrzuscowa') or takze(k, 'nerw twarzowy')

def na_powierzchni(k, *P):
    """kropka podpisu na najbliższym miejscu bryły zwróconym do przodu"""
    v, n = np.asarray(B[k]['v'], float), np.asarray(B[k]['n'], float); W = [int(np.argmin(np.linalg.norm(v-p, axis=1)+(n[:, 1] > -.3)*50)) for p in P]; O.B['ks-'+k]['kt'] = [[*(round(float(x), 2) for x in v[i]), *(int(round(float(x)*9)) for x in n[i])] for i in W]
na_powierzchni('komorki', (44, -76, 1488), (48, -76, 1487), (50, -76, 1484), (52, -76, 1490)); na_powierzchni('jama', (28.5, -82, 1502), (27, -82, 1500), (26, -83, 1504)); na_powierzchni('przewod-zewn', (39, -84, 1503), (40, -84, 1501)); O.B['ks-kolanko']['kt'] = [[27.2, -88.1, 1511.1, 2, -8, 2], [27.9, -87.7, 1510.8, 2, -8, 2], [28.7, -87.0, 1510.5, 2, -8, 2]]; O.B['ks-vii-kanal']['kt'] = [[34.0, -80.3, 1498.5, 0, -9, 0], [34.3, -80.5, 1495.6, 0, -9, 0], [34.9, -80.8, 1492.4, 0, -9, 0], [35.8, -81.2, 1489.6, 0, -9, 0]]          # kropka na odcinku za zwojem, nie na samym zwoju
if __name__ == '__main__':
    [w.update(dom=3, zewn=1, paczka='skroniowa') for w in O.B.values() if not w.get('wid')]; O.zapisz()
