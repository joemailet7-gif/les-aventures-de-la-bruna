"""Renders isomètrics originals per a navegadors sense WebGL 2."""
import bpy
import math
import sys
from mathutils import Quaternion, Vector
from pathlib import Path

args=sys.argv[sys.argv.index('--')+1:]
assets=Path(args[0])
out=Path(args[1])
out.mkdir(parents=True,exist_ok=True)
models=Path(__file__).resolve().parents[1]/'public'/'models'

def load(path):
    bpy.ops.import_scene.gltf(filepath=str(path))
    return list(bpy.context.selected_objects)

def setup():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    scene=bpy.context.scene
    scene.render.engine='CYCLES'
    scene.cycles.samples=32
    scene.cycles.use_denoising=False
    scene.render.film_transparent=True
    scene.render.image_settings.file_format='PNG'
    scene.render.image_settings.color_mode='RGBA'
    scene.view_settings.view_transform='AgX'
    scene.view_settings.look='AgX - Medium High Contrast'
    scene.view_settings.exposure=.45
    world=bpy.data.worlds.new('Ambient')
    scene.world=world
    world.use_nodes=True
    world.node_tree.nodes.get('Background').inputs[0].default_value=(.62,.72,.80,1)
    world.node_tree.nodes.get('Background').inputs[1].default_value=.43
    bpy.ops.object.camera_add()
    camera=bpy.context.object
    camera.data.type='ORTHO'
    scene.camera=camera
    for pos,color,power,size in [
      ((-8,-6,13),(1,.77,.52),1750,6),
      ((8,10,8),(.65,.86,1),1070,7),
      ((3,-8,10),(1,.87,.63),950,8)
    ]:
        bpy.ops.object.light_add(type='AREA',location=pos)
        light=bpy.context.object
        light.data.color=color
        light.data.energy=power
        light.data.shape='DISK'
        light.data.size=size
        light.rotation_euler=(-light.location).to_track_quat('-Z','Y').to_euler()
    return scene,camera

def render(name, target, scale, width,height):
    target=Vector(target)
    camera.location=target+Vector((13.5,-19,15.5))
    camera.rotation_euler=(target-camera.location).to_track_quat('-Z','Y').to_euler()
    camera.data.ortho_scale=scale
    scene.render.resolution_x=width
    scene.render.resolution_y=height
    scene.render.resolution_percentage=100
    scene.render.filepath=str(out/(name+'.png'))
    bpy.ops.render.render(write_still=True)

if '--nomes-companys' in args:
    for name,z,scale in [('roc',.50,1.64),('gla',.51,1.68)]:
        scene,camera=setup()
        objects=load(models/(name+'.glb'))
        pivot=bpy.data.objects.new('Orientació',None)
        bpy.context.collection.objects.link(pivot)
        for obj in objects:
            if obj.parent is None:
                obj.parent=pivot
        for i in range(8):
            pivot.rotation_euler.z=-i*math.pi/4
            render(f'{name}-camina-{i}',(0,0,z),scale,148,148)
    sys.exit(0)

if '--nomes-caseta' in args:
    scene,camera=setup()
    load(models/'cabana.glb')
    render('caseta-cami',(0,0,1.28),4.55,320,320)
    sys.exit(0)

only_bruna='--nomes-bruna' in args
if not only_bruna:
    scene,camera=setup()
    load(assets/'bosc.glb')
    render('bosc',(0,0,.03),25,1500,1080)
    if '--nomes-bosc' in args:
        sys.exit(0)
    if (assets/'bosc-pont.glb').exists():
        scene,camera=setup()
        load(assets/'bosc-pont.glb')
        render('bosc-pont',(0,0,.03),25,760,548)


scene,camera=setup()
objects=load(models/'bruna.glb')
pivot=bpy.data.objects.new('Orientació',None)
bpy.context.collection.objects.link(pivot)
for o in objects:
    if o.parent is None and o!=pivot:
        o.parent=pivot
parts={o.name:o for o in objects}
poses=[
    ('pas-a', .68, -.49),
    ('creua-a', .08, -.35),
    ('pas-b', -.49, .68),
    ('creua-b', -.35, .08),
]
for i in range(8):
    pivot.rotation_euler.z=-i*math.pi/4
    render('bruna-'+str(i),(0,0,.88),2.25,176,176)
    for label,left,right in poses:
        for side,angle in [('L',left),('R',right)]:
            parts['leg'+side].rotation_quaternion=Quaternion((1,0,0),angle)
            parts['arm'+side].rotation_quaternion=Quaternion((1,0,0),-angle*.74)
        pivot.location.z=0
        bpy.context.view_layer.update()
        lowest=min((o.matrix_world @ Vector(v)).z for side in ['L','R']
                   for o in [parts['sole'+side]] for v in o.bound_box)
        pivot.location.z=.014-lowest
        render('bruna-'+str(i)+'-'+label,(0,0,.88),2.25,176,176)
        pivot.location.z=0
    for side in ['L','R']:
        parts['leg'+side].rotation_quaternion=Quaternion()
        parts['arm'+side].rotation_quaternion=Quaternion()
        parts['blink'+side].scale.z=.08
    render('bruna-'+str(i)+'-ulls',(0,0,.88),2.25,176,176)
    for side in ['L','R']:
        parts['blink'+side].scale.z=1

if only_bruna:
    sys.exit(0)

for name,path,angle,z,scale in [
  ('roc',models/'roc.glb',-.72,.50,1.64),
  ('cofre',assets/'cofre.glb',-.33,.35,1.54),
  ('cofre-obert',assets/'cofre-obert.glb',-.33,.35,1.54),
]:
    scene,camera=setup()
    objects=load(path)
    pivot=bpy.data.objects.new('Orientació',None)
    bpy.context.collection.objects.link(pivot)
    for o in objects:
        if o.parent is None and o!=pivot:
            o.parent=pivot
    pivot.rotation_euler.z=angle
    render(name,(0,0,z),scale,148,148)
    if name=='roc':
        parts={o.name:o for o in objects}
        parts['head'].rotation_euler.z=.20
        parts['tail'].rotation_euler.z=-.21
        render('roc-atent',(0,0,z),scale,148,148)
        parts['blinkL'].scale.z=.08
        parts['blinkR'].scale.z=.08
        render('roc-ulls',(0,0,z),scale,148,148)

scene,camera=setup()
objects=load(models/'gla.glb')
pivot=bpy.data.objects.new('Orientació',None)
bpy.context.collection.objects.link(pivot)
for o in objects:
    if o.parent is None and o!=pivot:
        o.parent=pivot
pivot.rotation_euler.z=-.75
render('gla',(0,0,.51),1.68,180,180)
