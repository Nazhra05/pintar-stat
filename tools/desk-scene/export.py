# Denoises and tone-maps the baked EXR into sRGB textures, renders previews, and exports desk-scene.glb.
# Run after scene.py: blender -b --python export.py -- '{"exposure": 1.0, "sat": 1.1}'
import bpy, numpy as np, math, sys, os, json
from mathutils import Vector
OUT = "/content/out"
ARGS = json.loads(sys.argv[sys.argv.index("--") + 1]) if "--" in sys.argv else {}
EXPOSURE = ARGS.get("exposure"); SAT = ARGS.get("sat", 1.1)
bpy.ops.wm.open_mainfile(filepath=f"{OUT}/scene.blend")
S = bpy.context.scene
GROUPS = ["ROOM", "DESK", "PHONE"]

def denoise(name):
    # Blender's own OIDN denoiser, run through the compositor on the baked texture
    src = bpy.data.images.load(f"{OUT}/{name}.exr"); w, h = src.size
    S.use_nodes = True; nt = S.node_tree; nt.nodes.clear()
    i = nt.nodes.new("CompositorNodeImage"); i.image = src
    d = nt.nodes.new("CompositorNodeDenoise"); d.use_hdr = True; d.prefilter = 'ACCURATE'
    c = nt.nodes.new("CompositorNodeComposite")
    nt.links.new(i.outputs["Image"], d.inputs["Image"]); nt.links.new(d.outputs["Image"], c.inputs["Image"])
    hidden = {o.name: o.hide_render for o in bpy.data.objects}
    for o in bpy.data.objects: o.hide_render = True
    S.render.engine = 'BLENDER_WORKBENCH'
    S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage = w, h, 100
    S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '32'
    S.render.filepath = f"{OUT}/{name}_dn.exr"; bpy.ops.render.render(write_still=True)
    S.use_nodes = False; S.render.engine = 'CYCLES'
    for o in bpy.data.objects: o.hide_render = hidden[o.name]

def tonemap(name):
    src = bpy.data.images.load(f"{OUT}/{name}_dn.exr"); w, h = src.size
    px = np.empty(w * h * 4, np.float32); src.pixels.foreach_get(px); px = px.reshape(-1, 4)
    c = np.maximum(px[:, :3] * EXPOSURE, 0)
    c = np.clip((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0, 1)  # ACES fit
    l = (c * [0.2126, 0.7152, 0.0722]).sum(1, keepdims=True)
    c = np.clip(l + (c - l) * SAT, 0, 1)
    c = np.where(c <= 0.0031308, c * 12.92, 1.055 * np.power(c, 1 / 2.4) - 0.055)
    px[:, :3] = c; px[:, 3] = 1
    img = bpy.data.images.new(name + "_lit", w, h, alpha=False)
    img.pixels.foreach_set(px.ravel())
    img.filepath_raw = f"{OUT}/{name}.png"; img.file_format = 'PNG'; img.save()
    img.colorspace_settings.name = 'sRGB'
    return img

def single(o, m):
    o.data.materials.clear(); o.data.materials.append(m)
    for p in o.data.polygons: p.material_index = 0

def emit_mat(name, img):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    nt.nodes.remove(nt.nodes["Principled BSDF"])
    t = nt.nodes.new("ShaderNodeTexImage"); t.image = img
    e = nt.nodes.new("ShaderNodeEmission")
    nt.links.new(t.outputs["Color"], e.inputs["Color"]); nt.links.new(e.outputs[0], nt.nodes["Material Output"].inputs["Surface"])
    return m

def base_mat(name, img):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    b = nt.nodes["Principled BSDF"]; t = nt.nodes.new("ShaderNodeTexImage"); t.image = img
    nt.links.new(t.outputs["Color"], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = 1.0
    return m

for g in GROUPS: denoise(g)
if EXPOSURE is None:
    # auto exposure: the median brightness of the desk texture lands at a mid grey
    d = bpy.data.images.load(f"{OUT}/DESK_dn.exr"); px = np.empty(d.size[0] * d.size[1] * 4, np.float32); d.pixels.foreach_get(px)
    lum = (px.reshape(-1, 4)[:, :3] * [0.2126, 0.7152, 0.0722]).sum(1)
    EXPOSURE = float(0.1 / np.median(lum[lum > 1e-4])); print("exposure", round(EXPOSURE, 3), flush=True)
imgs = {g: tonemap(g) for g in GROUPS}
# preview: emission-only materials, so the render shows exactly the texture the app will show
for g in GROUPS: single(bpy.data.objects[g], emit_mat("E_" + g, imgs[g]))
sm = bpy.data.materials.new("E_SCREEN"); sm.use_nodes = True
sm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.006, 0.007, 0.009, 1)
single(bpy.data.objects["SCREEN"], sm)
for o in bpy.data.objects:
    if o.type == 'LIGHT' or (o.type == 'MESH' and o.name not in GROUPS + ["SCREEN"]): o.hide_render = True
S.world.node_tree.nodes["Background"].inputs[1].default_value = 0.0
S.cycles.samples = 8; S.cycles.max_bounces = 0; S.cycles.use_denoising = False
S.view_settings.view_transform = 'Standard'; S.view_settings.look = 'None'
S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_depth = '8'
cam = bpy.data.objects["cam"]
def shot(path, w, h, loc, target, vfov):
    S.render.resolution_x, S.render.resolution_y = w, h
    cam.location = loc; cam.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    cam.data.angle = math.radians(vfov); S.render.filepath = path; bpy.ops.render.render(write_still=True)
shot(f"{OUT}/preview-desktop.png", 1440, 900, (0.0, -0.75, 1.28), (0.05, 1.3, 1.18), 56)
shot(f"{OUT}/preview-mobile.png", 390, 844, (0.12, -0.45, 1.22), (0.22, 0.9, 0.95), 66)

# export: base-colour materials (the app draws them unlit)
for g in GROUPS: single(bpy.data.objects[g], base_mat("M_" + g, imgs[g]))
bpy.ops.object.select_all(action='DESELECT')
for n in GROUPS + ["SCREEN"]: bpy.data.objects[n].select_set(True)
bpy.ops.export_scene.gltf(filepath=f"{OUT}/desk-scene.glb", export_format='GLB', use_selection=True,
                          export_image_format='WEBP', export_image_quality=88, export_normals=False,
                          export_cameras=False, export_lights=False)
print("exported", os.path.getsize(f"{OUT}/desk-scene.glb"), flush=True)
