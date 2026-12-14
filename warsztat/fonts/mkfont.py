# Build display font subsets: Bricolage Grotesque pinned at a display optical size, wght axis kept.
import sys, base64, io
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

SRC = 'node_modules/@fontsource-variable/bricolage-grotesque/files/'
LAT = SRC + 'bricolage-grotesque-latin-standard-normal.woff2'
EXT = SRC + 'bricolage-grotesque-latin-ext-standard-normal.woff2'
# same unicode ranges as the fonts already embedded in the page
R_LAT = 'U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2010-2027,U+2030-203A,U+2044,U+20AC,U+2122,U+2190-2195,U+2212,U+2215'
R_PL = 'U+0104-0107,U+0118-0119,U+0141-0144,U+015A-015B,U+0179-017C'

def urange(s):
    out = []
    for part in s.split(','):
        part = part.strip()[2:]
        if '-' in part:
            a, b = part.split('-'); out += list(range(int(a, 16), int(b, 16) + 1))
        else:
            out.append(int(part, 16))
    return out

def build(path, rng, axes, out):
    f = TTFont(path)
    print(path.split('/')[-1], {a.axisTag: (a.minValue, a.defaultValue, a.maxValue) for a in f['fvar'].axes})
    f = instancer.instantiateVariableFont(f, axes)
    opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['kern', 'liga', 'calt', 'ccmp', 'locl', 'mark', 'mkmk', 'tnum', 'pnum', 'case']
    opts.notdef_outline = True; opts.name_IDs = [1, 2, 4, 6]; opts.drop_tables += ['DSIG']
    s = subset.Subsetter(opts); s.populate(unicodes=urange(rng)); s.subset(f)
    f.flavor = 'woff2'; f.save(out)
    import os
    print('  ->', out, os.path.getsize(out), 'bytes; glyphs', len(f.getGlyphOrder()))

variant = sys.argv[1] if len(sys.argv) > 1 else 'a'
opsz = float(sys.argv[2]) if len(sys.argv) > 2 else 48
wdth = sys.argv[3] if len(sys.argv) > 3 else '90'
axes = {'opsz': opsz}
if wdth != 'keep': axes['wdth'] = float(wdth)
build(LAT, R_LAT, axes, f'bg-{variant}-lat.woff2')
build(EXT, R_PL, axes, f'bg-{variant}-pl.woff2')
