#!/usr/bin/env python3
"""Opona twarda na podstawie czaszki od góry (kości naszej postaci: BodyParts3D, CC BY 4.0): po lewej namiot móżdżku, po prawej zdjęty, żeby było widać dół tylny. Pola nerwów, zatoki, tętnica oponowa i gałązki – własny rysunek.
  python3 malarz/opona.py      → podklady/opona-podstawa.webp i plytki/wolumen/opona-podstawa.js z polami do dotykania
Jednostki jak na podstawie czaszki: u w prawo, v w dół (przód u góry), 1.15 na mm."""
import json, sys, time
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
from scipy.interpolate import make_interp_spline
from scipy.spatial import cKDTree
TU = Path(__file__).resolve().parent.parent; sys.path[:0] = [str(TU.parent/'narzedzia'), str(TU/'malarz')]
import z_modelu as zm
from malarz import gauss, rgb
lu = lambda P: [(-x, y) for x, y in P]
V2 = [(5, -61), (5, -94), (12, -105), (24, -104), (36, -99), (47, -87), (57, -77), (60, -66), (63, -54), (68, -42), (72, -30), (58, -27), (42, -28), (27, -35), (18, -37), (14, -42), (6, -50)]
V3 = [(24, -33), (42, -27), (58, -26), (72, -28.5), (77, -10), (78, 8), (74, 22), (70, 33), (64, 21), (55, 12), (45, 7), (32, 1), (22, -6), (18, -16), (22, -22)]
XX = [(29, 10), (38, 12), (48, 20), (50, 38), (62, 44), (64, 56), (57, 68), (46, 79), (32, 88), (16, 92), (5, 92), (4, 64), (12, 54), (24, 40), (29, 24)]
SZ = [(-13, -13), (13, -13), (17, -5), (22, 3), (25, 13), (26, 26), (22, 39), (11, 52), (0, 56), (-11, 52), (-22, 39), (-26, 26), (-25, 13), (-22, 3), (-17, -5)]
XI = [(16, 1), (23, 1.5), (28.6, 8), (28.4, 18), (25, 26), (21.6, 24), (21.6, 14), (19.4, 6)]
OTW = [(0, -1), (8, 0), (15, 6), (20, 14), (20.6, 22), (17, 33), (9, 41), (0, 44), (-9, 41), (-15, 33), (-19.4, 18), (-15, 6), (-8, 0)]
NA = [(-14, -37), (-16.4, -22), (-20, -8), (-23, 8), (-22, 26), (-14, 41), (-4, 49), (0, 50), (0, 98), (-14, 98), (-30, 93), (-44, 84), (-56, 72), (-64.5, 59), (-69.5, 45), (-70, 35), (-64, 23), (-55, 13), (-45, 8), (-32, 1), (-24, -6), (-18.4, -16), (-17.4, -26)]
NA_ = (NA[:8], NA[8:])
def krz(P, n=60): P = np.array(P, float); s = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; return make_interp_spline(s, P, k=min(3, len(P)-1))(np.linspace(0, s[-1], n))
class Plan:
    def __init__(s):
        w = zm.WIDOKI['podstawa-czaszki']; s.w = w; s.C, s.A, s.px = zm.maluj(w); S, G = w['okno']; s.sk = w['sk']; s.H, s.W = s.A.shape; yy, xx = np.mgrid[:s.H, :s.W]; s.U, s.V = (xx/s.px-S/2)*s.sk, (yy/s.px-G/2)*s.sk; s.q = s.px/s.sk; s.r = np.random.default_rng(12)
    def pole(s, P, gl=1):
        from PIL import Image, ImageDraw; Q = np.concatenate([krz(p, 200) for p in P]) if isinstance(P, tuple) else krz(list(P)+[P[0]], 400) if gl else np.array(P); S, G = s.w['okno']; I = Image.new('L', (s.W*2, s.H*2)); ImageDraw.Draw(I).polygon([((x/s.sk+S/2)*s.px*2, (y/s.sk+G/2)*s.px*2) for x, y in Q], fill=255); return np.asarray(I.resize((s.W, s.H), Image.LANCZOS))/255.
    def szum(s, a, b=None): z = nd.gaussian_filter(s.r.standard_normal((s.H, s.W)), (a*s.q, (b or a)*s.q)); return z/z.std()
    def barwa(s, m, kol, ile=.5, brzeg='', miekko=1.1):
        """unerwione pole: przejrzysta barwa z plamkami jak w tkance i nieco ciemniejszym, miękkim brzegiem"""
        g = gauss(m, miekko*s.q)*np.clip(s.A*1.2, 0, 1)*np.minimum(1, m*2+.0); jas = s.C.mean(2, keepdims=True)/.78; f = rgb(kol)*jas*(1+.05*(s.szum(1.2)*.5+s.szum(5)*.5)[..., None]); dd = nd.distance_transform_edt(m > .5)/s.q; k = (ile*g*(.62+.38*np.exp(-dd/5)))[..., None]; s.C = s.C*(1-k)+np.clip(f, 0, 1)*k; b = np.clip(g*(1-g)*4, 0, 1)**2*m*.34; s.C = s.C*(1-b[..., None])+rgb(brzeg or kol)*.66*b[..., None]
    def rura(s, P, w0, w1, bar, cien=.5, splaszcz=1., n=160, kryc=1.):
        """nerw albo naczynie: walec w świetle z lewej u góry, z miękkim cieniem na oponie; bar: ciemna, średnia, jasna"""
        Q = krz(P, n); d, i = cKDTree(Q).query(np.c_[s.U.ravel(), s.V.ravel()], distance_upper_bound=max(w0, w1)*1.8+2); d = np.where(np.isfinite(d), d, 99).reshape(s.H, s.W); i = np.minimum(i, n-1).reshape(s.H, s.W); w = np.interp(i, [0, n-1], [w0, w1])
        T = np.gradient(Q, axis=0); T /= np.maximum(np.hypot(*T.T)[:, None], 1e-6); dx, dy = s.U-Q[i, 0], s.V-Q[i, 1]; zn = dx*-T[i, 1]+dy*T[i, 0]; t = np.clip(zn/w, -1, 1); nx, ny = -T[i, 1]*t, T[i, 0]*t; nz = np.sqrt(np.clip(1-t*t, 0, 1))*splaszcz+.2; L = np.hypot(np.hypot(nx, ny), nz); sw = np.clip((nx*-.45+ny*-.6+nz*.66)/L, 0, 1); a = np.clip((w-d)*s.q+.5, 0, 1)
        c0, c1, c2 = (rgb(b) for b in bar); k = np.where((sw < .5)[..., None], c0+(c1-c0)*(sw*2)[..., None], c1+(c2-c1)*(sw*2-1)[..., None]); ci = np.clip(np.roll(gauss(a, .8*s.q), (int(.8*s.q), int(.4*s.q)), (0, 1))*(1-a), 0, 1)*cien*s.A; s.C = s.C*(1-ci[..., None])+rgb('#4A2434')*ci[..., None]; a = a*np.minimum(1, s.A*1.5)*kryc; s.C = s.C*(1-a[..., None])+np.clip(k, 0, 1)*a[..., None]
    def otwor(s, x, y, a, b, kat=0):
        c, n = np.cos(np.radians(kat)), np.sin(np.radians(kat)); X, Y = s.U-x, s.V-y; d = np.hypot((X*c+Y*n)/a, (Y*c-X*n)/b); m = np.clip((1-d)*min(a, b)*s.q+.5, 0, 1); r = np.exp(-((d-1.12)/.22)**2)*.35*np.clip(-(Y*.7+X*.4)/a+.4, 0, 1); s.C = s.C*(1-m[..., None])+rgb('#3B2226')*m[..., None]; s.C = np.clip(s.C+r[..., None]*.5, 0, 1)
NERW, TET, ZWOJ, ZYL = ('#8A6420', '#E2BC62', '#FDF0C0'), ('#6E1A20', '#C23A3A', '#F09A8A'), ('#8A5A34', '#D2A068', '#F2D6A8'), ('#4A5684', '#8597C4', '#C9D3EA')
def maluj():
    t0 = time.time(); K = Plan(); mos = K.pole(OTW); R = lambda P: 1-np.clip(mos*1.1, 0, 1) if P else 1
    for z in (V2, lu(V2)): K.barwa(K.pole(z), '#8CC2A0', .56, '#3E7F5C')
    for z in (V3, lu(V3)): K.barwa(K.pole(z), '#EDB070', .54, '#A8662A')
    K.barwa(K.pole(SZ)*(1-mos), '#E0CB6A', .54, '#94801E'); K.barwa(K.pole(XX), '#DF919C', .52, '#A04256'); K.barwa(K.pole(XI), '#B48AD8', .72, '#6E46A0')
    # zatoki po stronie bez namiotu: poprzeczna i esowata, skalista górna, potyliczna
    K.rura([(0, 98), (18, 97.4), (36, 91), (52, 79), (63, 64), (69, 48), (67, 38), (60, 33), (52, 27), (43, 17), (34, 12)], 3.6, 3., ZYL, splaszcz=1.9, kryc=.86); K.rura([(66, 38), (62, 23), (54, 13), (44, 7.4), (32, .6), (23, -6.4), (17, -15)], 1.5, 1.2, ZYL, splaszcz=1.9, kryc=.86); K.rura([(1.5, 96), (2, 78), (2, 62), (6, 51), (15, 43)], 1.5, .9, ZYL, splaszcz=1.9, kryc=.86)
    for z in (1, -1):
        X = lambda *P: [(z*x, y) for x, y in P]
        for a, b in (((29, -26.6), (3.4, 1.8)), ((19.6, -35), (1.9, 1.5)), ((36.4, -20.6), (1.5, 1.3))): K.otwor(z*a[0], a[1], *b)
        for P, w in ((X((36.4, -20.6), (44, -22), (53, -25), (60, -33), (64, -44), (65, -52)), (1.25, .7)), (X((53, -25), (60, -21), (68, -12), (74, 2)), (1., .55)), (X((60, -33), (66, -34), (71, -32)), (.7, .4)), (X((66, -14.6), (68, -2), (69, 10), (71, 20)), (.7, .4))): K.rura(P, *w, TET)
        # zwój trójdzielny i trzy gałęzie; cienkie gałązki do opony
        for P, w in ((X((22, -17), (17, -27), (13.4, -37)), (1.9, 1.5)), (X((22, -17), (21, -26), (19.6, -34.4)), (1.9, 1.6)), (X((23, -17), (26, -22), (29, -26.4)), (2., 1.8))): K.rura(P, *w, NERW)
        K.rura(X((16, -8), (17.6, -12), (20, -17)), 1.9, 2.9, NERW); K.rura(X((15.6, -22.6), (18.4, -20.4), (22, -19.4), (25.6, -20.4), (27.2, -21.6)), 2.5, 2.5, ZWOJ, .5)
        for P, w in ((X((20, -32), (25, -38), (34, -45), (42, -54), (43, -68), (37, -86), (30, -97)), (.95, .4)), (X((42, -54), (49, -64), (52, -76)), (.7, .35)), (X((34, -45), (29, -56), (20, -70), (15, -88)), (.7, .35)), (X((43, -68), (35, -76), (25, -84)), (.55, .3)), (X((25, -38), (38, -38), (50, -38), (61, -42)), (.75, .35)), (X((38, -38), (46, -33), (55, -31)), (.55, .3)),
            (X((29.6, -25.4), (33, -20), (37, -18), (45, -17), (54, -13), (64, -2), (68, 14)), (.95, .4)), (X((45, -17), (50, -8), (54, 4), (62, 14)), (.7, .35)), (X((41, -17.6), (41, -8), (44, 2)), (.6, .3)), (X((54, -13), (64, -16), (73, -14)), (.6, .3)),
            (X((10, 1.4), (10, -3), (8, -11)), (.8, .4)), (X((5, -.6), (5, -5), (2.4, -11)), (.8, .4))): K.rura(P, *w, NERW, .4)
    for P, w in (([(19, 8), (22.6, 9), (25, 14), (25.4, 22)], (.8, .35)), ([(22.6, 9), (25.6, 6.4)], (.6, .35)), ([(21.6, 30), (23.4, 34), (17, 45), (8, 52)], (.8, .35)),
        ([(33, 13), (35, 24), (41, 38), (49, 52), (55, 62)], (1., .4)), ([(41, 38), (38, 54), (40, 70)], (.65, .32)), ([(34, 18), (29, 34), (21, 52), (14, 68), (10, 84)], (.85, .35)), ([(21, 52), (25, 66), (24, 80)], (.6, .3))): K.rura(P, *w, NERW, .4)
    K.otwor(33.4, 11.6, 3.6, 2.2, 22); K.otwor(18.4, 7.6, 1.7, 1.3); K.rura([(33.2, 12.4), (34, 15)], 1., 1., NERW, .3); K.rura([(18.6, 8), (20.4, 8.6)], .8, .8, NERW, .3)
    # namiot móżdżku: błona napięta od brzegu piramidy do zatoki poprzecznej, włókna od wcięcia na boki
    m = K.pole(NA_); ci = np.roll(gauss(m, 2.2*K.q), (int(1.6*K.q), int(1.2*K.q)), (0, 1))*(1-m)*.62*K.A; K.C = K.C*(1-ci[..., None])+rgb('#3E2230')*ci[..., None]; kat = np.arctan2(K.V-30, K.U+6); rr = np.hypot(K.U+6, K.V-30); wl = nd.map_coordinates(nd.gaussian_filter(K.r.standard_normal((420, 900)), (14, 1.1)), [np.clip(rr*4, 0, 419), (kat+np.pi)/(2*np.pi)*899], order=1); wl /= wl.std(); d = nd.distance_transform_edt(m > .5)/K.q; h = 5*(1-np.exp(-d/9))+.05*wl+.10*K.szum(3); gy, gx = np.gradient(gauss(h, .35*K.q)*K.q); nz = 1/np.sqrt(1+gx*gx+gy*gy); sw = np.clip((gx*.45+gy*.6+.66)*nz, 0, 1); b0, b1, b2 = rgb('#8C7488'), rgb('#CFC6D6'), rgb('#F2EEF6'); f = np.where((sw < .5)[..., None], b0+(b1-b0)*(sw*2)[..., None], b1+(b2-b1)*(sw*2-1)[..., None])*(1+.022*wl[..., None]); f = f*(1-.34)+rgb('#7FA4E0')*(f.mean(2, keepdims=True)/.8)*.34; K.C = K.C*(1-m[..., None])+np.clip(f, 0, 1)*m[..., None]; K.A = np.maximum(K.A, m)
    K.rura([(0, 50), (0, 66), (0, 82), (0, 97)], 2.3, 2.9, ZYL, splaszcz=1.9, kryc=.86); K.rura([(0, 98), (-14, 97.6), (-30, 92.4), (-44, 83.4), (-56, 71.4), (-64.4, 58.4), (-69, 45)], 3.4, 3., ZYL, splaszcz=1.9, kryc=.86); K.rura([(-69, 45), (-69, 35), (-63.6, 23), (-55, 13.4), (-45, 8), (-32, 1), (-24, -6), (-18.4, -16)], 1.7, 1.2, ZYL, splaszcz=1.9, kryc=.86)
    for P, w in (([(-15.4, -30), (-17.6, -20), (-22, -7), (-28, 8), (-34, 24), (-39, 42), (-38, 60), (-33, 76)], (1.05, .4)), ([(-28, 8), (-40, 16), (-52, 26), (-61, 38)], (.75, .35)), ([(-34, 24), (-46, 36), (-55, 50), (-56, 62)], (.7, .35)), ([(-31, 16), (-28, 32), (-22, 48), (-14, 62), (-9, 76)], (.75, .35)), ([(-39, 42), (-46, 58), (-46, 72)], (.6, .3)), ([(-22, 48), (-24, 64), (-20, 82)], (.55, .3))): K.rura(P, *w, NERW, .45)
    zm.zapisz('opona-podstawa', {**K.w, 'zanik': 0}, K.C, K.A, K.px, t0, 'Kości naszej postaci, opona – własny rysunek malarz/opona.py')
    zao = lambda P: [[round(float(x), 1), round(float(y), 1)] for x, y in (np.concatenate([krz(p, 26) for p in NA_]) if len(P) == len(NA) else krz(list(P)+[P[0]], 60)[:-1])]
    pola = [dict(cel=c, kilka=[zao(p) for p in P], w=w, ukryte=1, gladkosc=0) for c, P, w in (('galaz-oponowa-srodkowa', (V2, lu(V2)), [-46, -70]), ('galaz-oponowa-nerwu-zuchwowego', (V3, lu(V3)), [-62, -8]), ('galaz-namiotu', (sum(NA_, []),), [-46, 47]), ('nerwy-szyjne', (SZ,), [0, 51]), ('galaz-oponowa-nerwu-blednego', (XX,), [46, 62]), ('galaz-oponowa-nerwu-podjezykowego', (XI,), [25, 12]))]
    p = TU/'plytki/wolumen/opona-podstawa.js'; p.write_text(p.read_text().replace('pola: [],', 'pola: '+json.dumps(pola)+',').replace('malarz/z_modelu.py', 'malarz/opona.py'))
if __name__ == '__main__': maluj()
