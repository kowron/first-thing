# Niebo: kropkowana Droga Mleczna i gwiazdy (trzy jasności), trzy grupy migoczące, pierwsza gwiazdka z facetami jak na czubku choinki
from pioro import *
W, H = 1600, 900
rnd = random.Random(12)
band = lambda x, y: math.exp(-((y-(760-.62*x+70*math.sin(x/210)))/105)**2)            # smuga od lewego dołu do prawego góry
dark = lambda x, y: math.exp(-((y-(748-.62*x+60*math.sin(x/160+1)))/22)**2)*.75       # ciemna szczelina w środku smugi
dens = lambda x, y: .10+.9*max(0, band(x, y)-dark(x, y))*(.55+.45*math.sin(x/37+math.sin(y/29)*2))
A = stipple(box(0, 0, W, H), dens, 7.5, 62, 3, 14, 1150)
def rozsyp(n, r, seed):
    q = random.Random(seed); P = []
    while len(P) < n:
        x, y = q.uniform(0, W), q.uniform(0, H)**1.0
        if q.random() > 1-.45*y/H: continue
        if all((x-a)**2+(y-b)**2 > r*r for a, b in P): P.append((x, y))
    return P
B = rozsyp(120, 52, 5); C = rozsyp(33, 150, 9)
iskra = lambda x, y, r: f'M{num(x)} {num(y-r)}q{num(r*.1)} {num(r*.9)} {num(r)} {num(r)}q{num(-r*.9)} {num(r*.1)} {num(-r)} {num(r)}q{num(-r*.1)} {num(-r*.9)} {num(-r)} {num(-r)}q{num(r*.9)} {num(-r*.1)} {num(r)} {num(-r)}z'
svg = lambda c, t: f'<svg class="{c}" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMin slice" focusable="false">{t}</svg>'
stat = dots(A, '#dfe8ff', 1.25, .62)+dots(B, '#ffffff', 2.1, .8)
gr = [[], [], []]
for k, p in enumerate(C): gr[k % 3].append(p)
tw = ''
for k, g in enumerate(gr):
    c = ['#fff', '#ffefcf', '#dbe6ff'][k]
    tw += svg(f'mg mg{k}', dots(g[::2], c, 3.4)+dots(g[1::2], c, 2.6))
NIEBO = f'<div class="sky" aria-hidden="true">{svg("st", stat)}{tw}</div>'
NIEBO += '<button type="button" class="lampki" id="lampki" aria-label="Sznur lampek – zmień sposób świecenia"></button><div class="snow back" aria-hidden="true"></div>'

# --- pierwsza gwiazdka: osiem ramion, pionowe najdłuższe; każde ramię z jasną i ciemną ścianką
def gwiazda(R, r):
    a, b = '', ''
    for k in range(8):
        t = math.radians(-90+45*k); h = math.pi/8; L = R[k]
        tip = (L*math.cos(t), L*math.sin(t)); p = (r*math.cos(t-h), r*math.sin(t-h)); q = (r*math.cos(t+h), r*math.sin(t+h))
        f = lambda P: 'M0 0L'+'L'.join(join([num(v) for v in c]) for c in P)+'z'
        a += f([p, tip]); b += f([tip, q])
    return a, b
R8 = [54, 24, 40, 25, 66, 25, 40, 24]; a, b = gwiazda(R8, 10.5)
GW = ('<button type="button" class="star" id="gwiazda" aria-label="Pierwsza gwiazdka – pokaż gwiazdozbiory"><i class="gh"></i><i class="gr"></i>'
      f'<svg viewBox="-60 -60 120 130" focusable="false" aria-hidden="true"><path d="{a}" fill="#fff6d6"/><path d="{b}" fill="#f2bc4c"/><path d="{gwiazda([v*.42 for v in R8], 7)[0]}" fill="#fff" opacity=".7"/><circle r="5.4" fill="#fffdf4"/></svg></button>')
open('czesci/niebo.html', 'w').write(NIEBO); open('czesci/gwiazda.html', 'w').write(GW)
print('niebo', len(NIEBO), 'gwiazda', len(GW), 'kropek', len(A))
