"""Druza ametystu – nagroda za wszystko umiane. Blender jako moduł Pythona (pip install bpy), Cycles na procesorze.
  python druza.py wynik.png [próbki] [skala]     – przezroczyste tło, potem:  python druza.py zapisz wynik.png ../grafika/druza.webp"""
import sys, math, os, warnings; warnings.filterwarnings('ignore')
if sys.argv[1] == 'zapisz':
    from PIL import Image; import numpy as np
    im = Image.open(sys.argv[2]).convert('RGBA'); im = im.crop(im.getbbox()); im = im.crop((0, 0, im.width, round(im.height*.86)));      # bez skałki: dół chowa się za brzegiem płyty
    a = np.asarray(im, float).copy(); l = a[..., :3] @ [.3, .59, .11]/255
    SK = np.array([[0, 62, 40, 112], [.25, 98, 70, 160], [.5, 140, 112, 200], [.75, 198, 180, 233], [.92, 244, 239, 252], [1, 255, 255, 255]], float); m = np.dstack([np.interp(l, SK[:, 0], SK[:, i]) for i in (1, 2, 3)]); a[..., :3] = a[..., :3]*.42 + m*.58
    im = Image.fromarray(a.clip(0, 255).round().astype(np.uint8), 'RGBA'); im = im.resize((520, round(im.height*520/im.width)), Image.LANCZOS); im.save(sys.argv[3], quality=80, alpha_quality=85, method=6); print(im.size, os.path.getsize(sys.argv[3])//1024, 'KB'); sys.exit()
import bpy, numpy as np
from mathutils import Vector, Matrix
WYNIK, PROBKI, SKALA = os.path.abspath(sys.argv[1]), int(sys.argv[2]) if len(sys.argv) > 2 else 96, float(sys.argv[3]) if len(sys.argv) > 3 else 1
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; rng = np.random.default_rng(12)
def szklo(nazwa, barwa, gest, chrop):
    m = bpy.data.materials.new(nazwa); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; n.clear(); o = n.new('ShaderNodeOutputMaterial'); g = n.new('ShaderNodeBsdfGlass'); g.inputs['IOR'].default_value = 1.42; g.inputs['Roughness'].default_value = chrop
    v = n.new('ShaderNodeVolumeAbsorption'); v.inputs['Color'].default_value = (*barwa, 1); v.inputs['Density'].default_value = gest; l.new(g.outputs[0], o.inputs[0]); l.new(v.outputs[0], o.inputs['Volume']); return m
def matowy(nazwa, barwa):
    m = bpy.data.materials.new(nazwa); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*barwa, 1); b.inputs['Roughness'].default_value = .62; return m
AM = [szklo(f'a{i}', (.50, .28, .80), g, .03) for i, g in enumerate((1.9, 2.7, 3.6))]; SKALKA = matowy('skala', (.40, .30, .56))
def krysztal(p, kier, r, h, mat):
    """Słup kwarcu: sześć nierównych ścian i ostrosłup na końcu, z wierzchołkiem trochę obok osi."""
    f = rng.uniform(0, 1.05); w = rng.uniform(.82, 1.14, 6); pr = [(math.cos(f + i*math.pi/3)*r*w[i], math.sin(f + i*math.pi/3)*r*w[i]) for i in range(6)]; sz = h*rng.uniform(.62, .76); V = [(x*.80, y*.80, -.25) for x, y in pr] + [(x, y, sz + rng.uniform(-.05, .05)*h) for x, y in pr] + [(rng.uniform(-.2, .2)*r, rng.uniform(-.2, .2)*r, h)]
    F = [tuple(range(5, -1, -1))] + [(i, (i + 1) % 6, 6 + (i + 1) % 6, 6 + i) for i in range(6)] + [(6 + i, 6 + (i + 1) % 6, 12) for i in range(6)]
    me = bpy.data.meshes.new('k'); me.from_pydata(V, [], F); o = bpy.data.objects.new('k', me); bpy.context.collection.objects.link(o); me.materials.append(mat); o.matrix_world = Matrix.Translation(Vector(p)) @ Vector((0, 0, 1)).rotation_difference(Vector(kier)).to_matrix().to_4x4(); b = o.modifiers.new('b', 'BEVEL'); b.width = .010; b.segments = 2
glowne = [((.05, 0, 0), (.04, .02, 1), .33, 2.15), ((-.48, .12, 0), (-.30, .06, 1), .26, 1.62), ((.56, .10, 0), (.34, .05, 1), .27, 1.70), ((-.16, -.34, 0), (-.10, -.34, 1), .23, 1.24), ((.30, -.36, 0), (.20, -.38, 1), .22, 1.12), ((-.92, .05, 0), (-.62, .0, 1), .20, 1.18), ((1.02, .02, 0), (.66, -.04, 1), .21, 1.22), ((-.62, -.34, 0), (-.46, -.42, 1), .17, .84), ((.76, -.36, 0), (.50, -.44, 1), .17, .82), ((.16, .40, 0), (.10, .30, 1), .24, 1.75), ((-1.22, -.10, 0), (-.95, -.16, 1), .13, .72), ((1.34, -.10, 0), (.98, -.18, 1), .13, .74)]
for i, (p, k, r, h) in enumerate(glowne): krysztal(p, k, r, h, AM[i % 3])
for i in range(110):
    a = rng.uniform(0, 2*math.pi); q = rng.uniform(.25, 1.0); x, y = 1.42*q*math.cos(a), .62*q*math.sin(a) - .06; krysztal((x, y, -.05), (x*.55 + rng.normal(0, .14), y*.75 - .18 + rng.normal(0, .14), 1), rng.uniform(.05, .12), rng.uniform(.22, .66), AM[i % 3])
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=1); s = bpy.context.object; s.scale = (1.50, .66, .22); s.location = (0, .04, -.24); s.data.materials.append(SKALKA); tx = bpy.data.textures.new('t', 'VORONOI'); tx.noise_scale = .34; d = s.modifiers.new('d', 'DISPLACE'); d.texture = tx; d.strength = .22
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (.80, .74, .92, 1); b.inputs[1].default_value = .72
def swiatlo(p, moc, roz, barwa=(1, 1, 1)):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = moc; l.size = roz; l.color = barwa; o = bpy.data.objects.new('l', l); o.location = p; o.rotation_euler = (Vector((0, 0, .7)) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
swiatlo((-3.2, -3.0, 4.6), 620, 2.2); swiatlo((3.4, 2.6, 3.2), 520, 2.6, (.93, .86, 1)); swiatlo((0, 3.6, .8), 260, 3.0, (.90, .80, 1)); swiatlo((2.6, -4, 1.0), 90, 1.0)
c = bpy.data.cameras.new('c'); c.lens = 62; o = bpy.data.objects.new('c', c); o.location = (0, -7.4, 1.75); o.rotation_euler = (Vector((0, 0, .78)) - o.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); sc.camera = o
sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = PROBKI; cy.use_denoising = True; cy.max_bounces = 14; cy.transmission_bounces = 14; cy.sample_clamp_indirect = 6
sc.render.resolution_x, sc.render.resolution_y = 1000, 720; sc.render.resolution_percentage = int(SKALA*100); sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.filepath = WYNIK; bpy.ops.render.render(write_still=True)
