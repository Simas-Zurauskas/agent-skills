# /// script
# requires-python = "==3.13.*"
# dependencies = ["bpy==5.3.1"]
# ///
"""stage.py: photograph a lit set with a real path tracer (Blender Cycles): an object, a device, a floating window, a heap, paper.

  uv run stage.py SCENE.py OUT.webp|OUT.png|OUT.jpg [options]       a still
  uv run stage.py SCENE.py OUT.mp4 --seconds 6 [options]            a loop (.webm keeps transparency)

  --w 1600 --h 1000    size in pixels
  --samples 128        light paths per pixel: 24 for a look, 128 for the final still, 48 for a loop
  --alpha              cut-out: drops the floor and wall, keeps the subject and its soft shadow
  --ground '#0e1113'   the page colour a cut-out will stand on; metal and glass mirror the floor, so always give it with --alpha
  --t 0                the moment of a still, from 0 to 1, when the scene has frame(S, t)
  --seconds 6 --fps 24 length and frame rate of a loop; --crf 18 is its quality (lower is better)
  --set name=value     a setting the scene reads as S.opt["name"], for example --set screen=my-page.html (may be repeated)
  --cpu                do not use the graphics card

A scene is a Python file with build(S) and, for motion, frame(S, t) with t from 0 to 1. Start from one in scenes/.
Units are free; keep the subject 1 to 3 units tall. z is up, the camera looks along +y. Every call returns the Blender object,
and S.bpy is Blender itself, so anything Blender can do is open to a scene.

The first run downloads Blender's Python package, about 255 MB (1.5 GB unpacked), into uv's cache.
The package is not part of this skill; it is GPL-3.0.
The first run on a graphics card also prepares it for some minutes: start it in the background.
A still is used as it is. Films need ffmpeg; a screen given as an HTML page needs node and headless Chrome.
"""
import argparse
import importlib.util
import math
import os
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

STILLS = {".png": "PNG", ".webp": "WEBP", ".jpg": "JPEG", ".jpeg": "JPEG"}
FILMS = (".mp4", ".webm")


def stop(message):
    print(f"error: {message}", file=sys.stderr)
    sys.stderr.flush()
    os._exit(1)  # Blender can hang when Python exits the normal way


def load_blender():
    """Blender's package is large, so it is loaded only after the command line has been checked."""
    global bpy, bmesh, Vector
    try:
        import bpy
        import bmesh
        from mathutils import Vector
    except ImportError:
        stop("Blender's Python package (bpy) is missing. Run this file with uv, which downloads it: uv run stage.py SCENE.py OUT.webp\n"
             "Install uv: https://docs.astral.sh/uv/  Without it, build the set in three.js: node film.mjs scenes/white.js OUT.png")


def linear(colour):
    """'#e6ddd2' or (r, g, b) in linear light → (r, g, b) in linear light."""
    if not isinstance(colour, str):
        return tuple(colour)[:3]
    digits = colour.lstrip("#")
    if len(digits) == 3:
        digits = "".join(d * 2 for d in digits)
    channels = [int(digits[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels)


class Stage:
    """The S that a scene gets."""

    def __init__(self, w, h, scene_file, alpha=False, cpu=False, ground=None, opt=None):
        self.bpy, self.w, self.h, self.alpha, self.cpu, self.ground = bpy, w, h, alpha, cpu, ground
        self.folder, self.opt = Path(scene_file).resolve().parent, opt or {}
        self.dark = bool(ground) and sum(linear(ground)) / 3 < 0.18  # the cut-out will stand on a dark page
        self.exact = False   # True: a screen with k=1 keeps its exact colours, but strong highlights clip to white
        self.exposure = 0.0  # in stops
        self.temporary = []
        bpy.ops.wm.read_factory_settings(use_empty=True)
        self.scene = bpy.context.scene
        self.scene.render.engine = "CYCLES"
        self.scene.world = bpy.data.worlds.new("world")
        self.world("#000000", 0)

    # ---- files ----

    def file(self, path):
        """A path relative to the scene file, or to the folder the command was started in."""
        for candidate in (self.folder / path, Path(path)):
            if candidate.exists():
                return str(candidate.resolve())
        stop(f"no such file: {path}")

    def page(self, source, width, height, scale=3):
        """A picture as it is, or an HTML page rendered to a picture first."""
        source = self.file(source)
        if Path(source).suffix.lower() not in (".html", ".htm"):
            return source
        if not shutil.which("node"):
            stop(f"node is needed to render {source}. Install Node 22, or give a picture instead of a page.")
        out = Path(tempfile.mkdtemp(prefix="stage-")) / "screen.png"
        self.temporary.append(out.parent)
        tool = Path(__file__).resolve().parent / "screen.mjs"
        done = subprocess.run(["node", str(tool), source, str(out), str(width), str(height), str(scale)], capture_output=True, text=True)
        if done.returncode:
            stop(f"the page could not be rendered: {done.stderr.strip()}")
        return str(out)

    def image(self, path):
        return bpy.data.images.load(self.file(path))

    # ---- light ----

    def world(self, color="#ffffff", k=0.1, hdri=None, turn=0):
        """Light from everywhere, or an .hdr/.exr photograph of a room as the light. The camera never sees it."""
        world = self.scene.world
        nodes, links = world.node_tree.nodes, world.node_tree.links
        nodes.clear()
        background, output = nodes.new("ShaderNodeBackground"), nodes.new("ShaderNodeOutputWorld")
        background.inputs["Color"].default_value = (*linear(color), 1)
        background.inputs["Strength"].default_value = k
        if hdri:
            room, mapping, place = nodes.new("ShaderNodeTexEnvironment"), nodes.new("ShaderNodeMapping"), nodes.new("ShaderNodeTexCoord")
            room.image = self.image(hdri)
            mapping.inputs["Rotation"].default_value[2] = math.radians(turn)
            links.new(place.outputs["Generated"], mapping.inputs[0])
            links.new(mapping.outputs[0], room.inputs[0])
            links.new(room.outputs[0], background.inputs[0])
        links.new(background.outputs[0], output.inputs[0])
        world.cycles_visibility.camera = False

    def softbox(self, pos, look=(0, 0, 0), size=(2, 1), k=5, color="#ffffff", fall=0.6, camera=False):
        """A bright panel that lights the set and shows in shiny things as a shaped highlight.
        size: width and height. k: brightness. fall: 0 an even panel, 1 a panel that fades to nothing at its edge."""
        bpy.ops.mesh.primitive_plane_add(size=1, location=pos)
        panel = bpy.context.object
        panel.scale = (size[0], size[1], 1)
        self._aim(panel, pos, look)
        panel.data.materials.append(self._light_material(color, k, fall))
        panel.visible_camera, panel.visible_shadow = camera, False
        return panel

    def _light_material(self, color, k, fall):
        material = bpy.data.materials.new("softbox")
        nodes, links = material.node_tree.nodes, material.node_tree.links
        nodes.clear()

        def calc(operation, a, b=0):
            node = nodes.new("ShaderNodeMath")
            node.operation = operation
            for socket, value in zip(node.inputs, (a, b)):
                if isinstance(value, (int, float)):
                    socket.default_value = value
                else:
                    links.new(value, socket)
            return node.outputs[0]

        def shoulder(axis):
            """1 in the middle of the panel, 1 - fall at its edge, with a soft bend between."""
            edge = calc("ABSOLUTE", calc("SUBTRACT", calc("MULTIPLY", axis, 2), 1))
            return calc("SUBTRACT", 1, calc("MULTIPLY", calc("POWER", edge, 2.2), fall))

        place, split = nodes.new("ShaderNodeTexCoord"), nodes.new("ShaderNodeSeparateXYZ")
        links.new(place.outputs["UV"], split.inputs[0])
        glow, clear = nodes.new("ShaderNodeEmission"), nodes.new("ShaderNodeBsdfTransparent")
        glow.inputs["Color"].default_value = (*linear(color), 1)
        links.new(calc("MULTIPLY", calc("MULTIPLY", shoulder(split.outputs[0]), shoulder(split.outputs[1])), k), glow.inputs["Strength"])
        side, mix, output = nodes.new("ShaderNodeNewGeometry"), nodes.new("ShaderNodeMixShader"), nodes.new("ShaderNodeOutputMaterial")
        links.new(side.outputs["Backfacing"], mix.inputs[0])
        links.new(clear.outputs[0], mix.inputs[1])
        links.new(glow.outputs[0], mix.inputs[2])  # only the side that faces the set shines
        links.new(mix.outputs[0], output.inputs[0])
        return material

    def blinds(self, pos, look, size=(1.6, 2.2), bars=(1, 2), bar=0.09):
        """A window frame between a light and the set: throws panes of light on the wall. bars: upright, level.
        It needs a small, strong softbox behind it (0.3 to 0.6 across); a big one blurs the panes away."""
        w, h = size
        pieces = [(-w / 2 + w * i / (bars[0] + 1), 0, bar, h) for i in range(bars[0] + 2)]
        pieces += [(0, -h / 2 + h * i / (bars[1] + 1), w, bar) for i in range(bars[1] + 2)]
        pieces += [(-w / 2 - 4, 0, 8, 20), (w / 2 + 4, 0, 8, 20), (0, h / 2 + 5, w, 10), (0, -h / 2 - 5, w, 10)]  # the wall around the window
        mesh = bmesh.new()
        for x, y, width, height in pieces:
            corners = [(x + i * width / 2, y + j * height / 2, 0) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
            mesh.faces.new([mesh.verts.new(c) for c in corners])
        frame = self._object("blinds", mesh, self.mat("#000000", rough=1), smooth=False)
        frame.location = pos
        self._aim(frame, pos, look)
        frame.visible_camera = frame.visible_glossy = frame.visible_diffuse = False
        return frame

    # ---- surfaces ----

    def mat(self, color="#cccccc", metal=0.0, rough=0.4, coat=0.0, coat_rough=0.05, glass=0.0, ior=1.5, glow=0.0,
            sheen=0.0, aniso=0.0, sss=0.0, image=None, grain=0.0, grain_scale=400.0):
        """A material. All values run 0 to 1. coat: a lacquer on top. sss: light goes into it (wax, skin, milk, marble).
        sheen: cloth. aniso: brushed metal. grain: a fine bump, 0.02 to 0.2, because nothing real is perfectly smooth.
        image: a picture as the colour (face, disc and paper have the coordinates for it)."""
        material = bpy.data.materials.new("material")
        nodes, links = material.node_tree.nodes, material.node_tree.links
        surface = nodes["Principled BSDF"].inputs
        surface["Base Color"].default_value = (*linear(color), 1)
        for name, value in {"Metallic": metal, "Roughness": rough, "Coat Weight": coat, "Coat Roughness": coat_rough, "IOR": ior,
                            "Transmission Weight": glass, "Sheen Weight": sheen, "Anisotropic": aniso, "Subsurface Weight": sss}.items():
            surface[name].default_value = value
        if image:
            picture = nodes.new("ShaderNodeTexImage")
            picture.image, picture.extension = self.image(image), "EXTEND"
            links.new(picture.outputs[0], surface["Base Color"])
        if glow:
            surface["Emission Color"].default_value = (*linear(color), 1)
            surface["Emission Strength"].default_value = glow
        if grain:
            noise, bump, place = nodes.new("ShaderNodeTexNoise"), nodes.new("ShaderNodeBump"), nodes.new("ShaderNodeTexCoord")
            noise.inputs["Scale"].default_value = grain_scale
            bump.inputs["Strength"].default_value, bump.inputs["Distance"].default_value = grain, 0.01
            links.new(place.outputs["Object"], noise.inputs["Vector"])
            links.new(noise.outputs[0], bump.inputs["Height"])
            links.new(bump.outputs[0], surface["Normal"])
        return material

    def screen(self, image, k=1.0, coat=0.5):
        """A lit display: the picture's own colours under thin glass. k: brightness. coat: how much the glass reflects."""
        material = bpy.data.materials.new("screen")
        nodes, links = material.node_tree.nodes, material.node_tree.links
        nodes.clear()
        picture, glow, glass = nodes.new("ShaderNodeTexImage"), nodes.new("ShaderNodeEmission"), nodes.new("ShaderNodeBsdfGlossy")
        picture.image, picture.extension, picture.interpolation = self.image(image), "EXTEND", "Cubic"
        glow.inputs["Strength"].default_value = k
        glass.inputs["Roughness"].default_value = 0.03
        angle, amount = nodes.new("ShaderNodeFresnel"), nodes.new("ShaderNodeMath")
        angle.inputs["IOR"].default_value = 1.5
        amount.operation = "MULTIPLY"
        amount.inputs[1].default_value = coat
        mix, output = nodes.new("ShaderNodeMixShader"), nodes.new("ShaderNodeOutputMaterial")
        links.new(angle.outputs[0], amount.inputs[0])
        links.new(amount.outputs[0], mix.inputs[0])
        links.new(picture.outputs[0], glow.inputs[0])
        links.new(glow.outputs[0], mix.inputs[1])
        links.new(glass.outputs[0], mix.inputs[2])
        links.new(mix.outputs[0], output.inputs[0])
        return material

    # ---- shapes ----

    def _object(self, name, mesh, mat, smooth=True):
        if isinstance(mesh, bmesh.types.BMesh):
            built = bpy.data.meshes.new(name)
            mesh.to_mesh(built)
            mesh.free()
            mesh = built
        thing = bpy.data.objects.new(name, mesh)
        self.scene.collection.objects.link(thing)
        for polygon in mesh.polygons:
            polygon.use_smooth = smooth
        if mat:
            mesh.materials.append(mat)
        return thing

    @staticmethod
    def _aim(thing, pos, look):
        thing.rotation_euler = (Vector(look) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()

    @staticmethod
    def _crisp(thing, angle=35):
        """Smooth curves, but edges sharper than the angle stay edges."""
        bpy.context.view_layer.objects.active = thing
        thing.select_set(True)
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(angle))
        thing.select_set(False)

    @staticmethod
    def curve(points, steps=10):
        """A smooth line through (radius, z) points, for a round lathe profile. Give a point twice to keep a corner there."""
        def between(a, b, c, d, t):  # Catmull-Rom, from b to c
            return b + t * (c - a) / 2 + t * t * (a - 2.5 * b + 2 * c - d / 2) + t ** 3 * (1.5 * (b - c) + (d - a) / 2)
        line, last = [], len(points) - 1
        for i in range(last):
            four = [points[max(i - 1, 0)], points[i], points[i + 1], points[min(i + 2, last)]]
            if four[1] != four[2]:
                line += [(max(0, between(*(p[0] for p in four), k / steps)), between(*(p[1] for p in four), k / steps)) for k in range(steps)]
        return line + [points[-1]]

    def lathe(self, profile, mat, steps=256, at=(0, 0, 0), knurl=None):
        """Turns a profile [(radius, z), ...] round the z axis: cups, dials, bottles, wheels. Give every edge two or three points,
        so that it is rounded and catches light. knurl: (count, depth, z0, z1) cuts a grip."""
        mesh, rings = bmesh.new(), []
        for radius, z in profile:
            ring = []
            for i in range(steps):
                angle, r = 2 * math.pi * i / steps, radius
                if knurl and knurl[2] <= z <= knurl[3]:
                    count, depth, low, high = knurl
                    groove = min(1, 1.35 * abs(((angle * count / math.pi) % 2) - 1))
                    r -= depth * groove * min(1, (z - low) / 0.012, (high - z) / 0.012)
                ring.append(mesh.verts.new((r * math.cos(angle), r * math.sin(angle), z)))
            rings.append(ring)
        for a, b in zip(rings, rings[1:]):
            for i in range(steps):
                j = (i + 1) % steps
                mesh.faces.new((a[i], a[j], b[j], b[i]))
        bmesh.ops.remove_doubles(mesh, verts=mesh.verts, dist=1e-6)  # a ring of radius 0 becomes one point
        bmesh.ops.recalc_face_normals(mesh, faces=mesh.faces)
        thing = self._object("lathe", mesh, mat)
        thing.location = at
        self._crisp(thing)
        return thing

    def tube(self, points, r, mat, at=(0, 0, 0), ends=True):
        """A round bar along a smooth line through the points: handles, cables, spouts, wire. r: one radius, or one for each point."""
        curve = bpy.data.curves.new("tube", "CURVE")
        curve.dimensions, curve.bevel_depth, curve.bevel_resolution, curve.resolution_u, curve.use_fill_caps = "3D", 1, 8, 24, ends
        line = curve.splines.new("BEZIER")
        line.bezier_points.add(len(points) - 1)
        for i, (knot, p) in enumerate(zip(line.bezier_points, points)):
            knot.co, knot.radius = p, r[i] if isinstance(r, (list, tuple)) else r
            knot.handle_left_type = knot.handle_right_type = "AUTO"
        thing = self._to_mesh(curve, mat)
        thing.location = at
        return thing

    def _to_mesh(self, curve, mat):
        thing = bpy.data.objects.new(curve.name, curve)
        self.scene.collection.objects.link(thing)
        bpy.context.view_layer.objects.active = thing
        thing.select_set(True)
        bpy.ops.object.convert(target="MESH")
        thing = bpy.context.object
        thing.data.materials.clear()
        thing.data.materials.append(mat)
        self._crisp(thing)
        return thing

    def slab(self, w, h, d, r, mat, bevel=0.012, at=(0, 0, 0), seg=24):
        """A rounded rectangle, w by h, standing up and facing the camera, d thick. Every edge is bevelled so that it catches light."""
        curve = bpy.data.curves.new("slab", "CURVE")
        curve.dimensions, curve.fill_mode = "2D", "BOTH"
        outline = self._rounded(w - 2 * bevel, h - 2 * bevel, max(r - bevel, 0.001), seg)
        line = curve.splines.new("POLY")
        line.points.add(len(outline) - 1)
        for point, (x, y) in zip(line.points, outline):
            point.co = (x, y, 0, 1)
        line.use_cyclic_u = True
        curve.extrude, curve.bevel_depth, curve.bevel_resolution = d / 2 - bevel, bevel, 6
        thing = self._to_mesh(curve, mat)
        thing.rotation_euler, thing.location = (math.pi / 2, 0, 0), at
        return thing

    @staticmethod
    def _rounded(w, h, r, seg=24):
        corners = ((w / 2 - r, h / 2 - r), (-w / 2 + r, h / 2 - r), (-w / 2 + r, -h / 2 + r), (w / 2 - r, -h / 2 + r))
        return [(x + r * math.cos(a), y + r * math.sin(a))
                for quarter, (x, y) in enumerate(corners)
                for a in ((quarter + i / seg) * math.pi / 2 for i in range(seg + 1))]

    def face(self, w, h, r, mat, at=(0, 0, 0), flat=False):
        """A flat rounded rectangle that can carry a picture. Stands up facing the camera; flat=True lies it down facing up."""
        outline = self._rounded(w, h, max(r, 1e-4))
        mesh = bpy.data.meshes.new("face")
        mesh.from_pydata([(x, y, 0) for x, y in outline], [], [list(range(len(outline)))])
        uv = mesh.uv_layers.new(name="uv")
        for loop in mesh.loops:
            x, y = outline[loop.vertex_index]
            uv.data[loop.index].uv = (x / w + 0.5, y / h + 0.5)
        thing = self._object("face", mesh, mat, smooth=False)
        thing.location = at
        if not flat:
            thing.rotation_euler = (math.pi / 2, 0, 0)
        return thing

    def disc(self, r, mat, at=(0, 0, 0)):
        """A round face that lies flat and faces up: a dial, a lid, coffee in a cup."""
        return self.face(2 * r, 2 * r, r, mat, at, flat=True)

    def paper(self, w, h, mat, bend=lambda x, y: 0, at=(0, 0, 0), thick=0.004, cells=80):
        """A sheet that lies flat and can carry a picture. bend(x, y) gives its height, with x and y from -1 to 1."""
        mesh = bmesh.new()
        uv = mesh.loops.layers.uv.new("uv")
        grid = [[mesh.verts.new((x * w / 2, y * h / 2, bend(x, y))) for x in (2 * i / cells - 1 for i in range(cells + 1))]
                for y in (2 * j / cells - 1 for j in range(cells + 1))]
        for j in range(cells):
            for i in range(cells):
                corners = ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))
                for loop, (a, b) in zip(mesh.faces.new([grid[b][a] for a, b in corners]).loops, corners):
                    loop[uv].uv = (a / cells, b / cells)
        thing = self._object("paper", mesh, mat)
        solid = thing.modifiers.new("thickness", "SOLIDIFY")
        solid.thickness, solid.offset = thick, -1
        thing.location = at
        return thing

    def group(self, *things, at=(0, 0, 0), turn=(0, 0, 0)):
        """Holds things together. Move or turn what it returns; turn is in degrees."""
        holder = bpy.data.objects.new("group", None)
        self.scene.collection.objects.link(holder)
        for thing in things:
            thing.parent = holder
        holder.location, holder.rotation_euler = at, [math.radians(a) for a in turn]
        return holder

    def model(self, path, mat=None):
        """A ready model: .glb, .gltf, .obj or .stl. mat replaces its materials."""
        path, before = self.file(path), set(bpy.data.objects)
        kind = Path(path).suffix.lower()
        importers = {".glb": bpy.ops.import_scene.gltf, ".gltf": bpy.ops.import_scene.gltf, ".obj": bpy.ops.wm.obj_import, ".stl": bpy.ops.wm.stl_import}
        if kind not in importers:
            stop(f"cannot read a {kind} model; use {', '.join(importers)}")
        importers[kind](filepath=path)
        new = [o for o in bpy.data.objects if o not in before]
        for thing in new:
            if mat and thing.type == "MESH":
                thing.data.materials.clear()
                thing.data.materials.append(mat)
        return self.group(*[o for o in new if not o.parent])

    # ---- ready parts ----

    def phone(self, image, h=1.5, body="#8d8f93", at=(0, 0, 0), turn=(0, 0, 0), k=1.0, coat=0.5, rough=0.28):
        """A plain phone that stands on z = 0. image: a picture of about 0.46 (390 x 844), or an HTML page."""
        image = self.page(image, 390, 844)
        w, d, r = h * 0.482, h * 0.052, h * 0.078
        metal, black = self.mat(body, metal=1, rough=rough), self.mat("#050506", rough=0.12, coat=1)
        rim, edge = h * 0.0077, h * 0.022
        parts = [
            self.slab(w, h, d, r, metal, bevel=h * 0.009, at=(0, 0, h / 2)),
            self.face(w - rim, h - rim, r - rim / 2, black, at=(0, -d / 2 - 0.0006 * h, h / 2)),
            self.face(w - edge, h - edge, r - edge / 2, self.screen(image, k, coat), at=(0, -d / 2 - 0.0012 * h, h / 2)),
        ]
        for x, z, length in ((w / 2, 0.66, 0.1), (-w / 2, 0.74, 0.062), (-w / 2, 0.655, 0.062), (-w / 2, 0.81, 0.032)):  # side keys
            button = self.slab(d * 0.36, h * length, h * 0.006, d * 0.17, metal, bevel=h * 0.0018, at=(x, 0, h * z), seg=8)
            button.rotation_euler = (math.pi / 2, 0, math.pi / 2)
            parts.append(button)
        return self.group(*parts, at=at, turn=turn)

    def window(self, image, aspect, h=1.0, body="#e9eaec", at=(0, 0, 0), turn=(0, 0, 0), k=1.0, coat=0.15, r=0.022, d=0.016, metal=0.0):
        """A floating app window: a thin sheet with a lit front and a real edge. aspect: width / height. image: a picture or an HTML page."""
        image, w = self.page(image, round(800 * aspect), 800), h * aspect
        sheet = self.slab(w, h, d, r, self.mat(body, metal=metal, rough=0.3, coat=0.4), bevel=min(d * 0.3, 0.005))
        front = self.face(w - 0.006, h - 0.006, r - 0.003, self.screen(image, k, coat), at=(0, -d / 2 - 0.0008, 0))
        return self.group(sheet, front, at=at, turn=turn)

    def cove(self, color="#e9e6e1", rough=0.7, back=3.0, r=1.8, grain=0.0, coat=0.0, width=40, metal=0.0):
        """A photographer's sweep: a floor that curves up into the wall. back: where the curve starts behind the subject.
        With --alpha it is not seen and only catches the shadow."""
        line = [(-12, 0)] + [(back + math.sin(a) * r, r - math.cos(a) * r) for a in (i / 48 * math.pi / 2 for i in range(49))] + [(back + r, 14)]
        mesh = bmesh.new()
        rows = [[mesh.verts.new((x, y, z)) for x in (-width / 2, width / 2)] for y, z in line]
        for a, b in zip(rows, rows[1:]):
            mesh.faces.new((a[0], a[1], b[1], b[0]))
        sweep = self._object("cove", mesh, self.mat(self.ground or color, rough=rough, grain=grain, coat=coat, metal=metal, grain_scale=90))
        sweep.is_shadow_catcher = self.alpha
        return sweep

    # ---- camera ----

    def camera(self, pos, look, mm=85, f=None, focus=None, shift=(0, 0), ortho=None):
        """mm: 85 to 135 for objects; 35 bends them. f: 1.2 to 4 blurs what is out of focus, None keeps all sharp.
        focus: a point that must be sharp. shift: moves the subject in the frame, to leave room for words. ortho: height of a flat view."""
        camera = self.scene.camera
        if not camera:
            camera = self.scene.camera = bpy.data.objects.new("camera", bpy.data.cameras.new("camera"))
            self.scene.collection.objects.link(camera)
        camera.location = pos
        self._aim(camera, pos, look)
        lens = camera.data
        lens.lens, lens.clip_start = mm, 0.01
        lens.shift_x, lens.shift_y = shift
        if ortho:
            lens.type, lens.ortho_scale = "ORTHO", ortho
        if f:
            forward = (Vector(look) - Vector(pos)).normalized()
            lens.dof.use_dof, lens.dof.aperture_fstop = True, f
            lens.dof.focus_distance = (Vector(focus or look) - Vector(pos)).dot(forward)
        return camera

    # ---- rendering ----

    def _use_graphics_card(self):
        """Turns on the first kind of graphics card that is there. Returns its name, or None for the processor."""
        settings = bpy.context.preferences.addons["cycles"].preferences
        for kind in () if self.cpu else ("METAL", "OPTIX", "CUDA", "HIP", "ONEAPI"):
            try:
                settings.compute_device_type = kind
            except TypeError:
                continue  # this build of Blender does not know the kind
            settings.get_devices()
            cards = [device for device in settings.devices if device.type == kind]
            if cards:
                for device in settings.devices:
                    device.use = device.type == kind
                self.scene.cycles.device = "GPU"
                return cards[0].name
        return None

    def prepare(self, samples):
        if not self.scene.camera:
            stop("the scene has no camera: call S.camera(...) in build(S)")
        render, view, cycles = self.scene.render, self.scene.view_settings, self.scene.cycles
        render.resolution_x, render.resolution_y, render.resolution_percentage = self.w, self.h, 100
        render.film_transparent = self.alpha
        render.dither_intensity = 1.0  # no bands in soft gradients
        render.use_persistent_data = True
        view.view_transform = "Standard" if self.exact else "Khronos PBR Neutral"  # both keep the hues of an interface
        view.exposure = self.exposure
        cycles.samples, cycles.use_adaptive_sampling, cycles.adaptive_threshold = samples, True, 0.01
        cycles.use_denoising, cycles.denoiser, cycles.denoising_input_passes = True, "OPENIMAGEDENOISE", "RGB_ALBEDO_NORMAL"
        cycles.max_bounces, cycles.diffuse_bounces, cycles.glossy_bounces, cycles.transmission_bounces = 12, 4, 6, 10
        cycles.sample_clamp_indirect, cycles.blur_glossy = 6, 0.5
        card = self._use_graphics_card()
        cycles.denoising_use_gpu = bool(card)
        return card

    def shoot(self, out, seed=0):
        picture = self.scene.render.image_settings
        picture.file_format = STILLS[out.suffix.lower()]
        picture.color_mode = "RGBA" if self.alpha else "RGB"
        if picture.file_format != "PNG":
            picture.quality = 90
        self.scene.cycles.seed = seed
        self.scene.render.use_file_extension = False
        self.scene.render.filepath = str(out)
        bpy.ops.render.render(write_still=True)


def encode(frames, out, fps, crf):
    if out.suffix == ".webm":
        codec = ["-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", str(crf + 12)]
    else:  # even sides, and the colour matrix browsers expect, so that the film's ground matches the page
        codec = ["-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709",
                 "-color_primaries", "bt709", "-color_trc", "iec61966-2-1", "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-movflags", "+faststart"]
    done = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(fps), "-i", str(frames / "%04d.png"), *codec, "-an", str(out)])
    if done.returncode:
        stop("ffmpeg could not write the film")


def arguments():
    parser = argparse.ArgumentParser(usage=argparse.SUPPRESS, add_help=False)
    parser.add_argument("scene", nargs="?")
    parser.add_argument("out", nargs="?")
    for name, value in {"w": 1600, "h": 1000, "samples": 128, "fps": 24, "crf": 18}.items():
        parser.add_argument(f"--{name}", type=int, default=value)
    parser.add_argument("--t", type=float, default=0)
    parser.add_argument("--seconds", type=float, default=0)
    parser.add_argument("--ground")
    parser.add_argument("--set", action="append", default=[], metavar="name=value")
    for flag in ("--alpha", "--cpu", "--help"):
        parser.add_argument(flag, action="store_true")
    a = parser.parse_args()
    if a.help:
        print(__doc__.strip())
        sys.exit(0)
    if not a.out:
        stop("a scene and an output file are needed; run it with --help to see how it is used")
    a.scene, a.out = Path(a.scene), Path(a.out).resolve()
    if not a.scene.exists():
        stop(f"no such scene: {a.scene}")
    kind = a.out.suffix.lower()
    if kind not in STILLS and kind not in FILMS:
        stop(f'cannot write "{kind}"; use {", ".join([*STILLS, *FILMS])}')
    if kind in FILMS and not a.seconds:
        stop("a film needs --seconds")
    if kind in FILMS and not shutil.which("ffmpeg"):
        stop("ffmpeg is not installed. Install it: brew install ffmpeg (macOS), sudo apt install ffmpeg (Debian, Ubuntu)")
    if a.alpha and kind in (".jpg", ".jpeg", ".mp4"):
        stop(f"{kind} has no transparency; use .webp or .png for a still, .webm for a film")
    if any("=" not in pair for pair in a.set):
        stop("--set needs name=value")
    return a


def main():
    a = arguments()
    load_blender()
    started = time.time()
    sys.dont_write_bytecode = True
    spec = importlib.util.spec_from_file_location("scene", a.scene)
    scene = importlib.util.module_from_spec(spec)
    sys.path.insert(0, str(a.scene.resolve().parent))
    spec.loader.exec_module(scene)
    S = Stage(a.w, a.h, a.scene, a.alpha, a.cpu, a.ground, dict(pair.split("=", 1) for pair in a.set))
    scene.build(S)
    move = getattr(scene, "frame", None)
    if a.seconds and a.out.suffix.lower() in FILMS and not move:
        stop("the scene has no frame(S, t), so nothing would move")
    print(f"GPU: {card}" if (card := S.prepare(a.samples)) else "processor only (no graphics card used, about 8 times slower)", flush=True)
    a.out.parent.mkdir(parents=True, exist_ok=True)

    if a.out.suffix.lower() in FILMS:
        frames = Path(tempfile.mkdtemp(prefix="stage-"))
        S.temporary.append(frames)
        count = round(a.seconds * a.fps)
        for i in range(count):
            move(S, i / count)
            S.shoot(frames / f"{i:04d}.png", seed=i)
            if i == 0:
                print(f"first frame after {time.time() - started:.0f} s, {count} frames to make", flush=True)
        encode(frames, a.out, a.fps, a.crf)
    else:
        if move:
            move(S, a.t)
        S.shoot(a.out)
    for folder in S.temporary:
        shutil.rmtree(folder, ignore_errors=True)
    print(f"saved {a.out}, {a.w} x {a.h}, {a.out.stat().st_size // 1024} KB, {time.time() - started:.1f} s")


if __name__ == "__main__":
    try:
        main()
    except Exception:
        import traceback
        traceback.print_exc()
        sys.stderr.flush()
        os._exit(1)
    sys.stdout.flush()
    os._exit(0)  # Blender can hang when Python exits the normal way
