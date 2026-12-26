"""Dane próbne silnika: tętnice wprost z bazy (NIE do atlasu) -> silnik/proba/dane3d.json"""
import sys, os, time, json, concurrent.futures as cf
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/t3d/lib')
import tetnice as M; from tetnice import *
P0 = T3+'/silnik/proba'
Z = [  # id, nazwy bazy, rodzic|None, strona, start
 ('aorta-wstepujaca', ['Ascending aorta'], 'S', (0, -75, 1230)), ('luk-aorty', ['Arch of aorta'], 'S', None), ('aorta-piersiowa', ['Descending thoracic aorta'], 'S', None), ('aorta-brzuszna', ['Abdominal aorta'], 'S', None),
 ('pien-ramienno-glowowy', ['Brachiocephalic artery'], 'S', None), ('t-szyjna-wspolna-prawa', ['Right common carotid artery'], 'P', None), ('t-podobojczykowa-prawa', ['Right subclavian artery'], 'P', None),
 ('t-szyjna-wspolna', ['Left common carotid artery'], 'L!', None), ('t-podobojczykowa', ['Left subclavian artery'], 'L!', None), ('t-szyjna-wewnetrzna', ['Left internal carotid artery'], 'L', None), ('t-kregowa', ['Left vertebral artery'], 'L', None),
 ('t-pachowa', ['Left axillary artery'], 'L', None), ('t-ramienna', ['Left brachial artery'], 'L', None), ('t-gleboka-ramienia', ['Left deep brachial artery'], 'L', None), ('t-promieniowa', ['Left radial artery'], 'L', None), ('t-lokciowa', ['Left ulnar artery'], 'L', None),
 ('t-miedzykostna-wspolna', ['Left common interosseous artery'], 'L', None), ('t-miedzykostna-przednia', ['Left anterior interosseous artery'], 'L', None), ('t-wsteczna-promieniowa', ['Left radial recurrent artery'], 'L', None),
 ('luk-dloniowy-powierzchowny', ['Left superficial palmar arterial arch'], 'L', None), ('luk-dloniowy-gleboki', ['Left deep palmar arch'], 'L', None),
 ('tt-dloniowe-wspolne-palcow', ['Left first common palmar digital artery'], 'L1', None), ('tt-dloniowe-wspolne-palcow', ['Left second common palmar digital artery'], 'L2', None), ('tt-dloniowe-wspolne-palcow', ['Left third common palmar digital artery'], 'L3', None), ('tt-dloniowe-wspolne-palcow', ['Left fourth common palmar digital artery'], 'L4', None),
 ('t-okalajaca-ramie-tylna', ['Left posterior circumflex humeral artery'], 'L', None), ('t-okalajaca-ramie-przednia', ['Left anterior circumflex humeral artery'], 'L', None), ('t-podlopatkowa', ['Left subscapular artery'], 'L', None), ('t-piersiowo-grzbietowa', ['Left thoracodorsal artery'], 'L', None), ('t-okalajaca-lopatke', ['Left circumflex scapular artery'], 'L', None), ('t-piersiowa-boczna', ['Left lateral thoracic artery'], 'L', None),
 ('t-poboczna-lokciowa-gorna', ['Left superior ulnar collateral artery'], 'L', None), ('t-poboczna-lokciowa-dolna', ['Left inferior ulnar collateral artery'], 'L', None),
 ('t-piersiowa-wewnetrzna', ['Left internal thoracic artery'], 'L', None), ('t-miesniowo-przeponowa', ['Left musculophrenic artery'], 'L', None), ('t-nabrzuszna-gorna', ['Left superior epigastric artery'], 'L', None), ('pien-tarczowo-szyjny', ['Left thyrocervical trunk'], 'L', None), ('t-tarczowa-dolna', ['Left inferior thyroid artery'], 'L', None), ('t-nadlopatkowa', ['Left suprascapular artery'], 'L', None), ('t-poprzeczna-szyi', ['Left transverse cervical artery'], 'L', None), ('pien-zebrowo-szyjny', ['Left costocervical trunk'], 'L', None),
 ('pien-trzewny', ['Celiac trunk'], 'S', None), ('t-zoladkowa-lewa', ['Left gastric artery'], 'S', None), ('t-watrobowa-wspolna', ['Common hepatic artery'], 'S', None), ('t-watrobowa-wlasciwa', ['Hepatic artery proper'], 'S', None), ('t-sledzionowa', ['Splenic artery'], 'S', None), ('t-zoladkowo-dwunastnicza', ['Gastroduodenal artery'], 'S', None), ('t-krezkowa-gorna', ['Superior mesenteric artery'], 'S', None), ('t-krezkowa-dolna', ['Inferior mesenteric artery'], 'S', None), ('t-kretniczo-okreznicza', ['Ileocolic artery'], 'S', None), ('t-okreznicza-srodkowa', ['Middle colic artery'], 'S', None), ('t-okreznicza-prawa', ['Right colic artery'], 'S', None), ('t-okreznicza-lewa', ['Left colic artery'], 'S', None), ('t-odbytnicza-gorna', ['Superior rectal artery'], 'S', None),
 ('tt-jelita-czczego-i-kretego', ['Ileal artery'], 'S1', None), ('tt-jelita-czczego-i-kretego', ['Jejunal artery'], 'S2', None),
 ('t-nerkowa', ['Left renal artery'], 'L!', None), ('t-nerkowa', ['Right renal artery'], 'P', None), ('t-przeponowa-dolna', ['Left inferior phrenic artery'], 'L', None), ('t-jadrowa-t-jajnikowa', ['Left testicular artery'], 'L', None), ('t-nadnerczowa-srodkowa', ['Left middle suprarenal artery'], 'L', None),
 ('t-biodrowa-wspolna', ['Left common iliac artery'], 'L!', None), ('t-biodrowa-wspolna', ['Right common iliac artery'], 'P', None), ('t-biodrowa-wewnetrzna', ['Left internal iliac artery'], 'L', None), ('t-biodrowa-zewnetrzna', ['Left external iliac artery'], 'L', None), ('t-posladkowa-gorna', ['Left superior gluteal artery'], 'L', None), ('t-posladkowa-dolna', ['Left inferior gluteal artery'], 'L', None), ('t-zaslonowa', ['Left obturator artery'], 'L', None), ('t-nabrzuszna-dolna', ['Left inferior epigastric artery'], 'L', None),
 ('t-udowa', ['Left femoral artery'], 'L', None), ('t-gleboka-uda', ['Left deep femoral artery'], 'L', None), ('t-okalajaca-udo-boczna', ['Left lateral circumflex femoral artery'], 'L', None), ('t-okalajaca-udo-przysrodkowa', ['Left medial circumflex femoral artery'], 'L', None), ('t-zstepujaca-kolana', ['Left descending genicular artery'], 'L', None), ('t-podkolanowa', ['Left popliteal artery'], 'L', None),
 ('t-gorna-przysrodkowa-kolana', ['Left medial superior genicular artery'], 'L', None), ('t-gorna-boczna-kolana', ['Left lateral superior genicular artery'], 'L', None), ('t-dolna-przysrodkowa-kolana', ['Left inferior medial genicular artery'], 'L', None), ('t-dolna-boczna-kolana', ['Left inferior lateral genicular artery'], 'L', None),
 ('t-piszczelowa-przednia', ['Left anterior tibial artery'], 'L', None), ('t-piszczelowa-tylna', ['Left posterior tibial artery'], 'L', None), ('t-strzalkowa', ['Left peroneal artery'], 'L', None), ('t-grzbietowa-stopy', ['Left dorsalis pedis artery'], 'L', None), ('t-lukowata', ['Left arcuate artery'], 'L', None), ('t-podeszwowa-przysrodkowa', ['Left medial plantar artery'], 'L', None), ('t-podeszwowa-boczna', ['Left lateral plantar artery'], 'L', None), ('luk-podeszwowy', ['Left plantar arch'], 'L', None),
 ('t-srodkowa-mozgu', ['Left middle cerebral artery'], 'L', None), ('t-przednia-mozgu', ['Left anterior cerebral artery'], 'L', None), ('t-podstawna', ['Basilar artery'], 'S', None), ('t-oczna', ['Left ophthalmic artery'], 'L', None),
 ('t-wiencowa-prawa', ['Right coronary artery'], 'S', None), ('t-wiencowa-lewa', ['Left coronary artery'], 'S', None), ('g-okalajaca', ['Circumflex branch of left coronary artery'], 'S', None), ('g-miedzykomorowa-przednia', ['Anterior interventricular branch of left coronary artery'], 'S', None),
]
def os1(z):
    i, n, s, st = z; v = None
    for q in n:
        if pliki(q): v = q; break
    if not v: return z, None
    try: return z, os_z_siatki(v, start=st)
    except Exception as e: return z, None
def odw(g): return dict(g, os=g['os'][::-1], r=g['r'][::-1])
if __name__ == '__main__':
    t = time.time(); cz = json.load(open(P0+'/_osie.json')) if os.path.exists(P0+'/_osie.json') else {}
    brak = [z for z in Z if '|'.join(z[1]) not in cz]
    with cf.ProcessPoolExecutor(3) as ex:
        for z, g in ex.map(os1, brak): cz['|'.join(z[1])] = None if g is None else [dict(os=x['os'].round(2).tolist(), r=x['r'].round(2).tolist(), od=x['od'][0] if x['od'] else None) for x in g[:4]]
    json.dump(cz, open(P0+'/_osie.json', 'w')); print('brak:', [k for k, v in cz.items() if not v], round(time.time()-t))
    M.T3 = P0; R = Region('_proba'); osie = {}
    for z in sorted([z for z in Z if cz.get('|'.join(z[1]))], key=lambda z: TT[z[0]]['gl']):
        i, n, s, st = z; G = cz['|'.join(n)]; g = G[0]; P = np.array(g['os']); r = np.array(g['r'])
        rod = TT[i]['od']
        while rod and TT[rod]['gr']: rod = TT[rod]['od']
        if st is None and rod in osie:                                 # kierunek: początek bliżej rodzica
            D = lambda p: min(np.linalg.norm(q-p, axis=1).min() for q in osie[rod])
            if D(P[-1]) < D(P[0]): P, r = P[::-1], r[::-1]
        osie.setdefault(i, []).append(P)
        for j, k in enumerate(G[1:]): osie[i].append(np.array(k['os']))
        w = dict(strona=s[0], cz=int(s[1]) if s[1:].isdigit() else 0, lustro='!' not in s)
        R.dodaj(i, P, r, zr='baza', **w)
        for j, k in enumerate(G[1:3]):
            if len(k['os']) > 5: R.dodaj(i, k['os'], k['r'], zr='baza', **dict(w, cz=10+j+w['cz']*10))
    R.zapisz(); sklej(wyjscie=P0+'/dane3d.json')
