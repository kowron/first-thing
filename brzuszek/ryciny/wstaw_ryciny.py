# Wstawia / aktualizuje linie „@fig <id> | podpis” w rozdziałach notatek na podstawie work/ryciny_plan.json.
# Wpis: {"id":…, "chapter":"x.md", "heading":"tekst nagłówka" albo "Nagłówek ## > Nagłówek ###", "caption":…}
# Idempotentne: istniejąca linia @fig dla danego id jest zastępowana (podpis), nie dublowana.
import json, re, os, sys
BRZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
plan = json.load(open(os.path.join(BRZ, 'work', 'ryciny_plan.json'), encoding='utf-8'))
norm = lambda s: re.sub(r'\s+', ' ', s).strip().lower()
bych = {}
for f in plan: bych.setdefault(f['chapter'], []).append(f)
rep = []
for ch, figs in bych.items():
    p = os.path.join(BRZ, 'data', 'notatka', ch)
    L = open(p, encoding='utf-8').read().split('\n')
    for f in figs:
        fid, cap = f['id'], re.sub(r'\s+', ' ', f['caption']).strip()
        if not os.path.exists(os.path.join(BRZ, 'data', 'notatka', 'fig', fid + '.svg')):
            rep.append('BRAK PLIKU %s' % fid); continue
        line = '@fig %s | %s' % (fid, cap)
        ex = [i for i, l in enumerate(L) if re.match(r'@fig\s+%s\s*\|' % re.escape(fid), l)]
        if ex:
            if L[ex[0]] != line: L[ex[0]] = line; rep.append('podpis  %s' % fid)
            continue
        parts = [x.strip() for x in f['heading'].split(' > ')]
        want = norm(parts[-1]); parent = norm(parts[0]) if len(parts) > 1 else None
        cand = []; cur2 = ''
        for i, l in enumerate(L):
            m = re.match(r'^(##+)\s+(.*)$', l)
            if not m: continue
            if m.group(1) == '##': cur2 = norm(m.group(2))
            h = norm(m.group(2)); h0 = norm(re.sub(r'\s*\(s\.[^)]*\)\s*$', '', m.group(2)))
            w0 = norm(re.sub(r'\s*\(s\.[^)]*\)\s*$', '', parts[-1]))
            if (h == want or h0 == w0) and (parent is None or cur2 == parent or cur2.startswith(norm(re.sub(r'\s*\(s\.[^)]*\)\s*$', '', parts[0])))):
                cand.append(i)
        if len(cand) != 1:
            rep.append('NAGŁÓWEK? %s: „%s” w %s – trafień %d' % (fid, f['heading'], ch, len(cand))); continue
        i = cand[0] + 1
        while i < len(L) and not L[i].strip(): i += 1
        # pierwszy blok tekstu pod nagłówkiem (akapit); jeśli od razu podnagłówek / tabela / lista / ramka – wstaw tuż pod nagłówkiem
        if i < len(L) and not re.match(r'^(#|\||- |>|@|\d+\. )', L[i]):
            while i < len(L) and L[i].strip() and not re.match(r'^(#|\||- |>|@)', L[i]): i += 1
        else:
            i = cand[0] + 1
        L.insert(i, line); rep.append('wstawiono %s → %s / %s' % (fid, ch, f['heading']))
    open(p, 'w', encoding='utf-8').write('\n'.join(L))
print('\n'.join(rep) if rep else 'bez zmian')
