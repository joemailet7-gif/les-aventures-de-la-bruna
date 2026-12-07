"""Render the orchard shop with Blender: blender -b -t 4 -P art/render_botigueta.py."""
import math
import sys
from pathlib import Path
import bpy
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

def box(name, pos, dimensions, color, bevel=.045):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos)
    obj=bpy.context.object
    obj.name=name
    obj.dimensions=dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.color=(*color,1)
    if bevel:
        mod=obj.modifiers.new('Vores arrodonides','BEVEL')
        mod.width=bevel
        mod.segments=3
        obj.modifiers.new('Normals','WEIGHTED_NORMAL')
    return obj

def sphere(name,pos,scale,color):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,location=pos)
    obj=bpy.context.object
    obj.name=name
    obj.scale=scale
    obj.color=(*color,1)
    for face in obj.data.polygons:
        face.use_smooth=True
    return obj

cream=(.95,.72,.43)
wood=(.48,.24,.105)
dark=(.20,.13,.10)
green=(.11,.42,.35)
gold=(.94,.58,.22)
white=(.98,.91,.74)

for i in range(11):
    box('Tauló del terra',(-3.7+i*.74,-.50,-.08),(.728,6.3,.16),(.57+i%3*.035,.37+i%3*.024,.21),.012)
for i in range(10):
    box('Fusta de la paret',(0,2.55,.27+i*.47),(8.0,.22,.465),(.58+i%3*.023,.37,.235),.013)
box('Sòcol',(0,2.37,.17),(8,.13,.21),wood)
for x in [-3.86,0,3.86]:
    box('Biga',(x,2.36,2.30),(.21,.25,4.60),wood)
# Left side wall and a readable exit back to the orchard.
box('Paret lateral',(-3.96,.63,1.95),(.17,3.54,3.9),(.50,.32,.195),.015)
door_before=set(bpy.context.scene.objects)
box('Llinda de la sortida',(-3.83,-.29,2.56),(.18,1.46,.17),wood,.035)
for yy in (-.99,.41):
    box('Brancal de la sortida',(-3.83,yy,1.27),(.18,.16,2.57),wood,.033)
box('Fulla de la porta',(-3.82,-.29,1.24),(.13,1.22,2.46),(.14,.36,.29),.028)
for i in range(5):
    box('Tauló de la porta',(-3.735,-.77+i*.24,1.23),(.065,.22,2.32),(.15+i*.009,.37,.29),.025)
box('Marc de la finestra de la porta',(-3.68,-.29,1.84),(.09,.69,.58),cream,.054)
box('Vidre de la porta',(-3.625,-.29,1.84),(.035,.53,.43),(.60,.80,.46),.028)
box('Travesser de la finestra',(-3.60,-.29,1.84),(.038,.55,.046),cream,.012)
box('Muntant de la finestra',(-3.60,-.29,1.84),(.038,.047,.46),cream,.012)
sphere('Pom de la porta',(-3.63,-.76,1.17),(.075,.067,.068),gold)
box('Llindar',(-3.69,-.29,.065),(.52,1.41,.13),cream,.025)
for part in set(bpy.context.scene.objects)-door_before:
    part.location.y+=.62
box('Taulell',(-1.96,1.02,.52),(2.65,.90,1.04),wood)
box('Sobre del taulell',(-1.96,1.02,1.06),(2.8,1.01,.15),cream)
for i in range(7):
    box('Front del taulell',(-3.03+i*.355,.55,.53),(.318,.07,.81),(.61,.35,.18))
box('Prestatgeria',(-2.15,2.28,2.44),(2.6,.17,1.63),wood)
for z in (1.71,2.28,2.85,3.23):
    box('Prestatge',(-2.15,2.06,z),(2.7,.53,.12),cream)
for x in (-3.36,-.94):
    box('Muntant del prestatge',(x,2.02,2.46),(.14,.55,1.63),wood)
# Bedroom accessories on the display and the shelves.
products={}
def mark():
    return set(bpy.context.scene.objects)

def product(name,before):
    products[name]=mark()-before

sage=(.46,.61,.38)
rose=(.82,.33,.41)
linen=(.96,.79,.59)
brass=(.79,.48,.18)

def cylinder(name,pos,radius,depth,color,radius_top=None):
    bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=radius,radius2=radius if radius_top is None else radius_top,depth=depth,location=pos)
    obj=bpy.context.object
    obj.name=name
    obj.color=(*color,1)
    bevel=obj.modifiers.new('Vores','BEVEL')
    bevel.width=.018
    bevel.segments=3
    obj.modifiers.new('Normals','WEIGHTED_NORMAL')
    return obj

def cord(name,points,radius,color):
    curve=bpy.data.curves.new(name,'CURVE')
    curve.dimensions='3D'
    curve.bevel_depth=radius
    spline=curve.splines.new('POLY')
    spline.points.add(len(points)-1)
    for vert,point in zip(spline.points,points):
        vert.co=(*point,1)
    obj=bpy.data.objects.new(name,curve)
    bpy.context.collection.objects.link(obj)
    obj.color=(*color,1)
    return obj

def cushion(name,pos,width,color,angle=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=20,location=pos)
    obj=bpy.context.object
    obj.name=name
    obj.color=(*color,1)
    for vert in obj.data.vertices:
        v=vert.co
        v.x=math.copysign(abs(v.x)**.59,v.x)*width
        v.y*=.20
        v.z=math.copysign(abs(v.z)**.68,v.z)*.255
    for face in obj.data.polygons:
        face.use_smooth=True
    obj.rotation_euler.y=angle
    x,y,z=pos
    points=[]
    for i in range(65):
        t=i*math.tau/64
        a=math.copysign(abs(math.cos(t))**.60,math.cos(t))*width*.91
        b=math.copysign(abs(math.sin(t))**.68,math.sin(t))*.232
        points.append((x+a*math.cos(angle)+b*math.sin(angle),y-.060,z-a*math.sin(angle)+b*math.cos(angle)))
    cord('Rivet de lli del coixí',points,.016,linen)

def flower(x,y,z,size):
    for i in range(5):
        t=i*math.tau/5
        sphere('Pètal brodat',(x+math.cos(t)*size*.62,y,z+math.sin(t)*size*.62),(size*.37,.015,size*.37),linen)
    sphere('Centre brodat',(x,y-.014,z),(size*.28,.014,size*.28),gold)

def picture(name,x,z,w,h,color):
    box('Marc '+name,(x,1.79,z),(w,.11,h),wood,.025)
    box('Paper '+name,(x,1.724,z),(w-.10,.026,h-.10),linen,.014)
    sphere('Sol del dibuix',(x+.13,1.70,z+.11),(.095,.014,.095),gold)
    for dx,dz in [(-.10,-.04),(.09,-.10)]:
        mountain=box('Muntanya del dibuix',(x+dx,1.698,z+dz),(.22,.020,.22),color,.014)
        mountain.rotation_euler.y=math.pi/4

before=mark()
# Netflix Animation’s promotional artwork, printed on the inner face of the frame.
poster_path=Path(__file__).resolve().parent/'textures'/'kpop-demon-hunters.jpg'
px,py,pz=-2.93,1.686,2.56
poster_width=.685
poster_height=poster_width*1067/720
box('Marc del pòster',(px,py+.07,pz),(poster_width+.115,.10,poster_height+.115),(.22,.095,.37),.032)
box('Filet del pòster',(px,py+.01,pz),(poster_width+.035,.018,poster_height+.035),gold,.008)
mesh=bpy.data.meshes.new('Paper del pòster')
w,h=poster_width/2,poster_height/2
mesh.from_pydata([(-w,0,-h),(w,0,-h),(w,0,h),(-w,0,h)],[],[(0,1,2,3)])
mesh.update()
uv=mesh.uv_layers.new(name='Imatge')
for corner,point in zip(uv.data,[(0,0),(1,0),(1,1),(0,1)]):
    corner.uv=point
poster=bpy.data.objects.new('Imatge del pòster',mesh)
bpy.context.collection.objects.link(poster)
poster.location=(px,py-.009,pz)
product('quadre',before)
picture('del jardí',-1.94,3.07,.65,.39,rose)
cushion('Coixí daurat',(-2.01,1.96,1.96),.42,gold,.15)
cushion('Coixí verd',(-1.42,2.00,1.95),.34,sage,-.20)
for i,col in enumerate((rose,sage,linen)):
    box('Manta plegada',(-1.42,2.01,2.38+i*.069),(.50,.37,.062),col,.034)

before=mark()
cushion('Coixí de flors',(-2.54,.76,1.40),.58,rose,-.06)
for dx,dz in ((-.31,-.05),(0,.04),(.30,-.055)):
    flower(-2.54+dx,.568,1.40+dz,.098)
product('coixi',before)
box('Estora sota els objectes',(-2.05,.97,1.145),(2.43,.76,.027),(.16,.37,.43),.02)
for xx in (-3.17,-.93):
    box('Vora teixida del taulell',(xx,.97,1.162),(.035,.71,.014),gold,.006)
for i in range(8):
    box('Serrell de l’estora',(-3.08+i*.292,.574,1.147),(.055,.10,.018),linen,.005)

# A small glowing house sits in the display beside the lamp.
before=mark()
box('Caseta de llum',(-1.91,.89,1.31),(.36,.31,.34),sage,.032)
for side in (-1,1):
    roof=box('Teulada de la caseta',(-1.91+side*.108,.89,1.53),(.31,.38,.064),rose,.018)
    roof.rotation_euler.y=side*math.pi/5
box('Porta de la caseta',(-1.91,.728,1.235),(.10,.021,.157),wood,.013)
box('Finestra amb llum',(-1.91,.727,1.37),(.115,.028,.091),gold,.018)

product('caseta',before)
before=mark()
cylinder('Peu de la làmpada',(-1.20,.87,1.17),.22,.08,brass)
cylinder('Tija de la làmpada',(-1.20,.87,1.44),.038,.50,brass)
cylinder('Pantalla de lli',(-1.20,.87,1.81),.30,.38,linen,.17)
cylinder('Vora de la pantalla',(-1.20,.87,1.62),.302,.024,brass)
sphere('Remat de la làmpada',(-1.20,.87,2.02),(.048,.048,.052),brass)
product('lampada',before)
box('Marc del catàleg',(-1.96,.475,.64),(1.59,.08,.45),brass,.040)
box('Placa encastada',(-1.96,.426,.64),(1.43,.035,.31),(.09,.23,.21),.021)

def engraved(text,pos,size):
    bpy.ops.object.text_add(location=pos,rotation=(math.pi/2,0,0))
    obj=bpy.context.object
    obj.name=text
    obj.data.body=text
    obj.data.align_x='CENTER'
    obj.data.align_y='CENTER'
    obj.data.size=size
    obj.data.extrude=.0014
    obj.color=(*linen,1)

engraved('CATÀLEG',(-1.96,.406,.64),.215)
for xx in (-2.64,-1.28):
    sphere('Rebló del taulell',(xx,.419,.64),(.038,.021,.038),brass)

for k in range(9):
    xx=-3.42+k*.31
    zz=3.18-.19*math.sin(k*math.pi/8)
    sphere('Garlanda de boles',(xx,1.72,zz),(.052,.038,.054),[linen,rose,gold,sage][k%4])
cord('Fil de la garlanda',[(-3.42+k*.0775,1.755,3.18-.19*math.sin(k*math.pi/32)) for k in range(33)],.012,linen)

# Warm fairy lights along the right wall tie the arcade corner into the display.
for i in range(8):
    xx=.18+i*.47
    zz=3.39-.28*math.sin(i*math.pi/7)
    sphere('Bombeta de la garlanda',(xx,2.24,zz-.055),(.052,.038,.065),gold)
cord('Cable de les llums',[(.18+i*.1175,2.28,3.39-.28*math.sin(i*math.pi/28)) for i in range(29)],.012,wood)

# A cabinet with a recessed screen, a distinct control deck and a front coin slot.
x=1.43
box('Base de la recreativa',(x,.60,.11),(1.90,1.31,.22),dark,.08)
box('Cos de la recreativa',(x,.62,.76),(1.76,1.20,1.32),green,.12)
box('Marc de la pantalla',(x,.80,2.01),(1.76,1.04,1.52),green,.12)
box('Marc interior',(x,.238,2.01),(1.55,.13,.94),cream,.085)
box('Pantalla',(x,.150,2.01),(1.38,.065,.77),(.10,.24,.20),.085)
for row in range(3):
    for col in range(3):
        xx=x-.42+col*.42
        zz=2.25-row*.24
        box('Casella lluminosa',(xx,.103,zz),(.36,.03,.20),(.24,.54,.39),.025)
        if (row+col)%3!=1:
            sphere('Fitxa de verdura',(xx,.074,zz),(.073,.036,.066),[gold,(.91,.39,.22),(.77,.84,.22)][(row*2+col)%3])
for xx in (x-.79,x+.79):
    box('Perfil metàl·lic de la recreativa',(xx,.222,2.07),(.064,.076,1.27),brass,.026)
for i in range(6):
    box('Reixeta de l’altaveu',(x+.39+i*.056,.091,2.47),(.033,.023,.087),dark,.012)
box('Reflex del monitor',(x-.53,.069,2.27),(.10,.017,.24),(.53,.73,.61),.025)
box('Marquesina',(x,.14,2.66),(1.58,.14,.38),gold,.07)
engraved('RECREATIVA',(x,.061,2.66),.192)
for xx in (x-.66,x+.66):
    sphere('Rebló de la marquesina',(xx,.061,2.66),(.043,.019,.043),dark)
box('Tauler dels comandaments',(x,.23,1.43),(1.82,1.05,.21),cream,.10)
box('Palanca',(x-.52,-.025,1.62),(.094,.093,.26),dark)
sphere('Bola de la palanca',(x-.52,-.025,1.77),(.13,.13,.13),(.86,.27,.19))
for i,col in enumerate([gold,(.76,.36,.25),green]):
    sphere('Botó de joc',(x+.11+.21*i,-.02,1.55),(.093,.088,.044),col)
box('Placa de la moneda',(x,.005,.88),(.36,.10,.24),gold)
box('Ranura de la moneda',(x,-.060,.88),(.21,.045,.041),dark,.01)
for side in (-1,1):
    xx=x+side*.54
    sphere('Galtes del conill',(xx,-.018,.54),(.17,.066,.15),white)
    for ex in (-.065,.065):
        sphere('Orella del conill',(xx+ex,-.018,.72),(.043,.050,.14),white)
        sphere('Ull del conill',(xx+ex,-.08,.56),(.020,.02,.024),dark)
    sphere('Nas del conill',(xx,-.09,.50),(.03,.02,.022),(.79,.40,.31))
box('Porta de manteniment',(x+.03,-.006,.29),(.59,.074,.21),(.12,.31,.25),.024)
for xx in (x-.21,x+.28):
    sphere('Cargol de la porta',(xx,-.05,.28),(.024,.019,.024),brass)
box('Catifa',(1.25,-.93,.016),(2.74,1.73,.037),(.70,.34,.23),.028)
for xx in (.02,2.49):
    box('Vora de la catifa',(xx,-.93,.04),(.07,1.60,.017),gold,.006)

scene=bpy.context.scene
bpy.ops.object.camera_add(location=(3.15,-9.6,6.0))
camera=bpy.context.object
camera.rotation_euler=(Vector((-.10,.51,1.41))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO'
camera.data.ortho_scale=7.85
scene.camera=camera
scene.render.engine='CYCLES'
scene.cycles.samples=85
scene.cycles.adaptive_threshold=.024
scene.cycles.use_denoising=False
scene.world.use_nodes=True
scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.36,.44,.55,1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value=.35

def area(name,pos,target,energy,size,color):
    data=bpy.data.lights.new(name,'AREA')
    data.energy=energy
    data.shape='DISK'
    data.size=size
    data.color=color
    obj=bpy.data.objects.new(name,data)
    scene.collection.objects.link(obj)
    obj.location=pos
    obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()

area('Llum de l’aparador',(-4,-3,6),(-1.8,1.2,1.2),540,4.4,(1,.83,.67))
area('Rebot fred',(4,-1,4),(1.3,.5,1.4),265,4,(.66,.83,1))
area('Llum de sostre',(-1.6,1.5,4.3),(-2,.7,1.1),155,2.2,(1,.83,.64))

materials={}
for obj in scene.objects:
    if obj.type not in ('MESH','CURVE','FONT'):
        continue
    color=tuple(round(c,3) for c in obj.color)
    timber=any(obj.name.startswith(s) for s in ('Tauló','Fusta','Biga','Front','Prestatg','Muntant','Sòcol'))
    fabric=any(obj.name.startswith(s) for s in ('Coixí','Manta','Estora','Catifa','Pantalla de lli'))
    glows=obj.name.startswith(('Bombeta','Finestra amb llum'))
    key=(color,timber,fabric,glows)
    if key not in materials:
        mat=bpy.data.materials.new(obj.name)
        mat.use_nodes=True
        tree=mat.node_tree
        shader=tree.nodes.get('Principled BSDF')
        shader.inputs['Base Color'].default_value=color
        shader.inputs['Roughness'].default_value=.72 if fabric or timber else .39
        if glows:
            shader.inputs['Emission Color'].default_value=(1,.48,.12,1)
            shader.inputs['Emission Strength'].default_value=.42
        if timber or fabric:
            coords=tree.nodes.new('ShaderNodeTexCoord')
            multiply=tree.nodes.new('ShaderNodeVectorMath')
            multiply.operation='MULTIPLY'
            multiply.inputs[1].default_value=(1,11,16) if timber else (5,5,5)
            texture=tree.nodes.new('ShaderNodeTexNoise')
            texture.inputs['Scale'].default_value=7 if timber else 26
            bump=tree.nodes.new('ShaderNodeBump')
            bump.inputs['Strength'].default_value=.17 if timber else .14
            bump.inputs['Distance'].default_value=.030 if timber else .016
            tree.links.new(coords.outputs['Object'],multiply.inputs[0])
            tree.links.new(multiply.outputs[0],texture.inputs['Vector'])
            tree.links.new(texture.outputs['Fac'],bump.inputs['Height'])
            tree.links.new(bump.outputs[0],shader.inputs['Normal'])
        materials[key]=mat
    obj.data.materials.append(materials[key])

poster_material=bpy.data.materials.new('Pòster KPop Demon Hunters')
poster_material.use_nodes=True
nodes=poster_material.node_tree.nodes
photo=nodes.new('ShaderNodeTexImage')
photo.image=bpy.data.images.load(str(poster_path))
shader=nodes.get('Principled BSDF')
shader.inputs['Roughness'].default_value=.56
shader.inputs['Emission Strength'].default_value=.24
poster_material.node_tree.links.new(photo.outputs['Color'],shader.inputs['Base Color'])
poster_material.node_tree.links.new(photo.outputs['Color'],shader.inputs['Emission Color'])
poster.data.materials.clear()
poster.data.materials.append(poster_material)

# Display samples of the actual purchasable meshes in the shop.
def display_model(name,position,scale):
    old=set(scene.objects)
    path=Path(__file__).resolve().parents[1]/'public'/'models'/('decor-'+name+'.glb')
    bpy.ops.import_scene.gltf(filepath=str(path))
    assembled=set(scene.objects)-old
    for obj in assembled:
        if obj.parent in assembled:
            continue
        obj.location=obj.location*scale+Vector(position)
        obj.scale*=scale
    return assembled

display_model('barca-shirt',(-1.48,1.52,2.87),.43)
display_model('girona-shirt',(-.80,1.52,2.87),.43)
display_model('projector',(-1.96,1.98,2.32),.59)

scene.render.resolution_x=1050
scene.render.resolution_y=822
scene.render.resolution_percentage=100
scene.render.filepath='/tmp/bruna-botigueta.png'
bpy.context.view_layer.update()
for name,point in [('Catàleg',(-1.96,.415,.64)),('Recreativa',(x,.046,2.66)),('Ranura',(x,-.060,.88)),('Sortida',(-3.615,.33,1.20)),('Llindar',(-3.43,.33,0))]:
    projected=world_to_camera_view(scene,camera,Vector(point))
    print(name,round(projected.x*1050),round((1-projected.y)*822)-76)
bpy.ops.render.render(write_still=True)
if '--nomes-interior' in sys.argv:sys.exit(0)

# Render each catalogue article by itself with the same materials as the shop.
scene.render.film_transparent=True
scene.render.resolution_x=500
scene.render.resolution_y=390
scene.cycles.samples=48
decor=[obj for obj in scene.objects if obj.type in ('MESH','CURVE','FONT')]
for name,items in products.items():
    for obj in decor:
        obj.hide_render=obj not in items
    bounds=[obj.matrix_world@Vector(corner) for obj in items for corner in obj.bound_box]
    minimum=Vector(tuple(min(v[i] for v in bounds) for i in range(3)))
    maximum=Vector(tuple(max(v[i] for v in bounds) for i in range(3)))
    center=(minimum+maximum)/2
    camera.location=center+Vector((.9,-4.5,2.0))
    camera.rotation_euler=(center-camera.location).to_track_quat('-Z','Y').to_euler()
    camera.data.ortho_scale=max(maximum.x-minimum.x,(maximum.z-minimum.z)*1.29)*1.35
    scene.render.filepath='/tmp/bruna-cataleg-'+name+'.png'
    bpy.ops.render.render(write_still=True)
