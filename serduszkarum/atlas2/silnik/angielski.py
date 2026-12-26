"""Nazwy angielskie dla łaciny atlasu – tak samo jak R/tools/build_site.py (en_terms.json → lacina.json), a dla nazw, których tam nie ma:
FIPAT (ta2_rows.json, dopasowanie całej nazwy), na końcu własne tłumaczenia (en_dod.json: id → nazwa, „la:łacina” → nazwa dla napisów tła; „~” = własne, w atlasie oznaczone „tłum. własne”)."""
import json, os, re, sys
def slownik(R, tu):
    sys.dont_write_bytecode = True; sys.path.insert(0, R+'/tools'); import build_site as B
    w = []; lac = json.load(open(R+'/data/lacina.json', encoding='utf8')); D, _ = B.build_dict(lac, w); terms, _ = B.load_en_terms(R+'/data/en_terms.json', w); EN = B.En(terms, D)
    F = {}; p = os.path.join(os.path.dirname(R), 'fipat/ta2_rows.json')
    pel = lambda s: re.sub(r'\s+', ' ', B.nl(s)).strip()
    if os.path.exists(p):
        for r in json.load(open(p, encoding='utf8')):
            for la in [r['la']]+[x for x in re.split(r'[;,]', r['las'] or '')]:
                if la.strip() and r['uk']: F.setdefault(pel(la), r['uk'].split(';')[0].strip())
    dod = json.load(open(tu+'/en_dod.json', encoding='utf8')) if os.path.exists(tu+'/en_dod.json') else {}
    def get(la, id_=None):
        if id_ in dod: return dod[id_]
        v = EN.get(la)
        if not v and id_ is None and 'la:'+la in dod: return dod['la:'+la]      # napisy tła (kości, mięśnie, narządy)
        if v: return v
        q = pel(la); q2 = q.replace('rami ', 'ramus ', 1)
        return F.get(q) or (F.get(q2) if q2 != q else None)
    return get
