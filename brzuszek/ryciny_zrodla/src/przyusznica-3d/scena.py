"""Scena i render (Blender jako moduł Pythona, Cycles na procesorze).
  python scena.py <ujęcie> <skala> <próbki> <wynik.png>       – kolor (przezroczyste tło) + <wynik>_id.npz (maska obiektów, głębia, nachylenie – do kreski)
Ujęcia: bok, przod, tyl (opisuje je UJECIA). Gotowa rycina: skala 1, 80 próbek; potem zloz.py, podpisy.py, zrzut.js. Zmienne AZ, EL, BEZ, DUCH pozwalają szybko próbować innych ustawień."""
import sys, os, math, json, warnings; warnings.filterwarnings('ignore')
import bpy, numpy as np
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
TU = os.path.dirname(os.path.abspath(__file__)); SIAT = TU + '/../robocze/siatki/'
env = os.environ.get

# az: 0 – patrzymy z boku (od strony bocznej), 90 – od tyłu, 180 – od strony przyśrodkowej, -90 – od przodu
# zanik: obiekt rozpływa się w kartce; (kierunek, gdzie znika, gdzie już pełny)
X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1); GORA = lambda a, b: ((0, 0, -1), -a, -b); PRZ = lambda a, b: (Y, a, b); DOLX = lambda a, b: (Z, a, b)
ZANIK = {
    'bok': {'zuchwa': [PRZ(-7.3, -5.4)], 'zeby': [PRZ(-7.3, -5.4)], 'szczeka': [PRZ(-6.7, -5.0)], 'policz': [PRZ(-7.0, -5.2)], 'skron': [PRZ(-6.5, -4.8), GORA(7.95, 7.05), ((0, -1, 0), -5.2, -4.1)], 'mostkowy': [DOLX(-1.95, -.8)], 'dwubrz': [DOLX(-1.95, -.9)],
            'nerw': [PRZ(-6.4, -5.2), GORA(7.95, 7.2)], 'tetnica': [GORA(7.95, 7.2), DOLX(-1.95, -1.0)], 'zyla': [GORA(7.95, 7.2), DOLX(-1.95, -1.0)]},
    'tyl': {'zuchwa': [PRZ(-5.9, -3.9)], 'zeby': [PRZ(-5.4, -4.0)], 'skron': [GORA(7.25, 6.35), PRZ(-4.6, -3.2)], 'tetnica': [DOLX(-2.5, -1.3), GORA(7.2, 6.4), PRZ(-3.0, -2.1)], 'zyla': [DOLX(-2.5, -1.3), GORA(7.2, 6.4)], 'rylcgn': [DOLX(.5, 1.6)], 'ryljez': [PRZ(-.55, .15)], 'rylgar': [DOLX(1.45, 2.3)], 'skrzydlowy': [((1, 0, -.4), .95, 1.7)]},
    'przod': {},
}
SZKLO = {}                                                 # {ujęcie: {obiekt: (o ile prześwituje, od jakiej wysokości, pełny efekt)}} – próbowane na gałęzi żuchwy, ostatecznie niepotrzebne
UJECIA = {
    'bok':  dict(az=8, el=4, cel=(5.5, -.75, 3.05), szer=12.6, kadr=(1520, 1240), bez=('rylcgn', 'ryljez', 'rylgar', 'zeby'), duch=()),
    'tyl':  dict(az=150, el=-8, cel=(5.15, -.35, 2.30), szer=12.2, kadr=(1520, 1240), bez=('mostkowy', 'dwubrz', 'policz', 'chrzastka', 'szczeka'), duch=()),
    'przod': dict(az=-85, el=32, cel=(5.5, .2, 2.35), szer=12.6, kadr=(1520, 960), bez=tuple(k for k in ('zeby', 'szczeka', 'skron', 'chrzastka', 'zwacz', 'skrzydlowy', 'mostkowy', 'dwubrz', 'rylcgn', 'ryljez', 'rylgar', 'policz', 'tetnica', 'zyla', 'nerw', 'przewod')), duch=()),
}
BARWY = {   # (w bruździe, na grzbiecie, odmiana)
    'zuchwa': ('#e0cda8', '#f6ecd4', '#efe1c2'), 'zeby': ('#e2d6bd', '#fbf6e9', '#f4ecd9'), 'szczeka': ('#e0cda8', '#f6ecd4', '#efe1c2'), 'skron': ('#e0cda8', '#f5ead1', '#eee0c1'), 'chrzastka': ('#a9c4cc', '#d3e4e6', '#c4dadf'),
    'zwacz': ('#a04838', '#dd8671', '#cf735f'), 'skrzydlowy': ('#9c463a', '#da8270', '#cc705f'), 'mostkowy': ('#a9574a', '#e29c88', '#d88c78'), 'dwubrz': ('#9c4c40', '#d98a78', '#cc7967'),
    'rylcgn': ('#9c4c40', '#d98a78', '#cc7967'), 'ryljez': ('#9c4c40', '#d98a78', '#cc7967'), 'rylgar': ('#9c4c40', '#d98a78', '#cc7967'), 'policz': ('#b46a5a', '#e6ab98', '#dc9c89'),
}
GRUCZOL = dict(pow=('#c39a4c', '#f7e6b0', '#eed796'), gle=('#94601f', '#e2ab55', '#d39640'))
lin = lambda h: tuple(((int(h[i:i + 2], 16)/255 + .055)/1.055)**2.4 if int(h[i:i + 2], 16) > 10 else int(h[i:i + 2], 16)/255/12.92 for i in (1, 3, 5)) + (1,)

def material(nazwa):
    m = bpy.data.materials.new(nazwa); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); return m, nt.nodes, nt.links
def mieszaj(n, l, fac, a, b, tryb='MIX'):
    x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = tryb; x.clamp_factor = True
    for k, w in ((0, fac), (6, a), (7, b)):
        if isinstance(w, (tuple, float, int)): x.inputs[k].default_value = w
        else: l.new(w, x.inputs[k])
    return x.outputs[2]
def atrybut(n, nazwa): a = n.new('ShaderNodeAttribute'); a.attribute_name = nazwa; return a.outputs['Fac']
def zanik(n, l, lista):
    """0…1: jak bardzo punkt jest widoczny"""
    w = None; g = n.new('ShaderNodeNewGeometry')
    for kier, a, b in lista or []:
        d = n.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; d.inputs[1].default_value = kier; l.new(g.outputs['Position'], d.inputs[0]); m = n.new('ShaderNodeMapRange'); m.interpolation_type = 'SMOOTHSTEP'; m.inputs[1].default_value = a; m.inputs[2].default_value = b; l.new(d.outputs['Value'], m.inputs[0])
        if w is None: w = m.outputs[0]
        else: x = n.new('ShaderNodeMath'); x.operation = 'MULTIPLY'; l.new(w, x.inputs[0]); l.new(m.outputs[0], x.inputs[1]); w = x.outputs[0]
    return w
def rozplyn(n, l, lista, shader, o, szklo=None):
    """dokłada zanik do gotowego materiału (tylne ściany w strefie zaniku są niewidoczne)"""
    w = zanik(n, l, lista)
    if szklo:
        g = n.new('ShaderNodeNewGeometry'); s = n.new('ShaderNodeSeparateXYZ'); m = n.new('ShaderNodeMapRange'); m.interpolation_type = 'SMOOTHSTEP'; l.new(g.outputs['Position'], s.inputs[0]); l.new(s.outputs[2], m.inputs[0])
        lw = n.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .30; q = n.new('ShaderNodeMapRange'); q.inputs[3].default_value = 1 - szklo[0]; q.inputs[4].default_value = 1; l.new(lw.outputs['Facing'], q.inputs[0])
        m.inputs[1].default_value = szklo[1]; m.inputs[2].default_value = szklo[2]; m.inputs[3].default_value = 1; l.new(q.outputs[0], m.inputs[4]); x = n.new('ShaderNodeMath'); x.operation = 'MULTIPLY'; l.new(w, x.inputs[0]); l.new(m.outputs[0], x.inputs[1]); w = x.outputs[0]
    if w is None: l.new(shader, o.inputs[0]); return
    t = n.new('ShaderNodeBsdfTransparent'); x = n.new('ShaderNodeMixShader'); g = n.new('ShaderNodeNewGeometry'); q = n.new('ShaderNodeMath'); q.operation = 'SUBTRACT'; q.use_clamp = True; l.new(w, q.inputs[0]); l.new(g.outputs['Backfacing'], q.inputs[1])
    l.new(q.outputs[0], x.inputs[0]); l.new(t.outputs[0], x.inputs[1]); l.new(shader, x.inputs[2]); l.new(x.outputs[0], o.inputs[0])
def powierzchnia(nazwa, szorst=.55, polysk=.25, sss=0., duch=False, lista=None, szklo=None):
    m, n, l = material(nazwa); o = n.new('ShaderNodeOutputMaterial'); p = n.new('ShaderNodeBsdfPrincipled'); r, los = atrybut(n, 'rowek'), atrybut(n, 'los')
    trojka = lambda k: mieszaj(n, l, r, lin(k[0]), mieszaj(n, l, los, lin(k[1]), lin(k[2])))
    if nazwa == 'slinianka': kol = mieszaj(n, l, atrybut(n, 'glab'), trojka(GRUCZOL['pow']), trojka(GRUCZOL['gle']))
    else: kol = trojka(BARWY[nazwa])
    l.new(kol, p.inputs['Base Color']); p.inputs['Roughness'].default_value = szorst; p.inputs['Specular IOR Level'].default_value = polysk
    if sss: p.inputs['Subsurface Weight'].default_value = sss; p.inputs['Subsurface Radius'].default_value = (.35, .18, .08); p.inputs['Subsurface Scale'].default_value = .4
    if duch:
        t = n.new('ShaderNodeBsdfTransparent'); lw = n.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .35; mm = n.new('ShaderNodeMapRange'); mm.inputs[3].default_value = float(env('DUCH0', .16)); mm.inputs[4].default_value = float(env('DUCH1', .85))
        g = n.new('ShaderNodeNewGeometry'); z = n.new('ShaderNodeMath'); z.operation = 'SUBTRACT'; z.inputs[0].default_value = 1; l.new(g.outputs['Backfacing'], z.inputs[1])
        ml = n.new('ShaderNodeMath'); ml.operation = 'MULTIPLY'; l.new(lw.outputs['Facing'], mm.inputs[0]); l.new(mm.outputs[0], ml.inputs[0]); l.new(z.outputs[0], ml.inputs[1])
        x = n.new('ShaderNodeMixShader'); l.new(ml.outputs[0], x.inputs[0]); l.new(t.outputs[0], x.inputs[1]); l.new(p.outputs[0], x.inputs[2]); l.new(x.outputs[0], o.inputs[0])
    else: rozplyn(n, l, lista, p.outputs[0], o, szklo)
    return m
def gladka(nazwa, h, szorst=.35, polysk=.45, lista=None):
    m, n, l = material(nazwa); o = n.new('ShaderNodeOutputMaterial'); p = n.new('ShaderNodeBsdfPrincipled'); p.inputs['Base Color'].default_value = lin(h); p.inputs['Roughness'].default_value = szorst; p.inputs['Specular IOR Level'].default_value = polysk; rozplyn(n, l, lista, p.outputs[0], o); return m
def siatka(nazwa, mat, nr):
    d = np.load(SIAT + nazwa + '.npz'); v, t = d['v'], d['t']; me = bpy.data.meshes.new(nazwa); me.vertices.add(len(v)); me.vertices.foreach_set('co', v.ravel()); me.loops.add(t.size); me.loops.foreach_set('vertex_index', t.ravel())
    me.polygons.add(len(t)); me.polygons.foreach_set('loop_start', np.arange(0, t.size, 3)); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth', np.ones(len(t), bool))
    for k in d.files:
        if k not in 'vt': a = me.attributes.new(k, 'FLOAT', 'POINT'); a.data.foreach_set('value', np.clip(d[k], 0, 1).ravel())
    me.validate(); o = bpy.data.objects.new(nazwa, me); bpy.context.collection.objects.link(o); me.materials.append(mat); o.pass_index = nr; return o
def rurka(nazwa, pkt, prom, mat, nr):
    pkt = np.array(pkt, float); prom = np.interp(np.linspace(0, 1, len(pkt)), np.linspace(0, 1, len(prom)), prom); c = bpy.data.curves.new(nazwa, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = 1; c.bevel_resolution = 6; c.use_fill_caps = True
    s = c.splines.new('POLY'); s.points.add(len(pkt) - 1); s.use_smooth = True
    for p, co, r in zip(s.points, pkt, prom): p.co = (*co, 1); p.radius = r
    c.materials.append(mat); o = bpy.data.objects.new(nazwa, c); bpy.context.collection.objects.link(o); o.pass_index = nr; return o

def main(uj, skala, probki, wynik):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; U = dict(UJECIA[uj])
    if env('AZ'): U['az'] = float(env('AZ'))
    if env('EL'): U['el'] = float(env('EL'))
    if env('BEZ') is not None: U['bez'] = env('BEZ').split(',')
    if env('DUCH') is not None: U['duch'] = env('DUCH').split(',')
    if env('SZER'): U['szer'] = float(env('SZER'))
    if env('CEL'): U['cel'] = eval(env('CEL'))
    for nr, k in enumerate(list(BARWY) + ['slinianka'], 1):
        if k in U['bez'] or not os.path.exists(SIAT + k + '.npz'): continue
        kosc = k in ('zuchwa', 'zeby', 'skron', 'szczeka'); siatka(k, powierzchnia(k, .62 if kosc else .5, .25 if kosc else .3, .12 if k == 'slinianka' else 0, k in U['duch'], ZANIK[uj].get(k), None if env('SZKLO') == '0' else SZKLO.get(uj, {}).get(k)), nr)
    RUR = {'tetnica': ('#c23b30', 30), 'zyla': ('#4b79ad', 31), 'nerw': ('#f7e27a', 32), 'przewod': ('#b98a1e', 33)}
    if os.path.exists(SIAT + 'rurki.json'):
        for nazwa, r in json.load(open(SIAT + 'rurki.json')).items():
            if (r['ujecia'] and uj not in r['ujecia']) or r['rodzaj'] in U['bez'] or nazwa in U['bez']: continue
            h, nr = RUR[r['rodzaj']]; mat = bpy.data.materials.get(r['rodzaj']) or gladka(r['rodzaj'], h, lista=ZANIK[uj].get(r['rodzaj'])); rurka(nazwa, r['pkt'], r['prom'], mat, nr)
    # światło: duża miękka lampa z lewej-góry względem patrzącego, słabe wypełnienie, jasne otoczenie w kolorze kartki
    az, el = math.radians(U['az']), math.radians(U['el']); patrz = np.array([math.cos(az)*math.cos(el), math.sin(az)*math.cos(el), math.sin(el)]); pr = np.cross(-patrz, [0, 0, 1]); pr /= np.linalg.norm(pr); go = np.cross(pr, -patrz); cel = np.array(U['cel'])
    def lampa(kier, moc, rozm, barwa):
        k = kier[0]*pr + kier[1]*go + kier[2]*patrz; k /= np.linalg.norm(k); d = bpy.data.lights.new('l', 'AREA'); d.energy = moc; d.size = rozm; d.color = lin(barwa)[:3]; o = bpy.data.objects.new('l', d); o.location = Vector(cel + k*30); o.rotation_euler = Vector((-k).tolist()).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
    lampa((-.75, .85, .95), float(env('LG', 5600)), 14, '#fff6e6'); lampa((.9, .05, .8), float(env('LW', 900)), 22, '#e9efff'); lampa((.35, .9, -.8), float(env('LT', 1500)), 10, '#ffffff')
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground'); b.inputs[0].default_value = lin('#fdf6ea'); b.inputs[1].default_value = float(env('SW', .40))
    if not b.outputs[0].links: ow = w.node_tree.nodes.new('ShaderNodeOutputWorld'); w.node_tree.links.new(b.outputs[0], ow.inputs[0])
    c = bpy.data.cameras.new('k'); c.sensor_fit = 'HORIZONTAL'; odl = 60; c.angle = 2*math.atan(U['szer']/2/odl); c.clip_end = 300; k = bpy.data.objects.new('k', c); k.location = Vector(cel + patrz*odl); k.rotation_euler = Vector((-patrz).tolist()).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(k); sc.camera = k
    sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = probki; cy.use_denoising = True; cy.max_bounces = 6; cy.transparent_max_bounces = 24; cy.sample_clamp_indirect = 4
    sc.render.resolution_x, sc.render.resolution_y = U['kadr']; sc.render.resolution_percentage = int(skala*100); sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
    sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.filepath = wynik; bpy.context.view_layer.update()
    if env('KOLOR', '1') == '1': bpy.ops.render.render(write_still=True)
    # rzut punktów podpisów
    pk = SIAT + 'punkty.json'
    if os.path.exists(pk):
        P = json.load(open(pk)); json.dump({a: [round(q.x, 5), round(1 - q.y, 5), round(q.z, 3)] for a, xyz in P.items() for q in [world_to_camera_view(sc, k, Vector(xyz))]}, open(wynik[:-4] + '_pkt.json', 'w'))
    if env('ID', '1') == '1':
        def mat_id(klucz):       # R – numer obiektu, G – odległość od kamery, B – stopień zaniku (do osłabienia kreski)
            m, n, l = material('id'); o = n.new('ShaderNodeOutputMaterial'); e = n.new('ShaderNodeEmission'); oi = n.new('ShaderNodeObjectInfo'); cd = n.new('ShaderNodeCameraData'); co = n.new('ShaderNodeCombineColor')
            l.new(oi.outputs['Object Index'], co.inputs[0]); l.new(cd.outputs['View Z Depth'], co.inputs[1]); l.new(co.outputs[0], e.inputs[0]); w = zanik(n, l, ZANIK[uj].get(klucz))
            if w is None: co.inputs[2].default_value = 1; l.new(e.outputs[0], o.inputs[0]); return m
            l.new(w, co.inputs[2]); g = n.new('ShaderNodeMath'); g.operation = 'GREATER_THAN'; g.inputs[1].default_value = .35; l.new(w, g.inputs[0]); t = n.new('ShaderNodeBsdfTransparent'); x = n.new('ShaderNodeMixShader'); l.new(g.outputs[0], x.inputs[0]); l.new(t.outputs[0], x.inputs[1]); l.new(e.outputs[0], x.inputs[2]); l.new(x.outputs[0], o.inputs[0]); return m
        MI = {}
        for ob in bpy.data.objects:
            if ob.type in ('MESH', 'CURVE'):
                if ob.name in U['duch']: ob.hide_render = True
                kl = ob.data.materials[0].name; MI[kl] = MI.get(kl) or mat_id(kl); ob.data.materials.clear(); ob.data.materials.append(MI[kl])
        cy.samples = 1; cy.use_denoising = False; cy.pixel_filter_type = 'BOX'; cy.filter_width = .01; sc.render.resolution_percentage = int(skala*200); sc.view_settings.view_transform = 'Raw'; b.inputs[1].default_value = 0
        sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.image_settings.color_mode = 'RGB'; sc.render.image_settings.color_depth = '32'; f = wynik[:-4] + '_id.exr'; sc.render.filepath = f; bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(f); im.colorspace_settings.name = 'Non-Color'; a = np.empty(len(im.pixels), np.float32); im.pixels.foreach_get(a); a = a.reshape(im.size[1], im.size[0], -1)[::-1]; np.savez_compressed(wynik[:-4] + '_id.npz', id=np.round(a[..., 0]).astype(np.uint8), gl=a[..., 1], zan=a[..., 2]); os.remove(f)
if __name__ == '__main__': main(sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), os.path.abspath(sys.argv[4]))
