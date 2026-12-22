"""Spis obiektów ciała: id, nazwa polska (Bochenek), łacina, źródło w bazie, grupa, materiał, głębokość, paczka, budżet trójkątów, obróbka.
O(paczka, id, nazwa, łacina, źródło, g, mat, gleb, tr, para=True: źródło z '~' = Left/Right; dl = krok zagęszczenia mm, sk = skala wygładzania mm)"""
SPIS = []
def O(pak, id, n, la, zr, g, mat, gleb, tr, para=False, dl=0, sk=0, **k): SPIS.append(dict(pak=pak, id=id, n=n, la=la, zr=zr, g=g, mat=mat, gleb=gleb, tr=tr, para=para, dl=dl, sk=sk, **k))
RZ = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']
LAC = ['', 'prima', 'secunda', 'tertia', 'quarta', 'quinta', 'sexta', 'septima', 'octava', 'nona', 'decima', 'undecima', 'duodecima']; LAN = ['', 'primum', 'secundum', 'tertium', 'quartum', 'quintum']; DIG = ['', 'primi', 'secundi', 'tertii', 'quarti', 'quinti']
ANG = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth']
P = 'podstawa'
def K(id, n, la, zr, tr, para=False, dl=2, sk=1.6, mat='kosc', gleb=3, **k): O(P, id, n, la, zr, 'kosc', mat, gleb, tr, para, dl, sk, **k)
# czaszka
K('kosc-czolowa', 'kość czołowa', 'os frontale', 'Frontal bone', 4200, sk=1.5, puch=.3); K('kosc-ciemieniowa', 'kość ciemieniowa', 'os parietale', '~ parietal bone', 2600, 1, sk=1.8, puch=.3)
K('kosc-potyliczna', 'kość potyliczna', 'os occipitale', 'Occipital bone', 4000, sk=1.6, puch=.3); K('kosc-skroniowa', 'kość skroniowa', 'os temporale', '~ temporal bone', 4600, 1, sk=1.1, puch=.3)
K('kosc-klinowa', 'kość klinowa', 'os sphenoidale', 'Sphenoid bone', 6500, sk=1.1); K('kosc-sitowa', 'kość sitowa', 'os ethmoidale', 'Ethmoid', 4500, dl=3, sk=.7)
K('malzowina-dolna', 'małżowina nosowa dolna', 'concha nasalis inferior', '~ inferior nasal concha', 500, 1, dl=1.5, sk=.9); K('kosc-lzowa', 'kość łzowa', 'os lacrimale', '~ lacrimal bone', 400, 1, dl=1.5, sk=.9)
K('kosc-nosowa', 'kość nosowa', 'os nasale', '~ nasal bone', 420, 1, dl=1.6, sk=1); K('lemiesz', 'lemiesz', 'vomer', 'Vomer', 700, dl=2, sk=.8)
K('szczeka', 'szczęka', 'maxilla', '~ maxilla', 4600, 1, dl=1.7, sk=1); K('kosc-podniebienna', 'kość podniebienna', 'os palatinum', '~ palatine bone', 1300, 1, dl=1.6, sk=.8)
K('kosc-jarzmowa', 'kość jarzmowa', 'os zygomaticum', '~ zygomatic bone', 1200, 1, dl=1.8, sk=1.2); K('zuchwa', 'żuchwa', 'mandibula', 'Mandible', 6000, dl=2, sk=1.2)
K('kosc-gnykowa', 'kość gnykowa', 'os hyoideum', 'FJ3201', 900, dl=1.4, sk=1)
Z = ['central secondary incisor', 'lateral secondary incisor', 'secondary canine', 'first secondary premolar', 'second secondary premolar', 'first secondary molar', 'second secondary molar']
K('zeby-gorne', 'zęby górne', 'dentes superiores', [f'~ upper {z} tooth' for z in Z], 2600, 1, dl=.9, sk=.35, mat='zab', gleb=2); K('zeby-dolne', 'zęby dolne', 'dentes inferiores', [f'~ lower {z} tooth' for z in Z], 2400, 1, dl=.9, sk=.35, mat='zab', gleb=2)
# kręgosłup
K('kreg-c1', 'kręg szczytowy (C1)', 'atlas', 'Atlas', 1900, dl=1.8, sk=1.2); K('kreg-c2', 'kręg obrotowy (C2)', 'axis', 'Axis', 1900, dl=1.8, sk=1.2)
for i in range(3, 8): K(f'kreg-c{i}', f'kręg szyjny C{i}', f'vertebra cervicalis {RZ[i]}', f'{ANG[i].capitalize()} cervical vertebra', 1700, dl=1.8, sk=1.2)
for i in range(1, 13): K(f'kreg-th{i}', f'kręg piersiowy Th{i}', f'vertebra thoracica {RZ[i]}', f'{ANG[i].capitalize()} thoracic vertebra', 1500, dl=2.0, sk=2.1)
for i in range(1, 6): K(f'kreg-l{i}', f'kręg lędźwiowy L{i}', f'vertebra lumbalis {RZ[i]}', f'{ANG[i].capitalize()} lumbar vertebra', 1700, dl=2.2, sk=2.4)
K('kosc-krzyzowa', 'kość krzyżowa i guziczna', 'os sacrum et os coccygis', 'Sacrum', 5200, dl=2.6, sk=1.6)
D = 'Intervertebral disk of '; O(P, 'krazki-szyjne', 'krążki międzykręgowe szyjne', 'disci intervertebrales cervicales', [D+'axis']+[D+f'{ANG[i]} cervical vertebra' for i in range(3, 8)], 'chrzastka', 'chrzastka', 3, 2100, dl=1.6, sk=1.2)
O(P, 'krazki-piersiowe', 'krążki międzykręgowe piersiowe', 'disci intervertebrales thoracici', [D+f'{ANG[i]} thoracic vertebra' for i in range(1, 12)]+['Intervertebral disk'], 'chrzastka', 'chrzastka', 3, 4200, dl=1.8, sk=1.5)
O(P, 'krazki-ledzwiowe', 'krążki międzykręgowe lędźwiowe', 'disci intervertebrales lumbales', [D+f'{ANG[i]} lumbar vertebra' for i in range(1, 6)], 'chrzastka', 'chrzastka', 3, 2400, dl=2, sk=1.8)
# klatka
for i in range(1, 13): K(f'zebro-{i}', f'żebro {RZ[i]}', f'costa {LAC[i]}', f'~ {ANG[i]} rib', [0, 700, 850, 900, 950, 1000, 1000, 1000, 950, 900, 800, 600, 420][i], 1, dl=3, sk=1.5, gleb=2)
for i in range(1, 8): O(P, f'chrzastka-zebrowa-{i}', f'chrząstka żebrowa {RZ[i]}', f'cartilago costalis {LAC[i]}', f'~ {ANG[i]} costal cartilage', 'chrzastka', 'chrzastka', 2, [0, 260, 300, 320, 340, 420, 520, 800][i], True, 2.4, 1.6)
K('rekojesc-mostka', 'rękojeść mostka', 'manubrium sterni', 'Manubrium', 1100, dl=2.2, sk=1.6, gleb=2); K('trzon-mostka', 'trzon mostka', 'corpus sterni', 'Body of sternum', 1500, dl=2.2, sk=1.6, gleb=2); K('wyrostek-mieczykowaty', 'wyrostek mieczykowaty', 'processus xiphoideus', 'Xiphoid process', 400, dl=1.8, sk=1.3, gleb=2)
# kończyna górna
K('obojczyk', 'obojczyk', 'clavicula', '~ clavicle', 1000, 1, dl=2.4, sk=2, gleb=2); K('lopatka', 'łopatka', 'scapula', '~ scapula', 3600, 1, dl=3, sk=1.4); K('kosc-ramienna', 'kość ramienna', 'humerus', '~ humerus', 2400, 1, dl=3, sk=2.2)
K('kosc-promieniowa', 'kość promieniowa', 'radius', '~ radius', 1600, 1, dl=2.6, sk=2); K('kosc-lokciowa', 'kość łokciowa', 'ulna', '~ ulna', 1700, 1, dl=2.6, sk=2)
for id, n, la, a, t in [('lodeczkowata', 'łódeczkowata', 'scaphoideum', 'scaphoid', 460), ('ksiezycowata', 'księżycowata', 'lunatum', 'lunate', 420), ('trojgraniasta', 'trójgraniasta', 'triquetrum', 'triquetral', 380), ('grochowata', 'grochowata', 'pisiforme', 'pisiform', 260), ('czworoboczna-wieksza', 'czworoboczna większa', 'trapezium', 'trapezium', 440), ('czworoboczna-mniejsza', 'czworoboczna mniejsza', 'trapezoideum', 'trapezoid', 380), ('glowkowata', 'główkowata', 'capitatum', 'capitate', 520), ('haczykowata', 'haczykowata', 'hamatum', 'hamate', 520)]:
    K('kosc-'+id, 'kość '+n, 'os '+la, '~ '+a, t, 1, dl=1.2, sk=1)
for i in range(1, 6): K(f'kosc-srodrecza-{i}', f'kość śródręcza {RZ[i]}', f'os metacarpi {LAN[i]}', f'~ {ANG[i]} metacarpal bone', 640, 1, dl=1.5, sk=1.2)
PR = ['', 'thumb', 'index finger', 'middle finger', 'ring finger', 'little finger']; PS = ['', 'big toe', 'second toe', 'third toe', 'fourth toe', 'little toe']
for i in range(1, 6):
    for c, cn, cl, t in [('Proximal', 'bliższy', 'proximalis', 460), ('Middle', 'środkowy', 'media', 380), ('Distal', 'dalszy', 'distalis', 340)]:
        if i == 1 and c == 'Middle': continue
        K(f'paliczek-reki-{cn.replace("ż","z").replace("ś","s")}-{i}', f'paliczek {cn} palca {RZ[i]} ręki', f'phalanx {cl} digiti {DIG[i]} manus', f'{c} phalanx of ~ {PR[i]}', t, 1, dl=1.2, sk=1)
# kończyna dolna
K('kosc-miedniczna', 'kość miedniczna', 'os coxae', '~ hip bone', 5000, 1, dl=2.8, sk=2); K('kosc-udowa', 'kość udowa', 'femur', '~ femur', 3600, 1, dl=3.4, sk=2.6); K('rzepka', 'rzepka', 'patella', '~ patella', 520, 1, dl=2, sk=1.7)
K('piszczel', 'kość piszczelowa', 'tibia', '~ tibia', 2600, 1, dl=3.2, sk=2.5); K('strzalka', 'kość strzałkowa', 'fibula', '~ fibula', 1400, 1, dl=2.8, sk=2)
for id, n, la, a, t in [('kosc-skokowa', 'kość skokowa', 'talus', '~ talus', 1300), ('kosc-pietowa', 'kość piętowa', 'calcaneus', '~ calcaneus', 1500), ('kosc-lodkowata', 'kość łódkowata', 'os naviculare', 'Navicular bone of ~ foot', 640), ('kosc-klinowata-przysrodkowa', 'kość klinowata przyśrodkowa', 'os cuneiforme mediale', '~ medial cuneiform bone', 640), ('kosc-klinowata-posrednia', 'kość klinowata pośrednia', 'os cuneiforme intermedium', '~ intermediate cuneiform bone', 460), ('kosc-klinowata-boczna', 'kość klinowata boczna', 'os cuneiforme laterale', '~ lateral cuneiform bone', 560), ('kosc-szescienna', 'kość sześcienna', 'os cuboideum', '~ cuboid bone', 700)]: K(id, n, la, a, t, 1, dl=1.6, sk=1.3)
for i in range(1, 6): K(f'kosc-srodstopia-{i}', f'kość śródstopia {RZ[i]}', f'os metatarsi {LAN[i]}', f'~ {ANG[i]} metatarsal bone', 760 if i == 1 else 680, 1, dl=1.6, sk=1.3)
for i in range(1, 6):
    for c, cn, cl, t in [('Proximal', 'bliższy', 'proximalis', 380), ('Middle', 'środkowy', 'media', 260), ('Distal', 'dalszy', 'distalis', 260)]:
        if i == 1 and c == 'Middle': continue
        K(f'paliczek-stopy-{cn.replace("ż","z").replace("ś","s")}-{i}', f'paliczek {cn} palca {RZ[i]} stopy', f'phalanx {cl} digiti {DIG[i]} pedis', f'{c} phalanx of ~ {PS[i]}', t+(160 if i == 1 else 0), 1, dl=1.2, sk=1)
K('trzeszczki', 'trzeszczki stopy', 'ossa sesamoidea pedis', 'Sesamoid bone of ~ foot', 260, 1, dl=1.2, sk=.9)
# skóra, serce, główne narządy
O(P, 'skora', 'skóra', 'cutis', None, 'skora', 'skora', 0, 27500, f='skora_czesc', arg=['reszta'], wn=.25)
O(P, 'skora-krocze', 'skóra', 'cutis', None, 'skora', 'skora', 0, 2800, f='skora_czesc', arg=['m'], wn=.25, d=dict(plec='m')); O(P, 'skora-krocze', 'skóra', 'cutis', None, 'skora', 'skora', 0, 1500, f='skora_czesc', arg=['k'], wn=.25, d=dict(plec='k'))
N = 'narzad'
O(P, 'komory-serca', 'komory serca', 'ventriculi cordis', 'Wall of ventricle', N, 'serce', 2, 7000, dl=3, sk=1.1, ag='serce'); O(P, 'przedsionek-prawy', 'przedsionek prawy', 'atrium dextrum', 'Wall of right atrium', N, 'serce', 2, 2200, dl=3, sk=1.1, ag='serce')
O(P, 'przedsionek-lewy', 'przedsionek lewy', 'atrium sinistrum', 'Wall of left atrium', N, 'serce', 2, 2200, dl=3, sk=1.1, ag='serce')
O(P, 'pien-plucny', 'pień płucny i tętnice płucne', 'truncus pulmonalis', ['Pulmonary trunk', 'Left pulmonary artery', 'Right pulmonary artery'], N, 'naczynie', 2, 2200, dl=2.4, sk=1, ag='serce')
O(P, 'zyla-glowna-gorna', 'żyła główna górna', 'vena cava superior', 'Superior vena cava', 'zyla', 'zyla', 2, 300, dl=2.4, sk=1.2, ag='serce')
for id, n, la, s, p, t in [('pluco-lewe-gorny', 'płuco lewe, płat górny', 'pulmo sinister, lobus superior', 'L', 1, 4200), ('pluco-lewe-dolny', 'płuco lewe, płat dolny', 'pulmo sinister, lobus inferior', 'L', 3, 4200), ('pluco-prawe-gorny', 'płuco prawe, płat górny', 'pulmo dexter, lobus superior', 'P', 1, 3400), ('pluco-prawe-srodkowy', 'płuco prawe, płat środkowy', 'pulmo dexter, lobus medius', 'P', 2, 2200), ('pluco-prawe-dolny', 'płuco prawe, płat dolny', 'pulmo dexter, lobus inferior', 'P', 3, 4000)]:
    O(P, id, n, la, None, N, 'pluco', 1, t, f='pluco1', arg=[s, p], strona=s)
O(P, 'watroba', 'wątroba', 'hepar', None, N, 'narzad', 1, 5200, f='suma', arg=[['re:^Hepatovenous segment', 'Caudate lobe of liver']]); O(P, 'pecherzyk-zolciowy', 'pęcherzyk żółciowy', 'vesica fellea', 'Gallbladder', N, 'narzad', 2, 500, dl=2.4, sk=1.6)
O(P, 'zoladek', 'żołądek', 'ventriculus', 'Stomach', N, 'narzad', 1, 3000, dl=4, sk=3); O(P, 'sledziona', 'śledziona', 'lien', 'Spleen', N, 'narzad', 2, 1500, dl=3.4, sk=2.6)
O(P, 'nerka', 'nerka', 'ren', '~ kidney', N, 'narzad', 2, 1700, True, dl=3, sk=2, lustro=False); O(P, 'pecherz-moczowy', 'pęcherz moczowy', 'vesica urinaria', 'Urinary bladder', N, 'narzad', 2, 900, dl=3, sk=3)
# ---------- narządy ----------
G = 'narzady'
def W(id, n, la, zr, tr, gleb=2, para=False, dl=2.5, sk=1.8, mat='narzad', g=N, **k): O(G, id, n, la, zr, g, mat, gleb, tr, para, dl, sk, **k)
W('przelyk', 'przełyk', 'oesophagus', 'Esophagus', 1100, 3, dl=3, sk=2.2); W('dwunastnica', 'dwunastnica', 'duodenum', 'Duodenum', 2000, 2, dl=2.6, sk=1.6); W('trzustka', 'trzustka', 'pancreas', 'Parenchyma of pancreas', 2600, 2, dl=2.4, sk=1.2)
W('jelito-czcze', 'jelito czcze', 'jejunum', ['re:^(Proximal|Middle|Distal) part of jejunum$'], 7000, 1, dl=3, sk=2); W('jelito-krete', 'jelito kręte', 'ileum', ['re:^(Proximal|Middle|Distal) part of ileum$', 'Ileocecal junction'], 7000, 1, dl=3, sk=2)
W('okreznica-wstepujaca', 'jelito ślepe i okrężnica wstępująca', 'caecum et colon ascendens', 'Ascending colon', 3000, 1, dl=3, sk=1.8); W('okreznica-poprzeczna', 'okrężnica poprzeczna', 'colon transversum', 'Transverse colon', 3200, 1, dl=3, sk=1.8); W('okreznica-zstepujaca', 'okrężnica zstępująca i esowata', 'colon descendens et sigmoideum', 'Descending colon', 4600, 1, dl=3, sk=1.8)
W('tasmy-okreznicy', 'taśmy okrężnicy', 'taeniae coli', ['Taenia libera', 'Taenia mesocolica', 'Taenia omentalis'], 5000, 1, mat='sciegno', dl=0, sk=0); W('wyrostek-robaczkowy', 'wyrostek robaczkowy', 'processus vermiformis', 'Appendix', 600, 1, dl=2, sk=1.4); W('odbytnica', 'odbytnica', 'rectum', 'Rectum', 2200, 2, dl=2.6, sk=1.8); W('zwieracz-odbytu', 'zwieracz zewnętrzny odbytu', 'm. sphincter ani externus', 'External anal sphincter', 700, 2, dl=2, sk=1.2, mat='miesien', g='miesien')
W('nadnercze', 'nadnercze', 'glandula suprarenalis', '~ adrenal gland', 900, 2, True, dl=2.4, sk=1.4, lustro=False); W('moczowod', 'moczowód', 'ureter', '~ ureter', 1100, 2, True, dl=2.4, sk=1.2, lustro=False)
W('krezka-jelita', 'krezka jelita cienkiego', 'mesenterium', 'Mesentery of small intestine', 4200, 2, dl=0, sk=1.2, mat='krezka'); W('krezka-okreznicy', 'krezka okrężnicy poprzecznej', 'mesocolon transversum', 'Transverse mesocolon', 1400, 2, dl=3, sk=1.6, mat='krezka'); W('krezka-wyrostka', 'krezeczka wyrostka robaczkowego', 'mesenteriolum processus vermiformis', 'Mesoappendix', 400, 2, dl=2, sk=1, mat='krezka')
W('grasica', 'grasica', 'thymus', ['re:lobe of thymus$'], 1400, 1, dl=2.2, sk=1.4); W('przewody-zolciowe', 'przewody żółciowe', 'ductus choledochus et hepatici', ['re:hepatic duct$', 'Cystic duct'], 700, 2, dl=1.6, sk=.8); W('przewod-trzustkowy', 'przewód trzustkowy', 'ductus pancreaticus', 'Pancreatic duct', 500, 3, dl=0, sk=.6)
m = dict(d=dict(plec='m')); W('prostata', 'gruczoł krokowy (stercz)', 'prostata', 'Prostate', 900, 2, dl=2, sk=1.6, **m); W('pecherzyk-nasienny', 'pęcherzyk nasienny', 'vesicula seminalis', '~ seminal vesicle', 500, 2, True, dl=1.8, sk=1.2, **m); W('nasieniowod', 'nasieniowód', 'ductus deferens', '~ deferent duct', 1100, 2, True, dl=2, sk=1.1, lustro=False, **m)
W('jadro', 'jądro', 'testis', '~ testis', 700, 1, True, dl=2, sk=1.8, lustro=False, **m); W('najadrze', 'najądrze', 'epididymis', '~ epididymis', 500, 1, True, dl=1.6, sk=1.1, lustro=False, **m); W('pracie-jamiste', 'ciała jamiste prącia', 'corpora cavernosa penis', 'Corpus cavernosum of penis', 1300, 1, dl=2.4, sk=1.8, **m); W('pracie-gabczaste', 'ciało gąbczaste prącia', 'corpus spongiosum penis', 'Corpus spongiosum of penis', 900, 1, dl=2.4, sk=1.6, **m); W('pracie-zoladz', 'żołądź prącia', 'glans penis', 'Glans penis', 900, 1, dl=2, sk=1.4, **m); W('cewka-moczowa', 'cewka moczowa', 'urethra', 'Urethra', 400, 3, dl=2, sk=1, **m)
# ---------- narządy żeńskie (model własny) ----------
def F_(id, n, la, co, tr, gleb=2, para=False, mat='narzad', f='zenskie', **k): O('zenskie', id, n, la, None, 'zenskie', mat, gleb, tr, para, f=f, arg=[co] if co is not None else None, d=dict(plec='k'), ag='zenskie', odbij=para, **k)
F_('macica-trzon', 'macica: trzon i dno', 'corpus et fundus uteri', 'trzon', 2600); F_('szyjka-macicy', 'szyjka macicy', 'cervix uteri', 'szyjka', 1000); F_('pochwa', 'pochwa', 'vagina', 'pochwa', 1500)
F_('jajowod', 'jajowód ze strzępkami', 'tuba uterina', 'jajowod', 2600, 2, True); F_('jajnik', 'jajnik', 'ovarium', 'jajnik', 900, 2, True); F_('wiezadla-macicy', 'więzadło właściwe jajnika i więzadło obłe macicy', 'lig. ovarii proprium, lig. teres uteri', 'wiezadla', 900, 2, True, mat='narzad')
F_('wiezadlo-szerokie', 'więzadło szerokie macicy', 'lig. latum uteri', None, 1500, 2, True, mat='blona', f='wiezadlo_szerokie')
for id, n, la, zr, c, t in [('pecherz-moczowy', 'pęcherz moczowy', 'vesica urinaria', 'Urinary bladder', 'p', 1200), ('odbytnica', 'odbytnica', 'rectum', 'Rectum', 'o', 2200), ('okreznica-zstepujaca', 'okrężnica zstępująca i esowata', 'colon descendens et sigmoideum', 'Descending colon', 'esica', 4600)]: O('zenskie', id, n, la, None, 'narzad', 'narzad', 2, t, f='odsunieta', arg=[zr, c], d=dict(plec='k'), ag='zenskie')
# ---------- mięśnie ----------
def lista(pak, tekst, **wsp):
    """wiersz: id | nazwa | łacina | źródło (; rozdziela) | gleb | trójkąty | opcje klucz=wartość"""
    for w in tekst.strip().split('\n'):
        w = w.strip()
        if not w or w[0] == '#': continue
        q = [x.strip() for x in w.split('|')]; k = dict(wsp)
        for x in (q[6].split() if len(q) > 6 else []): a, b = x.split('=', 1); k[a] = eval(b)
        z = [x.strip() for x in q[3].split(';')]; mat = k.pop('mat', 'miesien'); dl = k.pop('dl', 3); sk = k.pop('sk', 1.8); para = k.pop('para', True); g = k.pop('g', 'sciegno' if mat in ('sciegno', 'blona') else 'miesien'); O(pak, q[0], q[1], q[2], None if z == [''] else z if len(z) > 1 else z[0], g, mat, int(q[4]), int(q[5]), para, dl, sk, **k)
lista('miesnie-kg', '''
naramienny-obojczykowa | mięsień naramienny, część obojczykowa | m. deltoideus, pars clavicularis | Clavicular part of ~ deltoid | 0 | 900 | prog=0.26
naramienny-barkowa | mięsień naramienny, część barkowa | m. deltoideus, pars acromialis | Acromial part of ~ deltoid | 0 | 900 | prog=0.26
naramienny-grzebieniowa | mięsień naramienny, część grzebieniowa | m. deltoideus, pars spinalis | Spinal part of ~ deltoid | 0 | 1000 | prog=0.26
nadgrzebieniowy | mięsień nadgrzebieniowy | m. supraspinatus | ~ supraspinatus | 1 | 800 | os_=(.92,-.35,.10)
podgrzebieniowy | mięsień podgrzebieniowy | m. infraspinatus | ~ infraspinatus muscle | 1 | 1000 | os_=(.85,-.25,.45)
obly-mniejszy | mięsień obły mniejszy | m. teres minor | ~ teres minor | 1 | 600
obly-wiekszy | mięsień obły większy | m. teres major | ~ teres major | 1 | 700
podlopatkowy | mięsień podłopatkowy | m. subscapularis | ~ subscapularis | 2 | 1100 | os_=(.80,-.45,.40) przed=('~_scapula',(-.62,-.78,.0),12)
dwuglowy-ramienia-dluga | mięsień dwugłowy ramienia, głowa długa | m. biceps brachii, caput longum | Long head of ~ biceps brachii | 0 | 900
dwuglowy-ramienia-krotka | mięsień dwugłowy ramienia, głowa krótka | m. biceps brachii, caput breve | Short head of ~ biceps brachii | 0 | 900
kruczo-ramienny | mięsień kruczo-ramienny | m. coracobrachialis | ~ coracobrachialis | 1 | 500
ramienny | mięsień ramienny | m. brachialis | ~ brachialis | 1 | 900
trojglowy-ramienia-dluga | mięsień trójgłowy ramienia, głowa długa | m. triceps brachii, caput longum | Long head of ~ triceps brachii | 0 | 1000
trojglowy-ramienia-boczna | mięsień trójgłowy ramienia, głowa boczna | m. triceps brachii, caput laterale | Lateral head of ~ triceps brachii | 0 | 1000
trojglowy-ramienia-przysrodkowa | mięsień trójgłowy ramienia, głowa przyśrodkowa | m. triceps brachii, caput mediale | Medial head of ~ triceps brachii | 1 | 700
lokciowy | mięsień łokciowy | m. anconeus | ~ anconeus | 1 | 300
nawrotny-obly-ramienna | mięsień nawrotny obły, głowa ramienna | m. pronator teres, caput humerale | Humeral head of ~ pronator teres | 0 | 600
nawrotny-obly-lokciowa | mięsień nawrotny obły, głowa łokciowa | m. pronator teres, caput ulnare | Ulnar head of ~ pronator teres | 1 | 300
zginacz-promieniowy-nadgarstka | mięsień zginacz promieniowy nadgarstka | m. flexor carpi radialis | ~ flexor carpi radialis | 0 | 700 | brz=(0.05,0.5)
dloniowy-dlugi | mięsień dłoniowy długi | m. palmaris longus | ~ palmaris longus | 0 | 900 | brz=(0.04,0.36)
zginacz-lokciowy-nadgarstka-ramienna | mięsień zginacz łokciowy nadgarstka, głowa ramienna | m. flexor carpi ulnaris, caput humerale | Humeral head of ~ flexor carpi ulnaris | 0 | 600 | brz=(0.04,0.8)
zginacz-lokciowy-nadgarstka-lokciowa | mięsień zginacz łokciowy nadgarstka, głowa łokciowa | m. flexor carpi ulnaris, caput ulnare | Ulnar head of ~ flexor carpi ulnaris | 0 | 600 | brz=(0.02,0.82)
zginacz-powierzchowny-palcow | mięsień zginacz powierzchowny palców | m. flexor digitorum superficialis | ~ flexor digitorum superficialis | 1 | 1900 | dl=2.4 sk=1.3 brz=(0.03,0.5)
zginacz-gleboki-palcow | mięsień zginacz głęboki palców | m. flexor digitorum profundus | ~ flexor digitorum profundus | 2 | 1800 | dl=2.4 sk=1.3 brz=(0.03,0.48)
zginacz-dlugi-kciuka | mięsień zginacz długi kciuka | m. flexor pollicis longus | ~ flexor pollicis longus | 2 | 700 | dl=2.2 sk=1.2 brz=(0.05,0.55)
nawrotny-czworoboczny | mięsień nawrotny czworoboczny | m. pronator quadratus | ~ pronator quadratus | 3 | 500 | os_=(1,0,0)
ramienno-promieniowy | mięsień ramienno-promieniowy | m. brachioradialis | ~ brachioradialis | 0 | 900 | brz=(0.02,0.55)
prostownik-promieniowy-dlugi | mięsień prostownik promieniowy długi nadgarstka | m. extensor carpi radialis longus | ~ extensor carpi radialis longus | 0 | 800 | brz=(0.03,0.4)
prostownik-promieniowy-krotki | mięsień prostownik promieniowy krótki nadgarstka | m. extensor carpi radialis brevis | ~ extensor carpi radialis brevis | 0 | 700 | brz=(0.05,0.52)
prostownik-palcow | mięsień prostownik palców | m. extensor digitorum | ~ extensor digitorum | 0 | 1700 | dl=2.4 sk=1.3 brz=(0.04,0.44)
prostownik-palca-malego | mięsień prostownik palca małego | m. extensor digiti minimi | ~ extensor digiti minimi | 0 | 600 | dl=2.4 sk=1.3 brz=(0.05,0.45)
prostownik-lokciowy-nadgarstka | mięsień prostownik łokciowy nadgarstka | m. extensor carpi ulnaris | ~ extensor carpi ulnaris | 0 | 800 | brz=(0.04,0.7)
odwracacz | mięsień odwracacz | m. supinator | ~ supinator | 2 | 800
odwodziciel-dlugi-kciuka | mięsień odwodziciel długi kciuka | m. abductor pollicis longus | ~ abductor pollicis longus | 1 | 700 | brz=(0.03,0.66)
prostownik-krotki-kciuka | mięsień prostownik krótki kciuka | m. extensor pollicis brevis | ~ extensor pollicis brevis | 1 | 500 | dl=2.2 sk=1.2 brz=(0.04,0.5)
prostownik-dlugi-kciuka | mięsień prostownik długi kciuka | m. extensor pollicis longus | ~ extensor pollicis longus | 1 | 600 | dl=2.2 sk=1.2 brz=(0.04,0.48)
prostownik-wskaziciela | mięsień prostownik wskaziciela | m. extensor indicis | ~ extensor indicis | 1 | 450 | dl=2.2 sk=1.2 brz=(0.04,0.42)
odwodziciel-krotki-kciuka | mięsień odwodziciel krótki kciuka | m. abductor pollicis brevis | ~ abductor pollicis brevis | 0 | 360 | dl=1.8 sk=1.1
zginacz-krotki-kciuka | mięsień zginacz krótki kciuka | m. flexor pollicis brevis | Superficial head of ~ flexor pollicis brevis; ~ flexor pollicis brevis | 0 | 500 | dl=1.8 sk=1.1
przeciwstawiacz-kciuka | mięsień przeciwstawiacz kciuka | m. opponens pollicis | ~ opponens pollicis | 1 | 360 | dl=1.8 sk=1.1
przywodziciel-kciuka | mięsień przywodziciel kciuka | m. adductor pollicis | Oblique head of ~ adductor pollicis; Transverse head of ~ adductor pollicis | 2 | 600 | dl=1.8 sk=1.1
odwodziciel-palca-malego | mięsień odwodziciel palca małego | m. abductor digiti minimi | Abductor digiti minimi of ~ hand | 0 | 360 | dl=1.8 sk=1.1
zginacz-krotki-palca-malego | mięsień zginacz krótki palca małego | m. flexor digiti minimi brevis | Flexor digiti minimi brevis of ~ hand | 0 | 260 | dl=1.8 sk=1.1
przeciwstawiacz-palca-malego | mięsień przeciwstawiacz palca małego | m. opponens digiti minimi | Opponens digiti minimi of ~ hand | 1 | 320 | dl=1.8 sk=1.1
glistowate-reki | mięśnie glistowate ręki | mm. lumbricales manus | Set of lumbricals of ~ hand | 1 | 1100 | dl=1.8 sk=1
miedzykostne-dloniowe | mięśnie międzykostne dłoniowe | mm. interossei palmares | Set of palmar interossei of ~ hand | 2 | 600 | dl=1.8 sk=1
miedzykostne-grzbietowe-reki | mięśnie międzykostne grzbietowe ręki | mm. interossei dorsales manus | Set of dorsal interossei of ~ hand | 2 | 1300 | dl=1.8 sk=1
troczek-zginaczy | troczek zginaczy | retinaculum flexorum | Flexor retinaculum of ~ wrist | 0 | 400 | mat='sciegno' dl=1.8 sk=1 os_=(1,0,0)
blona-przedramienia | błona międzykostna przedramienia | membrana interossea antebrachii | Interosseous membrane of ~ forearm | 3 | 600 | mat='blona' sk=1.2
''')
lista('miesnie-kd', '''
posladkowy-wielki | mięsień pośladkowy wielki | m. gluteus maximus | ~ gluteus maximus | 0 | 1800 | dl=3.6 sk=2.4 os_=(.62,-.25,-.74) prog=0.2
posladkowy-sredni | mięsień pośladkowy średni | m. gluteus medius | ~ gluteus medius | 1 | 1300 | dl=3.4 sk=2.2 os_=(.30,.10,-.95) przed=('~_hip_bone',(.75,.62,.1),12) prog=0.24
posladkowy-maly | mięsień pośladkowy mały | m. gluteus minimus | ~ gluteus minimus | 2 | 1100 | dl=3.2 sk=2 os_=(.35,.0,-.94) przed=('~_hip_bone',(.75,.62,.1),12) prog=0.24
naprezacz-powiezi-szerokiej | mięsień naprężacz powięzi szerokiej | m. tensor fasciae latae | ~ tensor fasciae latae | 0 | 700
pasmo-biodrowo-piszczelowe | pasmo biodrowo-piszczelowe | tractus iliotibialis | ~ iliotibial tract | 0 | 1300 | mat='sciegno' sk=2
gruszkowaty | mięsień gruszkowaty | m. piriformis | ~ piriformis | 2 | 600
blizniaczy-gorny | mięsień bliźniaczy górny | m. gemellus superior | ~ gemellus superior | 2 | 320
blizniaczy-dolny | mięsień bliźniaczy dolny | m. gemellus inferior | ~ gemellus inferior | 2 | 320
zaslaniacz-wewnetrzny | mięsień zasłaniacz wewnętrzny | m. obturator internus | ~ obturator internus | 2 | 900
zaslaniacz-zewnetrzny | mięsień zasłaniacz zewnętrzny | m. obturator externus | ~ obturator externus | 3 | 600
czworoboczny-uda | mięsień czworoboczny uda | m. quadratus femoris | ~ quadratus femoris | 2 | 500
krawiecki | mięsień krawiecki | m. sartorius | ~ sartorius | 0 | 1100 | brz=(0.02,0.93)
prosty-uda | mięsień prosty uda | m. rectus femoris | ~ rectus femoris | 0 | 1200 | dl=3.4 sk=2.2 brz=(0.04,0.74)
obszerny-boczny | mięsień obszerny boczny | m. vastus lateralis | ~ vastus lateralis | 0 | 1700 | dl=3.4 sk=2.2 prog=0.24
obszerny-posredni | mięsień obszerny pośredni | m. vastus intermedius | ~ vastus intermedius | 2 | 1100 | dl=3.4 sk=2.2 prog=0.24
obszerny-przysrodkowy | mięsień obszerny przyśrodkowy | m. vastus medialis | ~ vastus medialis | 0 | 1300 | dl=3.4 sk=2.2 prog=0.24
grzebieniowy | mięsień grzebieniowy | m. pectineus | ~ pectineus | 1 | 600
przywodziciel-dlugi | mięsień przywodziciel długi | m. adductor longus | ~ adductor longus | 1 | 900
przywodziciel-krotki | mięsień przywodziciel krótki | m. adductor brevis | ~ adductor brevis | 2 | 700
przywodziciel-wielki | mięsień przywodziciel wielki | m. adductor magnus | ~ adductor magnus | 2 | 1800 | dl=3.4 sk=2.1 prog=0.26
przywodziciel-najmniejszy | mięsień przywodziciel najmniejszy | m. adductor minimus | ~ adductor minimus | 2 | 500
smukly | mięsień smukły | m. gracilis | ~ gracilis | 0 | 900 | brz=(0.03,0.74)
dwuglowy-uda-dluga | mięsień dwugłowy uda, głowa długa | m. biceps femoris, caput longum | Long head of ~ biceps femoris | 0 | 1300 | dl=3.4 sk=2.1 brz=(0.06,0.84)
dwuglowy-uda-krotka | mięsień dwugłowy uda, głowa krótka | m. biceps femoris, caput breve | Short head of ~ biceps femoris | 1 | 700
polsciegnisty | mięsień półścięgnisty | m. semitendinosus | ~ semitendinosus | 0 | 1000 | brz=(0.03,0.58)
polbloniasty | mięsień półbłoniasty | m. semimembranosus | ~ semimembranosus | 1 | 1300 | brz=(0.2,0.9)
piszczelowy-przedni | mięsień piszczelowy przedni | m. tibialis anterior | ~ tibialis anterior | 0 | 1000 | brz=(0.02,0.62)
prostownik-dlugi-palcow | mięsień prostownik długi palców | m. extensor digitorum longus | ~ extensor digitorum longus | 0 | 1700 | dl=2.6 sk=1.4 brz=(0.02,0.54)
prostownik-dlugi-palucha | mięsień prostownik długi palucha | m. extensor hallucis longus | ~ extensor hallucis longus | 1 | 800 | dl=2.6 sk=1.4 brz=(0.03,0.6)
strzalkowy-trzeci | mięsień strzałkowy trzeci | m. peroneus tertius | ~ fibularis tertius | 1 | 500 | dl=2.4 sk=1.2 brz=(0.03,0.5)
strzalkowy-dlugi | mięsień strzałkowy długi | m. peroneus longus | ~ fibularis longus | 0 | 1200 | dl=2.8 sk=1.5 brz=(0.03,0.5)
strzalkowy-krotki | mięsień strzałkowy krótki | m. peroneus brevis | ~ fibularis brevis | 1 | 700 | dl=2.6 sk=1.4 brz=(0.03,0.62)
brzuchaty-lydki-boczna | mięsień brzuchaty łydki, głowa boczna | m. gastrocnemius, caput laterale | Lateral head of ~ gastrocnemius | 0 | 1000 | brz=(0.04,0.86)
brzuchaty-lydki-przysrodkowa | mięsień brzuchaty łydki, głowa przyśrodkowa | m. gastrocnemius, caput mediale | Medial head of ~ gastrocnemius | 0 | 1100 | brz=(0.04,0.88)
plaszczkowaty | mięsień płaszczkowaty | m. soleus | ~ soleus | 1 | 1400 | brz=(0.02,0.88)
podeszwowy | mięsień podeszwowy | m. plantaris | ~ plantaris | 1 | 700 | brz=(0.02,0.22)
sciegno-pietowe | ścięgno piętowe (Achillesa) | tendo calcaneus | ~ calcaneal tendon | 0 | 700 | mat='sciegno' sk=1.6
podkolanowy | mięsień podkolanowy | m. popliteus | ~ popliteus | 2 | 500
piszczelowy-tylny | mięsień piszczelowy tylny | m. tibialis posterior | ~ tibialis posterior | 3 | 1300 | dl=2.6 sk=1.5 brz=(0.03,0.72)
zginacz-dlugi-palcow | mięsień zginacz długi palców | m. flexor digitorum longus | ~ flexor digitorum longus | 2 | 1500 | dl=2.6 sk=1.4 brz=(0.03,0.54)
zginacz-dlugi-palucha | mięsień zginacz długi palucha | m. flexor hallucis longus | ~ flexor hallucis longus | 2 | 1100 | dl=2.6 sk=1.5 brz=(0.03,0.62)
blona-goleni | błona międzykostna goleni | membrana interossea cruris | Interosseous membrane of ~ leg | 3 | 900 | mat='blona' sk=1.4
prostownik-krotki-palucha | mięsień prostownik krótki palucha | m. extensor hallucis brevis | ~ extensor hallucis brevis | 1 | 500 | dl=2 sk=1.2
odwodziciel-palucha | mięsień odwodziciel palucha | m. abductor hallucis | ~ abductor hallucis | 0 | 700 | dl=2.2 sk=1.4
zginacz-krotki-palcow | mięsień zginacz krótki palców | m. flexor digitorum brevis | ~ flexor digitorum brevis | 0 | 1100 | dl=2.2 sk=1.3
odwodziciel-palca-malego-stopy | mięsień odwodziciel palca małego stopy | m. abductor digiti minimi pedis | Abductor digiti minimi of ~ foot | 0 | 600 | dl=2.2 sk=1.3
czworoboczny-podeszwy | mięsień czworoboczny podeszwy | m. quadratus plantae | ~ flexor accessorius | 1 | 500 | dl=2.2 sk=1.3
glistowate-stopy | mięśnie glistowate stopy | mm. lumbricales pedis | First lumbrical of ~ foot; Second lumbrical of ~ foot; Third lumbrical of ~ foot; Fourth lumbrical of ~ foot | 1 | 1000 | dl=2 sk=1
zginacz-krotki-palucha | mięsień zginacz krótki palucha | m. flexor hallucis brevis | Medial head of ~ flexor hallucis brevis; Lateral head of ~ flexor hallucis brevis | 2 | 900 | dl=2 sk=1.1
przywodziciel-palucha | mięsień przywodziciel palucha | m. adductor hallucis | Oblique head of ~ adductor hallucis; Transverse head of ~ adductor hallucis | 2 | 900 | dl=2 sk=1.1
zginacz-krotki-palca-malego-stopy | mięsień zginacz krótki palca małego stopy | m. flexor digiti minimi brevis pedis | Flexor digiti minimi brevis of ~ foot; Opponens digiti minimi of ~ foot | 1 | 600 | dl=2 sk=1.1
miedzykostne-podeszwowe | mięśnie międzykostne podeszwowe | mm. interossei plantares | First plantar interosseous of ~ foot; Second plantar interosseous of ~ foot; Third plantar interosseous of ~ foot | 3 | 800 | dl=1.8 sk=1
wiezadlo-podeszwowe-dlugie | więzadło podeszwowe długie | lig. plantare longum | ~ long plantar ligament | 3 | 500 | mat='sciegno' dl=2.2 sk=1.2
''')
lista('miesnie-tulow', '''
piersiowy-wiekszy-obojczykowa | mięsień piersiowy większy, część obojczykowa | m. pectoralis major, pars clavicularis | Clavicular part of ~ pectoralis major | 0 | 900 | os_=(.80,.15,-.55) prog=0.2
piersiowy-wiekszy-mostkowa | mięsień piersiowy większy, część mostkowo-żebrowa | m. pectoralis major, pars sternocostalis | Sternocostal part of ~ pectoralis major | 0 | 1700 | os_=(.92,.35,.22) prog=0.18
piersiowy-wiekszy-brzuszna | mięsień piersiowy większy, część brzuszna | m. pectoralis major, pars abdominalis | Abdominal part of ~ pectoralis major | 1 | 600 | os_=(.62,.35,.70) prog=0.2
piersiowy-mniejszy | mięsień piersiowy mniejszy | m. pectoralis minor | ~ pectoralis minor | 1 | 900 | os_=(.40,.25,.88)
podobojczykowy | mięsień podobojczykowy | m. subclavius | ~ subclavius | 1 | 300 | dl=2 sk=1.2
zebaty-przedni | mięsień zębaty przedni | m. serratus anterior | ~ serratus anterior | 1 | 2600 | os_=(-.35,-.9,-.2) przed=('~_scapula',(-.62,-.78,.0),14) prog=0.16
czworoboczny-zstepujaca | mięsień czworoboczny, część zstępująca | m. trapezius, pars descendens | Descending part of ~ trapezius | 0 | 1100 | os_=(.62,-.20,-.76) prog=0.24
czworoboczny-poprzeczna | mięsień czworoboczny, część poprzeczna | m. trapezius, pars transversa | Transverse part of ~ trapezius | 0 | 800 | os_=(1,-.10,.05) prog=0.24
czworoboczny-wstepujaca | mięsień czworoboczny, część wstępująca | m. trapezius, pars ascendens | Ascending part of ~ trapezius | 0 | 1200 | os_=(.50,-.10,.86) prog=0.24
rownolegloboczny-wiekszy | mięsień równoległoboczny większy | m. rhomboideus major | ~ rhomboid major | 1 | 700 | os_=(.72,0,-.70)
rownolegloboczny-mniejszy | mięsień równoległoboczny mniejszy | m. rhomboideus minor | ~ rhomboid minor | 1 | 350 | os_=(.72,0,-.70)
dzwigacz-lopatki | mięsień dźwigacz łopatki | m. levator scapulae | ~ levator scapulae | 1 | 700
skosny-zewnetrzny | mięsień skośny zewnętrzny brzucha | m. obliquus externus abdominis | ~ external oblique | 0 | 3400 | sk=2.6 apo='skosny' os_=(-.45,-.40,-.80) prog=0.05
kresa-biala | kresa biała | linea alba | Linea alba | 0 | 700 | mat='sciegno' para=False sx=1.6 puch=1.3 ag='kresa'
ledzwiowy-wiekszy | mięsień lędźwiowy większy | m. psoas major | ~ psoas major | 2 | 1100
biodrowy | mięsień biodrowy | m. iliacus | ~ iliacus | 2 | 1000 | os_=(-.3,-.35,-.9) przed=('~_hip_bone',(-.75,-.62,.1),12)
przepona | przepona | diaphragma | Diaphragm | 2 | 7000 | para=False sk=2 dl=0 mat='przepona' g='miesien'
miedzyzebrowe-zewnetrzne | mięśnie międzyżebrowe zewnętrzne | mm. intercostales externi | FJ1451M | 2 | 4000 | para=False odbij=True dl=0 sk=.9 os_=(-.2,-.6,-.75) sciegna=(0,0) puch=-.8
miedzyzebrowe-wewnetrzne | mięśnie międzyżebrowe wewnętrzne | mm. intercostales interni | FJ1455M | 2 | 3400 | para=False odbij=True dl=0 sk=.9 os_=(.2,.6,-.75) sciegna=(0,0) puch=-.5
miedzyzebrowe-najglebsze | mięśnie międzyżebrowe najgłębsze | mm. intercostales intimi | FJ1454M | 3 | 2600 | para=False odbij=True dl=0 sk=.9 os_=(.2,.6,-.75) sciegna=(0,0) puch=-.3
poprzeczny-klatki | mięsień poprzeczny klatki piersiowej | m. transversus thoracis | ~ transversus thoracis | 3 | 900 | dl=2.4 sk=1.2 os_=(.8,0,.6)
biodrowo-zebrowy-ledzwi | mięsień biodrowo-żebrowy lędźwi | m. iliocostalis lumborum | ~ iliocostalis lumborum | 1 | 1500
biodrowo-zebrowy-klatki | mięsień biodrowo-żebrowy klatki piersiowej | m. iliocostalis thoracis | ~ iliocostalis thoracis | 1 | 1100
biodrowo-zebrowy-szyi | mięsień biodrowo-żebrowy szyi | m. iliocostalis cervicis | ~ iliocostalis cervicis | 1 | 500
najdluzszy-klatki | mięsień najdłuższy klatki piersiowej | m. longissimus thoracis | ~ longissimus thoracis | 1 | 2000
najdluzszy-szyi | mięsień najdłuższy szyi | m. longissimus cervicis | ~ longissimus cervicis | 2 | 500
najdluzszy-glowy | mięsień najdłuższy głowy | m. longissimus capitis | ~ longissimus capitis | 2 | 450
kolcowy-klatki | mięsień kolcowy klatki piersiowej | m. spinalis thoracis | ~ spinalis thoracis | 1 | 900
polkolcowy-klatki | mięsień półkolcowy klatki piersiowej | m. semispinalis thoracis | ~ semispinalis thoracis | 2 | 900
polkolcowy-szyi | mięsień półkolcowy szyi | m. semispinalis cervicis | ~ semispinalis cervicis | 2 | 700
polkolcowy-glowy | mięsień półkolcowy głowy | m. semispinalis capitis | ~ semispinalis capitis | 1 | 700
platowaty-glowy | mięsień płatowaty głowy | m. splenius capitis | ~ splenius capitis | 1 | 800
platowaty-szyi | mięsień płatowaty szyi | m. splenius cervicis | ~ splenius cervicis | 1 | 600
zebaty-tylny-gorny | mięsień zębaty tylny górny | m. serratus posterior superior | ~ serratus posterior superior | 1 | 700 | os_=(.80,.05,-.60)
zebaty-tylny-dolny | mięsień zębaty tylny dolny | m. serratus posterior inferior | ~ serratus posterior inferior | 1 | 900 | os_=(.85,.05,.52)
dzwigacze-zeber | mięśnie dźwigacze żeber | mm. levatores costarum | Set of ~ levatores costarum breves; Set of ~ levatores costarum longi | 3 | 1700 | dl=0 sk=.9
guziczny | mięsień guziczny | m. coccygeus | re:^Left coccygeus$ | 3 | 400 | para=False odbij=True dl=2 sk=1.2
biodrowo-guziczny | mięsień biodrowo-guziczny | m. iliococcygeus | re:^Left iliococcygeus$ | 3 | 600 | para=False odbij=True dl=2 sk=1.2
lonowo-guziczny | mięsień łonowo-guziczny | m. pubococcygeus | re:^Left pubococcygeus$ | 3 | 700 | para=False odbij=True dl=2 sk=1.2
lonowo-odbytniczy | mięsień łonowo-odbytniczy | m. puborectalis | re:^Left puborectalis$ | 3 | 700 | para=False odbij=True dl=2 sk=1.2
''')
lista('miesnie-glowa', '''
szeroki-szyi | mięsień szeroki szyi | platysma | ~ platysma | 0 | 1700 | sk=1.6 lustro=True nie_zaslania=True os_=(.28,.12,-.95) prog=0.05
mostkowo-obojczykowo-sutkowy | mięsień mostkowo-obojczykowo-sutkowy | m. sternocleidomastoideus | ~ sternocleidomastoid | 0 | 1300 | dl=2.6 sk=1.8
dwubrzuscowy | mięsień dwubrzuścowy | m. digastricus | re:^Left digastric$ | 1 | 800 | para=False odbij='1.3' dl=2 sk=1.1 srodek=True
rylcowo-gnykowy | mięsień rylcowo-gnykowy | m. stylohyoideus | ~ stylohyoid | 1 | 400 | dl=1.8 sk=1
zuchwowo-gnykowy | mięsień żuchwowo-gnykowy | m. mylohyoideus | ~ mylohyoid | 1 | 600 | dl=2 sk=1.2 os_=(-.9,.35,-.25)
brodkowo-gnykowy | mięsień bródkowo-gnykowy | m. geniohyoideus | ~ geniohyoid | 2 | 300 | dl=1.8 sk=1
lopatkowo-gnykowy | mięsień łopatkowo-gnykowy | m. omohyoideus | ~ omohyoid | 1 | 800 | dl=2.2 sk=1.2 srodek=True
mostkowo-gnykowy | mięsień mostkowo-gnykowy | m. sternohyoideus | ~ sternohyoid | 1 | 500 | dl=2.2 sk=1.3
mostkowo-tarczowy | mięsień mostkowo-tarczowy | m. sternothyroideus | ~ sternothyroid | 2 | 500 | dl=2.2 sk=1.3
tarczowo-gnykowy | mięsień tarczowo-gnykowy | m. thyrohyoideus | ~ thyrohyoid | 2 | 300 | dl=1.8 sk=1 lustro=False
pochyly-przedni | mięsień pochyły przedni | m. scalenus anterior | ~ scalenus anterior | 2 | 500 | dl=2.2 sk=1.2
pochyly-srodkowy | mięsień pochyły środkowy | m. scalenus medius | ~ scalenus medius | 2 | 700 | dl=2.2 sk=1.2
pochyly-tylny | mięsień pochyły tylny | m. scalenus posterior | ~ scalenus posterior | 2 | 500 | dl=2.2 sk=1.2
dlugi-glowy | mięsień długi głowy | m. longus capitis | ~ longus capitis | 3 | 600 | dl=2 sk=1.2
dlugi-szyi | mięsień długi szyi | m. longus colli | re:oblique part of left longus colli$; re:^Vertical intermediate part of left longus colli$ | 3 | 900 | para=False odbij='1.3' dl=2 sk=1.2
prosty-przedni-glowy | mięsień prosty przedni głowy | m. rectus capitis anterior | Left rectus capitis anterior | 3 | 200 | para=False odbij='1.3' dl=1.6 sk=1
prosty-boczny-glowy | mięsień prosty boczny głowy | m. rectus capitis lateralis | ~ rectus capitis lateralis | 3 | 200 | dl=1.6 sk=1
prosty-tylny-wiekszy-glowy | mięsień prosty tylny większy głowy | m. rectus capitis posterior major | ~ rectus capitis posterior major | 3 | 400 | dl=2 sk=1.2
prosty-tylny-mniejszy-glowy | mięsień prosty tylny mniejszy głowy | m. rectus capitis posterior minor | ~ rectus capitis posterior minor | 3 | 300 | dl=2 sk=1.2
skosny-gorny-glowy | mięsień skośny górny głowy | m. obliquus capitis superior | ~ obliquus capitis superior | 3 | 350 | dl=2 sk=1.2
skosny-dolny-glowy | mięsień skośny dolny głowy | m. obliquus capitis inferior | ~ obliquus capitis inferior | 3 | 350 | dl=2 sk=1.2
brodkowo-jezykowy | mięsień bródkowo-językowy | m. genioglossus | ~ genioglossus | 2 | 800 | dl=2 sk=1
gnykowo-jezykowy | mięsień gnykowo-językowy | m. hyoglossus | ~ hyoglossus | 2 | 450 | dl=1.8 sk=1
zwieracz-gorny-gardla | mięsień zwieracz górny gardła | m. constrictor pharyngis superior | ~ superior pharyngeal constrictor | 2 | 800 | dl=2 sk=1 os_=(.5,.85,.1)
zwieracz-srodkowy-gardla | mięsień zwieracz środkowy gardła | m. constrictor pharyngis medius | ~ middle pharyngeal constrictor | 2 | 700 | dl=2 sk=1 os_=(.5,.85,.1)
zwieracz-dolny-gardla | mięsień zwieracz dolny gardła | m. constrictor pharyngis inferior | ~ inferior pharyngeal constrictor | 2 | 900 | dl=2 sk=1 os_=(.5,.85,.1)
rylcowo-gardlowy | mięsień rylcowo-gardłowy | m. stylopharyngeus | re:^Left stylopharyngeus$ | 3 | 400 | para=False odbij='1.3' dl=1.8 sk=1
dzwigacz-podniebienia | mięsień dźwigacz podniebienia miękkiego | m. levator veli palatini | ~ levator veli palatini | 3 | 350 | dl=1.6 sk=.9
naprezacz-podniebienia | mięsień naprężacz podniebienia miękkiego | m. tensor veli palatini | ~ tensor veli palatini | 3 | 400 | dl=1.6 sk=.9
podniebienno-gardlowy | mięsień podniebienno-gardłowy | m. palatopharyngeus | ~ palatopharyngeus | 3 | 700 | dl=0 sk=.9
wiezadlo-rylcowo-gnykowe | więzadło rylcowo-gnykowe | lig. stylohyoideum | ~ stylohyoid ligament | 2 | 250 | mat='sciegno' dl=0 sk=.8
blona-tarczowo-gnykowa | błona tarczowo-gnykowa | membrana thyrohyoidea | ~ thyrohyoid membrane; ~ lateral thyrohyoid ligament | 3 | 450 | mat='blona' dl=0 sk=.8
pierscienno-tarczowy | mięsień pierścienno-tarczowy | m. cricothyroideus | re:part of left cricothyroid$ | 2 | 450 | para=False odbij='1.3' dl=0 sk=1.1
chrzastka-tarczowata | chrząstka tarczowata | cartilago thyroidea | Thyroid cartilage | 2 | 1400 | para=False mat='chrzastka' g='chrzastka' dl=1.8 sk=1
chrzastka-pierscieniowata | chrząstka pierścieniowata | cartilago cricoidea | FJ2769 | 2 | 900 | para=False mat='chrzastka' g='chrzastka' dl=1.6 sk=.9
chrzastki-nalewkowate | chrząstki nalewkowate i różkowate | cartilagines arytenoideae et corniculatae | ~ arytenoid cartilage; ~ corniculate cartilage | 3 | 300 | mat='chrzastka' g='chrzastka' dl=1 sk=.6
naglosnia | nagłośnia | epiglottis | Epiglottis | 3 | 600 | para=False mat='chrzastka' g='chrzastka' dl=0 sk=.7
chrzastki-nosa | chrząstki nosa | cartilagines nasi | re:lateral nasal cartilage$; re:major alar cartilage$; Septal nasal cartilage | 1 | 1100 | para=False mat='chrzastka' g='chrzastka' dl=1.4 sk=.9
tchawica | tchawica i oskrzela | trachea et bronchi | Trachea; re:main bronchus | 2 | 3400 | para=False mat='chrzastka' g='narzad' dl=1.8 sk=.8
jezyk | język | lingua | Tongue | 2 | 1100 | para=False mat='narzad' g='narzad' dl=1.8 sk=1.8
dziasla | dziąsła | gingivae | Gingiva of upper jaw; Gingiva of lower jaw | 1 | 3600 | para=False mat='dziaslo' g='narzad' dl=1.6 sk=.6
slinianka-podzuchwowa | ślinianka podżuchwowa | glandula submandibularis | ~ submandibular gland | 1 | 500 | mat='narzad' g='narzad' dl=1.8 sk=1.8
slinianka-podjezykowa | ślinianka podjęzykowa | glandula sublingualis | ~ sublingual gland | 2 | 350 | mat='narzad' g='narzad' dl=1.6 sk=1.4
malzowina-uszna | małżowina uszna | auricula | External ear | 0 | 1800 | para=False mat='ucho' g='chrzastka' dl=1.6 sk=.8
''')
# ---------- mózgowie i oko ----------
M_ = 'mozg'
lista(M_, '''
zakret-czolowy-gorny | zakręt czołowy górny | gyrus frontalis superior | ~ superior frontal gyrus | 0 | 2600
zakret-czolowy-srodkowy | zakręt czołowy środkowy | gyrus frontalis medius | ~ middle frontal gyrus | 0 | 1700
zakret-czolowy-dolny | zakręt czołowy dolny | gyrus frontalis inferior | ~ inferior frontal gyrus | 0 | 1700
zakrety-oczodolowe | zakręty oczodołowe | gyri orbitales | FJ1793 | 0 | 1300 | para=False odbij='1.3'
zakret-przedsrodkowy | zakręt przedśrodkowy | gyrus precentralis | ~ precentral gyrus | 0 | 1900
zakret-zasrodkowy | zakręt zaśrodkowy | gyrus postcentralis | ~ postcentral gyrus | 0 | 1800
placik-ciemieniowy-gorny | płacik ciemieniowy górny | lobulus parietalis superior | ~ superior parietal lobule | 0 | 2300
zakret-nadbrzezny | zakręt nadbrzeżny | gyrus supramarginalis | ~ supramarginal gyrus | 0 | 1200
zakret-katowy | zakręt kątowy | gyrus angularis | ~ angular gyrus | 0 | 1700
plat-potyliczny | płat potyliczny | lobus occipitalis | ~ occipital lobe | 0 | 2300
zakret-skroniowy-gorny | zakręt skroniowy górny | gyrus temporalis superior | Anterior part of ~ superior temporal gyrus; Posterior part of ~ superior temporal gyrus | 0 | 2000
zakret-skroniowy-srodkowy | zakręt skroniowy środkowy | gyrus temporalis medius | ~ middle temporal gyrus | 0 | 1500
zakret-skroniowy-dolny | zakręt skroniowy dolny | gyrus temporalis inferior | ~ inferior temporal gyrus | 0 | 1500
zakret-wrzecionowaty | zakręt wrzecionowaty | gyrus fusiformis | ~ fusiform gyrus | 0 | 800
zakret-przyhipokampowy | zakręt przyhipokampowy | gyrus parahippocampalis | ~ parahippocampal gyrus | 1 | 500
zakret-obreczy | zakręt obręczy | gyrus cinguli | ~ cingulate gyrus | 1 | 1100
wyspa | wyspa | insula | ~ insula | 1 | 900
''', mat='mozg', g='mozg', dl=2.2, sk=1.2, lustro=True)
lista(M_, '''
istota-biala | istota biała półkuli | substantia alba hemispherii | White matter of ~ cerebral hemisphere | 2 | 3200 | mat='istota' dl=0 sk=1.2
cialo-modzelowate | ciało modzelowate | corpus callosum | Corpus callosum | 1 | 1600 | para=False mat='istota' dl=0 sk=1
wzgorze | wzgórze | thalamus | ~ thalamus | 2 | 500 | mat='istota'
jadro-ogoniaste | jądro ogoniaste | nucleus caudatus | ~ caudate nucleus | 2 | 600 | mat='istota'
skorupa | skorupa | putamen | ~ putamen | 2 | 500 | mat='istota' dl=0
galka-blada | gałka blada | globus pallidus | ~ globus pallidus | 2 | 350 | mat='istota' dl=0
torebka-wewnetrzna | torebka wewnętrzna | capsula interna | ~ internal capsule | 2 | 700 | mat='istota' dl=0
hipokamp | hipokamp | hippocampus | ~ hippocampus | 2 | 400 | mat='istota'
splot-naczyniowkowy | splot naczyniówkowy | plexus choroideus | FJ1755 | 2 | 400 | para=False odbij='1.3' mat='mozg' dl=0
srodmozgowie | śródmózgowie | mesencephalon | re:^Midbrain$; re:peduncle of midbrain$; re:colliculus$ | 1 | 1600 | para=False mat='istota' dl=0
most | most | pons | Pons | 1 | 1500 | para=False mat='istota' dl=0
rdzen-przedluzony | rdzeń przedłużony | medulla oblongata | Medulla oblongata | 1 | 1000 | para=False mat='istota' dl=0
mozdzek | móżdżek | cerebellum | Cerebellum | 0 | 6500 | para=False mat='mozdzek' dl=0 sk=.6
przysadka | przysadka | hypophysis | Pituitary gland | 1 | 400 | para=False mat='narzad'
podwzgorze | podwzgórze | hypothalamus | Hypothalamus; Mammillary body; Tuber cinereum | 2 | 700 | para=False mat='istota' dl=0
szyszynka | szyszynka | corpus pineale | Pineal body | 2 | 160 | para=False mat='narzad'
skrzyzowanie-wzrokowe | skrzyżowanie i pasma wzrokowe | chiasma opticum, tractus opticus | Optic chiasm; re:optic tract$ | 1 | 700 | para=False mat='istota' dl=0 sk=.8
namiot-mozdzku | namiot móżdżku | tentorium cerebelli | Tentorium cerebelli | 1 | 1600 | para=False mat='blona' g='mozg' dl=0 sk=1.2
''', mat='mozg', g='mozg', dl=2, sk=1, lustro=True)
lista(M_, '''
twardowka | twardówka | sclera | Left sclera | 1 | 900 | para=False odbij='1.3' mat='oko' dl=0 sk=.5 puch=-.2
rogowka | rogówka | cornea | Left cornea | 1 | 260 | para=False odbij='1.3' mat='rogowka' dl=0 sk=.4
teczowka | tęczówka | iris | ~ iris | 2 | 1300 | mat='oko' dl=0 sk=.2
naczyniowka | naczyniówka | choroidea | re:^Left choroid$ | 2 | 500 | para=False odbij='1.3' mat='oko' dl=0 sk=.5
soczewka | soczewka | lens | ~ lens | 2 | 300 | mat='oko' dl=0 sk=.3
nerw-wzrokowy | nerw wzrokowy | nervus opticus | re:^Left optic nerve$ | 2 | 500 | para=False odbij='1.3' mat='oko' dl=0 sk=.8
gruczol-lzowy | gruczoł łzowy | glandula lacrimalis | ~ lacrimal gland | 1 | 400 | mat='narzad' dl=0 sk=.8
prosty-gorny-oka | mięsień prosty górny oka | m. rectus superior bulbi | ~ superior rectus | 1 | 660 | mat='miesien' dl=0 sk=.8 na_oku=True
prosty-dolny-oka | mięsień prosty dolny oka | m. rectus inferior bulbi | ~ inferior rectus | 1 | 660 | mat='miesien' dl=0 sk=.8 na_oku=True
prosty-przysrodkowy-oka | mięsień prosty przyśrodkowy oka | m. rectus medialis bulbi | ~ medial rectus | 1 | 660 | mat='miesien' dl=0 sk=.8 na_oku=True
prosty-boczny-oka | mięsień prosty boczny oka | m. rectus lateralis bulbi | ~ lateral rectus | 1 | 660 | mat='miesien' dl=0 sk=.8 na_oku=True
skosny-gorny-oka | mięsień skośny górny oka | m. obliquus superior bulbi | ~ superior oblique | 1 | 710 | mat='miesien' dl=0 sk=.7 na_oku=True srodek=True
skosny-dolny-oka | mięsień skośny dolny oka | m. obliquus inferior bulbi | ~ inferior oblique | 1 | 610 | mat='miesien' dl=0 sk=.7 na_oku=True
dzwigacz-powieki | mięsień dźwigacz powieki górnej | m. levator palpebrae superioris | ~ levator palpebrae superioris | 1 | 400 | mat='miesien' dl=0 sk=.8
pierscien-sciegnisty | pierścień ścięgnisty wspólny | anulus tendineus communis | ~ common tendinous ring | 2 | 250 | mat='sciegno' dl=0 sk=.5
''', g='oko', lustro=True, ag='oko')
# ---------- dorysowane (modele własne) ----------
def D_(pak, id, n, la, f, tr, gleb, mat='miesien', g=None, para=True, l='1.3', **k): O(pak, id, n, la, None, g or {'miesien': 'miesien', 'sciegno': 'sciegno'}.get(mat, 'narzad'), mat, gleb, tr, para, f=f, odbij=(l if l != '0' else True) if para else None, **k)
GL, TU = 'miesnie-glowa', 'miesnie-tulow'
D_(GL, 'zwacz', 'mięsień żwacz', 'm. masseter', 'zwacz', 1300, 0); D_(GL, 'skroniowy', 'mięsień skroniowy', 'm. temporalis', 'skroniowy', 1700, 0); D_(GL, 'skrzydlowy-boczny', 'mięsień skrzydłowy boczny', 'm. pterygoideus lateralis', 'skrzydlowy_boczny', 700, 2); D_(GL, 'skrzydlowy-przysrodkowy', 'mięsień skrzydłowy przyśrodkowy', 'm. pterygoideus medialis', 'skrzydlowy_przysrodkowy', 700, 2)
next(q for q in SPIS if q['id'] == 'skroniowy').update(odbij=None, lustro=False)      # każda strona na własnej połowie czaszki
D_(GL, 'policzkowy', 'mięsień policzkowy', 'm. buccinator', 'policzkowy', 700, 1)
D_(GL, 'slinianka-przyuszna', 'ślinianka przyuszna', 'glandula parotis', 'przyusznica', 1300, 0, 'narzad'); D_(GL, 'tarczyca', 'gruczoł tarczowy (tarczyca)', 'glandula thyroidea', 'tarczyca', 1800, 2, 'narzad', para=False)
D_('mozg', 'rdzen-kregowy', 'rdzeń kręgowy z ogonem końskim', 'medulla spinalis, cauda equina', 'rdzen', 3200, 1, 'istota', 'mozg', para=False)
D_(TU, 'najszerszy-grzbietu', 'mięsień najszerszy grzbietu', 'm. latissimus dorsi', 'najszerszy', 2200, 0, l='0'); D_(TU, 'prosty-brzucha', 'mięsień prosty brzucha', 'm. rectus abdominis', 'prosty_brzucha', 1700, 1, l='0'); D_(TU, 'skosny-wewnetrzny', 'mięsień skośny wewnętrzny brzucha', 'm. obliquus internus abdominis', 'skosny_wewnetrzny', 1500, 1, l='0'); D_(TU, 'poprzeczny-brzucha', 'mięsień poprzeczny brzucha', 'm. transversus abdominis', 'poprzeczny_brzucha', 1500, 2, l='0')
D_(TU, 'czworoboczny-ledzwi', 'mięsień czworoboczny lędźwi', 'm. quadratus lumborum', 'czworoboczny_ledzwi', 700, 2, l='0'); D_(TU, 'wiezadlo-pachwinowe', 'więzadło pachwinowe', 'lig. inguinale', 'wiezadlo_pachwinowe', 500, 0, 'sciegno', l='0')
D_('miesnie-kd', 'prostownik-krotki-palcow', 'mięsień prostownik krótki palców', 'm. extensor digitorum brevis', 'prostownik_krotki_palcow', 900, 1, l='0')
D_('miesnie-kd', 'miedzykostne-grzbietowe-stopy', 'mięśnie międzykostne grzbietowe stopy', 'mm. interossei dorsales pedis', 'miedzykostne_grzbietowe_stopy', 1100, 3, l='0')
D_('miesnie-tulow', 'miesnie-krocza', 'mięśnie krocza: opuszkowo-gąbczasty, kulszowo-jamisty i poprzeczny powierzchowny', 'm. bulbospongiosus, m. ischiocavernosus, m. transversus perinei superficialis', 'miesnie_krocza', 900, 2, l='0', d=dict(plec='m'))
SPIS[:] = [o for o in SPIS if not (o['id'] == 'dziasla' and not o.get('f'))]; O(GL, 'dziasla', 'dziąsła', 'gingivae', None, 'narzad', 'dziaslo', 1, 3000, f='dziasla')
for o in SPIS:
    if o['id'] == 'tarczki-powiek': o.update(mat='blona', g='narzad')
    if o['id'] == 'namiot-mozdzku': o.update(odbij='1.3')

# ---------- żyły główne (orientacyjnie; warstwa domyślnie ukryta) ----------
lista('zyly', '''
zyla-glowna-dolna | żyła główna dolna | vena cava inferior | Inferior vena cava | 2 | 900 | para=False
zyla-ramienno-glowowa | żyła ramienno-głowowa | vena brachiocephalica | ~ brachiocephalic vein | 2 | 400 | lustro=False
zyla-szyjna-wewnetrzna | żyła szyjna wewnętrzna | vena jugularis interna | ~ internal jugular vein | 1 | 500 | lustro=False
zyla-podobojczykowa | żyła podobojczykowa | vena subclavia | ~ subclavian vein | 1 | 400 | lustro=False
zyla-pachowa | żyła pachowa | vena axillaris | ~ axillary vein | 1 | 450
zyla-odpromieniowa | żyła odpromieniowa | vena cephalica | ~ cephalic vein | 0 | 900 | dl=0
zyla-odlokciowa | żyła odłokciowa | vena basilica | ~ basilic vein | 0 | 800 | dl=0
zyla-nieparzysta | żyła nieparzysta | vena azygos | Azygos vein | 3 | 700 | para=False dl=0
zyla-nieparzysta-krotka | żyła nieparzysta krótka | vena hemiazygos | Hemiazygos vein; Accessory hemiazygos vein | 3 | 700 | para=False dl=0
zyla-wrotna | żyła wrotna | vena portae hepatis | Pre-hepatic portal vein; Trunk of right portal vein; Trunk of left portal vein | 2 | 900 | para=False
zyla-krezkowa-gorna | żyła krezkowa górna | vena mesenterica superior | Superior mesenteric vein | 2 | 400 | para=False
zyla-krezkowa-dolna | żyła krezkowa dolna | vena mesenterica inferior | Inferior mesenteric vein | 2 | 400 | para=False
zyla-sledzionowa | żyła śledzionowa | vena lienalis | Splenic vein | 2 | 400 | para=False
zyly-watrobowe | żyły wątrobowe | venae hepaticae | Middle hepatic vein; Left hepatic vein; Right hepatic vein | 2 | 900 | para=False
zyla-nerkowa | żyła nerkowa | vena renalis | ~ renal vein | 2 | 500 | lustro=False
zyla-biodrowa-wspolna | żyła biodrowa wspólna | vena iliaca communis | ~ common iliac vein | 2 | 400 | lustro=False
zyla-biodrowa-zewnetrzna | żyła biodrowa zewnętrzna | vena iliaca externa | ~ external iliac vein | 2 | 400 | lustro=False
zyla-biodrowa-wewnetrzna | żyła biodrowa wewnętrzna | vena iliaca interna | ~ internal iliac vein | 2 | 500 | lustro=False
zyla-udowa | żyła udowa | vena femoralis | ~ femoral vein | 1 | 600
zyla-gleboka-uda | żyła głęboka uda | vena profunda femoris | ~ deep femoral vein | 2 | 600 | dl=0
zyla-podkolanowa | żyła podkolanowa | vena poplitea | ~ popliteal vein | 2 | 400 | dl=0
zyla-odpiszczelowa | żyła odpiszczelowa | vena saphena magna | ~ great saphenous vein | 0 | 900 | dl=0
zyla-odstrzalkowa | żyła odstrzałkowa | vena saphena parva | ~ small saphenous vein | 0 | 600 | dl=0
zyly-plucne | żyły płucne | venae pulmonales | re:superior pulmonary vein$; re:inferior pulmonary vein$ | 2 | 1200 | para=False
''', g='zyla', mat='zyla', dl=2.6, sk=1)
