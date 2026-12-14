#!/usr/bin/env python3
"""Pixel comparer for notesdiff.js.

usage: python3 notesdiff_cmp.py jobs.json results.json
jobs.json: {"tol":4, "out":"shots/ntdiff", "jobs":[{"key":"390-default-nt-x", "orig":"a.png",
            "new":"b.png", "corner":28}, ...]}
For each job writes a result; on failure keeps <out>/<key>-orig.png, -new.png, -diff.png.
Temporary input files are always deleted.
"""
import json, os, sys, shutil
import numpy as np
from PIL import Image


def load(p):
    return np.asarray(Image.open(p).convert('RGB'), dtype=np.int16)


def cmp_job(j, tol, out):
    a, b = load(j['orig']), load(j['new'])
    r = {'key': j['key'], 'size_orig': [a.shape[1], a.shape[0]], 'size_new': [b.shape[1], b.shape[0]]}
    if a.shape != b.shape:
        r.update(ok=False, size_mismatch=True)
    else:
        d = np.abs(a - b)
        dm = d.max(axis=2)
        mask = dm > tol
        cs = int(j.get('corner', 0))
        corner = np.zeros(mask.shape, bool)
        if cs:
            h, w = mask.shape
            c = min(cs, h, w)
            corner[:c, :c] = corner[:c, w - c:] = corner[h - c:, :c] = corner[h - c:, w - c:] = True
        inner = mask & ~corner
        n = int(inner.sum())
        r.update(size_mismatch=False, inner=n, pct=100.0 * n / mask.size,
                 maxd=int(dm.max()) if dm.size else 0,
                 maxd_inner=int(dm[~corner].max()) if (~corner).any() else 0,
                 corner=int((mask & corner).sum()), ok=n == 0)
        if n:
            ys, xs = np.nonzero(inner)
            r['bbox'] = [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]
            img = (a * 0.35 + 166).clip(0, 255).astype(np.uint8)  # dimmed/washed original
            img[inner] = (255, 0, 255)
            img[mask & corner] = (255, 170, 0)  # corner diffs (info only) in orange
            Image.fromarray(img).save(os.path.join(out, j['key'] + '-diff.png'))
    if not r['ok']:
        shutil.copyfile(j['orig'], os.path.join(out, j['key'] + '-orig.png'))
        shutil.copyfile(j['new'], os.path.join(out, j['key'] + '-new.png'))
    for p in (j['orig'], j['new']):
        try:
            os.remove(p)
        except OSError:
            pass
    return r


def main():
    spec = json.load(open(sys.argv[1]))
    os.makedirs(spec['out'], exist_ok=True)
    res = [cmp_job(j, spec['tol'], spec['out']) for j in spec['jobs']]
    json.dump(res, open(sys.argv[2], 'w'))


if __name__ == '__main__':
    main()
