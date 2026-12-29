"""Many small real things that fell into a dish: here coffee beans. Change piece() and the materials for screws, pills, buttons, letters or coins.
Blender drops them with real physics, so they lie the way things lie.

uv run stage.py scenes/heap.py beans.webp --w 1600 --h 1000 --set count=420
"""
import math
import random


def piece(S, detail):
    """The shape of one bean: a stretched ball, flat below, with the groove along its flat side."""
    bpy = S.bpy
    bpy.ops.mesh.primitive_uv_sphere_add(segments=5 * detail, ring_count=3 * detail, radius=.5)
    ball = bpy.context.object
    for v in ball.data.vertices:
        x, y, z = v.co.x * .23, v.co.y * .155, v.co.z * .15
        if z < 0:
            along, across = max(0, 1 - (x / .112) ** 4), (y - .010 * math.sin(x * 34)) / .011
            z = z * .45 + .024 * along * math.exp(-across ** 2)
        v.co = (x, y, z)
    ball.data.polygons.foreach_set("use_smooth", [True] * len(ball.data.polygons))
    shape = ball.data
    bpy.data.objects.remove(ball)
    return shape


def dish(S, mat, steps):
    return S.lathe([(0, .05), (.90, .05), (1.02, .07), (1.12, .14), (1.17, .24), (1.185, .30), (1.20, .315), (1.225, .315), (1.24, .30), (1.235, .24),
                    (1.19, .12), (1.09, .03), (.98, 0), (.80, 0), (.78, .012), (0, .012)], mat, steps=steps)


def build(S):
    pick = random.Random(4)
    S.cove(S.opt.get("ground", "#8699a3"), rough=0.85, back=3.0, r=2.2, grain=0.12)
    dish(S, S.mat("#e9e4d8", rough=.35, coat=.6, coat_rough=.15, grain=.05, grain_scale=30), 256)

    beans = []
    for i in range(int(S.opt.get("count", 420))):
        r, a = 0.72 * math.sqrt(pick.random()), pick.random() * 2 * math.pi
        beans.append(((r * math.cos(a), r * math.sin(a), .35 + i * .012), [pick.random() * 6.28 for _ in range(3)], pick.uniform(.88, 1.1)))
    for x, y, turn in ((-1.62, -.62, 40), (-1.40, -.98, 110), (1.50, -.80, 200)):  # three that missed the dish
        beans.append(((x, y, .10), (.2, 0, math.radians(turn)), 1))

    shapes = []
    for colour in ("#3a1f12", "#4a2917", "#2c170e"):  # an uneven roast
        shape = piece(S, 8)
        shape.materials.append(S.mat(colour, rough=.38, coat=.35, coat_rough=.3, grain=.12, grain_scale=22))
        shapes.append(shape)
    for i, place in enumerate(settle(S, beans, piece(S, 2), dish(S, None, 32))):
        bean = S.bpy.data.objects.new("bean", shapes[i % 3])  # all beans of a colour share one shape
        S.scene.collection.objects.link(bean)
        bean.matrix_world = place

    S.softbox((-3.2, 2.2, 3.6), (0, 0, .2), size=(3.2, 2.2), k=30, color="#fff0dc", fall=1)        # window behind, on the left
    S.softbox((3.6, .6, 1.4), (0, 0, .2), size=(.6, 2.4), k=12, color="#e4ecff", fall=.8)
    S.softbox((0, -5, 2.4), (0, 0, .2), size=(3, 1.6), k=4, color="#fff4e6", fall=1)
    S.world("#efe6da", .34)
    S.camera((-.5, -8.4, 6.0), (0, 0, .16), mm=90, f=1.6, focus=(0, -.55, .4), shift=(-.13, .01))


def settle(S, things, shape, vessel, frames=110):
    """Drops simple copies of the shape into the vessel and returns where each one came to rest."""
    bpy, scene = S.bpy, S.scene
    floor = S.face(40, 40, .01, None, flat=True)
    falling = []
    for place, turn, scale in things:
        thing = bpy.data.objects.new("falling", shape)
        scene.collection.objects.link(thing)
        thing.location, thing.rotation_euler, thing.scale = place, turn, [scale] * 3
        falling.append(thing)

    bpy.ops.rigidbody.world_add()
    world = scene.rigidbody_world
    world.collection = bpy.data.collections.new("physics")
    world.substeps_per_frame, world.solver_iterations, world.point_cache.frame_end = 8, 12, frames
    for thing in [*falling, vessel, floor]:
        world.collection.objects.link(thing)
        body, moves = thing.rigid_body, thing in falling
        body.type, body.collision_shape = ("ACTIVE", "CONVEX_HULL") if moves else ("PASSIVE", "MESH")
        body.friction, body.restitution, body.linear_damping, body.angular_damping = .7, .05, .15, .4
        body.use_margin, body.collision_margin = True, .001
    for i in range(1, frames + 1):
        scene.frame_set(i)
    places = [thing.matrix_world.copy() for thing in falling]
    bpy.ops.rigidbody.world_remove()
    scene.frame_set(1)
    for thing in [*falling, vessel, floor]:
        bpy.data.objects.remove(thing)
    return places
