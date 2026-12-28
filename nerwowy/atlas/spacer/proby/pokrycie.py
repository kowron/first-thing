"""Czy każda struktura z 16 scen, które zastąpił spacer, jest nadal do zobaczenia: python3 proby/pokrycie.py [rozmiar]
Bierze wynik prawdziwego dotykania (struktury.mjs zapisuje go w S/nerw/atlas/spacer/struktury-<rozmiar>-<od>.json). Czego tam nie ma, szuka w kartach spaceru, a potem w innych scenach atlasu. Kod wyjścia 1, gdy czegoś brakuje."""
import glob, json, os, sys
from pathlib import Path
A = Path(__file__).resolve().parents[2]; S = Path(os.environ.get('ATLAS_SCRATCH', '/tmp/claude-0/s/560123589124/scratchpad')) / 'nerw/atlas/spacer'; roz = sys.argv[1] if len(sys.argv) > 1 else 'tablet'
U = json.loads((A / 'dane/sceny_ucho.json').read_text()); WYC = [w for w in U['wycofane'] if 'spacer' in json.dumps(w, ensure_ascii=False)]
ids = lambda w: {x if isinstance(x, str) else x['id'] for x in w.get('struktury', [])}
D = {'wprost': set(), 'karta': set(), 'nie': set()}
for f in glob.glob(str(S / f'struktury-{roz}-*.json')):
    for k, v in json.loads(Path(f).read_text()).items():
        if k in D: D[k] |= set(v)
K = json.loads((A / 'spacer/dane/ucho-karty.json').read_text()); w_kartach = {x for k in K['karty'].values() for p in ('za', 'cz', 'lacz', 'zam') for x in k.get(p, [])} | {k['r'] for k in K['karty'].values() if 'r' in k} | {q['i'] for q in K['napisy']}
INNE = {}
for f in sorted((A / 'dane').glob('sceny_*.json')):
    J = json.loads(f.read_text())
    for dzial in ('okolice3d', 'schematy', 'widoki'):
        for s in J.get(dzial, []):
            if s.get('spacer'): continue
            for i in ids(s): INNE.setdefault(i, []).append(s['id'])
wsz = set().union(*map(ids, WYC)); G = {'dotknięte wprost': wsz & D['wprost'], 'dotknięte przez odsyłacz w karcie': wsz & D['karta']}; r = wsz - D['wprost'] - D['karta']; G['tylko w innej scenie'] = {i for i in r if i in INNE}; G['nazwa jest w spacerze, ale nie w próbie dotyku'] = {i for i in r - G['tylko w innej scenie'] if i in w_kartach}; brak = r - G['tylko w innej scenie'] - G['nazwa jest w spacerze, ale nie w próbie dotyku']
print(f'{len(WYC)} scen, {len(wsz)} różnych struktur ({roz})'); [print(f'  {k}: {len(v)}') for k, v in G.items()]
for i in sorted(G['tylko w innej scenie']): print('    ', i, '→', ', '.join(INNE[i][:3]))
for i in sorted(G['nazwa jest w spacerze, ale nie w próbie dotyku']): print('    ', i)
print('  brakuje:', ', '.join(sorted(brak)) or 'nic'); sys.exit(bool(brak))
