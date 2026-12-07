"""Render the display case for the orchard shop catalogue."""
from pathlib import Path
import bpy
from mathutils import Vector

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

def surface(name,color,wood=False,metal=0):
    mat=bpy.data.materials.new(name)
    mat.use_nodes=True
    tree=mat.node_tree
    shader=tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=(*color,1)
    shader.inputs['Roughness'].default_value=.49
    shader.inputs['Metallic'].default_value=metal
    if wood:
        coord=tree.nodes.new('ShaderNodeTexCoord')
        scale=tree.nodes.new('ShaderNodeVectorMath')
        scale.operation='MULTIPLY'
        scale.inputs[1].default_value=(.7,24,16)
        grain=tree.nodes.new('ShaderNodeTexNoise')
        grain.inputs['Scale'].default_value=8
        bump=tree.nodes.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value=.24
        bump.inputs['Distance'].default_value=.024
        tree.links.new(coord.outputs['Object'],scale.inputs[0])
        tree.links.new(scale.outputs[0],grain.inputs['Vector'])
        tree.links.new(grain.outputs['Fac'],bump.inputs['Height'])
        tree.links.new(bump.outputs[0],shader.inputs['Normal'])
    return mat

walnut=surface('Noguera',(.29,.124,.059),True)
oak=surface('Roure mel',(.59,.32,.126),True)
felt=surface('Vellut verd',(.060,.145,.101))
brass=surface('Llautó',(.62,.37,.14),False,.48)
def piece(name,at,size,mat,bevel=.045):
    bpy.ops.mesh.primitive_cube_add(size=1,location=at)
    obj=bpy.context.object
    obj.name=name
    obj.dimensions=size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    modifier=obj.modifiers.new('Vores','BEVEL')
    modifier.width=bevel
    modifier.segments=4
    obj.modifiers.new('Normals','WEIGHTED_NORMAL')
    obj.data.materials.append(mat)

piece('Vellut del fons',(0,.36,0),(4.35,.12,4.20),felt,.10)
for x in (-2.04,2.04):
    piece('Columna de roure',(x,.10,0),(.34,.74,4.22),oak)
    piece('Moldura',(x,-.291,0),(.21,.12,3.90),walnut,.028)
    piece('Filet de llautó',(x*.935,-.271,.1),(.028,.032,3.67),brass,.010)
piece('Cornisa',(0,.055,1.99),(4.42,.92,.25),oak,.067)
piece('Travesser alt',(0,-.30,1.79),(4.08,.14,.13),walnut,.024)
piece('Prestatge principal',(0,.01,-1.16),(4.08,.85,.18),oak,.033)
piece('Vora frontal',(0,-.432,-1.21),(4.01,.12,.11),oak,.019)
piece('Davant del calaix',(0,.07,-1.65),(4.09,.64,.80),walnut,.057)
piece('Cèrcol del calaix',(0,-.294,-1.66),(3.49,.055,.46),oak,.07)
piece('Franja del calaix',(0,-.327,-1.66),(3.23,.039,.31),walnut,.041)
for x in (-1.51,1.51):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=18,ring_count=12,radius=.056,location=(x,-.365,-1.65))
    bpy.context.object.scale.y=.5
    bpy.context.object.data.materials.append(brass)

def point(name,pos,target,color,energy,size):
    light=bpy.data.lights.new(name,'AREA')
    light.energy=energy
    light.shape='DISK'
    light.size=size
    light.color=color
    obj=bpy.data.objects.new(name,light)
    bpy.context.collection.objects.link(obj)
    obj.location=pos
    obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()

point('Finestra',(-3,-5,5),(0,0,0),(1,.85,.69),650,5)
point('Llum de mostra',(0,-.66,1.6),(0,.3,.02),(1,.80,.53),37,1.4)
point('Rebot',(3,-3,1),(0,0,0),(.66,.84,1),125,4)
scene=bpy.context.scene
scene.world.use_nodes=True
scene.world.node_tree.nodes['Background'].inputs[1].default_value=.35
bpy.ops.object.camera_add(location=(0,-10,.55))
camera=bpy.context.object
camera.rotation_euler=(Vector((0,0,-.015))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO'
camera.data.ortho_scale=4.42
scene.camera=camera
scene.render.engine='CYCLES'
scene.cycles.samples=75
scene.cycles.use_denoising=False
scene.render.resolution_x=720
scene.render.resolution_y=700
scene.render.resolution_percentage=100
scene.render.filepath='/tmp/bruna-expositor.png'
bpy.ops.render.render(write_still=True)
