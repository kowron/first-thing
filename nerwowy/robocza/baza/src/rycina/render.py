"""Render szklanego mózgu (Blender jako moduł Pythona, Cycles na procesorze).

  python render.py szklo  skala próbki wynik.png   – samo szkło, przezroczyste tło
  python render.py nerwy  skala próbki wynik.png   – świecące włókna widziane przez to samo szkło, czarne tło
Oba obrazy składa potem zloz.py.
"""
import sys, os, math, warnings; warnings.filterwarnings('ignore')
import bpy, numpy as np
from mathutils import Vector
from scipy.interpolate import CubicSpline
TU = os.path.dirname(os.path.abspath(__file__))
TRYB, SKALA, PROBKI, WYNIK = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), os.path.abspath(sys.argv[4])
par = lambda n, d: float(os.environ.get(n, d))          # szybkie próby: ZMIENNA=wartość python render.py …

IOR = par('IOR', 1.30 if TRYB == 'szklo' else 1.07)          # załamanie: niższe niż w prawdziwym szkle, żeby włókna były czytelne
GEST = par('GEST', 2.3)        # jak mocno szkło barwi światło
SZER, WYS = 1000, 1240          # kadr w pikselach przy skali 1
JEDN = 440                      # ile pikseli na jednostkę sceny
SRODEK = (500, 470)             # gdzie w kadrze leży początek układu
AZ, EL = par('AZ', 2), par('EL', 7)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---- pomocnicze -----------------------------------------------------------
def material(nazwa):
    m = bpy.data.materials.new(nazwa); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    return m, nt.nodes, nt.links

def szklo(nazwa, barwa, gestosc, szorstkosc=0.0):
    """Załamanie z barwieniem w objętości + osobna, ostra warstwa odbić tylko od zewnątrz."""
    m, n, l = material(nazwa); o = n.new('ShaderNodeOutputMaterial')
    zal = n.new('ShaderNodeBsdfGlass'); zal.inputs['IOR'].default_value = IOR; zal.inputs['Roughness'].default_value = szorstkosc
    odb = n.new('ShaderNodeBsdfGlossy'); odb.inputs['Roughness'].default_value = par('ODBR', .05); odb.inputs['Color'].default_value = (1, 1, 1, 1)
    fr = n.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = par('FRE', 1.55)
    geo = n.new('ShaderNodeNewGeometry'); zew = n.new('ShaderNodeMath'); zew.operation = 'SUBTRACT'; zew.inputs[0].default_value = 1
    ile = n.new('ShaderNodeMath'); ile.operation = 'MULTIPLY'; mix = n.new('ShaderNodeMixShader')
    l.new(geo.outputs['Backfacing'], zew.inputs[1]); l.new(fr.outputs[0], ile.inputs[0]); l.new(zew.outputs[0], ile.inputs[1])
    if TRYB == 'nerwy': odb.inputs['Color'].default_value = (0, 0, 0, 1)
    l.new(ile.outputs[0], mix.inputs[0]); l.new(zal.outputs[0], mix.inputs[1]); l.new(odb.outputs[0], mix.inputs[2]); l.new(mix.outputs[0], o.inputs['Surface'])
    if TRYB == 'szklo':
        v = n.new('ShaderNodeVolumeAbsorption'); v.inputs['Color'].default_value = (*barwa, 1); v.inputs['Density'].default_value = gestosc
        l.new(v.outputs[0], o.inputs['Volume'])
    return m

def siatka(nazwa, v, t, mat, pod=1):
    me = bpy.data.meshes.new(nazwa); me.from_pydata(v.tolist(), [], t.tolist()); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    o = bpy.data.objects.new(nazwa, me); bpy.context.collection.objects.link(o); me.materials.append(mat)
    if pod: mo = o.modifiers.new('s', 'SUBSURF'); mo.levels = mo.render_levels = pod
    return o

def rurka(pkt, prom, mat, n=60, gladk=5):
    pkt = np.array(pkt, float); q = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pkt, axis=0), axis=1))]
    qq = np.linspace(0, q[-1], n); P = CubicSpline(q, pkt)(qq); R = np.interp(qq/q[-1], np.linspace(0, 1, len(prom)), prom)
    c = bpy.data.curves.new('r', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = 1; c.bevel_resolution = gladk; c.use_fill_caps = True
    s = c.splines.new('POLY'); s.points.add(n - 1)
    for p, co, r in zip(s.points, P, R): p.co = (*co, 1); p.radius = r
    s.use_smooth = True; c.materials.append(mat); o = bpy.data.objects.new('r', c); bpy.context.collection.objects.link(o)

# ---- bryły ------------------------------------------------------------------
d = np.load(TU + '/siatka.npz')
ametyst = szklo('ametyst', (.54, .29, .76), GEST); ametyst2 = szklo('ametyst2', (.54, .29, .76), GEST*1.25); jasny = szklo('jasny', (.62, .45, .84), GEST*1.1)
siatka('polkula', d['pv'], d['pt'], ametyst); siatka('mozdzek', d['mv'], d['mt'], ametyst2)

PIEN = np.array([(-.07, .07, -.06), (-.10, .05, -.18), (-.13, .03, -.30), (-.16, .02, -.44), (-.20, .01, -.60), (-.25, 0, -.80), (-.29, 0, -1.05), (-.31, 0, -1.35), (-.31, 0, -1.8), (-.29, 0, -2.4)])
dl = np.r_[0, np.cumsum(np.linalg.norm(np.diff(PIEN, axis=0), axis=1))]; os_pnia = CubicSpline(dl, PIEN)
GRUB = np.array([(0, .075), (.10, .085), (.18, .105), (.27, .145), (.36, .150), (.46, .115), (.58, .098), (.70, .100), (.82, .084), (1.0, .076), (1.4, .074), (2.0, .072), (3, .07)])
gr = CubicSpline(GRUB[:, 0], GRUB[:, 1])
qq = np.linspace(0, dl[-1], 160); fi = np.linspace(0, 2*np.pi, 48, endpoint=False)
V = []; T = []
for i, qx in enumerate(qq):
    p = os_pnia(qx); ta = os_pnia(qx, 1); ta /= np.linalg.norm(ta); a = np.cross(ta, [0, 1, 0]); a /= np.linalg.norm(a); b = np.cross(ta, a); r = float(gr(qx))
    if i == 0: r *= .5
    V += [p + r*(np.cos(x)*a*(1.0) + np.sin(x)*b) for x in fi]
V = np.array(V); m = len(fi)
for i in range(len(qq) - 1):
    for j in range(m):
        k = (j + 1) % m; T += [(i*m + j, i*m + k, (i + 1)*m + k), (i*m + j, (i + 1)*m + k, (i + 1)*m + j)]
g, dol = len(V), len(V) + 1; V = np.vstack([V, PIEN[0], PIEN[-1]]); e = (len(qq) - 1)*m
T += [(g, (j + 1) % m, j) for j in range(m)] + [(dol, e + j, e + (j + 1) % m) for j in range(m)]
T = np.array(T); ob = np.einsum('ij,ij->i', V[T[:, 0]], np.cross(V[T[:, 1]], V[T[:, 2]])).sum(); T = T if ob > 0 else T[:, ::-1]
if TRYB == 'szklo': siatka('pien', V, T, jasny, 1)      # bez pnia w przebiegu „nerwy”: jego załamania rwały wiązkę na pierścienie

# ---- włókna: wiązka z rdzenia, przez pień i torebkę, wachlarzem do grzbietów zakrętów
if TRYB == 'nerwy':
    rng = np.random.default_rng(5)
    mi, n, l = material('miod'); o = n.new('ShaderNodeOutputMaterial'); em = n.new('ShaderNodeEmission')
    los = n.new('ShaderNodeObjectInfo'); odc = n.new('ShaderNodeValToRGB'); l.new(los.outputs['Random'], odc.inputs[0])     # każde włókno w innym odcieniu miodu
    e = odc.color_ramp.elements; e[0].color = (.40, .135, .006, 1); e[1].color = (1.0, .66, .20, 1); e.new(.45).color = (.80, .39, .045, 1)
    lw = n.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; cien = n.new('ShaderNodeMix'); cien.data_type = 'RGBA'; cien.blend_type = 'MULTIPLY'
    cien.inputs[7].default_value = (.45, .32, .15, 1); l.new(lw.outputs['Facing'], cien.inputs[0]); l.new(odc.outputs[0], cien.inputs[6]); l.new(cien.outputs[2], em.inputs[0]); l.new(em.outputs[0], o.inputs['Surface'])
    c0 = np.array([-.06, .20, .06]); S = d['pg']; dobre = (d['ph'] > .93) & (S[:, 1] > .16) & (S[:, 2] > -.06); K = S[dobre]
    ILE = int(par('ILE', 64)); wyb = [int(np.argmax(K[:, 2]))]; dd = np.linalg.norm(K - K[wyb[0]], axis=1)
    for _ in range(ILE - 1): j = int(dd.argmax()); wyb.append(j); dd = np.minimum(dd, np.linalg.norm(K - K[j], axis=1))
    cele = K[wyb]; kat = np.arctan2(cele[:, 0] - c0[0], cele[:, 2] - c0[2] + .25); kol = np.argsort(kat)
    for ran, idx in enumerate(kol):
        c = c0 + (cele[idx] - c0)*rng.uniform(.80, .90); kier = (c - c0)/np.linalg.norm(c - c0)
        u = 2*(ran + .5)/ILE - 1; boki = np.sqrt(max(0, 1 - u*u))*rng.choice([-1, 1])*rng.uniform(.55, 1)     # miejsce włókna w przekroju wiązki
        pkt = []
        for qx in (2.3, 1.9, 1.6, 1.35, 1.2, 1.1, 1.0, .9, .8, .66, .5, .36, .24, .12):
            skr = np.pi*np.clip((qx - .74)/.42, 0, 1); cs, sn = np.cos(skr), np.sin(skr)      # skrzyżowanie piramid na granicy rdzenia
            p = os_pnia(qx); r = float(gr(qx))*.60; pkt.append(p + np.array([(u*cs - boki*sn)*r, (u*sn + boki*cs)*r, 0]) + rng.normal(0, .002, 3))
        w = c0 + np.array([u*.085, boki*.05, 0]); mid = w + kier*np.array([.9, .7, 1])*np.linalg.norm(c - w)*.42 + np.array([0, 0, .06])
        pkt += [w, mid, c]
        rurka(pkt, [.0044, .0044, .0044, .0044, .0044, .0044, .0044, .0046, .0050, .0054, .0052, .0046, .0036, .0020], mi, 140)
    for i in range(9):                                                                # do móżdżku
        u = (i + .5)/9*2 - 1; a = os_pnia(.40) + np.array([-.07, .05, u*.05]); k = np.array([-.52 - .16*np.cos(u*1.5), .22 + .1*np.sin(i*2.1), -.36 + u*.13])
        rurka([a, (a + k)/2 + np.array([.03, .04, u*.02]), k], [.0040, .0034, .0016], mi, 40)

# ---- światło: studio „jasnego pola” zapisane jako mapa otoczenia ------------------
kier = lambda az, el: np.array([math.sin(math.radians(az))*math.cos(math.radians(el)), math.cos(math.radians(az))*math.cos(math.radians(el)), math.sin(math.radians(el))])
patrz = kier(AZ, EL)                                       # od środka sceny do kamery
W, H = 1024, 512
lon = (np.arange(W) + .5)/W*2*np.pi - np.pi; lat = (np.arange(H) + .5)/H*np.pi - np.pi/2; LON, LAT = np.meshgrid(lon, lat)
Dx, Dy, Dz = np.cos(LAT)*np.cos(LON), np.cos(LAT)*np.sin(LON), np.sin(LAT)   # układ mapy Blendera, sprawdzony niżej
DIR = np.stack([Dx, Dy, Dz], -1)
prawo = np.cross(patrz, [0, 0, 1]); prawo = -prawo/np.linalg.norm(prawo); gora = np.cross(patrz, prawo); gora = gora if gora[2] > 0 else -gora
przod = DIR @ patrz; X = DIR @ prawo; Z = DIR @ gora
gl = lambda x, a, b: np.clip((x - a)/(b - a), 0, 1)**2*(3 - 2*np.clip((x - a)/(b - a), 0, 1))
env = np.zeros((H, W, 3))
kol = lambda h: (np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)])/255)**2.2
# tło za bryłą: jasne w środku, ku bokom coraz ciemniejszy fiolet – to rysuje krawędzie szkła
r = np.degrees(np.arccos(np.clip(-przod, -1, 1)))
jas = 1 - gl(r, par('R0', 12), par('R1', 52)); env += jas[..., None]*kol('#FBF8FF')*1.12 + (1 - jas)[..., None]*kol('#6E4FA6')*par('CIEMNO', .55)
env += ((przod < 0)*np.exp(-((Z + .55)/.30)**2)*np.exp(-((X - .2)/.6)**2))[..., None]*kol('#F6D9A0')*.35     # ciepłe odbicie od dołu
# od dołu miękkie, jasne światło: bez niego dolny brzeg płata skroniowego i potylicznego odbijał ciemny kraj otoczenia i wychodził czarno
d_ = gl(-DIR[..., 2], .02, .62)*par('DOL', .85); env = env*(1 - d_[..., None]) + d_[..., None]*kol('#D9CBF0')*par('DOLM', .95)
def okno(x0, x1, z0, z1, moc, barwa, m=.03):
    global env
    a = gl(X, x0 - m, x0 + m)*(1 - gl(X, x1 - m, x1 + m))*gl(Z, z0 - m, z0 + m)*(1 - gl(Z, z1 - m, z1 + m))*(przod > 0)
    env = env*(1 - a[..., None]) + a[..., None]*kol(barwa)*moc
przednie = (przod > 0)[..., None]; env = np.where(przednie, kol('#B9A6DC')*.55, env)
okno(-.80, -.30, .30, .86, par('OKNO', 9), '#FFFFFF'); okno(.62, .74, -.35, .70, par('PAS', 4), '#FFF6E6'); okno(-.5, .5, -.95, -.80, 1.4, '#E9DBFF')
img = bpy.data.images.new('env', W, H, float_buffer=True, alpha=False)
img.pixels.foreach_set(np.dstack([env, np.ones((H, W))]).astype(np.float32).ravel()); img.pack()
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; n, l = w.node_tree.nodes, w.node_tree.links; n.clear()
o = n.new('ShaderNodeOutputWorld'); b = n.new('ShaderNodeBackground'); l.new(b.outputs[0], o.inputs[0])
if TRYB == 'szklo':
    tc = n.new('ShaderNodeTexCoord'); te = n.new('ShaderNodeTexEnvironment'); te.image = img; te.image.colorspace_settings.name = 'Non-Color'
    # mapa Blendera: u = -atan2(y, x)/2π + ½ → odbijamy oś y, żeby zgadzała się z LON powyżej
    mp = n.new('ShaderNodeMapping'); mp.vector_type = 'POINT'; mp.inputs['Scale'].default_value = (1, -1, 1)
    l.new(tc.outputs['Generated'], mp.inputs[0]); l.new(mp.outputs[0], te.inputs[0]); l.new(te.outputs[0], b.inputs[0]); b.inputs[1].default_value = 1
else: b.inputs[0].default_value = (0, 0, 0, 1)

# ---- kamera i zapis -------------------------------------------------------------
dr = Vector(patrz.tolist()); c = bpy.data.cameras.new('k'); c.type = 'ORTHO'; c.sensor_fit = 'HORIZONTAL'; c.ortho_scale = SZER/JEDN
o = bpy.data.objects.new('k', c); o.rotation_euler = (-dr).to_track_quat('-Z', 'Y').to_euler(); R = o.rotation_euler.to_matrix()
o.location = dr*20 + R @ Vector(((SZER/2 - SRODEK[0])/JEDN, -(WYS/2 - SRODEK[1])/JEDN, 0)); bpy.context.collection.objects.link(o); sc.camera = o
sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = PROBKI; cy.use_denoising = True; cy.max_bounces = 16; cy.transmission_bounces = 16
cy.sample_clamp_indirect = 6; cy.sample_clamp_direct = 12; cy.blur_glossy = .1
sc.render.resolution_x, sc.render.resolution_y = SZER, WYS; sc.render.resolution_percentage = int(SKALA*100)
sc.render.film_transparent = TRYB == 'szklo'; sc.view_settings.view_transform = 'Standard'
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '16'
sc.render.filepath = WYNIK; bpy.ops.render.render(write_still=True)
