import sys, os, math, random
sys.path.insert(0, os.path.dirname(__file__))
from o1_lib import Svg, C, f, lingrad, radgrad, HALO

FID = 'przewod-schemat'
OUT = os.path.join(os.path.dirname(__file__), '../../data/notatka/fig/%s.svg' % FID)
H = 764
s = Svg(FID, H, 'Schemat przewodu pokarmowego: kolejne odcinki od jamy ustnej do odbytu i duże gruczoły z miejscami ujścia')

# kolory działów
G_HEAD = C['soft4']   # jelito głowowe
G_FORE = C['soft3']   # jelito przednie
G_MID = C['soft2']    # jelito środkowe (cienkie)
G_HIND = C['soft']    # jelito tylne (grube)
GLAND = C['oth']

s.defs.append(lingrad(FID, 'body', 0, 0, 0, 1, [(0, 'cc', .055), (1, 'cc', .025)]))
s.defs.append(radgrad(FID, 'liver', .38, .3, .8, [(0, 'musc', .40), (1, 'musc', .72)]))
s.defs.append('<marker id="%s-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto"><path d="M0 0L10 5L0 10Z" style="fill:currentColor"/></marker>' % FID)
s.defs.append(radgrad(FID, 'stom', .45, .3, .7, [(0, 'bg', .6), (1, 'bg', 0)]))

SMALL = (11.5, 500, .8)


def tube(d, w, col, ow=1.7, hl=True, cap='round', haustra=None):
    s.path(d, stroke='cc', sw=w + 2 * ow, extra='stroke-linecap:%s' % cap)
    s.path(d, stroke=col, sw=w, extra='stroke-linecap:%s' % cap)
    if haustra:
        s.path(d, stroke='cc', sw=w - 1, sop=.2, extra='stroke-linecap:butt;stroke-dasharray:%s' % haustra)
    if hl:
        s.path(d, stroke='bg', sw=max(1.3, w * .26), sop=.6, extra='stroke-linecap:%s' % ('butt' if cap == 'butt' else 'round'))


def lobes(cx, cy, rx, ry, n, seed, rmin=1.4, rmax=2.3):
    r = random.Random(seed)
    for i in range(n):
        a = r.uniform(0, 2 * math.pi)
        k = math.sqrt(r.uniform(0, 1)) * .8
        s.circle(cx + rx * k * math.cos(a), cy + ry * k * math.sin(a), r.uniform(rmin, rmax), fill='cc', fop=.12)


def smooth_segs(pts, t=0.5):
    """Catmull-Rom -> lista odcinków Béziera (p1, c1, c2, p2)."""
    P = [pts[0]] + list(pts) + [pts[-1]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        c1 = (p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3)
        out.append((p1, c1, c2, p2))
    return out


def segs_d(segs):
    d = 'M%s %s' % (f(segs[0][0][0]), f(segs[0][0][1]))
    for p1, c1, c2, p2 in segs:
        d += 'C%s %s %s %s %s %s' % (f(c1[0]), f(c1[1]), f(c2[0]), f(c2[1]), f(p2[0]), f(p2[1]))
    return d


# ================= sylwetka =================
SIL = ('M182 8C228 8 260 34 262 70C263 98 252 118 238 130C228 140 222 152 221 172L219 186'
       'C234 194 280 192 300 202C314 209 321 224 321 246C321 300 314 345 308 390C302 432 312 478 311 516'
       'C307 556 256 586 192 588C128 586 77 556 73 516C72 478 82 432 76 390C70 345 63 300 63 246'
       'C63 224 70 209 84 202C104 192 150 194 167 186L169 180'
       'C160 174 150 168 140 164C128 160 118 156 116 150C113 146 110 142 111 136C112 131 114 128 113 126'
       'C109 124 106 121 107 118L112 116L112 112C107 111 104 108 106 104C108 100 110 98 108 96'
       'C102 94 97 90 99 86C103 79 111 72 114 64C116 58 115 53 117 47C121 26 148 8 182 8Z')
s.path(SIL, fill='url(#%s-body)' % FID, stroke='cc', sw=1.6, sop=.42)
# ucho
s.path('M240 72C250 68 258 76 256 88C254 98 248 100 246 106C244 110 240 110 238 106', stroke='cc', sw=1.3, sop=.42)
s.path('M244 80C249 80 251 86 248 92', stroke='cc', sw=1.1, sop=.3)
# przepona (tło)
s.path('M64 300C84 262 150 254 192 280C232 256 298 262 320 300', stroke='cc', sw=1.3, sop=.26, extra='stroke-dasharray:5 4')

# ================= głowa =================
# jama nosowa (droga powietrza) – tło, bez podpisu
NAS = 'M110 95C116 85 128 76 147 74C166 72 181 76 190 84L190.5 112.5C186 107 178 103 168 101L122 103.6Z'
s.path(NAS, fill='cc', fop=.045)
s.path('M120 103.6L110 95C116 85 128 76 147 74C166 72 181 76 190 84', stroke='cc', sw=1.1, sop=.45, extra='stroke-dasharray:3 2.5')
# część nosowa gardła: blady odcinek rury gardła nad częścią ustną (droga powietrza)
NPH = 'M190 84C193 79.5 204 78.5 209 84C212 91 212.6 100 211.6 108.6L190.6 112.6C189.6 103 189.6 93 190 84Z'
s.path(NPH, fill='cc', fop=.09)
s.path('M190 84C193 79.5 204 78.5 209 84C212 91 212.6 100 211.6 108.6', stroke='cc', sw=1.5, sop=.6)
s.path('M190 84C189.6 93 189.6 103 190.6 112.6', stroke='cc', sw=1.1, sop=.45, extra='stroke-dasharray:3 2.5')
# krtań i tchawica (tło, droga powietrza)
s.path('M186 150C190 146 196 148 197 152L197 186M180 154L181 186', stroke='cc', sw=1.2, sop=.32)

# jama ustna (dział głowowy): przedsionek + jama ustna właściwa
ORAL = ('M113.2 97.4C114.8 95.9 117.4 96 118.2 97.8L118.6 101L126 103.4'
        'C136 102.6 152 101 168 102C179 104 186 110 190 116L192 126C192 136 192 146 190 150'
        'C176 154 150 152 131 146C125.5 143.5 123 137.5 122.6 129.4L119 129.4'
        'C117.4 130.8 115 131 113.6 129.8C112.9 125.6 112.8 121.2 113.2 117.5L112.6 112.6'
        'C112.4 107 112.5 101.6 113.2 97.4Z')
s.path(ORAL, fill=G_HEAD, stroke='cc', sw=1.5)
# przedsionek jamy ustnej (między wargami a zębami) – mocniejszy odcień
VEST = ('M113.2 97.4C114.8 95.9 117.4 96 118.2 97.8L118.6 101L118.6 112.8L119 117.2L119.4 129.4'
        'C117.4 130.8 115 131 113.6 129.8C112.9 125.6 112.8 121.2 113.2 117.5L107.2 117.8L106.4 112.4L112.6 112.6'
        'C112.4 107 112.5 101.6 113.2 97.4Z')
s.path(VEST, fill='mix', fop=.24)
# gardło: część ustna i krtaniowa (dział głowowy)
PH = 'M190.6 112.6L211.6 108.6C213 130 213 158 211 184L199 184C198 172 197 162 196 154C194 146 193 138 192 128Z'
s.path(PH, fill=G_HEAD, stroke='cc', sw=1.6)
s.path('M191.6 122L191.6 116', stroke=G_HEAD, sw=3)
# granica część ustna / krtaniowa (na wysokości nagłośni)
s.path('M195 142L211 142', stroke='cc', sw=1, sop=.5, extra='stroke-dasharray:2.5 2.5')
# nagłośnia
s.path('M190 134C195 135 197 140 196 146', stroke='cc', sw=2, sop=.7)
# przepona jamy ustnej (dno) – pasmo mięśnia
s.path('M123 147C140 154 160 158 188 157', stroke='musc', sw=3.2, sop=.85)
# język
TONG = ('M125.5 119C131 115 144 113.4 158 113.4C172 113.4 184 118 190 126C194 134 194 144 190 151'
        'C180 154 168 153 160 150C150 146 140 140 133 134C127.5 130 123.5 125 125.5 119Z')
s.path(TONG, fill='musc', fop=.42, stroke='cc', sw=1.5)
s.path('M136 121.5C148 117.6 165 117.6 179 122.4', stroke='bg', sw=1.6, sop=.5)
# podniebienie twarde z wyrostkiem zębodołowym (kość) i miękkie z języczkiem
PAL = 'M115.4 96.6C126 95.3 146 95.4 168 98.6L168 102.4C150 101.3 136 102.3 126 103.6L123.6 101.4L118.4 100.6C117.2 99.4 116.2 98.2 115.4 96.6Z'
s.path(PAL, fill='bone', stroke='cc', sw=1.2)
s.path('M168 98.6C179 100 186 106 190 113C192 118 191 122 188 123C185 120 183 114 178 110C175 107 172 104 168 102.4Z',
       fill='musc', fop=.55, stroke='cc', sw=1.2)
# siekacze: górny i dolny
s.path('M118.4 100.6L123.8 101.2C124.3 105 123.6 109.4 122 112.8L118.7 112.9C118 108.6 117.9 104.4 118.4 100.6Z', fill='bg', stroke='cc', sw=1.1)
s.path('M119 117.2L123.4 117.2C124 120.8 124 125 123 129L119.4 129.4C118.6 125.4 118.5 121.2 119 117.2Z', fill='bg', stroke='cc', sw=1.1)
# wargi (przekrój)
s.path('M108 96.2C105 98.6 104 103.6 105.4 108C106.4 111 109 112.9 112.6 112.6C112.3 107 112.4 101.6 113.2 97.4C111.6 96.3 109.6 95.8 108 96.2Z',
       fill='musc', fop=.5, stroke='cc', sw=1.2)
s.path('M107.2 117.8C106.4 121.6 108.6 125.8 113.6 129.8C112.9 125.6 112.8 121.2 113.2 117.5C111 116.6 108.8 116.6 107.2 117.8Z',
       fill='musc', fop=.5, stroke='cc', sw=1.2)
# strzałka: pokarm wchodzi szparą ustną
s.path('M78 115L98 115', stroke='cc', sw=2.2, extra='marker-end:url(#%s-arr)' % FID)

# ---- ślinianki ----
# przyuszna (przed uchem i pod nim)
PAR = 'M220 96C226 88 238 90 242 98C248 108 246 124 238 130C230 134 220 130 218 120C216 112 216 102 220 96Z'
s.path(PAR, fill=GLAND, fop=.4, stroke='cc', sw=1.5)
lobes(231, 111, 10, 15, 10, 1)
# przewód przyuszniczy: biegnie w policzku (poza płaszczyzną przekroju – linia przerywana) do przedsionka
DPAR = 'M217.5 111C204 111.4 190 110.4 178 107.8C164 105.2 146 104.4 128 104.6C123 104.7 119.6 105.4 115.8 106.4'
s.path(DPAR, stroke='bg', sw=3.6, sop=.9)
s.path(DPAR, stroke='cc', sw=1.5, extra='stroke-dasharray:3.4 2.2')
# podjęzykowa (na przeponie jamy ustnej, pod błoną śluzową dna)
s.path('M129 146C135 141 148 141 156 145C158 149 150 151 142 151C134 151 127 150 129 146Z', fill=GLAND, fop=.5, stroke='cc', sw=1.3)
# podszczękowa (pod przeponą jamy ustnej)
SUBM = 'M152 166C155 158 170 157 178 161C185 165 182 173 172 175C161 176 150 172 152 166Z'
s.path(SUBM, fill=GLAND, fop=.4, stroke='cc', sw=1.5)
lobes(166, 167, 10, 5, 6, 2)
# przewód podszczękowy: wokół tylnego brzegu przepony jamy ustnej, nad nią do przodu, do brodawki podjęzykowej
s.path('M176 161C188 160 194 156 186 153C170 151 148 146 127.5 135', stroke='cc', sw=1.3)

# ================= wątroba =================
LIV = 'M70 300C86 266 150 258 190 282C200 279 210 280 216 284C210 292 200 300 188 308C162 326 122 342 92 342C74 340 68 326 70 300Z'
s.path(LIV, fill='bg')
s.path(LIV, fill='url(#%s-liver)' % FID, stroke='cc', sw=1.9)
s.path('M188 285C185 293 184 300 184 309', stroke='cc', sw=1.1, sop=.38)
s.path('M84 298C100 282 132 274 160 278', stroke='bg', sw=2.2, sop=.35)

# ================= przełyk =================
ESO = 'M205 184C204 198 196 212 194 232L194 262C194 284 210 297 229 301'
tube(ESO, 9, G_FORE, cap='butt')

# ================= trzustka (za żołądkiem) =================
PANC = ('M168 384C176 378 190 380 200 386C218 386 238 382 256 376C272 371 286 364 296 361'
        'C303 359 306 366 301 371C290 380 268 389 248 395C228 401 212 404 203 411'
        'C194 418 177 417 170 409C164 401 163 390 168 384Z')
s.path(PANC, fill=GLAND, fop=.42, stroke='cc', sw=1.6)
rr = random.Random(3)
for i in range(16):
    t = rr.uniform(0, 1)
    s.circle(210 + 88 * t + rr.uniform(-3, 3), 396 - 29 * t + rr.uniform(-3.5, 3.5), rr.uniform(1.4, 2.3), fill='cc', fop=.12)
lobes(184, 398, 10, 8, 6, 4)
# przewód trzustkowy (do brodawki dwunastnicy większej)
s.path('M297 367C282 373 264 382 246 389C228 395 210 398 194 398C182 398 171 397 163.5 396', stroke='cc', sw=1.3, sop=.75)

# ================= żołądek =================
ST = ('M230.5 294.5C233 282 246 272 261 272C280 272 292 287 294 306C297 331 291 354 277 368'
      'C264 381 240 387 220 382C212 380 207 378 202 377L202 363C208 363 214 362 220 360'
      'C232 356 241 346 241 331C241 318 236 309 227.5 307.5Z')
s.path(ST, fill=G_FORE)
s.path(ST, fill='url(#%s-stom)' % FID)
s.path('M294 312C297 336 290 358 276 370C262 382 238 388 214 381C242 381 264 371 277 353C287 339 292 325 294 312Z', fill='cc', fop=.08)
s.path(ST, stroke='cc', sw=1.9)

# ================= jelito cienkie =================
rows = [462, 473.8, 485.6, 497.4, 509.2]
xl, xr = 132, 268


def row(y, x0, x1, n=9, ph=0.0, amp=1.1):
    out = []
    for i in range(1, n):
        x = x0 + (x1 - x0) * i / n
        out.append((x, y + amp * math.sin(i * 1.9 + ph)))
    return out


def uturn(y0, y1, x, side):
    r = (y1 - y0) / 2
    cy = (y0 + y1) / 2
    return [(x + side * r * 1.15 * math.sin(a), cy - r * math.cos(a)) for a in (0.0, math.pi / 3, 2 * math.pi / 3, math.pi)]


# zgięcie dwunastniczo-czcze -> jelito czcze schodzi przed okrężnicą poprzeczną do zwojów
pts = [(230, 402.5), (237.5, 396.5), (245, 403), (248.5, 421), (250, 442), (251, rows[0])]
NJ = len(pts)
pts += row(rows[0], 251, 140, 7, 0.3)
pts += uturn(rows[0], rows[1], 140, -1)
pts += row(rows[1], 140, xr, 9, 1.1)
pts += uturn(rows[1], rows[2], xr, 1)
pts += row(rows[2], xr, xl, 9, 2.0)
pts += uturn(rows[2], rows[3], xl, -1)
pts += row(rows[3], xl, 252, 8, 0.7)
pts += uturn(rows[3], rows[4], 252, 1)
pts += row(rows[4], 252, 146, 7, 2.6, 1.4)
pts += [(137, 507.5), (127, 502.5), (113, 497)]
clean = []
for p in pts:
    if not clean or (abs(p[0] - clean[-1][0]) + abs(p[1] - clean[-1][1])) > 2:
        clean.append(p)
segs = smooth_segs(clean, t=.9)
JEJ0 = segs_d(segs[:NJ - 1])     # odcinek od zgięcia do pierwszego zwoju (rysowany nad okrężnicą)
SI_REST = segs_d(segs[NJ - 1:])

s.path('M128 456C150 450 230 450 268 454C282 462 282 504 264 514C222 520 150 520 124 512C114 500 114 466 128 456Z', fill='cc', fop=.06)
tube(SI_REST, 6.6, G_MID, ow=1.6, cap='butt')

# ================= jelito grube =================
COLON = ('M104 496L104 420C104 407 117 403 124 415C132 432 148 445 174 445L228 445'
         'C254 445 276 423 286 408C292 399 298 397 298 407L298 496')
COL_SIG = 'M298 496C298 522 282 540 258 538C236 536 228 528 212 531C201 534 194 540 193 548'
RECT = 'M193 548L193 574'
# wyrostek robaczkowy
APP = 'M110 518C114 529 124 534 133 529'
s.path(APP, stroke='cc', sw=6.6)
s.path(APP, stroke=G_HIND, sw=3.4)
tube(COLON, 15, G_HIND, haustra='1.3 7', cap='butt')
# jelito ślepe (kątnica) – ślepo zakończone uwypuklenie poniżej ujścia jelita krętego
CAE = 'M95.5 496C92 508 95 523 105 524C116 524 119 512 112.5 496'
s.path(CAE + 'Z', fill=G_HIND)
s.path(CAE, stroke='cc', sw=1.7)
s.path('M98 504C102 508 108 508 112 504', stroke='cc', sw=1, sop=.22)
s.path('M99 515C103 518 108 518 112 515', stroke='cc', sw=1, sop=.22)
tube(COL_SIG, 14, G_HIND, haustra='1.3 7', cap='butt')
tube(RECT, 16, G_HIND, cap='butt')
# odbyt
s.path('M185 575L201 575', stroke='cc', sw=2.8)

# jelito czcze przechodzi przed okrężnicą poprzeczną – droga 6 → 7 bez przerwy
tube(JEJ0, 6.6, G_MID, ow=1.6, cap='butt')

# ================= dwunastnica =================
DUO = 'M202 370C186 370 172 370 164 378C157 386 155 402 160 411C167 421 192 424 208 420C220 416 228 409 232.5 400'
tube(DUO, 10, G_MID)
# odźwiernik – pierścień mięśnia na granicy żołądka i dwunastnicy
s.path('M199.4 362.4C201.2 361 204.2 361 205.8 362.4L205.8 377.6C204.2 379 201.2 379 199.4 377.6Z', fill='musc', fop=.62, stroke='cc', sw=1.2)

# ================= pęcherzyk i drogi żółciowe =================
GB = 'M137 326C129 334 127 352 134 361C141 368 151 362 152 351C153 340 150 332 145 327Z'
s.path(GB, fill='grn', fop=.42, stroke='cc', sw=1.5)
s.path('M131 340C130 348 131 354 135 358', stroke='bg', sw=1.6, sop=.45)
s.path('M166 319C164 330 162 342 161 352', stroke='grn', sw=2.2)                     # przewód wątrobowy
s.path('M148 333C152 341 156 348 161 352', stroke='grn', sw=1.8)                     # przewód pęcherzykowy
s.path('M161 352C162 356 163.5 360 165 364', stroke='grn', sw=2.2)                   # przewód żółciowy wspólny
s.path('M165.5 365.5C166.5 370 167.5 374 168.2 378.5', stroke='grn', sw=2, extra='stroke-dasharray:2 2')  # za częścią górną
s.path('M168.4 379.5C169 385 168.6 391 163.5 395.8', stroke='grn', sw=2.2)          # przy głowie trzustki do brodawki

# ================= ujścia przewodów =================
for (x, y, r) in [(115.6, 106.4, 3), (127.5, 135, 3.4), (161.5, 396, 3.5)]:
    s.circle(x, y, r, fill='hi', stroke='cc', sw=1.3)

# ================= numery (kolor = dział jelita) =================
NUM = [(1, 147, 113.4, G_HEAD), (2, 202, 128, G_HEAD), (3, 204, 163, G_HEAD), (4, 194, 244, G_FORE), (5, 266, 322, G_FORE),
       (6, 190, 422.5, G_MID), (7, 222, 473.8, G_MID), (8, 190, 497.4, G_MID),
       (9, 84, 514, G_HIND), (10, 104, 456, G_HIND), (11, 200, 445, G_HIND), (12, 298, 452, G_HIND), (13, 260, 538, G_HIND), (14, 193, 561, G_HIND)]
for n, x, y, col in NUM:
    s.num(x, y, n, fill=col)

# ================= podpisy: głowa =================
s.text(272, 30, [('część nosowa', 11.5, 600, .75), ('gardła – droga', 11.5, 500, .7), ('powietrza', 11.5, 500, .7)])
s.leader([(270, 36), (201, 96)], op=.55)
s.text(272, 88, ['ślinianka', 'przyuszna', ('→ przedsionek', 11.5, 500, .8), ('jamy ustnej', 11.5, 500, .8)])
s.leader([(270, 96), (244, 110)])
s.text(40, 106, [('pokarm', 11.5, 600, .75)], anchor='middle')
s.text(8, 132, [('przedsionek', 11.5, 650, .85)])
s.leader([(76, 128), (116, 124)])
s.text(8, 154, ['ślinianka', 'podjęzykowa', ('→ brodawka', 11.5, 500, .8), ('podjęzykowa', 11.5, 500, .8)])
s.leader([(92, 158), (134, 147)])
s.text(8, 214, ['ślinianka', 'podszczękowa', ('→ brodawka', 11.5, 500, .8), ('podjęzykowa', 11.5, 500, .8)])
s.leader([(96, 214), (156, 171)])

# ================= podpisy: brzuch =================
s.text(8, 288, ['wątroba', ('żółć →', 11.5, 500, .8), ('dwunastnica', 11.5, 500, .8)])
s.leader([(54, 292), (96, 314)])
s.text(8, 356, ['pęcherzyk', 'żółciowy'])
s.leader([(68, 352), (130, 353)])
s.text(8, 390, [('brodawka', 11.5, 650, .85), ('dwunastnicy', 11.5, 650, .85), ('większa', 11.5, 650, .85)])
s.leader([(64, 387), (161.5, 396)])
s.text(226, 321, [('wpust', 11.5, 600, .8)], anchor='end')
s.leader([(222, 312), (228.6, 303.5)])
s.text(227, 353, [('odźwiernik', 11.5, 600, .8)], anchor='end')
s.text(304, 330, ['trzustka', ('→ dwunastnica', 11.5, 500, .8)])
s.leader([(312, 349), (300.5, 366)])
s.text(222, 590, ['odbyt'])
s.leader([(220, 586), (201, 575)])

# ================= legenda =================
LY = 612
s.path('M10 %sH370' % (LY - 14), stroke='cc', sw=1, sop=.25)


def chip(x, y, col):
    s.add('<rect x="%s" y="%s" width="18" height="11" rx="3.5" style="fill:%s;stroke:currentColor;stroke-width:1.2"/>' % (f(x), f(y - 9.5), col))


def head(x, y, col, t):
    chip(x, y, col)
    s.text(x + 24, y, [t], size=12.5, weight=700, halo=False)


head(10, LY, G_HEAD, 'jelito głowowe')
head(198, LY, G_FORE, 'jelito przednie')
head(10, LY + 16, G_MID, 'jelito środkowe (cienkie)')
head(198, LY + 16, G_HIND, 'jelito tylne (grube)')
items = [(1, 'jama ustna', G_HEAD), (2, 'gardło – część ustna', G_HEAD), (3, 'gardło – część krtaniowa', G_HEAD),
         (4, 'przełyk', G_FORE), (5, 'żołądek (wpust → odźwiernik)', G_FORE), (6, 'dwunastnica', G_MID), (7, 'jelito czcze', G_MID),
         (8, 'jelito kręte', G_MID), (9, 'jelito ślepe', G_HIND), (10, 'okrężnica wstępująca', G_HIND), (11, 'okrężnica poprzeczna', G_HIND),
         (12, 'okrężnica zstępująca', G_HIND), (13, 'okrężnica esowata', G_HIND), (14, 'odbytnica → odbyt', G_HIND)]
y0 = LY + 38
for i, (n, t, col) in enumerate(items):
    x = 10 if i < 7 else 198
    y = y0 + (i % 7) * 15.2
    s.add('<circle cx="%s" cy="%s" r="7.2" style="fill:%s;stroke:currentColor;stroke-width:1.1"/>' % (f(x + 8), f(y - 4), col))
    s.add('<text x="%s" y="%s" style="font-size:%spx;font-weight:750;fill:currentColor;text-anchor:middle">%s</text>' % (
        f(x + 8), f(y - 0.1), '11.5', n))
    s.text(x + 21, y, [t], size=12, weight=500, halo=False)
yy = y0 + 7 * 15.2 + 3
s.circle(18, yy - 4, 3.5, fill='hi', stroke='cc', sw=1.3)
s.text(31, yy, ['ujście przewodu dużego gruczołu'], size=12, weight=500, halo=False, op=.9)

s.save(OUT)
print('ok', OUT)
