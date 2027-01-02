#!/usr/bin/env python3
"""Naczyniarum site builder.

  python3 -I tools/build_site.py [--data DIR] [--out DIR] [--template FILE]

Reads   : tools/template.html, tools/fonts.css,
          DATA/bazum_src.md   Bazum questions (header block + "=== id" blocks, see data/bazum_src.md)
                              section flag: "## Heading | s. 51–54 {drzewko}" draws that section's nested list as a tree
                              diagram (node = "name – caption"; **bold** name = group node); see parse_src
          DATA/lacina.json    {worlds:[{id,name,sections:[{id,name,src,items:[{pl,la,en?}]}]}]}
          DATA/wym.json       {secs:[{id,name,lead,pc,decks:[{id,name,la,pg,cards:[{id,t,w,pg,items:[[pl,la,note]]}]}]}]}
          DATA/gfx/*.svg      optional: hero-bazum, hero-lacina, hero-wym, logo
          DATA/notatka/*.md   optional: study notes, one file = one chapter (tab "Notatki"; format: see parse_note)
          DATA/notatka/fig/<id>.svg   optional: figures for "@fig <id> | caption" lines in the notes (contract: see check_fig_svg / data_fig_contract.md)
          DATA/mapa_tetnic.json       data of the interactive app embedded with "@app mapa-tetnic | caption" (see NOTE_APPS / check_mapa);
                                      app code: tools/app_mapa_tetnic.js + .css, injected at /*@@APPJS@@*/ and /*@@APPCSS@@*/
          DATA/en_terms.json  optional: {"<latin, lower-cased, spaces collapsed>": "English" | "~English" (own translation)} for every Latin
                              string in bazum_src.md, wym.json, notatka/*.md and the plate legends/titles. Lookup outside the Łacina tab:
                              question's own `en:` line -> en_terms.json -> match against lacina.json items (`en`) -> Latin stays.
          lacina.json items:  "en": "English" | "~English", "sen": [alternatives accepted when typing]. The English data set mirrors the
                              Latin one 1:1 (same worlds, sections, items, order, Polish names); an item without `en` keeps its Latin there.
Writes  : OUT/index.html, OUT/fonts.css      (default OUT = <project>/site)
Prints a report (counts, Latin terms without English, warnings); exits 2 on any format error.
"""
import argparse, collections, html as htmlmod, json, os, re, shutil, sys, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

NAME = 'Brzuszek'
SUB = 'układ pokarmowy i moczowo-płciowy'
EN_SOURCE = 'FIPAT'          # label for English names in the UI (override: "en_source" in lacina.json)
DEFAULT_VOL = None           # volume label in the "Przeczytaj w Bochenku" box when no @vol applies (JS default: "Anatomia człowieka")

DEFAULT_ORDER = ['m', 't', 'k', 'p', 's', 'w']   # default colour for categories / sections / worlds, in order
PC = ['k', 'm', 'p', 't', 's', 'w']   # colour classes: ochra, ceglasty, oliwka, terakota, szałwia, śliwka
PC_ALIAS = {'ochra': 'k', 'ochre': 'k', 'sand': 'k', 'piasek': 'k', 'ceglasty': 'm', 'brick': 'm', 'carmine': 'm', 'red': 'm',
            'oliwka': 'p', 'olive': 'p', 'terakota': 't', 'terracotta': 't', 'terra': 't', 'szalwia': 's', 'szałwia': 's',
            'sage': 's', 'sliwka': 'w', 'śliwka': 'w', 'plum': 'w'}
ICONS = ['heart', 'artery', 'vein', 'lungs', 'lymph', 'drop', 'photo', 'tooth', 'stomach', 'liver', 'kidney', 'sexes']
GFX_SLOTS = ['hero-zoladek', 'hero-watroba', 'hero-nerka', 'logo']
ID_RE = re.compile(r'^[A-Za-z0-9][A-Za-z0-9_.-]*$')
QKEYS = {'t', 'cat', 'pri', 'read', 'note', 'grp', 'vol', 'en'}


class SrcError(Exception):
    pass


def pcls(v, where):
    v = str(v or '').strip()
    if v.startswith('pc-'):
        v = v[3:]
    v = PC_ALIAS.get(v.lower(), v.lower())
    if v not in PC:
        raise SrcError('unknown colour class "%s" (allowed: %s)%s' % (v, ', '.join(PC), where))
    return v


# ---------------------------------------------------------------------- inline
def inline(s, where=''):
    """**b** -> <b>, *latin* -> <i class="la">; everything else HTML-escaped. \\* = literal star."""
    out, stack, i = [], [], 0
    esc = lambda x: x.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    buf = ''

    def flush():
        nonlocal buf
        out.append(esc(buf))
        buf = ''
    while i < len(s):
        c = s[i]
        if c == '{' and s.startswith('{{', i):               # {{widoczny tekst||ukryty dopisek}} -> niewidoczne „jajko”, odsłaniane dotknięciem
            j = s.find('}}', i + 2)
            if j < 0 or '||' not in s[i + 2:j]:
                raise SrcError('unclosed or malformed {{text||hidden}} in: %s%s' % (s[:80], where))
            vis, hid = s[i + 2:j].split('||', 1)
            flush()
            out.append('<span class="egg" data-egg="%s">%s</span>' % (esc(hid.strip()).replace('"', '&quot;'), inline(vis, where)))
            i = j + 2; continue
        if c == '\\' and i + 1 < len(s) and s[i + 1] == '*':
            buf += '*'; i += 2; continue
        if c != '*':
            buf += c; i += 1; continue
        j = i
        while j < len(s) and s[j] == '*':
            j += 1
        k = j - i
        flush()

        def op(t):
            stack.append(t); out.append('<b>' if t == 'b' else '<i class="la">')

        def cl(t):
            if not stack or stack[-1] != t:
                raise SrcError('overlapping/unbalanced ** or * in: %s%s' % (s[:80], where))
            stack.pop(); out.append('</b>' if t == 'b' else '</i>')
        if k == 1:
            cl('i') if 'i' in stack else op('i')
        elif k == 2:
            cl('b') if 'b' in stack else op('b')
        elif k == 3:
            if stack[-2:] == ['b', 'i']:
                cl('i'); cl('b')
            elif not stack:
                op('b'); op('i')
            else:
                raise SrcError('unbalanced *** in: %s%s' % (s[:80], where))
        else:
            raise SrcError('too many * in a row: %s%s' % (s[:80], where))
        i = j
    flush()
    if stack:
        raise SrcError('unclosed %s in: %s%s' % ('**' if stack[-1] == 'b' else '*', s[:80], where))
    return ''.join(out)


def plain(h):
    return htmlmod.unescape(re.sub(r'<[^>]+>', '', h))


def iter_html(q):
    """answer html fragments in rendered (document) order: heading, item, its children…, then note."""
    def walk(it):
        if isinstance(it, str):
            yield it
        else:
            yield it[0]
            for c in (it[1] or []):
                yield from walk(c)
    for s in q['a']:
        yield s['h']
        for it in s['li']:
            yield from walk(it)
    if q.get('note'):
        yield q['note']


def la_terms(q):
    return [plain(m) for h in iter_html(q) for m in re.findall(r'<i class="la">(.*?)</i>', h)]


def answer_chars(q):
    def walk(it):
        if isinstance(it, str):
            return len(plain(it))
        return len(plain(it[0])) + sum(walk(c) for c in (it[1] or []))
    return sum(len(plain(s['h'])) + sum(walk(it) for it in s['li']) for s in q['a'])


# ------------------------------------------------------------- bazum_src.md
class Node:
    def __init__(self, html, ordered, indent):
        self.html, self.ordered, self.indent, self.kids = html, ordered, indent, []


def node_json(n):
    if not n.kids:
        return n.html
    k = n.kids[0].ordered
    if any(c.ordered != k for c in n.kids):
        raise SrcError('mixed numbered and "-" children under: %s' % plain(n.html)[:60])
    r = [n.html, [node_json(c) for c in n.kids]]
    if k:
        r.append(1)
    return r


def parse_src(text):
    """-> (header, questions). header = {'cats': [(id,name,cls,line)], 'vol': [(ids,label,line)], 'sort': 'pri'|'file'}"""
    hdr = {'cats': [], 'vol': [], 'sort': 'pri', 'sys': []}
    qs, cur, sec, stack, last = [], None, None, [], None
    for ln, raw in enumerate(text.split('\n'), 1):
        line = raw.rstrip().expandtabs(3)
        where = ' [line %d%s]' % (ln, ', ' + cur['id'] if cur else '')
        m = re.match(r'^===\s*(\S+)\s*$', line)
        if m:
            if not ID_RE.match(m.group(1)):
                raise SrcError('bad question id "%s" (letters, digits, - _ . only)%s' % (m.group(1), where))
            cur = {'id': m.group(1), 'secs': [], 'read': None, 'en': [], 'line': ln}
            qs.append(cur); sec = None; stack = []; last = None
            continue
        if not line.strip():
            continue
        if re.match(r'^#(?!#)', line):
            continue
        if line.startswith('@'):
            if cur is not None:
                raise SrcError('@-lines are only allowed in the header, before the first "==="' + where)
            m = re.match(r'^@(cat|vol|sort|sys)\s+(.*)$', line)
            if not m:
                raise SrcError('unknown header line (expected @cat, @vol, @sys or @sort)' + where)
            kind, val = m.group(1), m.group(2).strip()
            parts = [x.strip() for x in val.split('|')]
            if kind == 'cat':
                if len(parts) not in (2, 3) or not parts[0] or not parts[1]:
                    raise SrcError('@cat needs "id | name | colour-class"' + where)
                if not ID_RE.match(parts[0]):
                    raise SrcError('bad category id "%s"' % parts[0] + where)
                hdr['cats'].append((parts[0], parts[1], parts[2] if len(parts) == 3 else '', ln))
            elif kind == 'sys':
                # @sys id | Nazwa układu | cat-id, cat-id…  – osobna zakładka Bazum dla każdego układu
                if len(parts) != 3 or not parts[0] or not parts[1] or not parts[2]:
                    raise SrcError('@sys needs "id | name | cat-id[, cat-id…]"' + where)
                if not ID_RE.match(parts[0]):
                    raise SrcError('bad system id "%s"' % parts[0] + where)
                hdr['sys'].append((parts[0], parts[1], [x for x in re.split(r'[,\s]+', parts[2]) if x], ln))
            elif kind == 'vol':
                if len(parts) != 2 or not parts[0] or not parts[1]:
                    raise SrcError('@vol needs "cat-id[, cat-id…] | label" (or "* | label" for all)' + where)
                hdr['vol'].append(([x for x in re.split(r'[,\s]+', parts[0]) if x], parts[1], ln))
            else:
                if val not in ('pri', 'file'):
                    raise SrcError('@sort must be "pri" or "file"' + where)
                hdr['sort'] = val
            continue
        if cur is None:
            raise SrcError('text before the first "=== id" block: "%s"%s' % (line.strip()[:50], where))
        if line.startswith('###'):
            raise SrcError('unsupported heading level' + where)
        m = re.match(r'^##\s*(.*)$', line)
        if m:
            head, page = m.group(1).strip(), ''
            # Opt-in section flag "{drzewko}" at the very end of the heading line (after the page spec, if any):
            #   ## Podział mięśni krtani – drzewko | s. 51–54 {drzewko}
            # The section's nested "-" list is then drawn as a tree DIAGRAM (boxes + connector lines, renderer bzTree in
            # template.html) instead of a bulleted list; JSON section gets "tr": 1 and "ol": 0 (no points-count chip).
            # Each item = one node; the text before the first " – " is the node's name, the rest its caption. Depth 0 = root,
            # depth 1 = main branches (styled by depth); a node whose name is bold (**…**) is drawn as a functional group;
            # other nodes are drawn as plain boxes (smaller when their parent is a plain box, i.e. parts of a muscle).
            # Latin (*…*) stays an ordinary <i class="la"> in the item stream, so English mode / BZE positions are unchanged.
            tree = False
            fm = re.match(r'^(.*?)\s*\{drzewko\}$', head)
            if fm:
                head, tree = fm.group(1).strip(), True
            elif re.search(r'\{[^{}]*\}\s*$', head):
                raise SrcError('unknown section flag in heading "%s" (only {drzewko})%s' % (head, where))
            if '|' in head:
                hm = re.match(r'^(.*?)\s*\|\s*(?:s\.?\s*)?([0-9][0-9–—\-, ]*?)\s*$', head)
                if not hm:
                    raise SrcError('cannot parse page spec in heading "%s"%s' % (head, where))
                head, page = hm.group(1).strip(), hm.group(2).strip()
            sec = {'h': inline(head, where), 's': page, 'top': []}
            if tree:
                sec['tree'] = True
            cur['secs'].append(sec); stack = []; last = None
            continue
        m = re.match(r'^([a-z]+):\s?(.*)$', line)
        if m and m.group(1) in QKEYS:
            k, val = m.group(1), m.group(2).strip()
            if k in cur and k not in ('read', 'en') and cur.get(k) is not None:
                raise SrcError('duplicate key "%s"%s' % (k, where))
            if k == 'pri':
                if not re.fullmatch(r'[0-3]', val):
                    raise SrcError('pri must be 0-3' + where)
                cur['pri'] = int(val)
            elif k == 'read':
                if not val:
                    raise SrcError('empty read:' + where)
                pg, _, desc = val.partition('|')
                if not re.match(r'^[0-9]', pg.strip()):
                    raise SrcError('read: must start with a page number ("read: 413–415 | description")' + where)
                cur['read'] = (cur['read'] or []) + [[pg.strip(), inline(desc.strip(), where)]]
            elif k == 'en':
                lat, eq, eng = val.partition('=')
                if not eq or not lat.strip() or not eng.strip():
                    raise SrcError('en: needs "latin = English" (or "latin = -" to keep Latin)' + where)
                cur['en'].append((lat.strip(), eng.strip(), ln))
            elif k == 'note':
                cur['note'] = inline(val, where) if val else ''
            elif k == 'cat':
                cur['cat'] = val
            else:
                cur[k] = val
            last = ('key', k)
            continue
        m = re.match(r'^(\s*)(?:(\d+)[.)]|-)\s+(\S.*)$', line)
        if m:
            if sec is None:
                sec = {'h': '', 's': '', 'top': []}; cur['secs'].append(sec)
            ind = len(m.group(1))
            n = Node(inline(m.group(3).strip(), where), m.group(2) is not None, ind)
            while stack and stack[-1].indent >= ind:
                stack.pop()
            (stack[-1].kids if stack else sec['top']).append(n)
            stack.append(n); last = ('item', n)
            continue
        if re.match(r'^\s*(?:\d+[.)]|-)\s*$', line):
            raise SrcError('empty list item' + where)
        if last and last[0] == 'item':
            last[1].html += ' ' + inline(line.strip(), where)
        elif last and last[0] == 'key' and last[1] == 'note':
            cur['note'] = (cur.get('note') or '') + ' ' + inline(line.strip(), where)
        else:
            raise SrcError('unrecognised line: "%s"%s' % (line.strip()[:60], where))
    return hdr, qs


# ----------------------------------------------------------------- dictionary
ABBR = {'m.': 'musculus', 'mm.': 'musculi', 'n.': 'nervus', 'nn.': 'nervi', 'a.': 'arteria', 'aa.': 'arteriae',
        'v.': 'vena', 'vv.': 'venae', 'lig.': 'ligamentum', 'ligg.': 'ligamenta', 'proc.': 'processus',
        'art.': 'articulatio', 'r.': 'ramus', 'rr.': 'rami', 'gl.': 'glandula', 'ggl.': 'ganglion'}


def nl(s):
    """normalisation key for Latin terms (same rules as bz_build.py, plus r./rr./gl./ggl.)"""
    s = htmlmod.unescape(s)
    s = unicodedata.normalize('NFC', s).replace(' ', ' ').lower()
    s = re.sub(r'\s*([(),;/])\s*', r' \1 ', s)
    toks = [ABBR.get(t, t) for t in s.split()]
    return ' '.join(toks).replace(' ,', ',').strip(' .,;')


def tk(s):
    """key of en_terms.json / ENM: unescaped, NFC, lower-cased, whitespace collapsed (abbreviations kept)"""
    s = unicodedata.normalize('NFC', htmlmod.unescape(s)).replace('\u00a0', ' ').lower()
    return re.sub(r'\s+', ' ', s).strip()


class En:
    """English lookup for a Latin string outside the Łacina tab: en_terms.json (exact key, then abbreviation-expanded key,
    then without trailing punctuation) -> lacina.json `en` items -> None (Latin stays). Records what is missing, per source."""

    def __init__(self, terms, D):
        self.t, self.n, self.D = {}, {}, D
        for k, v in terms.items():
            self.t[k] = v
            self.n.setdefault(nl(k), v)
        self.miss = collections.OrderedDict()
        self.hit = collections.Counter()

    def get(self, s):
        k = tk(s)
        if not k:
            return None
        for kk in (k, k.strip(' .,;:')):
            if kk in self.t:
                return self.t[kk]
        n = nl(s)
        if n in self.n:
            return self.n[n]
        if n in self.D:
            return self.D[n]
        return None

    def need(self, s, src):
        """get(), recording a miss under source `src`"""
        v = self.get(s)
        if v is None:
            self.miss.setdefault(src, collections.OrderedDict())[tk(s)] = 1
        else:
            self.hit[src] += 1
        return v


def load_en_terms(path, warn):
    if not os.path.isfile(path):
        return {}, 'absent'
    raw = load_json(path, 'en_terms.json')
    if not isinstance(raw, dict):
        raise SrcError('en_terms.json: top level must be a flat object {"latin": "English"}')
    out = {}
    for k, v in raw.items():
        if not isinstance(v, str):
            warn.append('en_terms.json: value of "%s" is not a string (ignored)' % k)
            continue
        v = re.sub(r'\s+', ' ', v).strip()
        if not v or v in ('-', '~'):
            continue
        kk = tk(k)
        if kk in out and out[kk].lstrip('~') != v.lstrip('~'):
            warn.append('en_terms.json: key "%s" appears twice (after normalisation) with different English: "%s" / "%s" (first kept)' % (kk, out[kk], v))
            continue
        out.setdefault(kk, v)
    return out, 'ok'


def build_dict(lac, warn):
    """latin -> english from lacina.json `en` fields. -> (D: nl(la) -> english, conflicts)"""
    cand = collections.defaultdict(list)
    for w in lac['worlds']:
        for s in w['sections']:
            for it in s['items']:
                if it.get('en'):
                    cand[nl(it['la'])].append(it['en'])
    D, conflicts = {}, {}
    for k, vs in cand.items():
        cnt = collections.Counter(v.lstrip('~') for v in vs)
        if len(cnt) > 1:
            conflicts[k] = dict(cnt)
        best = cnt.most_common(1)[0][0]
        D[k] = best if best in vs else '~' + best      # prefer the spelling actually used (with ~ if only used that way)
    return D, conflicts


# ------------------------------------------------------------------- lacina.json
def load_json(path, what):
    try:
        with open(path, encoding='utf8') as f:
            return json.load(f)
    except FileNotFoundError:
        raise SrcError('%s not found: %s' % (what, path))
    except ValueError as e:
        raise SrcError('%s is not valid JSON: %s' % (what, e))


def need_str(o, k, where, opt=False):
    v = o.get(k)
    if v is None and opt:
        return None
    if not isinstance(v, str) or not v.strip():
        if opt and v in (None, ''):
            return None
        raise SrcError('%s: "%s" must be a non-empty string' % (where, k))
    return v.strip()


def str_list(o, k, where):
    v = o.get(k)
    if v is None:
        return None
    if not isinstance(v, list) or not all(isinstance(x, str) and x.strip() for x in v):
        raise SrcError('%s: "%s" must be a list of non-empty strings' % (where, k))
    return [x.strip() for x in v]


def check_lacina(lac, warn):
    if not isinstance(lac, dict) or not isinstance(lac.get('worlds'), list):
        raise SrcError('lacina.json: top level must be {"worlds": [...]}')
    wids, sids = set(), set()
    for wi, w in enumerate(lac['worlds']):
        wh = 'lacina.json world #%d' % (wi + 1)
        need_str(w, 'id', wh); wh = 'lacina.json world "%s"' % w['id']
        if not ID_RE.match(w['id']):
            raise SrcError('%s: bad id' % wh)
        if w['id'] in wids:
            raise SrcError('%s: duplicate world id' % wh)
        wids.add(w['id'])
        need_str(w, 'name', wh)
        if w.get('icon') is not None and w['icon'] not in ICONS:
            raise SrcError('%s: unknown icon "%s" (allowed: %s)' % (wh, w['icon'], ', '.join(ICONS)))
        if w.get('color') is not None:
            w['color'] = pcls(w['color'], ' in ' + wh)
        if not isinstance(w.get('sections'), list):
            raise SrcError('%s: "sections" must be a list' % wh)
        for si, s in enumerate(w['sections']):
            sh = '%s, section #%d' % (wh, si + 1)
            need_str(s, 'id', sh); sh = '%s, section "%s"' % (wh, s['id'])
            if not ID_RE.match(s['id']):
                raise SrcError('%s: bad id' % sh)
            if s['id'] in sids:
                raise SrcError('%s: duplicate section id (section ids must be unique in the whole file)' % sh)
            sids.add(s['id'])
            need_str(s, 'name', sh)
            if s.get('src'):
                if not isinstance(s['src'], str):
                    raise SrcError('%s: src must be a string' % sh)
                if re.match(r'^\d', s['src'].strip()):
                    s['src'] = 's. ' + s['src'].strip()
            if not isinstance(s.get('items'), list):
                raise SrcError('%s: "items" must be a list' % sh)
            seen = set()
            for ii, it in enumerate(s['items']):
                ih = '%s, item #%d' % (sh, ii + 1)
                if not isinstance(it, dict):
                    raise SrcError('%s: must be an object {pl,la,en?}' % ih)
                for k in ('pl', 'la'):
                    need_str(it, k, ih)
                    it[k] = re.sub(r'\s+', ' ', it[k]).strip()
                if it.get('en') is not None:
                    if not isinstance(it['en'], str):
                        raise SrcError('%s: en must be a string' % ih)
                    it['en'] = re.sub(r'\s+', ' ', it['en']).strip()
                for k in ('spl', 'sla', 'sen'):
                    str_list(it, k, ih)
                key = (it['pl'], it['la'])
                if key in seen:
                    warn.append('%s: duplicate item "%s | %s"' % (sh, it['pl'], it['la']))
                seen.add(key)
            if not s['items']:
                warn.append('%s: no items (shown as "wkrótce")' % sh)
    return lac


def make_datasets(lac):
    """-> (DATASETS, has_en, items_without_en)

    The English set is a 1:1 mirror of the Latin one: same worlds, sections, items, order, Polish names and counts.
    Only the foreign-language side differs (Latin from Bochenek vs `en`, FIPAT). An item without `en` stays in the English
    set showing its Latin (flag nen:1) and is listed in the build report. k = the item key of the Latin set (pl|la), so
    English progress is keyed like the Latin one and survives later edits of the English wording."""
    boch, fipat, has_en, noen = [], [], False, []
    for w in lac['worlds']:
        for s in w['sections']:
            for it in s['items']:
                if it.get('en'):
                    has_en = True
    for w in lac['worlds']:
        meta = {k: w[k] for k in ('id', 'name', 'icon', 'color', 'h', 'lead', 'vol') if w.get(k)}
        bs, fs = [], []
        for s in w['sections']:
            sm = {'id': s['id'], 'name': s['name'], 'src': s.get('src', '')}
            if s.get('note'):
                sm['note'] = s['note']
            bi, fi = [], []
            for it in s['items']:
                o = {'pl': it['pl'], 'la': it['la']}
                if it.get('m'):
                    o['m'] = 1
                if it.get('spl'):
                    o['spl'] = it['spl']
                if it.get('sla'):
                    o['sla'] = it['sla']
                bi.append(o)
                if has_en:
                    en = it.get('en') or ''
                    e = {'pl': it['pl'], 'la': en.lstrip('~').strip() or it['la'], 'k': it['pl'] + '|' + it['la']}
                    if not en:
                        e['nen'] = 1
                        noen.append((s['id'], it['pl'], it['la']))
                    elif en.startswith('~'):
                        e['own'] = 1
                    if it.get('m'):
                        e['m'] = 1
                    if it.get('spl'):
                        e['spl'] = it['spl']
                    if it.get('sen'):
                        e['sla'] = [x.lstrip('~').strip() for x in it['sen']]
                    fi.append(e)
            bs.append(dict(sm, items=bi))
            fs.append(dict(sm, items=fi))
        boch.append(dict(meta, sections=bs))
        fipat.append(dict(meta, sections=fs))
    return {'boch': boch, 'fipat': fipat if has_en else []}, has_en, noen


# ---------------------------------------------------------------------- wym.json
def check_wym(wy, warn, EN, has_en):
    if not isinstance(wy, dict) or not isinstance(wy.get('secs'), list):
        raise SrcError('wym.json: top level must be {"secs": [...]}')
    ids, secids, deckids = set(), set(), set()
    WE, WDE = {}, {}
    sec_out = []
    for si, s in enumerate(wy['secs']):
        sh = 'wym.json section #%d' % (si + 1)
        need_str(s, 'id', sh); sh = 'wym.json section "%s"' % s['id']
        if s['id'] in secids:
            raise SrcError('%s: duplicate id' % sh)
        secids.add(s['id'])
        need_str(s, 'name', sh)
        so = {'id': s['id'], 'name': s['name'], 'pc': pcls(s.get('pc') or DEFAULT_ORDER[si % len(DEFAULT_ORDER)], ' in ' + sh)}
        if s.get('lead'):
            so['lead'] = str(s['lead'])
        so['decks'] = []
        if not isinstance(s.get('decks'), list):
            raise SrcError('%s: "decks" must be a list' % sh)
        for di, d in enumerate(s['decks']):
            dh = '%s, deck #%d' % (sh, di + 1)
            need_str(d, 'id', dh); dh = '%s, deck "%s"' % (sh, d['id'])
            if d['id'] in deckids:
                raise SrcError('%s: duplicate deck id' % dh)
            deckids.add(d['id'])
            need_str(d, 'name', dh)
            do = {'id': d['id'], 'name': d['name']}
            if d.get('la'):
                do['la'] = d['la']
                if has_en:
                    v = EN.need(d['la'], 'wym.json (deck names)')
                    if v:
                        WDE[d['id']] = v
            if d.get('pg'):
                do['pg'] = str(d['pg']).strip()
            do['cards'] = []
            if not isinstance(d.get('cards'), list):
                raise SrcError('%s: "cards" must be a list' % dh)
            for ci, c in enumerate(d['cards']):
                ch = '%s, card #%d' % (dh, ci + 1)
                need_str(c, 'id', ch); ch = '%s, card "%s"' % (dh, c['id'])
                if c['id'] in ids:
                    raise SrcError('%s: duplicate card id (card ids must be unique in the whole file)' % ch)
                ids.add(c['id'])
                need_str(c, 't', ch); need_str(c, 'w', ch)
                items = c.get('items')
                if not isinstance(items, list) or not items:
                    raise SrcError('%s: "items" must be a non-empty list of [pl, la, note]' % ch)
                norm = []
                for ii, it in enumerate(items):
                    if isinstance(it, dict):
                        it = [it.get('pl'), it.get('la', ''), it.get('note', '')]
                    if not isinstance(it, list) or not 1 <= len(it) <= 3 or not isinstance(it[0], str) or not it[0].strip():
                        raise SrcError('%s: item #%d must be [pl, la, note?] with a non-empty pl' % (ch, ii + 1))
                    it = [str(x or '').strip() for x in it] + [''] * (3 - len(it))
                    norm.append(it)
                co = {'id': c['id'], 't': c['t'], 'w': c['w']}
                if c.get('pg'):
                    co['pg'] = str(c['pg']).strip()
                if c.get('g'):
                    co['g'] = str(c['g'])
                co['items'] = norm
                if c.get('note'):
                    co['note'] = str(c['note'])
                co['n'] = len(norm)
                do['cards'].append(co)
                if has_en:
                    # '' = no Latin on this line; a missing English name keeps the Latin
                    WE[c['id']] = [(EN.need(x[1], 'wym.json (items)') or x[1]) if x[1] else '' for x in norm]
            if not do['cards']:
                warn.append('%s: no cards' % dh)
            so['decks'].append(do)
        sec_out.append(so)
    return {'secs': sec_out}, {'WE': WE, 'WDE': WDE, 'WN': {}}


# ------------------------------------------------------------------------- gfx
def load_gfx(gdir, warn):
    out = {}
    if not os.path.isdir(gdir):
        return out
    for fn in sorted(os.listdir(gdir)):
        name, ext = os.path.splitext(fn)
        if ext.lower() != '.svg':
            continue
        if name not in GFX_SLOTS:
            warn.append('gfx/%s: not a known slot (%s), ignored' % (fn, ', '.join(GFX_SLOTS)))
            continue
        svg = open(os.path.join(gdir, fn), encoding='utf8').read()
        svg = re.sub(r'<\?xml.*?\?>', '', svg, flags=re.S)
        svg = re.sub(r'<!DOCTYPE.*?>', '', svg, flags=re.S | re.I)
        svg = re.sub(r'<!--.*?-->', '', svg, flags=re.S).strip()
        if not svg.lower().startswith('<svg'):
            raise SrcError('gfx/%s: must start with <svg' % fn)
        if re.search(r'<script|<foreignObject|\son[a-z]+\s*=|javascript:', svg, re.I):
            raise SrcError('gfx/%s: scripts / event handlers / foreignObject are not allowed' % fn)
        svg = re.sub(r'^<svg\b', '<svg focusable="false" aria-hidden="true"', svg, count=1, flags=re.I)
        out[name] = svg
        ids = re.findall(r'\bid="([^"]+)"', svg)
        if ids:
            warn.append('gfx/%s: has ids (%s); keep them unique across the SVG files' % (fn, ', '.join(ids[:4])))
    return out


# ------------------------------------------------------------------ bazum build
def build_bazum(src_text, EN, has_en, warn):
    hdr, sq = parse_src(src_text)
    cats, cat_ids = [], {}
    for cid, name, cls, ln in hdr['cats']:
        if cid in cat_ids:
            raise SrcError('duplicate @cat id "%s" [line %d]' % (cid, ln))
        pc = pcls(cls, ' [line %d]' % ln) if cls else DEFAULT_ORDER[len(cats) % len(DEFAULT_ORDER)]
        cat_ids[cid] = len(cats)
        cats.append({'id': cid, 'name': name, 'pc': pc})
    for ids, label, ln in hdr['vol']:
        for i in ids:
            if i == '*':
                for c in cats:
                    c.setdefault('vol', label)
            elif i not in cat_ids:
                raise SrcError('@vol: unknown category "%s" [line %d]' % (i, ln))
    for ids, label, ln in hdr['vol']:          # specific entries override '*'
        for i in ids:
            if i != '*':
                cats[cat_ids[i]]['vol'] = label
    if sq and not cats:
        raise SrcError('no @cat lines in the header of bazum_src.md')
    systems, sys_of = [], {}
    for sid, name, ids, ln in hdr['sys']:
        if any(x['id'] == sid for x in systems):
            raise SrcError('duplicate @sys id "%s" [line %d]' % (sid, ln))
        for i in ids:
            if i not in cat_ids:
                raise SrcError('@sys: unknown category "%s" [line %d]' % (i, ln))
            if i in sys_of:
                raise SrcError('@sys: category "%s" already in system "%s" [line %d]' % (i, sys_of[i], ln))
            sys_of[i] = sid
        systems.append({'id': sid, 'name': name})
    if systems:
        lost = [c['id'] for c in cats if c['id'] not in sys_of]
        if lost:
            raise SrcError('@sys: categories without a system: %s' % ', '.join(lost))
        for c in cats:
            c['sys'] = sys_of[c['id']]
    seen, new = set(), []
    for s in sq:
        w = ' [%s, line %d]' % (s['id'], s['line'])
        if s['id'] in seen:
            raise SrcError('duplicate question id %s' % s['id'])
        seen.add(s['id'])
        if not s.get('t'):
            raise SrcError('missing t:' + w)
        if not s.get('cat'):
            raise SrcError('missing cat:' + w)
        if s['cat'] not in cat_ids:
            raise SrcError('unknown cat "%s" (declare it with @cat)%s' % (s['cat'], w))
        q = {'id': s['id'], 'cat': s['cat'], 'pri': s.get('pri', 1), 't': s['t']}
        if s.get('grp'):
            q['grp'] = s['grp']
        q['read'] = s['read'] or []
        q['pc'] = cats[cat_ids[s['cat']]]['pc']
        if s.get('vol'):
            q['vol'] = s['vol']
        q['a'] = []
        for sc in s['secs']:
            ols = {n.ordered for n in sc['top']}
            if len(ols) > 1:
                raise SrcError('section "%s": mixed numbered and "-" items at top level%s' % (plain(sc['h'])[:50], w))
            if sc.get('tree'):         # {drzewko}: drawn as a diagram; never numbered, no points chip
                q['a'].append({'h': sc['h'], 's': sc['s'], 'ol': 0, 'tr': 1, 'li': [node_json(n) for n in sc['top']]})
            else:
                q['a'].append({'h': sc['h'], 's': sc['s'], 'ol': 1 if ols == {True} else 0, 'li': [node_json(n) for n in sc['top']]})
            if not sc['top']:
                warn.append('%s: section "%s" has no items' % (s['id'], plain(sc['h'])[:40]))
        if not q['a']:
            warn.append('%s: no answer sections' % s['id'])
        if s.get('note'):
            q['note'] = s['note']
        if not q['read']:
            warn.append('%s: no read: pages (the "Przeczytaj w Bochenku" box is omitted)' % s['id'])
        q['_en'] = s['en']
        new.append(q)
    # order: category order, then (default) pri desc, ties keep file order
    for i, q in enumerate(new):
        q['_i'] = i
    new.sort(key=lambda q: (cat_ids[q['cat']], -q['pri'] if hdr['sort'] == 'pri' else 0, q['_i']))
    for c in cats:
        if not any(q['cat'] == c['id'] for q in new):
            warn.append('category "%s" has no questions (not shown)' % c['id'])
    # BZE
    BZE, missing, overrides, conflicts_used = {}, {}, [], collections.OrderedDict()
    if has_en:
        for q in new:
            ov = {}
            for lat, eng, ln in q['_en']:
                m = re.match(r'^(.*?)\s*#(\d+)$', lat)
                key, occ = (nl(m.group(1)), int(m.group(2))) if m else (nl(lat), None)
                if (key, occ) in ov:
                    raise SrcError('duplicate en: for "%s" [%s, line %d]' % (lat, q['id'], ln))
                ov[(key, occ)] = [None if eng == '-' else eng, False, lat]
            cnt, out = collections.Counter(), []
            for t in la_terms(q):
                key = nl(t)
                cnt[key] += 1
                o = ov.get((key, cnt[key])) or ov.get((key, None))
                if o:
                    o[1] = True
                    out.append(o[0])
                    overrides.append((q['id'], t, o[0]))
                else:
                    out.append(EN.get(t))
            for o in ov.values():
                if not o[1]:
                    raise SrcError('en: override for "%s" never matched a Latin term in %s' % (o[2], q['id']))
            BZE[q['id']] = out
            miss = [t for t, e in zip(la_terms(q), out) if e is None]
            if miss:
                missing[q['id']] = miss
    else:
        n_en = sum(len(q['_en']) for q in new)
        if n_en:
            warn.append('%d "en:" lines ignored (no English in lacina.json)' % n_en)
    for q in new:
        q.pop('_en'); q.pop('_i')
    order = ['id', 'cat', 'pri', 'grp', 't', 'vol', 'read', 'a', 'pc', 'note']
    new = [{k: q[k] for k in order if k in q} for q in new]
    out = {'cats': cats, 'q': new}
    if systems:
        out['sys'] = systems
    return out, BZE, missing, overrides, hdr['sort']


# ----------------------------------------------------------------- notatka/*.md
NOTE_CUE_MAX = 64            # a "cue" longer than this is a sentence, not a term: no cue styling
NOTE_IGNORED = ('@baza', '@sedno')   # tolerated and ignored (also "? question :: answer" lines)
NOTE_ORDER = {'serce': 1, 'naczynia': 2}   # default chapter order (by file name); others follow alphabetically; "@order N" overrides
FIG_W = 380                  # figure contract: viewBox="0 0 380 H"
FIG_MIN_FS = 11
FIG_ID_RE = re.compile(r'^[A-Za-z0-9][A-Za-z0-9_-]*$')
FIG_CSS_VARS = ('--fig-art', '--fig-ven', '--fig-mix', '--fig-oth', '--fig-soft', '--fig-soft2', '--fig-soft3', '--fig-soft4', '--fig-musc', '--fig-bone', '--fig-grn', '--fig-yel', '--fig-teal', '--fig-hi', '--fig-bg')
# interactive apps embedded in the notes with "@app <id> | caption": data file (in DATA), code (next to this script), validator name
NOTE_APPS = {'mapa-tetnic': {'data': 'mapa_tetnic.json', 'js': 'app_mapa_tetnic.js', 'css': 'app_mapa_tetnic.css', 'check': 'check_mapa'}}


def slug(s):
    s = unicodedata.normalize('NFD', s.lower().replace('ł', 'l'))
    s = ''.join(c for c in s if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def note_inline(s, where):
    """inline() + "[w skanie: old name]" -> small muted tag."""
    h = inline(s, where)
    return re.sub(r'\[w skanie:\s*(.+?)\]', r'<span class="old">w skanie: \1</span>', h)


def note_split(raw):
    """Split a bullet at the first " – " (outside [...] and outside *latin*) into (cue, answer); bold that spans the
    dash is closed and reopened. -> (None, raw) when there is no such dash."""
    i, bold, ital, depth = 0, False, False, 0
    while i < len(raw):
        c = raw[i]
        if c == '\\' and raw[i + 1:i + 2] == '*':
            i += 2; continue
        if c == '*':
            j = i
            while j < len(raw) and raw[j] == '*':
                j += 1
            k = j - i
            if k in (1, 3):
                ital = not ital
            if k in (2, 3):
                bold = not bold
            i = j; continue
        if c == '[':
            depth += 1
        elif c == ']' and depth:
            depth -= 1
        elif depth == 0 and not ital and raw.startswith(' – ', i):
            cue, ans = raw[:i].rstrip(), raw[i + 3:].lstrip()
            if cue and ans:
                return (cue + '**', '**' + ans) if bold else (cue, ans)
        i += 1
    return None, raw


def note_html(raw, has_kids, where):
    """bullet text -> html; the cue (text before the first " – ", or a whole bullet that only heads a nested list)
    is wrapped in <span class="cu">."""
    cue, ans = note_split(raw)
    if cue is not None:
        ch = note_inline(cue, where)
        if len(plain(ch)) <= NOTE_CUE_MAX:
            return '<span class="cu">%s</span> – %s' % (ch, note_inline(ans, where))
        return note_inline(raw, where)
    h = note_inline(raw, where)
    if has_kids and len(plain(h)) <= NOTE_CUE_MAX:
        return '<span class="cu">%s</span>' % h
    return h


def parse_note(text, cid, fname, warn):
    """One chapter of the "Notatki" tab.

      # Title – subtitle                       exactly one, first content line
      @vol Source line                          optional, before the first ##
      @order N                                  optional, before the first ##: position of the chapter in the list (default: serce, naczynia, rest A-Z)
      @fig <id> | Caption                       anywhere inside a ## / ###: figure notes/fig/<id>.svg with the caption (see load_notes)
      @app <id> | Caption                       anywhere inside a ## / ###: card that opens an interactive app (ids: NOTE_APPS), once per app
      ## Subsection (s. 141–144)                page range optional
      ### Sub-part (s. 135–138)                 optional
      - ! core bullet / - plain / - ~ detail    priority is only a visual hierarchy; all bullets are always shown
        - nested bullet (2 spaces per level)    inherits the parent's priority; may carry its own ~
      **bold**, *latin*, [w skanie: old name]   inline; text before the first " – " of a bullet is its cue
      @baza …, @sedno …, ? question :: answer   tolerated and ignored
      plain text line                           PARAGRAPH (inside a ## / ###): consecutive lines (no blank line between) join with a space,
                                                a blank line ends it; a line indented 2+ spaces right after a paragraph / callout line
                                                continues it. Same inline markup as bullets; no cue splitting at " – ".
      >! text   >? text   >> text               CALLOUT: ">!" = "Zapamiętaj" (kind k), ">?" = "Dlaczego tak?" (w), ">>" = "W skrócie" (s).
      >! [Klinicznie] text                      optional custom label in [...] right after the marker ("[w skanie: …]" is not a label).
                                                Following lines starting with "> " or indented 2+ spaces continue it (joined with a space).
      | a | b | c |                             TABLE: consecutive lines starting with "|" (leading and trailing pipe required, cells trimmed);
      | --- | :-: | --- |                      first row = header; an optional markdown separator row (dashes / colons / pipes / spaces) is
      | x | y | z |                             skipped; every row needs as many cells as the header; 2-5 columns. Cells: inline markup.
      A heading, @-line, bullet, callout, table or paragraph ends the previous bullet list (nesting restarts).

    -> {'id','t','sub','vol','order','secs':[{'id','t','s','b':[ {'h','s'} | {'f','c'} | {'app','c'} | {'p'} | {'bx','lb','p'} | {'tb'} | html | [html, kids|0, lvl] ]}]}
       lvl 1 = core, 2 = detail; {'p': html} paragraph; {'bx': 'k'|'w'|'s', 'lb': label html, 'p': html} callout; {'tb': [[cell html, …], …]} table (row 0 = header).
    Raises SrcError (with file name and line number) on malformed input."""
    ch = {'id': cid, 't': None, 'sub': '', 'vol': '', 'order': None, 'secs': []}
    sec, stack, last, ids, ignored = None, [], None, set(), 0
    stats = {'core': 0, 'std': 0, 'det': 0, 'nested': 0, 'deep': 0, 'para': 0, 'box': 0, 'table': 0}
    cur, tbl = None, None            # open paragraph / callout node (continued by the next lines); open table node
    BOXES = {'!': ('k', 'Zapamiętaj'), '?': ('w', 'Dlaczego tak?'), '>': ('s', 'W skrócie')}
    PG = re.compile(r'\s*\(\s*(?:s|str)\.\s*([0-9][0-9–—\-,; i]*?)\s*\)')

    def head(val, where):
        m = PG.search(val)                                   # "(s. 141–144)", usually at the end of the heading
        title, pg = (val[:m.start()] + val[m.end():], re.sub(r'\s*[-—–]\s*', '–', m.group(1))) if m else (val, '')
        if not title.strip():
            raise SrcError('empty heading' + where)
        return title.strip(), pg

    for ln, raw in enumerate(text.split('\n'), 1):
        line = raw.rstrip().expandtabs(2).replace('﻿', '')
        where = ' [%s, line %d]' % (fname, ln)
        if not line.strip():
            cur, tbl = None, None
            continue
        if line.startswith('|'):
            if sec is None:
                raise SrcError('table before the first "## " subsection' + where)
            if not line.rstrip().endswith('|') or len(line.strip()) < 2:
                raise SrcError('table row needs a leading and a trailing "|": "%s"%s' % (line.strip()[:50], where))
            cells = [c.strip() for c in line.strip()[1:-1].split('|')]
            if tbl is None:
                if not 2 <= len(cells) <= 5:
                    raise SrcError('table needs 2-5 columns (this header has %d)%s' % (len(cells), where))
                tbl = {'tb': [], '_n': len(cells)}
                sec['b'].append(tbl)
                stats['table'] += 1
            elif len(tbl['tb']) == 1 and not tbl.get('_sep') and re.match(r'^[\s|:\-]+$', line) and '-' in line:
                tbl['_sep'] = 1
                continue                                   # markdown separator row
            if len(cells) != tbl['_n']:
                raise SrcError('table row has %d cells, the header has %d%s' % (len(cells), tbl['_n'], where))
            tbl['tb'].append([note_inline(c, where) for c in cells])
            stack, last, cur = [], None, None
            continue
        tbl = None
        if line.startswith('#'):
            m = re.match(r'^(#{1,6})\s+(.*)$', line)
            if not m:
                raise SrcError('heading needs a space after the #: "%s"%s' % (line[:50], where))
            lvl, val = len(m.group(1)), m.group(2).strip()
            if lvl == 1:
                if ch['t'] is not None:
                    raise SrcError('second "# " title (one file = one chapter)' + where)
                if ch['secs']:
                    raise SrcError('the "# " title must come before the first "## "' + where)
                t, _, sub = val.partition(' – ')
                if not t.strip():
                    raise SrcError('empty chapter title' + where)
                ch['t'], ch['sub'] = plain(inline(t.strip(), where)), plain(inline(sub.strip(), where))
            elif lvl == 2:
                if ch['t'] is None:
                    raise SrcError('"## " before the "# " chapter title' + where)
                title, pg = head(val, where)
                th = note_inline(title, where)
                sid = base = slug(plain(th)) or 'sekcja'
                n = 1
                while sid in ids:
                    n += 1; sid = '%s-%d' % (base, n)
                if n > 1:
                    warn.append('%s: duplicate subsection title "%s" (line %d)' % (fname, plain(th), ln))
                ids.add(sid)
                sec = {'id': sid, 't': th, 's': pg, 'b': [], 'line': ln}
                ch['secs'].append(sec)
            elif lvl == 3:
                if sec is None:
                    raise SrcError('"### " before the first "## " subsection' + where)
                title, pg = head(val, where)
                sec['b'].append({'h': note_inline(title, where), 's': pg})
            elif lvl == 4:
                # "#### " – mniejsza część podrozdziału (osobne „powtórzone”, zwija się); bez stron
                if sec is None:
                    raise SrcError('"#### " before the first "## " subsection' + where)
                title, pg = head(val, where)
                sec['b'].append({'h': note_inline(title, where), 's': pg, 'l': 4})
            else:
                raise SrcError('unsupported heading level (only #, ##, ### and ####)' + where)
            stack, last, cur = [], None, None
            continue
        if line.startswith('@'):
            m = re.match(r'^(@[a-z]+)(?:\s+(.*))?$', line)
            if m and m.group(1) == '@vol':
                if sec is not None:
                    raise SrcError('@vol belongs at the top of the file, before the first "## "' + where)
                if not (m.group(2) or '').strip():
                    raise SrcError('empty @vol' + where)
                ch['vol'] = plain(inline(m.group(2).strip(), where))
            elif m and m.group(1) == '@order':
                if sec is not None:
                    raise SrcError('@order belongs at the top of the file, before the first "## "' + where)
                if not re.match(r'^-?[0-9]{1,6}$', (m.group(2) or '').strip()):
                    raise SrcError('@order needs an integer ("@order 3")' + where)
                ch['order'] = int(m.group(2).strip())
            elif m and m.group(1) == '@fig':
                if sec is None:
                    raise SrcError('@fig must be inside a "## " subsection' + where)
                fid, bar, cap = (m.group(2) or '').partition('|')
                fid, cap = fid.strip(), cap.strip()
                if not bar or not FIG_ID_RE.match(fid):
                    raise SrcError('@fig needs "@fig <id> | <caption>" (id: letters, digits, - _)' + where)
                if not cap:
                    raise SrcError('@fig "%s": empty caption%s' % (fid, where))
                sec['b'].append({'f': fid, 'c': note_inline(cap, where), 'line': ln})
            elif m and m.group(1) == '@app':
                if sec is None:
                    raise SrcError('@app must be inside a "## " subsection' + where)
                aid, bar, cap = (m.group(2) or '').partition('|')
                aid, cap = aid.strip(), cap.strip()
                if not bar or aid not in NOTE_APPS:
                    raise SrcError('@app needs "@app <id> | <caption>" (known ids: %s)%s' % (', '.join(sorted(NOTE_APPS)), where))
                if not cap:
                    raise SrcError('@app "%s": empty caption%s' % (aid, where))
                sec['b'].append({'app': aid, 'c': note_inline(cap, where), 'line': ln})
            elif m and m.group(1) in NOTE_IGNORED:
                ignored += 1
                continue                                   # ignored lines do not interrupt a bullet list
            else:
                raise SrcError('unknown @-line "%s" (known: @vol, @order, @fig, @app; ignored: %s)%s' % (line[:40], ', '.join(NOTE_IGNORED), where))
            stack, last, cur = [], None, None
            continue
        if re.match(r'^\?\s', line) and '::' in line:
            ignored += 1
            continue
        m = re.match(r'^( *)-(?:\s+(.*))?$', line)
        if m:
            if sec is None:
                raise SrcError('bullet before the first "## " subsection' + where)
            ind, body = len(m.group(1)), (m.group(2) or '').strip()
            if ind % 2:
                raise SrcError('odd indentation (%d spaces; nested bullets use 2 spaces per level)%s' % (ind, where))
            depth = ind // 2
            if depth > len(stack):
                raise SrcError('nested bullet without a parent one level up (indent %d spaces)%s' % (ind, where))
            pm = re.match(r'^([!~])(?:\s+(.*))?$', body)
            mark, body = (pm.group(1), (pm.group(2) or '').strip()) if pm else ('', body)
            if not body:
                raise SrcError('empty bullet' + where)
            del stack[depth:]
            if depth == 0:
                lvl = 1 if mark == '!' else (2 if mark == '~' else 0)
                stats[('std', 'core', 'det')[lvl]] += 1
            else:
                lvl = stack[-1]['lvl']
                if mark == '~':
                    lvl = 2
                elif mark == '!' and lvl != 1:
                    warn.append('%s line %d: "!" on a nested bullet is ignored (nested bullets follow their parent)' % (fname, ln))
                stats['nested'] += 1
                if depth > 1:
                    stats['deep'] += 1
            cur = None
            node = {'raw': body, 'lvl': lvl, 'kids': [], 'where': where}
            (stack[-1]['kids'] if stack else sec['b']).append(node)
            stack.append(node); last = node
            continue
        if last is not None and line.startswith('  '):      # wrapped continuation of the previous bullet
            last['raw'] += ' ' + line.strip()
            continue
        if line.startswith('>'):
            m = re.match(r'^>([!?>])\s+(.*)$', line)
            if m:
                if sec is None:
                    raise SrcError('callout before the first "## " subsection' + where)
                kind, lab = BOXES[m.group(1)]
                body, lm = m.group(2).strip(), None
                lm = re.match(r'^\[(?!w skanie:)([^\]]+)\](?:\s+(.*))?$', body)
                if lm:
                    lab, body = note_inline(lm.group(1).strip(), where), (lm.group(2) or '').strip()
                cur = {'bx': kind, 'lb': lab, 'p': body, '_w': where}
                sec['b'].append(cur)
                stats['box'] += 1
                stack, last = [], None
                continue
            if cur is not None and 'bx' in cur and re.match(r'^>\s', line):
                cur['p'] = (cur['p'] + ' ' + line[1:].strip()).strip()
                continue
            raise SrcError('unrecognised callout line "%s" (use ">! ", ">? " or ">> " to start one, "> " to continue it)%s' % (line.strip()[:50], where))
        if line.startswith(' '):
            if cur is not None:                             # continuation of the paragraph / callout above
                cur['p'] = (cur['p'] + ' ' + line.strip()).strip()
                continue
            raise SrcError('unrecognised indented line "%s" (nothing above to continue)%s' % (line.strip()[:50], where))
        if sec is None:
            raise SrcError('text before the first "## " subsection: "%s"%s' % (line.strip()[:50], where))
        if cur is not None and 'bx' not in cur:             # next line of the same paragraph
            cur['p'] += ' ' + line.strip()
            continue
        cur = {'p': line.strip(), '_w': where}
        sec['b'].append(cur)
        stats['para'] += 1
        stack, last = [], None

    if ch['t'] is None:
        raise SrcError('%s: no "# " chapter title' % fname)
    if not ch['secs']:
        raise SrcError('%s: no "## " subsections' % fname)

    def out(n, parent_lvl):
        h = note_html(n['raw'], bool(n['kids']), n['where'])
        kids = [out(k, n['lvl']) for k in n['kids']]
        lvl = n['lvl'] if n['lvl'] != parent_lvl else 0     # nested bullets only carry a level that differs from the parent's
        if not kids and not lvl:
            return h
        return [h, kids or 0, lvl] if lvl else [h, kids]
    def fin(x):
        w = x.pop('_w')
        if not x['p']:
            raise SrcError('empty callout' + w)
        x['p'] = note_inline(x['p'], w)
        return x
    nb = 0
    for s in ch['secs']:
        s['b'] = [fin(x) if '_w' in x else x if ('h' in x or 'f' in x or 'app' in x or 'p' in x or 'tb' in x) and 'raw' not in x else out(x, 0) for x in s['b']]
        for x in s['b']:
            x.pop('_n', None) if isinstance(x, dict) else None
            x.pop('_sep', None) if isinstance(x, dict) else None
        n = sum(1 for x in s['b'] if not isinstance(x, dict))
        nb += n
        if not n and not any(isinstance(x, dict) and ('p' in x or 'tb' in x) for x in s['b']):
            warn.append('%s: subsection "%s" (line %d) has no bullets' % (fname, plain(s['t']), s['line']))
        del s['line']
    if stats['deep']:
        warn.append('%s: %d bullets nested deeper than one level' % (fname, stats['deep']))
    ch['_stats'] = dict(stats, ignored=ignored, top=nb)
    return ch


FIG_VAR_RE = re.compile(r'var\(\s*--[A-Za-z0-9_-]+\s*(?:,[^()]*(?:\([^()]*\)[^()]*)*)?\)')
FIG_COLOR_ATTR = re.compile(r'\b(fill|stroke|stop-color|flood-color|color)\s*[:=]\s*["\']?\s*([^;"\'>]+)')


OBRAZ_KB = 300                    # rycina z renderem: najwyżej jeden obraz WebP, tyle KB…
OBRAZ_SZER = (1000, 1600)         # …taka szerokość w pikselach (380 jednostek ryciny = cała szerokość)…
OBRAZ_MPX = 6.0                   # …i tyle milionów pikseli (tablet trzyma w pamięci 4 bajty na piksel)


def webp_wymiary(d):
    """(szerokość, wysokość) nieruchomego WebP albo None"""
    if len(d) < 30 or d[:4] != b'RIFF' or d[8:12] != b'WEBP' or int.from_bytes(d[4:8], 'little') + 8 > len(d):
        return None
    k = d[12:16]
    if k == b'VP8X':
        return None if d[20] & 2 else (int.from_bytes(d[24:27], 'little') + 1, int.from_bytes(d[27:30], 'little') + 1)
    if k == b'VP8 ':
        return int.from_bytes(d[26:28], 'little') & 0x3fff, int.from_bytes(d[28:30], 'little') & 0x3fff
    if k == b'VP8L':
        n = int.from_bytes(d[21:25], 'little')
        return (n & 0x3fff) + 1, (n >> 14 & 0x3fff) + 1
    return None


def check_fig_obraz(fid, svg, bad, obraz):
    """Jedyny wyjątek od zakazu odwołań: <image id="<id>-…" href="<id>.webp" x y width height/>, plik <id>.webp leży obok <id>.svg.
    Na stronie obraz jest osobnym plikiem ryciny/obrazy/<id>.webp i dochodzi dopiero przy ekranie: zamiast href zostaje data-obraz (czyta go obrSzukaj w template.html)."""
    im = re.findall(r'<image\b[^>]*>', svg, re.I)
    if not im:
        if obraz and os.path.isfile(obraz):
            raise bad('%s.webp lies next to the figure, but the figure has no <image href="%s.webp">' % (fid, fid))
        return svg
    if len(im) != 1:
        raise bad('only one <image> per figure is allowed (repeat it with <use href="#id"> and clipPath)')
    tag = im[0]
    at = dict(re.findall(r'\s([A-Za-z:_-]+)\s*=\s*"([^"]*)"', tag))
    if re.sub(r'\s[A-Za-z:_-]+\s*=\s*"[^"]*"', '', tag).replace(' ', '') not in ('<image/>', '<image>') or not set(at) <= {'id', 'href', 'x', 'y', 'width', 'height'}:
        raise bad('<image> may have only id, href, x, y, width, height')
    if at.get('href') != fid + '.webp':
        raise bad('<image> must have href="%s.webp" (own file next to the figure; no base64, no other address)' % fid)
    try:
        w, h = float(at['width']), float(at['height'])
    except (KeyError, ValueError):
        raise bad('<image> needs width and height in viewBox units')
    if not obraz or not os.path.isfile(obraz):
        raise bad('image file %s.webp not found next to the figure' % fid)
    d = open(obraz, 'rb').read()
    wy = webp_wymiary(d)
    if not wy:
        raise bad('%s.webp is not a still WebP image' % fid)
    if len(d) > OBRAZ_KB * 1024:
        raise bad('%s.webp has %.0f KB, the limit is %d KB' % (fid, len(d) / 1024, OBRAZ_KB))
    if not OBRAZ_SZER[0] <= wy[0] <= OBRAZ_SZER[1] or wy[0] * wy[1] > OBRAZ_MPX * 1e6:
        raise bad('%s.webp has %d x %d px; allowed width %d-%d px and at most %.0f million pixels' % ((fid,) + wy + OBRAZ_SZER + (OBRAZ_MPX,)))
    if h <= 0 or abs(w / h * wy[1] / wy[0] - 1) > .01:
        raise bad('<image> %g x %g has other proportions than %s.webp (%d x %d px)' % ((w, h, fid) + wy))
    return svg.replace(tag, re.sub(r'\shref\s*=\s*"[^"]*"', ' data-obraz="ryciny/obrazy/%s.webp"' % fid, tag))


def check_fig_svg(fid, text, fn, warn, obraz=None):
    """Validate and clean one figure (contract: data_fig_contract.md). -> (svg string, viewBox height). Raises SrcError."""
    svg = re.sub(r'<\?xml.*?\?>', '', text, flags=re.S)
    svg = re.sub(r'<!DOCTYPE.*?>', '', svg, flags=re.S | re.I)
    svg = re.sub(r'<!--.*?-->', '', svg, flags=re.S).strip()
    bad = lambda m: SrcError('%s: %s' % (fn, m))
    if not svg.lower().startswith('<svg') or not svg.lower().endswith('</svg>') or svg.lower().count('<svg') != 1:
        raise bad('must be exactly one <svg>…</svg> element (no nested <svg>)')
    svg = check_fig_obraz(fid, svg, bad, obraz)
    if re.search(r'<script|<foreignObject|\son[a-z]+\s*=|javascript:|<iframe|<object|<embed|<audio|<video|<a[\s>]|<use[^>]*\s(?:xlink:)?href\s*=\s*["\'](?!#)', svg, re.I):
        raise bad('scripts, event handlers, foreignObject, links and external references are not allowed')
    if re.search(r'<style\b|@import|<link\b', svg, re.I):
        raise bad('<style> / @import are not allowed (a style element would leak into the whole page): use style="" attributes')
    if re.search(r'(?:xlink:)?href\s*=\s*["\'](?!#)', svg, re.I) or re.search(r'url\(\s*["\']?(?!#)', svg, re.I):
        raise bad('external references (href / url()) are not allowed; only "#id" inside the file')
    root = svg[:svg.index('>') + 1]
    m = re.search(r'\sviewBox\s*=\s*"\s*0[ ,]+0[ ,]+([0-9.]+)[ ,]+([0-9.]+)\s*"', root)
    if not m or float(m.group(1)) != FIG_W or float(m.group(2)) <= 0:
        raise bad('root <svg> needs viewBox="0 0 %d H" (portrait, H > 0)' % FIG_W)
    if re.search(r'\s(width|height)\s*=', root):
        raise bad('root <svg> must not have width / height attributes (size comes from the viewBox)')
    h = float(m.group(2))
    ids = re.findall(r'\sid\s*=\s*"([^"]*)"', svg)
    for i in ids:
        if not i.startswith(fid + '-'):
            raise bad('id="%s" must start with "%s-" (ids have to be unique across all figures)' % (i, fid))
    if len(set(ids)) != len(ids):
        raise bad('duplicate id inside the file')
    for r in re.findall(r'url\(\s*["\']?#([^)"\'\s]+)', svg) + re.findall(r'href\s*=\s*"#([^"]+)"', svg):
        if r not in ids:
            raise bad('reference to a missing id "#%s"' % r)
    for v in re.findall(r'font-size\s*[:=]\s*["\']?\s*([0-9.]+)', svg):
        if float(v) < FIG_MIN_FS:
            raise bad('font-size %s is below the minimum of %d (viewBox units)' % (v, FIG_MIN_FS))
    if re.search(r'font-family', svg):
        warn.append('%s: font-family set inside the figure; leave it out so the app font is inherited' % fn)
    badc = []
    for prop, val in FIG_COLOR_ATTR.findall(svg):
        v = FIG_VAR_RE.sub('', val).strip()
        if re.search(r'#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|\b(?:white|black|red|blue|green|gray|grey|yellow|orange|purple|brown|pink)\b', v, re.I):
            badc.append('%s=%s' % (prop, val.strip()[:24]))
    if badc:
        warn.append('%s: %d hard-coded colours outside var(--fig-*, fallback) / currentColor (e.g. %s)' % (fn, len(badc), '; '.join(dict.fromkeys(badc[:3]))))
    for v in re.findall(r'var\(\s*(--[A-Za-z0-9_-]+)', svg):
        if v not in FIG_CSS_VARS:
            warn.append('%s: unknown CSS variable %s (known: %s)' % (fn, v, ', '.join(FIG_CSS_VARS)))
            break
    if not re.search(r'var\(\s*--fig-[a-z]+\s*,', svg):
        warn.append('%s: no var(--fig-*, #fallback) colour used (figures should follow the app theme)' % fn)
    svg = re.sub(r'^<svg\b', '<svg focusable="false" role="img"', svg, count=1, flags=re.I)
    return svg, h


def load_notes(ndir, warn, gfx=None):
    """-> ({'ch': [chapter…]}, report lines). A missing or empty directory gives no chapters (the tab is hidden).
    Chapters are ordered by "@order N" (else serce, naczynia, then A-Z by file name). "@fig id | caption" lines are resolved
    here: figure n (numbered per chapter, in reading order) = {'f','c','n','h','svg'|None}; a missing notatka/fig/<id>.svg gives a
    warning and svg = None (the page shows a placeholder). Ids inside all inlined SVGs (plates included) must be unique."""
    chs, rep = [], []
    fdir = os.path.join(ndir, 'fig')
    if os.path.isdir(ndir):
        for fn in sorted(os.listdir(ndir)):
            name, ext = os.path.splitext(fn)
            if ext.lower() != '.md' or name.startswith(('_', '.')):
                continue
            if not ID_RE.match(name):
                raise SrcError('notatka/%s: bad file name (the name is the chapter id: letters, digits, - _ . only)' % fn)
            try:
                text = open(os.path.join(ndir, fn), encoding='utf8').read()
            except UnicodeDecodeError as e:
                raise SrcError('notatka/%s: not valid UTF-8 (%s)' % (fn, e))
            ch = parse_note(text, name, 'notatka/' + fn, warn)
            st = ch.pop('_stats')
            rep.append('  %-14s %2d subsections %4d bullets (core %d, plain %d, detail %d) + %d nested%s' % (
                name, len(ch['secs']), st['top'], st['core'], st['std'], st['det'], st['nested'],
                ('; %d ignored lines (@baza / @sedno / ?)' % st['ignored']) if st['ignored'] else '') +
                ('; blocks: %d paragraphs, %d callouts, %d tables' % (st['para'], st['box'], st['table']) if st['para'] + st['box'] + st['table'] else ''))
            chs.append(ch)
    chs.sort(key=lambda c: (c['order'] if c['order'] is not None else NOTE_ORDER.get(c['id'], 1000), c['id']))
    for c in chs:
        c['ord'] = c.pop('order') if c['order'] is not None else NOTE_ORDER.get(c['id'], 1000)
    seen, svg_ids, used, apps, obrazy = {}, {}, set(), {}, {}
    for k, g in (gfx or {}).items():
        for i in re.findall(r'\sid="([^"]+)"', g):
            svg_ids[i] = 'gfx/%s.svg' % k
    for c in chs:
        n = nf = nmiss = 0
        for s in c['secs']:
            for b in s['b']:
                if isinstance(b, dict) and 'app' in b:
                    ln = b.pop('line')
                    if b['app'] in apps:
                        raise SrcError('@app "%s" used twice (%s and notatka/%s.md line %d): an app is embedded once' % (b['app'], apps[b['app']], c['id'], ln))
                    apps[b['app']] = 'notatka/%s.md line %d' % (c['id'], ln)
                    continue
                if not (isinstance(b, dict) and 'f' in b):
                    continue
                fid, ln = b['f'], b.pop('line')
                where = 'notatka/%s.md line %d' % (c['id'], ln)
                if fid in seen:
                    raise SrcError('@fig "%s" used twice (%s and %s): every figure id is used once (ids inside the SVG must stay unique)' % (fid, seen[fid], where))
                seen[fid] = where
                n += 1
                b['n'] = n
                path = os.path.join(fdir, fid + '.svg')
                if not os.path.isfile(path):
                    warn.append('%s: figure "%s" not found (notatka/fig/%s.svg), the page shows a placeholder' % (where, fid, fid))
                    b['svg'] = None
                    nmiss += 1
                    continue
                try:
                    txt = open(path, encoding='utf8').read()
                except UnicodeDecodeError as e:
                    raise SrcError('notatka/fig/%s.svg: not valid UTF-8 (%s)' % (fid, e))
                b['svg'], _ = check_fig_svg(fid, txt, 'notatka/fig/%s.svg' % fid, warn, path[:-4] + '.webp')
                if ' data-obraz="' in b['svg']:
                    obrazy[fid] = path[:-4] + '.webp'
                used.add(fid)
                nf += 1
                for i in re.findall(r'\sid="([^"]+)"', b['svg']):
                    if i in svg_ids:
                        raise SrcError('notatka/fig/%s.svg: id="%s" is already used in %s' % (fid, i, svg_ids[i]))
                    svg_ids[i] = 'notatka/fig/%s.svg' % fid
        if n:
            rep.append('  %-14s %2d figures: %d drawn, %d placeholders' % (c['id'], n, nf, nmiss))
    if os.path.isdir(fdir):
        for fn in sorted(os.listdir(fdir)):
            if fn.lower().endswith('.svg') and fn[:-4] not in seen:
                warn.append('notatka/fig/%s: not referenced by any "@fig" line' % fn)
            if re.search(r'\.(webp|png|jpe?g|gif|avif)$', fn, re.I) and fn not in {k + '.webp' for k in obrazy}:
                raise SrcError('notatka/fig/%s: image not used by any figure (allowed: <id>.webp of the figure <id>.svg)' % fn)
    return {'ch': chs, '_apps': sorted(apps), '_obrazy': obrazy}, rep


# ------------------------------------------------------------- apps embedded in the notes (@app)
MAPA_KEYS = {'id', 'n', 'la', 'typ', 'u', 'w', 'r', 'otw', 'kolo', 's', 'd', 'i', 'do', 'zr2', 'zesp', 'jak', 'tworza', 'c'}
MAPA_U = {'dalej', 'tor', 'gora', 'bok', 'most'}
MAPA_TYP = {'grupa', 'serce', 'kolo', 'luk', 'luk-aorty'}
MAPA_KOLO = {'lt', 'pm', 'lp', 'sm', 'tm', 'c'}


def check_mapa(d, fn, warn):
    """data/mapa_tetnic.json (app "mapa-tetnic"): {'v','tytul','zrodlo','regiony':[{'id','n'}],'drzewo': node}.
    node = {'id' unique, 'n' short Polish name (t./tt./g./gg. are expanded by the app), optional: 'la' Latin, 's' pages in Bochenek
    (inherited by the branches), 'i' info, 'd' short note drawn on the map, 'w' weight (2 main axis, 1 large artery), 'r' region id
    (inherited), 'otw' 1 = branches shown from the start, 'typ' grupa|serce|kolo|luk|luk-aorty, 'u' layout role: dalej = continuation
    of the parent, tor = parallel end branch, gora = runs upwards, bok = leaves the arch sideways, most = branch that closes an arch
    (needs 'do': id of that arch), 'kolo' place in the cerebral arterial circle, 'zr2' id of the second source, 'zesp' [ids] anastomoses,
    'jak' id ("continues like"), 'tworza' [ids] parts of the circle, 'c' [branches in the order of the textbook]}.
    -> (data, report line). Raises SrcError."""
    bad = lambda m: SrcError('%s: %s' % (fn, m))
    if not isinstance(d, dict) or not isinstance(d.get('drzewo'), dict) or not isinstance(d.get('regiony'), list):
        raise bad('expected {"tytul", "zrodlo", "regiony": [...], "drzewo": {...}}')
    regs = set()
    for r in d['regiony']:
        if not isinstance(r, dict) or not ID_RE.match(str(r.get('id', ''))) or not str(r.get('n', '')).strip():
            raise bad('every region needs "id" and "n"')
        regs.add(r['id'])
    ids, refs, cnt = {}, [], {'art': 0, 'grp': 0, 'la': 0}

    def walk(n, path, reg):
        if not isinstance(n, dict):
            raise bad('a node must be an object (under %s)' % path)
        nid = n.get('id')
        if not isinstance(nid, str) or not ID_RE.match(nid):
            raise bad('node without a valid "id" (under %s)' % path)
        if nid in ids:
            raise bad('duplicate id "%s"' % nid)
        ids[nid] = n
        unk = set(n) - MAPA_KEYS
        if unk:
            raise bad('"%s": unknown key(s) %s' % (nid, ', '.join(sorted(unk))))
        if not isinstance(n.get('n'), str) or not n['n'].strip():
            raise bad('"%s": empty name "n"' % nid)
        for k in ('la', 's', 'd', 'i', 'do', 'zr2', 'jak'):
            if k in n and (not isinstance(n[k], str) or not n[k].strip()):
                raise bad('"%s": "%s" must be a non-empty string' % (nid, k))
        if 'u' in n and n['u'] not in MAPA_U:
            raise bad('"%s": unknown "u" %r (known: %s)' % (nid, n['u'], ', '.join(sorted(MAPA_U))))
        if 'typ' in n and n['typ'] not in MAPA_TYP:
            raise bad('"%s": unknown "typ" %r' % (nid, n['typ']))
        if 'kolo' in n and n['kolo'] not in MAPA_KOLO:
            raise bad('"%s": unknown "kolo" %r' % (nid, n['kolo']))
        if 'w' in n and n['w'] not in (0, 1, 2):
            raise bad('"%s": "w" must be 0, 1 or 2' % nid)
        reg = n.get('r', reg)
        if reg not in regs:
            raise bad('"%s": unknown or missing region %r' % (nid, reg))
        if n.get('u') == 'most' and 'do' not in n:
            raise bad('"%s": "u": "most" needs "do" (id of the arch)' % nid)
        for k in ('do', 'zr2', 'jak'):
            if k in n:
                refs.append((nid, k, n[k]))
        for k in ('zesp', 'tworza'):
            if k in n:
                if not isinstance(n[k], list) or not n[k]:
                    raise bad('"%s": "%s" must be a non-empty list of ids' % (nid, k))
                refs.extend((nid, k, x) for x in n[k])
        if n.get('typ') == 'grupa':
            cnt['grp'] += 1
        elif n.get('typ') not in ('serce', 'kolo'):
            cnt['art'] += 1
            cnt['la'] += 1 if n.get('la') else 0
        kids = n.get('c', [])
        if not isinstance(kids, list):
            raise bad('"%s": "c" must be a list' % nid)
        for role in ('dalej', 'tor'):
            if sum(1 for c in kids if isinstance(c, dict) and c.get('u') == role) > 1:
                raise bad('"%s": more than one branch with "u": "%s"' % (nid, role))
        for c in kids:
            walk(c, nid, reg)

    walk(d['drzewo'], '(root)', d['drzewo'].get('r'))
    for nid, k, ref in refs:
        if ref not in ids:
            raise bad('"%s": "%s" points to a missing id "%s"' % (nid, k, ref))
        if k == 'do' and ids[ref].get('typ') != 'luk':
            raise bad('"%s": "do" must point to a node with "typ": "luk"' % nid)
    if d['drzewo'].get('typ') != 'serce':
        raise bad('the root node must have "typ": "serce"')
    return d, '%d arteries (%d with Latin), %d groups, %d regions' % (cnt['art'], cnt['la'], cnt['grp'], len(regs))


def load_apps(used, data_dir, warn):
    """-> ({id: data}, css, js, report lines) for the apps used by "@app" lines."""
    appd, css, js, rep = {}, [], [], []
    for aid in used:
        A = NOTE_APPS[aid]
        d, line = globals()[A['check']](load_json(os.path.join(data_dir, A['data']), A['data']), A['data'], warn)
        appd[aid] = d
        for kind, acc in (('css', css), ('js', js)):
            path = os.path.join(HERE, A[kind])
            try:
                txt = open(path, encoding='utf8').read()
            except FileNotFoundError:
                raise SrcError('app "%s": %s not found next to build_site.py' % (aid, A[kind]))
            if re.search(r'</(script|style)', txt, re.I):
                raise SrcError('%s: must not contain "</script" or "</style"' % A[kind])
            acc.append(txt)
        rep.append('  %-14s %s  (data: %s)' % (aid, line, A['data']))
    return appd, '\n'.join(css), '\n'.join(js), rep


# ------------------------------------------------------------- ENM (Latin outside the Łacina tab)
LA_RE = re.compile(r'<i class="la">([\s\S]*?)</i>')


def note_htmls(ntd):
    def walk(b):
        if isinstance(b, str):
            yield b
        elif isinstance(b, dict):
            if 'f' in b or 'app' in b:
                yield b['c']
            elif 'tb' in b:
                for row in b['tb']:
                    yield from row
            elif 'p' in b:
                if b.get('lb'):
                    yield b['lb']
                yield b['p']
            else:
                yield b['h']
        else:
            yield b[0]
            for c in (b[1] or []):
                yield from walk(c)
    for ch in ntd['ch']:
        for sec in ch['secs']:
            yield sec['t']
            for b in sec['b']:
                yield from walk(b)


def plate_parts(svg):
    head = svg[:svg.index('>') + 1]

    def at(a):
        m = re.search(r' data-%s="([^"]*)"' % a, head)
        return htmlmod.unescape(m.group(1)) if m else ''
    lg = [x.split(';')[0] for x in at('legend').split('|') if x]
    return at('title'), at('sub'), lg


def build_enm(EN, bzd, ntd, gfx):
    """English for every Latin string shown outside the Łacina tab and not covered by BZE / WE: Bazum read boxes, Notatki
    (all <i class="la">), plate titles / subtitles / legends. -> {tk(latin): english or ~english}. A composite plate
    subtitle ("larynx, trachea, arbor bronchialis") is looked up whole, else part by part."""
    M = {}

    def add(s, src):
        k = tk(s)
        if k and k not in M:
            v = EN.need(s, src)
            if v:
                M[k] = v
    for q in bzd['q']:
        for r in q['read']:
            for m in LA_RE.findall(r[1]):
                add(plain(m), 'Bazum "read:" lines')
    for h in note_htmls(ntd):
        for m in LA_RE.findall(h):
            add(plain(m), 'Notatki')
    for name, svg in gfx.items():
        if name == 'logo':
            continue
        t, sub, lg = plate_parts(svg)
        src = 'plates (%s)' % name
        for x in lg:
            add(x, src)
        for x in (t, sub):
            if not x:
                continue
            if EN.get(x) is not None or ',' not in x:
                add(x, src)
                continue
            parts = [p.strip() for p in x.split(',') if p.strip()]
            got = [EN.need(p, src) for p in parts]
            if any(got):
                M[tk(x)] = ('~' if any(g and g.startswith('~') for g in got) else '') + ', '.join(
                    (g.lstrip('~') if g else p) for g, p in zip(got, parts))
    return M


# ------------------------------------------------------------------------ misc
def js_json(o):
    return json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/').replace('<!--', '<\\!--')


def wydziel_ryciny(ntd):
    """Wyjmuje SVG z notatek: w danych strony zostaje wysokość (vh), rysunki idą do ryciny/<rozdział>.js. -> {rozdział: {id: svg}}"""
    out = {}
    for c in ntd['ch']:
        for s in c['secs']:
            for b in s['b']:
                if isinstance(b, dict) and 'f' in b and b.get('svg'):
                    m = re.search(r'viewBox="0 0 [0-9.]+ ([0-9.]+)"', b['svg'])
                    out.setdefault(c['id'], {})[b['f']] = b.pop('svg')
                    b['vh'] = float(m.group(1))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--data', default=os.path.join(ROOT, 'data'))
    ap.add_argument('--out', default=os.path.join(ROOT, 'site'))
    ap.add_argument('--template', default=os.path.join(HERE, 'template.html'))
    ap.add_argument('--jeden-plik', action='store_true', help='ryciny wewnątrz index.html (domyślnie: ryciny/<rozdział>.js, wczytywane po otwarciu rozdziału)')
    a = ap.parse_args()
    try:
        warn = []
        lac = check_lacina(load_json(os.path.join(a.data, 'lacina.json'), 'lacina.json'), warn)
        datasets, has_en, noen = make_datasets(lac)
        D, conflicts = build_dict(lac, warn) if has_en else ({}, {})
        terms, terms_state = load_en_terms(os.path.join(a.data, 'en_terms.json'), warn) if has_en else ({}, 'not used')
        EN = En(terms, D)
        wpath = os.path.join(a.data, 'wym.json')
        if os.path.exists(wpath):
            wyd, wye = check_wym(load_json(wpath, 'wym.json'), warn, EN, has_en)
        else:  # optional: no Wymienianka tab (the template hides it when secs is empty)
            wyd, wye = {'secs': []}, {'WE': {}, 'WDE': {}, 'WN': {}}
        try:
            src = open(os.path.join(a.data, 'bazum_src.md'), encoding='utf8').read()
        except FileNotFoundError:
            raise SrcError('bazum_src.md not found in ' + a.data)
        bzd, bze, missing, overrides, bsort = build_bazum(src, EN, has_en, warn)
        gfx = load_gfx(os.path.join(a.data, 'gfx'), warn)
        ntd, nrep = load_notes(os.path.join(a.data, 'notatka'), warn, gfx)
        obrazy = ntd.pop('_obrazy')
        appd, app_css, app_js, arep = load_apps(sorted(set(ntd.pop('_apps')) | {k for k, v in NOTE_APPS.items() if os.path.exists(os.path.join(a.data, v['data']))}), a.data, warn)
        # atlas 3D układu pokarmowego: samo osadzenie (zakładka „Atlas”, przyciski „W atlasie”); narządy i opisy są w site/atlas/, silnik i naczynia w ../serduszkarum/atlas/3d/ – pobierane po otwarciu
        for f, kind in (('app_atlas_pok.css', 'css'), ('app_atlas_pok.js', 'js')):
            p = os.path.join(HERE, f)
            if os.path.exists(p):
                txt = open(p, encoding='utf8').read()
                if re.search(r'</(script|style)', txt, re.I):
                    raise SrcError('%s: must not contain "</script" or "</style"' % f)
                if kind == 'css':
                    app_css = (app_css + '\n' + txt).strip()
                else:
                    app_js = (app_js + '\n' + txt).strip()
        enm = build_enm(EN, bzd, ntd, gfx) if has_en else {}
        ryc = {} if a.jeden_plik else wydziel_ryciny(ntd)
        kr_p = os.path.join(a.data, 'baza_kropki.json')         # znaczniki „w bazie”: {"k": {"rozdział/dział[/część]": [id pytania…]}, "d": {"rozdział/dział": [id…]}}
        if os.path.exists(kr_p):
            KR = load_json(kr_p, 'baza_kropki.json'); tyt = {}
            for q in bzd['q']:       # [tytuł, ile razy pytanie padło (0 = nie wiadomo albo pytanie analogiczne)]
                m = re.search(r'W bazie:\s*(\d+)\s*×', q.get('grp') or ''); tyt[q['id']] = [plain(q['t']), int(m.group(1)) if m else 0]
            def nsl(x):
                x = unicodedata.normalize('NFD', plain(x).lower()); x = re.sub('[\u0300-\u036f]', '', x).replace('ł', 'l')
                return re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', x))[:48] or 'x'
            zywe = set()
            for c in ntd['ch']:
                for s in c['secs']:
                    zywe.add(c['id'] + '/' + s['id']); wid = {}
                    for x in s['b']:
                        if isinstance(x, dict) and 'h' in x and 'p' not in x and 'tb' not in x:
                            i = nsl(x['h']); wid[i] = wid.get(i, 0) + 1; zywe.add('%s/%s/%s' % (c['id'], s['id'], i if wid[i] == 1 else '%s-%d' % (i, wid[i])))
            for w, na in (('k', 'kr'), ('d', 'dz')):
                for k, L in KR.get(w, {}).items():
                    if k not in zywe: warn.append('baza_kropki.json: nie ma miejsca "%s"' % k)
                    for q in L:
                        if q not in tyt: warn.append('baza_kropki.json: nie ma pytania "%s"' % q)
                ntd[na] = {k: [tyt[q] for q in L if q in tyt] for k, L in KR.get(w, {}).items()}
        mapa_p = os.path.join(a.data, 'dopiski_mapa.json')
        anm = load_json(mapa_p, 'dopiski_mapa.json') if os.path.exists(mapa_p) else {'a': {}, 't': {}}
        cfg = {'name': NAME, 'sub': SUB, 'hasEn': has_en, 'enSrc': str(lac.get('en_source') or EN_SOURCE)}
        tpl = open(a.template, encoding='utf8').read()
        for mk in ('/*@@DATA@@*/', '/*@@APPCSS@@*/', '/*@@APPJS@@*/'):
            if tpl.count(mk) != 1:
                raise SrcError('template: expected exactly one %s marker' % mk)
        data_js = '\n'.join('var %s=%s;' % (k, js_json(v)) for k, v in
                            [('CFG', cfg), ('GFX', gfx), ('DATASETS', datasets), ('BZE', bze), ('BZD', bzd), ('WYE', wye), ('WYD', wyd), ('NTD', ntd), ('ENM', enm), ('APPD', appd), ('ANM', anm)])
        html = tpl.replace('/*@@APPCSS@@*/', app_css).replace('/*@@APPJS@@*/', app_js).replace('/*@@DATA@@*/', data_js)
    except SrcError as e:
        print('ERROR: %s' % e, file=sys.stderr)
        sys.exit(2)
    os.makedirs(a.out, exist_ok=True)
    with open(os.path.join(a.out, 'index.html'), 'w', encoding='utf8') as f:
        f.write(html)
    shutil.copyfile(os.path.join(HERE, 'fonts.css'), os.path.join(a.out, 'fonts.css'))
    rd = os.path.join(a.out, 'ryciny')
    shutil.rmtree(rd, ignore_errors=True)
    if ryc:
        os.makedirs(rd)
        for ch, figs in ryc.items():
            with open(os.path.join(rd, ch + '.js'), 'w', encoding='utf8') as f:
                f.write('__ryc(%s,%s);\n' % (json.dumps(ch), json.dumps(figs, ensure_ascii=False, separators=(',', ':'))))

    if obrazy:                    # obrazy rycin: osobne pliki, przeglądarka pobiera je dopiero przy ekranie
        os.makedirs(os.path.join(rd, 'obrazy'))
        for fid, p in obrazy.items():
            shutil.copyfile(p, os.path.join(rd, 'obrazy', fid + '.webp'))

    # ------------------------------------------------------------------ report
    R = []
    R.append('BAZUM  (%d questions, %d categories, sort: %s)' % (len(bzd['q']), len(bzd['cats']), bsort))
    for c in bzd['cats']:
        qs = [q for q in bzd['q'] if q['cat'] == c['id']]
        pts = sum(len(s['li']) for q in qs for s in q['a'] if s['ol'])
        R.append('  %-14s pc-%s  %3d questions  %4d numbered points  vol: %s' % (c['id'], c['pc'], len(qs), pts, c.get('vol', '(default)')))
    R.append('LACINA  (%d worlds, English: %s)' % (len(lac['worlds']), 'ON' if has_en else 'off – no item has "en"'))
    for w in lac['worlds']:
        n = sum(len(s['items']) for s in w['sections'])
        ne = sum(1 for s in w['sections'] for it in s['items'] if it.get('en'))
        R.append('  %-14s %2d sections %4d items%s' % (w['id'], len(w['sections']), n, ('  (%d with en)' % ne) if has_en else ''))
        for s in w['sections']:
            ne = sum(1 for it in s['items'] if it.get('en'))
            R.append('      %-22s %4d items%s' % (s['id'], len(s['items']), ('  (%d en)' % ne) if has_en else ''))
    R.append('WYMIENIANKA  (%d sections%s)' % (len(wyd['secs']), '' if wyd['secs'] else ' – tab hidden'))
    for s in wyd['secs']:
        nd = len(s['decks']); nc = sum(len(d['cards']) for d in s['decks'])
        R.append('  %-14s pc-%s  %2d decks %4d cards' % (s['id'], s['pc'], nd, nc))
        for d in s['decks']:
            R.append('      %-22s %3d cards %4d items' % (d['id'], len(d['cards']), sum(c['n'] for c in d['cards'])))
    R.append('NOTATKI  (%d chapters%s)' % (len(ntd['ch']), '' if ntd['ch'] else ' – tab hidden'))
    R += nrep
    if arep:
        R.append('APPS in the notes (%d)' % len(arep))
        R += arep
    if len(ntd['ch']) > 1:
        R.append('  chapter order in the tab: ' + ' > '.join(c['id'] for c in ntd['ch']))
    R.append('GFX: %s' % (', '.join(sorted(gfx)) or '(none)'))
    R.append('RYCINY: %s' % ('w index.html' if a.jeden_plik else '%d plików ryciny/*.js, razem %.0f KB, największy %.0f KB' % (len(ryc), sum(len(v) for f_ in ryc.values() for v in f_.values()) / 1024, max([sum(len(v) for v in f_.values()) for f_ in ryc.values()] or [0]) / 1024)))
    if obrazy:
        R.append('OBRAZY RYCIN: ' + ', '.join('%s %.0f KB' % (k, os.path.getsize(p) / 1024) for k, p in obrazy.items()) + ' (limit %d KB na rycinę)' % OBRAZ_KB)
    R.append('DOPISKI: mapa przeniesienia – %d akapitów, %d kluczy „powtórzone”' % (sum(len(v) for v in anm.get('a', {}).values()), len(anm.get('t', {}))))
    if has_en:
        R.append('ENGLISH dictionary: %d Latin keys; conflicts (same Latin, different English): %d' % (len(D), len(conflicts)))
        for k, v in conflicts.items():
            R.append('  CONFLICT "%s": %s' % (k, ' | '.join('%s x%d' % kv for kv in v.items())))
        R.append('Bazum en: overrides applied: %d' % len(overrides))
        nm = sum(len(v) for v in missing.values())
        R.append('Latin terms in Bazum without English: %d in %d questions' % (nm, len(missing)))
        for qid, ts in missing.items():
            R.append('  %s: %s' % (qid, '; '.join(dict.fromkeys(ts))))
        R.append('en_terms.json: %s (%d keys)' % (terms_state, len(terms)))
        R.append('lacina.json items without "en" (kept in the English set with their Latin): %d of %d' % (len(noen), sum(len(s['items']) for w in lac['worlds'] for s in w['sections'])))
        for sid, pl_, la_ in noen[:80]:
            R.append('  %s: %s | %s' % (sid, pl_, la_))
        if len(noen) > 80:
            R.append('  … %d more' % (len(noen) - 80))
        own_n = sum(1 for w in lac['worlds'] for s in w['sections'] for it in s['items'] if (it.get('en') or '').startswith('~'))
        R.append('own translations ("~"): %d in lacina.json, %d in en_terms.json' % (own_n, sum(1 for v in terms.values() if v.startswith('~'))))
        nmiss = sum(len(v) for v in EN.miss.values())
        R.append('MISSING ENGLISH (the Latin stays in English mode): %d distinct terms outside the Łacina tab, +%d in Bazum answers'
                 % (nmiss, nm))
        for src, ks in EN.miss.items():
            R.append('  [%s] %d: %s' % (src, len(ks), '; '.join(ks)))
        if nm:
            R.append('  [Bazum answers] %d in %d questions (list above)' % (nm, len(missing)))
        R.append('ENM (read boxes, notes, plates): %d terms with English' % len(enm))
        # English set must mirror the Latin one
        for wl, we in zip(datasets['boch'], datasets['fipat']):
            for sl, se in zip(wl['sections'], we['sections']):
                if len(sl['items']) != len(se['items']) or any(a_['pl'] != b_['pl'] for a_, b_ in zip(sl['items'], se['items'])):
                    raise SystemExit('internal error: English set differs from Latin in section ' + sl['id'])
        R.append('English set mirrors the Latin one: %d worlds, %d sections, %d items (identical Polish names, order, counts)' % (
            len(datasets['boch']), sum(len(w['sections']) for w in datasets['boch']), sum(len(s['items']) for w in datasets['boch'] for s in w['sections'])))
    else:
        R.append('(English disabled: no language chooser, tab "Łacina", empty BZE/WYE)')
    if warn:
        R.append('WARNINGS (%d):' % len(warn))
        R += ['  ' + w for w in warn]
    R.append('')
    R.append('wrote %s (%.0f KB) and %s' % (os.path.join(a.out, 'index.html'), len(html.encode('utf8')) / 1024, os.path.join(a.out, 'fonts.css')))
    print('\n'.join(R))


if __name__ == '__main__':
    main()
