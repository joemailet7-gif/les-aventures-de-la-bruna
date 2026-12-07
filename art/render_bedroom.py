"""Blender render of Bruna's room. Coordinates match the Three.js orthographic stage."""
import math
import sys
from pathlib import Path
from random import Random
import bpy
from mathutils import Vector

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
rng = Random(41)
scene = bpy.context.scene

def xyz(x, y, z):
    return (x, -z, y)

def mat(name, color, roughness=.68, noise=0, glow=0):
    material = bpy.data.materials.new(name)
    material.diffuse_color = (*color, 1)
    material.use_nodes = True
    nodes = material.node_tree.nodes
    links = material.node_tree.links
    shader = nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*color, 1)
    shader.inputs['Roughness'].default_value = roughness
    if noise:
        tex = nodes.new('ShaderNodeTexNoise')
        tex.inputs['Scale'].default_value = 21 if noise < .08 else 6
        coord = nodes.new('ShaderNodeTexCoord')
        stretch = nodes.new('ShaderNodeVectorMath')
        stretch.operation = 'MULTIPLY'
        stretch.inputs[1].default_value = (3.4,.3,2.0) if noise >= .08 else (2,2,2)
        links.new(coord.outputs['Generated'], stretch.inputs[0])
        links.new(stretch.outputs['Vector'], tex.inputs['Vector'])
        ramp = nodes.new('ShaderNodeValToRGB')
        ramp.color_ramp.elements[0].color = (*(v*.72 for v in color), 1)
        ramp.color_ramp.elements[1].color = (*(min(1,v*1.22) for v in color), 1)
        links.new(tex.outputs['Fac'], ramp.inputs[0])
        links.new(ramp.outputs[0], shader.inputs['Base Color'])
        bump = nodes.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value = noise
        bump.inputs['Distance'].default_value = .068
        links.new(tex.outputs['Fac'], bump.inputs['Height'])
        links.new(bump.outputs[0], shader.inputs['Normal'])
    if glow:
        shader.inputs['Emission Color'].default_value = (*color, 1)
        shader.inputs['Emission Strength'].default_value = glow
    return material

oak=mat('Roure mel',(.46,.224,.078),.49,.14)
wood=mat('Fusta de la cabana',(.102,.046,.017),.48,.12)
cream=mat('Lli cru',(.92,.69,.36),.79,.036)
white=mat('Cotó i calç',(.95,.84,.61),.83,.024)
sage=mat('Verd de bosc',(.036,.30,.132),.67,.05)
wall=mat('Arrebossat d’or',(.78,.43,.14),.83,.038)
pine=mat('Verd de molsa',(.034,.24,.119),.69,.04)
pink=mat('Vellut granat',(.38,.072,.15),.85,.047)
gold=mat('Llautó satinat',(.71,.32,.064),.30)
blue=mat('Blau de tinta',(.025,.21,.38),.73,.036)
amber=mat('Vidre de llum', (1,.53,.175),.48,0,2.6)
aqua=mat('Cel del bosc',(.08,.47,.64),.84,0,.25)
leaf=mat('Faig il·luminat',(.39,.54,.102),.83,0,.13)
fern=mat('Falguera del bosc',(.086,.34,.162),.82,0,.12)
stone=mat('Pedra de riu',(.31,.33,.28),.84,.09)

def box(name,pos,size,material,bevel=.028):
    bpy.ops.mesh.primitive_cube_add(size=1,location=xyz(*pos))
    obj=bpy.context.object
    obj.name=name
    obj.dimensions=(size[0],size[2],size[1])
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    obj.data.materials.append(material)
    if bevel:
        mod=obj.modifiers.new('Vora polida','BEVEL')
        mod.width=bevel
        mod.segments=3
        obj.modifiers.new('Normals','WEIGHTED_NORMAL')
    return obj

def oval(name,pos,size,material):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=14,location=xyz(*pos))
    obj=bpy.context.object
    obj.name=name
    obj.scale=(size[0],size[2],size[1])
    obj.data.materials.append(material)
    for face in obj.data.polygons:
        face.use_smooth=True
    return obj

def cord(name,points,radius,material):
    data=bpy.data.curves.new(name,'CURVE')
    data.dimensions='3D'
    data.bevel_depth=radius
    data.bevel_resolution=2
    spline=data.splines.new('POLY')
    spline.points.add(len(points)-1)
    for p,point in zip(spline.points,points):
        p.co=(*xyz(*point),1)
    obj=bpy.data.objects.new(name,data)
    scene.collection.objects.link(obj)
    data.materials.append(material)
    return obj

def polygon(name,points,material):
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata([xyz(*p) for p in points],[],[list(range(len(points)))])
    obj=bpy.data.objects.new(name,mesh)
    scene.collection.objects.link(obj)
    mesh.materials.append(material)
    return obj

def star(x,y,z,r, material):
    points=[(x+math.sin(a*math.pi/5)*r*(1 if a%2==0 else .42), y+math.cos(a*math.pi/5)*r*(1 if a%2==0 else .42),z) for a in range(10)]
    polygon('Estrella de llautó',points,material)

honey=mat('Taulons de mel',(.62,.33,.132),.53,.12)
dark_oak=mat('Taulons de roure fosc',(.37,.167,.06),.48,.12)
box('Sòcol del diorama',(0,-.235,.20),(6.75,.45,5.45),pine,.09)
box('Cantell de roure',(0,-.053,.20),(6.71,.13,5.40),oak,.039)
for i in range(19):
    x=-3.14+i*.349
    plank=[oak, honey, dark_oak][i%3]
    split=rng.uniform(-1.8,2)
    for lo,hi in [(-2.51,split),(split+.009,2.88)]:
        box('Parquet de roure',(x,-.021,(lo+hi)/2),(.333,.047,hi-lo),plank,.009)
box('Paret llarga',(0,1.66,-2.59),(6.71,3.32,.18),wall,.024)
box('Paret de la porta',(-3.34,1.66,.12),(.18,3.32,5.28),wall,.024)
for y,thickness in [(.087,.17),(.93,.09),(3.26,.10)]:
    box('Motllura del fons',(0,y,-2.46),(6.66,thickness,.098),oak,.018)
    box('Motllura lateral',(-3.22,y,.11),(.096,thickness,5.17),oak,.018)
# Brush-painted leaves on the paneling, beneath the hangable wall area.
accent=mat('Pintura de fulles',(.22,.41,.103),.65)
for i in range(11):
    x=-2.97+i*.574
    z=-2.440
    cord('Branquilló pintat',[(x-.14,.62,z),(x+.12,.72,z)],.011,accent)
    for dx,dy in [(0,.028),(.11,.035),(.06,-.034)]:
        polygon('Fulla pintada',[(x+dx-.07,.67+dy*.4,z+.006),(x+dx-.025,.69+dy,z+.006),(x+dx+.065,.70+dy,z+.006),(x+dx+.013,.67+dy*.5,z+.006)],accent)
for i in range(19):
    box('Arrambador del fons',(-3.14+i*.35,.49,-2.48),(.339,.77,.065),sage,.012)
for i in range(15):
    box('Arrambador lateral',(-3.23,.49,-2.29+i*.35),(.068,.77,.339),sage,.012)
box('Voladís de fusta',(0,3.30,-2.28),(6.71,.14,.61),wood,.026)
box('Voladís lateral',(-3.14,3.30,.34),(.47,.14,4.87),wood,.026)
# Oak framing and painted moulding echo the forest cottage façade.
for x in (-3.16,-1.31,.55,1.93,3.22):
    box('Muntant de roure',(x,2.11,-2.46),(.12,2.30,.10),wood,.024)
for z in (-2.36,-.76,.99,2.67):
    box('Muntant lateral',(-3.215,2.12,z),(.12,2.30,.125),wood,.025)
for x in (-2.97,-1.80,-.86,.23,1.05,1.65,2.15,3.02):
    oval('Clau de llautó',(x,.92,-2.399),(.022,.022,.013),gold)
box('Biga del travesser',(0,3.14,-2.42),(6.69,.15,.19),wood,.024)
box('Biga del travesser lateral',(-3.19,3.14,.12),(.18,.15,5.20),wood,.024)
for x in (-3.16,-1.31,.55,1.93,3.22):
    peg=box('Suport de fusta',(x,3.01,-2.37),(.19,.26,.16),oak,.021)
    peg.rotation_euler.y=.17

# A curved doorway and two raised panels.
doorz=1.96
for i in range(7):
    box('Posts de porta',(-3.13,1.09,doorz-.52+i*.172),(.135,2.16,.171),pine,.028)
for offset in (-.60,.60):
    box('Brancal de la porta',(-3.05,1.12,doorz+offset),(.16,2.25,.14),oak,.039)
arch=[(-3.02,2.14+math.sin(i*math.pi/32)*.46,doorz+math.cos(i*math.pi/32)*.60) for i in range(33)]
polygon('Arc de la porta',[(x+.001,y,z) for x,y,z in arch]+[(-3.019,2.14,doorz-.60)],pine)
cord('Rivet de la porta',arch,.059,oak)
for y in (.58,1.55):
    box('Moldura de porta',(-3.047,y,doorz),(.029,.58,.79),sage,.034)
oval('Pom de llautó',(-2.966,1.14,doorz+.35),(.075,.056,.056),gold)
box('Llindar',(-3.03,.043,doorz),(.53,.086,1.30),oak,.022)
# Window made of inset landscape layers behind the arched frame.
cx=2.60
window=[(cx-.48,1.62,-2.40),(cx+.48,1.62,-2.40),(cx+.48,2.52,-2.40)]
window += [(cx+math.cos(i*math.pi/26)*.48,2.52+math.sin(i*math.pi/26)*.40,-2.40) for i in range(1,27)]
polygon('Cel de la finestra',window,aqua)
oval('Sol a l’horitzó',(2.83,2.49,-2.389),(.104,.104,.009),amber)
for n,material in enumerate([wall,sage,pine]):
    z=-2.38+n*.008
    ridge=[(cx-.47+i*.094,1.92+n*.10+math.sin(i*1.18+n)*.102,z) for i in range(11)]
    polygon('Serralada',[(cx-.47,1.62,z),(cx+.47,1.62,z)]+ridge[::-1],material)
cord('Bastiment corbat',[window[0],window[1],*window[2:],window[0]],.052,white)
box('Travessers de finestra',(cx,2.29,-2.34),(.98,.065,.081),white,.018)
box('Muntant de finestra',(cx,2.25,-2.34),(.065,1.25,.081),white,.018)
box('Ampit amb voladís',(cx,1.60,-2.31),(1.25,.13,.34),oak,.031)

# Miniature faceted treetops and a turquoise stream beyond the glazing.
stream=mat('Rierol de la finestra',(.028,.44,.50),.66,0,.24)
polygon('Rierol',[(2.19,1.68,-2.344),(2.58,1.68,-2.344),(2.85,1.99,-2.344),(2.75,2.03,-2.344)],stream)
for x,y,z,r in [(2.19,2.01,-2.362,.15),(2.35,2.13,-2.363,.21),(3.00,2.03,-2.357,.19),(2.86,2.04,-2.36,.12)]:
    box('Tronc vist per la finestra',(x,y-.13,z),(.026,.24,.008),wood,.002)
    for j in range(3):
        points=[(x-r*(1-j*.19),y+j*.10-.05,z+j*.001),(x+r*(1-j*.19),y+j*.10-.05,z+j*.001),(x,y+j*.10+.19,z+j*.001)]
        polygon('Avet rere el vidre',points,leaf if j%2 else fern)
for i in range(9):
    y=.19+i*.25
    for z in (1.36,2.55):
        box('Pedra tallada del brancal',(-3.22,y,z),(.104,.233,.28),stone,.045)
for i in range(6):
    box('Pedra del llindar',(-3.03,-.005,1.46+i*.19),(.43,.04,.18),stone,.016)

# The four pieces are rendered as transparent layers with the same camera.
shell=set(scene.objects)
furniture={}
def capture(name):
    previous=shell.union(*furniture.values())
    furniture[name]=set(scene.objects)-previous

# Headboard shaped like a small house, stitched quilt and pillows.
bx=-2.38
for x in (bx-.59,bx+.59):
    for z in (-.77,1.19):
        box('Pota del llit',(x,.28,z),(.123,.55,.123),oak,.028)
box('Bastidor del llit',(bx,.37,.19),(1.27,.26,2.09),oak,.057)
front=[(bx-.66,.55,-.83),(bx+.66,.55,-.83),(bx+.66,1.24,-.83),(bx,1.76,-.83),(bx-.66,1.24,-.83)]
obj=polygon('Capçal de caseta',front,sage)
obj.modifiers.new('Gruix de fusta','SOLIDIFY').thickness=.12
cord('Contorn del capçal',front+[front[0]],.043,oak)
star(bx,1.36,-.795,.137,gold)
box('Matalàs cosit',(bx,.57,.19),(1.23,.23,1.98),white,.093)
box('Edredó brodat',(bx,.701,.49),(1.26,.146,1.43),pine,.061)
for i in range(5):
    for j in range(6):
        x=bx-.47+i*.235
        z=.03+j*.208
        oval('Plec de l’edredó',(x,.773,z),(.115,.025,.102),sage if (i+j)%2 else pine)
        if (i+j)%3==0:
            oval('Nu de fil',(x,.795,z),(.024,.009,.024),cream)
box('Manta doblada',(bx,.778,1.00),(1.30,.084,.31),pink,.043)
for i in range(16):
    x=bx-.59+i*.079
    cord('Serrellet de la manta',[(x,.81,1.126),(x+.014,.785,1.184),(x+.010,.739,1.207)],.008,cream)
oval('Coixí de lli',(bx-.20,.755,-.48),(.36,.091,.225),cream)
oval('Coixí de vellut',(bx+.19,.782,-.39),(.25,.10,.18),pink)
for i in range(5):
    oval('Floreta brodada',(bx+.19+math.cos(i*1.256)*.057,.875,-.39+math.sin(i*1.256)*.064),(.024,.009,.025),white)

capture('bed')

# Low cabinet and a writing desk. Keep the two projector surfaces clear.
box('Cos del moble',(-2.46,.48,-1.79),(1.23,.91,.71),sage,.048)
box('Sobre del moble',(-2.45,.963,-1.77),(1.36,.14,.80),oak,.043)
for i in range(3):
    y=.24+i*.235
    box('Calaix amb motllura',(-2.45,y,-1.40),(1.07,.19,.075),pine,.028)
    oval('Tirador',(-2.45,y,-1.346),(.049,.037,.036),gold)
capture('cabinet')

box('Sobre de l’escriptori',(1.64,.78,-1.38),(1.59,.14,.80),oak,.049)
for x in (.96,2.31):
    for z in (-1.70,-1.07):
        box('Pota d’escriptori',(x,.37,z),(.10,.72,.105),pine,.026)
box('Travesser de taula',(1.64,.60,-1.56),(1.39,.18,.29),sage,.023)
for x in (1.20,1.98):
    box('Calaix de taula',(x,.62,-1.143),(.63,.139,.074),sage,.021)
    oval('Tirador de taula',(x,.62,-1.085),(.045,.039,.035),gold)
box('Tamboret',(2.04,.43,-.80),(.54,.13,.49),sage,.058)
for x in (1.86,2.22):
    for z in (-.98,-.62):
        box('Pota del tamboret',(x,.202,z),(.075,.40,.074),oak,.017)
for i in range(4):
    book=box('Quadern',(2.21,.866+i*.044,-1.51),(.34-i*.018,.038,.32),[blue,cream,pink,sage][i],.011)
    book.rotation_euler.z=i*.13
capture('table')

# Braided oval rug and a compass embroidered in wool.
for i in range(32):
    rx=1.30-i*.037
    rz=.84-i*.023
    color=cream if i in (1,2,10,11,28) else pink if 3<=i<=9 else blue if i<3 else sage
    points=[(.22+math.cos(a*math.tau/100)*rx,.018,.99+math.sin(a*math.tau/100)*rz) for a in range(101)]
    cord('Trena de llana',points,.024,color)
for i in range(8):
    angle=i*math.pi/4
    p=[(.22+math.cos(angle+a)*r,.043,.99+math.sin(angle+a)*r) for a,r in [(0,.64),(.34,.14),(math.pi,.06),(-.34,.14)]]
    polygon('Rosa dels vents de la catifa',p,cream if i%2==0 else oak)
for i in range(15):
    x=-.52+i*.111
    z=1.74+math.sin(i*.27)*.092
    cord('Serrell de cotó',[(x,.024,z),(x+.018,.021,z+.11)],.008,cream)
capture('rug')

camera=bpy.data.objects.new('Càmera isomètrica',bpy.data.cameras.new('Càmera isomètrica'))
scene.collection.objects.link(camera)
camera.location=xyz(7.56,7.7,10.48)
camera.rotation_euler=(Vector(xyz(-.24,1.15,-.40))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO'
camera.data.ortho_scale=9.75
scene.camera=camera

def light(name,position,target,power,color,size):
    data=bpy.data.lights.new(name,'AREA')
    data.energy=power
    data.color=color
    data.size=size
    obj=bpy.data.objects.new(name,data)
    scene.collection.objects.link(obj)
    obj.location=xyz(*position)
    obj.rotation_euler=(Vector(xyz(*target))-obj.location).to_track_quat('-Z','Y').to_euler()
    return data

key=light('Llum de mel',(-1.7,7,3),(0,0,0),930,(1,.79,.57),3)
fill=light('Llum de la finestra',(3.6,5,-1),(-1,0,1),565,(.58,.83,1),2.5)
rim=light('Rebot del sostre',(1,5,4),(0,1,-2),440,(1,.72,.52),4.5)
scene.world.use_nodes=True
world=scene.world.node_tree.nodes.get('Background')
world.inputs[0].default_value=(.48,.60,.83,1)
world.inputs[1].default_value=.38
scene.render.engine='CYCLES'
scene.cycles.samples=38
scene.cycles.use_denoising=False
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - High Contrast'
scene.render.film_transparent=True
scene.render.resolution_x=scene.render.resolution_y=1350
scene.render.image_settings.file_format='PNG'

output=Path('/tmp')
movable=set().union(*furniture.values())
interior=set(scene.objects)-movable
for name,objects in furniture.items() if 'shell' not in sys.argv else []:
    for obj in movable:
        obj.hide_render=obj not in objects
    for obj in shell:
        obj.hide_render=True
    scene.cycles.samples=25
    scene.render.filepath=str(output/f'bruna-bedroom-{name}.png')
    bpy.ops.render.render(write_still=True)
for obj in interior:
    obj.hide_render=False
for obj in movable:
    obj.hide_render=True
scene.cycles.samples=38
for state in ('day','night') if 'furniture' not in sys.argv else []:
    if state=='night':
        key.energy=105
        key.color=(.44,.51,1)
        fill.energy=110
        fill.color=(.29,.43,1)
        rim.energy=99
        rim.color=(.71,.42,1)
        world.inputs[1].default_value=.105
    scene.render.filepath=str(output/f'bruna-bedroom-{state}.png')
    bpy.ops.render.render(write_still=True)
