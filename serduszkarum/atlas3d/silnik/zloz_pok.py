#!/usr/bin/env python3
"""Składa atlas układu pokarmowego dla Brzuszka do T3/wyjscie_pok:
  atlas/atlas.json          – drzewo narządów z opisami, przycięte drzewa tętnic i żył (tylko naczynia narządów pokarmowych i ich droga do serca), unaczynienie, angielski, dane schematów, naczynia dorysowane
  atlas/dane3d_pok.json     – geometria układu (spakowana); atlas/pok-*.json – siatki regionów, doczytywane okolicami
  atlas/plansze/p/          – osiem plansz w paczkach (obrazy: buduj_plansze.js --uklad p – przerysowuje tylko zmienione ujęcia)
  app_atlas_pok.js / .css   – osadzenie w stronie działu (zakładka „Atlas”, przyciski „W atlasie”)
Silnik, panel, ciało i osie naczyń strona bierze z ../serduszkarum/atlas/3d/ – tu ich nie ma.
  gra/                      – tylko z --gra: ludzik w rogu atlasu i gra „Spacer po przewodzie” (gra/wejscie/zloz_gre.py; --buduj = najpierw zbuduj grę)
python3 silnik/zloz_pok.py [--bez-sklejania] [--rysuj-plansze] [--bez-plansz] [--gra [--buduj]] [--strona] (--strona: próbna strona Brzuszka i Serduszkarum obok siebie w T3/proba_brz)
Zmienne WYJSCIE_POK i PROBA_BRZ: inne katalogi wyniku i próby (żeby dwie osoby nie nadpisywały sobie plików)."""
import json, os, re, shutil, subprocess, sys
sys.dont_write_bytecode = True; TU = os.path.dirname(os.path.abspath(__file__)); T3 = os.path.dirname(TU); sys.path.insert(0, TU); sys.path.insert(0, T3+'/lib')
from pakuj_dane import pakuj
R = os.environ.get('SERDUSZKARUM', '/home/user/first-thing/serduszkarum'); BRZ = os.environ.get('BRZUSZEK', '/home/user/first-thing/brzuszek'); A = os.path.join(os.path.dirname(T3), 'atlas56'); W = os.environ.get('WYJSCIE_POK', T3+'/wyjscie_pok'); AT = W+'/atlas'
czyt = lambda p: open(p, encoding='utf8').read()
def zapisz(p, t): os.makedirs(os.path.dirname(p), exist_ok=True); open(p+'.tmp', 'w', encoding='utf8').write(t); os.replace(p+'.tmp', p)
js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
kb = lambda p: os.path.getsize(p)/1024
# okolice na przyciskach (kolejność od góry ciała) i okolice drzewa, które do nich należą – te same co w atlas3d_src/pok.js
OKOLICE = [('usta', 'Usta', 'usta jezyk podniebienie zeby slinianki'), ('gardlo', 'Gardło', 'gardlo podniebienie'), ('przelyk', 'Przełyk', 'przelyk'), ('zoladek', 'Żołądek', 'zoladek'), ('jelita', 'Jelita', 'cienkie grube'), ('watroba', 'Wątroba', 'watroba zolc trzustka sledziona'), ('otrzewna', 'Otrzewna', 'otrzewna'), ('odbytnica', 'Odbytnica', 'odbytnica')]
NAZWY_R = dict(usta='Jama ustna', jezyk='Język', podniebienie='Podniebienie', gardlo='Gardło', zeby='Zęby', slinianki='Gruczoły ślinowe', przelyk='Przełyk', zoladek='Żołądek', cienkie='Jelito cienkie', grube='Jelito grube', odbytnica='Odbytnica i odbyt', watroba='Wątroba', zolc='Drogi żółciowe', trzustka='Trzustka', otrzewna='Otrzewna', sledziona='Śledziona', pok='Układ pokarmowy')
ZAWSZE_Z = ['z-wrotna', 'z-wrotna--g-prawa', 'z-wrotna--g-lewa', 'z-watrobowe']
def norma(s): s = re.sub(r'\([^)]*\)', '', (s or '').lower()); return ' '.join(re.sub(r'[^a-z ]', ' ', s.replace('ae', 'e').replace('oe', 'e')).split())
def slownik_en():
    """łacina → angielski (FIPAT) z danych Brzuszka; „~” na początku = własne tłumaczenie"""
    E = {}
    for w in json.loads(czyt(BRZ+'/data/lacina.json'))['worlds']:
        for s in w['sections']:
            for x in s['items']:
                if x.get('en'):
                    for l in [x['la'], *(x.get('sla') or [])]: E.setdefault(norma(l), x['en'])
    for l, e in json.loads(czyt(BRZ+'/data/en_terms.json')).items(): E.setdefault(norma(l), e)
    return E
def droga_osi(u, ch):
    """naczynia, przez które rysunek prowadzi do serca (po prawej stronie inne niż w drzewie: pień ramienno-głowowy, t. podobojczykowa prawa…) – silnik je pokaże, więc muszą mieć nazwę i opis"""
    E = json.loads(czyt(T3+{'t': '/dane3d.json', 'z': '/dane3d_zyly.json'}[u]))['e']; W = set()
    for e in E:
        if e['i'] not in ch: continue
        for _ in range(60):
            if not e.get('od'): break
            e = E[e['od'][0]]; W.add(e['i'])
    return W
def odkryj(rap):
    """co widać z zewnątrz i w jakiej kolejności to podpisywać przy przybliżaniu (silnik/odkryj.mjs, ok. 40 s; liczone od nowa tylko po zmianie geometrii albo drzewa)"""
    f = T3+'/pok/odkryj.json'; zr = [T3+'/dane3d_pok.json', T3+'/mapa_pok.json', TU+'/odkryj.mjs']
    if not os.path.exists(f) or any(os.path.getmtime(z) > os.path.getmtime(f) for z in zr):
        r = subprocess.run(['node', TU+'/odkryj.mjs', 'p'], capture_output=True, text=True); rap.append('odkrywanie: '+(r.stdout.strip().splitlines() or ['?'])[-1][:200] if not r.returncode else 'UWAGA – błąd odkryj.mjs: '+r.stderr[-300:])
    return json.loads(czyt(f)) if os.path.exists(f) else None
def zbuduj(rap):
    global AT; cel = AT       # składane obok i podmieniane na końcu: przerwanie w połowie nie zostawia pustego atlasu
    if '--bez-sklejania' not in sys.argv or not os.path.exists(T3+'/dane3d_pok.json'):
        r = subprocess.run([sys.executable, T3+'/lib/pok.py', 'sklej'], capture_output=True, text=True, env=dict(os.environ, OPENBLAS_NUM_THREADS='1', OMP_NUM_THREADS='1'))
        if r.returncode: raise SystemExit('BŁĄD lib/pok.py sklej: '+r.stderr[-900:])
        uw = [l for l in r.stdout.splitlines() if l.startswith('UWAGA')]; rap.append(r.stdout.splitlines()[0]); rap += uw[:8]
    d = json.loads(czyt(T3+'/dane3d_pok.json')); d['odk'] = odkryj(rap); m = json.loads(czyt(T3+'/mapa_pok.json')); un = d.pop('nacz', {}); EN = slownik_en(); en = {}
    dod = {}; f = T3+'/pok/naczynia.json'; N = json.loads(czyt(f)) if os.path.exists(f) else {}
    for i, q in (N.get('nacz') or {}).items():       # gałązki dorysowane (naczynia.json: nacz → {narząd: {t: […], z: […]}}): świecą razem z naczyniami narządu, ale nie wydłużają spisu na karcie
        if i in un: [un[i].__setitem__(u+'d', q[u]) for u in 'tz' if q.get(u)]
    # drzewo narządów: bez pola nacz (jest osobno), angielski z węzła albo ze słownika
    def pn(n):
        q = {k: n[k] for k in ('id', 'n', 'la', 'i', 'typ', 'r', 's', 'nr', 'cz', 'x', 'alias', 'pow') if n.get(k) not in (None, '', [])}; e = n.get('en') or next((EN[norma(l)] for l in re.split(r'[;,/]| s\. ', n.get('la') or '') if norma(l) in EN), None)
        if e: en[n['id']] = e
        if n.get('c'): q['c'] = [pn(c) for c in n['c']]
        return q
    P = pn(m['drzewo']); drz = [['p', P]]; dane2 = json.loads(czyt(A+'/silnik/wyjscie/dane.json')); ile = {}; zost = set()
    for u, plik in (('t', 'mapa_tetnic'), ('z', 'mapa_zyl')):
        D = json.loads(czyt(f'{R}/data/{plik}.json'))['drzewo']; ch = {x for q in un.values() for x in q.get(u, [])} | (set(ZAWSZE_Z) if u == 'z' else set()); jest = set(); ch |= droga_osi(u, ch)
        def ids(n): jest.add(n['id']); [ids(c) for c in n.get('c', [])]
        ids(D); dn = (N.get('drzewo') or {}).get(u, []); PO = {}
        for n in dn: PO.setdefault(n.get('od'), []).append(n)
        def przytnij(n):
            c = [x for x in map(przytnij, n.get('c', [])) if x]+[{k: v for k, v in x.items() if k != 'od'} for x in PO.get(n['id'], [])]
            if n['id'] not in ch and not c: return None
            q = {k: v for k, v in n.items() if k != 'c'}
            if c: q['c'] = c
            return q
        Q = przytnij(D); byly = set()
        def spis(n): byly.add(n['id']); [spis(c) for c in n.get('c', [])]
        spis(Q)
        def czysc(n):       # odsyłacze tylko do naczyń, które zostały
            for k in ('zesp', 'tworza'):
                if n.get(k): n[k] = [x for x in n[k] if x in byly]
            for k in ('zr2', 'do', 'jak'):
                if isinstance(n.get(k), str) and n[k] not in byly: n.pop(k)
            [czysc(c) for c in n.get('c', [])]
        czysc(Q); drz.append([u, Q]); zost |= byly; ile[u] = len(byly); dod[u] = [e if 'zam' in e else dict(e, i=e.get('i') or e.get('id')) for e in (N.get(u) or {}).get('e', [])]; dod[u] = pakuj(dict(v=1, e=[dict(e, os=e.get('os', []), r=e.get('r', [])) for e in dod[u]])) if dod[u] else []
        brak = sorted(ch-byly); rap += [f'UWAGA: nacz.{u} bez węzła w drzewie: {", ".join(brak[:20])}'] if brak else []
    en.update({k: v for k, v in dane2['en'].items() if k in zost}); [en.setdefault(n['id'], n['en']) for u in 'tz' for n in (N.get('drzewo') or {}).get(u, []) if n.get('en')]
    reg = [dict(id=k, n=v) for k, v in NAZWY_R.items() if k != 'pok']+[dict(id=k, n=v) for k, v in (('glowa', 'Głowa i szyja'), ('klatka', 'Klatka piersiowa'), ('brzuch', 'Brzuch'), ('miednica', 'Miednica'), ('kg', 'Kończyna górna'), ('kd', 'Kończyna dolna'))]
    nz = [r for r in reg if r['id'] in ('glowa', 'klatka', 'brzuch', 'miednica')]
    X = dict(v=1, drzewa=drz, regiony=reg, regionyU=dict(p=[dict(id=a, n=b) for a, b, _ in OKOLICE], t=nz, z=nz), okolice={a: c.split() for a, _, c in OKOLICE}, unacz=un, zrodlo='Bochenek, Anatomia człowieka, t. III', zrodla=dict(p='Bochenek, Anatomia człowieka, t. III', t='Bochenek, Anatomia człowieka, t. V', z='Bochenek, Anatomia człowieka, t. V'),
             dane=dict(en=en, linie=[l for l in dane2['linie'] if l[0] in zost], boki={k: v for k, v in dane2['boki'].items() if k in zost}, id={}, indeks={}, tablice={}), dodatki=dod, notatki=notatki(m['drzewo'], rap))
    AT = W+'/_nowy_%d' % os.getpid(); shutil.rmtree(AT, ignore_errors=True); os.makedirs(AT, exist_ok=True); X['plansze'] = plansze(rap); zapisz(AT+'/atlas.json', js(X)); zapisz(AT+'/dane3d_pok.json', js(pakuj(d)))
    for p in d['paczki']: shutil.copyfile(f'{T3}/cialo/wyjscie/{p}.json', f'{AT}/{p}.json')
    def licz(n): return 1+sum(licz(c) for c in n.get('c', []))
    rap.append(f"atlas.json {kb(AT+'/atlas.json'):.0f} KB: narządy {licz(P)}, tętnice {ile['t']}, żyły {ile['z']}, unaczynienie {len(un)}, angielski {len(en)}; dane3d_pok.json {kb(AT+'/dane3d_pok.json'):.0f} KB; paczki {len(d['paczki'])} ({sum(kb(f'{AT}/{p}.json') for p in d['paczki']):.0f} KB); plików {sum(len(F) for _, _, F in os.walk(AT))}")
    shutil.rmtree(cel, ignore_errors=True); os.rename(AT, cel); AT = cel
    return X
def plansze(rap):
    """osiem plansz: kopia gotowych obrazów z silnik/wyjscie/plansze/p (rysuje je buduj_plansze.js --uklad p, do 7 minut; z --rysuj-plansze robi to ten skrypt) i paczki p<nr>-<motyw>.json; 0 = plansz jeszcze nie ma (przycisk ukryty)"""
    from zloz3d import pakuj_plansze
    z = TU+'/wyjscie/plansze/p'
    if '--bez-plansz' in sys.argv: return 0
    if '--rysuj-plansze' in sys.argv:
        r = subprocess.run(['node', TU+'/buduj_plansze.js', '--uklad', 'p'], capture_output=True, text=True); t = [l for l in r.stdout.splitlines() if l.strip()]; bp = next((l for l in t if l.startswith('BEZ PODPISU')), t[-1] if t else ''); rap.append('plansze: '+bp[:400] if not r.returncode else 'UWAGA – błąd buduj_plansze.js: '+r.stderr[-400:])
    if not os.path.exists(z+'/plansze.json'): rap.append('plansze: jeszcze nie zbudowane – przycisk ukryty'); return 0
    shutil.copytree(z, AT+'/plansze/p'); pakuj_plansze(AT+'/plansze/p', rap, ()); return 1
def notatki(drzewo, rap):
    """przyciski „W atlasie” w notatkach: {"rozdział/podrozdział[/część]": id} – zob. silnik/notatki_pok.py"""
    try: import notatki_pok
    except ImportError: return {}
    return notatki_pok.mapa(drzewo, BRZ, rap)
def mniej(t, jak):
    r = subprocess.run([T3+'/node_modules/.bin/esbuild', '--minify', '--charset=utf8', '--loader='+jak, '--log-level=error']+(['--target=es2020'] if jak == 'js' else ['--target=chrome100,safari15.4']), input=t, capture_output=True, text=True)
    if r.returncode: raise SystemExit('BŁĄD esbuild: '+r.stderr[-600:])
    return r.stdout
def osadzenie(X, rap):
    """kod wstawiany w stronę działu: mały (ok. 10 KB), reszta pobiera się po otwarciu atlasu"""
    j = czyt(TU+'/osadzenie_pok.js')
    for a, b in (('/*NOTATKI*/{}', js(X['notatki'])), ('/*OPCJE*/', czyt(TU+'/osadzenie_pok_opcje.js')), ('/*GLADZIK*/', czyt(TU+'/gladzik.js')), ('/*GRA*/0', '1' if '--gra' in sys.argv else '0')):
        if j.count(a) != 1: raise SystemExit('BŁĄD: brak znacznika '+a)
        j = j.replace(a, b)
    zapisz(W+'/app_atlas_pok.js', '/* ===== Atlas 3D układu pokarmowego – osadzenie (T3/silnik/osadzenie_pok.js, składa zloz_pok.py) ===== */\n'+mniej(j, 'js')); zapisz(W+'/app_atlas_pok.css', '/* atlas 3D układu pokarmowego (zloz_pok.py) */\n'+mniej(czyt(TU+'/osadzenie_pok.css')+czyt(TU+'/gladzik.css'), 'css'))
    for f in ('app_atlas_pok.js', 'app_atlas_pok.css'):
        if re.search(r'</(script|style)', czyt(W+'/'+f), re.I): raise SystemExit('BŁĄD: znacznik zamykający w '+f)
    rap.append('strona działu cięższa o %.1f KB' % (kb(W+'/app_atlas_pok.js')+kb(W+'/app_atlas_pok.css')))
if __name__ == '__main__':
    rap = []; X = zbuduj(rap); osadzenie(X, rap)
    if '--gra' in sys.argv:       # osobny krok: ludzik i gra w brzuszek/gra/ (bez tej opcji atlas jest dokładnie taki jak dotąd, bez przycisku)
        sys.path.insert(0, T3+'/gra/wejscie'); import zloz_gre; zloz_gre.zloz(rap, sys.argv[1:])
    if '--strona' in sys.argv: import latki_brz; latki_brz.proba(rap)
    print('\n'.join(rap))
