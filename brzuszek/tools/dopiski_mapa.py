# Mapa przeniesienia dopisków i zaznaczeń „powtórzone” po zmianie tekstu notatek.
#   python3 -I tools/dopiski_mapa.py STARE_NOTATKI NOWE_NOTATKI WYJSCIE.json [POPRZEDNIA_MAPA.json]
# STARE_NOTATKI = notatki z ostatniej publikacji. POPRZEDNIA_MAPA = mapa opublikowana razem z nimi: dzięki niej dopiski osób, które nie
# otwierały strony przez kilka aktualizacji, też trafią na miejsce (stary klucz -> klucz z ostatniej publikacji -> klucz nowy).
# Dopisek studenta jest przypięty do skrótu tekstu akapitu (anHash w template.html). Gdy akapit zostaje poprawiony, skrót się zmienia,
# więc mapa mówi stronie: „stary skrót → nowy skrót” (najbardziej podobny akapit w tym samym podrozdziale, w razie potrzeby w rozdziale).
# WYJSCIE: {"a": {rozdział: {"podrozdział~skrót": "podrozdział~skrót"}}, "t": {"rozdział/podrozdział[/część]": "nowy klucz"}}
import sys, os, re, json, difflib, unicodedata, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('bs', os.path.join(HERE, 'build_site.py')); bs = importlib.util.module_from_spec(spec); spec.loader.exec_module(bs)

def b36(n):
    s = ''
    while True:
        n, r = divmod(n, 36); s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
        if not n: return s

def an_hash(t):                      # to samo co anHash() w szablonie
    t = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', t)).strip(); h = 5381
    for ch in t:
        for u in (lambda e: [int.from_bytes(e[i:i+2], 'little') for i in range(0, len(e), 2)])(ch.encode('utf-16-le')):
            h = (h * 33 + u) & 0xffffffff
    return b36(h)

def slug(t):                         # to samo co ntSlug()
    t = re.sub(r'<[^>]+>', '', t).lower(); t = unicodedata.normalize('NFD', t); t = re.sub('[\u0300-\u036f]', '', t).replace('ł', 'l')
    return re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', t))[:48] or 'x'

def teksty(sec):                     # klucze w tej samej kolejności co ntBlk()/ntLi()
    out, seen, units, useen = [], set(), [], set()
    def key(t):
        b = sec['id'] + '~' + an_hash(t); k, i = b, 2
        while k in seen: k = '%s-%d' % (b, i); i += 1
        seen.add(k); out.append((k, re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', t)).strip()))
    def li(it):
        if isinstance(it, str): key(it); return
        key(it[0])
        for x in (it[1] or []) if len(it) > 1 else []: li(x)
    for x in sec['b']:
        if isinstance(x, dict):
            if 'app' in x or 'f' in x: continue
            if 'h' in x and 'p' not in x and 'tb' not in x:
                k = i = slug(x['h']); n = 2
                while k in useen or k == '_': k = '%s-%d' % (i, n); n += 1
                useen.add(k); units.append((k, x['h'])); continue
            if 'tb' in x: key(' || '.join(' | '.join(r) for r in x['tb'])); continue
            if 'bx' in x: key(x['bx'] + '|' + x['p']); continue
            key(x['p'])
        else: li(x)
    return out, units

def wczytaj(d):
    w = []; R = {}
    for fn in sorted(os.listdir(d)):
        if fn.endswith('.md') and not fn.startswith(('_', '.')):
            c = bs.parse_note(open(os.path.join(d, fn), encoding='utf-8').read(), fn[:-3], fn, w); R[fn[:-3]] = c
    return R

SL = lambda t: re.findall(r'\w+', t.lower())
def sim(a, b):
    x, y = SL(a), SL(b)
    if not x or not y: return 0
    s = difflib.SequenceMatcher(None, x, y, autojunk=False); m = sum(b_.size for b_ in s.get_matching_blocks())
    return max(2*m/(len(x)+len(y)), .92*m/min(len(x), len(y)) if min(len(x), len(y)) >= 8 else 0)   # akapit rozszerzony lub podzielony też się liczy

def main(old, new, outp, prev=None):
    A, B = wczytaj(old), wczytaj(new); an, tk = {}, {}; stat = [0, 0, 0]; brak = []
    for ch, a in A.items():
        b = B.get(ch)
        if not b: brak.append('rozdział ' + ch); continue
        bs_ = {s['id']: s for s in b['secs']}; bt = {s['id']: teksty(s) for s in b['secs']}
        for s in a['secs']:
            sid = s['id']; tgt = sid if sid in bs_ else None
            if not tgt:
                c = max(b['secs'], key=lambda q: sim(bs.plain(s['t']), bs.plain(q['t'])) + sim(' '.join(t for _, t in teksty(s)[0])[:3000], ' '.join(t for _, t in bt[q['id']][0])[:3000]))
                tgt = c['id']; tk[ch + '/' + sid] = ch + '/' + tgt
            old_t, old_u = teksty(s); new_t, new_u = bt[tgt]; nk = {k for k, _ in new_t}; ok = {k for k, _ in old_t}; used = set()
            for uk, uh in old_u:
                if tgt != sid or uk not in [k for k, _ in new_u]:
                    c = max(new_u, key=lambda q: sim(bs.plain(uh), bs.plain(q[1])), default=None)
                    if tgt != sid and uk in [k for k, _ in new_u]: tk['%s/%s/%s' % (ch, sid, uk)] = '%s/%s/%s' % (ch, tgt, uk)
                    elif c and sim(bs.plain(uh), bs.plain(c[1])) > .5: tk['%s/%s/%s' % (ch, sid, uk)] = '%s/%s/%s' % (ch, tgt, c[0])
            for k, t in old_t:
                if tgt == sid and k in nk: stat[0] += 1; continue
                pool = [(q, u) for q, u in new_t if q not in ok or tgt != sid]
                pool += [(q, u) for z in bt if z != tgt for q, u in bt[z][0]]
                best = max(((sim(t, u) - (.12 if not q.startswith(tgt + '~') else 0) - (.05 if q in used else 0), q) for q, u in pool), default=(0, None))
                if best[0] >= .5: an.setdefault(ch, {})[k] = best[1]; used.add(best[1]); stat[1] += 1
                else: stat[2] += 1; brak.append('%s: „%s…”' % (ch, t[:70]))
    if prev:
        P = json.load(open(prev, encoding='utf-8')); n = 0
        for ch, m in P.get('a', {}).items():
            if ch not in B: continue
            zywe = {k for s in B[ch]['secs'] for k, _ in teksty(s)[0]}
            for k, v in m.items():
                if k in zywe or k in an.get(ch, {}): continue        # akapit wrócił do dawnego brzmienia albo ma już nową parę
                an.setdefault(ch, {})[k] = an.get(ch, {}).get(v, v); n += 1
        for k, v in P.get('t', {}).items():
            if k not in tk: tk[k] = tk.get(v, v); n += 1
        print('dołączone z poprzedniej mapy:', n)
    json.dump({'a': an, 't': tk}, open(outp, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('akapity bez zmian: %d | przeniesione: %d | bez odpowiednika: %d | klucze „powtórzone”: %d | %d B' % (*stat, len(tk), os.path.getsize(outp)))
    for x in brak[:40]: print('  bez odpowiednika –', x)

if __name__ == '__main__': main(*sys.argv[1:5])
