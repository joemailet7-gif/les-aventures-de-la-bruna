"""Modelatge original de la Bruna, en Roc i la cabana.
Execució: blender -b -t 2 -P art/genera_models.py
"""
import bpy
import math
import random
from mathutils import Vector
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / 'public' / 'models'
OUT.mkdir(exist_ok=True, parents=True)

def clear():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)

def mat(name, rgb, rough=.7):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, 1)
    m.use_nodes = True
    bs = m.node_tree.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value = (*rgb, 1)
    bs.inputs['Roughness'].default_value = rough
    return m

def finish(obj, material, parent=None):
    obj.data.materials.append(material)
    if parent:
        obj.parent = parent
    return obj

def ell(name, pos, scale, material, parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, location=pos)
    o = bpy.context.object
    o.name = name
    o.scale = scale
    for face in o.data.polygons:
        face.use_smooth = True
    return finish(o, material, parent)

def block(name, pos, dims, material, edge=.04, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos)
    o = bpy.context.object
    o.name = name
    o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    mod = o.modifiers.new('Caires arrodonits', 'BEVEL')
    mod.width = edge
    mod.segments = 2
    o.modifiers.new('Normals ponderades', 'WEIGHTED_NORMAL')
    return finish(o, material, parent)

def tube(name, coords, radius, material, parent=None):
    c = bpy.data.curves.new(name, 'CURVE')
    c.dimensions = '3D'
    c.resolution_u = 10
    c.bevel_depth = radius
    c.bevel_resolution = 2
    spline = c.splines.new('BEZIER')
    spline.bezier_points.add(len(coords)-1)
    for p, xyz in zip(spline.bezier_points, coords):
        p.co = xyz
        p.handle_left_type = p.handle_right_type = 'AUTO'
    o = bpy.data.objects.new(name,c)
    bpy.context.collection.objects.link(o)
    o.parent = parent
    c.materials.append(material)
    return o

def pivot(name, pos):
    o = bpy.data.objects.new(name,None)
    bpy.context.collection.objects.link(o)
    o.location=pos
    return o

def surface(name, verts, faces, material, thickness=0, bevel=0):
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    o=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(o)
    if thickness:
        mod=o.modifiers.new('Gruix','SOLIDIFY')
        mod.thickness=thickness
    if bevel:
        mod=o.modifiers.new('Caires','BEVEL')
        mod.width=bevel
        mod.segments=2
    return finish(o,material)

def export(name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in list(bpy.context.scene.objects):
        if o.type == 'CURVE':
            bpy.context.view_layer.objects.active=o
            o.select_set(True)
            bpy.ops.object.convert(target='MESH')
            o.select_set(False)
    bpy.ops.export_scene.gltf(filepath=str(OUT / (name+'.glb')), export_format='GLB', export_apply=True)

def bruna():
    clear()
    skin=mat('Préssec',(.87,.48,.28))
    hair=mat('Ros castany suau',(.38,.225,.115))
    strand=mat('Reflex mel',(.48,.31,.17))
    teal=mat('Jaqueta verd maragda',(.045,.39,.31))
    cuff=mat('Vora maragda',(.02,.20,.16))
    cream=mat('Lli',(.90,.68,.43))
    boots=mat('Cuir torrat',(.21,.092,.053))
    plum=mat('Pantalons pruna',(.18,.13,.24))
    gold=mat('Llautó',(.94,.58,.12),.42)
    coral=mat('Mocador',(.75,.15,.10))
    eye=mat('Ulls',(.032,.024,.027),.34)
    white=mat('Reflex blanc',(1,.98,.86))
    blush=mat('Galtes',(.91,.29,.22))
    # El frontal mira cap a -Y de Blender (+Z a glTF).
    ell('Abric',(0,0,.79),(.32,.215,.36),teal)
    ell('Vora de l’abric',(0,0,.53),(.31,.215,.11),cuff)
    ell('Motxilla',(0,.207,.82),(.235,.16,.27),boots)
    ell('Solapa de la motxilla',(0,.315,.89),(.21,.064,.145),cream)
    for sign, side in [(-1,'L'),(1,'R')]:
        tube('Tirant '+side,[(sign*.15,.12,1.05),(sign*.17,-.16,.98),(sign*.15,-.21,.71)],.027,cream)
        arm=pivot('arm'+side,(sign*.292,0,.97))
        sleeve=ell('Màniga',(sign*.058,0,-.15),(.102,.11,.21),teal,arm)
        sleeve.rotation_euler.y=-sign*.21
        ell('Punys',(sign*.086,-.006,-.278),(.083,.09,.07),cuff,arm)
        ell('Mà',(sign*.088,-.025,-.345),(.076,.077,.089),skin,arm)
        leg=pivot('leg'+side,(sign*.142,0,.56))
        ell('Cama',(0,0,-.166),(.111,.115,.214),plum,leg)
        ell('Bota',(0,-.048,-.414),(.116,.168,.13),boots,leg)
        ell('sole'+side,(0,-.055,-.493),(.118,.173,.053),cuff,leg)
        ell('Sivella',(0,-.179,-.385),(.052,.02,.031),gold,leg)
    ell('Bufanda',(0,0,1.08),(.231,.177,.093),coral)
    flap=ell('Caient de la bufanda',(.08,-.187,.983),(.078,.031,.157),coral)
    flap.rotation_euler.y=-.27
    for z in [.64,.77,.88]:
        ell('Botó',(0,-.211,z),(.027,.017,.027),gold)
    head=pivot('head',(0,0,1.11))
    ell('Cara',(0,-.019,.252),(.304,.248,.315),skin,head)
    ell('Cabell',(0,.064,.351),(.322,.247,.306),hair,head)
    ell('Cabell llis darrere',(0,.145,.105),(.297,.135,.32),hair,head)
    for i in range(5):
        fringe=ell('Serrell',(-.218+i*.085,-.164,.493-abs(i-1)*.014),(.093,.08,.13),hair,head)
        fringe.rotation_euler.y=-.48
    for s in [-1,1]:
        ell('Orella',(s*.297,-.014,.245),(.057,.057,.072),skin,head)
        blink=pivot('blink'+('L' if s<0 else 'R'),(s*.107,-.238,.285))
        blink.parent=head
        ell('Ull',(0,0,0),(.044,.031,.058),eye,blink)
        ell('Reflex',(-.011,-.028,.018),(.014,.009,.018),white,blink)
        ell('Galtes',(s*.167,-.219,.191),(.054,.016,.027),blush,head)
        tube('Celles',[(s*.063,-.238,.373),(s*.107,-.245,.389),(s*.152,-.231,.373)],.012,hair,head)
        lock=ell('Cabell llis lateral',(s*.254,.075,.115),(.076,.107,.265),hair,head)
        lock.rotation_euler.y=s*.06
    ell('Nas',(0,-.256,.224),(.044,.034,.041),skin,head)
    tube('Somriure',[(-.058,-.246,.159),(0,-.26,.139),(.059,-.246,.159)],.01,hair,head)
    ell('Passador',(.19,-.194,.501),(.056,.021,.028),gold,head)
    export('bruna')

def fox():
    clear()
    rust=mat('Pèl ataronjat',(.78,.22,.052))
    gold=mat('Reflex de pèl',(.98,.40,.088))
    white=mat('Pèl clar',(.96,.78,.55))
    dark=mat('Potes i ulls',(.089,.035,.033))
    pink=mat('Interior orella',(.59,.16,.13))
    scarf=mat('Bufanda de molsa',(.10,.38,.25))
    ell('Cos',(0,.08,.38),(.29,.37,.36),rust)
    ell('Pit',(0,-.157,.44),(.191,.16,.266),white)
    for s in [-1,1]:
        ell('Potes de darrere',(s*.227,.128,.163),(.136,.24,.159),gold)
        ell('Potes de davant',(s*.124,-.213,.127),(.077,.137,.108),dark)
    tail=pivot('tail',(.22,.21,.26))
    a=ell('Cua',(.216,.127,.117),(.34,.168,.157),rust,tail)
    a.rotation_euler.y=-.43
    a=ell('Punta de la cua',(.455,.115,.238),(.155,.136,.124),white,tail)
    a.rotation_euler.y=-.49
    head=pivot('head',(0,-.11,.65))
    ell('Cap',(0,0,.098),(.31,.245,.245),gold,head)
    for s in [-1,1]:
        ell('Galtes',(s*.146,-.114,.025),(.19,.167,.121),white,head)
        ear=ell('Orella',(s*.194,.012,.282),(.106,.078,.198),rust,head)
        ear.rotation_euler.y=s*.34
        inner=ell('Orella interior',(s*.205,-.054,.297),(.063,.024,.131),pink,head)
        inner.rotation_euler.y=s*.34
        blink=pivot('blink'+('L' if s<0 else 'R'),(s*.119,-.225,.121))
        blink.parent=head
        ell('Ull',(0,0,0),(.034,.022,.044),dark,blink)
        ell('Reflex',(-.01,-.02,.012),(.012,.009,.013),white,blink)
    ell('Morro',(0,-.223,.012),(.111,.128,.083),white,head)
    ell('Nas',(0,-.325,.044),(.058,.038,.039),dark,head)
    ell('Bufanda',(0,-.079,.584),(.226,.215,.071),scarf)
    ell('Nus',(.117,-.264,.546),(.08,.065,.086),scarf)
    export('roc')

def cottage():
    clear()
    random.seed(21)
    plaster=mat('Arrebossat de mel',(.72,.46,.23))
    wood=mat('Bigues de castanyer',(.20,.09,.052))
    dark=mat('Fusta a l’ombra',(.10,.06,.047))
    stone=[mat('Pedra '+str(i),c) for i,c in enumerate([(.34,.32,.30),(.44,.40,.34),(.48,.46,.39)])]
    roofs=[mat('Teula '+str(i),c) for i,c in enumerate([(.29,.12,.19),(.38,.17,.26),(.25,.105,.18),(.45,.21,.28),(.33,.16,.24)])]
    glow=mat('Vidre amb llum',(.94,.54,.15),.34)
    glow.node_tree.nodes.get('Principled BSDF').inputs['Emission Color'].default_value=(1,.38,.07,1)
    glow.node_tree.nodes.get('Principled BSDF').inputs['Emission Strength'].default_value=.5
    door=mat('Porta verda',(.11,.31,.22))
    brass=mat('Llautó',(.8,.48,.12),.35)
    block('Planta',(0,0,.18),(2.59,1.91,.36),stone[1],.13)
    block('Façana',(0,0,.92),(2.42,1.75,1.53),plaster,.10)
    for y in [-.88,.88]:
        surface('Frontó',[(-1.22,y,1.57),(0,y,2.85),(1.22,y,1.57)],[(0,1,2)],plaster,.08)
        for s in [-1,1]:
            block('Biga de cantonada',(s*1.145,y,.94),(.14,.12,1.53),wood)
        block('Biga horitzontal',(0,y,1.65),(2.47,.13,.14),wood)
        block('Biga central',(0,y,2.14),(.115,.115,.92),wood)
    def roof_z(x):
        return 2.92-1.32*abs(x)/1.49 + .08*(abs(x)/1.49)**5
    for sign in [-1,1]:
        for i in range(7):
            for j in range(10):
                x1=i*.213
                x2=x1+.265
                y=-1.185+j*.239 + (.024 if i%2 else 0)
                verts=[(sign*x1,y,roof_z(x1)-.01*i),(sign*x2,y,roof_z(x2)-.01*i),
                       (sign*x2,y+.252,roof_z(x2)-.01*i),(sign*x1,y+.252,roof_z(x1)-.01*i)]
                surface('Teula',verts,[(0,1,2,3)] if sign==1 else [(3,2,1,0)],random.choice(roofs),.077,.018)
        for y in [-1.17,1.19]:
            tube('Ràfec',[(0,y,2.91),(sign*.52,y,2.44),(sign*1.04,y,1.95),(sign*1.56,y,1.57)],.075,wood)
    tube('Carena',[(0,-1.23,2.93),(0,0,2.98),(0,1.25,2.93)],.10,roofs[1])
    block('Xemeneia',(.74,.48,2.63),(.39,.41,1.13),stone[0],.065)
    block('Cap de xemeneia',(.74,.48,3.23),(.54,.52,.18),stone[1],.047)
    block('Forat xemeneia',(.74,.48,3.325),(.31,.32,.013),dark,.005)
    ell('Llinda de la porta',(0,-.929,.936),(.43,.10,.44),wood)
    block('Marc inferior',(0,-.91,.59),(.855,.16,.74),wood)
    ell('Porta corba',(0,-1,.922),(.345,.06,.344),door)
    block('Porta',(0,-.992,.584),(.69,.065,.65),door)
    for x in [-.245,-.12,0,.12,.245]:
        block('Junta de porta',(x,-1.029,.67),(.013,.017,.83 if abs(x)<.15 else .72),dark,.004)
    ell('Pany',(.222,-1.065,.681),(.053,.032,.053),brass)
    block('Esglaó',(0,-1.12,.22),(.98,.53,.19),stone[1],.07)
    for x in [-.77,.77]:
        block('Marc finestra',(x,-.925,1.02),(.47,.12,.53),wood,.073)
        block('Finestra encesa',(x,-1.002,1.02),(.335,.05,.39),glow,.05)
        block('Trencallum',(x,-1.044,1.02),(.046,.035,.4),wood,.011)
        block('Trencallum',(x,-1.045,1.02),(.34,.035,.044),wood,.011)
        block('Ampit',(x,-1.052,.749),(.53,.21,.112),stone[1])
    for y in [-.34,.39]:
        block('Marc lateral',(1.222,y,1.06),(.12,.48,.56),wood,.058)
        block('Finestra lateral',(1.295,y,1.06),(.041,.33,.39),glow,.05)
        block('Trencallum lateral',(1.32,y,1.06),(.035,.046,.41),wood,.008)
    for y in [-.95,.95]:
        for i in range(8):
            x=-1.16+i*.33
            block('Sòcol',(x,y,.19),(.3,.16,.22),random.choice(stone),.043)
    export('cabana')


def squirrel():
    clear()
    rust=mat('Canyella',(.69,.25,.095))
    auburn=mat('Cua de castanya',(.42,.115,.05))
    tip=mat('Reflex de coure',(.77,.33,.115))
    cream=mat('Galtes i pitet',(.98,.74,.44))
    dark=mat('Ulls i nas',(.064,.034,.029))
    gloss=mat('Reflex',(1,.95,.8))
    plum=mat('Mocador pruna',(.28,.16,.43))
    ell('Cos',(0,.045,.37),(.20,.175,.32),rust)
    ell('Pitet',(0,-.114,.375),(.145,.09,.233),cream)
    for s in [-1,1]:
        ell('Pota',(s*.13,-.09,.095),(.105,.155,.085),auburn)
        arm=ell('Braç',(s*.165,-.115,.39),(.075,.085,.143),rust)
        arm.rotation_euler.y=-s*.34
        ell('Mà',(s*.113,-.193,.307),(.067,.074,.057),tip)
    tail=pivot('tail',(.14,.12,.16))
    for i,(x,y,z,sx,sy,sz,roll) in enumerate([
        (.12,.12,.16,.15,.12,.23,-.53),(.255,.145,.39,.19,.145,.285,-.48),
        (.34,.12,.62,.21,.153,.263,.12),(.29,.077,.81,.167,.14,.182,.48)
    ]):
        t=ell('Cua',(x,y,z),(sx,sy,sz),tip if i==3 else auburn,tail)
        t.rotation_euler.y=roll
    ell('Mocador',(0,0,.62),(.18,.143,.062),plum)
    ell('Nus',(-.11,-.122,.61),(.082,.054,.073),plum)
    head=pivot('head',(0,-.039,.66))
    ell('Cap',(0,0,.125),(.217,.175,.21),rust,head)
    for s in [-1,1]:
        ear=ell('Orella',(s*.123,.005,.287),(.062,.049,.12),auburn,head)
        ear.rotation_euler.y=s*.31
        ell('Interior orella',(s*.135,-.032,.299),(.036,.019,.076),tip,head)
        ell('Galta',(s*.095,-.127,.064),(.115,.086,.095),cream,head)
        blink=pivot('blink'+('L' if s<0 else 'R'),(s*.092,-.153,.158))
        blink.parent=head
        ell('Ull',(0,0,0),(.031,.021,.045),dark,blink)
        ell('Reflex',(-.009,-.017,.014),(.009,.007,.012),gloss,blink)
    ell('Nas',(0,-.212,.090),(.041,.027,.027),dark,head)
    ell('Aglà',(0,-.226,.307),(.069,.060,.091),rust)
    ell('Barret de l’aglà',(0,-.226,.368),(.076,.065,.035),auburn)
    export('gla')


if __name__ == '__main__':
    bruna()
    if '--nomes-bruna' not in __import__('sys').argv:
        fox()
        cottage()
        squirrel()
