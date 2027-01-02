# Wspólne pomocniki do rycin partii O1 (przewod-schemat, sciana-warstwy, jama-ustna-czolowy, ciesn-gardla)
import math

C = {
    'art': 'var(--fig-art,#b5443a)', 'ven': 'var(--fig-ven,#3f6c9c)', 'mix': 'var(--fig-mix,#8a5a8c)',
    'oth': 'var(--fig-oth,#6f7f4f)', 'soft': 'var(--fig-soft,#f0e2d6)', 'soft2': 'var(--fig-soft2,#dfe9d2)',
    'soft3': 'var(--fig-soft3,#f6e3b4)', 'soft4': 'var(--fig-soft4,#e3dcef)', 'musc': 'var(--fig-musc,#c9705f)',
    'bone': 'var(--fig-bone,#e9dfc8)', 'grn': 'var(--fig-grn,#4e8f3a)', 'yel': 'var(--fig-yel,#a87f0c)',
    'teal': 'var(--fig-teal,#1f8a86)', 'hi': 'var(--fig-hi,#f4d35e)', 'bg': 'var(--fig-bg,#fdfbf2)',
    'cc': 'currentColor',
}
HALO = 'paint-order:stroke;stroke:var(--fig-bg,#fdfbf2);stroke-width:3;stroke-linejoin:round'


def f(v):
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    return '0' if s == '-0' else s


class Svg:
    def __init__(self, fid, h, title):
        self.fid, self.h, self.title = fid, h, title
        self.defs, self.body = [], []

    def add(self, s):
        self.body.append(s)

    def path(self, d, fill='none', stroke=None, sw=None, op=None, fop=None, sop=None, extra=''):
        st = ['fill:%s' % C.get(fill, fill)]
        if fop is not None:
            st.append('fill-opacity:%s' % fop)
        if stroke:
            st.append('stroke:%s' % C.get(stroke, stroke))
            st.append('stroke-width:%s' % (sw if sw is not None else 2))
            st.append('stroke-linecap:round;stroke-linejoin:round')
        if sop is not None:
            st.append('stroke-opacity:%s' % sop)
        if op is not None:
            st.append('opacity:%s' % op)
        if extra:
            st.append(extra)
        self.add('<path d="%s" style="%s"/>' % (d, ';'.join(st)))

    def circle(self, x, y, r, fill='none', stroke=None, sw=1.2, fop=None, op=None, extra=''):
        st = ['fill:%s' % C.get(fill, fill)]
        if fop is not None:
            st.append('fill-opacity:%s' % fop)
        if stroke:
            st.append('stroke:%s;stroke-width:%s' % (C.get(stroke, stroke), sw))
        if op is not None:
            st.append('opacity:%s' % op)
        if extra:
            st.append(extra)
        self.add('<circle cx="%s" cy="%s" r="%s" style="%s"/>' % (f(x), f(y), f(r), ';'.join(st)))

    def ellipse(self, x, y, rx, ry, fill='none', stroke=None, sw=1.2, fop=None, op=None, extra='', rot=None):
        st = ['fill:%s' % C.get(fill, fill)]
        if fop is not None:
            st.append('fill-opacity:%s' % fop)
        if stroke:
            st.append('stroke:%s;stroke-width:%s' % (C.get(stroke, stroke), sw))
        if op is not None:
            st.append('opacity:%s' % op)
        if extra:
            st.append(extra)
        tr = ' transform="rotate(%s %s %s)"' % (f(rot), f(x), f(y)) if rot else ''
        self.add('<ellipse cx="%s" cy="%s" rx="%s" ry="%s"%s style="%s"/>' % (f(x), f(y), f(rx), f(ry), tr, ';'.join(st)))

    def text(self, x, y, lines, size=12.5, weight=650, anchor='start', op=None, halo=True, lh=None, italic=False, fill='cc', extra=''):
        """lines: str or list of str or list of (str, size, weight, op) tuples."""
        if isinstance(lines, str):
            lines = [lines]
        lh = lh or size * 1.18
        st = ['font-size:%spx' % f(size), 'font-weight:%s' % weight, 'fill:%s' % C.get(fill, fill)]
        if anchor != 'start':
            st.append('text-anchor:%s' % anchor)
        if op is not None:
            st.append('opacity:%s' % op)
        if italic:
            st.append('font-style:italic')
        if halo:
            st.append(HALO)
        if extra:
            st.append(extra)
        out = ['<text x="%s" y="%s" style="%s">' % (f(x), f(y), ';'.join(st))]
        dy = 0
        for i, ln in enumerate(lines):
            if isinstance(ln, tuple):
                t, s2, w2, o2 = (list(ln) + [None, None, None])[:4]
                sub = []
                if s2:
                    sub.append('font-size:%spx' % f(s2))
                if w2:
                    sub.append('font-weight:%s' % w2)
                if o2 is not None:
                    sub.append('opacity:%s' % o2)
                stl = ' style="%s"' % ';'.join(sub) if sub else ''
                step = (s2 or size) * 1.2 if i else 0
            else:
                t, stl, step = ln, '', (lh if i else 0)
            if i == 0:
                out.append('<tspan x="%s"%s>%s</tspan>' % (f(x), stl, t))
            else:
                out.append('<tspan x="%s" dy="%s"%s>%s</tspan>' % (f(x), f(step), stl, t))
        out.append('</text>')
        self.add(''.join(out))

    def leader(self, pts, dot=True, sw=1.1, op=.85):
        d = 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in pts)
        self.add('<path d="%s" style="fill:none;stroke:currentColor;stroke-width:%s;stroke-opacity:%s;stroke-linecap:round;stroke-linejoin:round"/>' % (d, sw, op))
        if dot:
            x, y = pts[-1]
            self.add('<circle cx="%s" cy="%s" r="2" style="fill:currentColor"/>' % (f(x), f(y)))

    def num(self, x, y, n, r=7.6, fill='bg', size=11.5):
        self.add('<circle cx="%s" cy="%s" r="%s" style="fill:%s;stroke:currentColor;stroke-width:1.3"/>' % (f(x), f(y), f(r), C.get(fill, fill)))
        self.add('<text x="%s" y="%s" style="font-size:%spx;font-weight:750;fill:currentColor;text-anchor:middle">%s</text>' % (f(x), f(y + size * 0.36), f(size), n))

    def render(self):
        out = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 %s">' % f(self.h), '<title>%s</title>' % self.title]
        if self.defs:
            out.append('<defs>' + ''.join(self.defs) + '</defs>')
        out += self.body
        out.append('</svg>')
        return '\n'.join(out) + '\n'

    def save(self, path):
        open(path, 'w', encoding='utf-8').write(self.render())


def lingrad(fid, name, x1, y1, x2, y2, stops, units='objectBoundingBox'):
    s = ''.join('<stop offset="%s" style="stop-color:%s;stop-opacity:%s"/>' % (o, C.get(c, c), a) for o, c, a in stops)
    return '<linearGradient id="%s-%s" x1="%s" y1="%s" x2="%s" y2="%s" gradientUnits="%s">%s</linearGradient>' % (
        fid, name, x1, y1, x2, y2, units, s)


def radgrad(fid, name, cx, cy, r, stops, fx=None, fy=None, units='objectBoundingBox'):
    s = ''.join('<stop offset="%s" style="stop-color:%s;stop-opacity:%s"/>' % (o, C.get(c, c), a) for o, c, a in stops)
    extra = ''
    if fx is not None:
        extra = ' fx="%s" fy="%s"' % (fx, fy)
    return '<radialGradient id="%s-%s" cx="%s" cy="%s" r="%s"%s gradientUnits="%s">%s</radialGradient>' % (
        fid, name, cx, cy, r, extra, units, s)


def smooth(pts, closed=False, t=0.5):
    """Catmull-Rom through points -> cubic Bezier path string."""
    n = len(pts)
    if n < 2:
        return ''
    P = list(pts)
    if closed:
        P = [P[-1]] + P + [P[0], P[1]]
    else:
        P = [P[0]] + P + [P[-1]]
    d = 'M%s %s' % (f(P[1][0]), f(P[1][1]))
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        c1 = (p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3)
        d += 'C%s %s %s %s %s %s' % (f(c1[0]), f(c1[1]), f(c2[0]), f(c2[1]), f(p2[0]), f(p2[1]))
    if closed:
        d += 'Z'
    return d
