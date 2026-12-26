"""Dodaje (albo podmienia) w data/lacina.json tryb „Na preparatach (źródło: bajers)” i łata szablon/build (ikona, 5 kafelków).
python3 -I build_world.py"""
import json, re, importlib.util, collections, os, shutil
H = os.path.dirname(os.path.abspath(__file__))
K = H + '/../krw'


def load(n, f):
    sp = importlib.util.spec_from_file_location(n, f); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m


W = load('w', H + '/world_items.py'); C = load('c', H + '/canon.py')
LP = K + '/data/lacina.json'
if not os.path.exists(H + '/lacina.pre_preparaty.json'): shutil.copy(LP, H + '/lacina.pre_preparaty.json')
L = json.load(open(LP, encoding='utf-8'))
L['worlds'] = [w for w in L['worlds'] if w['id'] != 'preparaty']
E = json.load(open(K + '/data/en_terms.json', encoding='utf-8'))
EN_OWN = {  # brakujące w lacina.json; z FIPAT (ta2_rows.json), własne z „~”
    'musculi papillares': 'Papillary muscles', 'arteria subclavia sinistra': 'Left subclavian artery',
    'arteria basilaris': 'Basilar artery', 'sinus sigmoideus': 'Sigmoid sinus', 'sinus occipitalis': 'Occipital sinus',
    'sinus transversus': 'Transverse sinus', 'confluens sinuum': 'Confluence of sinuses', 'sinus rectus': 'Straight sinus',
    'arteria pancreaticoduodenalis superior anterior': 'Anterior superior pancreaticoduodenal artery',
    'vena renalis dextra': 'Right renal vein', 'apex nasi': 'Apex of nose', 'pars membranacea septi nasi': 'Membranous part of nasal septum',
    'infundibulum ethmoidale': 'Ethmoid infundibulum', 'hiatus maxillaris': 'Maxillary hiatus', 'cellulae ethmoidales': '~Ethmoidal cells',
    'tuberculum thyroideum superius': 'Superior thyroid tubercle', 'linea obliqua': 'Oblique line of thyroid cartilage',
    'ligamentum thyrohyoideum laterale': 'Lateral thyrohyoid ligament', 'tuberculum epiglotticum': 'Epiglottic tubercle',
    'vallecula epiglottica': 'Epiglottic vallecula', 'plica glossoepiglottica mediana': 'Median glosso-epiglottic fold',
    'plica glossoepiglottica lateralis': 'Lateral glosso-epiglottic fold', 'cavum laryngis intermedium': '~Intermediate laryngeal cavity',
    'bronchus eparterialis': '~Eparterial bronchus', 'bronchi hyparteriales': '~Hyparterial bronchi', 'bronchi lobares': 'Lobar bronchi',
    'margo posterior pulmonis': '~Posterior border of lung',
}
PREFER = {'ramus circumflexus': 'gałąź okalająca tętnicy wieńcowej lewej', 'ligamenta anularia': 'więzadła obrączkowe tchawicy'}
byla = collections.defaultdict(list)
for w in L['worlds']:
    for s in w['sections']:
        for it in s['items']: byla[it['la'].lower()].append(it)
# strony (w pliku 95-stronicowym) dla każdego wpisu canon
SPEC = "134-185,187,189-191,200-201,224,228,233-234,236-240,242-247,250-257,260-263,270-271,353,357,360-362,366-368"
orig = []
for part in SPEC.split(','):
    a, _, b = part.partition('-'); orig += list(range(int(a), int(b or a) + 1))
FP = {p: i + 1 for i, p in enumerate(orig)}
hits = collections.defaultdict(set)
for f in ('lab1/labels.tsv', 'lab2/labels.tsv'):
    for l in open(H + '/' + f, encoding='utf-8'):
        if not l.strip(): continue
        r = l.rstrip('\n').split('\t') + ['', '']; t = r[2].strip().lower()
        if re.search(C.SKIP, t): continue
        for e in C.E:
            if re.search(e[3], t): hits[e[1]].add(FP[int(r[0])])


def rng(xs):
    xs = sorted(xs); out = []; a = b = xs[0]
    for x in xs[1:]:
        if x == b + 1: b = x
        else: out.append('%d–%d' % (a, b) if b > a else str(a)); a = b = x
    out.append('%d–%d' % (a, b) if b > a else str(a)); return ', '.join(out)


secs, noen = [], []
for sid, sname, items in W.S:
    its, pages = [], set()
    for t in items:
        pl, la, key = t[0], t[1], t[2]; spl = t[3] if len(t) > 3 else []
        pages |= hits[key]
        cands = byla.get(la.lower(), [])
        pick = [c for c in cands if c['pl'] == PREFER.get(la.lower(), pl)] or [c for c in cands if c['pl'].lower() == pl.lower()]
        if pick:
            it = {k: v for k, v in pick[0].items()}
            if spl: it['spl'] = sorted(set((it.get('spl') or []) + spl))
        else:
            en = EN_OWN.get(la.lower()) or E.get(la) or E.get(la.lower())
            it = {'pl': pl, 'la': la}
            if en: it['en'] = en
            else: noen.append(la)
            if spl: it['spl'] = spl
        its.append(it)
    secs.append({'id': sid, 'name': sname, 'src': 'bajers, s. ' + rng(pages), 'items': its})
L['worlds'].append({'id': 'preparaty', 'name': 'Na preparatach (źródło: bajers)', 'icon': 'photo', 'h': 'co widać na preparatach',
                    'lead': 'Struktury podpisane na preparatach w bajersie (źródło: bajers), z nazwami z Bochenka. Na preparacie może być widać też inne struktury, których tu nie ma.',
                    'vol': 'źródło: bajers', 'sections': secs})
json.dump(L, open(LP, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('działy', len(secs), 'pozycji', sum(len(s['items']) for s in secs), 'bez en:', noen)
for s in secs: print('  ', s['id'], len(s['items']), s['src'])

# --- build_site.py: ikona
B = K + '/tools/build_site.py'; b = open(B, encoding='utf-8').read()
if "'photo'" not in b:
    b = b.replace("ICONS = ['heart', 'artery', 'vein', 'lungs', 'lymph', 'drop']", "ICONS = ['heart', 'artery', 'vein', 'lungs', 'lymph', 'drop', 'photo']")
    open(B, 'w', encoding='utf-8').write(b)
# --- template: ikona aparatu + układ 5 kafelków
T = K + '/tools/template.html'; s = open(T, encoding='utf-8').read()
if 'photo:I.photo' not in s:
    a = "var WICONS = {heart:I.heart,artery:I.artery,vein:I.vein,lungs:I.lungs,lymph:I.lymph};"
    assert s.count(a) == 1
    s = s.replace(a, "I.photo='<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 8h3l1.6-2.4h6.8L17 8h3v11H4z\"/><circle cx=\"12\" cy=\"13.2\" r=\"3.4\"/></svg>';\n"
                  "var WICONS = {heart:I.heart,artery:I.artery,vein:I.vein,lungs:I.lungs,lymph:I.lymph,photo:I.photo};")
    n = s.count('.tiles[data-n="4"]')
    s = s.replace('.tiles[data-n="4"]', '.tiles:is([data-n="4"],[data-n="5"])')
    a = '@media (min-width:600px){.tiles:is([data-n="4"],[data-n="5"]){grid-template-columns:repeat(4,minmax(0,1fr))}}'
    assert s.count(a) == 1
    s = s.replace(a, '@media (min-width:600px){.tiles:is([data-n="4"],[data-n="5"]){grid-template-columns:repeat(4,minmax(0,1fr))}.tiles[data-n="5"]{grid-template-columns:repeat(5,minmax(0,1fr))}}\n'
                  '@media (max-width:599.9px){.tiles[data-n="5"] .tile:last-child{grid-column:1/-1}}')
    open(T, 'w', encoding='utf-8').write(s)
    print('szablon: ikona + 5 kafelków (zamian', n, ')')
