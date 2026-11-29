# Builds the Kelas 0 Langkah 1 office in low-poly geometry, then bakes light per group into EXR.
# Run in Blender 4.2 LTS on a GPU runtime: blender -b --python scene.py   (output in /content/out; then run export.py)
import bpy, bmesh, math, random, time, os
from mathutils import Vector, Euler
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
OUT = "/content/out"; os.makedirs(OUT, exist_ok=True)
COL = {}
for g in ["ROOM", "DESK", "PHONE", "SCREEN", "HIDDEN"]:
    c = bpy.data.collections.new(g); S.collection.children.link(c); COL[g] = c

def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c]

def mat(name, hexc, rough=0.8, tex=None, scale=6.0, var=0.12, emit=0.0, brick=None, rot=None):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]; col = lin(hexc)
    b.inputs["Roughness"].default_value = rough
    out = None
    if tex:
        tc = nt.nodes.new("ShaderNodeTexCoord"); vec = tc.outputs["Object"]
        if rot:
            mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = rot
            nt.links.new(vec, mp.inputs["Vector"]); vec = mp.outputs["Vector"]
        if tex == "brick":
            t = nt.nodes.new("ShaderNodeTexBrick"); t.offset = 0.0
            t.inputs["Scale"].default_value = 1.0
            t.inputs["Brick Width"].default_value = brick["w"]; t.inputs["Row Height"].default_value = brick["h"]
            t.inputs["Mortar Size"].default_value = brick["m"]; t.inputs["Mortar Smooth"].default_value = 0.2
            t.inputs["Color1"].default_value = col + [1]; t.inputs["Color2"].default_value = lin(brick["c2"]) + [1]
            t.inputs["Mortar"].default_value = lin(brick["mc"]) + [1]
            nt.links.new(vec, t.inputs["Vector"]); out = t.outputs["Color"]
        else:
            t = nt.nodes.new("ShaderNodeTexNoise" if tex == "noise" else "ShaderNodeTexWave")
            t.inputs["Scale"].default_value = scale
            if tex == "wave":
                t.inputs["Distortion"].default_value = 7.0; t.inputs["Detail"].default_value = 3.0
            nt.links.new(vec, t.inputs["Vector"])
            r = nt.nodes.new("ShaderNodeValToRGB")
            r.color_ramp.elements[0].color = [c * (1 - var) for c in col] + [1]
            r.color_ramp.elements[1].color = [min(1, c * (1 + var * 0.5)) for c in col] + [1]
            nt.links.new(t.outputs["Fac"], r.inputs["Fac"]); out = r.outputs["Color"]
        nt.links.new(out, b.inputs["Base Color"])
    else:
        b.inputs["Base Color"].default_value = col + [1]
    if emit:
        if out: nt.links.new(out, b.inputs["Emission Color"])
        else: b.inputs["Emission Color"].default_value = col + [1]
        b.inputs["Emission Strength"].default_value = emit
    return m

def put(name, bm, m, g, smooth=False):
    for f in bm.faces: f.smooth = smooth
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(m)
    o = bpy.data.objects.new(name, me); COL[g].objects.link(o); return o

def xform(bm, loc, rx=0.0, ry=0.0, rz=0.0):
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Euler((rx, ry, rz), 'XYZ').to_matrix(), verts=bm.verts)
    bmesh.ops.translate(bm, vec=Vector(loc), verts=bm.verts)

def box(name, size, loc, m, g, bev=0.0, rx=0.0, ry=0.0, rz=0.0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    if bev > 0:
        bmesh.ops.bevel(bm, geom=bm.verts[:] + bm.edges[:], offset=bev, offset_type='OFFSET',
                        segments=3, profile=0.5, affect='EDGES', clamp_overlap=True)
    xform(bm, loc, rx, ry, rz); return put(name, bm, m, g)

def cyl(name, r1, r2, h, loc, m, g, segs=24, rx=0.0, ry=0.0, rz=0.0, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=h)
    xform(bm, loc, rx, ry, rz); return put(name, bm, m, g, smooth)

def blob(name, r, loc, m, g, scale=(1, 1, 1), subd=1, jitter=0.15, smooth=False):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=subd, radius=r)
    for v in bm.verts:
        v.co += Vector([random.uniform(-1, 1) for _ in range(3)]) * r * jitter
    bmesh.ops.scale(bm, vec=Vector(scale), verts=bm.verts)
    xform(bm, loc); return put(name, bm, m, g, smooth)

# ---------- materials ----------
M = dict(
    wall=mat("wall", "#e8dcc2", 0.9, "noise", 3, 0.05),
    skirt=mat("skirt", "#6f513a", 0.6),
    floor=mat("floor", "#d6cdbd", 0.35, "brick", brick=dict(w=0.4, h=0.4, m=0.004, c2="#cbc0ad", mc="#968c7d")),
    ceil=mat("ceil", "#f1ece2", 0.9),
    frame=mat("frame", "#4b3a2c", 0.4),
    sill=mat("sill", "#d3cab8", 0.5),
    blind=mat("blind", "#ece3cf", 0.9),
    wood=mat("wood", "#8e5b33", 0.45, "wave", 5.0, 0.1),
    woodDark=mat("woodDark", "#5e3b22", 0.5, "wave", 5.0, 0.1),
    black=mat("black", "#232428", 0.4),
    white=mat("white", "#e7e6e1", 0.5),
    grey=mat("grey", "#9aa0a6", 0.5, "noise", 20, 0.05),
    greyDark=mat("greyDark", "#4a4e55", 0.5),
    sheet=mat("sheet", "#f4f6f8", 0.5, "brick", emit=0.3, rot=(math.radians(90), 0, 0),
              brick=dict(w=0.06, h=0.016, m=0.0012, c2="#e6edf3", mc="#9fb0bf")),
    keys=mat("keys", "#d9d9d4", 0.5, "brick", brick=dict(w=0.019, h=0.019, m=0.0025, c2="#cfcfca", mc="#8b8b86")),
    deskmat=mat("deskmat", "#363b44", 0.8),
    paper=mat("paper", "#f3f0e8", 0.7),
    folderG=mat("folderG", "#3f7d52", 0.6), folderB=mat("folderB", "#2f5f9e", 0.6),
    mug=mat("mug", "#c8553d", 0.35), coffee=mat("coffee", "#3b2416", 0.2),
    leaf=mat("leaf", "#4f7d38", 0.7), leaf2=mat("leaf2", "#3d6a2d", 0.7), pot=mat("pot", "#b06a44", 0.7),
    cork=mat("cork", "#b98a57", 0.9, "noise", 40, 0.15),
    noteY=mat("noteY", "#f2d65c", 0.8), noteP=mat("noteP", "#ef9fb4", 0.8), noteB=mat("noteB", "#8fc4e8", 0.8),
    clock=mat("clock", "#f5f2ea", 0.4), red=mat("red", "#c0392b", 0.4),
    binder=[mat("b%d" % i, h, 0.5) for i, h in enumerate(["#2f5f9e", "#3f7d52", "#c0392b", "#d9a43a", "#2f5f9e", "#6b4c8a", "#3f7d52", "#2f5f9e"])],
    phone=mat("phone", "#1d1f24", 0.3), screen=mat("screenOff", "#0b0d11", 0.2),
    daylight=mat("daylight", "#e3ecf6", 0.9, emit=2.0),
    lampMetal=mat("lampMetal", "#2f3236", 0.4), bulb=mat("bulb", "#fff1d6", 0.5, emit=12.0),
)
# ---------- room ----------
W, YB, YF, H, T = 2.2, 1.3, -2.6, 3.0, 0.15
X0, X1, Z0, Z1 = -1.35, 0.35, 1.0, 2.3
CX = (X0 + X1) / 2; YC = YB + T / 2
box("floor", (2 * W, YB - YF, 0.1), (0, (YB + YF) / 2, -0.05), M["floor"], "ROOM")
box("ceil", (2 * W, YB - YF + T, 0.1), (0, (YB + YF) / 2, H + 0.05), M["ceil"], "HIDDEN")
box("front", (2 * W, 0.1, H), (0, YF - 0.05, H / 2), M["wall"], "HIDDEN")
box("wallL", (0.1, YB - YF, H), (-W - 0.05, (YB + YF) / 2, H / 2), M["wall"], "ROOM")
box("wallR", (0.1, YB - YF, H), (W + 0.05, (YB + YF) / 2, H / 2), M["wall"], "ROOM")
box("backL", (X0 + W, T, H), ((-W + X0) / 2, YC, H / 2), M["wall"], "ROOM")
box("backR", (W - X1, T, H), ((X1 + W) / 2, YC, H / 2), M["wall"], "ROOM")
box("backB", (X1 - X0, T, Z0), (CX, YC, Z0 / 2), M["wall"], "ROOM")
box("backT", (X1 - X0, T, H - Z1), (CX, YC, Z1 + (H - Z1) / 2), M["wall"], "ROOM")
box("skirtB", (2 * W, 0.02, 0.1), (0, YB - 0.01, 0.05), M["skirt"], "ROOM")
box("skirtL", (0.02, YB - YF, 0.1), (-W + 0.01, (YB + YF) / 2, 0.05), M["skirt"], "ROOM")
box("skirtR", (0.02, YB - YF, 0.1), (W - 0.01, (YB + YF) / 2, 0.05), M["skirt"], "ROOM")
FW, YW = 0.05, YB + 0.06
box("fT", (X1 - X0, 0.08, FW), (CX, YW, Z1 - FW / 2), M["frame"], "ROOM")
box("fB", (X1 - X0, 0.08, FW), (CX, YW, Z0 + FW / 2), M["frame"], "ROOM")
box("fL", (FW, 0.08, Z1 - Z0), (X0 + FW / 2, YW, (Z0 + Z1) / 2), M["frame"], "ROOM")
box("fR", (FW, 0.08, Z1 - Z0), (X1 - FW / 2, YW, (Z0 + Z1) / 2), M["frame"], "ROOM")
box("fM", (0.04, 0.07, Z1 - Z0), (CX, YW, (Z0 + Z1) / 2), M["frame"], "ROOM")
box("fH", (X1 - X0, 0.07, 0.04), (CX, YW, 1.95), M["frame"], "ROOM")
box("sill", (X1 - X0 + 0.12, 0.2, 0.03), (CX, YB - 0.04, Z0 - 0.015), M["sill"], "ROOM", bev=0.005)
box("rail", (X1 - X0 + 0.2, 0.06, 0.04), (CX, YB - 0.06, Z1 + 0.08), M["white"], "ROOM")
# the blinds are closed; a glowing panel behind them lets a little daylight through the gaps
box("daylight", (X1 - X0 + 0.1, 0.02, Z1 - Z0 + 0.1), (CX, YB + 0.3, (Z0 + Z1) / 2), M["daylight"], "ROOM")
for i in range(22):
    box("slat%d" % i, (0.09, 0.004, 1.42), (X0 - 0.02 + i * 0.08, YB - 0.09, Z1 + 0.06 - 0.71),
        M["blind"], "ROOM", rz=math.radians(18 + random.uniform(-3, 3)))
# clock at 16:45
CC = Vector((1.3, YB - 0.025, 2.2))
cyl("clockRim", 0.17, 0.17, 0.05, CC, M["black"], "ROOM", segs=40, rx=math.radians(90))
cyl("clockFace", 0.152, 0.152, 0.054, CC, M["clock"], "ROOM", segs=40, rx=math.radians(90))
YF2 = CC.y - 0.029
for i in range(12):
    a = math.radians(i * 30); L = 0.03 if i % 3 == 0 else 0.018
    box("tick%d" % i, (0.008, 0.003, L), (CC.x + 0.13 * math.sin(a), YF2, CC.z + 0.13 * math.cos(a)), M["black"], "ROOM", ry=a)
for nm, deg, L, w, dy in [("hourH", 142.5, 0.075, 0.013, 0.0), ("minH", 270.0, 0.112, 0.008, 0.003)]:
    a = math.radians(deg)
    box(nm, (w, 0.003, L), (CC.x + math.sin(a) * (L / 2 - 0.012), YF2 - 0.002 - dy, CC.z + math.cos(a) * (L / 2 - 0.012)), M["black"], "ROOM", ry=a)
cyl("cap", 0.01, 0.01, 0.012, (CC.x, YF2 - 0.006, CC.z), M["red"], "ROOM", segs=12, rx=math.radians(90))
# shelf with binders
box("shelf", (1.1, 0.27, 0.025), (1.5, YB - 0.135, 1.35), M["woodDark"], "ROOM", bev=0.004)
for x in (1.05, 1.95):
    box("brk%.2f" % x, (0.02, 0.2, 0.06), (x, YB - 0.1, 1.31), M["greyDark"], "ROOM")
x = 1.0
for i, bm_ in enumerate(M["binder"]):
    w = 0.075; tilt = math.radians(9) if i == len(M["binder"]) - 1 else 0.0
    box("binder%d" % i, (w, 0.26, 0.32), (x + w / 2 + (0.02 if tilt else 0), YB - 0.14, 1.3625 + 0.16), bm_, "ROOM", bev=0.004, ry=tilt)
    if not tilt:
        box("label%d" % i, (0.05, 0.002, 0.1), (x + w / 2, YB - 0.271, 1.56), M["paper"], "ROOM")
        cyl("ring%d" % i, 0.012, 0.012, 0.003, (x + w / 2, YB - 0.272, 1.44), M["white"], "ROOM", segs=12, rx=math.radians(90))
    x += w + 0.004
box("archive", (0.32, 0.25, 0.24), (1.82, YB - 0.14, 1.3625 + 0.12), M["cork"], "ROOM", bev=0.004)
# cork board on the back wall, left of the window
box("corkF", (0.56, 0.02, 0.64), (-1.8, YB - 0.01, 1.6), M["woodDark"], "ROOM")
box("cork", (0.5, 0.024, 0.58), (-1.8, YB - 0.012, 1.6), M["cork"], "ROOM")
for i, (nx, nz, m) in enumerate([(-1.95, 1.75, "noteY"), (-1.72, 1.8, "noteB"), (-1.62, 1.5, "noteP"), (-1.9, 1.45, "noteY"), (-1.75, 1.6, "paper")]):
    box("note%d" % i, (0.11 if m != "paper" else 0.15, 0.003, 0.11 if m != "paper" else 0.2), (nx, YB - 0.026, nz), M[m], "ROOM", ry=math.radians(random.uniform(-7, 7)))
# air conditioner
box("ac", (0.85, 0.22, 0.28), (1.35, YB - 0.11, 2.72), M["white"], "ROOM", bev=0.03)
box("acVent", (0.75, 0.02, 0.03), (1.35, YB - 0.215, 2.61), M["greyDark"], "ROOM")
# filing cabinet and floor plant
box("cabinet", (0.47, 0.6, 1.05), (-1.9, 0.95, 0.525), M["grey"], "ROOM", bev=0.01)
for i, z in enumerate((0.2, 0.53, 0.86)):
    box("drawer%d" % i, (0.43, 0.01, 0.3), (-1.9, 0.645, z), M["grey"], "ROOM", bev=0.004)
    box("handle%d" % i, (0.12, 0.02, 0.015), (-1.9, 0.635, z + 0.08), M["greyDark"], "ROOM")
cyl("floorPot", 0.13, 0.17, 0.36, (1.85, 0.95, 0.18), M["pot"], "ROOM", segs=16)
for i in range(5):
    blob("floorLeaf%d" % i, 0.22, (1.85 + random.uniform(-0.15, 0.15), 0.95 + random.uniform(-0.12, 0.12), 0.55 + i * 0.16),
         M["leaf" if i % 2 else "leaf2"], "ROOM", scale=(1, 1, 0.8), jitter=0.25)

# ---------- desk ----------
DZ = 0.75
box("deskTop", (1.6, 0.85, 0.04), (-0.05, 0.675, DZ - 0.02), M["wood"], "DESK", bev=0.006)
for x in (-0.82, 0.72):
    box("deskSide%.2f" % x, (0.03, 0.8, DZ - 0.04), (x, 0.7, (DZ - 0.04) / 2), M["woodDark"], "DESK")
box("deskBack", (1.5, 0.02, 0.45), (-0.05, 1.05, 0.48), M["woodDark"], "DESK")
box("pedestal", (0.4, 0.7, 0.62), (0.48, 0.7, 0.4), M["woodDark"], "DESK")
for i, z in enumerate((0.25, 0.5)):
    box("dfront%d" % i, (0.37, 0.01, 0.22), (0.48, 0.345, z), M["wood"], "DESK", bev=0.003)
    box("dhandle%d" % i, (0.1, 0.015, 0.012), (0.48, 0.337, z + 0.07), M["greyDark"], "DESK")
box("deskmat", (0.72, 0.36, 0.004), (-0.3, 0.55, DZ + 0.002), M["deskmat"], "DESK", bev=0.0015)
box("monBase", (0.22, 0.16, 0.012), (-0.32, 0.98, DZ + 0.006), M["black"], "DESK", bev=0.004)
box("monNeck", (0.04, 0.03, 0.22), (-0.32, 1.0, DZ + 0.12), M["black"], "DESK")
box("monBezel", (0.62, 0.03, 0.38), (-0.32, 0.985, 1.12), M["black"], "DESK", bev=0.006)
box("monSheet", (0.58, 0.004, 0.33), (-0.32, 0.968, 1.125), M["sheet"], "DESK")
box("keyboard", (0.44, 0.14, 0.018), (-0.32, 0.58, DZ + 0.011), M["white"], "DESK", bev=0.004)
box("keycaps", (0.41, 0.11, 0.004), (-0.32, 0.58, DZ + 0.022), M["keys"], "DESK")
blob("mouse", 0.03, (0.02, 0.58, DZ + 0.012), M["white"], "DESK", scale=(0.8, 1.25, 0.45), subd=2, jitter=0.0, smooth=True)
box("paper1", (0.21, 0.297, 0.003), (0.1, 0.72, DZ + 0.0015), M["paper"], "DESK", rz=0.2)
box("paper2", (0.21, 0.297, 0.003), (0.13, 0.74, DZ + 0.0045), M["paper"], "DESK", rz=-0.1)
box("folderG", (0.24, 0.32, 0.014), (0.47, 0.95, DZ + 0.007), M["folderG"], "DESK", rz=-0.08, bev=0.002)
box("folderB", (0.24, 0.32, 0.014), (0.5, 0.92, DZ + 0.021), M["folderB"], "DESK", rz=0.06, bev=0.002)
box("labelG", (0.1, 0.05, 0.002), (0.46, 1.03, DZ + 0.0145), M["paper"], "DESK", rz=-0.08)
box("labelB", (0.1, 0.05, 0.002), (0.505, 0.85, DZ + 0.0285), M["paper"], "DESK", rz=0.06)
cyl("mug", 0.042, 0.042, 0.095, (0.6, 0.62, DZ + 0.0475), M["mug"], "DESK", segs=28)
cyl("coffee", 0.037, 0.037, 0.003, (0.6, 0.62, DZ + 0.086), M["coffee"], "DESK", segs=28)
box("handleA", (0.03, 0.012, 0.012), (0.652, 0.62, DZ + 0.075), M["mug"], "DESK")
box("handleB", (0.012, 0.012, 0.05), (0.665, 0.62, DZ + 0.05), M["mug"], "DESK")
box("handleC", (0.03, 0.012, 0.012), (0.652, 0.62, DZ + 0.025), M["mug"], "DESK")
cyl("penCup", 0.035, 0.035, 0.1, (0.2, 1.0, DZ + 0.05), M["greyDark"], "DESK", segs=20)
for i, (dx, c) in enumerate([(-0.01, "folderB"), (0.008, "red"), (0.0, "black")]):
    cyl("pen%d" % i, 0.004, 0.004, 0.15, (0.2 + dx, 1.0 + dx, DZ + 0.12), M[c], "DESK", segs=8, rx=dx * 8, ry=dx * 10)
cyl("plantPot", 0.045, 0.058, 0.08, (0.64, 1.02, DZ + 0.04), M["pot"], "DESK", segs=16)
for i in range(3):
    blob("plantLeaf%d" % i, 0.06, (0.64 + random.uniform(-0.03, 0.03), 1.02 + random.uniform(-0.03, 0.03), DZ + 0.12 + i * 0.03),
         M["leaf" if i % 2 else "leaf2"], "DESK", scale=(1, 1, 0.8), jitter=0.25)

# desk lamp at the left end of the desk: a pole and a shade that opens downward
cyl("lampBase", 0.07, 0.07, 0.02, (-0.7, 0.8, DZ + 0.01), M["lampMetal"], "DESK", segs=28)
cyl("lampPole", 0.011, 0.011, 0.36, (-0.7, 0.8, DZ + 0.19), M["lampMetal"], "DESK", segs=12)
cyl("lampShade", 0.085, 0.035, 0.11, (-0.7, 0.8, DZ + 0.42), M["lampMetal"], "DESK", segs=28)
blob("lampBulb", 0.025, (-0.7, 0.8, DZ + 0.385), M["bulb"], "DESK", subd=2, jitter=0.0, smooth=True)

# ---------- phone (own groups so the app can light and shake it) ----------
PR = 0.35
box("phone", (0.075, 0.155, 0.008), (0.3, 0.42, DZ + 0.004), M["phone"], "PHONE", bev=0.003, rz=PR)
box("screen", (0.068, 0.146, 0.001), (0.3, 0.42, DZ + 0.0085), M["screen"], "SCREEN", rz=PR)

# ---------- light, world, camera ----------
def lamp(name, kind, energy, color, loc, rot=(0, 0, 0), **kw):
    d = bpy.data.lights.new(name, kind); d.energy = energy; d.color = color
    for k, v in kw.items(): setattr(d, k, v)
    o = bpy.data.objects.new(name, d); o.location = loc; o.rotation_euler = rot; COL["HIDDEN"].objects.link(o)
# office ceiling panels (the ceiling is out of view) and the desk lamp
for i, y in enumerate((0.55, -1.4)):
    lamp("panel%d" % i, 'AREA', 130, (1.0, 0.97, 0.92), (0, y, 2.94), shape='RECTANGLE', size=1.2, size_y=0.3)
lamp("deskLamp", 'SPOT', 22, (1.0, 0.84, 0.62), (-0.7, 0.8, DZ + 0.37), (math.radians(-15), math.radians(-25), 0),
     spot_size=math.radians(95), spot_blend=0.5, shadow_soft_size=0.02)
S.world = bpy.data.worlds.new("w"); S.world.use_nodes = True
S.world.node_tree.nodes["Background"].inputs[0].default_value = lin("#b8c8dc") + [1]
S.world.node_tree.nodes["Background"].inputs[1].default_value = 0.05
cd = bpy.data.cameras.new("cam"); cd.sensor_fit = 'VERTICAL'; cd.angle = math.radians(56)
cam = bpy.data.objects.new("cam", cd); COL["HIDDEN"].objects.link(cam); S.camera = cam
cam.location = (0.0, -0.75, 1.28)
cam.rotation_euler = (Vector((0.05, 1.3, 1.18)) - cam.location).to_track_quat('-Z', 'Y').to_euler()

# ---------- join, unwrap, bake (export.py denoises) ----------
S.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'OPTIX'; prefs.get_devices()
for d in prefs.devices: d.use = d.type == 'OPTIX'
S.cycles.device = 'GPU'
print("devices", [(d.name, d.type) for d in prefs.devices if d.use], flush=True)
S.cycles.max_bounces = 6; S.cycles.diffuse_bounces = 4
def join(g):
    objs = list(COL[g].objects)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; o.name = g; o.data.name = g; return o
def unwrap(o):
    uv = o.data.uv_layers.new(name="bake"); o.data.uv_layers.active = uv
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.003)
    bpy.ops.object.mode_set(mode='OBJECT')
def bake(o, res, samples):
    t = time.time()
    img = bpy.data.images.new(o.name + "_bake", res, res, float_buffer=True, alpha=False)
    for slot in o.material_slots:
        nt = slot.material.node_tree
        n = nt.nodes.new("ShaderNodeTexImage"); n.image = img; nt.nodes.active = n
    S.cycles.samples = samples
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.bake(type='COMBINED', pass_filter={'DIRECT', 'INDIRECT', 'DIFFUSE', 'EMIT'}, margin=16, use_clear=True)
    img.filepath_raw = f"{OUT}/{o.name}.exr"; img.file_format = 'OPEN_EXR'; img.save()
    print(f"baked {o.name} {res}px {samples}spp in {time.time() - t:.0f}s", flush=True)
PLAN = {"DESK": (4096, 512), "ROOM": (2048, 512), "PHONE": (1024, 512)}
for g in ["ROOM", "DESK", "PHONE", "SCREEN"]:
    o = join(g)
    if g in PLAN: unwrap(o)
for g, (res, spp) in PLAN.items():
    bake(bpy.data.objects[g], res, spp)
bpy.ops.wm.save_as_mainfile(filepath=f"{OUT}/scene.blend")
print("done", flush=True)
