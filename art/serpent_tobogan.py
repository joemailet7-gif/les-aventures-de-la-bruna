"""Model editable i exportació del tobogan del parc del Serpent.

Executar des de la carpeta projecte amb Blender en segon pla.
Les coordenades es corresponen amb serpent-terrain.ts (x, -z, alçada).
"""
import bpy, math
from mathutils import Vector
from pathlib import Path

root = Path(__file__).resolve().parents[1]
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

def mat(name, color, rough=.7, metallic=0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Roughness'].default_value=rough; p.inputs['Metallic'].default_value=metallic
    return m
wood=mat('Fusta mel',(.48,.22,.08)); woodlight=mat('Fusta clara',(.72,.40,.16))
green=mat('Serpent verd',(.29,.58,.12)); greenlight=mat('Escates clares',(.57,.76,.22))
orange=mat('Tobogan terracota',(.81,.23,.09),.4); gold=mat('Ribets daurats',(.94,.65,.20),.4)
ivory=mat('Ulls',(.99,.95,.79)); black=mat('Pupil·les',(.075,.065,.04)); pink=mat('Llengua',(.78,.18,.20))
bolt=mat('Cargols',(.35,.28,.16),.32,.5)

def assign(o,m,name):
    o.name=name; o.data.materials.append(m)
    return o
def uv(name,pos,scale,m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=pos)
    o=bpy.context.object; o.scale=scale
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    bpy.ops.object.shade_smooth(); return assign(o,m,name)
def cube(name,pos,scale,m,bevel=.04):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos); o=bpy.context.object
    o.scale=scale; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
        mod=o.modifiers.new('Cants suaus','BEVEL'); mod.width=bevel; mod.segments=3
        o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return assign(o,m,name)
def rod(name,a,b,r,m):
    a,b=Vector(a),Vector(b); direction=b-a
    bpy.ops.mesh.primitive_cylinder_add(vertices=12,radius=r,depth=direction.length,location=(a+b)/2)
    o=bpy.context.object; o.rotation_euler=direction.to_track_quat('Z','Y').to_euler()
    bpy.ops.object.shade_smooth(); return assign(o,m,name)
def pipe(name,points,r,m):
    curve=bpy.data.curves.new(name,'CURVE'); curve.dimensions='3D'; curve.resolution_u=16
    curve.bevel_depth=r; curve.bevel_resolution=3
    spl=curve.splines.new('BEZIER'); spl.bezier_points.add(len(points)-1)
    for p,co in zip(spl.bezier_points,points): p.co=co; p.handle_left_type='AUTO'; p.handle_right_type='AUTO'
    o=bpy.data.objects.new(name,curve); bpy.context.collection.objects.link(o); return assign(o,m,name)

# Torre amb plataforma, baranes i escala, situada dins de la zona de col·lisió existent.
for x in (-5.9,-3.1):
    for y in (.7,2.6):
        if x == -3.1 and y == .7: continue  # El canal necessita l'espai lliure.
        cube('Pilar arrodonit',(x,y,1),(.18,.18,2),wood,.035)
        uv('Tap del pilar',(x,y,2.02),(.13,.13,.09),gold)
for i in range(9):
    cube('Tauló plataforma',(-5.75+i*.31,1.65,1.85),(.29,2.05,.12),woodlight,.025)
for y in (.72,2.55):
    rod('Barana',(-5.9,y,2.42),(-3.1,y,2.42),.055,wood)
    for x in (-5.6,-5.15,-4.7,-4.25,-3.8,-3.35):
        rod('Balaustre',(x,y,1.91),(x,y,2.38),.025,gold)
for i in range(6):
    y=.24+i*.28; h=.22+i*.27
    cube('Esglaó',(-5.45,y,h),(.82,.28,.13),woodlight,.03)
    for x in (-5.76,-5.14): uv('Cargol',(x,y-.13,h+.07),(.025,.016,.025),bolt)
for x in (-5.92,-4.98):
    rod('Lateral escala',(x,.06,.08),(x,1.91,1.9),.065,wood)

# Canal corbat: secció còncava i dues vores contínues.
path=[(-3.35,2.38,1.90),(-3.31,1.74,1.28),(-3.14,1.17,.48),(-2.82,.43,.15)]
verts=[]; faces=[]
for x,y,h in path:
    for dx,dz in [(-.42,.14),(-.31,.035),(0,0),(.31,.035),(.42,.14)]: verts.append((x+dx,y,h+dz))
for row in range(len(path)-1):
    for col in range(4):
        a=row*5+col; faces.append((a,a+1,a+6,a+5))
mesh=bpy.data.meshes.new('Canal corbat'); mesh.from_pydata(verts,[],faces); mesh.update()
slide=bpy.data.objects.new('Canal del tobogan',mesh); bpy.context.collection.objects.link(slide); assign(slide,orange,'Canal del tobogan')
sub=slide.modifiers.new('Suavitzat','SUBSURF'); sub.levels=2
solid=slide.modifiers.new('Gruix del canal','SOLIDIFY'); solid.thickness=.045
for side in (-1,1): pipe('Vora del canal',[(x+side*.42,y,h+.14) for x,y,h in path],.065,gold)

# Cap expressiu i escates de colors a la silueta del serpent.
uv('Cap del serpent',(-3.52,2.48,2.27),(.67,.76,.52),green)
uv('Musell',(-3.52,1.90,2.12),(.53,.39,.25),greenlight)
for x in (-3.80,-3.24):
    uv('Ull del serpent',(x,1.95,2.49),(.19,.15,.20),ivory)
    uv('Pupil·la',(x,1.81,2.49),(.085,.07,.105),black)
    uv('Brillantor',(x-.025,1.75,2.55),(.029,.02,.03),ivory)
    uv('Nariu',(x,1.58,2.18),(.045,.025,.028),green)
pipe('Somriure',[(-3.90,1.65,2.02),(-3.52,1.56,1.98),(-3.14,1.65,2.02)],.018,black)
pipe('Llengua',[(-3.52,1.55,1.98),(-3.52,1.35,1.94),(-3.45,1.23,1.95)],.027,pink)
for i in range(5):
    uv('Escata decorativa',(-3.98+i*.23,2.31,2.67+math.sin(i*.7)*.05),(.09,.12,.045),greenlight)

# Guarda les fonts editables i un GLB amb els modificadors aplicats en exportar.
(root/'art'/'models').mkdir(exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(root/'art'/'models'/'serpent-tobogan.blend'))
bpy.ops.export_scene.gltf(filepath=str(root/'public'/'models'/'serpent-tobogan.glb'),export_format='GLB')
