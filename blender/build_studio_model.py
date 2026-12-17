import math
import os
import bpy
from mathutils import Euler, Matrix, Vector

OUTPUT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(OUTPUT_DIR)
BLEND_PATH = os.path.join(OUTPUT_DIR, "raj_studio.blend")
GLB_PATH = os.path.join(PROJECT_ROOT, "public", "models", "raj-studio.glb")
PREVIEW_PATH = os.environ.get(
    "BLENDER_PREVIEW_OUT", os.path.join(OUTPUT_DIR, "preview.png")
)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_material(
    name: str,
    base_color,
    roughness: float = 0.45,
    metallic: float = 0.0,
    coat_weight: float = 0.0,
    coat_roughness: float = 0.15,
    emission_color=None,
    emission_strength: float = 0.0,
    transmission: float = 0.0,
    ior: float = 1.45,
):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Coat Weight"].default_value = coat_weight
    bsdf.inputs["Coat Roughness"].default_value = coat_roughness
    bsdf.inputs["Transmission Weight"].default_value = transmission
    bsdf.inputs["IOR"].default_value = ior
    if emission_color is not None and emission_strength > 0:
        bsdf.inputs["Emission Color"].default_value = (*emission_color, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def link_to_collection(obj, collection):
    for col in list(obj.users_collection):
        col.objects.unlink(obj)
    collection.objects.link(obj)


def attach_parent(obj, parent, local_location, local_rotation=(0.0, 0.0, 0.0)):
    if parent is None:
        return
    obj.parent = parent
    obj.matrix_parent_inverse = Matrix.Identity(4)
    obj.location = Vector(local_location)
    obj.rotation_euler = Euler(local_rotation)


def shade_smooth(obj):
    if obj.type == "MESH" and obj.data:
        for poly in obj.data.polygons:
            poly.use_smooth = True


def add_bevel(obj, width=0.01, segments=4):
    bev = obj.modifiers.new(name="Bevel", type="BEVEL")
    bev.width = width
    bev.segments = segments
    bev.limit_method = "ANGLE"
    bev.angle_limit = math.radians(30)
    return bev


def create_box(
    name,
    size,
    location,
    collection,
    material,
    rotation=(0.0, 0.0, 0.0),
    bevel_width=0.012,
    bevel_segments=4,
    parent=None,
):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.0))
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (size[0], size[1], size[2])
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel_width > 0:
        add_bevel(obj, width=bevel_width, segments=bevel_segments)
    shade_smooth(obj)
    if material:
        obj.data.materials.append(material)
    link_to_collection(obj, collection)
    if parent:
        attach_parent(obj, parent, location, rotation)
    else:
        obj.location = Vector(location)
        obj.rotation_euler = Euler(rotation)
    return obj


def create_cylinder(
    name,
    radius,
    depth,
    location,
    collection,
    material,
    rotation=(0.0, 0.0, 0.0),
    vertices=48,
    bevel_width=0.004,
    parent=None,
):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=vertices,
        radius=radius,
        depth=depth,
        location=(0.0, 0.0, 0.0),
    )
    obj = bpy.context.active_object
    obj.name = name
    if bevel_width > 0:
        add_bevel(obj, width=bevel_width, segments=3)
    shade_smooth(obj)
    if material:
        obj.data.materials.append(material)
    link_to_collection(obj, collection)
    if parent:
        attach_parent(obj, parent, location, rotation)
    else:
        obj.location = Vector(location)
        obj.rotation_euler = Euler(rotation)
    return obj


def create_capsule(
    name,
    radius,
    length,
    location,
    collection,
    material,
    rotation=(0.0, 0.0, 0.0),
    parent=None,
):
    """Smooth rounded capsule stretched along local Z using UV sphere + subsurf feel."""
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=32, ring_count=18, radius=1.0, location=(0.0, 0.0, 0.0)
    )
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (radius, radius, length * 0.5)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    shade_smooth(obj)
    if material:
        obj.data.materials.append(material)
    link_to_collection(obj, collection)
    if parent:
        attach_parent(obj, parent, location, rotation)
    else:
        obj.location = Vector(location)
        obj.rotation_euler = Euler(rotation)
    return obj


def build_studio_scene():
    clear_scene()
    os.makedirs(os.path.dirname(GLB_PATH), exist_ok=True)
    os.makedirs(os.path.dirname(PREVIEW_PATH), exist_ok=True)

    diorama_col = bpy.data.collections.new("StudioDiorama")
    bpy.context.scene.collection.children.link(diorama_col)

    studio_rig_col = bpy.data.collections.new("RenderRig")
    bpy.context.scene.collection.children.link(studio_rig_col)

    root = bpy.data.objects.new("RajStudioRoot", None)
    root.empty_display_type = "PLAIN_AXES"
    diorama_col.objects.link(root)

    # --- Sculptural Matte-Clay + CNC Titanium + Vermilion Coral Palette ---
    mat_clay_obsidian = make_material(
        "ClayObsidian", (0.052, 0.056, 0.068), roughness=0.58, metallic=0.04
    )
    mat_clay_slate = make_material(
        "ClaySlate", (0.125, 0.135, 0.156), roughness=0.5, metallic=0.06
    )
    mat_clay_character = make_material(
        "ClayCharacterSkin",
        (0.46, 0.48, 0.53),
        roughness=0.46,
        metallic=0.02,
        coat_weight=0.08,
    )
    mat_hoodie_dark = make_material(
        "CharacterHoodie",
        (0.085, 0.092, 0.112),
        roughness=0.68,
        metallic=0.02,
    )
    mat_mat_charcoal = make_material(
        "DeskMatFelt", (0.028, 0.031, 0.038), roughness=0.88, metallic=0.0
    )
    mat_titanium = make_material(
        "BrushedTitanium",
        (0.62, 0.65, 0.70),
        roughness=0.26,
        metallic=0.92,
        coat_weight=0.1,
    )
    mat_copper = make_material(
        "SatinCopper",
        (0.88, 0.44, 0.26),
        roughness=0.22,
        metallic=0.94,
        coat_weight=0.15,
    )
    mat_coral_glow = make_material(
        "CoralGlow",
        (1.0, 0.32, 0.15),
        roughness=0.2,
        emission_color=(1.0, 0.32, 0.15),
        emission_strength=3.2,
    )
    mat_keycap_dark = make_material(
        "KeycapDark", (0.16, 0.17, 0.20), roughness=0.42, metallic=0.02
    )
    mat_keycap_coral = make_material(
        "KeycapCoral", (0.94, 0.28, 0.14), roughness=0.34, metallic=0.05
    )
    mat_glass_screen = make_material(
        "DisplayGlass",
        (0.015, 0.018, 0.025),
        roughness=0.09,
        metallic=0.12,
        coat_weight=0.8,
        coat_roughness=0.05,
    )
    mat_lens_glass = make_material(
        "OpticGlass",
        (0.03, 0.08, 0.14),
        roughness=0.04,
        metallic=0.0,
        coat_weight=1.0,
        transmission=0.68,
        ior=1.52,
    )
    mat_cyan_glow = make_material(
        "TelemetryCyan",
        (0.28, 0.78, 0.98),
        roughness=0.2,
        emission_color=(0.24, 0.74, 0.96),
        emission_strength=2.2,
    )

    # 1. Cantilevered Architectural Slab Desk + Satin Copper Chassis Trim
    create_box(
        "DeskSlab",
        size=(2.85, 1.38, 0.088),
        location=(0.0, 0.0, -0.044),
        collection=diorama_col,
        material=mat_clay_obsidian,
        bevel_width=0.028,
        bevel_segments=5,
        parent=root,
    )
    create_box(
        "DeskCopperChassis",
        size=(2.62, 1.18, 0.024),
        location=(0.0, 0.0, -0.095),
        collection=diorama_col,
        material=mat_copper,
        bevel_width=0.008,
        bevel_segments=3,
        parent=root,
    )
    create_box(
        "DeskMat",
        size=(1.42, 0.68, 0.012),
        location=(-0.04, -0.22, 0.006),
        collection=diorama_col,
        material=mat_mat_charcoal,
        bevel_width=0.006,
        bevel_segments=3,
        parent=root,
    )

    # 2. Milled Titanium Stand + Ultrawide Monitor with 3D Sculpted Telemetry UI
    monitor_group = bpy.data.objects.new("MonitorAssembly", None)
    diorama_col.objects.link(monitor_group)
    attach_parent(monitor_group, root, (0.04, 0.40, 0.0))

    create_box(
        "MonitorBase",
        size=(0.44, 0.25, 0.024),
        location=(0.0, 0.04, 0.012),
        collection=diorama_col,
        material=mat_titanium,
        bevel_width=0.01,
        bevel_segments=4,
        parent=monitor_group,
    )
    create_box(
        "MonitorNeck",
        size=(0.09, 0.045, 0.44),
        location=(0.0, 0.07, 0.23),
        rotation=(math.radians(-8), 0.0, 0.0),
        collection=diorama_col,
        material=mat_titanium,
        bevel_width=0.01,
        bevel_segments=4,
        parent=monitor_group,
    )
    housing = create_box(
        "MonitorHousing",
        size=(1.38, 0.054, 0.58),
        location=(0.0, -0.01, 0.56),
        rotation=(math.radians(-4), 0.0, 0.0),
        collection=diorama_col,
        material=mat_clay_slate,
        bevel_width=0.018,
        bevel_segments=5,
        parent=monitor_group,
    )
    screen = create_box(
        "MonitorScreen",
        size=(1.30, 0.018, 0.50),
        location=(0.0, -0.024, 0.0),
        collection=diorama_col,
        material=mat_glass_screen,
        bevel_width=0.004,
        bevel_segments=3,
        parent=housing,
    )
    # Subtle anodized top webcam/indicator dot on monitor bezel
    create_cylinder(
        "MonitorCameraDot",
        radius=0.008,
        depth=0.008,
        location=(0.0, -0.028, 0.268),
        rotation=(math.radians(90), 0.0, 0.0),
        collection=diorama_col,
        material=mat_coral_glow,
        vertices=16,
        bevel_width=0.001,
        parent=housing,
    )

    # 3. Mac Studio Anodized Compute Cube (Left Rear)
    mac = create_box(
        "MacComputeCube",
        size=(0.34, 0.34, 0.155),
        location=(-1.04, 0.26, 0.082),
        rotation=(0.0, 0.0, math.radians(12)),
        collection=diorama_col,
        material=mat_titanium,
        bevel_width=0.026,
        bevel_segments=5,
        parent=root,
    )
    create_box(
        "MacVentSeam",
        size=(0.30, 0.30, 0.014),
        location=(0.0, 0.0, -0.074),
        collection=diorama_col,
        material=mat_clay_obsidian,
        bevel_width=0.003,
        parent=mac,
    )
    create_cylinder(
        "MacPowerLED",
        radius=0.010,
        depth=0.012,
        location=(0.10, -0.172, -0.032),
        rotation=(math.radians(90), 0.0, 0.0),
        collection=diorama_col,
        material=mat_coral_glow,
        vertices=20,
        bevel_width=0.001,
        parent=mac,
    )

    # 4. Sculpted AI Vision Gimbal Pod (`VisionX`, Far-Left Clear of Character)
    gimbal_base = create_cylinder(
        "VisionPodPlinth",
        radius=0.145,
        depth=0.028,
        location=(-1.14, -0.18, 0.014),
        collection=diorama_col,
        material=mat_clay_slate,
        vertices=48,
        bevel_width=0.005,
        parent=root,
    )
    create_cylinder(
        "VisionPodStem",
        radius=0.025,
        depth=0.15,
        location=(0.0, 0.0, 0.085),
        collection=diorama_col,
        material=mat_titanium,
        vertices=32,
        bevel_width=0.004,
        parent=gimbal_base,
    )
    cam_head = create_box(
        "VisionPodHead",
        size=(0.22, 0.21, 0.19),
        location=(0.0, 0.0, 0.21),
        rotation=(math.radians(6), 0.0, math.radians(32)),
        collection=diorama_col,
        material=mat_clay_slate,
        bevel_width=0.042,
        bevel_segments=5,
        parent=gimbal_base,
    )
    create_cylinder(
        "VisionLensBarrel",
        radius=0.072,
        depth=0.06,
        location=(0.0, -0.105, 0.0),
        rotation=(math.radians(90), 0.0, 0.0),
        collection=diorama_col,
        material=mat_clay_obsidian,
        vertices=40,
        bevel_width=0.005,
        parent=cam_head,
    )
    create_cylinder(
        "VisionGlowRing",
        radius=0.056,
        depth=0.015,
        location=(0.0, -0.132, 0.0),
        rotation=(math.radians(90), 0.0, 0.0),
        collection=diorama_col,
        material=mat_coral_glow,
        vertices=40,
        bevel_width=0.002,
        parent=cam_head,
    )
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=32, ring_count=16, radius=0.044, location=(0.0, 0.0, 0.0)
    )
    lens_dome = bpy.context.active_object
    lens_dome.name = "VisionOpticDome"
    lens_dome.scale = (1.0, 0.55, 1.0)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    lens_dome.data.materials.append(mat_lens_glass)
    shade_smooth(lens_dome)
    link_to_collection(lens_dome, diorama_col)
    attach_parent(lens_dome, cam_head, (0.0, -0.125, 0.0))

    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.145,
        minor_radius=0.008,
        major_segments=48,
        minor_segments=16,
        location=(0.0, 0.0, 0.0),
    )
    halo = bpy.context.active_object
    halo.name = "VisionOrbitHalo"
    halo.data.materials.append(mat_copper)
    shade_smooth(halo)
    link_to_collection(halo, diorama_col)
    attach_parent(
        halo,
        cam_head,
        (0.0, 0.0, 0.145),
        (math.radians(14), math.radians(-10), 0.0),
    )

    # 5. Minimal Clay Companion Bot (`RajJarvis`)
    bot_pedestal = create_cylinder(
        "JarvisBaseCollar",
        radius=0.092,
        depth=0.022,
        location=(-0.64, 0.23, 0.011),
        collection=diorama_col,
        material=mat_copper,
        vertices=36,
        bevel_width=0.004,
        parent=root,
    )
    bot_body = create_box(
        "JarvisBody",
        size=(0.185, 0.175, 0.21),
        location=(0.0, 0.0, 0.115),
        rotation=(0.0, 0.0, math.radians(24)),
        collection=diorama_col,
        material=mat_clay_slate,
        bevel_width=0.052,
        bevel_segments=5,
        parent=bot_pedestal,
    )
    create_box(
        "JarvisVisor",
        size=(0.135, 0.022, 0.072),
        location=(0.0, -0.078, 0.018),
        collection=diorama_col,
        material=mat_glass_screen,
        bevel_width=0.008,
        bevel_segments=3,
        parent=bot_body,
    )
    for ex in (-0.032, 0.032):
        create_box(
            f"JarvisEye_{'L' if ex < 0 else 'R'}",
            size=(0.02, 0.012, 0.028),
            location=(ex, -0.088, 0.020),
            collection=diorama_col,
            material=mat_coral_glow,
            bevel_width=0.003,
            bevel_segments=2,
            parent=bot_body,
        )
    for side in (-1, 1):
        create_cylinder(
            f"JarvisEar_{'L' if side < 0 else 'R'}",
            radius=0.018,
            depth=0.03,
            location=(side * 0.095, 0.0, 0.025),
            rotation=(0.0, math.radians(90), 0.0),
            collection=diorama_col,
            material=mat_copper,
            vertices=24,
            bevel_width=0.003,
            parent=bot_body,
        )

    # 6. Custom 65% CNC Mechanical Keyboard + Sculpted Mouse
    kb_group = create_box(
        "KeyboardChassis",
        size=(0.74, 0.275, 0.034),
        location=(-0.14, -0.24, 0.029),
        rotation=(math.radians(5.5), 0.0, 0.0),
        collection=diorama_col,
        material=mat_clay_slate,
        bevel_width=0.009,
        bevel_segments=4,
        parent=root,
    )
    create_box(
        "KeyboardCopperWeight",
        size=(0.71, 0.026, 0.022),
        location=(0.0, 0.132, -0.003),
        collection=diorama_col,
        material=mat_copper,
        bevel_width=0.004,
        bevel_segments=3,
        parent=kb_group,
    )
    create_box(
        "KeyboardSwitchPlate",
        size=(0.68, 0.235, 0.006),
        location=(0.0, -0.003, 0.018),
        collection=diorama_col,
        material=mat_clay_obsidian,
        bevel_width=0.002,
        bevel_segments=2,
        parent=kb_group,
    )

    rows = [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
        [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.1],
        [1.65, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.85],
        [2.0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, 1],
        [1.2, 1.2, 1.2, 5.4, 1.1, 1.1, 1.1, 1.1, 1.1],
    ]
    unit = 0.044
    gap = 0.006
    start_y = 0.091
    for r_idx, row in enumerate(rows):
        total_w = sum(w * unit for w in row)
        cur_x = -total_w * 0.5
        cy = start_y - r_idx * 0.046
        for c_idx, kw in enumerate(row):
            actual_w = kw * unit - gap
            cx = cur_x + (kw * unit) * 0.5
            cur_x += kw * unit
            is_accent = (
                (r_idx == 0 and c_idx == 0)
                or (r_idx == 2 and c_idx == len(row) - 1)
                or (r_idx == 4 and c_idx == 3)
            )
            create_box(
                f"Key_{r_idx}_{c_idx}",
                size=(actual_w, 0.036, 0.020),
                location=(cx, cy, 0.028),
                collection=diorama_col,
                material=mat_keycap_coral if is_accent else mat_keycap_dark,
                bevel_width=0.004,
                bevel_segments=2,
                parent=kb_group,
            )

    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=32, ring_count=16, radius=0.085, location=(0.0, 0.0, 0.0)
    )
    mouse = bpy.context.active_object
    mouse.name = "SculptedMouse"
    mouse.scale = (0.72, 1.18, 0.44)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    mouse.data.materials.append(mat_clay_slate)
    shade_smooth(mouse)
    link_to_collection(mouse, diorama_col)
    attach_parent(mouse, root, (0.42, -0.24, 0.038), (0.0, 0.0, math.radians(-8)))

    create_cylinder(
        "MouseScrollWheel",
        radius=0.015,
        depth=0.014,
        location=(0.0, -0.042, 0.030),
        rotation=(0.0, math.radians(90), 0.0),
        collection=diorama_col,
        material=mat_copper,
        vertices=24,
        bevel_width=0.002,
        parent=mouse,
    )

    # 7. CNC Instrumentation Rotary Control Console
    console = create_box(
        "ControlConsoleBody",
        size=(0.40, 0.46, 0.056),
        location=(0.98, -0.04, 0.034),
        rotation=(math.radians(8), 0.0, math.radians(-12)),
        collection=diorama_col,
        material=mat_clay_slate,
        bevel_width=0.012,
        bevel_segments=4,
        parent=root,
    )
    create_box(
        "ConsoleTopPlate",
        size=(0.34, 0.14, 0.014),
        location=(0.0, 0.12, 0.031),
        collection=diorama_col,
        material=mat_glass_screen,
        bevel_width=0.003,
        bevel_segments=2,
        parent=console,
    )
    create_box(
        "ConsoleOLEDLine",
        size=(0.24, 0.018, 0.008),
        location=(-0.02, 0.12, 0.038),
        collection=diorama_col,
        material=mat_cyan_glow,
        bevel_width=0.001,
        bevel_segments=1,
        parent=console,
    )
    knob1 = create_cylinder(
        "PrimaryRotaryDial",
        radius=0.072,
        depth=0.048,
        location=(-0.065, -0.03, 0.050),
        collection=diorama_col,
        material=mat_copper,
        vertices=40,
        bevel_width=0.005,
        parent=console,
    )
    create_box(
        "DialMarkerLine",
        size=(0.012, 0.036, 0.010),
        location=(0.0, -0.032, 0.024),
        collection=diorama_col,
        material=mat_coral_glow,
        bevel_width=0.001,
        parent=knob1,
    )
    create_cylinder(
        "SecondaryRotaryDial",
        radius=0.044,
        depth=0.040,
        location=(0.095, -0.01, 0.046),
        collection=diorama_col,
        material=mat_titanium,
        vertices=36,
        bevel_width=0.004,
        parent=console,
    )
    for b_idx in range(3):
        create_box(
            f"ConsoleButton_{b_idx}",
            size=(0.072, 0.038, 0.018),
            location=(-0.095 + b_idx * 0.095, -0.16, 0.034),
            collection=diorama_col,
            material=mat_coral_glow if b_idx == 2 else mat_keycap_dark,
            bevel_width=0.003,
            bevel_segments=2,
            parent=console,
        )

    # 8. Articulated Stylized Developer Character + Sculpted Chair (Facing Keyboard & Monitor)
    char_root = bpy.data.objects.new("DevCharacterRoot", None)
    diorama_col.objects.link(char_root)
    attach_parent(char_root, root, (-0.12, -0.92, -0.24), (0.0, 0.0, math.radians(-2)))

    # Sculpted Low-Profile Swivel Chair (Obsidian + Brushed Copper Base)
    chair = bpy.data.objects.new("DevChair", None)
    diorama_col.objects.link(chair)
    attach_parent(chair, char_root, (0.0, -0.04, 0.0))

    create_cylinder(
        "ChairFootBase",
        radius=0.25,
        depth=0.032,
        location=(0.0, 0.0, -0.34),
        collection=diorama_col,
        material=mat_copper,
        vertices=48,
        bevel_width=0.01,
        parent=chair,
    )
    create_cylinder(
        "ChairStem",
        radius=0.036,
        depth=0.34,
        location=(0.0, 0.0, -0.16),
        collection=diorama_col,
        material=mat_titanium,
        vertices=32,
        bevel_width=0.004,
        parent=chair,
    )
    create_box(
        "ChairSeatCushion",
        size=(0.44, 0.42, 0.075),
        location=(0.0, 0.04, 0.01),
        collection=diorama_col,
        material=mat_clay_slate,
        bevel_width=0.032,
        bevel_segments=5,
        parent=chair,
    )
    create_box(
        "ChairBackrestShell",
        size=(0.42, 0.075, 0.36),
        location=(0.0, -0.18, 0.22),
        rotation=(math.radians(-10), 0.0, 0.0),
        collection=diorama_col,
        material=mat_clay_slate,
        bevel_width=0.034,
        bevel_segments=5,
        parent=chair,
    )
    create_box(
        "ChairCopperSpine",
        size=(0.09, 0.025, 0.28),
        location=(0.0, -0.215, 0.14),
        rotation=(math.radians(-10), 0.0, 0.0),
        collection=diorama_col,
        material=mat_copper,
        bevel_width=0.008,
        bevel_segments=3,
        parent=chair,
    )

    # Seated Lower Body (Thighs & Calves cleanly under desk)
    for side in (-1, 1):
        create_capsule(
            f"DevThigh_{'L' if side < 0 else 'R'}",
            radius=0.076,
            length=0.40,
            location=(side * 0.125, 0.18, 0.06),
            rotation=(math.radians(82), 0.0, math.radians(side * 6)),
            collection=diorama_col,
            material=mat_clay_obsidian,
            parent=char_root,
        )
        create_capsule(
            f"DevShin_{'L' if side < 0 else 'R'}",
            radius=0.065,
            length=0.38,
            location=(side * 0.14, 0.34, -0.14),
            rotation=(math.radians(-6), 0.0, 0.0),
            collection=diorama_col,
            material=mat_clay_obsidian,
            parent=char_root,
        )
        create_capsule(
            f"DevShoe_{'L' if side < 0 else 'R'}",
            radius=0.062,
            length=0.16,
            location=(side * 0.14, 0.39, -0.32),
            rotation=(math.radians(90), 0.0, 0.0),
            collection=diorama_col,
            material=mat_titanium,
            parent=char_root,
        )

    # Articulated Torso (Named pivot for lean/breathing animation!)
    torso = bpy.data.objects.new("DevTorso", None)
    diorama_col.objects.link(torso)
    attach_parent(torso, char_root, (0.0, 0.02, 0.06), (math.radians(11), 0.0, 0.0))

    create_box(
        "TorsoHoodieMesh",
        size=(0.35, 0.24, 0.42),
        location=(0.0, 0.0, 0.21),
        collection=diorama_col,
        material=mat_hoodie_dark,
        bevel_width=0.085,
        bevel_segments=5,
        parent=torso,
    )
    create_cylinder(
        "TorsoCollarAccent",
        radius=0.105,
        depth=0.045,
        location=(0.0, 0.01, 0.40),
        collection=diorama_col,
        material=mat_copper,
        vertices=32,
        bevel_width=0.01,
        parent=torso,
    )

    # Articulated Head + Studio Over-Ear Headphones (Named pivot for head tracking/nod!)
    head = bpy.data.objects.new("DevHead", None)
    diorama_col.objects.link(head)
    attach_parent(head, torso, (0.0, 0.03, 0.44), (math.radians(6), 0.0, 0.0))

    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=40, ring_count=24, radius=0.175, location=(0.0, 0.0, 0.0)
    )
    head_sphere = bpy.context.active_object
    head_sphere.name = "DevHeadSphere"
    head_sphere.scale = (0.98, 1.02, 1.04)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    head_sphere.data.materials.append(mat_clay_character)
    shade_smooth(head_sphere)
    link_to_collection(head_sphere, diorama_col)
    attach_parent(head_sphere, head, (0.0, 0.0, 0.16))

    # Sleek Top-Arch Studio Headphones with Coral LED Rings
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.186,
        minor_radius=0.018,
        major_segments=48,
        minor_segments=16,
        location=(0.0, 0.0, 0.0),
    )
    band = bpy.context.active_object
    band.name = "HeadphoneBand"
    # Keep only the upper half arch (y >= -0.01) before rotating X +90deg -> +Z crown arch
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="DESELECT")
    bpy.ops.object.mode_set(mode="OBJECT")
    for v in band.data.vertices:
        if v.co.y < -0.015:
            v.select = True
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.delete(type="VERT")
    bpy.ops.object.mode_set(mode="OBJECT")
    band.data.materials.append(mat_clay_slate)
    shade_smooth(band)
    link_to_collection(band, diorama_col)
    attach_parent(band, head, (0.0, -0.01, 0.16), (math.radians(90), 0.0, 0.0))

    for side in (-1, 1):
        create_cylinder(
            f"HeadphoneCup_{'L' if side < 0 else 'R'}",
            radius=0.068,
            depth=0.044,
            location=(side * 0.175, -0.01, 0.155),
            rotation=(0.0, math.radians(90), 0.0),
            collection=diorama_col,
            material=mat_clay_obsidian,
            vertices=32,
            bevel_width=0.012,
            parent=head,
        )
        create_cylinder(
            f"HeadphoneGlow_{'L' if side < 0 else 'R'}",
            radius=0.036,
            depth=0.012,
            location=(side * 0.197, -0.01, 0.155),
            rotation=(0.0, math.radians(90), 0.0),
            collection=diorama_col,
            material=mat_coral_glow,
            vertices=32,
            bevel_width=0.002,
            parent=head,
        )

    # Articulated Typing Arms & Hands Hovering Cleanly Over 65% Keyboard
    for side_key, sx in (("L", -1), ("R", 1)):
        shoulder = bpy.data.objects.new(f"DevShoulder{side_key}", None)
        diorama_col.objects.link(shoulder)
        attach_parent(shoulder, torso, (sx * 0.18, 0.02, 0.34))

        create_capsule(
            f"UpperArm_{side_key}",
            radius=0.055,
            length=0.28,
            location=(sx * 0.025, 0.095, -0.095),
            rotation=(math.radians(42), math.radians(-sx * 12), 0.0),
            collection=diorama_col,
            material=mat_hoodie_dark,
            parent=shoulder,
        )

        forearm = bpy.data.objects.new(f"DevForearm{side_key}", None)
        diorama_col.objects.link(forearm)
        attach_parent(forearm, shoulder, (sx * 0.045, 0.18, -0.185))

        create_capsule(
            f"ForearmMesh_{side_key}",
            radius=0.046,
            length=0.30,
            location=(-sx * 0.02, 0.145, 0.055),
            rotation=(math.radians(72), 0.0, math.radians(sx * 12)),
            collection=diorama_col,
            material=mat_hoodie_dark,
            parent=forearm,
        )

        hand = bpy.data.objects.new(f"DevHand{side_key}", None)
        diorama_col.objects.link(hand)
        attach_parent(hand, forearm, (-sx * 0.045, 0.28, 0.105))

        create_box(
            f"HandPalm_{side_key}",
            size=(0.084, 0.092, 0.036),
            location=(0.0, 0.03, 0.0),
            rotation=(math.radians(-4), 0.0, math.radians(sx * 8)),
            collection=diorama_col,
            material=mat_clay_character,
            bevel_width=0.015,
            bevel_segments=4,
            parent=hand,
        )

    # --- Export Web-Ready GLB (ONLY StudioDiorama objects) ---
    bpy.ops.object.select_all(action="DESELECT")
    for obj in diorama_col.objects:
        obj.select_set(True)

    bpy.ops.export_scene.gltf(
        filepath=GLB_PATH,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials="EXPORT",
        export_normals=True,
    )

    # --- Studio Lighting & Camera in RenderRig ---
    world = bpy.data.worlds.new("StudioWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.018, 0.02, 0.026, 1.0)
    bg.inputs["Strength"].default_value = 0.88

    def add_area_light(name, loc, rot_deg, energy, size, color=(1.0, 1.0, 1.0)):
        ldata = bpy.data.lights.new(name=name, type="AREA")
        ldata.energy = energy
        ldata.size = size
        ldata.color = color
        lobj = bpy.data.objects.new(name=name, object_data=ldata)
        lobj.location = loc
        lobj.rotation_euler = Euler([math.radians(a) for a in rot_deg])
        studio_rig_col.objects.link(lobj)

    add_area_light("KeyLight", (2.8, -3.1, 3.3), (52, 0, 42), 290, 2.5, (1.0, 0.96, 0.93))
    add_area_light("WarmRimLight", (-3.2, 2.4, 2.4), (62, 0, -130), 230, 1.8, (1.0, 0.54, 0.34))
    add_area_light("CoolFillLight", (-2.6, -2.6, 1.7), (72, 0, -45), 115, 2.8, (0.72, 0.84, 1.0))

    cam_data = bpy.data.cameras.new("StudioCamera")
    cam_data.lens = 40
    cam_obj = bpy.data.objects.new("StudioCamera", cam_data)
    cam_obj.location = (2.68, -2.78, 1.66)
    direction = Vector((-0.06, -0.14, 0.18)) - cam_obj.location
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    studio_rig_col.objects.link(cam_obj)
    bpy.context.scene.camera = cam_obj

    bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)

    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 860
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = PREVIEW_PATH
    bpy.ops.render.render(write_still=True)
    print(f"DONE: blend={BLEND_PATH}, glb={GLB_PATH}, preview={PREVIEW_PATH}")


if __name__ == "__main__":
    build_studio_scene()
