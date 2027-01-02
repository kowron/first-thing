import sys, os, math, re, random
sys.path.insert(0, os.path.dirname(__file__))
from o1_lib import Svg, C, f, lingrad, radgrad, HALO, smooth

FID = 'jama-ustna-czolowy'
OUT = os.path.join(os.path.dirname(__file__), '../../data/notatka/fig/%s.svg' % FID)
H = 378
s = Svg(FID, H, 'Przekrój czołowy jamy ustnej: przedsionek jamy ustnej i jama ustna właściwa oddzielone zębami z wyrostkami zębodołowymi')

VEST = (C['hi'], .95)       # przedsionek
PROP = (C['ven'], .4)      # jama ustna właściwa
MUC = C['art']              # tint błony śluzowej (blady róż przez opacity)
MUC_OP = .2                 # błona śluzowa (bladoróżowa)
GUM_OP = .5                # dziąsła (intensywniejsza barwa niż reszta błony śluzowej)

s.defs.append(lingrad(FID, 'tooth', 0, 0, 1, 0, [(0, 'cc', .14), (.35, 'cc', 0), (.65, 'cc', 0), (1, 'cc', .16)]))
s.defs.append(radgrad(FID, 'tong', .5, .2, .8, [(0, 'bg', .4), (1, 'bg', 0)]))
s.defs.append(lingrad(FID, 'bone', 0, 0, 1, 1, [(0, 'bg', .35), (.5, 'bg', 0), (1, 'cc', .08)]))
s.defs.append(radgrad(FID, 'skin', .5, .45, .7, [(0, 'bg', .0), (1, 'cc', .07)]))

DY = 0


def mir(d):
    toks = re.findall(r'[MLCSQZ]|-?\d+(?:\.\d+)?', d)
    out, idx = '', 0
    for t in toks:
        if t in 'MLCSQZ':
            out += t
            idx = 0
        else:
            v = float(t)
            if idx % 2 == 0:
                v = 380 - v
            out += ('' if out[-1] in 'MLCSQZ' else ' ') + f(v)
            idx += 1
    return out


def both(d, **kw):
    s.path(d, **kw)
    s.path(mir(d), **kw)


s.add('<g transform="translate(0 24)">')
# ================= obrys przekroju (tkanki miękkie) =================
OUTL = ('M98 76C88 96 80 122 80 148C80 172 84 194 92 210C98 224 104 234 114 244C130 256 160 264 190 266'
        'C220 264 250 256 266 244C276 234 282 224 288 210C296 194 300 172 300 148C300 122 292 96 282 76'
        'C240 70 140 70 98 76Z')
s.path(OUTL, fill='soft')
s.path(OUTL, fill='url(#%s-skin)' % FID)
s.path(OUTL, stroke='cc', sw=1.8)
# linia cięcia u góry (przerywana – przekrój urwany)
s.path('M98 76C140 70 240 70 282 76', stroke='bg', sw=2.4)
s.path('M98 76C140 70 240 70 282 76', stroke='cc', sw=1.2, sop=.6, extra='stroke-dasharray:4 3')
# poduszeczka tłuszczowa policzka
both('M88 122C92 116 97 120 96 134C95 150 95 170 97 188C97 198 92 200 89 194C85 178 84 150 88 122Z', fill='soft3', stroke='cc', sw=.9, sop=.4)

# ================= kości: szczęka z podniebieniem twardym, żuchwa =================
MAXL = ('M100 73L162 73C161 84 160 94 164 104C172 106 182 106 190 105L190 114C178 114 166 118 157 126'
        'C150 132 146 138 140 143L112 143C110 136 108 128 105 118C102 106 100 90 100 73Z')
both(MAXL, fill='bone', stroke='cc', sw=1.5)
both(MAXL, fill='url(#%s-bone)' % FID)
# zatoka szczękowa (tło, powietrze)
SIN = 'M113 73C111 81 112 88 117 92C126 97 143 96 150 90.5C153 86 153 80 152 73Z'
both(SIN, fill='bg', stroke='cc', sw=1, sop=.4)
both(SIN, fill='cc', fop=.05)
# jama nosowa (tło)
NAS = 'M190 73L162 73C161 84 160 94 164 104C172 106 182 106 190 105Z'
both(NAS, fill='bg')
both(NAS, fill='cc', fop=.06)
both('M162 73C161 84 160 94 164 104C172 106 182 106 190 105', stroke='cc', sw=1.2, sop=.55)
s.path('M190 73L190 105', stroke='cc', sw=2.6, sop=.45)
both('M162.5 80C170 79 175 84 174 90C172 96 167 97 163 96', fill='cc', fop=.1, stroke='cc', sw=1, sop=.4)

MANL = 'M112 179C108 192 104 210 106 224C108 236 124 241 136 234C144 226 145 200 140 179Z'
both(MANL, fill='bone', stroke='cc', sw=1.5)
both(MANL, fill='url(#%s-bone)' % FID)
# kość gąbczasta – kropki
rng = random.Random(5)
for (x0, x1, y0, y1, n) in [(103, 158, 108, 140, 12), (110, 140, 204, 232, 10)]:
    for i in range(n):
        x, y = rng.uniform(x0, x1), rng.uniform(y0, y1)
        if x0 == 103 and (110 < x < 154 and y < 106):
            continue
        r = rng.uniform(.7, 1.3)
        s.circle(x, y, r, fill='cc', fop=.13)
        s.circle(380 - x + rng.uniform(-2, 2), y + rng.uniform(-2, 2), r, fill='cc', fop=.13)

# ================= jama ustna właściwa (język na wierzchu) =================
PROPD = ('M152 209C147 204 143 197 141 188L140 176L140 148L144 146C150 140 155 133 161 128'
         'C169 122 179 119 190 119C201 119 211 122 219 128C225 133 230 140 236 146L240 148L240 176L239 188'
         'C237 197 233 204 228 209Z')
s.path(PROPD, fill='bg')
s.path(PROPD, fill=PROP[0], fop=PROP[1])

# błona śluzowa podniebienia twardego (gruba, zrośnięta z okostną)
PALM = ('M140 143C146 138 150 132 157 126C166 118 178 114 190 114L190 119.5C179 119.5 169 122.5 161 128.5'
        'C155 133.5 150 140 144.5 146.5Z')
both(PALM, fill=MUC, fop=MUC_OP, stroke='cc', sw=.8, sop=.55)

# ================= przedsionek =================
VESTL = ('M106 121C109 128 110 136 111.5 144L112.5 147C111 150 111 154 111.5 156C111.5 160 111.5 165 111.5 167C111 170 111.2 174 113 177L111.5 179C110.5 186 109.5 191 106.5 197'
         'C102 186 100.5 172 100.5 160C100.5 146 102 132 106 121Z')
both(VESTL, fill='bg')
both(VESTL, fill=VEST[0], fop=VEST[1])

# ================= dziąsła (pod zębami – korzenie i korony przykrywają brzeg wewnętrzny) =================
GUM = dict(fill=MUC, fop=GUM_OP, stroke='cc', sw=.8, sop=.5)
for d in ('M106 121C109 128 110 136 111.5 144L113 147.5L116 147C115.6 143 115.4 140 115.2 137C114.8 132 113.5 128 111 125C109.5 123.5 108 122 106 121Z',  # górne, policzkowe
          'M116 176.5L113 177L111.5 179C110.5 186 109.5 191 106.5 197C108.5 195.5 110.5 193 112 190.5C113.5 188 114.6 185 115.2 182C115.6 180 115.8 178 116 176.5Z',  # dolne, policzkowe
          'M136.5 146.5L137.5 142.5C140.5 142.3 143 143.8 144.8 146.3C143.6 148.6 142 149.8 140.6 150.2C140 148.5 138.6 147.2 136.5 146.5Z',  # górne, podniebienne
          'M136.5 176L141 175.5C141.3 183 142.5 190 144.5 196L141.5 197C139.5 193 138 189 137.5 186Z'):  # dolne, językowe
    both(d, fill='bg')
    both(d, **GUM)
# błona śluzowa po stronie językowej części zębodołowej (blada) – przechodzi w błonę dna
both('M144.5 196C146.5 201 149 205 152 208.5L149 210C146 207 143.5 202.5 141.5 197Z', fill=MUC, fop=MUC_OP, stroke='cc', sw=.6, sop=.4)

# ================= zęby trzonowe =================
UROOT = 'M115 147C114 134 115 124 118 118C121 115 123 120 123 130L125 140L127 128C128 119 131 115 134 118C137 124 138 134 137 147Z'
UCROWN = 'M115 146C112 148 111 152 111.5 156C112 160 115 162 118.5 162C121.5 162 123.5 159.5 126 158.5C128.5 159.5 130.5 162 133.5 162C137 162 140 160 140.5 156C141 152 140 148 137 146Z'
LROOT = 'M115 176C114 190 115 200 118 206C121 209 123 204 123 194L125 184L127 196C128 205 131 209 134 206C137 200 138 190 137 176Z'
LCROWN = 'M115 177C112 175 111 171 111.5 167C112 163 115 161 118.5 161C121.5 161 123.5 163.5 126 164.5C128.5 163.5 130.5 161 133.5 161C137 161 140 163 140.5 167C141 171 140 175 137 177Z'
for d in (UROOT, LROOT):
    both(d, fill='bone', stroke='cc', sw=1.1)
    both(d, fill='soft3', fop=.35)
for d in (UCROWN, LCROWN):
    both(d, fill='bg', stroke='cc', sw=1.4)
    both(d, fill='url(#%s-tooth)' % FID)
# miazga (zarys)
both('M120 150C121 142 124 138 126 140C128 138 131 142 132 150C129 153 123 153 120 150Z', fill=MUC, fop=.16, stroke='cc', sw=.7, sop=.35)
both('M120 172C121 180 124 184 126 182C128 184 131 180 132 172C129 169 123 169 120 172Z', fill=MUC, fop=.16, stroke='cc', sw=.7, sop=.35)

# ================= policzek: błona śluzowa i mięsień policzkowy =================
BUCC = 'M104 113C96 130 94 148 94 162C94 176 96 192 104 208'
both(BUCC, stroke='cc', sw=6.6, extra='stroke-linecap:butt')
both(BUCC, stroke='musc', sw=4.8, extra='stroke-linecap:butt')
both(BUCC, stroke='bg', sw=.9, sop=.35, extra='stroke-dasharray:1.5 3.5;stroke-linecap:butt')
CHM = 'M105.5 121C100 134 98.5 148 98.5 160C98.5 174 100 187 106 197.5'
both(CHM, stroke='bg', sw=2.6)
both(CHM, stroke=MUC, sw=2.6, sop=.3)

# ================= dno: ślinianki, przepona jamy ustnej =================
SUBM = 'M124 238C128 230 144 230 150 238C154 245 146 252 136 252C126 252 120 245 124 238Z'
both(SUBM, fill=C['oth'], fop=.32, stroke='cc', sw=1, sop=.55)
MYL = 'M140 218C150 230 168 239 190 241'
both(MYL, stroke='cc', sw=7.4)
both(MYL, stroke='musc', sw=5)
s.path('M190 236.5L190 245.5', stroke='cc', sw=1.3, sop=.7)
SUBL = 'M146 214C148 209 156 208 160 212C163 216 160 222 154 222C148 222 144 219 146 214Z'
both(SUBL, fill=C['oth'], fop=.5, stroke='cc', sw=1.1)
for (x, y) in [(150, 215), (155, 213), (156, 218)]:
    s.circle(x, y, 1.3, fill='cc', fop=.15)
    s.circle(380 - x, y, 1.3, fill='cc', fop=.15)
# błona śluzowa dna (cienka, nad ślinianką)
both('M149 210C152 208 155 207 158 207', stroke='bg', sw=2.2)
both('M149 210C152 208 155 207 158 207', stroke=MUC, sw=2.2, sop=.3)

# ================= język =================
TONG = ('M190 134C174 134 161 139.5 154.5 149C149 156.5 147 165 148 173C149 186 152 197 158 207'
        'C165 220 176 230 190 234C204 230 215 220 222 207C228 197 231 186 232 173C233 165 231 156.5 225.5 149'
        'C219 139.5 206 134 190 134Z')
s.path(TONG, fill='bg')
s.path(TONG, fill='musc', fop=.42)
s.path(TONG, fill='url(#%s-tong)' % FID)
for k in (-3, -2, -1, 1, 2, 3):
    x = 190 + k * 10
    s.path('M%s %sC%s %s %s %s %s %s' % (f(x), f(136 + abs(k) * 3), f(x + k * 1.5), f(168), f(x - k * 1.5), f(206), f(190 + k * 4), f(230 - abs(k) * 2)),
           stroke='cc', sw=.8, sop=.16)
for y in (150, 166, 182, 198, 214):
    half = {150: 34, 166: 38, 182: 37, 198: 31, 214: 22}[y]
    s.path('M%s %sC%s %s %s %s %s %s' % (f(190 - half), f(y), f(190 - half / 2), f(y - 3), f(190 + half / 2), f(y - 3), f(190 + half), f(y)), stroke='cc', sw=.8, sop=.14)
s.path('M190 136L190 232', stroke='cc', sw=1.2, sop=.35)
s.path(TONG, stroke='cc', sw=1.7)
s.path('M165 143C177 137.5 203 137.5 215 143', stroke='bg', sw=2.2, sop=.45)

# kontury jam
both(VESTL, stroke='cc', sw=1.1)
both('M152 209C147 204 143 197 141 188L140 176', stroke='cc', sw=.8, sop=.5)

# ================= podpisy =================
LX, RX = 8, 304
def pill(x, y, lines, col, op):
    w = 74
    h = 15 * len(lines) + 6
    s.add('<rect x="%s" y="%s" width="%s" height="%s" rx="7" style="fill:%s;fill-opacity:%s;stroke:currentColor;stroke-width:1.3"/>' % (f(x), f(y), f(w), f(h), col, op))
    s.text(x + w / 2, y + 15, lines, size=12.5, weight=700, anchor='middle', halo=False, lh=14.6)

# lewa strona rysunku (prawa strona ciała): przedsionek i jego ściany
s.text(LX, 36, ['wyrostek', 'zębodołowy', 'szczęki'])
s.leader([(LX + 70, 47), (126, 106)])
s.text(LX, 92, ['policzek'])
s.leader([(LX + 54, 88), (93, 106)])
s.text(LX, 120, ['sklepienie', 'przedsionka', 'górne'])
s.leader([(LX + 66, 116), (106.3, 123.5)])
s.text(LX, 174, ['mięsień', 'policzkowy'])
s.leader([(LX + 54, 170), (95.2, 144)])
pill(4, 200, ['przedsionek', 'jamy ustnej'], VEST[0], VEST[1])
s.leader([(78, 218), (105.5, 168)])
s.text(LX, 266, ['sklepienie', 'przedsionka', 'dolne'])
s.leader([(LX + 66, 262), (106, 193.5)])
s.text(LX, 330, ['część zębodołowa żuchwy'])
s.leader([(100, 318), (124, 216)])

# u góry: podniebienie twarde (linia przez jamę nosową do kości podniebienia)
s.text(180, 50, ['podniebienie twarde'], anchor='middle')
s.leader([(178, 55), (178, 110)])

# napis wprost na języku
s.text(190, 194, ['język'], anchor='middle')

# prawa strona rysunku (lewa strona ciała): jama ustna właściwa i jej ściany
s.text(RX, 36, ['jama', 'nosowa'])
s.leader([(RX - 2, 40), (206, 88)])
pill(RX - 4, 62, ['jama ustna', 'właściwa'], PROP[0], PROP[1] + .06)
s.leader([(RX - 4, 80), (208, 128)])
s.text(RX, 142, ['zęby', 'trzonowe'])
s.leader([(RX - 2, 140), (256, 153.5)])
s.leader([(RX - 2, 150), (256, 169.5)])
s.text(RX, 196, ['dziąsło'])
s.leader([(RX - 2, 192), (267.4, 183.5)])
s.text(RX, 228, ['dno jamy', 'ustnej'])
s.leader([(RX - 2, 232), (226.3, 205.5)])
s.text(RX, 266, ['ślinianka', 'podjęzykowa'])
s.leader([(RX - 2, 268), (231.5, 217.5)])
s.text(RX - 5, 302, ['przepona', 'jamy ustnej', ('mm. żuchwowo-', 11.5, 500, .8), ('-gnykowe', 11.5, 500, .8)])
s.leader([(RX - 7, 300), (214, 240)])
s.add('</g>')

# orientacja
s.text(190, 16, [('przekrój czołowy (na wysokości zębów trzonowych) – widok od przodu', 11.5, 600, .72)], anchor='middle', halo=False)
s.text(118, 36, [('prawa', 11.5, 600, .6)], anchor='middle', halo=False)
s.text(262, 36, [('lewa', 11.5, 600, .6)], anchor='middle', halo=False)

s.save(OUT)
print('ok', OUT)
