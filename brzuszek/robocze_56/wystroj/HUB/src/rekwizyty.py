# Rekwizyty: sanki z pięcioma tomami Bochenka, gwiazda kolędnicza na kiju, pełnia, małe chaty, płot
from pioro import *
P = lambda t, step=.8: poly(t, step)
D = lambda g, e=.4, c=45: dgeom(g, e, c)
M = lambda P_: 'M'+join([num(v) for v in P_[0]])+''.join('L'+join([num(v) for v in p]) for p in P_[1:])
cz = lambda s: re.sub(r'(?<=\d)\.0+(?=\D)', '', re.sub(r'(\.\d*?[1-9])0+(?=\D)', r'\1', s))
# ================= sanki; (0,0) = środek płóz na śniegu =================
defs = []
PL = 'M-70-3H46C62-3 72-13 71-26 70-34 60-35 58-28'
def ploza(dx, dy, a, b): return f'<g transform="translate({dx} {dy})" fill="none" stroke-linecap="round"><path d="{PL}" stroke="#1b1424" stroke-width="7" opacity=".35" transform="translate(0 1.6)"/><path d="{PL}" stroke="{a}" stroke-width="5.4"/><path d="{PL}" stroke="{b}" stroke-width="1.5" transform="translate(-.6-1.2)"/><path d="M-70-.6H46C56-.6 64-5 69-13" stroke="#8d93b4" stroke-width="1.5"/></g>'.replace('(-.6-1.2)', '(-.6 -1.2)')
s = [ploza(9, -7, 'var(--w3)', 'var(--w2)')]
s.append('<path d="M-46-9V-26M-6-9V-26M34-9V-26" stroke="var(--w3)" stroke-width="5"/>')
s.append(f'<path d="{M([(-68,-21),(52,-21),(63,-30),(-57,-30)])}z" fill="var(--w1)"/><path d="M-65-24H55.700M-61.500-27H59" stroke="var(--w3)" stroke-width="1"/><path d="M-68-21H52V-16.500H-68z" fill="var(--w2)"/><path d="M52-21l11-9v4.500l-11 9z" fill="var(--w3)"/><path d="M-68-20.300H52" stroke="var(--w5)" stroke-width="1" opacity=".7"/>')
s.append(ploza(0, 0, 'var(--w2)', 'var(--w1)')); s.append('<path d="M-52-5V-17M-12-5V-17M28-5V-17" stroke="var(--w2)" stroke-width="5"/><path d="M-53.500-5V-17M-13.500-5V-17M26.500-5V-17" stroke="var(--w1)" stroke-width="1.4"/>')
# tomy: grzbiety w kolorach pięciu działów, z prawej widać kartki
KS = [('V', '#1d5a41', '#0c3021', 100, 15.5, -57), ('IV', '#c04c41', '#7b2433', 97, 14.5, -53.5), ('III', '#6759ee', '#3a2ec2', 101, 16, -58), ('II', '#10966f', '#06684f', 95, 14, -53), ('I', '#b9740f', '#6d4206', 98, 15, -56)]
y = -30.5; dx, dy = 13, -10; top = None
for q, (rz, c, c2, w, h, x) in enumerate(KS):
    y1 = y-h; kr = 1.7
    # strona prawa: okładki i kartki
    s.append(f'<path d="{M([(x+w-1,y),(x+w+dx,y+dy),(x+w+dx,y1+dy),(x+w-1,y1)])}z" fill="{c2}"/><path d="{M([(x+w,y-2.2),(x+w+dx-1.500,y+dy-1.200),(x+w+dx-1.500,y1+dy+2.600),(x+w,y1+2.200)])}z" fill="#f3e6cb"/><path d="{M([(x+w,y-5),(x+w+dx-1.5,y+dy-4)])}{M([(x+w,y-8),(x+w+dx-1.5,y+dy-7)])}{M([(x+w,y-11),(x+w+dx-1.5,y+dy-10)])}" stroke="#cdb48a" stroke-width=".8"/>')
    i = f'ks{q}'; defs.append(lin(i, 0, 0, 0, 1, [(0, mix(c, '#ffffff', .22)), (.25, c), (1, c2)], units=False))
    s.append(f'<rect x="{num(x)}" y="{num(y1)}" width="{w}" height="{h}" rx="2.6" fill="url(#{i})"/>')
    s.append(f'<path d="M{num(x+6)} {num(y1+.6)}v{num(h-1.2)}M{num(x+9)} {num(y1+.6)}v{num(h-1.2)}M{num(x+w-6)} {num(y1+.6)}v{num(h-1.2)}M{num(x+w-9)} {num(y1+.6)}v{num(h-1.2)}" stroke="#f0c667" stroke-width="1.1" opacity=".9"/>')
    s.append(f'<text x="{num(x+13)}" y="{num(y1+h*.5+2.9)}" class="kt">Bochenek</text><text x="{num(x+w-13)}" y="{num(y1+h*.5+3.1)}" class="kr">{rz}</text>')
    y = y1; top = (x, y1, w)
x, y1, w = top
s.append(f'<path d="{M([(x,y1+.8),(x+dx,y1+dy),(x+w+dx,y1+dy),(x+w,y1+.8)])}z" fill="#c98322"/>')
# wstążka: przez grzbiety, wierzch, kokarda
yb = -30.5; s.append(f'<path d="M9.500 {num(yb)}V{num(y1)}l{dx}{dy}h6.500l{-dx} {-dy}V{num(yb)}z" fill="#c8323c"/><path d="M9.500 {num(yb)}V{num(y1)}h2V{num(yb)}z" fill="#ef6a63"/>')
sg = P(f'{x-3},{y1+3} {x+1},{y1-3} {x+10},{y1-10} {x+24},{y1-14.5} {x+44},{y1-13.5} {x+57},{y1-15} {x+63},{y1-10} {x+60},{y1-3} {x+52},{y1+2.5} {x+44},{y1+.5} {x+36},{y1+4} {x+27},{y1+1} {x+18},{y1+5} {x+8},{y1+1.5}')
sg2 = P(f'{x+79},{y1+1} {x+84},{y1-8} {x+92},{y1-13.5} {x+103},{y1-14} {x+112},{y1-10} {x+112},{y1-5} {x+104},{y1+.5} {x+97},{y1+4.5} {x+90},{y1+2} {x+84},{y1+4}')
s.append(relief('sgS', D(unary_union([sg, sg2]), .35), 'var(--t1)', (-.4, -.92), 'var(--t3)', None, '#fff', s=3.4, st=6, hw=.8, hop=.9, defs=defs, stip='kC'))
kx, ky = 20, y1-7
s.append(f'<g transform="translate({kx} {num(ky)})"><path d="M0 0C-7-13-22-15-24-7-25 0-11 4 0 0zM0 0C5-13 19-17 23-9 25-2 12 4 0 0z" fill="#d23f46"/><path d="M-3-2C-9-9-18-11-20-6-20-3-11 0-3-2zM3-2C7-9 15-12 19-8 20-4 11 0 3-2z" fill="#8e1d2e"/><path d="M-1 1C-7 5-12 9-13 15L-8 13-5 16C-4 10-1 6 1 2zM1 1C6 4 11 7 13 13L8 12 6 16C4 10 2 6 0 2z" fill="#b92c38"/><path d="M-4-3Q0-6 4-3 5 0 3 3 0 5-3 3-5 0-4-3z" fill="#ec6a62"/></g>')
SN2 = [P('-73,-20 -70,-25 -62,-28.5 -57,-26 -58,-21 -63,-18.5 -68,-16'), P('46,-19 50,-25 58,-30 66,-30.5 65,-26 58,-20 52,-16'), P('54,-31 57,-36.5 65,-38 72,-33 74,-27 70,-28 65,-32 60,-31')]
s.append(f'<path d="{D(unary_union(SN2),.35)}" fill="var(--t1)"/><path d="{D(unary_union([crescent(g,-.8,-2.2,0,.2) for g in SN2]),.35)}" fill="var(--t3)"/>')
LINA = '<path d="M60-29C76-27 82-14 90-4 96 3 108 4 118-1 130-7 140-2 138 5 136 11 122 10 124 3" fill="none" stroke="#1b1424" stroke-width="3" opacity=".3" transform="translate(1 2)"/><path d="M60-29C76-27 82-14 90-4 96 3 108 4 118-1 130-7 140-2 138 5 136 11 122 10 124 3" fill="none" stroke="#d8b47c" stroke-width="2.2" stroke-linecap="round"/><path d="M60-29C76-27 82-14 90-4 96 3 108 4 118-1 130-7 140-2 138 5 136 11 122 10 124 3" fill="none" stroke="#7d5a37" stroke-width="2.2" stroke-dasharray=".8 2.4" opacity=".7"/>'
SANKI = f'<svg viewBox="-80 -150 226 164" focusable="false" aria-hidden="true"><defs>{cz("".join(defs))}</defs>{cz("".join(s))}{LINA}</svg>'

# ================= gwiazda kolędnicza; pole 120x120, środek (0,0) =================
def ramiona(n, R, r, rot=0):
    a, b = '', ''
    for k in range(n):
        t = math.radians(-90+rot+360/n*k); h = math.pi/n; tip = (R*math.cos(t), R*math.sin(t)); p = (r*math.cos(t-h), r*math.sin(t-h)); q = (r*math.cos(t+h), r*math.sin(t+h))
        a += M([(0, 0), p, tip])+'z'; b += M([(0, 0), tip, q])+'z'
    return a, b
g = []; r = random.Random(7)
fr = ''.join(f'M{num(math.cos(a)*22)} {num(math.sin(a)*22)}L{num(math.cos(a+r.uniform(-.05,.05))*rr)} {num(math.sin(a)*rr)}' for a in np.linspace(0, 2*math.pi, 64, endpoint=False) for rr in (r.uniform(33, 38),))
a1, b1 = ramiona(8, 40, 19, 22.5); a2, b2 = ramiona(8, 50, 20)
g.append(f'<path d="{fr}" stroke="#fff3d6" stroke-width="2.3" stroke-linecap="round"/>')
g.append(f'<path d="{a1}" fill="#3aa981"/><path d="{b1}" fill="#176a55"/><path d="{a2}" fill="#f0565a"/><path d="{b2}" fill="#ab1f35"/>')
g.append(f'<path d="{ramiona(8,33,11)[0]}" fill="#ffd57c" opacity=".9"/><path d="{ramiona(8,33,11)[1]}" fill="#f0a93a" opacity=".9"/>')
g.append('<path d="'+''.join(f'M{num(50*math.cos(t))} {num(50*math.sin(t))}h.1' for t in [math.radians(-90+45*k) for k in range(8)])+'" stroke="#ffe39a" stroke-width="7" stroke-linecap="round"/>')
g.append('<circle r="16.500" fill="#8e1d2e"/><circle r="14.800" fill="url(#kgS)"/>')
pt = 'M0 0C-3.600-3.600-3.600-9.400 0-12.800 3.600-9.400 3.600-3.600 0 0z'
g.append('<g fill="#c8323c">'+''.join(f'<path d="{pt}" transform="rotate({60*k})"/>' for k in range(6))+'</g><path d="'+''.join(f'M{num(9.5*math.cos(t))} {num(9.5*math.sin(t))}h.1' for t in [math.radians(-60+60*k) for k in range(6)])+'" stroke="#176a55" stroke-width="3.400" stroke-linecap="round"/><circle r="2.200" fill="#fff3c4"/>')
KGD = rad('kgS', 0, 0, 15, [(0, '#fffbe4'), (.55, '#ffe08a'), (1, '#ffb23e')])
KGW = f'<svg viewBox="-60 -60 120 120" focusable="false" aria-hidden="true"><defs>{KGD}</defs>{cz("".join(g))}</svg>'
# kij z kolorowymi wstążkami (część tła); (0,0) = miejsce wbicia w śnieg, środek gwiazdy w (4,-128)
KIJ = ('<path d="M0 1L4-124" stroke="var(--w4)" stroke-width="5.400" stroke-linecap="round"/><path d="M-.6 0L3.300-124" stroke="var(--w1)" stroke-width="2.600" stroke-linecap="round"/>'
       '<path d="M4-96C-3-88-12-84-14-72-16-62-11-55-15-45-13-44-10-44-8-45-5-55-10-61-8-71-6-81 2-84 6-94z" fill="#c8323c"/><path d="M5-96C10-86 18-82 19-70 20-61 15-55 18-46 16-45 13-45 12-47 9-56 14-62 13-70 12-79 6-83 3-93z" fill="#f0b941"/><path d="M4-96C4-86 9-80 8-69 7-60 3-56 5-48 3-47 1-47 0-48-2-56 2-61 2-69 2-79-1-84 1-94z" fill="#2f8f70"/><circle cx="4" cy="-96" r="4" fill="#ffe08a"/>'
       f'<path d="{D(P("-12,3 -7,-4 -1,-6.5 6,-4 12,3 4,5 -5,5"),.3)}" fill="var(--t1)"/><path d="{D(P("-2,4 5,1.5 9,.5 12,3 4,5"),.3)}" fill="var(--t3)"/>')
KIJ = cz(KIJ)

# ================= pełnia (r = 50): morza w prawdziwym układzie, obrócone jak przy wschodzie =================
bl = lambda x, y, a, b, rot=0: affinity.translate(affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 20), a, b), rot), x, y)
MO = unary_union([bl(-15, -23, 14.5, 13), bl(-31, -8, 8, 17, 8), bl(-36, 6, 7, 12, -10), bl(-25, 6, 9, 7), bl(10, -20, 9, 8.4), bl(20, -7, 11, 8.6, 20), bl(12, -11, 6, 6), bl(31, 5, 5.8, 9, -14), bl(22, 12, 4.8, 4.6), bl(-8, 19, 9.5, 7.4, 10), bl(-15, 12, 7, 6), bl(2, -9, 4.2, 3.6)])
MO = MO.buffer(2.6).buffer(-2.6)
MO = unary_union([MO, bl(36, -14, 4.2, 5.8, 8), bl(-25, 21, 5.4, 5), bl(-2, -40.5, 20, 2.3, 3), bl(-10, 3, 4, 3)])
nz = noise1(8, 24); c_ = []
for q in polys(MO):
    R_ = resample(np.array(q.exterior.coords), max(24, int(q.length/1.6))); N_ = normals(R_); n_ = len(R_)-1; c_.append(Polygon([tuple(R_[k]+N_[k]*nz(k/n_)*1.7) for k in range(n_)]).buffer(0))
MO = unary_union(c_).buffer(1.2).buffer(-1.2).intersection(Point(0, 0).buffer(48.5))
JD = unary_union([bl(-17, -23, 10, 8.5), bl(-32, -4, 5, 15, 8), bl(9, -20, 6.4, 5.6), bl(21, -7, 7.5, 5.2, 20), bl(31, 6, 3.6, 5.6, -14), bl(-9, 19, 6, 4.4, 10), bl(36, -14, 2.6, 3.8, 8), bl(-25, 21, 3.2, 3)]).buffer(2).buffer(-2)
pr_ = ''.join(f'M{num(-4.5+math.cos(a)*4)} {num(35+math.sin(a)*4)}L{num(-4.5+math.cos(a)*l)} {num(35+math.sin(a)*l)}' for a, l in ((-2.0, 26), (-1.45, 40), (-1.05, 30), (-.5, 22), (-2.55, 24), (.2, 14), (3.0, 16)))
KS_ = (f'<svg viewBox="-54 -54 108 108" focusable="false" aria-hidden="true"><defs>{rad("ksT", -12, -14, 72, [(0, "#fffef6"), (.55, "#fff6de"), (.85, "#f1dfc2"), (1, "#dcc3ac")])}<clipPath id="ksC"><circle r="50"/></clipPath></defs>'
       f'<g transform="rotate(-24)" clip-path="url(#ksC)"><circle r="50" fill="url(#ksT)"/><path d="{D(MO,.45,80)}" fill="#dccbbb" opacity=".78"/><path d="{D(JD,.5,80)}" fill="#c4afa6" opacity=".55"/><path d="{D(MO.buffer(-1.5),.6,80)}" fill="url(#kC)" opacity=".5"/><path d="{pr_}" stroke="#fffdf4" stroke-width="1.300" opacity=".6"/>'
       '<path d="M-4.500 35h.1M6 40h.1" stroke="#fffef8" stroke-width="4.400" stroke-linecap="round"/><path d="M-15.500-8h.1M14 27h.1M27 26h.1M-34 30h.1M28-30h.1" stroke="#fffef8" stroke-width="3" stroke-linecap="round"/><path d="M-29.500-9h.1M-26-26h.1M-14-36h.1M-20 33h.1M20 38h.1M38 20h.1M2 24h.1" stroke="#fffef8" stroke-width="2" stroke-linecap="round"/></g>'
       '<g class="kf" clip-path="url(#ksC)"><circle class="kc" r="50.500" fill="var(--kcien)"/></g></svg>')
KS_ = cz(KS_)

# ================= mała chata do doliny; (0,0) = środek podstawy, szer. ok. 64 =================
def mala(v):
    a = -1 if v else 1
    return cz(f'<g{" transform=\"scale(-1 1)\"" if v else ""}><path d="M-26-1L-12 1 30-1V-15H-26z" fill="var(--w3)"/><path d="M-27-13L-19.500-35-11-13V1L-27-1z" fill="var(--w2)"/><path d="M-26.500-9.500h15.500M-26.500-5h15.500M-11-10h41M-11-5.500h41" stroke="var(--w4)" stroke-width=".9" opacity=".7"/>'
              f'<path d="M-22.500-11h6.500v6.500h-6.500zM-5-12h8v7h-8zM13-12h8v7h-8z" fill="#ffcf6e"/><path d="M-19.200-11v6.500M-1-12v7M17-12v7M-22.500-8h6.500M-5-9h8M13-9h8" stroke="var(--w4)" stroke-width=".9"/>'
              f'<path d="{D(P("-20,-39* 0,-40.5 20,-39* 26,-32 35,-13.5 33,-10.5 24,-11.5 14,-10 4,-11.5 -5,-10 -11,-11* -15,-24"),.35)}" fill="var(--t2)"/><path d="{D(P("-20,-39* 0,-40.5 20,-39* 26,-32 28,-27 10,-31 -8,-29 -16,-28"),.35)}" fill="var(--t1)"/><path d="{D(P("-11,-11* -5,-10 4,-11.5 14,-10 24,-11.5 33,-10.5 35,-13.5 24,-15.5 8,-14.5 -11,-14.5"),.35)}" fill="var(--t3)"/><path d="{D(P("-20,-39* -23,-37 -29,-22 -34,-11 -32,-9 -27,-13 -19,-34.5"),.3)}" fill="var(--t1)"/><path d="M12-47h6v9h-6z" fill="var(--k2)"/><path d="M11-48q4-3 8 0v2h-8z" fill="var(--t1)"/></g>')
def plot(P_, seed=2):
    """płot z żerdzi: słupki co ~30, dwie żerdzie, śnieg na wierzchu"""
    r = random.Random(seed); L = resample(line(spline(P_, closed=False), 2), max(3, int(LineString(P_).length/29))); o1, o2, sn = '', '', ''
    pt = []
    for x, y in L:
        h = 19*r.uniform(.92, 1.1); q = r.uniform(-1.4, 1.4); o1 += f'M{num(x)} {num(y+2)}l{num(q)} {num(-h-2)}'; pt.append((x, y, h, q)); sn += f'M{num(x+q-1.6)} {num(y-h-.6)}h3.200'
    for a, b in zip(pt, pt[1:]):
        for f_ in (.42, .82):
            o2 += f'M{num(a[0]-3)} {num(a[1]-a[2]*f_+r.uniform(-1,1))}L{num(b[0]+3)} {num(b[1]-b[2]*f_+r.uniform(-1,1))}'
    return cz(f'<path d="{o1}" stroke="var(--w4)" stroke-width="4.400" stroke-linecap="round"/><path d="{o2}" stroke="var(--w3)" stroke-width="3" stroke-linecap="round"/><path d="{o2}" stroke="var(--t2)" stroke-width="1.700" stroke-linecap="round" transform="translate(0-1.500)"/><path d="{sn}" stroke="var(--t1)" stroke-width="3" stroke-linecap="round"/>')
if __name__ == '__main__':
    import kropki
    print('sanki', len(SANKI), 'gwiazda', len(KGW), 'kij', len(KIJ), 'księżyc', len(KS_), 'mała', len(mala(0)), 'płot', len(plot([(0, 0), (60, -6), (120, 2)])))
    V = '--w1:#9a6242;--w2:#6e402f;--w3:#472a2b;--w4:#2c1b26;--w5:#d2a878;--k1:#8b8fae;--k2:#646a92;--t1:#f6f7ff;--t2:#d6ddf4;--t3:#aebbe3;--t4:#8594cc;--kcien:#8579b1'
    open('t/re.html', 'w').write(f'<style>:root{{{V}}}body{{margin:0;background:#a59ccb;position:relative}}.kt{{font:600 8.6px "Fraunces",Georgia,serif;fill:#ffe9b8}}.kr{{font:700 8.8px "Fraunces",Georgia,serif;fill:#ffe9b8;text-anchor:end}}.kf{{display:none}}body>svg{{position:absolute}}</style><svg width="0" height="0"><defs>{kropki.DEFS}</defs></svg><div style="position:absolute;left:0;top:250px;width:900px;height:110px;background:#e3e7f8"></div>'
      + SANKI.replace('<svg', '<svg style="left:10px;top:60px;width:452px;height:328px;overflow:visible"')+f'<svg style="left:420px;top:20px;width:260px;height:320px;overflow:visible" viewBox="-60 -150 130 160">{KIJ}</svg>'+KGW.replace('<svg', '<svg style="left:428px;top:-56px;width:240px;height:240px;overflow:visible"')+KS_.replace('<svg', '<svg style="left:700px;top:6px;width:190px;height:190px"')
      + f'<svg style="left:660px;top:190px;width:240px;height:170px" viewBox="-40 -60 120 85">{mala(0)}<g transform="translate(20 20)">{plot([(-55, 0), (0, -4), (55, 0)])}</g></svg>')
