"""Botigueta del parc: model editable Blender i exportació GLB."""
import bpy, math
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[1]
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def mat(name,c,rough=.8,metallic=0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*c,1); m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*c,1); p.inputs['Roughness'].default_value=rough; p.inputs['Metallic'].default_value=metallic
    return m
plaster=mat('Arrebossat mel',(.73,.54,.32)); cream=mat('Vora crema',(.91,.76,.51))
wood=mat('Fusta de noguera',(.32,.15,.06)); woodlight=mat('Fusta clara',(.59,.32,.12))
green=mat('Verd del sostre',(.16,.34,.22)); greenlight=mat('Verd de les teules',(.25,.48,.29))
glass=mat('Vidres càlids',(.91,.58,.22),.3); white=mat('Tendal clar',(.93,.84,.63)); gold=mat('Ferratges',(.80,.52,.16),.35,.4)
leaf=mat('Fulles',(.21,.42,.13)); pink=mat('Flors roses',(.89,.38,.45)); violet=mat('Flors violetes',(.61,.39,.70))
def assign(o,m,name): o.name=name; o.data.materials.append(m); return o
def box(name,p,s,m,bevel=.025):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p); o=bpy.context.object; o.scale=s
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
        mod=o.modifiers.new('Cants','BEVEL'); mod.width=bevel; mod.segments=3
        o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return assign(o,m,name)
def ball(name,p,s,m):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1,location=p); o=bpy.context.object; o.scale=s
    return assign(o,m,name)
def tube(name,points,r,m):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='3D'; c.resolution_u=12; c.bevel_depth=r; c.bevel_resolution=3
    sp=c.splines.new('POLY'); sp.points.add(len(points)-1)
    for p,co in zip(sp.points,points): p.co=(*co,1)
    o=bpy.data.objects.new(name,c); bpy.context.collection.objects.link(o); return assign(o,m,name)

x=5.2; front=-.73; back=1.90
# Volum principal, sòcol de pedra i estructura de fusta.
box('Cos de la botiga',(x,.6,1.1),(3.3,2.6,2.2),plaster,.09)
box('Sòcol de pedra',(x,.6,.17),(3.44,2.72,.3),cream,.055)
for dx in (-1.64,1.64):
    for y in (front,back): box('Biga cantonera',(x+dx,y,1.2),(.17,.17,2.28),woodlight,.035)
for z in (.32,2.18): box('Biga façana',(x,front-.04,z),(3.47,.15,.15),woodlight,.025)

# Teulada de coberta corba, amb teules i costelles de fusta.
verts=[];faces=[];steps=32
for j in range(2):
    y=front-.12+j*(back-front+.24)
    for i in range(steps+1):
        t=-math.pi/2+i*math.pi/steps
        verts.append((x+1.82*math.sin(t),y,2.20+.89*math.cos(t)))
for i in range(steps): faces.append((i,i+1,steps+2+i,steps+1+i))
mesh=bpy.data.meshes.new('Coberta corba'); mesh.from_pydata(verts,[],faces); mesh.update()
roof=bpy.data.objects.new('Coberta corba',mesh); bpy.context.collection.objects.link(roof);assign(roof,greenlight,'Coberta corba')
solid=roof.modifiers.new('Gruix','SOLIDIFY');solid.thickness=.07
for y in (front-.15,back+.15):
    tube('Ribera del sostre',[(x+1.83*math.sin(t),y,2.22+.89*math.cos(t)) for t in [-math.pi/2+i*math.pi/32 for i in range(33)]],.065,green)
for i in range(1,11):
    t=-math.pi/2+i*math.pi/11
    tube('Junta de teula',[(x+1.83*math.sin(t),front-.13,2.23+.89*math.cos(t)),(x+1.83*math.sin(t),back+.13,2.23+.89*math.cos(t))],.018,green)

# Aparadors, quarterons, testos i una porta a l'alçada de la Bruna.
for dx in (-1.08,1.08):
    box('Marc aparador',(x+dx,front-.105,1.28),(.84,.15,1.12),wood,.035)
    box('Vidre',(x+dx,front-.19,1.28),(.68,.035,.95),glass,.025)
    box('Travesser',(x+dx,front-.22,1.28),(.7,.035,.05),cream,.01)
    box('Muntant',(x+dx,front-.22,1.28),(.05,.035,.95),cream,.01)
    box('Ampit',(x+dx,front-.26,.66),(.94,.35,.10),woodlight,.025)
    box('Jardinera',(x+dx,front-.33,.74),(.72,.22,.16),wood,.025)
    for i in range(7):
        xx=x+dx-.29+i*.095
        ball('Fulles de finestra',(xx,front-.34,.86),(.08,.08,.085),leaf)
        ball('Flor',(xx,front-.37,.93+(i%2)*.025),(.055,.055,.05),pink if i%2 else violet)
box('Marc de porta',(x,front-.14,1.05),(.90,.17,1.87),wood,.07)
box('Porta',(x,front-.24,1.04),(.70,.09,1.68),woodlight,.05)
box('Vidre de porta',(x,front-.30,1.38),(.52,.035,.62),glass,.04)
for dx in (-.18,.18): box('Muntant de porta',(x+dx,front-.33,1.38),(.035,.025,.63),cream,.005)
ball('Pom',(x+.24,front-.35,.94),(.055,.035,.055),gold)
box('Esglaó',(x,front-.39,.09),(1.14,.62,.18),cream,.05)
for i in range(10):
    awning=box('Tendal ratllat',(x-1.52+i*.34,front-.40,1.98),(.34,.68,.09),greenlight if i%2 else white,.015)
    awning.rotation_euler.x=.16
for dx in (-1.35,1.35):
    box('Test',(x+dx,front-.48,.25),(.40,.35,.35),woodlight,.06)
    for i in range(7):
        xx=x+dx+math.sin(i*2.4)*.15; y=front-.48+math.cos(i*2.4)*.10
        ball('Arbust',(xx,y,.48+(i%2)*.08),(.12,.11,.12),leaf)
        if i%2==0: ball('Flor del test',(xx,y-.06,.58+(i%2)*.08),(.05,.05,.045),pink)

(root/'art'/'models').mkdir(exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(root/'art'/'models'/'serpent-botiga.blend'))
bpy.ops.export_scene.gltf(filepath=str(root/'public'/'models'/'serpent-botiga.glb'),export_format='GLB')
