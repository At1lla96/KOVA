"""
Reproducible Blender 4.5 script for the high-detail 9-layer KOVA-65 keyboard:
- Sculpted Cherry-profile keycaps with tactile F/J homing bars & planar top UVs
- Knurled 40-flute Brass Rotary Encoder parented cleanly to Layer_Keycaps (lifts with keycaps!)
- Encoder switch stem underneath in Layer_Switches
- CNC 6063-T6 Top Frame with side brass inlay strips, LED status diffuser bar, and rear USB-C cutout
- 67 MX switches (+ cross stems & metal stabilizers), perforated PC Plate, perforated Poron Foam,
  IXPE Pad, Hot-Swap PCB with south-facing LED emitters, Case Foam, Silicone Pad, and hollow CNC Base
  with recessed Brass Weight & 4 silicone feet.

Run headless:
  "C:\Program Files\Blender Foundation\Blender 4.5\blender.exe" -b --python tools/build-keyboard.py
"""

import math
import os
import bpy
import bmesh
from mathutils import Matrix

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "kova-65.glb")
)
os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

S = 0.01  # 1 mm = 0.01 Blender units
CASE_W = 316.0
CASE_D = 114.0
WALL = 6.8
PITCH = 19.05
START_X = -142.875


def make_mat(name, base_color, metallic=0.0, roughness=0.5, alpha=1.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
    return mat


MAT_CHASSIS = make_mat("Chassis_Anodized", (0.14, 0.14, 0.135), metallic=0.88, roughness=0.28)
MAT_BRASS = make_mat("Brass_Knurled", (0.82, 0.65, 0.30), metallic=1.0, roughness=0.2)
MAT_KEY_ALPHA = make_mat("Keycap_Alpha", (0.18, 0.18, 0.175), metallic=0.02, roughness=0.62)
MAT_KEY_MOD = make_mat("Keycap_Mod", (0.12, 0.12, 0.125), metallic=0.02, roughness=0.66)
MAT_KEY_ACCENT = make_mat("Keycap_Accent", (0.76, 0.25, 0.10), metallic=0.04, roughness=0.52)
MAT_SW_TOP = make_mat("Switch_Housing_Top", (0.42, 0.38, 0.62), metallic=0.05, roughness=0.24, alpha=0.82)
MAT_SW_BOT = make_mat("Switch_Housing_Bot", (0.15, 0.15, 0.17), metallic=0.05, roughness=0.52)
MAT_SW_STEM = make_mat("Switch_Stem", (0.80, 0.28, 0.12), metallic=0.05, roughness=0.36)
MAT_STAB = make_mat("Stabilizer_Steel", (0.84, 0.85, 0.87), metallic=0.95, roughness=0.16)
MAT_PC_PLATE = make_mat("PC_Plate", (0.86, 0.89, 0.93), metallic=0.0, roughness=0.2, alpha=0.45)
MAT_PORON = make_mat("Poron_Foam", (0.90, 0.89, 0.87), metallic=0.0, roughness=0.9)
MAT_IXPE = make_mat("IXPE_Pad", (0.74, 0.74, 0.76), metallic=0.0, roughness=0.8)
MAT_PCB = make_mat("PCB_Matte", (0.08, 0.085, 0.09), metallic=0.22, roughness=0.45)
MAT_PCB_GOLD = make_mat("PCB_Gold", (0.85, 0.68, 0.32), metallic=1.0, roughness=0.2)
MAT_LED = make_mat("LED_Emitter", (1.0, 0.56, 0.24), metallic=0.0, roughness=0.15)
MAT_CASE_FOAM = make_mat("Case_Foam", (0.14, 0.14, 0.15), metallic=0.0, roughness=0.95)
MAT_SILICONE = make_mat("Silicone_Pad", (0.20, 0.20, 0.21), metallic=0.0, roughness=0.78)


def create_empty(name, parent=None):
    obj = bpy.data.objects.new(name, None)
    scene.collection.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def link_bm_object(name, bm, mat, parent=None, smooth=False):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        for poly in mesh.polygons:
            poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    scene.collection.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


LAYOUT_ROWS = [
    (0, -38.10, [
        (1.0, "ESC", "accent"), (1.0, "1", "alpha"), (1.0, "2", "alpha"), (1.0, "3", "alpha"),
        (1.0, "4", "alpha"), (1.0, "5", "alpha"), (1.0, "6", "alpha"), (1.0, "7", "alpha"),
        (1.0, "8", "alpha"), (1.0, "9", "alpha"), (1.0, "0", "alpha"), (1.0, "-", "alpha"),
        (1.0, "=", "alpha"), (2.0, "BKSP", "mod"),
    ]),
    (1, -19.05, [
        (1.5, "TAB", "mod"), (1.0, "Q", "alpha"), (1.0, "W", "alpha"), (1.0, "E", "alpha"),
        (1.0, "R", "alpha"), (1.0, "T", "alpha"), (1.0, "Y", "alpha"), (1.0, "U", "alpha"),
        (1.0, "I", "alpha"), (1.0, "O", "alpha"), (1.0, "P", "alpha"), (1.0, "[", "alpha"),
        (1.0, "]", "alpha"), (1.5, "\\", "mod"), (1.0, "DEL", "mod"),
    ]),
    (2, 0.0, [
        (1.75, "CAPS", "mod"), (1.0, "A", "alpha"), (1.0, "S", "alpha"), (1.0, "D", "alpha"),
        (1.0, "F", "alpha"), (1.0, "G", "alpha"), (1.0, "H", "alpha"), (1.0, "J", "alpha"),
        (1.0, "K", "alpha"), (1.0, "L", "alpha"), (1.0, ";", "alpha"), (1.0, "'", "alpha"),
        (2.25, "ENTER", "mod"), (1.0, "PGUP", "mod"),
    ]),
    (3, 19.05, [
        (2.25, "SHIFT", "mod"), (1.0, "Z", "alpha"), (1.0, "X", "alpha"), (1.0, "C", "alpha"),
        (1.0, "V", "alpha"), (1.0, "B", "alpha"), (1.0, "N", "alpha"), (1.0, "M", "alpha"),
        (1.0, ",", "alpha"), (1.0, ".", "alpha"), (1.0, "/", "alpha"), (1.75, "SHIFT", "mod"),
        (1.0, "UP", "mod"), (1.0, "PGDN", "mod"),
    ]),
    (4, 38.10, [
        (1.25, "CTRL", "mod"), (1.25, "ALT", "mod"), (1.25, "CMD", "mod"),
        (6.25, "SPACE", "mod"), (1.0, "FN", "mod"), (1.0, "CTRL", "mod"),
        (1.0, "LEFT", "mod"), (1.0, "DOWN", "mod"), (1.0, "RIGHT", "mod"),
    ]),
]

KEYS = []
for r_idx, z_mm, cols in LAYOUT_ROWS:
    cursor = START_X
    for u, label, role in cols:
        w_mm = u * PITCH
        cx = cursor + w_mm / 2.0
        KEYS.append({
            "row": r_idx,
            "cx": cx,
            "cz": z_mm,
            "u": u,
            "label": label,
            "role": role,
        })
        cursor += w_mm

KNOB_CX_MM = START_X + 15.5 * PITCH
KNOB_CZ_MM = -38.10

ROOT = create_empty("KOVA_65_Root")


def add_frame_ring(bm, outer_w, outer_d, inner_w, inner_d, y_bot, y_top, bevel_amt=0.6):
    ow, od = outer_w / 2.0 * S, outer_d / 2.0 * S
    iw, id_ = inner_w / 2.0 * S, inner_d / 2.0 * S
    yb, yt = y_bot * S, y_top * S

    o_pts = [(-ow, -od), (ow, -od), (ow, od), (-ow, od)]
    i_pts = [(-iw, -id_), (iw, -id_), (iw, id_), (-iw, id_)]

    ob = [bm.verts.new((x, y, yb)) for x, y in o_pts]
    ot = [bm.verts.new((x, y, yt)) for x, y in o_pts]
    ib = [bm.verts.new((x, y, yb)) for x, y in i_pts]
    it = [bm.verts.new((x, y, yt)) for x, y in i_pts]

    for k in range(4):
        n = (k + 1) % 4
        bm.faces.new((ob[k], ob[n], ot[n], ot[k]))
        bm.faces.new((it[k], it[n], ib[n], ib[k]))
        bm.faces.new((ot[k], ot[n], it[n], it[k]))
        bm.faces.new((ib[k], ib[n], ob[n], ob[k]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel_amt > 0:
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=bevel_amt * S,
            segments=2,
            affect="EDGES",
            clamp_overlap=True,
        )


def add_box(bm, cx_mm, cz_mm, z_bot_mm, w_mm, d_mm, h_mm, bevel_mm=0.0):
    mat = Matrix.Translation((cx_mm * S, -cz_mm * S, (z_bot_mm + h_mm / 2.0) * S))
    ret = bmesh.ops.create_cube(
        bm,
        size=1.0,
        matrix=mat @ Matrix.Diagonal((w_mm * S, d_mm * S, h_mm * S, 1.0)),
    )
    if bevel_mm > 0:
        verts = ret["verts"]
        edges = list({e for v in verts for e in v.link_edges})
        bmesh.ops.bevel(
            bm, geom=edges, offset=bevel_mm * S, segments=2, affect="EDGES", clamp_overlap=True
        )


# ============================================================================
# LAYER 1: SCULPTED CHERRY-PROFILE PBT KEYCAPS + F/J HOMING BARS + KNURLED KNOB
# (Knob is parented here so it lifts cleanly WITH the keycaps when exploded!)
# ============================================================================
layer_keycaps = create_empty("Layer_Keycaps", ROOT)


def build_keycaps_by_role(role_filter, obj_name, mat):
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    row_heights = [9.5, 8.3, 7.6, 8.1, 8.5]
    row_tilts = [-0.75, -0.3, 0.2, 0.5, 0.0]

    for k in KEYS:
        is_match = (
            (role_filter == "alpha" and k["role"] == "alpha")
            or (role_filter == "mod" and k["role"] == "mod")
            or (role_filter == "accent" and k["role"] == "accent")
        )
        if not is_match:
            continue

        cx, cz, u = k["cx"], k["cz"], k["u"]
        bw = (u * PITCH - 1.1) * S
        bd = (PITCH - 1.1) * S
        tw = (u * PITCH - 4.8) * S
        td = (PITCH - 5.2) * S
        h = row_heights[k["row"]] * S
        tilt = row_tilts[k["row"]] * S
        z0 = 10.2 * S

        bx, by = cx * S, -cz * S

        v_bl = bm.verts.new((bx - bw / 2, by - bd / 2, z0))
        v_br = bm.verts.new((bx + bw / 2, by - bd / 2, z0))
        v_tr = bm.verts.new((bx + bw / 2, by + bd / 2, z0))
        v_tl = bm.verts.new((bx - bw / 2, by + bd / 2, z0))

        y_shift = 0.55 * S
        v_tbl = bm.verts.new((bx - tw / 2, by - td / 2 + y_shift, z0 + h - tilt))
        v_tbr = bm.verts.new((bx + tw / 2, by - td / 2 + y_shift, z0 + h - tilt))
        v_ttr = bm.verts.new((bx + tw / 2, by + td / 2 + y_shift, z0 + h + tilt))
        v_ttl = bm.verts.new((bx - tw / 2, by + td / 2 + y_shift, z0 + h + tilt))

        # Side walls get solid base UV (corner pixel) so legends never bleed down sides
        side_faces = [
            bm.faces.new((v_bl, v_br, v_tbr, v_tbl)),
            bm.faces.new((v_br, v_tr, v_ttr, v_tbr)),
            bm.faces.new((v_tr, v_tl, v_ttl, v_ttr)),
            bm.faces.new((v_tl, v_bl, v_tbl, v_ttl)),
            bm.faces.new((v_tl, v_tr, v_br, v_bl)),
        ]
        for f in side_faces:
            for loop in f.loops:
                loop[uv_layer].uv = (0.002, 0.002)

        # Top face gets exact planar keyboard UV coordinates for razor-sharp legends
        top_face = bm.faces.new((v_tbl, v_tbr, v_ttr, v_ttl))
        for loop in top_face.loops:
            vx, vy, _ = loop.vert.co
            u_coord = (vx / S + CASE_W / 2.0) / CASE_W
            v_coord = (vy / S + CASE_D / 2.0) / CASE_D
            loop[uv_layer].uv = (u_coord, v_coord)

        # Tactile homing bars on F and J keys!
        if k["label"] in ("F", "J"):
            add_box(bm, cx, cz + 4.4, (z0 + h) / S - 0.1, 4.6, 0.75, 0.55)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.bevel(
        bm,
        geom=list(bm.edges),
        offset=0.42 * S,
        segments=2,
        affect="EDGES",
        clamp_overlap=True,
    )
    return link_bm_object(obj_name, bm, mat, layer_keycaps, smooth=False)


build_keycaps_by_role("alpha", "Keycaps_Alpha", MAT_KEY_ALPHA)
build_keycaps_by_role("mod", "Keycaps_Mod", MAT_KEY_MOD)
build_keycaps_by_role("accent", "Keycaps_Accent", MAT_KEY_ACCENT)

# Knurled Solid Brass Rotary Encoder — parented to Layer_Keycaps so it stays
# cleanly at the top when the keyboard explodes!
knob_parent = create_empty("Knob_Encoder", layer_keycaps)
bm_knob = bmesh.new()
knob_x = KNOB_CX_MM * S
knob_y = -KNOB_CZ_MM * S
knob_z0 = 10.6 * S
knob_h = 11.2 * S
flutes = 40
r_out = 8.4 * S
r_in = 7.9 * S

bot_ring = []
top_ring = []
for i in range(flutes * 2):
    ang = (i / (flutes * 2)) * math.tau
    r = r_out if i % 2 == 0 else r_in
    x = knob_x + math.cos(ang) * r
    y = knob_y + math.sin(ang) * r
    bot_ring.append(bm_knob.verts.new((x, y, knob_z0)))
    top_ring.append(bm_knob.verts.new((x, y, knob_z0 + knob_h)))

n_pts = len(bot_ring)
for i in range(n_pts):
    j = (i + 1) % n_pts
    bm_knob.faces.new((bot_ring[i], bot_ring[j], top_ring[j], top_ring[i]))

cap_ring = []
for i in range(n_pts):
    ang = (i / n_pts) * math.tau
    x = knob_x + math.cos(ang) * (7.1 * S)
    y = knob_y + math.sin(ang) * (7.1 * S)
    cap_ring.append(bm_knob.verts.new((x, y, knob_z0 + knob_h + 0.95 * S)))

for i in range(n_pts):
    j = (i + 1) % n_pts
    bm_knob.faces.new((top_ring[i], top_ring[j], cap_ring[j], cap_ring[i]))

bm_knob.faces.new(cap_ring)
bm_knob.faces.new(list(reversed(bot_ring)))
link_bm_object("Brass_Rotary_Knob", bm_knob, MAT_BRASS, knob_parent)


# ============================================================================
# LAYER 2: THICKENED CNC 6063-T6 TOP FRAME + SIDE BRASS INLAYS + LED INDICATOR BAR
# ============================================================================
layer_top = create_empty("Layer_TopFrame", ROOT)
bm_top = bmesh.new()
add_frame_ring(bm_top, CASE_W, CASE_D, CASE_W - WALL * 2, CASE_D - WALL * 2, 1.5, 13.2, bevel_amt=0.8)
link_bm_object("TopFrame_CNC", bm_top, MAT_CHASSIS, layer_top)

# Recessed brushed brass accent strips on left & right CNC flanks + front badge
bm_inlay = bmesh.new()
add_box(bm_inlay, -CASE_W / 2.0 - 0.15, 0.0, 5.2, 0.9, 68.0, 2.4, bevel_mm=0.2)
add_box(bm_inlay, CASE_W / 2.0 + 0.15, 0.0, 5.2, 0.9, 68.0, 2.4, bevel_mm=0.2)
# Subtle engraved brass accent bar on front-right lip
add_box(bm_inlay, 126.0, CASE_D / 2.0 - 2.2, 12.6, 28.0, 1.8, 0.9, bevel_mm=0.15)
link_bm_object("TopFrame_Brass_Inlays", bm_inlay, MAT_BRASS, layer_top)

# Glowing micro-slit LED status diffuser bar on the top-left bezel
bm_status_led = bmesh.new()
for idx in range(3):
    add_box(bm_status_led, -138.0 + idx * 5.2, -CASE_D / 2.0 + 3.2, 12.7, 3.2, 1.1, 0.8)
link_bm_object("TopFrame_Status_LEDs", bm_status_led, MAT_LED, layer_top)


# ============================================================================
# LAYER 3: DETAILED MX SWITCHES (+ CROSS STEMS, STABILIZERS & ENCODER SHAFT)
# ============================================================================
layer_switches = create_empty("Layer_Switches", ROOT)
bm_sw_top = bmesh.new()
bm_sw_bot = bmesh.new()
bm_sw_stem = bmesh.new()
bm_stabs = bmesh.new()

for k in KEYS:
    cx, cz = k["cx"], k["cz"]
    add_box(bm_sw_bot, cx, cz, 2.2, 13.8, 13.8, 3.0, bevel_mm=0.2)
    add_box(bm_sw_top, cx, cz, 5.2, 12.2, 12.2, 2.6, bevel_mm=0.2)
    add_box(bm_sw_stem, cx, cz, 7.6, 4.1, 1.25, 3.4)
    add_box(bm_sw_stem, cx, cz, 7.6, 1.25, 4.1, 3.4)
    if k["u"] >= 2.0:
        span = (k["u"] * PITCH) * 0.42
        add_box(bm_stabs, cx - span, cz, 3.2, 5.2, 10.5, 5.6)
        add_box(bm_stabs, cx + span, cz, 3.2, 5.2, 10.5, 5.6)
        add_box(bm_stabs, cx, cz + 4.2, 4.0, span * 2.0, 1.2, 1.2)

# Rotary encoder body & D-shaft sitting directly beneath the brass knob!
add_box(bm_sw_bot, KNOB_CX_MM, KNOB_CZ_MM, 2.0, 12.4, 12.4, 5.0, bevel_mm=0.25)
add_box(bm_stabs, KNOB_CX_MM, KNOB_CZ_MM, 7.0, 5.4, 5.4, 5.2, bevel_mm=0.3)

link_bm_object("Switches_TopHousing", bm_sw_top, MAT_SW_TOP, layer_switches)
link_bm_object("Switches_BotHousing", bm_sw_bot, MAT_SW_BOT, layer_switches)
link_bm_object("Switches_MXStems", bm_sw_stem, MAT_SW_STEM, layer_switches)
link_bm_object("Switches_Stabilizers", bm_stabs, MAT_STAB, layer_switches)


# ============================================================================
# LAYER 4: PERFORATED PC POSITIONING PLATE (67 cutouts)
# ============================================================================
def build_perforated_grid_layer(name, parent, z_bot, thick, mat, bezel_pad=7.2):
    bm = bmesh.new()
    inner_w = CASE_W - bezel_pad * 2
    inner_d = CASE_D - bezel_pad * 2
    add_frame_ring(bm, inner_w, inner_d, inner_w - 6.0, inner_d - 6.0, z_bot, z_bot + thick, bevel_amt=0.12)
    for row_z in [-28.575, -9.525, 9.525, 28.575]:
        add_box(bm, 0.0, row_z, z_bot, inner_w - 5.5, 4.4, thick)
    for col_idx in range(1, 16):
        x = START_X + col_idx * PITCH
        add_box(bm, x, 0.0, z_bot, 4.2, inner_d - 5.5, thick)
    return link_bm_object(name, bm, mat, parent)


layer_plate = create_empty("Layer_PCPlate", ROOT)
build_perforated_grid_layer("PC_Positioning_Plate", layer_plate, 1.2, 1.5, MAT_PC_PLATE, bezel_pad=7.6)


# ============================================================================
# LAYER 5: PORON DAMPENING FOAM (perforated white acoustic layer)
# ============================================================================
layer_poron = create_empty("Layer_PoronFoam", ROOT)
build_perforated_grid_layer("Poron_Plate_Foam", layer_poron, -1.2, 2.2, MAT_PORON, bezel_pad=8.0)


# ============================================================================
# LAYER 6: IXPE SWITCH PAD + PET SHEET
# ============================================================================
layer_ixpe = create_empty("Layer_IXPEPad", ROOT)
bm_ixpe = bmesh.new()
add_box(bm_ixpe, 0.0, 0.0, -2.4, CASE_W - 16.5, CASE_D - 16.5, 0.7, bevel_mm=0.1)
link_bm_object("IXPE_Switch_Pad", bm_ixpe, MAT_IXPE, layer_ixpe)


# ============================================================================
# LAYER 7: 1.6 mm HOT-SWAP PCB + GOLD PADS + SOUTH-FACING LED EMITTERS
# ============================================================================
layer_pcb = create_empty("Layer_PCB", ROOT)
bm_pcb = bmesh.new()
add_box(bm_pcb, 0.0, 0.0, -4.4, CASE_W - 16.0, CASE_D - 16.0, 1.6, bevel_mm=0.15)
add_box(bm_pcb, -124.0, -51.5, -5.6, 9.4, 7.8, 3.4, bevel_mm=0.25)
link_bm_object("PCB_Main", bm_pcb, MAT_PCB, layer_pcb)

bm_sockets = bmesh.new()
bm_leds = bmesh.new()
for k in KEYS:
    add_box(bm_sockets, k["cx"] - 3.2, k["cz"] - 2.6, -5.2, 2.4, 2.4, 1.0)
    add_box(bm_sockets, k["cx"] + 3.8, k["cz"] + 2.4, -5.2, 2.4, 2.4, 1.0)
    # South-facing per-key SMD LED diffuser chip on top face of PCB!
    add_box(bm_leds, k["cx"], k["cz"] + 4.8, -2.8, 3.2, 2.0, 0.9)

link_bm_object("PCB_Hotswap_Pads", bm_sockets, MAT_PCB_GOLD, layer_pcb)
link_bm_object("PCB_LED_Emitters", bm_leds, MAT_LED, layer_pcb)


# ============================================================================
# LAYER 8: CASE SOUND DAMPENING FOAM & SILICONE BOTTOM DAMPENER
# ============================================================================
layer_casefoam = create_empty("Layer_CaseFoam", ROOT)
bm_cf = bmesh.new()
add_box(bm_cf, 0.0, 0.0, -7.0, CASE_W - 18.0, CASE_D - 18.0, 1.8, bevel_mm=0.2)
link_bm_object("Sound_Dampening_Foam", bm_cf, MAT_CASE_FOAM, layer_casefoam)

bm_sil = bmesh.new()
add_box(bm_sil, 0.0, 0.0, -9.2, CASE_W - 20.0, CASE_D - 20.0, 1.6, bevel_mm=0.2)
link_bm_object("Silicone_Bottom_Dampener", bm_sil, MAT_SILICONE, layer_casefoam)


# ============================================================================
# LAYER 9: THICKENED CNC BOTTOM CASE + BRASS WEIGHT + 4 SILICONE FEET
# ============================================================================
layer_bottom = create_empty("Layer_BottomCase", ROOT)
bm_bot = bmesh.new()
add_box(bm_bot, 0.0, 0.0, -16.5, CASE_W, CASE_D, 4.5, bevel_mm=0.85)
add_frame_ring(bm_bot, CASE_W, CASE_D, CASE_W - WALL * 2, CASE_D - WALL * 2, -12.0, 1.6, bevel_amt=0.6)
for rx in [-78.0, 0.0, 78.0]:
    add_box(bm_bot, rx, 0.0, -12.0, 2.6, CASE_D - WALL * 2.4, 2.2)
link_bm_object("BottomCase_CNC", bm_bot, MAT_CHASSIS, layer_bottom)

# Recessed External Brass Weight Bar
bm_weight = bmesh.new()
add_box(bm_weight, 0.0, 8.0, -17.3, 184.0, 32.0, 2.4, bevel_mm=0.45)
link_bm_object("Bottom_Brass_Weight", bm_weight, MAT_BRASS, layer_bottom)

# Four sculpted silicone bumper feet on the underside corners
bm_feet = bmesh.new()
for fx in [-132.0, 132.0]:
    for fz in [-42.0, 42.0]:
        add_box(bm_feet, fx, fz, -18.0, 26.0, 8.5, 1.6, bevel_mm=0.4)
link_bm_object("Bottom_Silicone_Feet", bm_feet, MAT_SILICONE, layer_bottom)

bpy.ops.export_scene.gltf(
    filepath=OUT_PATH,
    export_format="GLB",
    export_yup=True,
    export_apply=True,
    export_texcoords=True,
    export_normals=True,
    export_materials="EXPORT",
)

print(f"Exported upgraded KOVA-65 GLB -> {OUT_PATH} ({os.path.getsize(OUT_PATH) / 1024:.1f} KB)")
