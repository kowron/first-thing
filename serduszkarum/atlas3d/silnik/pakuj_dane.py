"""Dane naczyń 3D w małym pliku: {v:2, n, z: base64(gzip(…))}. W środku: uint32 długość opisu, opis JSON (pola egzemplarzy bez osi, n = liczba punktów), potem liczby zygzak-varint:
osie jako drugie różnice (x wszystkie, y wszystkie, z wszystkie), promienie jako różnice. Rozkodowuje silnik (atlas3d_src/dane2.js) – Atlas3D.rozkodujDane(json).
python3 silnik/pakuj_dane.py wejscie.json wyjscie.json"""
import sys, json, gzip, base64, struct
def pakuj(d):
    if d.get('v') == 2: return d
    meta = []; b = bytearray()
    def vi(x):
        x = x*2 if x >= 0 else -x*2-1
        while x >= 128: b.append(x & 127 | 128); x >>= 7
        b.append(x)
    for e in d['e']:
        o = e['os']; r = e['r']; m = {k: v for k, v in e.items() if k not in ('os', 'r')}; m['n'] = len(o)//3
        if len(r) != m['n']: m['nr'] = len(r)
        meta.append(m)
        for ax in range(3):
            p = q = 0
            for j, i in enumerate(range(ax, len(o), 3)):
                x = int(o[i]); vi(x-(2*p-q if j > 1 else p)); q = p; p = x
        p = 0
        for x in r: vi(int(x)-p); p = int(x)
    t = json.dumps(meta, ensure_ascii=False, separators=(',', ':')).encode(); g = gzip.compress(struct.pack('<I', len(t))+t+bytes(b), 9, mtime=0)
    return {'v': 2, 'n': len(meta), 'z': base64.b64encode(g).decode(), **{k: v for k, v in d.items() if k not in ('v', 'e')}}
if __name__ == '__main__':
    d = json.load(open(sys.argv[1])); w = pakuj(d); t = json.dumps(w, ensure_ascii=False, separators=(',', ':')); open(sys.argv[2], 'w').write(t); print(sys.argv[2], len(w['z'])//1024, 'KB,', w['n'], 'egzemplarzy')
