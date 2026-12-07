"""Renderitza la col·lecció de decoració per al joc, amb Blender 4.5."""
import sys
import math
import random
from pathlib import Path

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:]
out = Path(args[0]).resolve()
out.mkdir(exist_ok=True, parents=True)

PALETTE = {
    'wood': 'a96538', 'dark': '51342a', 'cream': 'ffe7b5', 'gold': 'dbae52',
    'red': 'dc574d', 'rose': 'df8fab', 'mint': '89b1a1', 'green': '4c875b',
    'teal': '398078', 'blue': '527eb0', 'violet': '8061a7', 'silver': 'b8d3d7',
    'amber': 'ffbd52', 'iron': '384854', 'linen': 'e1b986', 'orange': 'ed8a49',
}
COLORS = ['red', 'gold', 'mint', 'blue', 'rose', 'violet']
MATERIALS = {}

def mat(color, metallic=0, emission=0, detail=.25):
    key = color, metallic, emission, detail
    if key in MATERIALS:
        return MATERIALS[key]
    material = bpy.data.materials.new(color)
    material.use_nodes = True
    col = PALETTE.get(color, color)
    rgba = tuple((int(col[i:i + 2], 16) / 255)**2.2 for i in (0, 2, 4)) + (1,)
    material.diffuse_color = rgba
    tree = material.node_tree
    shader = tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = rgba
    shader.inputs['Metallic'].default_value = metallic
    shader.inputs['Roughness'].default_value = .42 if metallic else .62
    if emission:
        shader.inputs['Emission Color'].default_value = rgba
        shader.inputs['Emission Strength'].default_value = emission
    if detail:
        noise = tree.nodes.new('ShaderNodeTexNoise')
        noise.inputs['Scale'].default_value = 42
        noise.inputs['Detail'].default_value = 2.5
        bump = tree.nodes.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value = detail
        bump.inputs['Distance'].default_value = .014
        tree.links.new(noise.outputs['Fac'], bump.inputs['Height'])
        tree.links.new(bump.outputs['Normal'], shader.inputs['Normal'])
    MATERIALS[key] = material
    return material

def finish(obj, color, metallic=0, emission=0, smooth=False):
    obj.data.materials.append(mat(color, metallic, emission))
    if smooth:
        for face in obj.data.polygons:
            face.use_smooth = True
    return obj

def box(p, dimensions, color, bevel=.04, metallic=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=p)
    obj = bpy.context.object
    obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        edge = obj.modifiers.new('Vores arrodonides', 'BEVEL')
        edge.width = bevel
        edge.segments = 3
        obj.modifiers.new('Normals ponderades', 'WEIGHTED_NORMAL')
    return finish(obj, color, metallic)

def ball(p, scale, color, metallic=0, emission=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=14, location=p)
    obj = bpy.context.object
    obj.scale = scale
    return finish(obj, color, metallic, emission, True)

def tube(pts, radius, color, metallic=0, smooth=False):
    curve = bpy.data.curves.new('Perfil arrodonit', 'CURVE')
    curve.dimensions = '3D'
    curve.resolution_u = 10
    curve.bevel_depth = radius
    curve.bevel_resolution = 3
    if smooth:
        segment = curve.splines.new('BEZIER')
        segment.bezier_points.add(len(pts) - 1)
        for point, coord in zip(segment.bezier_points, pts):
            point.co = coord
            point.handle_left_type = point.handle_right_type = 'AUTO'
    else:
        segment = curve.splines.new('POLY')
        segment.points.add(len(pts) - 1)
        for point, coord in zip(segment.points, pts):
            point.co = (*coord, 1)
    obj = bpy.data.objects.new('Motllura', curve)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat(color, metallic))
    return obj

def ring(center, radii, color, radius=.027, plane='xy', metallic=0, start=0, end=math.tau):
    x,y,z = center
    rx,ry = radii
    pts=[]
    for i in range(49):
        t = start + (end-start)*i/48
        a,b = rx*math.cos(t),ry*math.sin(t)
        pts.append((x+a,y+b,z) if plane=='xy' else (x+a,y,z+b))
    return tube(pts,radius,color,metallic)

def cylinder(p, radius, length, color, axis='z', metallic=0, sides=36, emission=0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=sides, radius=radius, depth=length, location=p)
    obj = bpy.context.object
    if axis=='y':
        obj.rotation_euler.x=math.pi/2
    if axis=='x':
        obj.rotation_euler.y=math.pi/2
    edge=obj.modifiers.new('Cantells','BEVEL')
    edge.width=min(radius,length)*.1
    edge.segments=3
    obj.modifiers.new('Normals ponderades','WEIGHTED_NORMAL')
    return finish(obj,color,metallic,emission)

def shape(points, color, thickness=.03, plane='xz', depth=0, bevel=.012, metallic=0):
    coords=[(x,depth,z) if plane=='xz' else (x,z,depth) for x,z in points]
    mesh=bpy.data.meshes.new('Perfil')
    mesh.from_pydata(coords,[],[tuple(range(len(coords)))])
    mesh.update()
    obj=bpy.data.objects.new('Peça',mesh)
    bpy.context.collection.objects.link(obj)
    obj.modifiers.new('Volum','SOLIDIFY').thickness=thickness
    if bevel:
        edge=obj.modifiers.new('Cantells','BEVEL')
        edge.width=bevel
        edge.segments=3
    return finish(obj,color,metallic)

def star(x,z,r,color,depth=-.09,plane='xz',points=5):
    angles=[math.pi/2+i*math.pi/points for i in range(points*2)]
    pts=[(x+math.cos(a)*r*(1 if i%2==0 else .45),z+math.sin(a)*r*(1 if i%2==0 else .45))
         for i,a in enumerate(angles)]
    return shape(pts,color,plane=plane,depth=depth)

def base(color='gold'):
    cylinder((0,0,.07),.39,.14,color,metallic=.36)
    cylinder((0,0,.15),.30,.05,'dark')
    ring((0,0,.14),(.36,.36),'cream',.016)
    cylinder((0,0,.29),.06,.28,'gold',metallic=.52)

def crystal(p,w,h,color):
    x,y,z=p
    pts=[]
    for level,r in [(0,w*.62),(h*.16,w),(h*.72,w*.86)]:
        pts +=[(x+math.cos(a*math.tau/6)*r, y+math.sin(a*math.tau/6)*r, z+level) for a in range(6)]
    pts.append((x+w*.24,y-w*.09,z+h))
    facets = [tuple(range(5,-1,-1))]
    for i in range(6):
        j=(i+1)%6
        facets.extend([(i,j,6+j,6+i),(6+i,6+j,12+j,12+i),(12+i,12+j,18)])
    mesh=bpy.data.meshes.new('Facetes minerals')
    mesh.from_pydata(pts,[],facets)
    mesh.update()
    obj=bpy.data.objects.new('Cristall',mesh)
    bpy.context.collection.objects.link(obj)
    for material in [color,'silver','violet']:
        mesh.materials.append(mat(material,.23,.11,.06))
    for i,face in enumerate(mesh.polygons):
        face.material_index=1 if i%4==3 else 2 if i%7==2 else 0

def lamp(kind):
    base()
    if kind=='fanalet-nit':
        for z,r,c in [(.44,.26,'wood'),(.86,.27,'dark'),(.91,.22,'gold')]:
            cylinder((0,0,z),r,.09,c,metallic=.38,sides=6)
        cylinder((0,0,.64),.186,.38,'amber',sides=6,emission=.18)
        for j in range(6):
            a=j*math.tau/6
            tube([(.22*math.cos(a),.22*math.sin(a),.43),(.22*math.cos(a),.22*math.sin(a),.91)],.024,'dark')
        ring((0,0,1.03),(.11,.14),'gold',.033,'xz',.5)
    elif kind=='llum-pilota':
        ball((0,0,.69),(.34,.34,.34),'cream',emission=.09)
        for j in range(6):
            a=j*math.tau/6
            patch=cylinder((.302*math.cos(a),.302*math.sin(a),.7),.098,.049,'iron',sides=5)
            patch.rotation_euler=Vector((math.cos(a),math.sin(a),.15)).to_track_quat('Z','Y').to_euler()
        cylinder((0,0,1.011),.075,.032,'iron',sides=5)
    else:
        for p,w,h,c in [((-.16,.04,.37),.14,.55,'violet'),((0,0,.37),.25,.83,'blue'),((.22,-.07,.38),.11,.41,'teal')]:
            crystal(p,w,h,c)

def crystals():
    base('wood')
    for p,w,h,c in [((-.23,.02,.18),.21,.58,'blue'),((.10,.11,.17),.24,.94,'teal'),((.25,-.14,.19),.13,.43,'violet')]:
        crystal(p,w,h,c)

def gear(x,z,r,count,depth,color='gold'):
    cylinder((x,depth,z),r*.84,.075,color,'y',.60)
    for i in range(count):
        a=i*math.tau/count
        ob=box((x+r*.83*math.sin(a),depth,z+r*.83*math.cos(a)),(r*.21,.078,r*.30),color,.024,.50)
        ob.rotation_euler.y=a
    ring((x,depth-.043,z),(r*.62,r*.62),'dark',.024,'xz')
    cylinder((x,depth-.057,z),r*.24,.06,'cream','y',.3)

def clock(wheel=False):
    if wheel:
        ring((0,0,.62),(.56,.56),'iron',.055,'xz',.47)
        ring((0,-.035,.62),(.498,.498),'silver',.025,'xz',.63)
        for i in range(16):
            a=i*math.tau/16
            tube([(0,-.04,.62),(.496*math.sin(a),-.035,.62+.496*math.cos(a))],.011,'gold',.45)
        cylinder((0,-.047,.62),.113,.075,'wood','y')
    else:
        gear(-.34,.29,.27,11,-.08,'wood')
        gear(.37,.24,.19,10,-.13,'gold')
        gear(.36,.93,.23,12,-.07,'wood')
        gear(0,.64,.47,16,.01)
        cylinder((0,-.084,.64),.37,.05,'cream','y')
        for i in range(12):
            a=i*math.tau/12
            ball((.30*math.sin(a),-.115,.64+.30*math.cos(a)),(.024,.012,.025),'wood')
    tube([(-.18,-.152,.73),(0,-.153,.63),(.20,-.153,.86)],.027,'red' if wheel else 'dark')
    ball((0,-.164,.63),(.051,.028,.051),'gold',.5)

def hooks(hockey=False):
    if hockey:
        for sign,col in [(-1,'wood'),(1,'red')]:
            tube([(-.55*sign,.05,.17),(-.28*sign,.05,.17),(.42*sign,.05,.88)],.058,col,.05,True)
            for z in [.52,.57,.62]:
                x=(z-.43)*sign
                tube([(x-.065,.012,z-.03),(x+.06,.012,z+.03)],.013,'cream')
    else:
        box((0,.045,.50),(1.35,.15,.43),'wood',.10)
        tube([(-.62,-.039,.56),(-.39,-.044,.60),(0,-.045,.63),(.38,-.043,.60),(.63,-.039,.56)],.014,'gold',smooth=True)
        for x in [-.55,.55]:
            cylinder((x,-.06,.50),.038,.038,'iron','y',.7)
    for x in [-.41,0,.41]:
        tube([(x,-.04,.42),(x,-.16,.35),(x,-.19,.43)],.033,'gold',.45,True)
        ball((x,-.19,.47),(.047,.042,.048),'gold',.47)

def mirror(full=False):
    z=0.82 if full else .68
    w,h=(.37,.79) if full else (.43,.61)
    pts=[(w*math.cos(i*math.tau/64),z+h*math.sin(i*math.tau/64)) for i in range(64)]
    shape(pts,'silver',depth=-.03,metallic=.37)
    ring((0,-.085,z),(w,h),'wood',.076,'xz')
    ring((0,-.143,z),(w*.92,h*.935),'gold',.018,'xz',.62)
    for sign in [-1,1]:
        if full:
            box((sign*.28,.12,.06),(.17,.42,.13),'dark',.047)
        else:
            for j in range(3):
                ob=ball((sign*(.11+j*.074),-.106,z+h-.025*j),(.093,.03,.043),'gold',.37)
                ob.rotation_euler.y=sign*.48

def floral(p,scale):
    x,y,z=p
    tube([(x-.12*scale,y,z-.22*scale),(x,y,z),(x+.08*scale,y,z+.21*scale)],.018*scale,'green',smooth=True)
    for j,c in enumerate(['rose','cream','gold','red','cream']):
        a=j*math.tau/5
        ball((x+math.cos(a)*.079*scale,y-.013*scale,z+math.sin(a)*.079*scale),(.066*scale,.030*scale,.064*scale),c)
    ball((x,y-.035*scale,z),(.047*scale,.036*scale,.048*scale),'amber',.15)

def garland(kind):
    for j in range(6):
        x=(j-2.5)*.264
        z=.85+.26*x*x
        if kind=='banderoles-colors':
            shape([(x-.12,z),(x+.12,z),(x+.01,z-.25)],COLORS[j],depth=-.052)
            tube([(x-.095,-.078,z-.04),(x+.085,-.078,z-.04)],.011,'cream')
        elif kind=='garlanda-globus':
            c=COLORS[j]
            z=.65+(j%2)*.21+.22*x*x
            ball((x,-.05,z),(.153,.09,.191),c)
            ball((x-.048,-.127,z+.069),(.043,.014,.058),'cream')
            tube([(x,-.05,z-.17),(x+.04,-.032,z-.26),(x-.027,-.035,z-.31)],.010,'gold',smooth=True)
        elif kind=='garlanda-papallones':
            for sign in [-1,1]:
                ob=ball((x+sign*.071,-.074,z-.08),(.081,.039,.105),COLORS[j])
                ob.rotation_euler.y=sign*-.36
                ball((x+sign*.099,-.105,z-.068),(.024,.009,.025),'cream')
            tube([(x,-.106,z-.15),(x,-.110,z-.028)],.018,'gold')
        else:
            for sign in [-1,1]:
                ob=ball((x+sign*.065,-.053,z-.07),(.074,.03,.045),'mint')
                ob.rotation_euler.y=sign*.65
            ball((x,-.07,z-.126),(.050,.046,.067),'amber',0,.74)
            ball((x,-.085,z-.048),(.047,.032,.043),'wood')
    tube([(-.84,-.03,1.02),(-.56,-.025,.94),(0,-.025,.85),(.56,-.025,.94),(.84,-.03,1.02)],.014,'gold',smooth=True)

def basket():
    bottom=.33
    cylinder((0,0,.045),bottom,.085,'wood')
    for j in range(12):
        z=.06+j*.027
        r=bottom+z*.26
        pts=[(r*math.cos(q*math.tau/64),r*.8*math.sin(q*math.tau/64),z+.009*math.sin(q*math.tau/64*22+j*math.pi)) for q in range(65)]
        tube(pts,.024,'linen' if j%3 else 'wood')
    ring((0,0,.409),(.441,.354),'wood',.033)
    ring((0,0,.40),(.387,.43),'linen',.035,'xz',start=0,end=math.pi)
    for j in range(14):
        a=j*math.pi/13
        ball((math.cos(a)*.385,-.02,.405+math.sin(a)*.43),(.035,.04,.035),'gold')

def cabinet(kind):
    library=kind=='biblioteca-arquejada'
    chest=kind=='cofre-disfresses'
    trophy=kind=='vitrina-trofeus'
    h=.55 if chest else 1.43 if library else 1.23 if trophy else .97
    width=1.08
    for x in [-.46,.46]:
        for y in [-.224,.224]:
            ball((x,y,.10),(.084,.079,.104),'dark')
    box((0,.04,h/2+.116),(width,.54,h),'wood' if library or chest else 'teal' if trophy else 'rose',.063)
    box((0,0,h+.117),(width+.12,.65,.10),'dark' if library or chest else 'wood',.043)
    if library:
        ring((0,-.251,h-.07),(.49,.18),'gold',.033,'xz',start=0,end=math.pi)
        for j in range(3):
            z=.25+j*.43
            box((0,-.263,z),(.91,.08,.055),'gold',.014)
            for i in range(7):
                x=(i-3)*.119
                height=.235+(i%3)*.048
                box((x,-.295,z+.06+height/2),(.101,.114,height),COLORS[(i+j*2)%len(COLORS)],.016)
                tube([(x-.028,-.358,z+.112),(x+.028,-.358,z+.112)],.009,'gold')
    elif trophy:
        for x in [-.44,.44]:
            box((x,-.291,.76),(.056,.105,1.07),'gold',.012,.32)
        for z in [.31,.71,1.19]:
            box((0,-.276,z),(.96,.08,.055),'linen',.014)
        for x,z in [(-.23,.39),(.23,.39),(0,.77)]:
            cylinder((x,-.335,z),.092,.055,'dark')
            cylinder((x,-.334,z+.091),.028,.16,'gold',metallic=.5)
            ball((x,-.337,z+.165),(.112,.079,.11),'gold',.52)
            ring((x,-.337,z+.213),(.108,.075),'cream',.017)
            for sign in [-1,1]:
                ring((x+sign*.114,-.35,z+.173),(.046,.053),'gold',.016,'xz',.5)
    elif chest:
        for x in [-.434,.434]:
            box((x,-.254,.396),(.072,.071,.54),'gold',.021,.34)
        box((0,-.313,.435),(.22,.06,.17),'gold',.029,.5)
        cylinder((0,-.352,.434),.036,.028,'dark','y')
        for j,c in enumerate(['violet','rose','gold']):
            ob=ball((-.18+j*.20,.02,h+.17),(.195,.28,.087),c)
            ob.rotation_euler.y=(j-1)*.15
    else:
        for j in range(3):
            z=.29+j*.26
            box((0,-.261,z),(.977,.107,.21),'rose',.036)
            for x in [-.29,.29]:
                star(x,z,.063,'gold',-.331)
    return

def toolbox():
    box((0,.02,.20),(1.11,.60,.38),'red',.064)
    box((0,-.29,.219),(1,.05,.19),'wood',.025)
    for x in [-.37,.37]:
        box((x,-.321,.24),(.17,.053,.16),'gold',.026,.5)
    tube([(-.34,0,.36),(-.28,0,.63),(.27,0,.63),(.35,0,.36)],.055,'gold',.35,True)
    cylinder((-.20,-.11,.42),.058,.43,'wood','x')
    box((-.38,-.11,.48),(.23,.13,.12),'iron',.032,.47)
    for x,c in [(.16,'blue'),(.31,'gold')]:
        tube([(x,.1,.38),(x,-.04,.61),(x+.1,-.08,.66)],.034,c,.27)

def book():
    for sign in [-1,1]:
        cover=box((sign*.36,0,.091),(.74,.92,.08),'teal',.055)
        cover.rotation_euler.y=sign*-.10
        for j in range(5):
            page=box((sign*.35,0,.153+j*.012),(.68,.86,.017),'cream' if j%2 else 'linen',.008)
            page.rotation_euler.y=sign*-.10
    for x,y,s in [(-.37,.08,.33),(.46,.19,.32),(.06,.31,.49)]:
        shape([(x-s*.22,.23),(x+s*.22,.23),(x-s*.56,.24+s*.66),(x,.24+s*1.36),(x+s*.56,.24+s*.66)],
              'green',depth=y)
    shape([(-.08,.21),(.31,.21),(.31,.47),(.11,.64),(-.08,.47)],'orange',depth=-.08)
    shape([(-.125,.46),(.11,.72),(.36,.46)],'red',depth=-.089)

def planets():
    ring((0,0,.94),(.59,.39),'gold',.025)
    tube([(0,0,1.25),(0,0,1.03),(.51,0,.94)],.017,'dark',smooth=True)
    for i in range(5):
        a=i*math.tau/5
        x,y=.54*math.cos(a),.35*math.sin(a)
        z=.28+i%3*.15
        tube([(x,y,.94),(x,y,z)],.009,'gold')
        radius=.108+(i%3)*.022
        ball((x,y,z),(radius,)*3,COLORS[i],.13)
        if i%2:
            ring((x,y,z),(.22,.14),'cream',.019)
    ball((0,0,.42),(.14,.14,.14),'amber',0,.12)

def constellations():
    paths=[[(-.72,.30),(-.61,.57),(-.37,.51),(-.47,.79),(-.71,.88)],
           [(-.08,.15),(.12,.30),(.29,.27),(.33,.48)],
           [(.38,.67),(.55,.89),(.78,.73),(.60,.55),(.38,.67)]]
    for points in paths:
        tube([(x,0,z) for x,z in points],.012,'gold')
        for j,(x,z) in enumerate(points):
            star(x,z,.059 if j%2 else .09,'gold',-.023,points=4)

def skates():
    for sign,col in [(-1,'cream'),(1,'mint')]:
        x=sign*.267
        tube([(x,-.40,.045),(x,.34,.045),(x,.43,.09)],.027,'silver',.7,True)
        for y in [-.20,.23]:
            box((x,y,.11),(.087,.071,.15),'gold',.017,.47)
        boot=ball((x,-.057,.25),(.19,.37,.149),col)
        box((x,.122,.433),(.34,.30,.37),col,.095)
        ball((x,.131,.615),(.14,.126,.025),'wood')
        for j in range(4):
            z=.301+j*.069
            tube([(x-.106,-.122-j*-.027,z),(x+.105,-.150-j*-.029,z+.018)],.013,'teal')
            for side in [-1,1]:
                ball((x+side*.114,-.163+j*.032,z),(.019,.018,.019),'gold')

def bicycle():
    left,right=(-.48,.03,.29),(.48,.03,.29)
    for x,y,z in [left,right]:
        ring((x,y,z),(.280,.280),'iron',.035,'xz',.2)
        ring((x,y-.035,z),(.254,.254),'silver',.013,'xz',.65)
        for i in range(13):
            a=i*math.tau/13
            tube([(x,y,z),(x+.252*math.cos(a),y,z+.252*math.sin(a))],.007,'silver',.4)
        cylinder((x,y,z),.038,.11,'gold','y',.5)
    a=(-.27,.018,.66);b=(.12,.018,.28);c=(.35,.018,.69)
    tube([left,a,c,b,a],.035,'red',.29)
    tube([left,b],.026,'mint',.31)
    tube([right,c,(.30,.018,.82)],.030,'mint',.48)
    tube([(c[0]-.054,-.17,.81),(.31,.018,.82),(c[0]-.054,.205,.81)],.027,'iron',.35,True)
    box((-.27,.018,.724),(.23,.117,.044),'dark',.020)
    cylinder((.113,-.041,.282),.082,.048,'gold','y',.48)
    tube([(.113,-.057,.282),(.19,-.136,.22),(.24,-.14,.22)],.018,'silver',.41)

def cushions(kind):
    if kind=='puf-pastanaga':
        ob=ball((0,0,.29),(.358,.50,.286),'orange')
        ob.rotation_euler.x=.11
        for i in range(5):
            ob=ball((.026*(i-2),.30+(i%2)*.073,.52+i*.008),(.056,.18,.039),'green')
            ob.rotation_euler.z=(i-2)*.49
        for y in [-.34,-.19,.0,.18]:
            tube([(-.14,y,.52),(-.04,y+.033,.546),(.083,y,.53)],.012,'gold',smooth=True)
    elif kind=='coixi-conill':
        ball((0,0,.16),(.41,.28,.169),'cream')
        for sign in [-1,1]:
            ob=ball((sign*.17,.16,.398),(.099,.076,.244),'cream')
            ob.rotation_euler.y=sign*.22
            ob=ball((sign*.177,.094,.418),(.058,.026,.173),'rose')
            ob.rotation_euler.y=sign*.22
            ball((sign*.114,-.24,.181),(.026,.018,.029),'dark')
        ball((0,-.267,.15),(.033,.026,.024),'rose')
    else:
        pts=[(.36*math.cos(a),.24*math.sin(a),.14+.023*a) for a in [i*math.tau/40 for i in range(42)]]
        tube(pts,.094,'green',smooth=True)
        for i in range(12):
            p=pts[i*3]
            ball((p[0],p[1]-.006,p[2]+.09),(.048,.042,.021),'mint')
        x,y,z=pts[-1]
        ball((x-.083,y-.039,z+.037),(.153,.110,.078),'green')
        for sign in [-1,1]:
            ball((x-.09+sign*.055,y-.113,z+.054),(.024,.021,.021),'cream')
            ball((x-.09+sign*.055,y-.129,z+.057),(.012,.008,.013),'dark')
        tube([(x-.12,y-.131,z+.024),(x-.09,y-.14,z+.013),(x-.05,y-.131,z+.024)],.007,'dark',smooth=True)

def crop_fabric(kind):
    # Orthographic top view, so the textile can also be projected onto its room slot.
    if kind in ['catifa-gespa','catifa-pista']:
        warm=kind=='catifa-gespa'
        box((0,0,.035),(1.82,1.12,.072),'green' if warm else 'blue',.194)
        box((0,0,.06),(1.59,.89,.045),'teal' if warm else 'silver',.166)
        color='cream' if warm else 'red'
        for x in [-.69,.69]:
            tube([(x,-.37,.087),(x,.37,.087)],.013,color)
        tube([(-.69,-.37,.087),(.69,-.37,.087)],.013,color)
        tube([(-.69,.37,.087),(.69,.37,.087)],.013,color)
        tube([(0,-.37,.089),(0,.37,.089)],.012,color)
        ring((0,0,.087),(.157,.157),color,.013)
        for x in [-.46,.46]:
            ring((x,0,.088),(.085,.11),color,.009)
    elif kind=='catifa-flors':
        ball((0,0,.04),(.94,.68,.045),'rose')
        ring((0,0,.058),(.884,.631),'cream',.026)
        for i in range(10):
            a=i*math.tau/10
            for j in range(6):
                t=j*math.tau/6
                ball((math.cos(a)*.695+.055*math.cos(t),math.sin(a)*.47+.055*math.sin(t),.064),(.047,.038,.015),'cream')
            ball((math.cos(a)*.695,math.sin(a)*.47,.079),(.036,.035,.018),'gold')
        for i in range(8):
            a=i*math.tau/8
            ball((.159*math.cos(a),.13*math.sin(a),.088),(.103,.07,.023),'cream')
        ball((0,0,.099),(.08,.08,.026),'gold')
    else:
        plaid=kind=='manta-quadres'
        cover=kind=='cobrellit-floral'
        box((0,0,.034),(1.23,1.9,.067),'red' if plaid else 'cream' if cover else 'green',.185)
        if plaid:
            for j in range(7):
                tube([(-.54,-.77+j*.256,.069),(.54,-.77+j*.256,.069)],.032,'gold')
                tube([(-.55,-.73+j*.256,.07),(.53,-.73+j*.256,.07)],.016,'teal')
            for j in range(5):
                tube([(-.46+j*.229,-.82,.070),(-.46+j*.229,.82,.070)],.031,'teal')
        elif cover:
            for row in range(5):
                for col in range(3):
                    x=-.38+col*.38+(row%2)*.04
                    y=-.65+row*.327
                    for i in range(6):
                        a=i*math.tau/6
                        ball((x+.052*math.cos(a),y+.052*math.sin(a),.074),(.036,.035,.014),'rose' if (row+col)%2 else 'red')
                    ball((x,y,.083),(.026,.026,.018),'gold')
        else:
            path=[(-.19,-.87,.076),(.15,-.56,.076),(-.31,-.22,.076),(.18,.17,.076),(-.05,.53,.076),(.24,.84,.076)]
            tube(path,.103,'linen',smooth=True)
            tube([(x,y,z+.080) for x,y,z in path],.039,'cream',smooth=True)
            for row in range(6):
                for sign in [-1,1]:
                    x=sign*(.45 if row%2 else .39)
                    b=ball((x,-.73+row*.288,.079),(.062,.12,.012),'mint')
                    b.rotation_euler.z=sign*.55
        for j in range(19):
            x=-.52+j*.058
            for sign in [-1,1]:
                tube([(x,sign*.91,.026),(x+.012,sign*.998,.021)],.008,'linen')

WALL = {'rellotge-engranatges','penjador-fusta','mirall-ovalat','garlanda-papallones','garlanda-cuques',
        'banderoles-colors','garlanda-globus','penjador-estics','vinils-constellacions','rellotge-roda'}
FABRIC={'catifa-flors','catifa-gespa','catifa-pista','catifa-serp','cobrellit-floral','manta-quadres'}
PROPS={
    'fanalet-nit':lambda:lamp('fanalet-nit'),'llum-pilota':lambda:lamp('llum-pilota'),'llum-cristall':lambda:lamp('llum-cristall'),
    'rellotge-engranatges':clock,'rellotge-roda':lambda:clock(True),'caixa-eines':toolbox,'penjador-fusta':hooks,
    'penjador-estics':lambda:hooks(True),'mirall-ovalat':mirror,'mirall-sencer':lambda:mirror(True),
    'cistell-vimet':basket,'llibre-desplegable':book,'cristalls-llum':crystals,'mobil-planetes':planets,
    'vinils-constellacions':constellations,'patins-decoratius':skates,'bicicleta-trial':bicycle,
    **{name:(lambda name=name:garland(name)) for name in ['garlanda-cuques','garlanda-papallones','banderoles-colors','garlanda-globus']},
    **{name:(lambda name=name:cabinet(name)) for name in ['vitrina-trofeus','calaixera-estrelles','biblioteca-arquejada','cofre-disfresses']},
    **{name:(lambda name=name:cushions(name)) for name in ['puf-pastanaga','coixi-conill','coixi-serp']},
    **{name:(lambda name=name:crop_fabric(name)) for name in sorted(FABRIC)},
}

def render(name):
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    random.seed(741)
    PROPS[name]()
    bpy.context.view_layer.update()
    objects=list(bpy.context.scene.objects)
    depsgraph=bpy.context.evaluated_depsgraph_get()
    evaluated=[obj.evaluated_get(depsgraph) for obj in objects]
    pts=[obj.matrix_world@Vector(point) for obj in evaluated for point in obj.bound_box]
    center=Vector([(min(p[i] for p in pts)+max(p[i] for p in pts))/2 for i in range(3)])
    scene=bpy.context.scene
    offset=(0,-7,0) if name in WALL else (0,0,7) if name in FABRIC else (4,-6,4.05)
    bpy.ops.object.camera_add(location=center+Vector(offset))
    camera=bpy.context.object
    camera.rotation_euler=(center-camera.location).to_track_quat('-Z','Y').to_euler()
    camera.data.type='ORTHO'
    rot=camera.rotation_euler.to_matrix().transposed()
    projected=[rot@(p-center) for p in pts]
    camera.data.ortho_scale=max(2.62*abs(p[i]) for p in projected for i in range(2))
    scene.camera=camera
    for loc,power,color,size in [((-3,-4,5),480,(1,.83,.65),4.5),((3,-1,4),260,(.78,.88,1),3.2),((0,4,5),335,(1,.92,.75),3)]:
        bpy.ops.object.light_add(type='AREA',location=loc)
        lamp=bpy.context.object
        lamp.data.energy=power
        lamp.data.color=color
        lamp.data.shape='DISK'
        lamp.data.size=size
        lamp.rotation_euler=(center-lamp.location).to_track_quat('-Z','Y').to_euler()
    scene.render.filepath=str(out/('shop-'+name+'.png'))
    bpy.ops.render.render(write_still=True)
    if name=='mobil-planetes':
        for obj in bpy.context.selected_objects:
            obj.select_set(False)
        for obj in objects:
            obj.select_set(True)
        bpy.context.view_layer.objects.active=objects[0]
        bpy.ops.object.convert(target='MESH')
        bpy.ops.export_scene.gltf(filepath=str(out/'shop-mobil-planetes.glb'), export_format='GLB', use_selection=True)

scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=16
scene.cycles.use_denoising=True
scene.render.film_transparent=True
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGBA'
scene.render.resolution_x=scene.render.resolution_y=440
scene.render.resolution_percentage=100
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
for name in args[1:] or PROPS.keys():
    render(name)
