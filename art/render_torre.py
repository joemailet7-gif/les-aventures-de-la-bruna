"""Genera les sis alçades de la torre per al diorama."""
import bpy
import math
import sys
from pathlib import Path
from mathutils import Vector

sys.path.insert(0,str(Path(__file__).resolve().parent))
from genera_models import clear, block, mat, surface

clear()
out=Path(sys.argv[sys.argv.index('--')+1])
out.mkdir(exist_ok=True,parents=True)
paints=[mat(str(i),rgb) for i,rgb in enumerate([
    (.58,.17,.11),(.19,.46,.32),(.83,.53,.18),(.25,.43,.62),(.47,.26,.54),(.63,.22,.18)
])]
camera=bpy.data.objects.new('Càmera',bpy.data.cameras.new('Càmera'))
bpy.context.collection.objects.link(camera)
camera.location=(.8,-8.2,9.6)
camera.rotation_euler=(Vector((0,0,.84))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO';camera.data.ortho_scale=2.34
scene=bpy.context.scene;scene.camera=camera
for name,pos,power,color in [('Llum',(-3,-4,6),680,(1,.85,.69)),('Rebot',(3,2,4),420,(.70,.83,1))]:
    data=bpy.data.lights.new(name,'AREA');data.energy=power;data.color=color;data.size=4
    ob=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(ob)
    ob.location=pos;ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()
scene.render.engine='CYCLES';scene.cycles.samples=24;scene.cycles.use_denoising=False
scene.render.resolution_x=288;scene.render.resolution_y=288
scene.render.film_transparent=True
z=.02
for i,width in enumerate([1.3,1.08,.89,.74,.59,.62]):
    height=.29 if i<5 else .46
    depth=width*.76
    if i<5:
        piece=block('Bloc',(0,0,z+height/2),(width,depth,height),paints[i],.037)
        piece.rotation_euler.z=.10*math.sin(i*2.1)
    else:
        w=width/2;d=depth/2
        surface('Teulada',[(-w,-d,z),(w,-d,z),(0,-d,z+height),(-w,d,z),(w,d,z),(0,d,z+height)],
                [(0,1,2),(5,4,3),(0,3,4,1),(1,4,5,2),(2,5,3,0)],paints[i],bevel=.016)
    z+=height
    scene.render.filepath=str(out/f'torre-{i+1}.png')
    bpy.ops.render.render(write_still=True)
