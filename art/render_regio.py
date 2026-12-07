"""Render the three adventure dioramas. World (x, z) maps to atlas ground (x, -z * .76)."""
import bpy, math, random, sys, json
from mathutils import Vector
from pathlib import Path

out=Path(sys.argv[sys.argv.index('--')+1])
out.mkdir(parents=True,exist_ok=True)
themes={
 'garden':('#25534b','#698661','#82aa72','#dfbb70'),
 'workshop':('#526f40','#9f9e57','#aeb975','#ebbd77'),
 'orchard':('#446848','#84a363','#b4bd79','#dfbc82'),
 'tower':('#577851','#9eac69','#babc79','#e0bd90'),
 'football':('#52784a','#92a756','#b7bc64','#dcb580'),
 'market':('#776345','#a6945b','#af9d60','#e9b87a'),
}
routes={
 'garden':[(0,5.2),(-2.9,3),(-3.35,1.2),(.8,.25),(3.1,-1.3),(2,-3.2),(0,-5.15)],
 'workshop':[(0,5.2),(2.8,3.1),(3.1,1.4),(.3,.1),(-3.1,-1.55),(-2.35,-3.2),(0,-5.15)],
 'orchard':[(0,5.2),(-2.6,3.1),(-2.9,1.45),(.55,.1),(2.9,-1.25),(2,-3.25),(0,-5.15)],
 'tower':[(0,5.2),(2.4,3.05),(3.1,1.25),(1.35,.05),(-2.35,-1.55),(-2.45,-3.65),(0,-5.15)],
 'football':[(0,5.2),(-2.4,3.45),(-3.5,1.45),(-3.15,-.55),(-1.35,-2.75),(1.4,-3.7),(0,-5.15)],
 'market':[(0,5.2),(-2.75,3.1),(-2.75,1.55),(0,.3),(3,-.8),(2.5,-3.1),(0,-5.15)],
}
def material(name,hexcode,emission=0):
    if name in bpy.data.materials:return bpy.data.materials[name]
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*[int(hexcode[i:i+2],16)/255 for i in (1,3,5)],1)
    m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF')
    srgb=lambda a:a/12.92 if a<.04045 else ((a+.055)/1.055)**2.4
    color=(*[srgb(a) for a in m.diffuse_color[:3]],1)
    bs.inputs['Base Color'].default_value=color
    bs.inputs['Roughness'].default_value=.82
    bs.inputs['Emission Color'].default_value=color
    bs.inputs['Emission Strength'].default_value=emission
    return m
def obj(o,mat,name):
    o.name=name
    o.data.materials.append(mat)
    return o
def blob(x,y,z,rx,ry,rz,mat,sub=2):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,location=(x,y,z))
    o=bpy.context.object;o.scale=(rx,ry,rz)
    return obj(o,mat,'Forma orgànica')
def block(x,y,z,sx,sy,sz,mat,angle=0,bevel=.05):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=(0,0,angle))
    o=bpy.context.object;o.scale=(sx,sy,sz)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    b=o.modifiers.new('Arestes arrodonides','BEVEL');b.width=bevel;b.segments=2
    return obj(o,mat,'Fusta treballada')
def rod(a,b,r1,r2,mat):
    direction=Vector(b)-Vector(a)
    bpy.ops.mesh.primitive_cone_add(vertices=7,radius1=r1,radius2=r2,depth=direction.length,location=(Vector(a)+Vector(b))/2)
    o=bpy.context.object
    o.rotation_euler=direction.to_track_quat('Z','Y').to_euler()
    return obj(o,mat,'Tija o branca')
def poly(name,verts,faces,mat):
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update()
    o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o)
    return obj(o,mat,name)
def surface(name,points,z,mat,depth=0):
    verts=[(x,y,z) for x,y in points]
    faces=[tuple(range(len(points)))]
    if depth:
        n=len(points);verts.extend((x*.93,y*.93,z-depth) for x,y in points)
        faces.extend((i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n))
    return poly(name,verts,faces,mat)
def distance(x,y,route):
    result=99
    for (a,b),(c,d) in zip(route,route[1:]):
        u,v=c-a,d-b;t=max(0,min(1,((x-a)*u+(y-b)*v)/(u*u+v*v)))
        result=min(result,math.hypot(x-a-t*u,y-b-t*v))
    return result
def paint_ground(outline,route,grass,path):
    # A single radial mesh avoids coplanar surfaces at the tight bends.
    rings=102
    n=len(outline)
    verts=[(0,0,0)]
    faces=[]
    for ring in range(1,rings+1):
        verts.extend((x*ring/rings,y*ring/rings,0) for x,y in outline)
        offset=1+(ring-1)*n
        for i in range(n):
            j=(i+1)%n
            if ring==1:faces.append((0,offset+i,offset+j))
            else:faces.append((offset-n+i,offset+i,offset+j,offset-n+j))
    material_copy=grass.copy()
    material_copy.name=grass.name+' amb camí'
    o=poly('Prat amb camí',verts,faces,material_copy)
    data=o.data.color_attributes.new(name='Camí',type='FLOAT_COLOR',domain='POINT')
    color=lambda mat:mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value
    g,p=color(grass),color(path)
    for i,(x,y,_) in enumerate(verts):
        border=1.04+.09*math.sin(x*2.1+y*1.9)+.06*math.sin(y*4.4)
        t=max(0,min(1,(border-distance(x,y,route))/.15))
        data.data[i].color=tuple(g[k]*(1-t)+p[k]*t for k in range(4))
    nodes=material_copy.node_tree.nodes
    colors=nodes.new('ShaderNodeVertexColor');colors.layer_name='Camí'
    material_copy.node_tree.links.new(colors.outputs['Color'],nodes.get('Principled BSDF').inputs['Base Color'])
def light(name,type,pos,energy,color,size):
    data=bpy.data.lights.new(name,type);data.energy=energy;data.color=color
    if type=='AREA':data.shape='DISK';data.size=size
    else:data.shadow_soft_size=size
    o=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(o);o.location=pos
    o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
def tree(x,y,s,leaf,wood,rng):
    h=1.78*s;dx=rng.uniform(-.23,.23)*s
    rod((x,y,0),(x+dx,y,h),.15*s,.07*s,wood)
    for i in range(4):
        a=i*math.tau/4+rng.random();r=.47*s
        bx,by=x+dx+math.cos(a)*r,y+math.sin(a)*r
        rod((x+dx,y,h*.56),(bx,by,h*.88),.08*s,.034*s,wood)
        blob(bx,by,h*(.94+rng.random()*.28),.63*s,.56*s,.72*s,leaf[i%len(leaf)])
    blob(x+dx,y,h*1.17,.63*s,.59*s,.83*s,leaf[-1])
def lantern(x,y,s,wood,glass,metal):
    rod((x,y,0),(x,y,.87*s),.083*s,.057*s,wood)
    block(x,y,.91*s,.34*s,.34*s,.30*s,glass)
    bpy.ops.mesh.primitive_cone_add(vertices=6,radius1=.25*s,radius2=.035*s,depth=.20*s,location=(x,y,1.16*s))
    obj(bpy.context.object,metal,'Caputxó del fanalet')
def render(name,seed):
    bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
    rng=random.Random(seed)
    green,light_green,leaf_hex,path_hex=themes[name]
    ground=material(name+' prat',green)
    grass=[material(name+' herba 1',light_green),material(name+' herba 2',leaf_hex)]
    leaves=[material(name+' fulles '+str(i),c) for i,c in enumerate((green,light_green,leaf_hex,'#597e61' if name=='garden' else '#c0a660'))]
    soil=material('roca de la base','#574438')
    wood=material('escorça','#624630');pine=material('fusta de pi','#b18a58')
    rock=material('pedra blava','#869391')
    lights=material('vidre encès','#ffd381',3.1)
    bronze=material('coure','#865343')
    path=material(name+' camí',path_hex)
    q=lambda y:-y/.76
    route=[(x,q(y)) for x,y in routes[name]]
    outline=[]
    for i in range(64):
        a=i*math.tau/64;factor=1+.045*math.sin(3*a+seed)+.036*math.cos(5*a)
        outline.append((6.75*factor*math.cos(a),8.75*factor*math.sin(a)))
    surface('Relleu de roca',outline,-.065,soil,.99)
    paint_ground(outline,route,ground,path)
    props=[(-1.1,2.0),(3.9,3.6),(-3.8,4.25)] if name=='garden' else [(4.7,4),(-4.4,2.9),(-4.3,-2.5)] if name=='workshop' else [(4.35,.5),(4.2,3.5),(-4.25,2.4)]
    if name=='orchard':props=[(2.8,-4.6),(-3.3,3.3),(-3.4,-2.7),(4,3)]
    if name=='football':props=[(2.05,.72),(4.25,4.0),(-.69,-3.57)]
    if name=='tower':props=[(-2.10,-1.15),(2.85,1.8),(4.3,-3.0)]
    for j in range(75):
        a=rng.random()*math.tau;r=.99*math.sqrt(rng.random())
        x,y=6.58*r*math.cos(a),8.43*r*math.sin(a)
        if name=='football' and .05<x<5.62 and -2.82<y<3.77:continue
        if distance(x,y,route)<1.75 or any(math.hypot(x-a,y-b)<2.1 for a,b in props):continue
        tree(x,y,rng.uniform(.44,1.06),leaves,wood,rng)
    flower=[material('prímula','#e3af78'),material('flor pruna','#c280a4'),material('flor lluna','#f0d4a2')]
    for j in range(395):
        a=rng.random()*math.tau;r=.99*math.sqrt(rng.random())
        x,y=6.45*r*math.cos(a),8.38*r*math.sin(a)
        if name=='football' and .68<x<4.98 and -2.27<y<3.32:continue
        if distance(x,y,route)<1.03:
            if j%4==0:blob(x,y,.016,.084,.05,.021,pine,1)
            continue
        s=rng.uniform(.05,.21)
        blob(x,y,.035,s*1.5,s,.065,grass[j%2],1)
        if j%5==0:
            rod((x,y,.02),(x+.04,y,.2),.019,.009,grass[j%2])
            blob(x+.04,y,.21,.073,.062,.045,flower[j%3],1)
        if j%13==0:blob(x,y,.08,s*2,s*1.45,s,rock,1)
    if name=='garden':
        water=material('aigua de la vall','#327d85')
        bs=water.node_tree.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.24
        for x,y,rx,ry in [(-1.35,2.05,1.5,1.48),(3.85,3.85,1.65,1.92)]:
            pts=[(x+rx*math.cos(i*math.tau/40),y+ry*math.sin(i*math.tau/40)) for i in range(40)]
            surface('Estany de les cuques',pts,.024,water)
            for i in range(16):
                a=i*math.tau/16
                blob(x+rx*math.cos(a),y+ry*math.sin(a),.04,.23,.23,.115,rock,1)
            for dx,dy in [(-.3,-.4),(.21,.67),(.67,-.54)]:
                blob(x+dx,y+dy,.036,.26,.20,.022,leaves[2],2)
                blob(x+dx+.06,y+dy,.07,.07,.06,.04,flower[1],1)
        # Rierol perpendicular al pont: l'aigua queda sobre el camí pintat
        # però sota les fustes, de manera que el pont travessa el curs d'aigua.
        stream=[(-.58,-4.12),(.12,-4.30),(1.12,-4.10),(1.70,-3.55),
                (1.65,-2.65),(1.48,-1.55),(1.55,-.64),(1.44,.48),
                (1.36,1.58),(1.05,2.48),(.52,2.92),(-.20,2.78),
                (-.69,2.20),(-.72,1.25),(-.46,.28),(-.55,-.65),
                (-.49,-1.62),(-.78,-2.60),(-.86,-3.53)]
        # Interpola les ribes, evitant els cantells rígids del polígon.
        def smooth_shore(points,steps=5):
            result=[]
            for i,p1 in enumerate(points):
                p0=points[(i-1)%len(points)];p2=points[(i+1)%len(points)];p3=points[(i+2)%len(points)]
                for j in range(steps):
                    t=j/steps
                    result.append(tuple(.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t*t+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t*t*t) for k in (0,1)))
            return result
        stream=smooth_shore(stream)
        surface('Rierol sota el pont',stream,.028,water)
        foam=material('Reflexos suaus del rierol','#a8d9cf',.08)
        for x,y,w in [(.12,-2.62,.34),(.69,-2.09,.28),(.11,1.03,.23),(.67,1.47,.30)]:
            block(x,y,.040,w,.030,.012,foam,bevel=.008)
        # The bridge follows the route instead of lying across it.
        spec=json.loads((Path(__file__).parent/'garden-bridge.json').read_text())
        cx,cy=spec['center']; angle=spec['angle']; length=spec['length']; width=spec['width']
        def bridge_point(u,v,z):
            return (cx+u*math.cos(angle)-v*math.sin(angle),cy+u*math.sin(angle)+v*math.cos(angle),z)
        # Sabates de fusta sobre les dues ribes per connectar el tauler al camí.
        for u in (-length/2+.06,length/2-.06):
            x,y,z=bridge_point(u,0,.046)
            block(x,y,z,.30,width+.08,.09,wood,angle,.035)
        for i in range(16):
            u=-length/2+(i+.5)*length/16
            x,y,z=bridge_point(u,0,.10)
            block(x,y,z,length/16-.01,width,.12,pine,angle,.024)
        for u in (-length/2+.05,length/2-.05):
            for v in (-width/2+.04,width/2-.04):rod(bridge_point(u,v,.02),bridge_point(u,v,.67),.083,.065,wood)
        for v in (-width/2+.05,width/2-.05):rod(bridge_point(-length/2+.05,v,.53),bridge_point(length/2-.05,v,.53),.053,.053,wood)
        for x,y in [(-3.8,4.25),(2.2,4.4),(-4.65,.1),(.83,-4),(-1.8,-5.7),(1.4,6.2)]:
            lantern(x,y,1.0,wood,lights,bronze)
            light('Reflex daurat','POINT',(x,y,.97),25,(1,.58,.22),.40)
        for i in range(40):
            x=rng.uniform(-5.5,5.6);y=rng.uniform(-7.1,7)
            blob(x,y,rng.uniform(.41,1.47),.027,.026,.026,lights,1)
    elif name=='workshop':
        tile=material('teula del molí','#aa5d47');cream=material('calç','#e1c19a')
        for x,y,s in [(-4.37,3.0,1),(4.7,4,.69)]:
            rod((x,y,0),(x,y,2.43*s),.96*s,.66*s,cream)
            rod((x,y,2.32*s),(x,y,3.32*s),.87*s,.05,tile)
            block(x,y-.78*s,.53*s,.46*s,.17,.98*s,wood)
            a=(x,y-.74*s,1.94*s)
            for j in range(4):
                angle=j*math.pi/2+.37
                end=(x+math.cos(angle)*1.48*s,a[1]-.07, a[2]+math.sin(angle)*1.48*s)
                rod(a,end,.072*s,.047*s,wood)
                for k in range(3):
                    f=.48+k*.15
                    b=(a[0]+(end[0]-a[0])*f,a[1]-.06,a[2]+(end[2]-a[2])*f)
                    rod(b,(b[0]+math.sin(angle)*.45*s,b[1],b[2]-math.cos(angle)*.45*s),.048,.036,pine)
    elif name=='orchard':
        dirt=material('terra de l’hort','#704631')
        carrot=material('pastanaga','#eb792e')
        top=material('fulles de pastanaga','#4e8c43')
        fur=material('pèl de conill','#e5cfaa')
        pink=material('orelles rosades','#c58e82')
        eye=material('ulls foscos','#402b25')
        fruit=material('poma de l’hort','#be5440')
        for x,y in [(2.8,-4.6),(-3.3,3.3),(-3.4,-2.7)]:
            block(x,y,.11,2.65,2.50,.22,dirt,bevel=.14)
            for dy in [-1.22,1.22]:block(x,y+dy,.21,2.82,.15,.29,pine)
            for dx in [-1.27,1.27]:block(x+dx,y,.21,.15,2.46,.29,pine)
            for row in range(3):
                for col in range(4):
                    cx=x-.89+col*.59;cy=y-.73+row*.71
                    rod((cx,cy,.15),(cx,cy,.34),.037,.084,carrot)
                    for leaf in [-1,0,1]:
                        rod((cx,cy,.32),(cx+leaf*.13,cy+.06,.52+(.06 if leaf==0 else 0)),.037,.013,top)
        for x,y in [(3.63,.86),(-4.37,-.72),(2.38,4.1)]:
            block(x,y,.16,.8,.68,.31,pine)
            for j in range(9):
                blob(x+rng.uniform(-.30,.29),y+rng.uniform(-.23,.23),.35,.10,.10,.10,fruit,2)
        for x,y,scale in [(3.75,2.8,1),(-3.45,4.95,.83),(-4.4,-3.4,.9)]:
            blob(x,y,.36*scale,.36*scale,.43*scale,.36*scale,fur,3)
            blob(x,y+.37,.28*scale,.14*scale,.14*scale,.14*scale,fur,2)
            blob(x,y-.28,.63*scale,.27*scale,.28*scale,.26*scale,fur,3)
            for sign in [-1,1]:
                o=blob(x+sign*.16*scale,y-.28,1.00*scale,.093*scale,.073*scale,.29*scale,fur,3)
                o.rotation_euler.y=sign*.17
                blob(x+sign*.20*scale,y-.333,1.02*scale,.044*scale,.034*scale,.19*scale,pink,2)
                blob(x+sign*.14*scale,y-.50,.67*scale,.037*scale,.025*scale,.044*scale,eye,2)
                blob(x+sign*.21*scale,y-.21,.14*scale,.14*scale,.20*scale,.105*scale,fur,2)
            blob(x,y-.545,.59*scale,.049*scale,.038*scale,.034*scale,pink,2)
        for x in [3.65,4.35]:
            tree(x,4.55,.94,leaves,wood,rng)
            for j in range(8):
                a=j*math.tau/8
                blob(x+math.cos(a)*.49,4.55+math.sin(a)*.49,1.74,.105,.105,.105,fruit,2)
    elif name=='tower':
        clay=material('Sorra rosada','#c79871')
        paints=[material('Pintura dels blocs '+str(i),h) for i,h in enumerate(['#ba604f','#4a9681','#e8b055','#758fb3'])]
        circle=[(-2.10+1.9*math.cos(i*math.tau/56),-1.15+1.65*math.sin(i*math.tau/56)) for i in range(56)]
        surface('Placeta de la torre',circle,.025,clay)
        for i in range(28):
            a=(i+.5)*math.tau/28
            x=-2.1+1.84*math.cos(a);y=-1.15+1.53*math.sin(a)
            if distance(x,y,route)>.95:block(x,y,.10,.38,.19,.19,pine,a+math.pi/2,.04)
        block(-2.25,-.82,.117,2.38,1.70,.22,pine,.05,.14)
        for i,(x,y,width,depth,height) in enumerate([(-3.12,-.86,.58,.48,.25),(-1.80,-1.27,.40,.38,.32),(-2.76,-1.35,.37,.35,.28),(4.28,-2.97,.46,.41,.40),(4.76,-2.86,.36,.31,.24)]):
            block(x,y,.22+height/2,width,depth,height,paints[i%4],-.27+i*.19,.05)
        for x,y in [(-4.32,-2),(-3.8,1.52),(3.85,2.23)]:
            rod((x,y,0),(x,y,1.65),.059,.039,wood)
        for (a,b) in [((-4.32,-2),(-3.8,1.52)),((-3.8,1.52),(3.85,2.23))]:
            for i in range(10):
                t=i/10;u=(i+1)/10
                start=(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,1.65-.58*t*(1-t))
                end=(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,1.65-.58*u*(1-u))
                rod(start,end,.011,.011,wood)
                if i%2==0:
                    mid=tuple((x+y)/2 for x,y in zip(start,end))
                    poly('Banderola de la clariana',[start,mid,(mid[0],mid[1],mid[2]-.23)],[(0,1,2)],paints[i%4])
    elif name=='football':
        chalk=material('Calç de la pista','#f6e4bd')
        field=material('Gespa de la pista','#789952')
        ribbon=material('Banderoles del camp','#bc5a48')
        edge=[(.75,-2.20),(4.9,-2.2),(4.9,3.25),(.75,3.25)]
        surface('Camp de futbol',edge,.009,field)
        a,b,c,d=edge
        for (x,y),(xx,yy) in [(a,b),(b,c),(c,d),(d,a),((.75,.53),(4.9,.53))]:
            rod((x,y,.022),(xx,yy,.022),.031,.031,chalk)
        for i in range(40):
            t=i*math.tau/40;u=(i+1)*math.tau/40
            rod((2.82+.64*math.cos(t),.53+.64*math.sin(t),.022),(2.82+.64*math.cos(u),.53+.64*math.sin(u),.022),.027,.027,chalk)
        for y,offset in [(-2.20,-.51),(3.25,.51)]:
            left,right=1.94,3.70
            for x in [left,right]:
                rod((x,y,0),(x,y,1.12),.065,.061,pine)
                rod((x,y,1.08),(x,y+offset,.025),.032,.032,pine)
            rod((left,y,1.10),(right,y,1.10),.06,.056,pine)
            for j in range(1,10):
                x=left+j*(right-left)/10
                rod((x,y,1.07),(x,y+offset,.035),.009,.009,chalk)
            for j in range(1,6):
                u=j/6
                rod((left,y+offset*u,1.07*(1-u)),(right,y+offset*u,1.07*(1-u)),.011,.011,chalk)
        tree(4.4,3.95,1.33,leaves,wood,random.Random(21))
        tree(-.69,-3.57,1.3,leaves,wood,random.Random(2))
        for x,y in [(1.22,4.0),(3.23,4.51),(5.18,4.71)]:
            rod((x,y,0),(x,y,1.47),.05,.042,wood)
            poly('Banderola',[(x,y,1.46),(x+.35,y,1.37),(x,y,1.22)],[(0,1,2)],ribbon)
        for y in [-.52,1.10]:
            for x in [5.32,6]:
                for yy in [y-.18,y+.18]:block(x,yy,.20,.11,.15,.36,wood)
            for yy in [y-.13,y+.10]:block(5.65,yy,.43,.96,.20,.11,pine)
    else:
        cloth=[material('tendal '+str(i),h) for i,h in enumerate(('#a34f4e','#e9cf92','#497e78','#c98260'))]
        for idx,(x,y) in enumerate(props):
            for dx in (-.76,.76):
                for dy in (-.63,.63):rod((x+dx,y+dy,0),(x+dx,y+dy,1.69),.055,.045,wood)
            block(x,y-.29,.71,1.66,.75,.14,pine)
            for i in range(8):
                x0=x-.9+i*.225;x1=x0+.225
                poly('Tendal a ratlles',[(x0,y-.82,1.66),(x1,y-.82,1.66),(x1,y+.02,2.02),(x0,y+.02,2.02)],[(0,1,2,3)],cloth[1 if i%2 else (idx*2)%len(cloth)])
                poly('Tendal a ratlles',[(x0,y+.02,2.02),(x1,y+.02,2.02),(x1,y+.78,1.65),(x0,y+.78,1.65)],[(0,1,2,3)],cloth[1 if i%2 else (idx*2)%len(cloth)])
            for j in range(17):blob(x+rng.uniform(-.73,.73),y+rng.uniform(-.53,-.04),.83,.09,.08,.08,flower[j%3],1)
    for i,(x,y) in enumerate(route[1:6:2]):
        side=-1 if i!=1 else 1
        if name=='garden':
            for dx,dy in [(.03,-.32),(.32,.25),(-.26,.34)]:
                lantern(x+side*1.29+dx,y+dy,.68,wood,lights,bronze)
        else:
            block(x+side*1.49,y,.61,1.1,.75,.16,pine)
            for dx in (-.36,.36):
                rod((x+side*1.49+dx,y-.22,0),(x+side*1.49+dx,y-.22,.64),.055,.065,wood)
    camera_data=bpy.data.cameras.new('Càmera ortogràfica')
    camera=bpy.data.objects.new('Càmera ortogràfica',camera_data);bpy.context.collection.objects.link(camera)
    camera.location=(0,-20.796,24.32)
    camera.rotation_euler=(-camera.location).to_track_quat('-Z','Y').to_euler()
    camera_data.type='ORTHO';camera_data.ortho_scale=17.5
    scene=bpy.context.scene;scene.camera=camera
    light('Lluna' if name=='garden' else 'Sol','AREA',(-5,-4,10),1630 if name=='garden' else 2750,(.65,.78,1) if name=='garden' else (1,.82,.61),7)
    light('Rebot','AREA',(5,5,8),770 if name=='garden' else 1100,(.63,.79,1),8)
    light('Claror de rerefons','AREA',(-3,7,8),1130 if name=='garden' else 1750,(.83,1,.73),6)
    scene.world.use_nodes=True
    scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.21,.29,.36,1)
    scene.world.node_tree.nodes['Background'].inputs[1].default_value=.42
    scene.render.engine='CYCLES';scene.cycles.samples=32;scene.cycles.use_denoising=False
    scene.render.resolution_x=1200;scene.render.resolution_y=1200;scene.render.resolution_percentage=100
    scene.render.film_transparent=True
    scene.render.image_settings.file_format='PNG'
    scene.render.filepath=str(out/f'{name}.png');bpy.ops.render.render(write_still=True)

for i,name in enumerate(themes):
    if len(sys.argv)<=sys.argv.index('--')+2 or name==sys.argv[sys.argv.index('--')+2]:render(name,94+i)
