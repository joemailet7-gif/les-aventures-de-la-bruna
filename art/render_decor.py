"""Build the game's original display meshes and render the shop previews."""
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

root=Path(__file__).resolve().parents[1]
output=root/'public'
gold=(.53,.29,.09)
navy=(.031,.065,.19)

def material(name,color,rough=.53,metal=0):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    bsdf=m.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value=(*color,1)
    bsdf.inputs['Roughness'].default_value=rough
    bsdf.inputs['Metallic'].default_value=metal
    return m

def finish(obj,mat):
    obj.data.materials.append(mat)
    for face in obj.data.polygons:
        face.use_smooth=True
    return obj

def lathe(name,profile,mat):
    rings=64
    verts=[(r*math.cos(i*math.tau/rings),r*math.sin(i*math.tau/rings),z) for r,z in profile for i in range(rings)]
    faces=[(j*rings+i,j*rings+(i+1)%rings,(j+1)*rings+(i+1)%rings,(j+1)*rings+i) for j in range(len(profile)-1) for i in range(rings)]
    faces.extend([tuple(reversed(range(rings))),tuple((len(profile)-1)*rings+i for i in range(rings))])
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    return finish(obj,mat)

def tubing(name,points,radius,mat):
    curve=bpy.data.curves.new(name,'CURVE')
    curve.dimensions='3D'
    curve.bevel_depth=radius
    curve.bevel_resolution=4
    line=curve.splines.new('POLY')
    line.points.add(len(points)-1)
    for vert,point in zip(line.points,points):
        vert.co=(*point,1)
    obj=bpy.data.objects.new(name,curve)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj

def cloth_material(name,palette):
    size=256
    img=bpy.data.images.new(name,width=size,height=size)
    colors=[]
    for y in range(size):
        for x in range(size):
            col=palette[min(len(palette)-1,int(x/size*len(palette)))]
            grain=.94+.05*math.cos(x*2.3)*math.cos(y*2.1)+.018*math.cos(y*1.7+x*.22)
            colors.extend([c*grain for c in col]+[1])
    img.pixels.foreach_set(colors)
    img.pack()
    mat=material(name,(1,1,1),.70)
    tree=mat.node_tree
    tex=tree.nodes.new('ShaderNodeTexImage')
    tex.image=img
    tree.links.new(tex.outputs['Color'],tree.nodes.get('Principled BSDF').inputs['Base Color'])
    return mat

def cloth_depth(x,z):
    fullness=.034+.052*(1-min(1,abs(x)/.7))
    folds=(.017*math.cos(x*28+z*3)+.012*math.sin(x*18-z*7))*(1-min(1,abs(z)/.66))
    return -fullness-folds

def text_object(name,label,size,position,mat):
    curve=bpy.data.curves.new(name,'FONT')
    curve.body=label
    curve.align_x='CENTER'
    curve.align_y='CENTER'
    curve.size=size
    fontfile=Path('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')
    if fontfile.exists():
        curve.font=bpy.data.fonts.load(str(fontfile),check_existing=True)
    obj=bpy.data.objects.new(name,curve)
    bpy.context.collection.objects.link(obj)
    obj.location=position
    obj.rotation_euler.x=math.pi/2
    obj.data.materials.append(mat)
    return obj

def printed(name,label,size,x,z,mat,offset=.038,front_y=None):
    obj=text_object(name,label,size,(x,0,z),mat)
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active=obj
    bpy.ops.object.convert(target='MESH')
    bm=bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.subdivide_edges(bm,edges=list(bm.edges),cuts=2,use_grid_fill=True)
    for vertex in bm.verts:
        vx,vz=vertex.co.x+x,vertex.co.y+z
        vertex.co.z=-cloth_depth(vx,vz)+offset if front_y is None else -front_y
    bm.to_mesh(obj.data)
    bm.free()

def patch(cx,cz,label,girona,edge,ink):
    outline=[(-.068,.056),(.068,.056),(.068,-.010),(.047,-.052),(0,-.071),(-.047,-.052),(-.068,-.010)]
    material_patch=material('Brodat identificatiu',(.34,.032,.064) if girona else (.038,.07,.20),.77)
    vertices=[(cx+x,-.143,cz+z) for x,z in outline]
    mesh=bpy.data.meshes.new('Insígnia tèxtil')
    mesh.from_pydata(vertices,[],[tuple(range(len(vertices)))])
    mesh.update()
    obj=bpy.data.objects.new('Insígnia ornamental',mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(material_patch)
    tubing('Costura de la insígnia',vertices+[vertices[0]],.005,edge)
    printed('Inicials brodades',label,.038 if girona else .047,cx,cz-.002,ink,front_y=-.149)

def shirt(girona):
    accent=material('Rivet del coll',(.085,.23,.59) if girona else gold,.56)
    thread=material('Costures',(.92,.74,.62) if girona else (.06,.11,.23),.76)
    garnet=(.55,.017,.081)
    red=(.74,.031,.045)
    white=(.94,.91,.85)
    palette=[white,red,white,red,white,red,white,red,white] if girona else [navy,(.06,.17,.47),garnet,navy,garnet,(.07,.16,.45),navy]
    fabric=cloth_material('Polièster teixit',palette)
    # Neckline, raglan shoulders, sleeve hems, underarms and shaped lower hem.
    outline=[(-.12,.44),(-.22,.52),(-.38,.46),(-.57,.33),(-.65,.13),(-.48,.055),(-.38,.16),(-.34,.11),(-.35,-.44),(-.31,-.52),(0,-.55),(.32,-.52),(.35,-.45),(.34,.11),(.38,.16),(.48,.05),(.65,.13),(.57,.33),(.38,.46),(.22,.52),(.12,.44),(.08,.391),(0,.367),(-.08,.391)]
    mesh=bpy.data.meshes.new('Samarreta amb volum')
    mesh.from_pydata([(x,0,z) for x,z in outline],[],[tuple(range(len(outline)))])
    bm=bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.triangulate(bm,faces=list(bm.faces))
    bmesh.ops.subdivide_edges(bm,edges=list(bm.edges),cuts=13,use_grid_fill=True)
    for vert in bm.verts:
        x,_,z=vert.co
        vert.co.y=cloth_depth(x,z)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    uv=mesh.uv_layers.new()
    for loop in mesh.loops:
        x,y,z=mesh.vertices[loop.vertex_index].co
        uv.data[loop.index].uv=((x+.67)/1.34,(z+.58)/1.16)
    obj=bpy.data.objects.new('Teixit amb plecs',mesh)
    bpy.context.collection.objects.link(obj)
    finish(obj,fabric)
    solid=obj.modifiers.new('Gruix de la roba','SOLIDIFY')
    solid.thickness=.033
    solid.offset=0
    tubing('Coll ribetejat',[(x,-.072,z) for x,z in outline[20:]+outline[:2]],.021,accent)
    for sign in (-1,1):
        tubing('Vora de màniga',[(sign*.65,-.03,.13),(sign*.55,-.055,.09),(sign*.48,-.057,.053)],.019,accent)
        tubing('Costura de l’espatlla',[(sign*.205,-.061,.48),(sign*.33,-.086,.36),(sign*.41,-.066,.20)],.0048,thread)
    crest_ink=material('Fil clar',(.89,.78,.55),.71)
    sponsor=material('Serigrafia de pit',(.022,.077,.23) if girona else (.95,.74,.30),.56)
    patch(.207,.268,'GFC' if girona else 'FCB',girona,accent,crest_ink)
    if girona:
        printed('Patrocini tipogràfic Etihad','ETIHAD',.118,0,.055,sponsor)
        printed('Patrocini tipogràfic Airways','A I R W A Y S',.038,0,-.027,sponsor)
    else:
        printed('Patrocini tipogràfic Spotify','Spotify',.120,0,.035,sponsor)
    for k in range(7):
        a=-.30+k*.091
        tubing('Puntada de la vora',[(a,cloth_depth(a,-.49)-.019,-.49),
            (a+.026,cloth_depth(a+.026,-.494)-.019,-.494)],.0014,thread)
    wood=material('Penjador de faig',(.39,.20,.08),.45)
    brass=material('Ganxo de llautó',(.48,.27,.08),.23,.57)
    tubing('Penjador',[(-.399,.075,.436),(0,.075,.581),(.399,.075,.436)],.023,wood)
    tubing('Ganxo',[(.052*math.sin(i*.14),.075,.636-.054*math.cos(i*.14)) for i in range(33)],.012,brass)

def projector():
    ceramic=material('Carcassa blau mitjanit',(.045,.080,.187),.30,.20)
    rubber=material('Peu antilliscant',(.025,.036,.061),.63)
    brass=material('Cèrcol d’òrbita de llautó',(.72,.42,.13),.28,.54)
    pearl=material('Constel·lació d’esmalt',(.78,.59,.34),.36,.25)
    lens=material('Vidre de l’òptica',(.098,.159,.38),.16,.35)
    bsdf=lens.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Emission Color'].default_value=(.12,.22,.78,1)
    bsdf.inputs['Emission Strength'].default_value=.22
    led=material('Indicador turquesa',(.14,.72,.61),.24)
    lathe('Base de càrrega',[(.29,.005),(.331,.024),(.35,.049),(.347,.077),(.307,.112)],rubber)
    lathe('Anell de la base',[(.329,.063),(.347,.071),(.346,.085),(.323,.098)],brass)
    lathe('Carcassa del planetari',[(.28,.075),(.330,.126),(.362,.204),(.353,.277),(.319,.348),(.263,.402),(.190,.431),(.154,.445)],ceramic)
    lathe('Anell focal',[(.149,.430),(.177,.445),(.17,.478),(.136,.492),(.123,.473)],brass)
    lathe('Lent convexa',[(.122,.465),(.114,.488),(.091,.507),(.056,.518),(.004,.522)],lens)
    stars=[(-.205,.245),(-.127,.296),(-.061,.262),(.030,.304),(.108,.272),(.174,.292),(.231,.231)]
    profile=[(.362,.204),(.353,.277),(.319,.348),(.263,.402)]
    def front(x,z):
        radius=.362
        for (r0,z0),(r1,z1) in zip(profile,profile[1:]):
            if z0<=z<=z1:
                radius=r0+(r1-r0)*(z-z0)/(z1-z0)
                break
        return -math.sqrt(max(.001,radius*radius-x*x))-.011
    trail=[]
    for (x0,z0),(x1,z1) in zip(stars,stars[1:]):
        for m in range(9):
            a=m/8
            x,z=x0*(1-a)+x1*a,z0*(1-a)+z1*a
            trail.append((x,front(x,z),z))
    tubing('Dibuix de la constel·lació',trail,.0031,brass)
    for i,(x,z) in enumerate(stars):
        size=.015 if i%3==1 else .009
        y=front(x,z)-.004
        tubing('Punt de llum estel·lar',[(x-size,y,z),(x+size,y,z)],.0038,pearl)
        tubing('Punt de llum estel·lar',[(x,y,z-size),(x,y,z+size)],.0038,pearl)
    for i in range(20):
        t=math.pi*.71+i*.030
        tubing('Reixeta de refrigeració',[(.349*math.sin(t),.349*math.cos(t),.153),(.343*math.sin(t),.343*math.cos(t),.188)],.0048,rubber)
    for x,z in [(-.060,.151),(0,.151),(.060,.151)]:
        y=front(x,z)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,radius=.016,location=(x,y,z))
        button=finish(bpy.context.object,led if x==0 else brass)
        button.scale.y=.36
    text_object('Nom del projector','ASTRA',.054,(0,-.364,.204),pearl)

def area(name,pos,target,energy,size,color):
    light=bpy.data.lights.new(name,'AREA')
    light.energy=energy
    light.shape='DISK'
    light.size=size
    light.color=color
    obj=bpy.data.objects.new(name,light)
    bpy.context.collection.objects.link(obj)
    obj.location=pos
    obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()

for name in ('barca-shirt','girona-shirt','projector'):
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    if name=='projector':projector()
    else:shirt(name=='girona-shirt')
    # Tubing needs a mesh representation in glTF.
    for obj in list(bpy.context.scene.objects):
        if obj.type in ('CURVE','FONT'):
            bpy.ops.object.select_all(action='DESELECT')
            obj.select_set(True)
            bpy.context.view_layer.objects.active=obj
            bpy.ops.object.convert(target='MESH')
    bpy.ops.export_scene.gltf(filepath=str(output/'models'/f'decor-{name}.glb'),export_format='GLB',export_apply=True)
    scene=bpy.context.scene
    target=(0,0,.225) if name=='projector' else (0,0,.04)
    area('Llum de finestra',(-2,-3,4),target,260,3.5,(1,.88,.68))
    area('Contrallum',(2,.6,3),target,150,2,(.71,.81,1))
    bpy.ops.object.camera_add(location=(1.7,-4,2.4) if name=='projector' else (.70,-5,1.34))
    camera=bpy.context.object
    camera.rotation_euler=(Vector(target)-camera.location).to_track_quat('-Z','Y').to_euler()
    camera.data.type='ORTHO'
    camera.data.ortho_scale=1.03 if name=='projector' else 1.56
    scene.camera=camera
    scene.render.engine='CYCLES'
    scene.cycles.samples=40
    scene.cycles.use_denoising=False
    scene.render.film_transparent=True
    scene.render.resolution_x=660
    scene.render.resolution_y=620
    scene.render.resolution_percentage=100
    scene.render.filepath=f'/tmp/bruna-decor-{name}.png'
    bpy.ops.render.render(write_still=True)
